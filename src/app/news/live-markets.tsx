
"use client";

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { liveMarketHeadlines } from '@/lib/static-live-market-data';
import { cn } from '@/lib/utils';

type LiveHeadline = {
    headline: string;
    source: string;
    time: string;
};

export default function LiveMarketsList() {
  const [headlines, setHeadlines] = useState<LiveHeadline[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Set the initial 5 headlines on the client side to avoid hydration errors.
    setHeadlines(
      liveMarketHeadlines.slice(0, 5).map(item => ({
        ...item,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      }))
    );
    setCurrentIndex(5);
  }, []);

  useEffect(() => {
    if (currentIndex === 0) return; // Don't run this effect on initial mount

    const delay = 1000 + (Math.random() * 2000); // Random delay between 1 and 3 seconds
    const timer = setTimeout(() => {
      
      const nextIndex = currentIndex % liveMarketHeadlines.length;
      
      const newHeadline: LiveHeadline = {
        ...liveMarketHeadlines[nextIndex],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      };

      // Add new headline to the top, and keep the list at a max of 20 items.
      setHeadlines(prev => [newHeadline, ...prev.slice(0, 19)]);
      setCurrentIndex(prev => prev + 1);

    }, delay);
    
    return () => clearTimeout(timer);
  }, [currentIndex]);

  return (
    <Card className="bg-[#121212] border-gray-800">
        <CardHeader>
            <CardTitle className="text-white">Live News Intel</CardTitle>
        </CardHeader>
        <CardContent>
            <ul className="space-y-4">
                {headlines.map((item, index) => (
                    <li key={`${item.headline}-${index}`} className={cn(
                        "flex items-start gap-4 p-4 rounded-lg bg-gray-900/50 animate-in fade-in-0 slide-in-from-top-5",
                        "border-l-4",
                        item.source.toLowerCase().includes('reuters') ? 'border-blue-400' :
                        item.source.toLowerCase().includes('economic times') ? 'border-red-400' :
                        item.source.toLowerCase().includes('wall street journal') ? 'border-green-400' :
                        'border-yellow-400'
                    )}>
                        <div className="flex-1">
                            <p className="font-medium text-white">{item.headline}</p>
                            <p className="text-sm text-gray-400 mt-1">{item.source}</p>
                        </div>
                        <div className="text-right text-xs text-gray-500 w-24 shrink-0">
                            {item.time}
                        </div>
                    </li>
                ))}
                <li className="flex items-center gap-2 text-gray-500 mt-4 p-4">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    <span>Awaiting next update...</span>
                </li>
            </ul>
        </CardContent>
    </Card>
  );
}
