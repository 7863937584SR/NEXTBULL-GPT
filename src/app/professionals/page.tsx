
"use client";

import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { User, Activity, Briefcase, TrendingUp, Landmark } from "lucide-react";

const professionals = [
  {
    icon: <User className="w-8 h-8 text-yellow-400" />,
    title: "Financial Analyst",
    description: "Experts in financial planning, analysis, and forecasting to help make informed business decisions."
  },
  {
    icon: <Activity className="w-8 h-8 text-yellow-400" />,
    title: "Chartered Financial Analyst (CFA)",
    description: "Globally recognized professionals in investment management and financial analysis."
  },
  {
    icon: <Briefcase className="w-8 h-8 text-yellow-400" />,
    title: "Trader/Dealer",
    description: "Specialists in buying and selling financial instruments on behalf of clients or their firm."
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-yellow-400" />,
    title: "Portfolio Manager",
    description: "Professionals who manage investment portfolios to meet the financial goals of their clients."
  },
  {
    icon: <Landmark className="w-8 h-8 text-yellow-400" />,
    title: "Investment Banker",
    description: "Experts who help corporations and governments raise capital and provide strategic financial advice."
  }
];

export default function ProfessionalsPage() {
  return (
    <div className="bg-black text-white min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-yellow-400">Market Professionals</h1>
          <p className="text-lg text-gray-400 mt-2">Connect with experts in the financial industry.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {professionals.map((prof, index) => (
            <Card key={index} className="bg-[#121212] border-gray-800 hover:border-yellow-400 transition-colors duration-300">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="bg-gray-800 p-3 rounded-lg">
                    {prof.icon}
                </div>
                <div>
                  <CardTitle className="text-xl text-yellow-400">{prof.title}</CardTitle>
                </div>
              </CardHeader>
              <CardDescription className="p-6 pt-0 text-gray-400">
                {prof.description}
              </CardDescription>
            </Card>
          ))}
           <Card className="bg-[#121212] border-dashed border-2 border-gray-600 hover:border-yellow-400 flex items-center justify-center transition-colors duration-300">
                <div className="text-center text-gray-500">
                    <p>More coming soon...</p>
                </div>
           </Card>
        </div>
      </div>
    </div>
  );
}
