import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowRight } from "lucide-react";

const jobOpenings = [
  {
    title: "Real-Time Rendering Engineer (Rust/WebGPU)",
    location: "Global Remote",
    description: "Build the core rendering and physics engine for our financial metaverse. Master real-time ray tracing, global illumination, and procedural texture generation for our assets.",
  },
  {
    title: "Smart Contract Security Architect (Solidity/Formal Verification)",
    location: "Global Remote",
    description: "Conduct rigorous security analysis and formal verification of our 3D asset smart contracts. You will secure billions in virtual value tied to real-world physics.",
  },
  {
    title: "Spatial Economist & Market Designer",
    location: "New York / London / Remote",
    description: "Design economic models for 3D environments. Develop novel DeFi strategies for liquidity, price discovery, and value accrual in a physically simulated market.",
  },
  {
    title: "Head of Digital Twin Compliance",
    location: "Washington D.C. / Global Remote",
    description: "Lead our regulatory strategy for a 3D-native financial world. You will set legal precedents for the intersection of real-world law and hyper-realistic virtual economies.",
  },
];

export default function CareersSection() {
  return (
    <section id="careers" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Build the Fabric of a Hyper-Realistic Economy</h2>
        <p className="section-subtitle">
          We are a globally distributed team of engineers, artists, and economists building the infrastructure for a new, immersive financial reality. If you are driven to solve multi-dimensional problems at the frontier of technology and finance, join us.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {jobOpenings.map((job) => (
            <Card key={job.title} className="flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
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
                <Button>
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
