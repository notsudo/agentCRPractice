/**
 * Usage: node --env-file=.env ask.js "your question"
 *
 * Send the question to your LLM provider, then print the reply text
 * followed by the token usage.
 * Missing LLM_API_KEY: clear message, non-zero exit, no API call.
 * Non-2xx response: print status code and error body, non-zero exit.
 */

async function main() {
  const gem = process.env.LLM_API_KEY;

  if (!gem) {
    console.error("Missing env key");
    process.exit(1);
  }
  const question = process.argv[2];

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
        input: question,
      }),
    },
  );
  if (!response.ok) {
    console.log(response.status);
    console.error(await response.text());
    process.exit(1);
  }
  const data = await response.json();

  const output = data.steps.find((step) => step.type === 'model_output');
  console.log(output.content[0].text)
  console.log("Total tokens:", data.usage.total_tokens)
}

main();
