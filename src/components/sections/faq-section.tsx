import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is a '3D digital twin' asset?",
    answer: "It's a high-fidelity, dimensionally accurate 3D model of a real-world asset, cryptographically linked to its real-world counterpart. This digital object exists on a blockchain, enabling interactions and transactions with the realism of the physical world.",
  },
  {
    question: "How is the realism and authenticity of the 3D model guaranteed?",
    answer: "Each asset undergoes a rigorous process of 3D scanning and photogrammetry, tied legally to the physical object. We provide an on-chain 'proof-of-reality' with verifiable metadata about the scanning and rendering process.",
  },
  {
    question: "Is this a regulated virtual world?",
    answer: "Yes. We operate under full regulatory compliance. The rules of engagement are not just legal agreements but are programmed into the physics and interactive properties of the 3D assets themselves, ensuring 'compliance by design'.",
  },
  {
    question: "What are the advantages of a 3D realistic approach?",
    answer: "It offers profound intuition and clarity. You can visually inspect, interact with, and compose assets in a spatial environment. This reduces cognitive load and unlocks new forms of analysis and value creation that are impossible in 2D.",
  },
  {
    question: "How do you ensure performance with so much 3D data?",
    answer: "Our platform uses a proprietary streaming and rendering engine. We stream only the necessary geometric data, enabling real-time interaction with complex 3D assets on any device without sacrificing fidelity.",
  },
  {
    question: "Can I use my own 3D software or metaverse platform?",
    answer: "Yes. Our assets are built on open standards (e.g., glTF, USDZ). You can export and use your assets in compatible 3D environments and wallets, giving you true, interoperable ownership of your digital objects.",
  }
];

export default function FaqSection() {
  return (
    <section id="faq" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Navigating the New Dimension</h2>
        <p className="section-subtitle">
          Understanding the 3D asset landscape is key. We've addressed the most critical questions to provide clarity on the technology, regulation, and benefits of our hyper-realistic financial ecosystem.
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
