import { Building, LandPlot, Gem, FileText, Brush } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const assetCollections = [
  {
    icon: <Building className="w-10 h-10 text-primary" />,
    name: "Digital Twin Private Equity",
    description: "Interact with fractionalized 3D models of high-growth companies, where data is rendered as emissive light patterns across procedural surface textures."
  },
  {
    icon: <FileText className="w-10 h-10 text-primary" />,
    name: "Holographic Debt Instruments",
    description: "Invest in portfolios of translucent, data-rich debt instruments. Risk and yield are visualized through refractive light, color density, and volumetric glow."
  },
  {
    icon: <LandPlot className="w-10 h-10 text-primary" />,
    name: "Architectural Real Estate",
    description: "Own a piece of iconic properties, rendered as explorable, true-to-scale digital twins with simulated global illumination and environmental effects."
  },
  {
    icon: <Gem className="w-10 h-10 text-primary" />,
    name: "Physically-Rendered Commodities",
    description: "Digitally own and trade physically-backed resources with hyper-realistic PBR materials, capturing subtle surface imperfections and weight simulations."
  },
  {
    icon: <Brush className="w-10 h-10 text-primary" />,
    name: "Authenticated Fine Art",
    description: "Curate your portfolio with 3D scans of masterpieces, capturing every brushstroke's depth and material property in your virtual, ray-traced gallery."
  }
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="bg-secondary">
      <div className="section-container">
        <h2 className="section-title">The New Dimension of Alternative Investments</h2>
        <p className="section-subtitle">
          SwarmVerse renders previously inaccessible asset classes with stunning, hyper-realistic 3D fidelity. We source and structure high-quality opportunities, making them immersive, divisible, and globally tradable digital objects with lifelike presence.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {assetCollections.map((collection) => (
            <Card key={collection.name} className="text-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:shadow-primary/20">
              <CardHeader className="p-6">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                  {collection.icon}
                </div>
                <CardTitle className="mt-4 font-headline text-lg">{collection.name}</CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0">
                <p className="text-sm text-muted-foreground">{collection.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
