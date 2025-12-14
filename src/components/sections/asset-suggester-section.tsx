'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getAssetSuggestions } from '@/app/actions';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, Loader2, Sparkles } from 'lucide-react';

const initialState = {
  message: '',
  suggestions: [],
  errors: {},
};

const preferences = [
  { id: 'high-growth', label: 'High Growth' },
  { id: 'low-risk', label: 'Low Risk' },
  { id: 'real-estate', label: 'Real Estate' },
  { id: 'commodities', label: 'Commodities' },
  { id: 'tech-sector', label: 'Tech Sector' },
  { id: 'green-energy', label: 'Green Energy' },
];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
      Get Suggestions
    </Button>
  );
}

export default function AssetSuggesterSection() {
  const [state, formAction] = useFormState(getAssetSuggestions, initialState);

  return (
    <section id="ai-advisor" className="bg-secondary">
      <div className="section-container">
        <div className="text-center">
            <h2 className="section-title">Your Personal AI Financial Advisor</h2>
            <p className="section-subtitle">
            Leverage our AI to receive personalized investment suggestions based on your current portfolio and risk tolerance. Discover new opportunities in the world of tokenized assets.
            </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12 items-start">
          <Card>
            <form action={formAction}>
              <CardHeader>
                <CardTitle className="font-headline">Analyze My Portfolio</CardTitle>
                <CardDescription>Fill in your details to get AI-powered insights.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="holdings">Current Holdings</Label>
                  <Textarea
                    id="holdings"
                    name="holdings"
                    placeholder="Enter one asset per line, e.g.&#10;Equity, AAPL, 10&#10;Bond, T-Bill, 5"
                    rows={4}
                  />
                  {state?.errors?.holdings && <p className="text-sm font-medium text-destructive">{state.errors.holdings[0]}</p>}
                </div>

                <div className="space-y-2">
                  <Label>Risk Tolerance</Label>
                  <RadioGroup name="riskTolerance" defaultValue="medium" className="flex gap-4">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="low" id="low" />
                      <Label htmlFor="low">Low</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="medium" id="medium" />
                      <Label htmlFor="medium">Medium</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="high" id="high" />
                      <Label htmlFor="high">High</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label>Investment Preferences</Label>
                  <div className="grid grid-cols-2 gap-4">
                    {preferences.map(item => (
                      <div key={item.id} className="flex items-center space-x-2">
                        <Checkbox id={item.id} name="preferences" value={item.label} />
                        <Label htmlFor={item.id} className="font-normal">
                          {item.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                   {state?.errors?.preferences && <p className="text-sm font-medium text-destructive">{state.errors.preferences[0]}</p>}
                </div>
              </CardContent>
              <CardFooter>
                <SubmitButton />
              </CardFooter>
            </form>
          </Card>
          
          <div className="space-y-6">
            <h3 className="text-2xl font-bold font-headline">Suggestions</h3>
            {state?.message !== 'success' && !state?.suggestions?.length && (
              <Card className="flex flex-col items-center justify-center p-8 text-center bg-background/50 border-dashed">
                <Sparkles className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-muted-foreground">Your personalized suggestions will appear here.</p>
              </Card>
            )}

            {state?.message === 'success' && state.suggestions && state.suggestions.length > 0 && (
              <div className="space-y-4">
                {state.suggestions.map((suggestion: any, index: number) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <span>{suggestion.ticker}</span> 
                        <span className="text-sm font-normal text-muted-foreground">{suggestion.assetType}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>{suggestion.reason}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
            
            {state?.message && state?.message !== 'success' && (
                <Alert variant="destructive">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{state.message}</AlertDescription>
                </Alert>
            )}

            <Alert>
                <Lightbulb className="h-4 w-4" />
                <AlertTitle>Disclaimer</AlertTitle>
                <AlertDescription>
                    These suggestions are generated by an AI and are for informational purposes only. They do not constitute financial advice.
                </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    </section>
  );
}
