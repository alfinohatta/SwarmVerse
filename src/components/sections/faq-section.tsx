import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is SwarmVerse?",
    answer: "SwarmVerse is a platform built on the Swarm compliant blockchain that allows users to tokenize, trade, and invest in real-world assets like equities, bonds, and real estate within a unified DeFi environment.",
  },
  {
    question: "How are the assets secured?",
    answer: "Assets on SwarmVerse are secured through institutional-grade custody solutions and the inherent security of the blockchain. All tokenized assets are backed 1:1 by their real-world counterparts held in regulated custody.",
  },
  {
    question: "What does 'compliant blockchain' mean?",
    answer: "A compliant blockchain like Swarm incorporates regulatory requirements, such as KYC (Know Your Customer) and AML (Anti-Money Laundering) checks, directly into its framework. This allows for the trading of regulated financial securities on-chain while adhering to legal standards.",
  },
  {
    question: "Can anyone invest on SwarmVerse?",
    answer: "SwarmVerse is designed for both retail and institutional participants. However, due to its compliant nature, users must complete an identity verification process before they can invest in tokenized securities.",
  },
  {
    question: "What are the fees for using the platform?",
    answer: "We strive for transparency in our fee structure. Fees typically include a small percentage for tokenization, trading fees on our decentralized exchange, and standard blockchain gas fees. A detailed fee schedule is available in our documentation.",
  },
];

export default function FaqSection() {
  return (
    <section id="faq" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-subtitle">
          Have a question? We've got answers. If you can't find what you're looking for, feel free to contact us directly.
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
