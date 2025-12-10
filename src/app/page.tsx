
"use client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ArrowUp, Bot, Paperclip, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { chat, ChatOutput } from "@/ai/flows/chat";
import { createFinancialReport } from "@/ai/flows/create-financial-report";
import Image from 'next/image';


const placeholders = [
  "Analyze the market for me today.",
  "Do a sentiment analysis of a particular stock.",
  "Show me the latest news about a particular stock.",
  "What’s happening in the US markets today?",
  "Give me an update on the Indian markets.",
  "Who are the top gainers and losers right now?",
  "Summarize today’s economic calendar.",
  "What’s the outlook for a particular sector this week?",
  "Compare two particular stocks.",
  "Create a financial report for a particular company.",
];

type Message = {
  sender: "user" | "ai";
  text: string;
  image?: string;
  insights?: string[];
  suggestions?: string[];
};

export default function Home() {
  const [currentPlaceholder, setCurrentPlaceholder] = useState(placeholders[0]);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [showMore, setShowMore] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [image, setImage] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prevIndex) => (prevIndex + 1) % placeholders.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setCurrentPlaceholder(placeholders[placeholderIndex]);
  }, [placeholderIndex]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleStream = async (stream: ReadableStream<string | ChatOutput>) => {
      const reader = stream.getReader();
      const decoder = new TextDecoder();
      let isFirstChunk = true;

      const pump = async () => {
        const { value, done } = await reader.read();
        if (done) {
          setLoading(false);
          return;
        }
        
        const chunk = typeof value === 'string' ? value : decoder.decode(value, { stream: true });

        try {
          // Attempt to parse the chunk as the final JSON object
          const finalOutput = JSON.parse(chunk) as ChatOutput;
          setMessages((prev) => {
            const newMessages = [...prev];
            if (newMessages.length > 0 && newMessages[newMessages.length - 1].sender === 'ai') {
              newMessages[newMessages.length - 1].insights = finalOutput.insights;
              newMessages[newMessages.length - 1].suggestions = finalOutput.suggestions;
            }
            return newMessages;
          });
        } catch (e) {
          // If parsing fails, it's a text chunk
          if (isFirstChunk) {
            setMessages((prev) => [...prev, { sender: 'ai', text: chunk }]);
            isFirstChunk = false;
          } else {
            setMessages((prev) => {
              const newMessages = [...prev];
              if (newMessages.length > 0 && newMessages[newMessages.length - 1].sender === 'ai') {
                newMessages[newMessages.length - 1].text += chunk;
              }
              return newMessages;
            });
          }
        }
        
        return pump();
      };
      
      await pump();
    };

  const handleSubmit = async (customPrompt?: string) => {
    const currentPrompt = customPrompt || prompt;
    if (!currentPrompt || loading) return;

    const newMessages: Message[] = [...messages, { sender: "user", text: currentPrompt, image: image || undefined }];
    setMessages(newMessages);
    setPrompt("");
    setImage(null);
    setLoading(true);

    try {
       if (currentPrompt.toLowerCase().includes('create financial report') || currentPrompt.toLowerCase().includes('create a financial report')) {
        const companyMatch = currentPrompt.match(/for\s+([A-Za-z\s]+)\s+\(([^)]+)\)/);
        if (companyMatch) {
          const company = companyMatch[1].trim();
          const ticker = companyMatch[2].trim();
          const report = await createFinancialReport({ company, ticker });
          setMessages((prev) => [...prev, { sender: 'ai', text: report }]);
        } else {
          setMessages((prev) => [...prev, { sender: 'ai', text: "Please specify the company and ticker symbol to create a financial report, for example: 'Create a financial report for Apple (AAPL)'.", insights: [], suggestions: [] }]);
        }
        setLoading(false);
      } else {
        const stream = await chat({
          message: currentPrompt,
          imageDataUri: image || undefined,
        });
        setLoading(false);
        await handleStream(stream);
      }
    } catch (e) {
      console.error(e);
      setLoading(false);
      setMessages((prevMessages) => [...prevMessages, { sender: "ai", text: "Sorry, I encountered an error. Please try again." }]);
    }
  };
  
  const handleSuggestionClick = (suggestion: string) => {
    if (messages.length > 0) {
      handleSubmit(suggestion);
    } else {
      setPrompt(suggestion);
      textareaRef.current?.focus();
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const items = event.clipboardData.items;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image') !== -1) {
        const file = items[i].getAsFile();
        if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
            setImage(reader.result as string);
          };
          reader.readAsDataURL(file);
          event.preventDefault(); // Prevent pasting image data as text
        }
        break; // Handle first image found
      }
    }
  };

  return (
    <div className="flex flex-col w-full max-w-7xl mx-auto px-4 h-full">
      {messages.length === 0 ? (
        <div className="flex flex-col items-center justify-center w-full h-full">
          <div className="w-full flex flex-col items-center">
            <h1 className="text-4xl font-bold text-center mb-8">
              What can I help with?
            </h1>
            <div className="w-full max-w-4xl">
              {image && (
                <div className="relative mb-2 ml-4 p-2 bg-[#2a2a2a] rounded-lg w-fit">
                  <Image src={image} alt="Upload preview" width={80} height={80} className="rounded-md object-cover"/>
                  <Button variant="ghost" size="icon" className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 rounded-full h-6 w-6" onClick={() => setImage(null)}>
                    <X className="h-4 w-4"/>
                  </Button>
                </div>
              )}
              <div className="relative">
                <Textarea
                  ref={textareaRef}
                  placeholder={currentPlaceholder}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onPaste={handlePaste}
                  className="bg-[#1e1e1e] border-none rounded-3xl pt-6 px-20 text-lg w-full h-24 resize-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                  disabled={loading}
                />
                <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-4 bottom-4 bg-[#333333] hover:bg-gray-500 rounded-full h-10 w-10"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={loading}
                >
                  <Paperclip className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 bottom-4 bg-[#333333] hover:bg-gray-500 rounded-full h-10 w-10"
                  onClick={() => handleSubmit()}
                  disabled={loading || !prompt}
                >
                  {loading ? (
                      <div className="w-5 h-5 border-t-2 border-white rounded-full animate-spin" />
                  ) : (
                      <ArrowUp className="h-5 w-5" />
                  )}
                </Button>
              </div>
            </div>
            <div className="flex justify-center items-center gap-2 mt-4 flex-wrap">
              <Button variant="outline" className="rounded-full bg-transparent border-gray-600 hover:bg-gray-800" onClick={() => handleSuggestionClick("Analyze the market for Tesla (TSLA)")}>
                Analyse the market
              </Button>
              <Button variant="outline" className="rounded-full bg-transparent border-gray-600 hover:bg-gray-800" onClick={() => handleSuggestionClick("Sentimental analysis of ")}>
                Sentimental analysis
              </Button>
              <Button variant="outline" className="rounded-full bg-transparent border-gray-600 hover:bg-gray-800" onClick={() => handleSuggestionClick("Fundamental news of ")}>
                Fundamental news
              </Button>
              {!showMore ? (
                <Button
                  variant="outline"
                  className="rounded-full bg-transparent border-gray-600 hover:bg-gray-800"
                  onClick={() => setShowMore(true)}
                >
                  More
                </Button>
              ) : (
                <>
                  <Button variant="outline" className="rounded-full bg-transparent border-gray-600 hover:bg-gray-800" onClick={() => handleSuggestionClick("News analysis of ")}>
                    News analysis
                  </Button>
                  <Button variant="outline" className="rounded-full bg-transparent border-gray-600 hover:bg-gray-800" onClick={() => handleSuggestionClick("Technicals of ")}>
                    Technicals
                  </Button>
                  <Button variant="outline" className="rounded-full bg-transparent border-gray-600 hover:bg-gray-800" onClick={() => handleSuggestionClick("Insights on ")}>
                    Insights
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      ) : (
        <>
          <div ref={chatContainerRef} className="flex-grow overflow-y-auto pt-8 pb-4 space-y-6 scrollbar-hide">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex items-start gap-4 ${message.sender === 'user' ? 'justify-end' : ''}`}
              >
                {message.sender === 'ai' && (
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 overflow-hidden">
                    <Image src="/asdfg.png" alt="logo" width={32} height={32} className="object-cover w-full h-full" />
                  </div>
                )}
                <div className="flex flex-col gap-4">
                  <div
                    className={`max-w-4xl p-4 rounded-xl ${
                      message.sender === 'user'
                        ? 'bg-black'
                        : 'bg-[#121212]'
                    }`}
                  >
                    {message.image && (
                      <div className="mb-4">
                        <Image src={message.image} alt="User upload" width={200} height={200} className="rounded-md"/>
                      </div>
                    )}
                    <p className="whitespace-pre-wrap">{message.text}</p>
                    {message.insights && message.insights.length > 0 && (
                      <div className="mt-4">
                        <h3 className="font-bold">Insights</h3>
                        <ul className="list-disc pl-5 space-y-1">
                          {message.insights.map((insight, i) => (
                            <li key={i}>{insight}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                  {message.sender === 'ai' && message.suggestions && message.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {message.suggestions.map((suggestion, i) => (
                        <Button
                          key={i}
                          variant="outline"
                          className="rounded-full bg-transparent border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white"
                          onClick={() => handleSuggestionClick(suggestion)}
                        >
                          {suggestion}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
             {loading && (
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center gap-2 flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center overflow-hidden">
                      <Image src="/asdfg.png" alt="logo" width={32} height={32} className="object-cover w-full h-full" />
                  </div>
                  <div className="w-5 h-5 border-t-2 border-white rounded-full animate-spin" />
                </div>
                <div className="max-w-4xl p-4 rounded-xl bg-[#121212]">
                   {/* Optionally, you can add a placeholder text or skeleton loader here */}
                </div>
              </div>
            )}
          </div>
          <div className="pb-8">
            <div className="w-full flex flex-col items-center">
              <div className="w-full max-w-4xl">
                {image && (
                  <div className="self-start relative mb-2 ml-4 p-2 bg-[#2a2a2a] rounded-lg">
                    <Image src={image} alt="Upload preview" width={80} height={80} className="rounded-md object-cover"/>
                    <Button variant="ghost" size="icon" className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 rounded-full h-6 w-6" onClick={() => setImage(null)}>
                      <X className="h-4 w-4"/>
                    </Button>
                  </div>
                )}
                <div className="relative w-full">
                  <Textarea
                    ref={textareaRef}
                    placeholder="Ask anything..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onPaste={handlePaste}
                    className="bg-[#1e1e1e] border-gray-600 rounded-xl pt-4 pr-16 pl-14 text-lg w-full resize-none focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:outline-none"
                    disabled={loading}
                  />
                  <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-[#333333] hover:bg-gray-500 rounded-full h-10 w-10"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={loading}
                  >
                    <Paperclip className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-[#333333] hover:bg-gray-500 rounded-full h-10 w-10"
                    onClick={() => handleSubmit()}
                    disabled={loading || !prompt}
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-t-2 border-white rounded-full animate-spin" />
                    ) : (
                      <ArrowUp className="h-5 w-5" />
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
