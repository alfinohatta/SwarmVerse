import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    quote: "SwarmVerse has completely changed how I view my portfolio. Being able to invest in fractional real estate alongside my crypto holdings is a game-changer.",
    name: "Alex Johnson",
    title: "Retail Investor",
    avatarId: "testimonial-avatar-1"
  },
  {
    quote: "The compliance framework gave our fund the confidence to explore DeFi. The platform is robust, secure, and the support is excellent. A truly institutional-grade solution.",
    name: "Samantha Chen",
    title: "Hedge Fund Manager",
    avatarId: "testimonial-avatar-2"
  },
  {
    quote: "Tokenizing a portion of our company's equity on Swarm was seamless. It opened up a new global pool of investors for us. Highly recommended.",
    name: "David Rodriguez",
    title: "Startup CEO",
    avatarId: "testimonial-avatar-3"
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-secondary">
      <div className="section-container">
        <h2 className="section-title">What Our Users Say</h2>
        <p className="section-subtitle">
          Discover why investors and institutions trust SwarmVerse to bring their assets on-chain.
        </p>
        <div className="mt-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-4xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => {
                const avatar = PlaceHolderImages.find(img => img.id === testimonial.avatarId);
                return (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1 h-full">
                      <Card className="h-full flex flex-col">
                        <CardContent className="flex-1 flex flex-col justify-between p-6">
                            <blockquote className="text-lg italic text-muted-foreground">
                            " {testimonial.quote} "
                            </blockquote>
                            <div className="mt-6 flex items-center gap-4">
                                {avatar && (
                                    <Avatar>
                                        <AvatarImage src={avatar.imageUrl} alt={testimonial.name} data-ai-hint={avatar.imageHint} />
                                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                )}
                                <div>
                                    <p className="font-semibold font-headline">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                                </div>
                            </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex"/>
            <CarouselNext className="hidden sm:flex"/>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
