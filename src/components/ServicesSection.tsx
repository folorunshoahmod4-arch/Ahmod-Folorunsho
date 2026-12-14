import { BRAND_EXPERIENCE, SERVICES } from '../data/portfolio';

export function ServicesSection() {
  return (
    <>
      {/* Services & Craft */}
      <section id="services" className="border-b border-white/8 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#E5A93B]">
              Capabilities · Production &amp; Strategy
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F3EF] sm:text-4xl">
              Production built around what your audience actually watches
            </h2>
            <p className="mt-3 text-base text-[#A6A39E]">
              Every project combines generative video direction with direct-response marketing fundamentals—fast turnarounds without losing narrative punch.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
            {SERVICES.map((service) => (
              <div
                key={service.number}
                className="border-t border-white/10 pt-6"
              >
                <p className="font-mono text-xs text-[#E5A93B] tabular-nums">
                  {service.number}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#F5F3EF]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A6A39E] sm:text-base">
                  {service.description}
                </p>
                <p className="mt-4 text-xs font-medium text-[#D5D2CC]">
                  {service.outcome}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Roster & Active Collaboration */}
      <section id="brands" className="border-b border-white/8 py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#E5A93B]">
                Brand Experience
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F3EF] sm:text-4xl">
                Trusted by modern digital brands
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#A6A39E]">
              Experience partnering with Alve Studio and i&apos;llTip, and currently collaborating with Rango Hub on ongoing productions.
            </p>
          </div>

          <div className="mt-12 divide-y divide-white/8 border-y border-white/8">
            {BRAND_EXPERIENCE.map((brand) => (
              <div
                key={brand.name}
                className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="md:col-span-3">
                  <h3 className="font-display text-xl font-semibold text-[#F5F3EF]">
                    {brand.name}
                  </h3>
                </div>
                <div className="md:col-span-3">
                  <p
                    className={`font-mono text-xs ${
                      brand.status === 'Current Partner'
                        ? 'text-[#E5A93B]'
                        : 'text-[#787570]'
                    }`}
                  >
                    {brand.status}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#D5D2CC]">
                    {brand.role}
                  </p>
                </div>
                <div className="md:col-span-6">
                  <p className="text-sm leading-relaxed text-[#A6A39E]">
                    {brand.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
