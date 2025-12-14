import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const pricingTiers = [
  {
    name: "Individual",
    price: "Free",
    description: "For individual investors looking to build a diversified portfolio of on-chain assets.",
    features: [
      "Access to all public asset marketplaces",
      "Advanced portfolio analytics",
      "Decentralized, peer-to-peer trading",
      "Community and knowledge base support"
    ],
    cta: "Start Investing",
    isFeatured: false,
  },
  {
    name: "Professional",
    price: "$499",
    pricePeriod: "/month",
    description: "For active traders and funds requiring institutional-grade tools and access.",
    features: [
      "All Individual features",
      "Access to exclusive primary offerings",
      "Advanced API for automated trading",
      "Dedicated relationship manager",
      "Priority 24/7 technical support",
    ],
    cta: "Upgrade to Professional",
    isFeatured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Bespoke solutions for asset issuers, financial institutions, and exchanges.",
    features: [
      "All Professional features",
      "End-to-end asset tokenization engine",
      "White-label platform solutions",
      "Custom legal & compliance frameworks",
      "Dedicated engineering & support teams",
    ],
    cta: "Contact Enterprise Sales",
    isFeatured: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Pricing for Every Class of Investor</h2>
        <p className="section-subtitle">
          From individual investors to global financial institutions, we offer a plan that provides the tools you need to succeed in the on-chain economy. Our pricing is transparent and built for scale.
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
