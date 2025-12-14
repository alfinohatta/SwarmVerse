import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const pricingTiers = [
  {
    name: "Pioneer",
    price: "Free",
    description: "Ideal for individuals exploring the world of on-chain assets for the first time.",
    features: [
      "Access to all public asset markets",
      "Decentralized trading & swaps",
      "Standard portfolio analytics",
      "Community forum support"
    ],
    cta: "Start Your Journey",
    isFeatured: false,
  },
  {
    name: "Voyager",
    price: "$49",
    pricePeriod: "/month",
    description: "For active investors who need advanced tools and exclusive access.",
    features: [
      "All Pioneer features",
      "Access to exclusive pre-IPO assets",
      "Advanced risk analysis tools",
      "Priority email & chat support",
      "Up to $250,000 AUM",
    ],
    cta: "Upgrade to Voyager",
    isFeatured: true,
  },
  {
    name: "Institutional",
    price: "Custom",
    description: "Bespoke solutions for funds, family offices, and financial institutions.",
    features: [
      "All Voyager features",
      "Custom asset tokenization services",
      "Dedicated account management",
      "Full API access & integration support",
      "Segregated custody solutions",
    ],
    cta: "Contact Institutional Sales",
    isFeatured: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Flexible Plans for Every Investor</h2>
        <p className="section-subtitle">
          Find the perfect fit for your financial ambitions. Our pricing is transparent and designed to scale with you, from your first on-chain investment to managing a diverse institutional portfolio.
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
