'use server';
/**
 * @fileOverview A flow for performing sentiment analysis.
 *
 * - performSentimentAnalysis - A function that handles the sentiment analysis process.
 * - SentimentAnalysisInput - The input type for the performSentimentAnalysis function.
 * - SentimentAnalysisOutput - The output type for the performSentimentAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {getSentiment} from '@/ai/tools/market-data';
import {z} from 'genkit';

const SentimentAnalysisInputSchema = z.object({
  ticker: z.string().describe('The stock ticker to analyze sentiment for.'),
});
export type SentimentAnalysisInput = z.infer<
  typeof SentimentAnalysisInputSchema
>;

const TickerSentimentSchema = z.object({
  ticker: z.string(),
  relevance_score: z.string(),
  ticker_sentiment_score: z.string(),
  ticker_sentiment_label: z.string(),
});

const ArticleSchema = z.object({
  title: z.string(),
  url: z.string(),
  time_published: z.string(),
  authors: z.array(z.string()),
  summary: z.string(),
  banner_image: z.string().optional().nullable(),
  source: z.string(),
  category_within_source: z.string(),
  source_domain: z.string(),
  topics: z.array(z.object({
    topic: z.string(),
    relevance_score: z.string(),
  })),
  overall_sentiment_score: z.number(),
  overall_sentiment_label: z.string(),
  ticker_sentiment: z.array(TickerSentimentSchema),
});

const SentimentAnalysisOutputSchema = z.object({
  feed: z.array(ArticleSchema),
  overall_sentiment_score: z.number().optional(),
  overall_sentiment_label: z.string().optional(),
});
export type SentimentAnalysisOutput = z.infer<
  typeof SentimentAnalysisOutputSchema
>;

export async function performSentimentAnalysis(
  input: SentimentAnalysisInput
): Promise<SentimentAnalysisOutput> {
  const sentimentData = await getSentiment(input);

  if (!sentimentData || !sentimentData.feed) {
    throw new Error(`No sentiment data returned for ${input.ticker}. The ticker might be invalid or there's no recent news.`);
  }

  // Calculate overall sentiment score for the specific ticker
  let tickerSentimentSum = 0;
  let tickerSentimentCount = 0;
  
  sentimentData.feed.forEach(article => {
    const tickerSentiment = article.ticker_sentiment.find(t => t.ticker === input.ticker);
    if (tickerSentiment && tickerSentiment.ticker_sentiment_score) {
      const score = parseFloat(tickerSentiment.ticker_sentiment_score);
      if (!isNaN(score)) {
        tickerSentimentSum += score;
        tickerSentimentCount++;
      }
    }
  });

  const overallScore = tickerSentimentCount > 0 ? tickerSentimentSum / tickerSentimentCount : 0;

  const getOverallSentimentLabel = (score: number) => {
    if (score >= 0.35) return 'Bullish';
    if (score > 0.15) return 'Somewhat Bullish';
    if (score >= -0.15) return 'Neutral';
    if (score >= -0.35) return 'Somewhat Bearish';
    return 'Bearish';
  }

  return {
    feed: sentimentData.feed,
    overall_sentiment_score: overallScore,
    overall_sentiment_label: getOverallSentimentLabel(overallScore),
  };
}
