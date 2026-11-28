import fs from "node:fs/promises";
import { Readable } from "node:stream";

import Router from "@koa/router";
import Koa from "koa";

const instructions = await fs.readFile("system.md", "utf8");

const app = new Koa();
const router = new Router();

router.get("/robots.txt", (ctx) => {
  ctx.status = 200;
  ctx.set("Content-Type", "text/plain");
  ctx.body = "User-Agent: *\nDisallow: /\n";
});

router.get("/handler", async (ctx) => {
  const message = ctx.query.q;
  ctx.assert(message, 400);

  /** @type {import("openai/lib/ChatCompletionStream.js").ChatCompletionStreamParams} */
  const params = {
    stream: true,
    messages: [
      { role: "system", content: instructions },
      { role: "user", content: message },
    ],
    max_completion_tokens: 300, // eslint-disable-line camelcase
    thinking_budget_tokens: 50, // eslint-disable-line camelcase
  };

  const res = await fetch(new URL("/v1/chat/completions", process.env.OPENAI_API ?? "http://127.0.0.1:9931"), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  ctx.status = res.status;
  ctx.set("Content-Type", res.headers.get("Content-Type"));
  ctx.body = Readable.fromWeb(res.body);
});

app
  .use(router.routes())
  .use(router.allowedMethods())
  .listen(Number.parseInt(process.env.PORT ?? "3000", 10));
