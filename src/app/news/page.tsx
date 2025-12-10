
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import Link from 'next/link';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { format, subDays } from 'date-fns';
import LiveMarketsList from './live-markets';

type FinnhubArticle = {
  category: string;
  datetime: number;
  headline: string;
  id: number;
  image: string;
  related: string;
  source: string;
  summary: string;
  url: string;
};

type MarketAuxArticle = {
  uuid: string;
  title: string;
  description: string;
  url: string;
  image_url: string;
  source: string;
  published_at: string;
  snippet: string;
  entities: {
    symbol: string;
    name: string;
    sentiment_score: number;
  }[];
};

async function getFinnhubNews() {
  const apiKey = process.env.FINNHUB_API_KEY;
  if (!apiKey) {
    return {
      error:
        'Finnhub API key is not configured. Please add it to your environment variables.',
    };
  }

  const url = `https://finnhub.io/api/v1/news?category=general&token=${apiKey}`;

  try {
    const response = await fetch(url, {
      cache: 'no-store',
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Finnhub API Error:', errorText);
      if (response.status === 429) {
        return {
          error:
            'You have made too many requests to Finnhub. Please try again later.',
        };
      }
      return {
        error: `Failed to fetch news from Finnhub. Status: ${response.status}`,
      };
    }

    const data = (await response.json()) as FinnhubArticle[];
    const filteredArticles = data.filter(article => article.headline && article.summary);
    return { articles: filteredArticles };
  } catch (error) {
    console.error('Error fetching news:', error);
    if (error instanceof Error) {
      return { error: error.message };
    }
    return { error: 'An unknown error occurred while fetching news.' };
  }
}

async function getMarketAuxNews() {
  const apiKey = process.env.MARKETAUX_API_KEY;
  if (!apiKey) {
    return {
      error:
        'MarketAux API key is not configured. Please add it to your environment variables.',
    };
  }

  const lastWeek = format(subDays(new Date(), 7), 'yyyy-MM-dd');
  const params = new URLSearchParams({
    api_token: apiKey,
    language: 'en',
    must_have_entities: 'true',
    published_after: lastWeek,
    limit: '50',
  });

  const url = `https://api.marketaux.com/v1/news/all?${params.toString()}`;

  try {
    const response = await fetch(url, {
      cache: 'no-store',
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('MarketAux API Error:', errorText);
      if (response.status === 429) {
        return {
          error:
            'You have made too many requests to MarketAux. Please try again later.',
        };
      }
      return {
        error: `Failed to fetch news from MarketAux. Status: ${response.status}`,
      };
    }

    const responseData = await response.json();
    return { articles: responseData.data as MarketAuxArticle[] };
  } catch (error) {
    console.error('Error fetching news from MarketAux:', error);
    if (error instanceof Error) {
      return { error: error.message };
    }
    return { error: 'An unknown error occurred while fetching news.' };
  }
}

async function FinnhubNewsList() {
  const { articles, error } = await getFinnhubNews();

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive">{error}</p>
      </div>
    );
  }

  if (!articles || articles.length === 0) {
    return (
      <div className="text-center py-12">
        <p>No news articles found at the moment. Please check back later.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {articles.slice(0, 20).map(
        (article) => (
          <Card
            key={article.id}
            className="bg-[#121212] border-gray-800 flex flex-col"
          >
            <CardHeader>
              <div className="relative w-full h-48">
                <Image
                  src={article.image || `https://picsum.photos/seed/${article.id}/600/400`}
                  alt={article.headline}
                  fill
                  className="rounded-t-lg object-cover"
                />
              </div>
              <CardTitle className="text-lg font-bold pt-4 text-white">
                {article.headline}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-gray-400 text-sm line-clamp-3">{article.summary}</p>
            </CardContent>
            <CardFooter className="flex justify-between items-center mt-auto pt-4">
              <div className="text-xs text-gray-500">
                <p>{article.source}</p>
                <p>{new Date(article.datetime * 1000).toLocaleDateString()}</p>
              </div>
              <Link
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-400 hover:underline"
              >
                Read More
              </Link>
            </CardFooter>
          </Card>
        )
      )}
    </div>
  );
}

const SentimentIndicator = ({ score }: { score: number }) => {
  if (score > 0.15) {
    return <TrendingUp className="h-4 w-4 text-green-500" />;
  }
  if (score < -0.15) {
    return <TrendingDown className="h-4 w-4 text-red-500" />;
  }
  return <Minus className="h-4 w-4 text-gray-500" />;
};

async function IndianNewsList() {
  async function getIndianNews() {
    const apiKey = process.env.MARKETAUX_API_KEY;
    if (!apiKey) {
      return {
        error:
          'MarketAux API key is not configured. Please add it to your environment variables.',
      };
    }

    const lastWeek = format(subDays(new Date(), 7), 'yyyy-MM-dd');
    const params = new URLSearchParams({
      api_token: apiKey,
      language: 'en',
      must_have_entities: 'true',
      published_after: lastWeek,
      countries: 'in',
      limit: '100',
    });

    const url = `https://api.marketaux.com/v1/news/all?${params.toString()}`;

    try {
      const response = await fetch(url, {
        cache: 'no-store',
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('MarketAux API Error:', errorText);
        if (response.status === 429) {
          return {
            error:
              'You have made too many requests to MarketAux for Indian news. Please try again later.',
          };
        }
        return {
          error: `Failed to fetch Indian news from MarketAux. Status: ${response.status}`,
        };
      }

      const responseData = await response.json();
      return { articles: responseData.data as MarketAuxArticle[] };
    } catch (error) {
      console.error('Error fetching Indian news from MarketAux:', error);
      if (error instanceof Error) {
        return { error: error.message };
      }
      return { error: 'An unknown error occurred while fetching Indian news.' };
    }
  }

  const { articles, error } = await getIndianNews();

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive">{error}</p>
      </div>
    );
  }

  if (!articles || articles.length === 0) {
    return (
      <div className="text-center py-12">
        <p>No Indian news articles found at the moment. Please check back later.</p>
      </div>
    );
  }

  return (
    <div className="bg-[#121212] border border-gray-800 rounded-lg p-4">
      <h2 className="text-xl font-bold mb-4">Time Ordered News</h2>
      <Table>
        <TableHeader>
          <TableRow className="border-b-gray-700">
            <TableHead className="w-12 text-gray-400">#</TableHead>
            <TableHead className="text-gray-400">Headline</TableHead>
            <TableHead className="text-right text-gray-400 w-24">Source</TableHead>
            <TableHead className="text-right text-gray-400 w-24">Time</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {articles.map((article, index) => (
            <TableRow key={article.uuid} className="border-b-0">
              <TableCell className="text-gray-500">{index + 1}</TableCell>
              <TableCell className="font-medium">
                <Link href={article.url} target="_blank" rel="noopener noreferrer" className="hover:underline text-amber-400">
                  {article.title}
                </Link>
              </TableCell>
              <TableCell className="text-right text-gray-500">{article.source.split('.')[0]}</TableCell>
              <TableCell className="text-right text-gray-500">{format(new Date(article.published_at), 'HH:mm')}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}


export default async function NewsPage() {
  return (
    <div className="bg-black text-white w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8">News</h1>
        <Tabs defaultValue="live-markets" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-lg">
            <TabsTrigger value="live-markets">Live Markets</TabsTrigger>
            <TabsTrigger value="global">Global</TabsTrigger>
            <TabsTrigger value="in">Indian News</TabsTrigger>
          </TabsList>
          <TabsContent value="live-markets" className="mt-8">
            <LiveMarketsList />
          </TabsContent>
          <TabsContent value="global" className="mt-8">
            <FinnhubNewsList />
          </TabsContent>
          <TabsContent value="in" className="mt-8">
            <IndianNewsList />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
