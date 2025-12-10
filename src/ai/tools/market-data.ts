'use server';
/**
 * @fileOverview Tools for fetching financial market data.
 *
 * - getStockPrice - A tool to get the current price of a stock.
 */
import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StockDataSchema = z.object({
  price: z.number().describe('The current price of the stock.'),
  volume: z.number().describe('The trading volume of the stock.'),
  peRatio: z.number().describe('The P/E ratio of the stock.'),
});

export const getStockData = ai.defineTool(
  {
    name: 'getStockData',
    description:
      'Returns the current market data for a stock, including price, volume, and P/E ratio.',
    inputSchema: z.object({
      ticker: z.string().describe('The ticker symbol of the stock.'),
    }),
    outputSchema: StockDataSchema,
  },
  async (input) => {
    console.log(`Fetching data for ${input.ticker}`);
    const apiKey = process.env.ALPHA_VANTAGE_API_KEY;
    if (!apiKey) {
      console.warn('ALPHA_VANTAGE_API_KEY not found. Returning mock data.');
      return {
        price: 150.75,
        volume: 50000000,
        peRatio: 25.5,
      };
    }
    const url = `https://www.alphavantage.co/query?function=OVERVIEW&symbol=${input.ticker}&apikey=${apiKey}`;
    
    try {
      const response = await fetch(url);
      const data = await response.json();

      const globalQuoteUrl = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${input.ticker}&apikey=${apiKey}`;
      const globalQuoteResponse = await fetch(globalQuoteUrl);
      const globalQuoteData = await globalQuoteResponse.json();
      const globalQuote = globalQuoteData['Global Quote'];

      if (data.Note || globalQuoteData.Note) {
        console.log('Alpha Vantage API limit reached. Returning mock data.');
        return {
          price: 150.75,
          volume: 50000000,
          peRatio: 25.5,
        };
      }
      
      return {
        price: parseFloat(globalQuote['05. price']) || 0,
        volume: parseInt(globalQuote['06. volume']) || 0,
        peRatio: parseFloat(data.PERatio) || 0,
      };
    } catch (error) {
      console.error('Error fetching from Alpha Vantage:', error);
      // Fallback to mock data in case of an API error
      return {
        price: 150.75,
        volume: 50000000,
        peRatio: 25.5,
      };
    }
  }
);

const NewsArticleSchema = z.object({
  title: z.string().describe('The title of the news article.'),
  url: z.string().describe('The URL of the news article.'),
  source: z.string().describe('The source of the news article.'),
  summary: z.string().describe('A summary of the news article.'),
  published_at: z.string().describe('The publication date of the article.'),
});

export const getLatestNews = ai.defineTool(
  {
    name: 'getLatestNews',
    description:
      'Returns the latest news articles for a given company ticker symbol.',
    inputSchema: z.object({
      ticker: z.string().describe('The stock ticker to fetch news for.'),
    }),
    outputSchema: z.array(NewsArticleSchema),
  },
  async (input) => {
    console.log(`Fetching news for ${input.ticker}`);
    const apiKey = process.env.MARKETAUX_API_KEY;
    if (!apiKey) {
      throw new Error('MARKETAUX_API_KEY is not configured.');
    }

    const params = new URLSearchParams({
      api_token: apiKey,
      language: 'en',
      symbols: input.ticker,
      limit: '5',
    });

    const url = `https://api.marketaux.com/v1/news/all?${params.toString()}`;

    try {
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) {
        const errorText = await response.text();
        console.error('MarketAux API Error:', errorText);
        throw new Error(`Failed to fetch news from MarketAux. Status: ${response.status}`);
      }
      const newsData = await response.json();

      if (!newsData.data || newsData.data.length === 0) {
        return [];
      }

      return newsData.data.map((article: any) => ({
        title: article.title,
        url: article.url,
        source: article.source,
        summary: article.snippet, // Using snippet as summary
        published_at: article.published_at,
      }));
    } catch (error) {
      console.error('Error fetching latest news:', error);
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unknown error occurred while fetching latest news.');
    }
  }
);


const TickerSentimentSchema = z.object({
  ticker: z.string(),
  relevance_score: z.string(),
  ticker_sentiment_score: z.string(),
  ticker_sentiment_label: z.string(),
});

const SentimentArticleSchema = z.object({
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


const SentimentSchema = z.object({
  items: z.string(),
  sentiment_score_definition: z.string(),
  relevance_score_definition: z.string(),
  feed: z.array(SentimentArticleSchema),
});


export const getSentiment = ai.defineTool(
  {
    name: 'getSentiment',
    description:
      'Performs sentiment analysis for a given stock ticker based on recent news using Alpha Vantage.',
    inputSchema: z.object({
      ticker: z.string().describe('The stock ticker to analyze sentiment for.'),
    }),
    outputSchema: SentimentSchema,
  },
  async (input) => {
    console.log(`Analyzing sentiment for ${input.ticker}`);
    const apiKey = process.env.ALPHA_VANTAGE_API_KEY;
    if (!apiKey) {
      console.warn('ALPHA_VANTAGE_API_KEY not found. Returning mock data.');
      // This should ideally not be hit if the key is in .env, but serves as a fallback.
      throw new Error("Alpha Vantage API key not configured.");
    }

    const url = `https://www.alphavantage.co/query?function=NEWS_SENTIMENT&tickers=${input.ticker}&limit=25&apikey=${apiKey}`;

    try {
      const response = await fetch(url, { cache: 'no-store' });
      const data = await response.json();

      if (data.Note) {
        throw new Error('Alpha Vantage API limit reached. Please try again later.');
      }
      if (data['Information']) {
         throw new Error(data['Information']);
      }
      if (!data.feed || data.feed.length === 0) {
        throw new Error(`No news sentiment data found for ${input.ticker}. It may be an invalid ticker.`);
      }
      
      return data;

    } catch (error) {
      console.error('Error fetching sentiment from Alpha Vantage:', error);
      throw error;
    }
  }
);

const InsiderSentimentDataSchema = z.object({
  symbol: z.string(),
  year: z.number(),
  month: z.number(),
  change: z.number(),
  mspr: z.number(),
});

const InsiderSentimentSchema = z.object({
  data: z.array(InsiderSentimentDataSchema),
  symbol: z.string(),
});

export const getInsiderSentiment = ai.defineTool(
  {
    name: 'getInsiderSentiment',
    description: 'Returns insider sentiment data for a given stock ticker.',
    inputSchema: z.object({
      ticker: z.string().describe('The stock ticker to fetch sentiment for.'),
      from: z.string().describe('Start date in YYYY-MM-DD format.'),
      to: z.string().describe('End date in YYYY-MM-DD format.'),
    }),
    outputSchema: InsiderSentimentSchema,
  },
  async ({ ticker, from, to }) => {
    console.log(`Fetching insider sentiment for ${ticker} from ${from} to ${to}`);
    const apiKey = process.env.FINNHUB_API_KEY;
    if (!apiKey) {
      throw new Error('FINNHUB_API_KEY not found in environment.');
    }

    const url = `https://finnhub.io/api/v1/stock/insider-sentiment?symbol=${ticker}&from=${from}&to=${to}&token=${apiKey}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `Failed to fetch insider sentiment. Status: ${response.status}`);
      }

      if (!data.data || data.data.length === 0) {
        // Return a valid empty response instead of throwing an error
        return { data: [], symbol: ticker };
      }

      return data;
    } catch (error) {
      console.error('Error fetching insider sentiment from Finnhub:', error);
      throw error;
    }
  }
);
