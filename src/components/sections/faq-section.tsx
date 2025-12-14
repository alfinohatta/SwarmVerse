import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is SwarmVerse and what makes it different?",
    answer: "SwarmVerse is a platform that tokenizes real-world assets, making them tradable on a blockchain. Our key differentiator is our use of the Swarm compliant blockchain, which bakes in regulatory adherence like KYC/AML, allowing us to legally and safely handle tokenized securities.",
  },
  {
    question: "How do I know the tokenized assets are real?",
    answer: "Every tokenized asset on SwarmVerse is backed 1:1 by its real-world counterpart. These assets are held in secure, audited, and regulated third-party custody. We provide on-chain proof-of-reserves for full transparency.",
  },
  {
    question: "Is this platform only for crypto experts?",
    answer: "Not at all. While we leverage sophisticated blockchain technology, our user interface is designed to be intuitive for both traditional investors and crypto natives. Our goal is to make on-chain finance accessible to everyone.",
  },
  {
    question: "What kind of fees can I expect?",
    answer: "We believe in transparent and fair pricing. Our fee structure typically includes a small fee for the tokenization process, standard trading fees on our decentralized exchange, and network gas fees for transactions. A detailed fee schedule is always available in our public documentation.",
  },
  {
    question: "Which jurisdictions do you operate in?",
    answer: "Our compliance-first approach allows us to operate in a growing number of jurisdictions. Specific asset availability may vary by location based on local regulations. Please check our platform for details relevant to your region.",
  },
  {
    question: "How does SwarmVerse handle asset liquidity?",
    answer: "Liquidity is facilitated through our decentralized exchange and multi-asset liquidity pools. Users are incentivized to contribute assets to these pools, which deepens liquidity and allows for efficient price discovery and low-slippage trades.",
  }
];

export default function FaqSection() {
  return (
    <section id="faq" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Your Questions, Answered</h2>
        <p className="section-subtitle">
          Navigating the world of on-chain assets can bring up questions. We've compiled answers to some of the most common inquiries. If you don't see your question here, please reach out.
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
