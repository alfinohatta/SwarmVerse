import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function PartnersSection() {
  const partnerLogos = PlaceHolderImages.filter(img => img.id.startsWith('partner-logo-'));

  return (
    <section id="partners" className="bg-background">
      <div className="section-container">
        <h2 className="section-title">Our Ecosystem Partners</h2>
        <p className="section-subtitle">
          We collaborate with leading projects and institutions in the blockchain and finance space to build a robust and secure ecosystem.
        </p>
        <div className="mt-12">
          <div className="mx-auto grid max-w-lg grid-cols-2 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-3 lg:mx-0 lg:max-w-none lg:grid-cols-5">
            {partnerLogos.map((logo) => (
              <div key={logo.id} className="flex justify-center">
                <Image
                  src={logo.imageUrl}
                  alt={logo.description}
                  width={158}
                  height={48}
                  data-ai-hint={logo.imageHint}
                  className="object-contain opacity-60 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
