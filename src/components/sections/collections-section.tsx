import { Building, LandPlot, Gem, Bitcoin, FileText, Brush } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const assetCollections = [
  {
    icon: <Building className="w-10 h-10 text-primary" />,
    name: "Tokenized Blue-Chip Equities",
    description: "Invest in fractional shares of the world's leading companies. Build a global equity portfolio with ease and efficiency."
  },
  {
    icon: <FileText className="w-10 h-10 text-primary" />,
    name: "Government & Corporate Bonds",
    description: "Access stable, fixed-income returns by investing in a curated selection of tokenized government and corporate debt instruments."
  },
  {
    icon: <LandPlot className="w-10 h-10 text-primary" />,
    name: "Prime Commercial Real Estate",
    description: "Own a piece of iconic properties. Gain exposure to the commercial real estate market without the traditional barriers to entry."
  },
  {
    icon: <Gem className="w-10 h-10 text-primary" />,
    name: "Precious Metals & Commodities",
    description: "Hedge against volatility and diversify your portfolio with digital ownership of gold, silver, and other essential commodities."
  },
  {
    icon: <Brush className="w-10 h-10 text-primary" />,
    name: "Fine Art & Collectibles",
    description: "Invest in shares of masterpieces and rare collectibles. A new asset class for the modern, culturally-attuned investor."
  }
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="bg-secondary">
      <div className="section-container">
        <h2 className="section-title">Explore a Curated Universe of Assets</h2>
        <p className="section-subtitle">
          From the stability of government bonds to the cultural cachet of fine art, SwarmVerse offers an expanding range of tokenized assets. Build a resilient and diversified portfolio that reflects your unique financial goals.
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
