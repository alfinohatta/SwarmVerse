import { Zap, Globe, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AboutSection() {
  const features = [
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: 'Global Accessibility',
      description: 'We are committed to breaking down geographical and financial barriers, making high-value assets available to a global audience for the first time.',
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: 'Unmatched Speed & Efficiency',
      description: 'Our platform leverages a state-of-the-art compliant blockchain to provide instantaneous trade settlement and drastically reduce transactional overhead.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Fortress-Level Security',
      description: 'With a foundation of institutional-grade security and regulatory compliance, SwarmVerse offers a secure and transparent environment for your investments.',
    },
  ];

  return (
    <section id="about" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">The Future of Asset Tokenization</h2>
        <p className="section-subtitle">
          At SwarmVerse, we envision a future where all assets are liquid and accessible. Our mission is to harness blockchain technology to create a more inclusive and efficient global market. We are turning illiquid, real-world assets into programmable, tradable digital tokens, building a financial system for tomorrow.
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
