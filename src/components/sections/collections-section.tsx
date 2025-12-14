import { Building, LandPlot, Gem, Bitcoin, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const assetCollections = [
  {
    icon: <Building className="w-10 h-10 text-primary" />,
    name: "Tokenized Equities",
    description: "Invest in fractional ownership of leading global companies. Gain exposure to the stock market with the flexibility of DeFi."
  },
  {
    icon: <FileText className="w-10 h-10 text-primary" />,
    name: "Corporate & Gov Bonds",
    description: "Access fixed-income investments by purchasing tokenized corporate and government bonds from around the world."
  },
  {
    icon: <LandPlot className="w-10 h-10 text-primary" />,
    name: "Real Estate",
    description: "Diversify your portfolio with fractional ownership in commercial and residential properties, without the high barrier to entry."
  },
  {
    icon: <Gem className="w-10 h-10 text-primary" />,
    name: "Commodities",
    description: "Hedge against inflation and speculate on market movements with tokenized precious metals, energy, and agricultural products."
  },
  {
    icon: <Bitcoin className="w-10 h-10 text-primary" />,
    name: "Crypto Assets",
    description: "Trade and provide liquidity for a wide range of cryptocurrencies in a secure and compliant environment."
  }
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="bg-secondary">
      <div className="section-container">
        <h2 className="section-title">A Universe of Assets</h2>
        <p className="section-subtitle">
          Explore a diverse range of real-world and digital assets, all tokenized and tradable within the SwarmVerse ecosystem. Build a truly diversified portfolio on the blockchain.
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
