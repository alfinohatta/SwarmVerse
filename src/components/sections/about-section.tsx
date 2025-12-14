import { Zap, Globe, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutSection() {
  const features = [
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: 'Global by Design',
      description: 'We are engineering a financial system without borders, where any asset can be accessed by any qualified investor, anywhere in the world, 24/7.',
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Protocol-Driven Efficiency',
      description: 'Our technology automates the entire asset lifecycle—from issuance to settlement—drastically reducing overhead and eliminating counterparty risk.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Compliance-Native Architecture',
      description: 'We build regulatory adherence directly into our protocol, ensuring every transaction is fully compliant while providing institutional-level security and transparency.',
    },
  ];

  return (
    <section id="about" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Engineering the Financial Rails of Tomorrow</h2>
        <p className="section-subtitle">
          SwarmVerse is not just a platform; we are a collective of first-principle thinkers, engineers, and financial architects committed to building a new, more equitable financial operating system. We believe tokenization is the key to unlocking trillions in illiquid value and creating a more efficient global market.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center">
              <CardHeader>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  {feature.icon}
                </div>
                <CardTitle className="mt-4 font-headline">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
