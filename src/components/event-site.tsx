import { useEffect, useState, type FormEvent } from "react";
import { Calendar, ChevronRight, MapPin, Menu, X } from "lucide-react";
import {
  COUNTDOWN_TARGET,
  adventureSpecs,
  categories,
  faqs,
  schedule,
  tx,
  ui,
  type Lang,
} from "@/data/event";

const BARS = [1, 2, 3, 4, 5];
const eventLinks = {
  phone: "+40733226352",
  phoneLabel: "+40 733 226 352",
  email: "carpathianhardenduro@gmail.com",
  facebook: "https://www.facebook.com/share/18w6HCPTwC/",
  instagram:
    "https://www.instagram.com/carpathianhardenduro?utm_source=qr&hvrq=MWhtcXBiYzhicXkxZg==",
  map: "https://maps.app.goo.gl/y3Se3dzJN9kesvkVA",
};

type LogoItem = {
  name: string;
  src: string;
};

const organizers: LogoItem[] = [
  { name: "GoRacing", src: "/logos/goracing.png" },
  { name: "Clubul Sportiv Comunal Bertea", src: "/logos/cs-bertea.png" },
];

const mainSponsors: LogoItem[] = [
  { name: "Bilka Steel", src: "/media/sponsors/bilka-steel.png" },
  { name: "KTM EXC", src: "/media/sponsors/ktm-exc.png" },
  { name: "X-Grip", src: "/media/sponsors/x-grip.png" },
  { name: "Riders Point", src: "/media/sponsors/riders-point.png" },
  { name: "Bromed Group", src: "/media/sponsors/bromed-group.png" },
  { name: "Enjoy Driving", src: "/media/sponsors/enjoy-driving.png" },
  { name: "Bârlogul Vikingilor", src: "/media/sponsors/barlogul-vikingilor.png" },
  { name: "EVX Moto", src: "/media/sponsors/evx-moto.png" },
  { name: "Xmoto", src: "/media/sponsors/xmoto.png" },
];

const partners: LogoItem[] = [
  { name: "Sherco România", src: "/media/sponsors/sherco-romania.png" },
  { name: "Primăria Bertea", src: "/media/sponsors/primaria-bertea.png" },
  {
    name: "Consiliul Județean Prahova",
    src: "/media/sponsors/consiliul-judetean-prahova.png",
  },
  { name: "Romsilva Prahova", src: "/media/sponsors/romsilva-prahova.png" },
  { name: "Transylvania Enduro", src: "/media/sponsors/transylvania-enduro.png" },
  { name: "One Gripper", src: "/media/sponsors/one-gripper.png" },
  { name: "Putoline", src: "/media/sponsors/putoline.png" },
  { name: "FRM", src: "/media/sponsors/frm.png" },
];

function pad(n: number, size: number) {
  return String(n).padStart(size, "0");
}

