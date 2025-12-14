import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

const pricingTiers = [
  {
    name: "Explorer",
    price: "0.25%",
    pricePeriod: "/ transaction",
    description: "For individuals entering the 3D asset economy and building a portfolio of digital twins.",
    features: [
      "Access to all public 3D asset markets",
      "Self-custody wallet for digital objects",
      "Advanced 3D portfolio visualizer",
      "Community forum & knowledge base"
    ],
    cta: "Start Exploring",
    isFeatured: false,
  },
  {
    name: "Architect",
    price: "$99",
    pricePeriod: "/month",
    description: "For professional traders and funds requiring institutional-grade rendering and API tools.",
    features: [
      "All Explorer features",
      "Access to primary issuance rendering pipeline",
      "Full API access for programmatic interaction",
      "Dedicated build-support manager",
      "24/7 priority technical support",
    ],
    cta: "Become an Architect",
    isFeatured: true,
  },
  {
    name: "World Builder",
    price: "Bespoke",
    description: "For asset owners and institutions seeking to construct and distribute entire 3D asset ecosystems.",
    features: [
      "All Architect features",
      "Custom 3D asset rendering engine",
      "White-glove legal & physics structuring",
      "Global distribution network access",
      "Dedicated world-building & support teams",
    ],
    cta: "Contact Us",
    isFeatured: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Pricing for a New Reality</h2>
        <p className="section-subtitle">
          Our model is designed for clarity and depth. We provide transparent pricing structures that scale with your immersion, from individual collectors to the architects of new digital economies.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3 items-start">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} className={tier.isFeatured ? "border-primary shadow-2xl shadow-primary/20 transition-all duration-300 hover:-translate-y-2" : "transition-all duration-300 hover:shadow-xl hover:-translate-y-2"}>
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
