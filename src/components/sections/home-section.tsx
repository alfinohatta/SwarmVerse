import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

export default function HomeSection() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-character');

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background pt-20 pb-10 sm:pt-32 sm:pb-20">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
              Tokenize. Trade. Invest.
              <span className="block text-primary">The Future of Finance.</span>
            </h1>
            <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-lg text-muted-foreground md:text-xl">
              Welcome to SwarmVerse. Bring real-world assets on-chain and unlock a new era of financial freedom with our compliant, secure, and unified DeFi environment.
            </p>
            <div className="mt-8 flex justify-center lg:justify-start gap-4">
              <Button size="lg" asChild>
                <a href="#services">
                  Explore Services <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#ai-advisor">AI Advisor</a>
              </Button>
            </div>
          </div>
          <div className="relative flex items-center justify-center">
            {heroImage && (
              <div className="animate-float">
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  width={600}
                  height={600}
                  priority
                  data-ai-hint={heroImage.imageHint}
                  className="rounded-full object-cover shadow-2xl shadow-primary/20"
                />
              </div>
            )}
             <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