function SponsorCarousel({
  items,
  label,
  size,
}: {
  items: LogoItem[];
  label: string;
  size: "main" | "partners";
}) {
  return (
    <div
      className={`sponsor-marquee sponsor-marquee--${size} mt-4 overflow-hidden`}
      role="region"
      aria-label={label}
      tabIndex={0}
    >
      <div className="sponsor-marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="sponsor-marquee-group" aria-hidden={copy === 1}>
            {items.map((sponsor) => (
              <div key={sponsor.name} className="sponsor-marquee-item">
                <img
                  src={sponsor.src}
                  alt={sponsor.name}
                  className="sponsor-marquee-logo"
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.hidden = true;
                  }}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function useCountdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  if (now === null) return { d: "---", h: "--", m: "--", s: "--" };
  const diff = Math.max(0, new Date(COUNTDOWN_TARGET).getTime() - now);
  return {
    d: pad(Math.floor(diff / 86_400_000), 3),
    h: pad(Math.floor((diff % 86_400_000) / 3_600_000), 2),
    m: pad(Math.floor((diff % 3_600_000) / 60_000), 2),
    s: pad(Math.floor((diff % 60_000) / 1000), 2),
  };
}

function Bars({ level, label }: { level: number; label: string }) {
  return (
    <div className="flex gap-1" role="img" aria-label={label}>
      {BARS.map((n) => (
        <span key={n} className={`h-2.5 w-6 rounded-sm ${n <= level ? "bg-primary" : "bg-line"}`} />
      ))}
    </div>
  );
}

export function EventSite() {
  const [lang, setLang] = useState<Lang>("ro");
  const [menuOpen, setMenuOpen] = useState(false);
  const [day, setDay] = useState(schedule[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [contactStatus, setContactStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const clock = useCountdown();

  useEffect(() => {
    const stored = window.localStorage.getItem("che2027_lang");
    if (stored === "en" || stored === "ro") setLang(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem("che2027_lang", lang);
  }, [lang]);

  const t = (copy: (typeof ui)[keyof typeof ui]) => tx(copy, lang);

  const handleContactSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setContactStatus("sending");

    try {
      const response = await fetch("https://formspree.io/f/mzegzdoy", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      if (!response.ok) {
        setContactStatus("error");
        return;
      }

      form.reset();
      setContactStatus("success");
    } catch {
      setContactStatus("error");
    }
  };

  return (
    <div className="bg-canvas text-fg">
      <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4">
          <a href="#top" className="flex min-w-0 items-center gap-2 sm:gap-3">
            <img
              src="/media/logo.png"
              alt="Carpathian Hard Enduro"
              className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14"
            />
            <span className="min-w-0">
              <span className="block font-display text-sm leading-tight uppercase tracking-wide text-fg sm:text-lg">
                Carpathian <span className="text-primary">Hard Enduro</span>
              </span>
              <span className="block text-[10px] leading-tight uppercase tracking-wider text-muted sm:text-xs sm:tracking-widest">
                21–22 aug 2027 · Bertea
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-4 xl:flex" aria-label={t(ui.navAbout)}>
            <a
              className="font-display text-sm uppercase tracking-wide text-muted hover:text-primary"
              href="#about"
            >
              {t(ui.navAbout)}
            </a>
            <a
              className="font-display text-sm uppercase tracking-wide text-muted hover:text-primary"
              href="#categories"
            >
              {t(ui.navCategories)}
            </a>
            <a
              className="font-display text-sm uppercase tracking-wide text-muted hover:text-primary"
              href="#schedule"
            >
              {t(ui.navSchedule)}
            </a>
            <a
              className="font-display text-sm uppercase tracking-wide text-muted hover:text-primary"
              href="/inscrisi"
            >
              {t(ui.navEntryList)}
            </a>
            <a
              className="font-display text-sm uppercase tracking-wide text-muted hover:text-primary"
              href="#location"
            >
              {t(ui.navLocation)}
            </a>
            <a
              className="font-display text-sm uppercase tracking-wide text-muted hover:text-primary"
              href="#partners"
            >
              {t(ui.navPartners)}
            </a>
            <a
              className="font-display text-sm uppercase tracking-wide text-muted hover:text-primary"
              href="#media"
            >
              {t(ui.navMedia)}
            </a>
            <a
              className="font-display text-sm uppercase tracking-wide text-muted hover:text-primary"
              href="#contact"
            >
              {t(ui.navContact)}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <div
              className="flex rounded-lg border border-line bg-surface p-1"
              role="group"
              aria-label={t(ui.langLabel)}
            >
              {(["ro", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`min-h-8 rounded-md px-2.5 text-xs font-semibold uppercase ${
                    lang === code ? "bg-primary text-ink" : "text-muted"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <a
              href="/inscriere"
              className="hidden min-h-11 items-center rounded-lg bg-primary px-4 font-display text-sm uppercase tracking-wide text-ink hover:bg-primary-deep sm:inline-flex"
            >
              {t(ui.cta)}
            </a>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-surface xl:hidden"
              aria-label={t(ui.menu)}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {menuOpen ? (
          <div className="space-y-1 border-t border-line bg-surface px-4 py-4 xl:hidden">
            {[
              ["#about", t(ui.navAbout)],
              ["#categories", t(ui.navCategories)],
              ["#schedule", t(ui.navSchedule)],
              ["#results", t(ui.navResults)],
              ["/inscrisi", t(ui.navEntryList)],
              ["#location", t(ui.navLocation)],
              ["#partners", t(ui.navPartners)],
              ["#media", t(ui.navMedia)],
              ["#faq", t(ui.navFaq)],
              ["#contact", t(ui.navContact)],
              ["/regulament", t(ui.navRules)],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg px-3 py-3 font-display text-lg uppercase tracking-wide"
              >
                {label}
              </a>
            ))}
            <a
              href="/inscriere"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex min-h-12 w-full items-center justify-center rounded-lg bg-primary font-display text-base uppercase tracking-wide text-ink"
            >
              {t(ui.cta)}
            </a>
          </div>
        ) : null}
      </header>

      <section id="top" className="relative min-h-screen overflow-hidden border-b border-line">
        <img
          src="/media/hero.jpg"
          alt={lang === "ro" ? "Hard enduro pe stânci, în pădure" : "Hard enduro on forest rock"}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-shade absolute inset-0" />
        <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-4 py-16">
          <div className="max-w-3xl">
            <img
              src="/media/logo.png"
              alt=""
              className="mb-6 h-28 w-28 object-contain sm:h-36 sm:w-36"
            />
            <div className="mb-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-1.5 font-display text-sm uppercase tracking-wide text-ink">
                <Calendar className="size-4" />
                {t(ui.dateBadge)}
              </span>
              <span className="inline-flex items-center gap-2 rounded-md border border-line bg-canvas/70 px-3 py-1.5 font-display text-sm uppercase tracking-wide">
                <MapPin className="size-4 text-primary" />
                {t(ui.placeBadge)}
              </span>
            </div>
            <h1 className="font-display text-5xl uppercase leading-none text-fg sm:text-7xl">
              Carpathian
              <br />
              <span className="text-primary">Hard Enduro</span>
              <br className="sm:hidden" />
              <span className="sm:ml-2">2027</span>
            </h1>
            <p className="mt-4 font-display text-sm uppercase tracking-widest text-muted sm:text-base">
              {t(ui.heroLocation)}
            </p>
            <p className="mt-5 max-w-xl border-l-4 border-primary pl-4 font-display text-xl uppercase tracking-wide text-fg sm:text-2xl">
              {t(ui.tagline)}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="/inscriere"
                className="glow inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-display text-lg uppercase tracking-wide text-ink hover:bg-primary-deep"
              >
                {t(ui.cta)}
                <ChevronRight className="size-5" />
              </a>
              <a
                href="#about"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-line bg-surface/90 px-6 font-display text-lg uppercase tracking-wide hover:border-primary"
              >
                {t(ui.secondaryCta)}
              </a>
              <a
                href="/regulament"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-line bg-canvas/70 px-6 font-display text-lg uppercase tracking-wide hover:border-primary"
              >
                {t(ui.rulesCta)}
              </a>
            </div>

            <div className="mt-10 max-w-xl rounded-2xl border border-line bg-surface/90 p-5">
              <p className="mb-4 flex items-center gap-2 font-display text-sm uppercase tracking-widest text-primary">
                <span className="pulse-dot inline-block size-2 animate-pulse rounded-full bg-primary" />
                {t(ui.countdown)}
              </p>
              <div className="grid grid-cols-4 gap-2">
                {[
                  [clock.d, t(ui.days)],
                  [clock.h, t(ui.hours)],
                  [clock.m, t(ui.minutes)],
                  [clock.s, t(ui.seconds)],
                ].map(([value, label], index) => (
                  <div
                    key={label}
                    className={`rounded-xl border bg-canvas px-2 py-3 text-center ${
                      index === 3 ? "border-primary" : "border-line"
                    }`}
                  >
                    <div
                      className={`font-display text-3xl sm:text-5xl ${index === 3 ? "text-primary" : "text-fg"}`}
                    >
                      {value}
                    </div>
                    <div className="mt-1 font-display text-xs uppercase tracking-wide text-muted">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t(ui.countdownNote)}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 border-b border-line py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
          <div>
            <p className="font-display text-sm uppercase tracking-widest text-primary">
              {t(ui.aboutEyebrow)}
            </p>
            <h2 className="mt-2 font-display text-4xl uppercase sm:text-6xl">{t(ui.aboutTitle)}</h2>
            <p className="mt-6 text-base leading-7 text-muted">{t(ui.aboutBody)}</p>
            <p className="mt-4 text-base leading-7 text-muted">{t(ui.aboutClasses)}</p>
            <p className="mt-6 rounded-xl border border-primary/50 bg-surface p-5 text-sm leading-6 text-muted">
              {t(ui.frmNote)}
            </p>
          </div>
          <figure className="relative min-h-72 overflow-hidden rounded-2xl border border-line bg-surface">
            <img
              src="/media/hero.jpg"
              alt={
                lang === "ro"
                  ? "Imagine reprezentativă de hard enduro în peisaj montan"
                  : "Representative hard enduro imagery in a mountain landscape"
              }
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-canvas/90 via-transparent to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-5 font-display text-sm uppercase tracking-wide">
              {t(ui.mediaPlaceholder)}
            </figcaption>
          </figure>
        </div>
      </section>

      <section id="categories" className="border-b border-line py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="font-display text-sm uppercase tracking-widest text-primary">
                {t(ui.catEyebrow)}
              </p>
              <h2 className="mt-2 font-display text-4xl uppercase sm:text-6xl">{t(ui.catTitle)}</h2>
            </div>
            <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {t(ui.catSubtitle)}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {categories.map((cat) => (
              <article
                key={cat.id}
                className={`overflow-hidden rounded-2xl border bg-surface ${
                  cat.adventure ? "border-primary" : "border-line"
                }`}
              >
                <div className="relative h-56">
                  <img
                    src={cat.image}
                    alt={tx(cat.imageAlt, lang)}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-primary px-2.5 py-1 font-display text-xs uppercase tracking-wide text-ink">
                    {tx(cat.badge, lang)}
                  </span>
                </div>
                <div className="space-y-4 p-5">
                  <h3 className="font-display text-3xl uppercase">{tx(cat.name, lang)}</h3>
                  <p className="text-sm leading-relaxed text-muted">{tx(cat.description, lang)}</p>
                  <div className="border-t border-line pt-4">
                    <p className="text-xs uppercase tracking-widest text-muted">
                      {t(ui.difficulty)}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <p className="font-display text-lg uppercase">{tx(cat.difficulty, lang)}</p>
                      {cat.difficultyLevel > 0 ? (
                        <Bars
                          level={cat.difficultyLevel}
                          label={`${tx(cat.difficulty, lang)} ${cat.difficultyLevel}/5`}
                        />
                      ) : null}
                    </div>
                  </div>
                  <dl className="space-y-2 text-sm">
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-muted">
                        {t(ui.eligibility)}
                      </dt>
                      <dd>{tx(cat.eligibility, lang)}</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-muted">
                        {t(ui.route)}
                      </dt>
                      <dd>{tx(cat.route, lang)}</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-widest text-muted">
                        {t(ui.format)}
                      </dt>
                      <dd>{tx(cat.format, lang)}</dd>
                    </div>
                  </dl>
                  {cat.adventure ? (
                    <div className="grid grid-cols-2 gap-2">
                      {adventureSpecs.map((spec) => (
                        <div
                          key={spec.label.en}
                          className="rounded-lg border border-line bg-canvas p-3"
                        >
                          <p className="text-xs uppercase tracking-widest text-muted">
                            {tx(spec.label, lang)}
                          </p>
                          <p className="mt-1 text-sm">{tx(spec.value, lang)}</p>
                        </div>
                      ))}
                    </div>
                  ) : null}
                  <div className="grid gap-2 sm:grid-cols-2">
                    <a
                      href="/inscriere"
                      className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-3 font-display text-sm uppercase tracking-wide text-ink hover:bg-primary-deep"
                    >
                      {t(ui.cta)}
                    </a>
                    <a
                      href="/regulament"
                      className="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-3 font-display text-sm uppercase tracking-wide hover:border-primary"
                    >
                      {t(ui.rules)}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="schedule" className="border-b border-line bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <p className="font-display text-sm uppercase tracking-widest text-primary">
            {t(ui.schedEyebrow)}
          </p>
          <h2 className="mt-2 font-display text-4xl uppercase sm:text-6xl">{t(ui.schedTitle)}</h2>
          <div className="mt-6 grid grid-cols-3 gap-2 lg:hidden">
            {schedule.map((block) => (
              <button
                key={block.id}
                type="button"
                onClick={() => setDay(block.id)}
                className={`min-h-11 rounded-lg px-2 font-display text-xs uppercase sm:px-3 sm:text-sm ${
                  day === block.id
                    ? "bg-primary text-ink"
                    : "border border-line bg-canvas text-muted"
                }`}
              >
                {tx(block.short, lang)}
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {schedule.map((block) => (
              <div key={block.id} className={day === block.id ? "block" : "hidden lg:block"}>
                <div className="mb-4">
                  <p className="font-display text-sm uppercase tracking-widest text-primary">
                    {tx(block.short, lang)}
                  </p>
                  <h3 className="mt-1 font-display text-2xl uppercase">{tx(block.title, lang)}</h3>
                  <p className="text-sm text-muted">{tx(block.place, lang)}</p>
                </div>
                <ol className="space-y-3">
                  {block.items.map((item) => (
                    <li
                      key={item.title.en}
                      className="flex flex-col gap-2 rounded-xl border border-line bg-canvas p-4 sm:flex-row sm:gap-3"
                    >
                      <span className="shrink-0 font-display text-sm font-semibold text-primary sm:w-28">
                        {item.time}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-semibold">{tx(item.title, lang)}</span>
                        <span className="block text-sm text-muted">{tx(item.note, lang)}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <p className="mt-6 rounded-xl border border-line bg-canvas p-4 text-sm leading-relaxed text-muted">
            {t(ui.schedNote)}
          </p>
        </div>
      </section>

      <section id="location" className="scroll-mt-24 border-b border-line py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <p className="font-display text-sm uppercase tracking-widest text-primary">
            {t(ui.locationEyebrow)}
          </p>
          <h2 className="mt-2 font-display text-4xl uppercase sm:text-6xl">
            {t(ui.locationTitle)}
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted sm:text-base">
            {t(ui.locationIntro)}
          </p>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="aspect-[4/3]">
                <a
                  href={eventLinks.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col items-center justify-center gap-3 bg-canvas p-6 text-center transition-colors hover:bg-raised"
                >
                  <MapPin aria-hidden="true" className="text-primary" size={48} />
                  <span className="font-display text-2xl uppercase">Bertea · Prahova</span>
                  <span className="text-sm text-muted">{t(ui.mapLink)}</span>
                </a>
              </div>
              <div className="p-4">
                <p className="font-display text-lg uppercase">{t(ui.mapTitle)}</p>
                <p className="mt-1 text-sm text-muted">{t(ui.mapNote)}</p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                [ui.directionsTitle, ui.directionsNote],
                [ui.paddockTitle, ui.paddockNote],
                [ui.spectatorTitle, ui.spectatorNote],
                [ui.parkingTitle, ui.parkingNote],
              ].map(([title, note]) => (
                <article key={title.en} className="rounded-2xl border border-line bg-surface p-5">
                  <h3 className="font-display text-xl uppercase">{t(title)}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{t(note)}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="results" className="border-b border-line py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-display text-sm uppercase tracking-widest text-primary">
                {t(ui.resEyebrow)}
              </p>
              <h2 className="mt-2 font-display text-4xl uppercase sm:text-6xl">{t(ui.resTitle)}</h2>
            </div>
            <span className="w-fit rounded-md border border-line bg-surface px-3 py-2 font-display text-sm uppercase tracking-wide text-primary">
              {t(ui.resStatus)}
            </span>
          </div>
          <div className="mt-8 rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <p className="max-w-3xl text-base leading-7 text-muted">{t(ui.resNote)}</p>
            <p className="mt-4 font-display text-lg uppercase tracking-wide text-primary">
              {lang === "ro" ? "Niciun rezultat publicat" : "No results published"}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-3xl border border-primary bg-surface p-8 sm:p-12">
            <p className="font-display text-sm uppercase tracking-widest text-primary">
              {t(ui.bannerKicker)}
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl uppercase sm:text-5xl">
              {t(ui.bannerTitle)}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {t(ui.bannerBody)}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="/inscriere"
                className="glow inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-6 font-display text-lg uppercase tracking-wide text-ink hover:bg-primary-deep"
              >
                {t(ui.cta)}
              </a>
              <a
                href="/regulament"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-line px-6 font-display text-lg uppercase tracking-wide hover:border-primary"
              >
                {t(ui.bannerSecondary)}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="partners" className="scroll-mt-24 border-b border-line py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <p className="font-display text-sm uppercase tracking-widest text-primary">
            {t(ui.partnersEyebrow)}
          </p>
          <h2 className="mt-2 font-display text-4xl uppercase sm:text-6xl">
            {t(ui.partnersTitle)}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{t(ui.partnersBody)}</p>
          <h3 className="mt-8 font-display text-xl uppercase">{t(ui.organizersTitle)}</h3>
          <div className="organizer-logo-grid mt-4">
            {organizers.map((organizer) => (
              <article key={organizer.name} className="organizer-logo-card">
                <img
                  src={organizer.src}
                  alt={organizer.name}
                  className="organizer-logo"
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.parentElement?.setAttribute("hidden", "");
                  }}
                />
              </article>
            ))}
            <article className="organizer-logo-card organizer-logo-card--placeholder">
              <p>{t(ui.organizerAssociation)}</p>
            </article>
          </div>
          <h3 className="mt-10 font-display text-xl uppercase">{t(ui.mainSponsorsTitle)}</h3>
          <SponsorCarousel items={mainSponsors} label={t(ui.mainSponsorsTitle)} size="main" />
          <h3 className="mt-10 font-display text-xl uppercase">{t(ui.partnersGroupTitle)}</h3>
          <SponsorCarousel items={partners} label={t(ui.partnersGroupTitle)} size="partners" />
        </div>
      </section>

      <section id="media" className="scroll-mt-24 border-b border-line py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <p className="font-display text-sm uppercase tracking-widest text-primary">
            {t(ui.mediaEyebrow)}
          </p>
          <h2 className="mt-2 font-display text-4xl uppercase sm:text-6xl">{t(ui.mediaTitle)}</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted sm:text-base">
            {t(ui.mediaIntro)}
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories
              .filter((category) => ["PRO", "HOBBY", "ADVENTURE"].includes(category.id))
              .map((category) => (
                <figure
                  key={category.id}
                  className="overflow-hidden rounded-2xl border border-line bg-surface"
                >
                  <img
                    src={category.image}
                    alt={tx(category.imageAlt, lang)}
                    className="h-56 w-full object-cover"
                    loading="lazy"
                  />
                  <figcaption className="space-y-2 p-4">
                    <span className="block font-display text-lg uppercase">
                      {tx(category.name, lang)}
                    </span>
                    <span className="block text-xs leading-5 text-muted">
                      {t(ui.mediaPlaceholder)}
                    </span>
                  </figcaption>
                </figure>
              ))}
            <article className="flex min-h-72 flex-col justify-end rounded-2xl border border-dashed border-line bg-surface p-5">
              <p className="font-display text-xl uppercase">{t(ui.mediaVideoTitle)}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{t(ui.mediaVideoNote)}</p>
            </article>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 border-b border-line bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <p className="font-display text-sm uppercase tracking-widest text-primary">
            {t(ui.contactEyebrow)}
          </p>
          <h2 className="mt-2 font-display text-4xl uppercase sm:text-6xl">{t(ui.contactTitle)}</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-muted sm:text-base">
            {t(ui.contactIntro)}
          </p>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className="space-y-4">
              <article className="rounded-2xl border border-line bg-canvas p-5">
                <h3 className="font-display text-lg uppercase">{t(ui.contactDirectTitle)}</h3>
                <a
                  href={`tel:${eventLinks.phone}`}
                  className="mt-3 block text-sm hover:text-primary"
                >
                  {t(ui.contactPhoneLabel)}: {eventLinks.phoneLabel}
                </a>
                <a
                  href={`mailto:${eventLinks.email}`}
                  className="mt-2 block break-all text-sm hover:text-primary"
                >
                  {t(ui.contactEmailLabel)}: {eventLinks.email}
                </a>
              </article>
              <article className="rounded-2xl border border-line bg-canvas p-5">
                <h3 className="font-display text-lg uppercase">{t(ui.contactSocialTitle)}</h3>
                <a
                  href={eventLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block text-sm hover:text-primary"
                >
                  {t(ui.contactFacebook)}
                </a>
                <a
                  href={eventLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block text-sm hover:text-primary"
                >
                  {t(ui.contactInstagram)}
                </a>
              </article>
              <p className="text-sm leading-6 text-muted">
                {lang === "ro" ? "Organizatori:" : "Organizers:"} Clubul Sportiv GoRacing · Clubul
                Sportiv Comunal Bertea
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-canvas p-5 sm:p-6">
              <h3 className="font-display text-2xl uppercase">{t(ui.contactFormTitle)}</h3>
              <form className="mt-5 space-y-4" onSubmit={handleContactSubmit}>
                <label className="block text-sm">
                  <span className="mb-1.5 block text-muted">{t(ui.contactName)}</span>
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    className="min-h-11 w-full rounded-lg border border-line bg-surface px-3 text-fg"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block text-muted">{t(ui.contactEmail)}</span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="min-h-11 w-full rounded-lg border border-line bg-surface px-3 text-fg"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1.5 block text-muted">{t(ui.contactMessage)}</span>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-fg"
                  />
                </label>
                <button
                  type="submit"
                  disabled={contactStatus === "sending"}
                  className="min-h-11 w-full rounded-lg bg-primary px-4 font-display text-sm uppercase tracking-wide text-ink hover:bg-primary-deep disabled:cursor-wait disabled:opacity-70"
                >
                  {t(contactStatus === "sending" ? ui.contactSending : ui.contactSend)}
                </button>
                <p className="text-xs leading-5 text-muted">{t(ui.contactNotConnected)}</p>
                {contactStatus === "success" ? (
                  <p role="status" className="text-sm leading-6 text-fg">
                    {t(ui.contactSuccess)}
                  </p>
                ) : null}
                {contactStatus === "error" ? (
                  <p role="alert" className="text-sm leading-6 text-fg">
                    {t(ui.contactError)}{" "}
                    <a
                      className="font-semibold text-primary underline underline-offset-4"
                      href={`mailto:${eventLinks.email}`}
                    >
                      {eventLinks.email}
                    </a>
                    .
                  </p>
                ) : null}
              </form>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="border-b border-line py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4">
          <p className="font-display text-sm uppercase tracking-widest text-primary">
            {t(ui.faqEyebrow)}
          </p>
          <h2 className="mt-2 font-display text-4xl uppercase sm:text-5xl">{t(ui.faqTitle)}</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((item, index) => {
              const open = openFaq === index;
              return (
                <div key={item.q.en} className="rounded-2xl border border-line bg-surface">
                  <button
                    type="button"
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : index)}
                  >
                    <span className="font-display text-lg uppercase">{tx(item.q, lang)}</span>
                    <span className="font-display text-xl text-primary">{open ? "–" : "+"}</span>
                  </button>
                  {open ? (
                    <p className="border-t border-line px-5 py-4 text-sm leading-relaxed text-muted">
                      {tx(item.a, lang)}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="py-12">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <img src="/media/logo.png" alt="" className="mb-3 h-16 w-16 object-contain" />
            <p className="font-display text-xl uppercase">
              Carpathian <span className="text-primary">Hard Enduro</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{t(ui.about)}</p>
          </div>
          <div>
            <p className="font-display text-sm uppercase tracking-widest text-muted">
              {t(ui.navAbout)}
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href="#about" className="hover:text-primary">
                  {t(ui.navAbout)}
                </a>
              </li>
              <li>
                <a href="#categories" className="hover:text-primary">
                  {t(ui.navCategories)}
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-primary">
                  {t(ui.navSchedule)}
                </a>
              </li>
              <li>
                <a href="/inscrisi" className="hover:text-primary">
                  {t(ui.navEntryList)}
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-primary">
                  {t(ui.navLocation)}
                </a>
              </li>
              <li>
                <a href="#results" className="hover:text-primary">
                  {t(ui.navResults)}
                </a>
              </li>
              <li>
                <a href="#partners" className="hover:text-primary">
                  {t(ui.navPartners)}
                </a>
              </li>
              <li>
                <a href="#media" className="hover:text-primary">
                  {t(ui.navMedia)}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-primary">
                  {t(ui.navFaq)}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary">
                  {t(ui.navContact)}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-display text-sm uppercase tracking-widest text-muted">
              {t(ui.contactTitle)}
            </p>
            <div className="mt-3 space-y-2 text-sm">
              <a href={`mailto:${eventLinks.email}`} className="block break-all hover:text-primary">
                {eventLinks.email}
              </a>
              <a href={`tel:${eventLinks.phone}`} className="block hover:text-primary">
                {eventLinks.phoneLabel}
              </a>
              <a
                href={eventLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-primary"
              >
                Facebook
              </a>
              <a
                href={eventLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-primary"
              >
                Instagram
              </a>
            </div>
            <a
              href="/inscriere"
              className="mt-4 inline-block text-sm font-semibold text-primary hover:text-fg"
            >
              {t(ui.cta)}
            </a>
            <a href="/regulament" className="mt-2 block text-sm hover:text-primary">
              {t(ui.navRules)}
            </a>
          </div>
          <div>
            <p className="font-display text-sm uppercase tracking-widest text-muted">
              {t(ui.placeBadge)}
            </p>
            <p className="mt-3 text-sm leading-6 text-muted">Vârful Păltinet · Bertea, Prahova</p>
            <p className="mt-4 text-sm text-muted">© 2027 Carpathian Hard Enduro. {t(ui.rights)}</p>
            <p className="mt-2 text-sm leading-6 text-muted">{t(ui.footerNote)}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
