
"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { chatData, type Chat } from "@/lib/static-chat-data";
import { MessageSquare, Search, Check, CheckCheck, Paperclip, Smile, Mic, Phone, Video, Star, Users, Briefcase } from "lucide-react";
import ProfessionalsPage from "../professionals/page";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ChatPage() {
  const [selectedChat, setSelectedChat] = useState<Chat | null>(chatData[0]);
  const [activeTab, setActiveTab] = useState('chats');

  const getReadStatusIcon = (status: 'sent' | 'delivered' | 'read') => {
    switch (status) {
      case 'read':
        return <CheckCheck className="h-4 w-4 text-blue-500" />;
      case 'delivered':
        return <CheckCheck className="h-4 w-4" />;
      case 'sent':
        return <Check className="h-4 w-4" />;
      default:
        return null;
    }
  };


  return (
    <div className="flex flex-col h-full w-full bg-black text-white border-t border-gray-700">
      <div className="flex flex-1 overflow-hidden">
      {/* Left Panel: Chat List */}
      <div className="flex flex-col w-[30%] min-w-[300px] max-w-[450px] border-r border-gray-700 bg-black">
        <div className="bg-black p-2 border-b border-gray-700 h-16 flex items-center">
            <Tabs defaultValue="chats" className="w-full" onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2 bg-gray-900">
                <TabsTrigger value="chats" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black text-yellow-400">Chats</TabsTrigger>
                <TabsTrigger value="professionals" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black text-yellow-400">Professionals</TabsTrigger>
              </TabsList>
            </Tabs>
        </div>
        <div className="flex-1 overflow-y-auto custom-scrollbar scroll-smooth">
            {activeTab === 'chats' && (
            <>
                <div className="p-2 border-b border-gray-700">
                    <div className="relative w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                        placeholder="Search or start a new chat"
                        className="bg-gray-900 border-gray-700 rounded-lg pl-10 h-9 text-sm text-yellow-400 placeholder-yellow-400 focus:ring-0"
                        />
                    </div>
                </div>
                <ul className="divide-y divide-gray-800">
                    {chatData.map((chat) => (
                    <li
                        key={chat.id}
                        className={`flex items-center p-3 cursor-pointer ${selectedChat?.id === chat.id ? 'bg-gray-800' : 'hover:bg-gray-900'}`}
                        onClick={() => setSelectedChat(chat)}
                    >
                        <Avatar className="h-12 w-12 mr-4">
                        <AvatarImage src={chat.avatar} alt={chat.name} />
                        <AvatarFallback>{chat.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center space-x-1 min-w-0">
                            <p className="text-base font-medium text-yellow-400 truncate">
                                {chat.name}
                            </p>
                            {['Jamie Dimon', 'Ray Dalio', 'Warren Buffett'].includes(chat.name) && (
                                <Star className="h-4 w-4 text-blue-500 fill-current" />
                            )}
                            </div>
                            <p className={`text-xs shrink-0 ml-2 ${chat.unreadCount ? 'text-green-400' : 'text-gray-400'}`}>
                            {chat.timestamp}
                            </p>
                        </div>
                        <div className="flex justify-between items-start">
                            <div className="flex items-center text-sm text-gray-400 mt-1 min-w-0">
                            {chat.readStatus && getReadStatusIcon(chat.readStatus)}
                            <p className="truncate ml-1">{chat.lastMessage}</p>
                            </div>
                            {chat.unreadCount > 0 && (
                            <span className="bg-green-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center shrink-0">
                                {chat.unreadCount}
                            </span>
                            )}
                        </div>
                        </div>
                    </li>
                    ))}
                </ul>
            </>
            )}
        </div>
      </div>

      {/* Right Panel: Content */}
      <div className="flex-1 flex flex-col bg-black">
        {activeTab === 'professionals' ? (
          <ProfessionalsPage />
        ) : selectedChat ? (
          <>
            <header className="flex items-center justify-between p-3 bg-black h-16 border-b border-gray-700">
              <div className="flex items-center flex-1">
                <Avatar className="h-10 w-10 mr-4">
                  <AvatarImage src={selectedChat.avatar} alt={selectedChat.name} />
                  <AvatarFallback>{selectedChat.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex items-center space-x-2">
                  <h2 className="text-lg font-medium text-yellow-400">{selectedChat.name}</h2>
                  {['Jamie Dimon', 'Ray Dalio', 'Warren Buffett'].includes(selectedChat.name) && (
                    <Star className="h-5 w-5 text-blue-500 fill-current" />
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button className="text-yellow-400 hover:text-yellow-300"><Video className="w-5 h-5"/></button>
                <button className="text-yellow-400 hover:text-yellow-300"><Phone className="w-5 h-5"/></button>
                <button className="text-yellow-400 hover:text-yellow-300">
                  <svg fill="currentColor" viewBox="0 0 20 20" width="20" height="20"><path d="M10 12a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0-6a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm0 12a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"></path></svg>
                </button>
              </div>
            </header>

            <main className="flex-1 overflow-y-auto p-6">
              <div className="flex flex-col space-y-4">
                {selectedChat.messages.map(msg => (
                  <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-md p-3 rounded-lg ${msg.sender === 'me' ? 'bg-gray-900' : 'bg-gray-800'}`}>
                      <p className="text-sm text-yellow-400">{msg.text}</p>
                      <div className="flex items-center justify-end mt-1">
                        <p className="text-xs text-gray-500 mr-2">{msg.timestamp}</p>
                        {msg.sender === 'me' && msg.status && getReadStatusIcon(msg.status)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </main>

            <footer className="bg-black border-t border-gray-700 p-3 flex items-center">
              <button className="text-yellow-400 hover:text-yellow-300 mx-2"><Smile /></button>
              <button className="text-yellow-400 hover:text-yellow-300 mx-2"><Paperclip /></button>
              <Input
                placeholder="Type a message"
                className="bg-gray-900 border-gray-700 rounded-lg h-10 text-sm text-yellow-400 placeholder-gray-500 focus:ring-0 flex-1"
              />
              <button className="text-yellow-400 hover:text-yellow-300 mx-2"><Mic /></button>
            </footer>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center bg-black text-center p-8">
              <div className="max-w-md">
              <h2 className="text-3xl font-light text-yellow-300 mb-2">NextBull Close Communication</h2>
              <p className="text-gray-400 text-sm">
                  Send and receive messages with your financial contacts. <br/>
                  Get real-time insights and data from NextBull GPT.
              </p>
              <div className="mt-8 text-xs text-gray-500 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  End-to-end encrypted
              </div>
              </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
