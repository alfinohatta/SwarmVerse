import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const pricingTiers = [
  {
    name: "Explorer",
    price: "Free",
    description: "For individuals starting their journey into tokenized assets.",
    features: [
      "Access to public asset pools",
      "Decentralized trading",
      "Community support",
      "Up to $10,000 AUM"
    ],
    cta: "Start Exploring",
    isFeatured: false,
  },
  {
    name: "Investor",
    price: "$49",
    pricePeriod: "/month",
    description: "For active investors seeking advanced tools and more opportunities.",
    features: [
      "All Explorer features",
      "Access to exclusive asset offerings",
      "AI portfolio analysis",
      "Priority support",
      "Up to $100,000 AUM",
    ],
    cta: "Become an Investor",
    isFeatured: true,
  },
  {
    name: "Institutional",
    price: "Custom",
    description: "For businesses and financial institutions requiring bespoke solutions.",
    features: [
      "All Investor features",
      "Custom tokenization services",
      "Dedicated account manager",
      "API access & integration",
      "Unlimited AUM",
    ],
    cta: "Contact Sales",
    isFeatured: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Pricing Plans</h2>
        <p className="section-subtitle">
          Choose a plan that fits your investment strategy. All plans are transparent, flexible, and designed for growth.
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
