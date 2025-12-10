
import MarineTrafficWidget from "@/components/marine-traffic-widget";

export default function MarketTracePage() {
  return (
    <div className="bg-black text-white w-full h-full flex flex-col">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-grow flex flex-col">
        <h1 className="text-4xl font-bold mb-8">Market Trace: Live Shipping Map</h1>
        <div className="flex-grow rounded-lg overflow-hidden border-2 border-gray-700">
          <MarineTrafficWidget />
        </div>
      </div>
    </div>
  );
}
