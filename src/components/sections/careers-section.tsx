import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowRight } from "lucide-react";

const jobOpenings = [
  {
    title: "Senior Blockchain Engineer",
    location: "Remote",
    description: "Architect and build the core components of our next-generation decentralized asset platform. Deep expertise in Solidity and EVM is required.",
  },
  {
    title: "Product Manager - Tokenization",
    location: "Global",
    description: "Define the roadmap and strategy for our real-world asset tokenization engine. Bridge the gap between traditional finance and DeFi.",
  },
  {
    title: "UX/UI Designer",
    location: "Remote",
    description: "Design intuitive and beautiful interfaces for our web and mobile platforms. Create a world-class user experience for investing in tokenized assets.",
  },
  {
    title: "Head of Compliance",
    location: "Zurich, Switzerland",
    description: "Lead our global compliance strategy, ensuring our platform adheres to regulatory requirements across multiple jurisdictions.",
  },
];

export default function CareersSection() {
  return (
    <section id="careers" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Join Our Mission</h2>
        <p className="section-subtitle">
          We are a team of innovators, builders, and visionaries passionate about revolutionizing the financial world. If you're excited about the future of DeFi and tokenization, we want to hear from you.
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
                  Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">View All Openings</Button>
        </div>
      </div>
    </section>
  );
}
