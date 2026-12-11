const readline = require("node:readline/promises");

/**
 * Usage: node --env-file=.env chat.js
 *
 * Terminal chat with memory, raw fetch, no SDK.
 * Loop:
 *   - read one line from the terminal; `exit` ends the program with exit code 0
 *   - push the line into a `contents` array as a `user` turn
 *   - send the whole array, then print the reply text and that turn's token total
 *   - push the reply into the array as a `model` turn, and repeat
 * Missing LLM_API_KEY: clear message containing "key", non-zero exit, no API call.
 * Non-2xx response: print status code and error body, non-zero exit.
 */

async function main() {
  const gem = process.env.LLM_API_KEY;

  if (!gem) {
    console.log("Missing env key");
    process.exit(1);
  }
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const contents = []
  while (true) {
    const line = await rl.question(">");
    if (line === "exit") {
      process.exit(0);
    } else {
      contents.push({ type: "user_input", content: [{ type: "text", text: line }] });

      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/interactions",
        {
          method: "POST",
          headers: {
            "x-goog-api-key": gem,
            "Content-Type": "application/json",
            "Api-Revision": "2026-05-20",
          },
          body: JSON.stringify({
            model: "gemini-3.5-flash-lite",
            input: contents,
          }),
        },
      );
      if (!response.ok) {
        console.log(response.status);
        console.error(await response.text());
        process.exit(1);
      }

      const data = await response.json();

      const output = data.steps.find((step) => step.type === "model_output");
      console.log(output.content[0].text);
      console.log("Total tokens:", data.usage.total_tokens);
      contents.push(output); // already a model_output step
    }
  }
}

main();
