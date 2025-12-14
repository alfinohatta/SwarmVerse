import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowRight } from "lucide-react";

const jobOpenings = [
  {
    title: "Senior Blockchain Engineer (Go/Rust)",
    location: "Remote",
    description: "Design and implement the core protocol logic for our next-generation asset platform. Deep expertise in distributed systems and cryptography is required.",
  },
  {
    title: "Quantitative Financial Analyst",
    location: "New York / London",
    description: "Develop and backtest novel financial models for tokenized derivatives and structured products. A strong background in econometrics and data science is essential.",
  },
  {
    title: "Head of User Experience (UX)",
    location: "Remote",
    description: "Lead the design vision for our entire product suite. You will be responsible for creating intuitive, beautiful, and accessible interfaces for a global audience.",
  },
  {
    title: "Global Head of Compliance",
    location: "Singapore / Hong Kong",
    description: "Lead our legal and compliance strategy across multiple jurisdictions. You will navigate the evolving regulatory landscape of digital assets.",
  },
];

export default function CareersSection() {
  return (
    <section id="careers" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Join Us in Building a New Financial Paradigm</h2>
        <p className="section-subtitle">
          We are a globally distributed team of pioneers, builders, and visionaries passionate about creating a more open and equitable financial system. If you are a problem-solver who thrives on cutting-edge challenges, we invite you to apply.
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
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">View All Open Roles</Button>
        </div>
      </div>
    </section>
  );
}
