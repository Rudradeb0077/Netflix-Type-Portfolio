import { Camera, Film, Layers, Palette } from 'lucide-react';
import { Card } from 'material/react';
import { SERVICES, type ServiceItem } from '../data/portfolio';

function ServiceIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  const common = 'h-5 w-5';
  switch (iconKey) {
    case 'palette':
      return <Palette className={common} aria-hidden="true" />;
    case 'film':
      return <Film className={common} aria-hidden="true" />;
    case 'layers':
      return <Layers className={common} aria-hidden="true" />;
    case 'image':
      return <Camera className={common} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  return (
    <section aria-labelledby="services-heading" className="pt-14 sm:pt-18">
      <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="studio-mono text-xs tracking-wider text-[var(--mtrl-sys-color-primary)]">
            CAPABILITIES
          </p>
          <h2
            id="services-heading"
            className="studio-display mt-1 text-2xl font-semibold tracking-tight text-[var(--mtrl-sys-color-on-surface)] sm:text-3xl"
          >
            What I&apos;m Doing
          </h2>
        </div>
        <p className="max-w-md text-sm text-[var(--mtrl-sys-color-on-surface-variant)]">
          Blending visual identity systems with kinetic post-production for brands and creators.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {SERVICES.map((service, idx) => {
          const isAccentAlt = idx === 1 || idx === 2;
          return (
            <Card
              key={service.id}
              variant="filled"
              fullWidth
              noRipple
              className={`studio-card-hover ${
                isAccentAlt ? 'studio-tonal-card-high' : 'studio-tonal-card'
              }`}
            >
              <div className="flex h-full flex-col justify-between gap-5 p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                      idx % 2 === 0
                        ? 'bg-[var(--mtrl-sys-color-primary-container)] text-[var(--mtrl-sys-color-on-primary-container)]'
                        : 'bg-[var(--mtrl-sys-color-tertiary-container)] text-[var(--mtrl-sys-color-on-tertiary-container)]'
                    }`}
                  >
                    <ServiceIcon iconKey={service.iconKey} />
                  </div>
                  <span className="studio-mono text-xs text-[var(--mtrl-sys-color-on-surface-variant)]">
                    {service.index}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="studio-display text-xl font-semibold text-[var(--mtrl-sys-color-on-surface)]">
                    {service.title}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-[var(--mtrl-sys-color-on-surface-variant)]">
                    {service.description}
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
