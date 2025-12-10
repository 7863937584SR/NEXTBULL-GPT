
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, PlusCircle } from "lucide-react";

export default function ReportsPage() {
  return (
    <div className="bg-black text-white w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Financial Reports</h1>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            New Report
          </Button>
        </div>
        <div className="flex flex-col items-center justify-center text-center py-20 bg-[#121212] rounded-lg border border-dashed border-gray-700">
            <FileText className="h-16 w-16 text-gray-500 mb-4" />
            <h2 className="text-2xl font-semibold mb-2">No Reports Yet</h2>
            <p className="text-gray-400 mb-6">
                Your generated financial reports will appear here.
            </p>
            <Button variant="outline">
                Generate a Report from Chat
            </Button>
        </div>
      </div>
    </div>
  );
}
