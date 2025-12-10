'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { performSentimentAnalysis, SentimentAnalysisOutput } from '@/ai/flows/sentiment-analysis';
import { getInsiderSentiment, InsiderSentimentData } from '@/ai/flows/get-insider-sentiment';
import { Loader2, TrendingUp, TrendingDown, Minus, Newspaper, Calendar, Building, ExternalLink, BookUser } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { cn } from '@/lib/utils';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ChartContainer } from '@/components/ui/chart';


function SentimentAnalysisTab() {
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<SentimentAnalysisOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const maxRetries = 3;

  useEffect(() => {
    const fetchSentiment = async () => {
      setLoading(true);
      setError(null);
      let err: any = null;
      try {
        const analysisResult = await performSentimentAnalysis({ ticker: 'AAPL,TSLA,GOOG,MSFT,AMZN,NVDA' });
        if (!analysisResult.feed || analysisResult.feed.length === 0) {
          setError(`No news sentiment data found. There may be no recent news for the default tickers.`);
          setResult(null);
        } else {
          setResult(analysisResult);
        }
      } catch (e) {
        err = e;
        if (err instanceof Error) {
          if (retryCount < maxRetries) {
            const delay = Math.pow(2, retryCount) * 1000; // Exponential backoff
            setError(`Failed to fetch sentiment: ${err.message}. Retrying in ${delay / 1000}s... (${retryCount + 1}/${maxRetries})`);
            setTimeout(() => setRetryCount(retryCount + 1), delay);
          } else {
            setError(`Failed to fetch sentiment after multiple retries: ${err.message}`);
          }
        } else {
          setError('An unknown error occurred while analyzing sentiment.');
        }
        console.error(err);
      } finally {
        if (retryCount >= maxRetries || !err) {
          setLoading(false);
        }
      }
    };
  
    fetchSentiment();
  }, [retryCount]);

  const getSentimentColor = (score: number) => {
    if (score >= 0.35) return 'text-green-500';
    if (score > 0.15) return 'text-green-400';
    if (score > -0.15) return 'text-gray-400';
    if (score > -0.35) return 'text-red-400';
    return 'text-red-500';
  };

  const parseAndFormatDate = (timePublished: string) => {
    try {
      const year = parseInt(timePublished.substring(0, 4));
      const month = parseInt(timePublished.substring(4, 6)) - 1; // month is 0-indexed
      const day = parseInt(timePublished.substring(6, 8));
      const hour = parseInt(timePublished.substring(9, 11));
      const minute = parseInt(timePublished.substring(11, 13));
      const date = new Date(year, month, day, hour, minute);
      return format(date, "MMM d, yyyy 'at' h:mm a");
    } catch {
      return 'Invalid date';
    }
  };

  return (
    <div>
        {loading && (
            <div className="text-center py-12">
                <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
                <p>Loading Market News Sentiment...</p>
            </div>
        )}

        {error && <p className="text-destructive text-center p-4 bg-destructive/10 rounded-md">{error}</p>}

        {result && (
          <div className="space-y-8">
            <div>
              <div className="space-y-4">
                {result.feed.map((article, index) => (
                  <Card key={index} className="bg-[#121212] border-gray-800 overflow-hidden">
                    <div className="flex flex-col md:flex-row">
                      {article.banner_image && (
                        <div className="md:w-1/3 relative h-48 md:h-auto">
                           <Image src={article.banner_image} alt={article.title} layout="fill" objectFit="cover" />
                        </div>
                      )}
                      <div className={cn("p-6 flex flex-col bg-[#121212]", article.banner_image ? "md:w-2/3" : "w-full")}>
                        <CardHeader className="p-0 mb-4">
                           <CardTitle className="text-lg text-white">
                            <Link href={article.url} target="_blank" rel="noopener noreferrer" className="hover:underline flex items-center">
                              {article.title} <ExternalLink className="w-4 h-4 ml-2 flex-shrink-0" />
                            </Link>
                          </CardTitle>
                          <CardDescription className="text-xs pt-2 flex flex-wrap gap-x-4 gap-y-1">
                             <span className="flex items-center gap-1.5"><Building className="w-3 h-3" /> {article.source}</span>
                             <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3" /> {parseAndFormatDate(article.time_published)}</span>
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="p-0 flex-grow">
                          <p className="text-sm text-gray-400 line-clamp-3 mb-4">{article.summary}</p>
                           <div className="flex flex-wrap gap-2 items-center text-xs mt-auto">
                             <div className="flex flex-col items-center p-2 rounded-md bg-gray-800/50">
                                <span className={cn("font-bold text-base", getSentimentColor(article.overall_sentiment_score))}>
                                   {article.overall_sentiment_label}
                                </span>
                               <span className="text-gray-400">Overall Sentiment</span>
                             </div>
                             {article.ticker_sentiment.map(ts => (
                               <div key={ts.ticker} className="flex flex-col items-center p-2 rounded-md bg-gray-800/50">
                                  <span className={cn("font-bold text-base", getSentimentColor(parseFloat(ts.ticker_sentiment_score)))}>
                                    {ts.ticker_sentiment_label}
                                  </span>
                                 <span className="text-gray-400">{ts.ticker} Sentiment</span>
                               </div>
                             ))}
                          </div>
                        </CardContent>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}
    </div>
  );
}

function InsiderSentimentTab() {
  const [loading, setLoading] = useState(true);
  const [sentimentData, setSentimentData] = useState<InsiderSentimentData[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ticker, setTicker] = useState('AAPL');

  const fetchSentiment = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getInsiderSentiment({ ticker });
      if (result.length === 0) {
        setError(`No insider sentiment data found for ${ticker}.`);
        setSentimentData(null);
      } else {
        // Sort data by year and month
        const sortedData = result.sort((a, b) => {
          if (a.year !== b.year) return a.year - b.year;
          return a.month - b.month;
        });
        setSentimentData(sortedData);
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred while fetching insider sentiment.');
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSentiment();
  }, [ticker]); // Re-run effect if ticker changes

  const chartData = sentimentData?.map(item => ({
    name: `${item.year}-${String(item.month).padStart(2, '0')}`,
    mspr: item.mspr,
  })) || [];

  const chartConfig = {
    mspr: {
      label: 'MSPR',
      color: 'hsl(var(--chart-1))',
    },
  };

  return (
     <div>
        {loading && (
            <div className="text-center py-12">
                <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
                <p>Fetching Insider Sentiment for {ticker.toUpperCase()}...</p>
            </div>
        )}

        {error && <p className="text-destructive text-center p-4 bg-destructive/10 rounded-md">{error}</p>}

        {sentimentData && sentimentData.length > 0 && (
          <div className="space-y-8">
            <Card className="bg-[#121212] border-gray-800">
                <CardHeader>
                <CardTitle>Insider Sentiment for {ticker.toUpperCase()}</CardTitle>
                <CardDescription>Monthly Share Purchase Ratio (MSPR) over the last 2 years. Positive values indicate net buying, negative values indicate net selling.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="h-[400px] w-full">
                        <BarChart data={chartData}>
                        <CartesianGrid vertical={false} stroke="rgba(255, 255, 255, 0.1)" />
                        <XAxis
                            dataKey="name"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                            tick={{ fill: 'white' }}
                        />
                        <YAxis tick={{ fill: 'white' }}/>
                        <Tooltip
                            cursor={false}
                            content={({ active, payload, label }) => {
                                if (active && payload && payload.length) {
                                return (
                                    <div className="p-2 bg-gray-800 border border-gray-700 rounded-md shadow-lg">
                                    <p className="label text-white">{`${label}`}</p>
                                    <p className="intro" style={{color: 'hsl(var(--chart-1))'}}>{`MSPR: ${payload[0].value}`}</p>
                                    </div>
                                );
                                }
                                return null;
                            }}
                        />
                        <Bar dataKey="mspr" fill="hsl(var(--chart-1))" radius={4} />
                        </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
            <Card className="bg-[#121212] border-gray-800">
                <CardHeader>
                <CardTitle>Detailed Data</CardTitle>
                </CardHeader>
                <CardContent>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead className="text-white">Year</TableHead>
                        <TableHead className="text-white">Month</TableHead>
                        <TableHead className="text-right text-white">Net Change</TableHead>
                        <TableHead className="text-right text-white">MSPR</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {sentimentData.map((item, index) => (
                        <TableRow key={index}>
                        <TableCell className="text-white">{item.year}</TableCell>
                        <TableCell className="text-white">{format(new Date(item.year, item.month - 1), 'MMMM')}</TableCell>
                        <TableCell className={cn("text-right", item.change > 0 ? 'text-green-500' : 'text-red-500')}>
                            {item.change.toLocaleString()}
                        </TableCell>
                        <TableCell className={cn("text-right", item.mspr > 0 ? 'text-green-500' : 'text-red-500')}>
                            {item.mspr.toFixed(4)}
                        </TableCell>                        
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
                </CardContent>
            </Card>
          </div>
        )}

        {!loading && !sentimentData && !error && (
            <div className="text-center py-20 text-gray-500">
                <BookUser className="mx-auto h-12 w-12 mb-4" />
                <p>Insider sentiment data will be displayed here.</p>
            </div>
        )}
     </div>
  );
}


export default function SentimentPage() {
  return (
    <div className="bg-black text-white w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Market Intelligence</h1>
          <p className="text-gray-400 mb-8">
            Analyze public sentiment from news or track insider trading activity.
          </p>
          <Tabs defaultValue="sentiment" className="w-full">
            <TabsList className="grid w-full grid-cols-2 max-w-md">
              <TabsTrigger value="sentiment">News Sentiment</TabsTrigger>
              <TabsTrigger value="insider">Insider Sentiment</TabsTrigger>
            </TabsList>
            <TabsContent value="sentiment" className="mt-8">
              <SentimentAnalysisTab />
            </TabsContent>
            <TabsContent value="insider" className="mt-8">
              <InsiderSentimentTab />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
