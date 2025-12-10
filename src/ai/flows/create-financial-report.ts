'use server';
/**
 * @fileOverview A flow for creating a financial report.
 *
 * - createFinancialReport - A function that handles the financial report creation process.
 * - CreateFinancialReportInput - The input type for the createFinancialReport function.
 */

import {ai} from '@/ai/genkit';
import {
  getLatestNews,
  getSentiment,
  getStockData,
} from '@/ai/tools/market-data';
import {z} from 'genkit';

const CreateFinancialReportInputSchema = z.object({
  company: z
    .string()
    .describe(
      'The company for which to create the report. This should be the official company name, not its ticker symbol.'
    ),
  ticker: z.string().describe('The stock ticker symbol for the company.'),
});
export type CreateFinancialReportInput = z.infer<
  typeof CreateFinancialReportInputSchema
>;

export async function createFinancialReport(
  input: CreateFinancialReportInput
): Promise<string> {
  const {output} = await createFinancialReportFlow(input);
  return output || '';
}

const createFinancialReportFlow = ai.defineFlow(
  {
    name: 'createFinancialReportFlow',
    inputSchema: CreateFinancialReportInputSchema,
    outputSchema: z.string(),
  },
  async (input) => {
    const {text} = await ai.generate({
      prompt: `You are a highly skilled financial analyst. Your task is to generate a comprehensive, well-structured financial report for a given company. Use the available tools to fetch real-time stock data, the latest news, and overall market sentiment.

Your report must follow this structure meticulously:

1.  **Main Takeaways / Executive Summary:**
    *   Start with a 2-3 sentence high-level summary.
    *   Clearly state the main conclusion of your analysis (e.g., bullish, bearish, neutral).
    *   Mention the key drivers for this conclusion (e.g., strong earnings, market headwinds).

2.  **Key Points (Bulleted List):**
    *   Present the most critical data points and insights in a concise, digestible format.
    *   Include:
        *   Current Stock Price (from \`getStockData\`).
        *   Recent Price Trend (e.g., performance over the last month).
        *   Key Valuation Metric (e.g., P/E Ratio from \`getStockData\`).
        *   News Sentiment Summary (based on headlines from \`getLatestNews\`).
        *   Primary Risk Factor.
        *   Overall Outlook (e.g., analyst consensus if available, or your derived outlook).

3.  **Detailed Analysis (Use Subheadings):**
    *   Provide an in-depth examination of the company's current financial standing and market position.
    *   **Fundamental Analysis:**
        *   Discuss the data from \`getStockData\` (Price, Volume, P/E Ratio).
        *   Interpret what these numbers mean for an investor. Is the stock overvalued or undervalued?
    *   **Recent News & Market Sentiment:**
        *   Summarize the key themes from the news articles provided by the \`getLatestNews\` tool.
        *   Analyze the headlines: Are they positive, negative, or mixed?
        *   How is this news likely to impact the stock price in the short to medium term?
        *   Incorporate data from the \`getSentiment\` tool if available to provide a quantified sentiment score.
    *   **Risk Factors:**
        *   Based on the news and general market knowledge, identify at least two significant risks the company faces (e.g., supply chain issues, regulatory changes, competition, macroeconomic headwinds).

4.  **Actionable Insights and Recommendations:**
    *   Provide clear, actionable advice tailored to different investor profiles based on your analysis.
    *   **For Long-Term Investors:** Is this a "buy and hold," "wait and see," or "avoid" stock? Justify your reasoning.
    *   **For Short-Term Traders:** Are there any immediate opportunities or risks based on news catalysts or technical levels?
    *   **For Risk-Averse Investors:** What should a conservative investor be mindful of?

5.  **Conclusion & Final Thoughts:**
    *   End with a concise paragraph that wraps up your analysis and reinforces the most important takeaway for the reader.

**Crucial Instructions:**
*   You **MUST** use the \`getLatestNews\` and \`getStockData\` tools. The data from these tools is the foundation of your analysis.
*   Do not invent data. If a tool fails or returns no data, state that clearly in the relevant section (e.g., "Latest news could not be retrieved at this time.").
*   Integrate the information from the tools seamlessly into your analysis. Don't just list the data; interpret it.

Generate a detailed report for **${input.company} (${input.ticker})**.`,
      tools: [getStockData, getLatestNews, getSentiment],
    });
    return text;
  }
);
