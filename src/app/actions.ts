'use server';

import { z } from 'zod';
import {
  assetSuggestionBasedOnHoldings,
  type AssetSuggestionBasedOnHoldingsInput,
} from '@/ai/flows/asset-suggestion-based-on-holdings';

const holdingsSchema = z.object({
  assetType: z.string(),
  ticker: z.string(),
  quantity: z.number(),
});

const formSchema = z.object({
  holdings: z.string().min(1, 'Please enter your current holdings.'),
  riskTolerance: z.enum(['low', 'medium', 'high']),
  preferences: z.array(z.string()).min(1, 'Please select at least one preference.'),
});

export async function getAssetSuggestions(prevState: any, formData: FormData) {
  const validatedFields = formSchema.safeParse({
    holdings: formData.get('holdings'),
    riskTolerance: formData.get('riskTolerance'),
    preferences: formData.getAll('preferences'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // A simple parser for the textarea holdings.
  // A real app would use a more robust structured input method.
  const holdings: AssetSuggestionBasedOnHoldingsInput['holdings'] = validatedFields.data.holdings
    .split('\n')
    .map(line => {
      const parts = line.split(',');
      if (parts.length === 3) {
        const quantity = parseFloat(parts[2]);
        return {
          assetType: parts[0]?.trim() || 'Unknown',
          ticker: parts[1]?.trim() || 'Unknown',
          quantity: isNaN(quantity) ? 0 : quantity,
        };
      }
      return null;
    })
    .filter((h): h is { assetType: string; ticker: string; quantity: number; } => h !== null && h.quantity > 0);

  if (holdings.length === 0) {
    return {
      message: 'Invalid holdings format. Please use: type, ticker, quantity on each line.',
      errors: { holdings: ['Invalid holdings format.'] }
    };
  }

  const aiInput: AssetSuggestionBasedOnHoldingsInput = {
    holdings,
    riskTolerance: validatedFields.data.riskTolerance,
    preferences: validatedFields.data.preferences,
  };

  try {
    const result = await assetSuggestionBasedOnHoldings(aiInput);
    return {
      message: 'success',
      suggestions: result.suggestions,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An error occurred while fetching suggestions. Please try again.',
    };
  }
}
