
export type Message = {
  id: number;
  sender: 'me' | string;
  text: string;
  timestamp: string;
  status?: 'sent' | 'delivered' | 'read';
};

export type Chat = {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
  readStatus?: 'sent' | 'delivered' | 'read';
  messages: Message[];
};

export const chatData: Chat[] = [
  {
    id: 1,
    name: "NextBull GPT (You)",
    avatar: "https://placehold.co/100x100/4285F4/FFFFFF/png?text=NB",
    lastMessage: "Here's the report for AAPL.",
    timestamp: "09-09-2025",
    unreadCount: 0,
    readStatus: 'read',
    messages: [
      { id: 1, sender: 'me', text: "Create a financial report for Apple (AAPL)", timestamp: "10:30 AM", status: 'read' },
      { id: 2, sender: 'NextBull GPT (You)', text: "Sure, generating the report for Apple (AAPL) now. This might take a moment.", timestamp: "10:31 AM" },
      { id: 3, sender: 'NextBull GPT (You)', text: "Here's the report for AAPL.", timestamp: "10:32 AM" },
    ]
  },
  {
    id: 2,
    name: "Goldman VP",
    avatar: "https://placehold.co/100x100/FBBC05/000000/png?text=GS",
    lastMessage: "Flows are looking heavy on the sell side.",
    timestamp: "11:24 AM",
    unreadCount: 2,
    readStatus: 'delivered',
    messages: [
      { id: 1, sender: 'me', text: "Any color on market flows this morning?", timestamp: "11:23 AM", status: 'read'},
      { id: 2, sender: 'Goldman VP', text: "Flows are looking heavy on the sell side.", timestamp: "11:24 AM" }
    ]
  },
  {
    id: 3,
    name: "JP Morgan Desk",
    avatar: "https://placehold.co/100x100/34A853/FFFFFF/png?text=JPM",
    lastMessage: "We're seeing a large block trade in TSLA.",
    timestamp: "10:58 AM",
    unreadCount: 0,
    messages: [
       { id: 1, sender: 'JP Morgan Desk', text: "We're seeing a large block trade in TSLA.", timestamp: "10:58 AM" }
    ]
  },
  {
    id: 4,
    name: "Jamie Dimon",
    avatar: "https://placehold.co/100x100/EA4335/FFFFFF/png?text=JD",
    lastMessage: "The economic outlook remains uncertain.",
    timestamp: "Yesterday",
    unreadCount: 0,
    readStatus: 'read',
     messages: [
       { id: 1, sender: 'Jamie Dimon', text: "The economic outlook remains uncertain.", timestamp: "Yesterday 09:30 AM" }
    ]
  },
  {
    id: 5,
    name: "Wallstreet Dealer",
    avatar: "https://placehold.co/100x100/777777/FFFFFF/png?text=WD",
    lastMessage: "What's your bid/ask on the 10-year?",
    timestamp: "Yesterday",
    unreadCount: 1,
    messages: [
       { id: 1, sender: 'Wallstreet Dealer', text: "What's your bid/ask on the 10-year?", timestamp: "Yesterday 09:00 AM" }
    ]
  },
  {
    id: 6,
    name: "Warren Buffett",
    avatar: "https://placehold.co/100x100/A020F0/FFFFFF/png?text=WB",
    lastMessage: "Price is what you pay. Value is what you get.",
    timestamp: "Yesterday",
    unreadCount: 0,
    messages: [
      { id: 1, sender: 'Warren Buffett', text: "Price is what you pay. Value is what you get.", timestamp: "Yesterday 08:45 AM" }
    ]
  },
  {
    id: 7,
    name: "Ray Dalio",
    avatar: "https://placehold.co/100x100/00008B/FFFFFF/png?text=RD",
    lastMessage: "The biggest mistake investors make is to believe that what happened in the recent past is likely to persist.",
    timestamp: "2 days ago",
    unreadCount: 0,
    messages: [
      { id: 1, sender: 'Ray Dalio', text: "The biggest mistake investors make is to believe that what happened in the recent past is likely to persist.", timestamp: "2 days ago" }
    ]
  },
  {
    id: 8,
    name: "MS Analyst",
    avatar: "https://placehold.co/100x100/1E90FF/FFFFFF/png?text=MS",
    lastMessage: "Upgrading NVDA to Overweight, price target $150.",
    timestamp: "2 days ago",
    unreadCount: 0,
    messages: [
      { id: 1, sender: 'MS Analyst', text: "Upgrading NVDA to Overweight, price target $150.", timestamp: "2 days ago" }
    ]
  },
  {
    id: 9,
    name: "Order Execution",
    avatar: "https://placehold.co/100x100/FF4500/FFFFFF/png?text=OE",
    lastMessage: "Done. Sold 100k AAPL @ 175.25.",
    timestamp: "3 days ago",
    unreadCount: 0,
    readStatus: 'read',
    messages: [
      { id: 1, sender: 'me', text: "Sell 100k shares of AAPL at market.", timestamp: "3 days ago", status: 'read' },
      { id: 2, sender: 'Order Execution', text: "Working on it.", timestamp: "3 days ago" },
      { id: 3, sender: 'Order Execution', text: "Done. Sold 100k AAPL @ 175.25.", timestamp: "3 days ago" },
    ]
  },
  {
    id: 10,
    name: "Bloomberg Terminal",
    avatar: "https://placehold.co/100x100/000000/FFFFFF/png?text=B",
    lastMessage: "TOP NEWS: US Inflation numbers hotter than expected.",
    timestamp: "3 days ago",
    unreadCount: 3,
    messages: [
      { id: 1, sender: 'Bloomberg Terminal', text: "TOP NEWS: US Inflation numbers hotter than expected.", timestamp: "3 days ago" }
    ]
  },
  {
    id: 11,
    name: "Kathy Wood",
    avatar: "https://placehold.co/100x100/8A2BE2/FFFFFF/png?text=KW",
    lastMessage: "Disruptive innovation is the key to long-term growth.",
    timestamp: "4 days ago",
    unreadCount: 0,
    messages: [
      { id: 1, sender: 'Kathy Wood', text: "Disruptive innovation is the key to long-term growth.", timestamp: "4 days ago" }
    ]
  },
  {
    id: 12,
    name: "Michael Burry",
    avatar: "https://placehold.co/100x100/B22222/FFFFFF/png?text=MB",
    lastMessage: "I may have been early, but I am not wrong.",
    timestamp: "5 days ago",
    unreadCount: 0,
    messages: [
      { id: 1, sender: 'Michael Burry', text: "I may have been early, but I am not wrong.", timestamp: "5 days ago" }
    ]
  },
  {
    id: 13,
    name: "Peter Lynch",
    avatar: "https://placehold.co/100x100/228B22/FFFFFF/png?text=PL",
    lastMessage: "Go for a business that any idiot can run.",
    timestamp: "5 days ago",
    unreadCount: 0,
    messages: [
      { id: 1, sender: 'Peter Lynch', text: "Go for a business that any idiot can run.", timestamp: "5 days ago" }
    ]
  },
  {
    id: 14,
    name: "Carl Icahn",
    avatar: "https://placehold.co/100x100/FFD700/000000/png?text=CI",
    lastMessage: "Some people get rich studying artificial intelligence. Me, I make money studying natural stupidity.",
    timestamp: "6 days ago",
    unreadCount: 0,
    messages: [
       { id: 1, sender: 'Carl Icahn', text: "Some people get rich studying artificial intelligence. Me, I make money studying natural stupidity.", timestamp: "6 days ago" }
    ]
  }
];
