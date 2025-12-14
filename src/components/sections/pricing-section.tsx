import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const pricingTiers = [
  {
    name: "Explorer",
    price: "Free",
    description: "Perfect for newcomers eager to explore the on-chain asset landscape.",
    features: [
      "Access to public asset marketplaces",
      "Core portfolio analytics tools",
      "Decentralized trading features",
      "Support via community channels"
    ],
    cta: "Begin Exploring",
    isFeatured: false,
  },
  {
    name: "Professional",
    price: "$99",
    pricePeriod: "/month",
    description: "For serious investors requiring advanced capabilities and premium access.",
    features: [
      "All Explorer features",
      "Entry to exclusive pre-IPO asset sales",
      "Advanced quantitative risk models",
      "Dedicated 24/7 priority support",
      "Up to $1M Assets Under Management",
    ],
    cta: "Go Professional",
    isFeatured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Custom-built solutions for financial institutions, funds, and corporations.",
    features: [
      "All Professional features",
      "White-glove asset tokenization service",
      "Designated institutional account manager",
      "Full API access and custom integrations",
      "Bespoke custody and treasury solutions",
    ],
    cta: "Contact Sales",
    isFeatured: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Transparent Plans for Every Ambition</h2>
        <p className="section-subtitle">
          Choose a plan that scales with your needs. From your first tokenized purchase to managing a vast institutional portfolio, our pricing is straightforward and designed for growth.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 items-start">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={tier.isFeatured ? "border-primary shadow-2xl shadow-primary/20" : ""}>
              <CardHeader className="text-center">
                <CardTitle className="font-headline">{tier.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  {tier.pricePeriod && <span className="text-muted-foreground">{tier.pricePeriod}</span>}
                </div>
                <CardDescription className="pt-2">{tier.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className={tier.isFeatured ? "w-full" : "w-full bg-accent text-accent-foreground hover:bg-accent/90"}>
                  {tier.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
