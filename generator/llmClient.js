require('dotenv').config();
const OpenAI = require('openai');

const model = process.env.OPENAI_MODEL || 'gpt-4.1-mini';

async function generateTests(prompt) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('Missing OPENAI_API_KEY. Set it in your environment or .env file.');
  }

  const client = new OpenAI({ apiKey });
  const response = await client.responses.create({
    model,
    input: prompt,
    max_output_tokens: 1200,
    temperature: 0.2,
  });

  const outputText = String(response.output_text || '').trim();
  if (outputText) {
    return outputText;
  }

  const fallbackText = (response.output || [])
    .flatMap((item) => item.content || [])
    .filter((contentItem) => contentItem.type === 'output_text')
    .map((contentItem) => contentItem.text || '')
    .join('\n')
    .trim();

  if (fallbackText) {
    return fallbackText;
  }

  throw new Error('OpenAI returned an empty response.');
}

module.exports = { generateTests };
