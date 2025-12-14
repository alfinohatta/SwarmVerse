import { Building, LandPlot, Gem, Bitcoin, FileText, Brush } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const assetCollections = [
  {
    icon: <Building className="w-10 h-10 text-primary" />,
    name: "Global Blue-Chip Stocks",
    description: "Diversify your portfolio by investing in fractional shares of the world's most renowned and stable companies."
  },
  {
    icon: <FileText className="w-10 h-10 text-primary" />,
    name: "Sovereign & Corporate Bonds",
    description: "Secure consistent, fixed-income returns through our curated selection of highly-rated government and corporate debt."
  },
  {
    icon: <LandPlot className="w-10 h-10 text-primary" />,
    name: "Trophy Real Estate Properties",
    description: "Own a share of iconic commercial and residential properties in major global cities, without the hassle of property management."
  },
  {
    icon: <Gem className="w-10 h-10 text-primary" />,
    name: "Strategic & Precious Metals",
    description: "Invest in digital ownership of gold, silver, and other essential commodities to hedge against inflation and market volatility."
  },
  {
    icon: <Brush className="w-10 h-10 text-primary" />,
    name: "Contemporary & Fine Art",
    description: "Gain exposure to the art market by investing in fractionalized ownership of verified masterpieces from world-famous artists."
  }
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="bg-secondary">
      <div className="section-container">
        <h2 className="section-title">A Diverse Universe of Tokenized Assets</h2>
        <p className="section-subtitle">
          SwarmVerse offers an ever-expanding selection of asset classes. Build a diversified, resilient portfolio that aligns with your financial strategy, from stable bonds to high-growth art.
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
