import { siteContent } from "../../../data/content";

const { footer, nav } = siteContent;

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 py-12">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <a
              href="#"
              className="text-xl font-bold text-white hover:text-blue-400 transition-colors"
            >
              {footer.logo}
            </a>
            <p className="text-slate-500 text-sm mt-1">{footer.tagline}</p>
          </div>

          <nav className="flex flex-wrap gap-6">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-500 hover:text-slate-300 text-sm transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="text-slate-600 text-xs">{footer.copyright}</p>
          <a
            href={`mailto:${footer.email}`}
            className="text-slate-500 hover:text-blue-400 text-xs transition-colors"
          >
            {footer.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
