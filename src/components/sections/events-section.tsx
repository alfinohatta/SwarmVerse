import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin } from 'lucide-react';

const events = [
  {
    title: "DeFi World Summit",
    date: "November 15-17, 2024",
    location: "Dubai, UAE",
    description: "Join us as our CEO discusses the future of real-world asset tokenization on the main stage.",
    imageId: "event-image-1"
  },
  {
    title: "TokenizeThis: Amsterdam",
    date: "December 5, 2024",
    location: "Amsterdam, Netherlands",
    description: "A deep-dive workshop into the technical and legal frameworks of asset tokenization, hosted by the SwarmVerse team.",
    imageId: "event-image-2"
  },
  {
    title: "Global Blockchain Expo",
    date: "January 20-21, 2025",
    location: "London, UK",
    description: "Visit our booth to see live demos of the SwarmVerse platform and meet the team.",
    imageId: "event-image-3"
  }
];

export default function EventsSection() {
  return (
    <section id="events" className="bg-secondary">
      <div className="section-container">
        <h2 className="section-title">Events & Meetups</h2>
        <p className="section-subtitle">
          Connect with us at industry events around the world. We're always excited to talk about the future of finance and decentralized technology.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => {
            const image = PlaceHolderImages.find(img => img.id === event.imageId);
            return (
              <Card key={event.title} className="overflow-hidden flex flex-col">
                {image && (
                  <div className="aspect-w-16 aspect-h-9">
                    <Image
                      src={image.imageUrl}
                      alt={event.title}
                      width={400}
                      height={250}
                      data-ai-hint={image.imageHint}
                      className="object-cover w-full h-full"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="font-headline">{event.title}</CardTitle>
                  <CardDescription className="space-y-1 pt-2">
                    <span className="flex items-center gap-2"><Calendar className="h-4 w-4" />{event.date}</span>
                    <span className="flex items-center gap-2"><MapPin className="h-4 w-4" />{event.location}</span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-muted-foreground">{event.description}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline">Learn More</Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
