import { config } from 'dotenv';
config();

import '@/ai/flows/generate-template-from-prompt.ts';
import '@/ai/flows/chat.ts';
import '@/ai/flows/create-financial-report.ts';
import '@/ai/flows/sentiment-analysis.ts';
import '@/ai/flows/get-insider-sentiment.ts';
import '@/ai/tools/market-data.ts';
