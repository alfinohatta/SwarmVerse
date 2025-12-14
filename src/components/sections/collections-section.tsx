import { Building, LandPlot, Gem, FileText, Brush } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const assetCollections = [
  {
    icon: <Building className="w-10 h-10 text-primary" />,
    name: "Tokenized Private Equity",
    description: "Access fractional shares in high-growth, late-stage venture-backed companies before they go public."
  },
  {
    icon: <FileText className="w-10 h-10 text-primary" />,
    name: "Secured Corporate Debt",
    description: "Invest in a diversified portfolio of tokenized corporate bonds and private credit instruments, generating predictable yield."
  },
  {
    icon: <LandPlot className="w-10 h-10 text-primary" />,
    name: "Trophy Real Estate",
    description: "Own a piece of iconic, income-producing commercial and residential properties in the world's most desirable cities."
  },
  {
    icon: <Gem className="w-10 h-10 text-primary" />,
    name: "Strategic & Rare Commodities",
    description: "Digitally own and trade a variety of physically-backed industrial metals, energy resources, and agricultural products."
  },
  {
    icon: <Brush className="w-10 h-10 text-primary" />,
    name: "Fine Art & Collectibles",
    description: "Diversify your portfolio with fractional ownership of authenticated, investment-grade cultural assets."
  }
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="bg-secondary">
      <div className="section-container">
        <h2 className="section-title">The Next Generation of Alternative Investments</h2>
        <p className="section-subtitle">
          SwarmVerse opens the door to previously inaccessible alternative asset classes. We meticulously source and structure high-quality investment opportunities, making them liquid, divisible, and globally tradable.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {assetCollections.map((collection) => (
            <Card key={collection.name} className="text-center hover:shadow-lg hover:-translate-y-1 transition-transform duration-300">
              <CardHeader>
                <div className="mx-auto flex items-center justify-center">
                  {collection.icon}
                </div>
                <CardTitle className="mt-4 font-headline text-lg">{collection.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{collection.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
