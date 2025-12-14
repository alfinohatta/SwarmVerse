import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is a 'tokenized security'?",
    answer: "It is the digital representation of ownership in a real-world, regulated financial asset, like equity or debt. This digital token exists on a blockchain, enabling it to be traded, settled, and custodied with unprecedented efficiency and transparency.",
  },
  {
    question: "How is asset authenticity and backing guaranteed?",
    answer: "Each tokenized asset is legally tied to its real-world counterpart through a bankruptcy-remote Special Purpose Vehicle (SPV). We conduct exhaustive due diligence and provide an on-chain 'proof-of-reserve' for full transparency and verification.",
  },
  {
    question: "Is SwarmVerse a regulated entity?",
    answer: "Absolutely. We operate under the oversight of relevant financial authorities and hold the necessary licenses for securities operations. Our platform has a 'compliance-first' design, embedding regulatory requirements directly into the token's smart contract.",
  },
  {
    question: "What are the core advantages of tokenization vs. traditional finance?",
    answer: "The primary benefits are: profound liquidity for traditionally illiquid assets, the ability for fractional ownership, significantly lower transaction costs by removing intermediaries, and complete transparency via an immutable blockchain ledger.",
  },
  {
    question: "How do you ensure sufficient liquidity for trading?",
    answer: "Our exchange aggregates liquidity from multiple sources, including our own automated market maker (AMM) pools and a network of institutional liquidity providers. This hybrid model ensures deep liquidity and minimal price slippage.",
  },
  {
    question: "Can I use my own wallet to hold these assets?",
    answer: "Yes. Our tokens are compliant with open standards (e.g., ERC-3643), allowing you to self-custody your assets in any compatible digital wallet. This empowers you with true ownership and control over your investments.",
  }
];

export default function FaqSection() {
  return (
    <section id="faq" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Essential Insights on Digital Assets</h2>
        <p className="section-subtitle">
          Understanding the tokenized asset landscape is key. We've addressed the most critical questions to provide clarity on the technology, regulation, and benefits of our on-chain financial ecosystem.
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
