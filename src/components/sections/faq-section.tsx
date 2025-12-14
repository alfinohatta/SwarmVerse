import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is a 'hyper-realistic digital twin' asset?",
    answer: "It's a high-fidelity, dimensionally accurate 3D model of a real-world asset, cryptographically linked to its counterpart. This digital object possesses realistic materials, lighting, and physics, enabling interactions impossible in a 2D environment.",
  },
  {
    question: "How is the 'hyper-realism' and authenticity guaranteed?",
    answer: "Each asset undergoes a rigorous process of 3D laser scanning and photogrammetry, capturing material textures at a microscopic level. We provide an on-chain 'proof-of-reality' with verifiable metadata about the scanning, texturing, and lighting process.",
  },
  {
    question: "Is this a regulated virtual world?",
    answer: "Yes. We operate under full regulatory compliance. The rules of engagement are not just legal agreements but are programmed into the physics and interactive properties of the 3D assets, ensuring 'compliance by design'.",
  },
  {
    question: "What are the advantages of this level of realism?",
    answer: "It offers profound intuition and clarity. You can visually inspect asset quality, see how light reflects off its surface, and compose assets in a spatial environment. This reduces cognitive load and unlocks new forms of analysis that are impossible with abstract data.",
  },
  {
    question: "How do you ensure performance with complex 3D data?",
    answer: "Our platform uses a proprietary streaming and rendering engine with adaptive level-of-detail (LOD) and texture compression. We stream only the necessary geometric and texture data, enabling real-time interaction on any device without sacrificing fidelity.",
  },
  {
    question: "Can I use my own 3D software or metaverse platform?",
    answer: "Yes. Our assets are built on open standards (e.g., glTF, USDZ with PBR materials). You can export and use your assets in compatible 3D environments, giving you true, interoperable ownership of your digital objects.",
  }
];

export default function FaqSection() {
  return (
    <section id="faq" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Navigating the New Dimension</h2>
        <p className="section-subtitle">
          Understanding the hyper-realistic asset landscape is key. We've addressed the most critical questions to provide clarity on the technology, regulation, and benefits of our physically-based financial ecosystem.
        </p>
        <div className="mt-12 max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-headline text-lg">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
