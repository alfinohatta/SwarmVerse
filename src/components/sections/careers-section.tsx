import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowRight } from "lucide-react";

const jobOpenings = [
  {
    title: "Distributed Systems Engineer (Rust)",
    location: "Global Remote",
    description: "Design and implement the next-generation consensus mechanisms and P2P networking layers for our core protocol. Deep expertise in distributed systems is a must.",
  },
  {
    title: "Smart Contract Security Auditor",
    location: "Global Remote",
    description: "Conduct rigorous security audits and formal verification of our Solidity smart contracts. You will be the last line of defense for billions in on-chain value.",
  },
  {
    title: "Quantitative Researcher, DeFi",
    location: "New York / London / Remote",
    description: "Develop and backtest novel yield strategies and automated market-making algorithms. A strong background in mathematics and financial modeling is essential.",
  },
  {
    title: "Head of Digital Asset Compliance",
    location: "Washington D.C. / Global Remote",
    description: "Lead our global regulatory strategy and engagement with financial authorities. You will shape the legal precedents for the entire digital asset industry.",
  },
];

export default function CareersSection() {
  return (
    <section id="careers" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Join a Team Redefining an Industry</h2>
        <p className="section-subtitle">
          We are a globally distributed team of experts dedicated to building the infrastructure for a new financial paradigm. If you are driven by solving intractable problems and thrive in a high-performance environment, we invite you to apply.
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
                  Review Position <ArrowRight className="ml-2 h-4 w-4" />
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
