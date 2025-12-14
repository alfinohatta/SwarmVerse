import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowRight } from "lucide-react";

const jobOpenings = [
  {
    title: "Senior Protocol Engineer (Rust)",
    location: "Remote",
    description: "Architect and build the core infrastructure of our next-generation asset protocol. Deep expertise in Rust and distributed systems is a must.",
  },
  {
    title: "DeFi Product Strategist",
    location: "Global",
    description: "Drive the vision and roadmap for our suite of on-chain financial products. You will live at the intersection of traditional finance and decentralized innovation.",
  },
  {
    title: "Lead Frontend Engineer (React/Next.js)",
    location: "Remote",
    description: "Own the user experience of our platform. You'll lead a team to build beautiful, intuitive, and performant interfaces for a global user base.",
  },
  {
    title: "International Compliance Officer",
    location: "Zurich, Switzerland",
    description: "Navigate the complex global regulatory landscape. Ensure our platform remains compliant across all operating jurisdictions as we expand.",
  },
];

export default function CareersSection() {
  return (
    <section id="careers" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Build the Future of Finance With Us</h2>
        <p className="section-subtitle">
          We are a distributed team of engineers, financial experts, and product visionaries united by a mission to create a more open financial system. If you are driven by complex challenges and thrive in a fast-paced environment, explore our open roles.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {jobOpenings.map((job) => (
            <Card key={job.title} className="flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline">{job.title}</CardTitle>
                <CardDescription className="flex items-center gap-2 pt-2">
                  <MapPin className="h-4 w-4" />
                  {job.location}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-muted-foreground">{job.description}</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline">
                  View Details <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">See All Open Positions</Button>
        </div>
      </div>
    </section>
  );
}
