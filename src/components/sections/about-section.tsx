import { Zap, Globe, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutSection() {
  const features = [
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: 'Democratizing Finance',
      description: 'We are breaking down barriers to entry, making institutional-grade assets and complex financial products accessible to everyone, everywhere.',
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Power of Blockchain',
      description: 'Leveraging a compliant blockchain platform, we bring real-world assets on-chain, enabling seamless tokenization, trading, and investment in a unified DeFi environment.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Institutional Grade, For All',
      description: 'SwarmVerse combines institutional-grade compliance and custody with the unparalleled transparency and accessibility of on-chain operations for a secure experience.',
    },
  ];

  return (
    <section id="about" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">The Future of Asset Ownership</h2>
        <p className="section-subtitle">
          SwarmVerse is a revolutionary platform built on Swarm, a compliant blockchain that brings real-world assets on-chain. Our mission is to build a transparent, accessible, and efficient financial ecosystem for a new generation of investors.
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
