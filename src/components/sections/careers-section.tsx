import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowRight } from "lucide-react";

const jobOpenings = [
  {
    title: "Lead Protocol Developer (Go/Rust)",
    location: "Global Remote",
    description: "Architect the next iteration of our core protocol. Requires deep expertise in consensus algorithms, p2p networking, and advanced cryptography.",
  },
  {
    title: "Senior Financial Engineer",
    location: "New York, NY / Remote",
    description: "Innovate and structure novel tokenized financial products. A strong background in derivatives, fixed income, and quantitative modeling is critical.",
  },
  {
    title: "Director of Product Design",
    location: "Global Remote",
    description: "Own the end-to-end user experience across our entire product ecosystem. You will build and mentor a team to create world-class, intuitive interfaces.",
  },
  {
    title: "International Regulatory Counsel",
    location: "London / Singapore",
    description: "Spearhead our legal and regulatory strategy across key global markets. You will be the expert on digital asset law and financial regulations.",
  },
];

export default function CareersSection() {
  return (
    <section id="careers" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Build the Future of Finance With Us</h2>
        <p className="section-subtitle">
          We are a distributed team of innovators, engineers, and strategists united by a mission to redefine financial markets. If you are driven by complex challenges and have a passion for decentralized technology, we want to hear from you.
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
                  View Application <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">Explore All Opportunities</Button>
        </div>
      </div>
    </section>
  );
}
