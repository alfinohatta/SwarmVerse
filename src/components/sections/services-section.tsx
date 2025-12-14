import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Layers, CandlestickChart, Users, ArrowRightLeft } from 'lucide-react';

const services = [
  {
    icon: <Layers className="w-8 h-8 text-primary" />,
    title: "Asset Tokenization",
    description: "Convert real-world assets like equities, real estate, and bonds into transferable digital tokens on the blockchain.",
  },
  {
    icon: <CandlestickChart className="w-8 h-8 text-primary" />,
    title: "Decentralized Trading",
    description: "Trade tokenized assets 24/7 in a non-custodial and transparent environment through our decentralized exchange.",
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: "Liquidity Pools",
    description: "Earn fees by providing liquidity to multi-asset pools, enabling efficient trading and price discovery for all users.",
  },
  {
    icon: <ArrowRightLeft className="w-8 h-8 text-primary" />,
    title: "Peer-to-Peer (dOTC) Swaps",
    description: "Execute large trades directly with other participants in a secure, peer-to-peer manner without impacting market prices.",
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Our Core Services</h2>
        <p className="section-subtitle">
          SwarmVerse provides a comprehensive suite of tools for the modern investor, combining institutional-grade features with the accessibility of DeFi.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card key={service.title}>
              <CardHeader>
                {service.icon}
                <CardTitle className="pt-4 font-headline">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
