import { Zap, Globe, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutSection() {
  const features = [
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: 'Democratizing Finance',
      description: 'Our core belief is that financial markets should be open to all. We are dismantling old barriers to create a truly inclusive global economy.',
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Radical Efficiency',
      description: 'By automating complex processes with smart contracts, we deliver a trading experience that is faster, cheaper, and more reliable than legacy systems.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Unyielding Security',
      description: 'We integrate institutional-grade security and a compliance-first mindset into our platform, providing a trusted and transparent investment ecosystem.',
    },
  ];

  return (
    <section id="about" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">The Architects of a New Economy</h2>
        <p className="section-subtitle">
          At SwarmVerse, we are more than just a platform; we are a movement. Our mission is to re-engineer the infrastructure of financial markets using the power of blockchain. We are dedicated to transforming the world's illiquid assets into divisible, tradable, and programmable digital instruments, laying the groundwork for a more dynamic and equitable financial future.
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
