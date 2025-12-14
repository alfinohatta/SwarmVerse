import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Layers, CandlestickChart, Users, ArrowRightLeft } from 'lucide-react';

const services = [
  {
    icon: <Layers className="w-8 h-8 text-primary" />,
    title: "On-Chain Asset Tokenization",
    description: "Convert ownership of real-world assets like real estate, art, and private equity into secure, compliant, and transferable digital tokens.",
  },
  {
    icon: <ArrowRightLeft className="w-8 h-8 text-primary" />,
    title: "Global Peer-to-Peer Exchange",
    description: "Trade a wide variety of tokenized assets directly with other users around the clock on our transparent and efficient decentralized exchange.",
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: "Decentralized Liquidity Pools",
    description: "Earn passive income by providing liquidity to our asset pools. Benefit from trading fees and other rewards in a secure, smart-contract-driven ecosystem.",
  },
  {
    icon: <CandlestickChart className="w-8 h-8 text-primary" />,
    title: "Advanced Market Analytics",
    description: "Make informed decisions with our suite of professional-grade tools, including portfolio tracking, risk analysis, and real-time market data.",
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">A Comprehensive Suite of Financial Services</h2>
        <p className="section-subtitle">
          SwarmVerse provides a fully integrated ecosystem of tools for the modern digital economy. We offer everything needed for individuals and institutions to engage with tokenized assets.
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
