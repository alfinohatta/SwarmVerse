import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Layers, ArrowRightLeft, Users, CandlestickChart } from 'lucide-react';

const services = [
  {
    icon: <Layers className="w-8 h-8 text-primary" />,
    title: "Asset Tokenization Suite",
    description: "Our end-to-end service for converting illiquid assets into compliant, tradable digital securities on a high-performance blockchain.",
  },
  {
    icon: <ArrowRightLeft className="w-8 h-8 text-primary" />,
    title: "Global Order Book Exchange",
    description: "Trade tokenized assets 24/7 on our decentralized exchange, featuring a transparent on-chain order book for fair price discovery.",
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: "Yield-Generating Liquidity Pools",
    description: "Provide liquidity to asset pools and earn a share of trading fees. A secure, passive income stream powered by smart contracts.",
  },
  {
    icon: <CandlestickChart className="w-8 h-8 text-primary" />,
    title: "Institutional-Grade Analytics",
    description: "Leverage our powerful suite of data tools for portfolio management, risk assessment, and real-time market intelligence.",
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">An Integrated Ecosystem for On-Chain Finance</h2>
        <p className="section-subtitle">
          SwarmVerse delivers a complete set of institutional-grade tools and services, empowering individuals and organizations to confidently participate in the digital asset economy.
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
