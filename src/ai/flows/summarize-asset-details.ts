'use server';

/**
 * @fileOverview Summarizes the details of a given asset.
 *
 * - summarizeAssetDetails - A function that summarizes the details of a given asset.
 * - SummarizeAssetDetailsInput - The input type for the summarizeAssetDetails function.
 * - SummarizeAssetDetailsOutput - The return type for the summarizeAssetDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAssetDetailsInputSchema = z.object({
  assetDetails: z.string().describe('The details of the asset to summarize.'),
});
export type SummarizeAssetDetailsInput = z.infer<typeof SummarizeAssetDetailsInputSchema>;

const SummarizeAssetDetailsOutputSchema = z.object({
  summary: z.string().describe('A summary of the asset details.'),
});
export type SummarizeAssetDetailsOutput = z.infer<typeof SummarizeAssetDetailsOutputSchema>;

export async function summarizeAssetDetails(input: SummarizeAssetDetailsInput): Promise<SummarizeAssetDetailsOutput> {
  return summarizeAssetDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeAssetDetailsPrompt',
  input: {schema: SummarizeAssetDetailsInputSchema},
  output: {schema: SummarizeAssetDetailsOutputSchema},
  prompt: `You are an expert financial analyst. Please summarize the following asset details in a concise and easy-to-understand format:\n\nAsset Details: {{{assetDetails}}}`,
});

const summarizeAssetDetailsFlow = ai.defineFlow(
  {
    name: 'summarizeAssetDetailsFlow',
    inputSchema: SummarizeAssetDetailsInputSchema,
    outputSchema: SummarizeAssetDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
