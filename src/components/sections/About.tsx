import { siteContent } from "../../../data/content";

const { about } = siteContent;

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <div className="relative order-2 lg:order-1">
            <div className="rounded-2xl bg-gradient-to-br from-blue-600/20 via-slate-800 to-slate-900 border border-slate-700 p-10 flex flex-col gap-4">
              {about.values.map((value, i) => (
                <div
                  key={value}
                  className="flex items-center gap-3 text-slate-300"
                >
                  <svg
                    className="w-5 h-5 text-blue-400 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="font-medium">{value}</span>
                </div>
              ))}
            </div>
            {/* Decorative dot */}
            <div
              aria-hidden
              className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-blue-600/10 blur-2xl"
            />
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <p className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-3">
              {about.eyebrow}
            </p>
            <h2 className="section-heading">{about.headline}</h2>
            <div className="flex flex-col gap-4 mt-6">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="text-slate-400 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
