import { Zap, Globe, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutSection() {
  const features = [
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: 'Dimensionally Accurate Markets',
      description: 'We are architecting a global financial venue where assets are not just represented, but are rendered in true 3D, accessible from any device.',
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Physics-Based Protocol',
      description: 'Our core engine simulates real-world asset behaviors and ownership physics, automating complex transactions with deterministic, verifiable outcomes.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Structural Integrity & Security',
      description: 'Compliance and security are woven into the very geometry of our assets, ensuring every interaction is structurally sound and institutionally secure.',
    },
  ];

  return (
    <section id="about" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Constructing the Metaverse of Value</h2>
        <p className="section-subtitle">
          SwarmVerse is more than a platform; it's a new dimension of finance. We are building the infrastructure for a world where every asset has a persistent, interactive, and valuable digital twin. Our focus is on creating a hyper-realistic and trustworthy economic layer for the internet.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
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
