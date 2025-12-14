import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Layers, ArrowRightLeft, Users, CandlestickChart } from 'lucide-react';

const services = [
  {
    icon: <Layers className="w-8 h-8 text-primary" />,
    title: "3D Asset Forging",
    description: "A high-fidelity pipeline to model, render, and mint hyper-realistic digital twin securities from any real-world asset class.",
  },
  {
    icon: <ArrowRightLeft className="w-8 h-8 text-primary" />,
    title: "Immersive Exchange Floor",
    description: "A spatially-aware, on-chain order book that provides a tangible sense of market depth and institutional-grade liquidity.",
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: "Volumetric Yield Vaults",
    description: "Contribute liquidity to 3D, strategy-driven capital pools and earn yield in a visually intuitive and secure environment.",
  },
  {
    icon: <CandlestickChart className="w-8 h-8 text-primary" />,
    title: "Holographic Market Data",
    description: "Access volumetric, real-time market data streams through our high-performance API for truly dimensional analysis.",
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">A Full-Stack Platform for the 3D Economy</h2>
        <p className="section-subtitle">
          SwarmVerse provides the complete toolchain for the digital twin asset lifecycle. From photorealistic rendering and issuance to immersive trading and spatial analytics, our ecosystem is built for a new dimension of finance.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card key={service.title} className="transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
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
