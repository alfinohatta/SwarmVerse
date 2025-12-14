import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is asset tokenization?",
    answer: "Asset tokenization is the process of converting rights to a physical or traditional financial asset into a digital token on a blockchain. This makes the asset easier to trade, divide, and manage.",
  },
  {
    question: "How does SwarmVerse ensure asset authenticity?",
    answer: "Every asset tokenized on our platform undergoes a rigorous verification process. We partner with regulated custodians who hold the physical assets, and we provide transparent on-chain proof-of-reserves for complete auditability.",
  },
  {
    question: "Is SwarmVerse suitable for beginner investors?",
    answer: "Absolutely. We've designed our platform to be user-friendly for all experience levels. While the underlying technology is complex, the user experience is simple and intuitive, making on-chain finance approachable for everyone.",
  },
  {
    question: "What are the fees for using the platform?",
    answer: "We are committed to transparent pricing. Fees typically consist of a one-time tokenization fee, low trading fees on our exchange, and standard blockchain network fees. A comprehensive fee schedule is always available.",
  },
  {
    question: "What legal and regulatory measures are in place?",
    answer: "Compliance is at the core of our operations. We utilize a compliant blockchain with built-in KYC/AML features, allowing us to operate in multiple jurisdictions and ensure all activities meet regulatory standards.",
  },
  {
    question: "How is liquidity managed for these assets?",
    answer: "Liquidity is generated through our automated market maker (AMM) based decentralized exchange and various liquidity pools. We incentivize users to contribute to these pools, ensuring deep liquidity and minimal slippage for trades.",
  }
];

export default function FaqSection() {
  return (
    <section id="faq" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-subtitle">
          Here are answers to some common questions about on-chain assets and our platform. If you have other questions, please feel free to contact our support team.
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
