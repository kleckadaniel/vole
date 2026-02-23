import { siteContent } from "../../../data/content";

const { marquee } = siteContent;

// Duplicate items so the loop is seamless
const items = [...marquee.items, ...marquee.items];

export default function MarqueeStrip() {
  return (
    <section className="py-12 border-y border-slate-800 overflow-hidden bg-slate-900/50">
      <p className="text-center text-xs font-semibold tracking-widest uppercase text-slate-500 mb-8">
        {marquee.label}
      </p>

      <div className="overflow-hidden">
        <div className="marquee-track">
          {items.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-3 mx-8 whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
              <span className="text-slate-300 font-medium text-sm">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
