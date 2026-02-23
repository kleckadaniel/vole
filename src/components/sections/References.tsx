import { siteContent } from "../../../data/content";

const { references } = siteContent;

export default function References() {
  return (
    <section id="references" className="py-24 sm:py-32 bg-slate-900/40">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-3">
            {references.eyebrow}
          </p>
          <h2 className="section-heading mx-auto">{references.headline}</h2>
          <p className="section-subheading mx-auto text-center">
            {references.subheadline}
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {references.items.map((item) => (
            <div key={item.author} className="card flex flex-col justify-between gap-6">
              {/* Quote icon */}
              <div>
                <svg
                  className="w-8 h-8 text-blue-500/60 mb-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-slate-300 leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-600/30 border border-blue-500/30 flex items-center justify-center text-blue-300 font-bold text-sm flex-shrink-0">
                  {item.initials}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">
                    {item.author}
                  </div>
                  <div className="text-slate-500 text-xs">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
