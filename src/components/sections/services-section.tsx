import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Layers, CandlestickChart, Users, ArrowRightLeft } from 'lucide-react';

const services = [
  {
    icon: <Layers className="w-8 h-8 text-primary" />,
    title: "Asset Tokenization Engine",
    description: "Our robust engine digitizes ownership of real-world assets, from fine art to venture capital funds, creating fully-compliant and transferable digital tokens.",
  },
  {
    icon: <ArrowRightLeft className="w-8 h-8 text-primary" />,
    title: "Decentralized Exchange",
    description: "Trade a diverse range of tokenized assets 24/7. Our on-chain order book provides transparent price discovery and instant settlement.",
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: "Yield-Bearing Liquidity Pools",
    description: "Enhance your returns by providing liquidity to our asset pools. Earn trading fees and other incentives in a secure, non-custodial environment.",
  },
  {
    icon: <CandlestickChart className="w-8 h-8 text-primary" />,
    title: "Institutional-Grade Analytics",
    description: "Access advanced portfolio tracking, risk assessment tools, and market data dashboards to inform your investment decisions.",
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">An Ecosystem of Financial Tools</h2>
        <p className="section-subtitle">
          SwarmVerse offers an integrated suite of services designed for the next generation of finance. We empower both individuals and institutions with the tools needed to thrive in the on-chain economy.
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
