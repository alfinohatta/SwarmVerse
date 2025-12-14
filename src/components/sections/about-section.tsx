import { Zap, Globe, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutSection() {
  const features = [
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: 'Global, Volumetric Markets',
      description: 'We construct a global financial venue where assets are not just listed, but are rendered in true 3D with realistic material properties, accessible from any device.',
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Physics-Based Smart Contracts',
      description: 'Our core protocol simulates real-world ownership physics, automating complex transactions with deterministic, verifiable outcomes based on mass, volume, and interaction.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Structural Security & Compliance',
      description: 'Regulatory compliance and robust security are woven into the very geometry of our assets, ensuring every transaction is as solid as the object it represents.',
    },
  ];

  return (
    <section id="about" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Engineering the Metaverse of Tangible Value</h2>
        <p className="section-subtitle">
          SwarmVerse is more than a platform; it's a new dimension of finance built on hyper-realism. We are laying the foundation for a world where every asset has a persistent, interactive, and provably valuable digital twin, complete with lifelike textures and lighting.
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
