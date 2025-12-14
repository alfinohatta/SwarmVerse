import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const pricingTiers = [
  {
    name: "Retail Investor",
    price: "0.25%",
    pricePeriod: "/ transaction",
    description: "For individuals building a modern portfolio of digital assets with unparalleled access.",
    features: [
      "Access to all public asset markets",
      "Self-custody wallet integration",
      "Advanced portfolio tracking & analytics",
      "Community forum & knowledge base"
    ],
    cta: "Start Investing Now",
    isFeatured: false,
  },
  {
    name: "Qualified Investor",
    price: "$99",
    pricePeriod: "/month",
    description: "For sophisticated traders and family offices requiring institutional-grade tools.",
    features: [
      "All Retail Investor features",
      "Access to primary issuance offerings",
      "Full API access for programmatic trading",
      "Dedicated relationship manager",
      "24/7 priority technical support",
    ],
    cta: "Begin Application",
    isFeatured: true,
  },
  {
    name: "Issuance Partner",
    price: "Bespoke",
    description: "For asset owners, funds, and institutions seeking to tokenize and distribute assets.",
    features: [
      "All Qualified Investor features",
      "Custom asset tokenization engine",
      "White-glove legal & structuring support",
      "Global distribution network access",
      "Dedicated engineering & support teams",
    ],
    cta: "Contact Partnership Team",
    isFeatured: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Transparent Pricing for a New Financial Era</h2>
        <p className="section-subtitle">
          Our model is built on transparency and alignment. We provide clear, straightforward pricing structures that scale with your needs, from individual investors to the largest global institutions.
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
