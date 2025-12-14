import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HomeSection() {

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background pt-20 pb-10 sm:pt-32 sm:pb-20">
      <div className="section-container">
        <div className="grid lg:grid-cols-1 gap-12 items-center">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
              Unlocking Global Asset Liquidity.
              <span className="block text-primary">On-Chain. Compliant. Instant.</span>
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground md:text-xl">
              SwarmVerse is pioneering the future of finance by tokenizing real-world assets. Our institutional-grade infrastructure provides the foundation for a new, democratized financial system where value flows freely, transparently, and efficiently.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <a href="#collections">
                  Explore Tokenized Assets <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#contact">For Institutions</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
