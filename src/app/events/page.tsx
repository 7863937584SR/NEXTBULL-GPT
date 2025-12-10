"use client";

import TradingViewWidget from "@/components/tradingview-widget";

export default function EventsPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-8 text-center">Economic Events</h1>
      <div className="flex justify-center h-[700px]">
        <TradingViewWidget />
      </div>
    </div>
  );
}
