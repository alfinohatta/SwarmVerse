import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HomeSection() {

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background pt-20 pb-10 sm:pt-32 sm:pb-20">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
              The New Ownership Economy.
              <span className="block text-primary">On-Chain Assets, Real-World Value.</span>
            </h1>
            <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-lg text-muted-foreground md:text-xl">
              SwarmVerse is pioneering the future of finance by bridging the gap between traditional assets and the boundless potential of decentralized technology. Invest in what you know, with the transparency and efficiency you deserve.
            </p>
            <div className="mt-8 flex justify-center lg:justify-start gap-4">
              <Button size="lg" asChild>
                <a href="#collections">
                  Browse Asset Collections <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#contact">Speak to an Expert</a>
              </Button>
            </div>
          </div>
          <div className="relative flex items-center justify-center">
             <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
