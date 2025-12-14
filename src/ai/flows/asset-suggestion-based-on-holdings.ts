'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting real-world asset investments based on a user's current holdings and preferences.
 *
 * The flow uses AI to analyze market trends and asset correlations to provide personalized investment suggestions.
 *
 * @interface AssetSuggestionBasedOnHoldingsInput - Defines the input schema for the asset suggestion flow.
 * @interface AssetSuggestionBasedOnHoldingsOutput - Defines the output schema for the asset suggestion flow.
 * @function assetSuggestionBasedOnHoldings - The main function to trigger the asset suggestion flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssetSuggestionBasedOnHoldingsInputSchema = z.object({
  holdings: z
    .array(
      z.object({
        assetType: z.string().describe('The type of asset (e.g., equity, bond, real estate).'),
        ticker: z.string().describe('The ticker symbol or identifier of the asset.'),
        quantity: z.number().describe('The quantity of the asset held.'),
      })
    )
    .describe('The user s current asset holdings.'),
  preferences: z
    .array(z.string())
    .describe('The user s investment preferences (e.g., high growth, low risk, specific sectors).'),
  riskTolerance: z
    .string()
    .describe('The risk tolerance of the user (e.g., high, medium, low).'),
});
export type AssetSuggestionBasedOnHoldingsInput = z.infer<
  typeof AssetSuggestionBasedOnHoldingsInputSchema
>;

const AssetSuggestionBasedOnHoldingsOutputSchema = z.object({
  suggestions: z
    .array(
      z.object({
        assetType: z.string().describe('The type of asset suggested.'),
        ticker: z.string().describe('The ticker symbol or identifier of the suggested asset.'),
        reason: z.string().describe('The reason for suggesting this asset.'),
      })
    )
    .describe('A list of suggested real-world assets to invest in.'),
});
export type AssetSuggestionBasedOnHoldingsOutput = z.infer<
  typeof AssetSuggestionBasedOnHoldingsOutputSchema
>;

export async function assetSuggestionBasedOnHoldings(
  input: AssetSuggestionBasedOnHoldingsInput
): Promise<AssetSuggestionBasedOnHoldingsOutput> {
  return assetSuggestionBasedOnHoldingsFlow(input);
}

const assetSuggestionBasedOnHoldingsPrompt = ai.definePrompt({
  name: 'assetSuggestionBasedOnHoldingsPrompt',
  input: {schema: AssetSuggestionBasedOnHoldingsInputSchema},
  output: {schema: AssetSuggestionBasedOnHoldingsOutputSchema},
  prompt: `You are an AI assistant designed to provide investment suggestions based on a user's current holdings and preferences.

  Analyze the user's current holdings, investment preferences, and risk tolerance to suggest potential real-world assets to invest in.

  Holdings:
  {{#each holdings}}
  - {{assetType}}: {{ticker}} (Quantity: {{quantity}})
  {{/each}}

  Preferences: {{preferences}}

  Risk Tolerance: {{riskTolerance}}

  Suggest a few real-world assets (equities, bonds, real estate, commodities) that align with the user's profile and explain why each asset is a suitable investment.

  Format your response as a JSON object with a "suggestions" array. Each suggestion should include the asset type, ticker, and a brief reason.
  `,
});

const assetSuggestionBasedOnHoldingsFlow = ai.defineFlow(
  {
    name: 'assetSuggestionBasedOnHoldingsFlow',
    inputSchema: AssetSuggestionBasedOnHoldingsInputSchema,
    outputSchema: AssetSuggestionBasedOnHoldingsOutputSchema,
  },
  async input => {
    const {output} = await assetSuggestionBasedOnHoldingsPrompt(input);
    return output!;
  }
);
