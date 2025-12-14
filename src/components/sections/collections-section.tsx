import { Building, LandPlot, Gem, FileText, Brush } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const assetCollections = [
  {
    icon: <Building className="w-10 h-10 text-primary" />,
    name: "Digital Twin Private Equity",
    description: "Interact with fractionalized 3D models of high-growth companies, visualizing their potential before they go public."
  },
  {
    icon: <FileText className="w-10 h-10 text-primary" />,
    name: "Holographic Corporate Debt",
    description: "Invest in portfolios of translucent, data-rich debt instruments, offering a clear view into yield and risk."
  },
  {
    icon: <LandPlot className="w-10 h-10 text-primary" />,
    name: "Architectural Real Estate",
    description: "Own a piece of iconic properties, rendered as explorable, true-to-scale 3D digital twins."
  },
  {
    icon: <Gem className="w-10 h-10 text-primary" />,
    name: "Material-Rendered Commodities",
    description: "Digitally own and trade physically-backed resources with realistic material shaders and weight simulations."
  },
  {
    icon: <Brush className="w-10 h-10 text-primary" />,
    name: "Fine Art & Virtual Galleries",
    description: "Curate your portfolio with 3D scans of authenticated masterpieces in a personalized virtual gallery."
  }
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="bg-secondary">
      <div className="section-container">
        <h2 className="section-title">The New Dimension of Alternative Investments</h2>
        <p className="section-subtitle">
          SwarmVerse renders previously inaccessible asset classes in stunning 3D. We source and structure high-quality opportunities, making them immersive, divisible, and globally tradable digital objects.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {assetCollections.map((collection) => (
            <Card key={collection.name} className="text-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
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
