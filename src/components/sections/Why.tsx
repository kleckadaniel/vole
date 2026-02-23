import { siteContent } from "../../../data/content";

const { why } = siteContent;

export default function Why() {
  return (
    <section id="why" className="py-24 sm:py-32 bg-slate-900/40">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <p className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-3">
              {why.eyebrow}
            </p>
            <h2 className="section-heading">{why.headline}</h2>
            <p className="section-subheading">{why.subheadline}</p>
          </div>

          {/* Right: items */}
          <div className="flex flex-col gap-6">
            {why.items.map((item, i) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 text-sm font-bold">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
