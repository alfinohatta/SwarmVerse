import { Zap, Globe, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutSection() {
  const features = [
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: 'Global Volumetric Markets',
      description: 'We construct a global financial venue where assets are not just listed, but are rendered with sub-millimeter accuracy, featuring procedural textures and dynamic, ray-traced lighting for unparalleled realism.',
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Physics-Based Smart Contracts',
      description: 'Our protocol simulates real-world physics—mass, friction, and refraction—automating complex financial transactions with deterministic outcomes based on an asset\'s physical and material properties.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Structural Security & Compliance',
      description: 'Regulatory compliance is woven into the very geometry of our assets. Security isn\'t a layer; it\'s a fundamental property of the object, as verifiable and solid as its digital matter.',
    },
  ];

  return (
    <section id="about" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Engineering the Metaverse of Tangible Value</h2>
        <p className="section-subtitle">
          SwarmVerse is more than a platform; it's a new dimension of finance built on verifiable reality. We are laying the foundation for a world where every asset has a persistent, interactive, and provably valuable digital twin, rendered with breathtaking fidelity.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:shadow-primary/20">
              <CardHeader className="p-6">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                  {feature.icon}
                </div>
                <CardTitle className="font-headline">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
