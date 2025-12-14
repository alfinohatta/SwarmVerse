import { Building, LandPlot, Gem, FileText, Brush } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const assetCollections = [
  {
    icon: <Building className="w-10 h-10 text-primary" />,
    name: "Global Equities",
    description: "Gain fractional ownership in the world's leading publicly traded companies across all major indices and sectors."
  },
  {
    icon: <FileText className="w-10 h-10 text-primary" />,
    name: "Fixed Income Instruments",
    description: "Access a diverse range of government and high-grade corporate bonds for stable, predictable returns."
  },
  {
    icon: <LandPlot className="w-10 h-10 text-primary" />,
    name: "Commercial Real Estate",
    description: "Invest in shares of premier, income-generating commercial properties in prime global locations."
  },
  {
    icon: <Gem className="w-10 h-10 text-primary" />,
    name: "Precious Metals & Commodities",
    description: "Hedge against inflation and market volatility with digital ownership of gold, silver, and other essential resources."
  },
  {
    icon: <Brush className="w-10 h-10 text-primary" />,
    name: "Blue-Chip & Contemporary Art",
    description: "Diversify into the art market through fractionalized ownership of authenticated, investment-grade masterpieces."
  }
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="bg-secondary">
      <div className="section-container">
        <h2 className="section-title">An Unparalleled Spectrum of Tokenized Assets</h2>
        <p className="section-subtitle">
          SwarmVerse provides access to a curated and expanding universe of institutional-grade asset classes. Construct a truly diversified global portfolio that matches your unique investment philosophy.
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
