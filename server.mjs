import fs from "node:fs/promises";

import Router from "@koa/router";
import Koa from "koa";
import { OpenAI } from "openai";

const instructions = await fs.readFile("system.md", "utf8");
const client = new OpenAI({
  apiKey: "-",
  baseURL: process.env.OPENAI_API ?? "http://127.0.0.1:9931",
});

const app = new Koa();
const router = new Router();

router.get("/handler", async (ctx) => {
  const message = ctx.query.q;
  ctx.assert(message, 400);

  const stream = client.chat.completions.stream({
    messages: [
      { role: "system", content: instructions },
      { role: "user", content: message },
    ],
    max_completion_tokens: 300, // eslint-disable-line camelcase
    thinking_budget_tokens: 50, // eslint-disable-line camelcase
  });

  ctx.status = 200;
  ctx.body = stream.toReadableStream();
});

app
  .use(router.routes())
  .use(router.allowedMethods())
  .listen(Number.parseInt(process.env.PORT ?? "3000", 10));
