"use client";

import { Separator } from "@/components/ui/separator";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col min-h-screen">
      <div className="flex-grow text-center">
        <h1 className="text-6xl my-4">
          Introducing NextBull GPT
        </h1>
        <p className="text-lg max-w-3xl mx-auto mt-8">
          The most powerful data platform for the financial markets with real time decision making
        </p>
        <Separator className="my-8 bg-gray-800" />
        <div className="text-lg max-w-3xl mx-auto text-left space-y-6">
          <p>
            The first version of NextBull GPT is trained on various different financial data, from news to reports to live market prices. It interacts in a conversational way, allowing it to answer followup questions, admit its mistakes, and challenge incorrect premises.
          </p>
          <p>
            We are excited to introduce NextBull GPT to get users' feedback and learn about its strengths and weaknesses. By combining the real power of top AI models, we are making real-time decision making from vast amounts of data processing possible.
          </p>
        </div>
      </div>
    </div>
  );
}
