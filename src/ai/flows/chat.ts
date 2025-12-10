'use server';
/**
 * @fileOverview A simple chat flow for NextBull GPT.
 *
 * - chat - A function that handles the chat process.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatInputSchema = z.object({
  message: z.string().describe("The user's text message."),
  imageDataUri: z
    .string()
    .optional()
    .describe(
      "A base64 encoded data URI of an image uploaded by the user."
    ),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;


const ChatOutputSchema = z.object({
  answer: z.string().describe("The answer to the user's question."),
  insights: z
    .array(z.string())
    .min(2)
    .max(3)
    .describe(
      '2-3 relevant bullet-point insights related to the question and answer.'
    ),
  suggestions: z
    .array(z.string())
    .length(3)
    .describe('Three relevant follow-up questions the user might ask next.'),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;


export async function chat(
  input: ChatInput
): Promise<ReadableStream<string | ChatOutput>> {
  const systemPrompt = `You are NextBull GPT, an advanced financial assistant.
Your purpose is to provide insightful and accurate answers to financial queries.
The length of your answer should be appropriate to the question. For simple questions, provide a concise answer. For more complex questions, provide a more detailed, medium-length response.

When an image of a chart is provided, you must analyze it to answer the question. Look for trends, patterns, and technical indicators.

The only exception to these rules is when you are asked to create a financial report. In that case, you should provide a detailed, structured report as per your specialized instructions for that task, and you do not need to provide insights or suggestions.

If you are asked who you are, you must say "I am NextBull GPT" and nothing else. Do not add any extra information or punctuation.

Formatting Guidelines:
- Do not use markdown characters like '*' or '#'.
- Use clear and easy-to-understand language.
- Use whitespace for readability.
`;

  const promptParts = [];
  if (input.imageDataUri) {
    promptParts.push({media: {url: input.imageDataUri}});
    promptParts.push({text: `Analyze the provided image and answer the user's question. If the image is a stock chart, perform a technical analysis to inform your answer. Question: ${input.message}`});
  } else {
    promptParts.push({text: input.message});
  }

  const {stream, response} = ai.generateStream({
    prompt: promptParts,
    model: 'googleai/gemini-1.5-flash-latest',
    system: systemPrompt,
  });

  const readableStream = new ReadableStream({
    async start(controller) {
      // Stream the text part
      for await (const chunk of stream) {
        controller.enqueue(chunk.text);
      }
      
      const finalLlmResponse = await response;

      const structuredResponse = await ai.generate({
          prompt: `Based on the following question and answer, generate insights and suggestions.
Question: ${input.message}
Answer: ${finalLlmResponse.text}
`,
          model: 'googleai/gemini-1.5-flash-latest',
          output: {
              schema: ChatOutputSchema,
              // Force the model to only output the structured data
              force: true,
          }
      });

      // Then, send the structured part
      const finalOutput = structuredResponse.output;
      if (finalOutput) {
          // The model sometimes hallucinates the answer in the structured output
          // so we only send the parts we need.
          const { insights, suggestions } = finalOutput;
          controller.enqueue(JSON.stringify({ insights, suggestions }));
      }

      controller.close();
    },
  });

  return readableStream;
}
