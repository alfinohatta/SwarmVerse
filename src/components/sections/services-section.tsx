import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Layers, ArrowRightLeft, Users, CandlestickChart } from 'lucide-react';

const services = [
  {
    icon: <Layers className="w-8 h-8 text-primary" />,
    title: "Digital Asset Issuance",
    description: "A comprehensive, regulation-aware engine to model, create, and deploy tokenized securities representing any real-world asset class.",
  },
  {
    icon: <ArrowRightLeft className="w-8 h-8 text-primary" />,
    title: "Decentralized Trading Venue",
    description: "An on-chain, high-throughput order book exchange designed for institutional-grade liquidity and transparent price discovery.",
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: "Programmable Yield Vaults",
    description: "Supply capital to automated, smart contract-driven liquidity strategies and earn yield from protocol fees in a secure environment.",
  },
  {
    icon: <CandlestickChart className="w-8 h-8 text-primary" />,
    title: "Real-Time Market Data",
    description: "Access granular, real-time and historical on-chain market data through our high-performance API for analytics and risk management.",
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">A Vertically Integrated Platform for Digital Assets</h2>
        <p className="section-subtitle">
          SwarmVerse provides the complete stack for the tokenized asset lifecycle. From issuance and primary market distribution to secondary market trading and sophisticated yield generation, our ecosystem is built for performance and scale.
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
