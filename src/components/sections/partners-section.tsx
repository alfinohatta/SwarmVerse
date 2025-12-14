import {
  PlaceholderLogo1,
  PlaceholderLogo2,
  PlaceholderLogo3,
  PlaceholderLogo4,
  PlaceholderLogo5,
  PlaceholderLogo6,
} from '../icons';

const logos = [
  { name: 'Partner 1', component: PlaceholderLogo1 },
  { name: 'Partner 2', component: PlaceholderLogo2 },
  { name: 'Partner 3', component: PlaceholderLogo3 },
  { name: 'Partner 4', component: PlaceholderLogo4 },
  { name: 'Partner 5', component: PlaceholderLogo5 },
  { name: 'Partner 6', component: PlaceholderLogo6 },
  { name: 'Partner 7', component: PlaceholderLogo1 },
  { name: 'Partner 8', component: PlaceholderLogo2 },
];

const PartnerLane = ({
  logos,
  speed = 'normal',
  direction = 'left-to-right',
}: {
  logos: typeof logos;
  speed?: 'slow' | 'normal' | 'fast';
  direction?: 'left-to-right' | 'right-to-left';
}) => {
  const duration =
    speed === 'slow' ? '120s' : speed === 'fast' ? '40s' : '80s';
  const animationName =
    direction === 'left-to-right'
      ? 'animate-scroll-left-to-right'
      : 'animate-scroll-right-to-left';

  // Duplicate logos to create a seamless loop
  const extendedLogos = [...logos, ...logos];

  return (
    <div className="partner-track" style={{ animation: `${animationName} ${duration} linear infinite`}}>
      {extendedLogos.map((logo, index) => (
        <div key={index} className="flex-shrink-0 mx-8 w-36 h-12 text-muted-foreground transition-colors duration-300 hover:text-foreground">
          <logo.component className="w-full h-full" />
        </div>
      ))}
    </div>
  );
};

export default function PartnersSection() {
  return (
    <section
      id="partners"
      className="bg-gradient-to-b from-background via-primary/10 to-background"
    >
      <div className="section-container">
        <h2 className="section-title">Powering the Future, Together</h2>
        <p className="section-subtitle">
          We collaborate with industry leaders and innovators to build a robust,
          interconnected ecosystem. Our partners are crucial in driving forward
          our mission to create a new dimension of value.
        </p>
      </div>

      <div className="relative mt-12 flex flex-col gap-8 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-background via-transparent to-background z-10" />
        <PartnerLane logos={logos} speed="normal" direction="left-to-right" />
        <PartnerLane logos={logos.slice().reverse()} speed="fast" direction="right-to-left" />
        <PartnerLane logos={logos.slice(2)} speed="slow" direction="left-to-right" />
      </div>
    </section>
  );
}
