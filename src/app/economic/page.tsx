
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { gdpData, gdpPerCapitaData, inflationData } from '@/lib/static-economic-data';

export default function EconomicPage() {

  const chartConfig = {
    gdp: {
      label: "Real GDP (Billions of USD)",
      color: "hsl(var(--chart-1))",
    },
    gdpPerCapita: {
        label: "Real GDP per Capita (USD)",
        color: "hsl(var(--chart-2))",
    },
    inflation: {
        label: "Inflation Rate (%)",
        color: "hsl(var(--chart-3))",
    }
  };

  return (
    <div className="bg-black text-white w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-8">Economic Data</h1>
        <div className="space-y-8">
            <Card className="bg-[#121212] border-gray-800">
            <CardHeader>
                <CardTitle className="text-white">US Real GDP (Quarterly)</CardTitle>
                <CardDescription>Source: U.S. Bureau of Economic Analysis, retrieved from FRED</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={gdpData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                            <XAxis 
                                dataKey="date" 
                                tick={{ fill: 'white' }} 
                                tickLine={{ stroke: 'white' }}
                                dy={10}
                                tickFormatter={(tick) => new Date(tick).getFullYear().toString()}
                                minTickGap={40}
                            />
                            <YAxis 
                                tick={{ fill: 'white' }} 
                                tickLine={{ stroke: 'white' }}
                                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}T`}
                                domain={['dataMin', 'dataMax']}
                            />
                            <Tooltip
                            content={({ active, payload, label }) => {
                                if (active && payload && payload.length) {
                                return (
                                    <div className="p-2 bg-gray-800 border border-gray-700 rounded-md shadow-lg">
                                    <p className="label text-white">{`${label}`}</p>
                                    <p className="intro" style={{color: chartConfig.gdp.color}}>{`GDP: $${payload[0].value.toLocaleString()}B`}</p>
                                    </div>
                                );
                                }
                                return null;
                            }}
                            />
                            <Line type="monotone" dataKey="value" stroke={chartConfig.gdp.color} strokeWidth={2} dot={false} name="GDP" />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </CardContent>
            </Card>

            <Card className="bg-[#121212] border-gray-800">
                <CardHeader>
                    <CardTitle className="text-white">US Real GDP per Capita (Quarterly)</CardTitle>
                    <CardDescription>Source: U.S. Bureau of Economic Analysis, retrieved from FRED</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="h-[400px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={gdpPerCapitaData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                                <XAxis 
                                    dataKey="date" 
                                    tick={{ fill: 'white' }} 
                                    tickLine={{ stroke: 'white' }}
                                    dy={10}
                                    tickFormatter={(tick) => new Date(tick).getFullYear().toString()}
                                    minTickGap={40}
                                />
                                <YAxis 
                                    tick={{ fill: 'white' }} 
                                    tickLine={{ stroke: 'white' }}
                                    tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                                    domain={['dataMin', 'dataMax']}
                                />
                                <Tooltip
                                content={({ active, payload, label }) => {
                                    if (active && payload && payload.length) {
                                    return (
                                        <div className="p-2 bg-gray-800 border border-gray-700 rounded-md shadow-lg">
                                        <p className="label text-white">{`${label}`}</p>
                                        <p className="intro" style={{color: chartConfig.gdpPerCapita.color}}>{`GDP per Capita: $${payload[0].value.toLocaleString()}`}</p>
                                        </div>
                                    );
                                    }
                                    return null;
                                }}
                                />
                                <Line type="monotone" dataKey="value" stroke={chartConfig.gdpPerCapita.color} strokeWidth={2} dot={false} name="GDP per Capita"/>
                            </LineChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>

            <Card className="bg-[#121212] border-gray-800">
                <CardHeader>
                    <CardTitle className="text-white">US Inflation Rate (Annual)</CardTitle>
                    <CardDescription>Source: World Bank, retrieved from FRED</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="h-[400px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={inflationData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                                <XAxis 
                                    dataKey="date" 
                                    tick={{ fill: 'white' }} 
                                    tickLine={{ stroke: 'white' }}
                                    dy={10}
                                    tickFormatter={(tick) => new Date(tick).getFullYear().toString()}
                                    minTickGap={10}
                                />
                                <YAxis 
                                    tick={{ fill: 'white' }} 
                                    tickLine={{ stroke: 'white' }}
                                    tickFormatter={(value) => `${value}%`}
                                />
                                <Tooltip
                                content={({ active, payload, label }) => {
                                    if (active && payload && payload.length) {
                                    return (
                                        <div className="p-2 bg-gray-800 border border-gray-700 rounded-md shadow-lg">
                                        <p className="label text-white">{`${new Date(label).getFullYear()}`}</p>
                                        <p className="intro" style={{color: chartConfig.inflation.color}}>{`Inflation: ${payload[0].value.toFixed(2)}%`}</p>
                                        </div>
                                    );
                                    }
                                    return null;
                                }}
                                />
                                <Bar dataKey="value" fill={chartConfig.inflation.color} name="Inflation Rate" />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                </CardContent>
            </Card>
            <p className="text-xs text-gray-500 mt-4">Disclaimer: Data displayed is for demonstration purposes only.</p>
        </div>
      </div>
    </div>
  );
}
