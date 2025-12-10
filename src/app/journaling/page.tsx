"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ChartContainer } from "@/components/ui/chart";
import { 
  AreaChart, Area, 
  LineChart, Line, 
  BarChart, Bar, 
  ScatterChart, Scatter,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Label
} from "recharts";
import { 
  profitAndRevenueData,
  profitAndLossData,
  revenueByMonthData,
  operationalExpensesData,
  tradePredictionsData,
  historyOfTradesData,
  tradeCopierData,
  expenseBreakdownData
} from "@/lib/static-journaling-data";

const chartConfig = {
  profit: { color: "#34D399" },
  revenue: { color: "#10B981" },
  loss: { color: "#A1A1AA" },
  expenses1: { color: "#34D399" },
  expenses2: { color: "#A1A1AA" },
};

export default function JournalingPage() {
  return (
    <div className="bg-black text-white w-full p-4 sm:p-6 lg:p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Profit and Revenue */}
        <Card className="bg-[#121212] border-gray-800 lg:col-span-1">
          <CardHeader>
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle className="text-white">Profit and Revenue</CardTitle>
                    <CardDescription>Top line revenue, bottom line profit</CardDescription>
                </div>
                <Badge variant="outline" className="text-green-400 border-green-400 bg-green-400/10">+4%</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <ResponsiveContainer>
                <AreaChart data={profitAndRevenueData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                  <XAxis dataKey="name" tick={{ fill: 'white' }} />
                  <YAxis tick={{ fill: 'white' }}/>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                    labelStyle={{ color: '#d1d5db' }}
                  />
                  <Area type="monotone" dataKey="revenue" stackId="1" stroke={chartConfig.revenue.color} fill={chartConfig.revenue.color} fillOpacity={0.6} />
                  <Area type="monotone" dataKey="profit" stackId="1" stroke={chartConfig.profit.color} fill={chartConfig.profit.color} fillOpacity={0.8} />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Profit and Loss */}
        <Card className="bg-[#121212] border-gray-800">
          <CardHeader>
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle className="text-white">Profit and Loss</CardTitle>
                    <CardDescription>Top line profit, bottom line loss</CardDescription>
                </div>
                <Badge variant="outline" className="text-green-400 border-green-400 bg-green-400/10">+11%</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <ResponsiveContainer>
                <LineChart data={profitAndLossData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                    <XAxis dataKey="name" tick={{ fill: 'white' }} />
                    <YAxis tick={{ fill: 'white' }}/>
                    <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}/>
                    <Legend />
                    <Line type="monotone" dataKey="profit" stroke={chartConfig.profit.color} dot={false} />
                    <Line type="monotone" dataKey="loss" stroke={chartConfig.loss.color} strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Revenue Month by Month */}
        <Card className="bg-[#121212] border-gray-800">
          <CardHeader>
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle className="text-white">Revenue Month by Month</CardTitle>
                    <CardDescription>Graph representing the revenue month by month</CardDescription>
                </div>
                <Badge variant="outline" className="text-green-400 border-green-400 bg-green-400/10">+14%</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <ResponsiveContainer>
                <BarChart data={revenueByMonthData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                  <XAxis dataKey="name" tick={{ fill: 'white' }} />
                  <YAxis tick={{ fill: 'white' }}/>
                  <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}/>
                  <Bar dataKey="revenue" fill={chartConfig.revenue.color} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        
        {/* Operational Expenses */}
        <Card className="bg-[#121212] border-gray-800">
          <CardHeader>
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle className="text-white">Operational Expenses</CardTitle>
                    <CardDescription>Monthly operational expense trends</CardDescription>
                </div>
                <Badge variant="outline" className="text-yellow-400 border-yellow-400 bg-yellow-400/10">+2%</Badge>
            </div>
          </CardHeader>
          <CardContent>
             <ChartContainer config={chartConfig} className="h-[180px] w-full">
              <ResponsiveContainer>
                <LineChart data={operationalExpensesData} margin={{ top: 5, right: 20, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                    <XAxis dataKey="name" tick={{ fill: 'white' }} />
                    <YAxis tick={{ fill: 'white' }} domain={[2500, 10000]}/>
                    <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}/>
                    <Line type="monotone" dataKey="expenses1" stroke={chartConfig.expenses1.color} strokeWidth={2} dot={{r: 4}}/>
                    <Line type="monotone" dataKey="expenses2" stroke={chartConfig.expenses2.color} strokeWidth={2} dot={{r: 4}}/>
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Winning Ratio */}
        <Card className="bg-[#121212] border-gray-800">
          <CardHeader>
            <CardTitle className="text-white">Winning Ratio</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-around">
            <div className="relative h-32 w-32">
                <ChartContainer config={{}} className="h-full w-full">
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie data={[{ value: 83 }, { value: 17 }]} dataKey="value" startAngle={90} endAngle={-270} innerRadius="70%" outerRadius="85%" cornerRadius={5} cy="50%">
                                <Cell fill="#34D399" />
                                <Cell fill="#374151" />
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                </ChartContainer>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">83%</span>
                </div>
            </div>
            <div className="text-sm space-y-2 text-white">
              <p>Total Trades: <span className="font-bold text-white">83</span></p>
              <p>Losses in Trading: <span className="text-white">Losses are down 25%</span></p>
              <p>Profit Margins: <span className="text-white">Margins up by 30%</span></p>
            </div>
          </CardContent>
        </Card>

        {/* Trade Predictions */}
        <Card className="bg-[#121212] border-gray-800">
          <CardHeader>
            <div className="flex justify-between items-start">
                <div>
                    <CardTitle className="text-white">Trade Predictions</CardTitle>
                </div>
                <Badge variant="outline" className="text-yellow-400 border-yellow-400 bg-yellow-400/10">64%</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer config={{}} className="h-[180px] w-full">
                <ResponsiveContainer>
                    <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <CartesianGrid stroke="rgba(255, 255, 255, 0.1)" />
                        <XAxis type="number" dataKey="x" name="value" domain={[0, 200]} tick={{ fill: 'white' }} label={{ value: '$', position: 'insideBottomRight', offset: 0, fill: 'white' }}/>
                        <YAxis type="number" dataKey="y" name="price" domain={[0, 12]} tick={{ fill: 'white' }} label={{ value: '$', position: 'insideTopLeft', offset: 0, fill: 'white' }}/>
                        <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
                        <Scatter name="Predictions" data={tradePredictionsData} fill="#A1A1AA" />
                    </ScatterChart>
                </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* History of Trades taken */}
        <Card className="bg-[#121212] border-gray-800">
          <CardHeader>
             <div className="flex justify-between items-start">
                <CardTitle className="text-white">History of Trades taken</CardTitle>
                <Badge variant="secondary" className="text-white">124 products</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-white">ID</TableHead>
                  <TableHead className="text-white">Avg Price</TableHead>
                  <TableHead className="text-white">Total Price</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {historyOfTradesData.map((trade) => (
                  <TableRow key={trade.id}>
                    <TableCell className="text-white">{trade.id}</TableCell>
                    <TableCell className="text-white">{trade.avgPrice}</TableCell>
                    <TableCell className="text-white">{trade.totalPrice}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Trade Copier */}
        <Card className="bg-[#121212] border-gray-800">
          <CardHeader>
            <div className="flex justify-between items-start">
                <CardTitle className="text-white">Trade Copier</CardTitle>
                <Badge variant="outline" className="border-yellow-400 text-yellow-400">50 latest transactions</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-white">ID</TableHead>
                  <TableHead className="text-white">Trader</TableHead>
                  <TableHead className="text-white">Amount</TableHead>
                  <TableHead className="text-white">Count</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tradeCopierData.map((trade) => (
                  <TableRow key={trade.id}>
                    <TableCell className="text-white">{trade.id}</TableCell>
                    <TableCell className="text-white">{trade.trader}</TableCell>
                    <TableCell className="text-white">{trade.amount}</TableCell>
                    <TableCell className="text-white">{trade.count}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Expense Breakdown By Category */}
        <Card className="bg-[#121212] border-gray-800">
          <CardHeader>
            <div className="flex justify-between items-start">
                <CardTitle className="text-white">Expense Breakdown By Category</CardTitle>
                 <Badge variant="outline" className="text-green-400 border-green-400 bg-green-400/10">+4%</Badge>
            </div>
          </CardHeader>
          <CardContent className="flex justify-around items-center h-[180px]">
            {expenseBreakdownData.map((item, index) => (
                 <div key={index} className="relative h-24 w-24">
                    <ChartContainer config={{}} className="h-full w-full">
                        <ResponsiveContainer>
                             <PieChart>
                                <Pie data={[{ value: item.value }, { value: 100 - item.value }]} dataKey="value" startAngle={90} endAngle={-270} innerRadius="70%" outerRadius="85%" cornerRadius={5}>
                                    <Cell fill="#34D399" />
                                    <Cell fill="#374151" />
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                     <div className="absolute inset-0 flex items-center justify-center flex-col">
                        <span className="text-lg font-bold text-white">{item.value}%</span>
                    </div>
                </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
