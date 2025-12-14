import { Zap, Globe, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutSection() {
  const features = [
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: 'Universal Market Access',
      description: 'We are dismantling traditional financial barriers, opening up global access to previously illiquid or exclusive asset classes for everyone, everywhere.',
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Blockchain Efficiency',
      description: 'By leveraging a high-throughput, compliant blockchain, we enable instant settlement, automated processes, and reduced overhead for all asset transactions.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Uncompromising Security',
      description: 'SwarmVerse integrates institutional-grade compliance and multi-layered security protocols, ensuring your assets are protected within a regulated and transparent ecosystem.',
    },
  ];

  return (
    <section id="about" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Redefining Asset Ownership</h2>
        <p className="section-subtitle">
          SwarmVerse is built on the core belief that asset ownership should be transparent, liquid, and accessible to all. Our platform leverages the power of the Swarm compliant blockchain to transform real-world assets into programmable, tradable digital tokens. We are creating a more equitable and efficient financial future.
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
