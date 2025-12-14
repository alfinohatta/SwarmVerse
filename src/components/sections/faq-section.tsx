import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What exactly is 'asset tokenization'?",
    answer: "It's the process of converting a real-world asset, such as a building or a piece of art, into a digital token that lives on a blockchain. This token represents legal ownership and can be traded globally, 24/7, with near-instant settlement.",
  },
  {
    question: "How does SwarmVerse verify the underlying assets?",
    answer: "Every asset undergoes a rigorous due diligence process by our team and third-party experts. Legal ownership is then transferred to a secure, audited, and bankruptcy-remote trust, ensuring the token is always fully backed by the real-world asset.",
  },
  {
    question: "Is this platform regulated?",
    answer: "Yes. Compliance is foundational to our operations. We operate within established legal frameworks for securities and financial instruments, working with regulators to ensure our platform meets all necessary requirements for investor protection.",
  },
  {
    question: "What are the primary benefits of tokenized assets over traditional ones?",
    answer: "Key benefits include enhanced liquidity (ability to trade assets that are traditionally illiquid), fractional ownership (investing with smaller amounts), lower transaction costs, and unprecedented transparency through the blockchain ledger.",
  },
  {
    question: "How do you ensure deep liquidity for trading?",
    answer: "We utilize a hybrid model, combining our own automated market maker (AMM) with connections to institutional liquidity providers. This ensures tight spreads and efficient price discovery across all listed assets.",
  },
  {
    question: "Can I self-custody my tokenized assets?",
    answer: "Absolutely. The tokens are standard digital assets that can be held in any compatible personal wallet. This gives you full control and sovereignty over your investments, a core principle of decentralized finance.",
  }
];

export default function FaqSection() {
  return (
    <section id="faq" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Key Questions, Answered</h2>
        <p className="section-subtitle">
          Navigating the world of on-chain finance can be complex. We've compiled answers to the most common questions to provide clarity and confidence as you explore our platform.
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
