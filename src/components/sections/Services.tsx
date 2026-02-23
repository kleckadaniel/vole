import { siteContent } from "../../../data/content";

const { services } = siteContent;

export default function Services() {
  return (
    <section id="services" className="py-24 sm:py-32">
      <div className="section-container">
        {/* Header */}
        <div className="mb-16">
          <p className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-3">
            {services.eyebrow}
          </p>
          <h2 className="section-heading">{services.headline}</h2>
          <p className="section-subheading">{services.subheadline}</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.items.map((service) => (
            <div key={service.title} className="card group">
              <div className="text-3xl mb-4">{service.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
