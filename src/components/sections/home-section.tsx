import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HomeSection() {

  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background pt-20 pb-10 sm:pt-32 sm:pb-20">
      <div className="section-container">
        <div className="grid lg:grid-cols-1 gap-12 items-center">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
              The Genesis of the Volumetric Web.
              <span className="block text-primary">Physically Accurate. Verifiably Scarce. Infinitely Composable.</span>
            </h1>
            <p className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground md:text-xl">
              SwarmVerse pioneers the high-fidelity spatial layer for global markets. We transmute real-world assets into dimensionally-precise, interactive digital objects, complete with algorithmic texturing and ray-traced lighting, forging a new, deeply immersive market reality.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <a href="#collections">
                  Witness the Forging <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#contact">Become an Architect</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
