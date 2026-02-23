// ============================================================
// CONTENT FILE – edituj zde, sahej do komponent jen výjimečně
// ============================================================

export const siteContent = {
  // ── Meta ─────────────────────────────────────────────────
  meta: {
    title: "Vole Studio – Webové aplikace & digitální řešení",
    description:
      "Tvoříme moderní webové aplikace, e-shopy a digitální produkty na míru. Rychle, spolehlivě a s péčí o detail.",
  },

  // ── Navigace ─────────────────────────────────────────────
  nav: {
    logo: "Vole.",
    links: [
      { label: "Služby", href: "#services" },
      { label: "Proč my", href: "#why" },
      { label: "O nás", href: "#about" },
      { label: "Reference", href: "#references" },
      { label: "Kontakt", href: "#contact" },
    ],
    ctaLabel: "Začít projekt",
    ctaHref: "#contact",
  },

  // ── Hero ──────────────────────────────────────────────────
  hero: {
    eyebrow: "Webové studio",
    headline: "Digitální produkty,\nkteré fungují.",
    subheadline:
      "Navrhujeme a vyvíjíme weby, aplikace a e-shopy, které přivádějí zákazníky a rostou s vaším byznysem.",
    primaryCta: { label: "Zahájit projekt", href: "#contact" },
    secondaryCta: { label: "Naše práce", href: "#references" },
    stats: [
      { value: "50+", label: "projektů" },
      { value: "98 %", label: "spokojených klientů" },
      { value: "5 let", label: "praxe" },
    ],
  },

  // ── Marquee loga ─────────────────────────────────────────
  marquee: {
    label: "Technologie, které používáme",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Tailwind CSS",
      "PostgreSQL",
      "Prisma",
      "Vercel",
      "Figma",
      "Stripe",
    ],
  },

  // ── Služby ────────────────────────────────────────────────
  services: {
    eyebrow: "Co děláme",
    headline: "Komplexní digitální řešení",
    subheadline:
      "Od návrhu po spuštění – postaráme se o celý životní cyklus vašeho projektu.",
    items: [
      {
        icon: "🌐",
        title: "Webové stránky",
        description:
          "Rychlé, přístupné a SEO-friendly weby postavené na moderních technologiích. Výsledek navrhujeme tak, aby konvertoval.",
      },
      {
        icon: "🛒",
        title: "E-shopy",
        description:
          "Prodejte více s přehledným e-shopem na míru. Integrace platební brány, skladu i analytiky jsou samozřejmostí.",
      },
      {
        icon: "⚙️",
        title: "Webové aplikace",
        description:
          "Komplexní SaaS produkty, admin systémy nebo interní nástroje postavené na spolehlivém zásobníku technologií.",
      },
      {
        icon: "🎨",
        title: "UI/UX Design",
        description:
          "Uživatelské rozhraní, které baví. Wireframy, prototypy a finální design v Figmě – vše s ohledem na konverze.",
      },
      {
        icon: "📈",
        title: "SEO & Výkon",
        description:
          "Optimalizujeme rychlost načítání, Core Web Vitals a technické SEO, aby vás Google miloval stejně jako vaši zákazníci.",
      },
      {
        icon: "🔧",
        title: "Údržba & Podpora",
        description:
          "Váš web je v bezpečných rukou. Pravidelné aktualizace, monitoring a rychlá reakce na problémy 365 dní v roce.",
      },
    ],
  },

  // ── Proč my ───────────────────────────────────────────────
  why: {
    eyebrow: "Proč nás",
    headline: "Partnerství, ne jen dodavatelský vztah",
    subheadline:
      "Nezáleží nám jen na tom, aby web vznikl. Záleží nám na tom, aby přinášel výsledky.",
    items: [
      {
        title: "Komunikace na prvním místě",
        description:
          "Vždy víte, kde projekt stojí. Pravidelné aktualizace, jasné termíny a přímý kontakt bez zbytečné byrokracie.",
      },
      {
        title: "Orientace na výsledky",
        description:
          "Každé rozhodnutí o designu nebo technologii má důvod. Netvoříme weby pro portfolia, ale pro byznys.",
      },
      {
        title: "Rychlé dodání",
        description:
          "Agilní přístup znamená, že první verzi máte v rukou rychle. Iterujeme, testujeme a vylepšujeme na základě dat.",
      },
      {
        title: "Kód, který přetrvá",
        description:
          "Čistý, dokumentovaný kód, který zvládne přebrat jiný tým. Bez vendor lock-inu, bez magie.",
      },
    ],
  },

  // ── O nás ─────────────────────────────────────────────────
  about: {
    eyebrow: "Kdo jsme",
    headline: "Malé studio, velká energie",
    paragraphs: [
      "Jsme tým vývojářů a designérů s vášní pro digitální produkty. Vznikli jsme z přesvědčení, že i menší firmy zaslouží špičkové webové řešení bez zbytečné byrokracie a nafouklých agenturních cen.",
      "Každý projekt bereme jako vlastní. Ptáme se, nasloucháme a pak teprve navrhujeme. Protože nejlepší web není ten nejhezčí – je to ten, který plní vaše cíle.",
    ],
    values: ["Upřímnost", "Kvalita", "Rychlost", "Partnerství"],
  },

  // ── Reference ─────────────────────────────────────────────
  references: {
    eyebrow: "Reference",
    headline: "Co říkají klienti",
    subheadline: "Nejlepší vizitka je spokojený zákazník.",
    items: [
      {
        quote:
          "Spolupráce proběhla hladce od prvního hovoru po spuštění. Web funguje skvěle a zákazníci si ho chválí.",
        author: "Tomáš N.",
        role: "Majitel, Kavárna Pavlač",
        initials: "TN",
      },
      {
        quote:
          "Konečně e-shop, který opravdu prodává. Do měsíce od spuštění se nám vrátila celá investice.",
        author: "Lucie K.",
        role: "Ředitelka, Módní dům Klára",
        initials: "LK",
      },
      {
        quote:
          "Ocenili jsme rychlost a přístup. Kdykoliv jsem napsal, dostal jsem odpověď do hodiny. To je rare.",
        author: "Marek V.",
        role: "CTO, StartupHub Praha",
        initials: "MV",
      },
    ],
  },

  // ── Kontakt ───────────────────────────────────────────────
  contact: {
    eyebrow: "Kontakt",
    headline: "Pojďme se bavit",
    subheadline:
      "Máte projekt nebo jen chcete zjistit, co je možné? Napište nám – odpovíme do 24 hodin.",
    email: "kleckadaniel@gmail.com",
    successMessage: "Díky, ozvu se! 🙌",
    fields: {
      name: { label: "Jméno", placeholder: "Jan Novák" },
      email: { label: "E-mail", placeholder: "jan@example.cz" },
      message: {
        label: "Zpráva",
        placeholder: "Popište svůj projekt nebo otázku…",
      },
    },
    submitLabel: "Odeslat zprávu",
  },

  // ── Footer ────────────────────────────────────────────────
  footer: {
    logo: "Vole.",
    tagline: "Digitální produkty, které fungují.",
    email: "kleckadaniel@gmail.com",
    copyright: `© ${new Date().getFullYear()} Vole Studio. Všechna práva vyhrazena.`,
  },
};
