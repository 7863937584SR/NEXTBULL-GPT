
"use client";

import { Inter } from "next/font/google";
import "./globals.css";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MessageSquare, PanelLeft, User, Search, Briefcase } from "lucide-react";
import { usePathname } from "next/navigation";
import { Input } from "@/components/ui/input";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isClient, setIsClient] = useState(false);
  const pathname = usePathname();
  const isChatPage = pathname === "/chat";

  useEffect(() => {
    setIsClient(true);
  }, []);
  
  useEffect(() => {
    if (isChatPage) {
      setIsSidebarOpen(false);
    } else {
      setIsSidebarOpen(true);
    }
  }, [pathname, isChatPage]);

  const sidebarLinks = [
    { name: "Economic", path: "/economic" },
    { name: "Research", path: "/research" },
    { name: "News", path: "/news" },
    { name: "Sentimental", path: "/sentimental" },
    { name: "Journaling", path: "/journaling" },
    { name: "Events", path: "/events" },
    { name: "Market Trace", path: "/market-trace" },
    { name: "Reports", path: "/reports" },
    { name: "About", path: "/about" },
  ];

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <div className="bg-black text-white h-screen flex flex-col">
          <header className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between p-4 h-16 bg-black">
            <div className="flex items-center space-x-4">
              <Link href="/" className="text-2xl font-semibold pl-4 cursor-pointer">
                NextBull GPT
              </Link>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className={cn(
                  "text-white hover:text-gray-300",
                  isClient && isChatPage && "hidden"
                )}
              >
                <PanelLeft className="h-5 w-5" />
              </Button>
            </div>
            <div className="flex items-center space-x-2">
              {isClient && isChatPage && (
                <>
                  <div className="relative w-full max-w-xs">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search people"
                      className="bg-gray-900 border-gray-700 rounded-lg pl-10 h-9 text-sm text-yellow-400 placeholder-yellow-400 focus:ring-0"
                    />
                  </div>
                </>
              )}
               <Button variant="ghost" asChild>
                <Link href={isClient && isChatPage ? "/" : "/chat"}>
                  <MessageSquare className="h-5 w-5 mr-2" />
                  {isClient && isChatPage ? "Home" : "NextBull Chat"}
                </Link>
              </Button>
              {isClient && !isChatPage && (
                <Button variant="ghost">
                  <User className="h-5 w-5 mr-2" />
                  Log in
                </Button>
              )}
            </div>
          </header>

          <div className={cn("flex flex-1 h-full pt-16")}>
            {isClient && !isChatPage && (
              <aside
                className={cn(
                  "w-64 p-4 transition-transform duration-300 ease-in-out fixed top-16 bottom-0 left-0 z-20 bg-sidebar text-sidebar-foreground",
                  {
                    "transform -translate-x-full": !isSidebarOpen,
                  }
                )}
              >
                <nav className="flex flex-col h-full justify-between">
                  <div className="flex-1 flex flex-col justify-center pb-20">
                    <ul>
                      {sidebarLinks.map((item) => (
                        <li key={item.name}>
                          <Button
                            variant="ghost"
                            className={cn(
                              "w-full justify-start text-base",
                              pathname.startsWith(item.path) && "bg-black/10"
                            )}
                            asChild
                          >
                            <Link href={item.path}>{item.name}</Link>
                          </Button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ul>
                    <li>
                      <Button variant="ghost" className="w-full justify-start text-base">
                        <User className="mr-2 h-4 w-4" />
                        Profile
                      </Button>
                    </li>
                  </ul>
                </nav>
              </aside>
            )}

            <main
              className={cn(
                "flex-1 transition-all duration-300 ease-in-out",
                {
                  "ml-64": isClient && isSidebarOpen && !isChatPage,
                  "ml-0": !isClient || !isSidebarOpen || isChatPage,
                }
              )}
            >
              {children}
            </main>

          </div>
        </div>
      </body>
    </html>
  );
}
