"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Grid3x3, List, ChevronDown } from "lucide-react";

const researchData = [
  {
    category: "Research",
    date: "Sep 5, 2025",
    title: "Why stock markets fluctuate",
    description:
      "Our new research explains the various factors causing stock market fluctuations, including economic indicators, investor sentiment, and global events.",
  },
  {
    category: "Product",
    date: "Aug 28, 2025",
    title: "Introducing Realtime Trading API updates",
    description:
      "We're releasing a more advanced speech-to-text model and new API capabilities including real-time data streaming and automated order execution.",
  },
  {
    category: "Publication",
    date: "Aug 27, 2025",
    title: "Collective investment: public input on our Model Portfolio",
    description:
      "We surveyed over 1,000 investors worldwide on how AI should construct portfolios and compared their views to our Model Portfolio.",
  },
  {
    category: "Publication",
    date: "Aug 22, 2025",
    title: "Accelerating fintech research",
    description:
      "Discover how a specialized AI model, Fin-GPT, helped analyze market data and identify profitable trading strategies.",
  },
];

export default function ResearchPage() {
  return (
    <div className="bg-black text-white w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8">Research</h1>
        <div className="flex justify-between items-center mb-8 flex-wrap">
          <div className="flex items-center space-x-4 overflow-x-auto pb-2">
            {[
              "All",
              "Publication",
              "Conclusion",
              "Milestone",
              "Release",
            ].map((item) => (
              <Button
                key={item}
                variant="ghost"
                className="text-gray-400 hover:text-white"
              >
                {item}
              </Button>
            ))}
          </div>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <Button variant="ghost" className="text-gray-400 hover:text-white">
              Filter <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="ml-2 h-4 w-4"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
            </Button>
            <Button variant="ghost" className="text-gray-400 hover:text-white">
              Sort <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
            <div className="flex items-center">
              <Button variant="ghost" size="icon">
                <Grid3x3 className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <List className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          {researchData.map((item, index) => (
            <div key={index}>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-x-8">
                <div className="md:col-span-1 mb-2 md:mb-0">
                  <p className="text-sm text-gray-400">{item.category}</p>
                  <p className="text-sm text-gray-500">{item.date}</p>
                </div>
                <div className="md:col-span-3">
                  <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
                  <p className="text-gray-400">{item.description}</p>
                </div>
              </div>
              {index < researchData.length - 1 && <Separator className="mt-10 bg-gray-800" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
