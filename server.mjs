import fs from "node:fs/promises";

import { OpenAI } from "openai";

const instructions = await fs.readFile("system.md", "utf8");

const client = new OpenAI({
  apiKey: "-",
  baseURL: "http://127.0.0.1:9931",
});

const stream = client.chat.completions.stream({
  messages: [
    { role: "system", content: instructions },
    { role: "user", content: process.argv[2] },
  ],
});

for await (const chunk of stream) {
  process.stdout.write(`${JSON.stringify(chunk)}\n`);
}
