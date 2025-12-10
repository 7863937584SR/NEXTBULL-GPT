'use server';
/**
 * @fileOverview A flow for fetching insider sentiment.
 *
 * - getInsiderSentiment - A function that handles fetching insider sentiment data.
 * - InsiderSentimentData - The type for an individual sentiment data point.
 */

import { ai } from '@/ai/genkit';
import { getInsiderSentiment as getInsiderSentimentTool } from '@/ai/tools/market-data';
import { z } from 'genkit';
import { subYears, format } from 'date-fns';

const InsiderSentimentInputSchema = z.object({
  ticker: z.string().describe('The stock ticker to fetch sentiment for.'),
});

const InsiderSentimentDataSchema = z.object({
  symbol: z.string(),
  year: z.number(),
  month: z.number(),
  change: z.number(),
  mspr: z.number(),
});

export type InsiderSentimentData = z.infer<typeof InsiderSentimentDataSchema>;

export async function getInsiderSentiment(
  input: z.infer<typeof InsiderSentimentInputSchema>
): Promise<InsiderSentimentData[]> {
  const to = new Date();
  const from = subYears(to, 2);

  const fromDate = format(from, 'yyyy-MM-dd');
  const toDate = format(to, 'yyyy-MM-dd');

  const sentiment = await getInsiderSentimentTool({
    ticker: input.ticker,
    from: fromDate,
    to: toDate,
  });

  return sentiment.data;
}
