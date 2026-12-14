import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { categories, tx, ui, type Lang } from "@/data/event";
import { getRegisteredRiders, type RegisteredRider } from "@/lib/registered-riders";

type LoadState = "loading" | "ready" | "error";

export function RegisteredRidersPage() {
  const [lang, setLang] = useState<Lang>("ro");
  const [riders, setRiders] = useState<RegisteredRider[]>([]);
  const [loadState, setLoadState] = useState<LoadState>("loading");
  const [refreshError, setRefreshError] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);
  const hasLoaded = useRef(false);

  useEffect(() => {
    const storedLanguage = window.localStorage.getItem("che2027_lang");
    if (storedLanguage === "ro" || storedLanguage === "en") setLang(storedLanguage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    let active = true;

    const loadRiders = async () => {
      if (!hasLoaded.current) setLoadState("loading");

      try {
        const result = await getRegisteredRiders();
        if (!active) return;
        setRiders(result);
        setLoadState("ready");
        setRefreshError(false);
        hasLoaded.current = true;
      } catch {
        if (!active) return;
        if (hasLoaded.current) {
          setRefreshError(true);
        } else {
          setLoadState("error");
        }
      }
    };

    void loadRiders();
    const refreshInterval = window.setInterval(() => void loadRiders(), 60_000);

    return () => {
      active = false;
      window.clearInterval(refreshInterval);
    };
  }, [refreshKey]);

  const t = (copy: (typeof ui)[keyof typeof ui]) => tx(copy, lang);
  const categoryOptions = useMemo(
    () =>
      Array.from(
        new Set([
          ...categories.map((category) => category.name[lang]),
          ...riders.map((rider) => rider.category).filter(Boolean),
        ]),
      ),
    [lang, riders],
  );
  const filteredRiders = useMemo(() => {
    const normalizedSearch = search.trim().toLocaleLowerCase(lang);

    return riders.filter((rider) => {
      const matchesSearch = rider.name.toLocaleLowerCase(lang).includes(normalizedSearch);
      const matchesCategory = !selectedCategory || rider.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [lang, riders, search, selectedCategory]);

  return (
    <div className="min-h-screen bg-canvas text-fg">
      <header className="border-b border-line">
        <div className="mx-auto flex min-h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <a
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-fg transition-colors hover:text-primary"
          >
            <ArrowLeft aria-hidden="true" size={18} />
            {lang === "ro" ? "Înapoi la eveniment" : "Back to event"}
          </a>
          <div className="flex items-center gap-2">
            <span className="hidden font-display text-xs uppercase tracking-[0.16em] text-muted sm:block sm:text-sm">
              21–22 {lang === "ro" ? "august" : "August"} 2027 · Bertea
            </span>
            <div
              className="flex rounded-lg border border-line bg-surface p-1"
              role="group"
              aria-label={t(ui.langLabel)}
            >
              {(["ro", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => {
                    setLang(code);
                    window.localStorage.setItem("che2027_lang", code);
                  }}
                  aria-pressed={lang === code}
                  className={`min-h-8 rounded-md px-2.5 text-xs font-semibold uppercase ${
                    lang === code ? "bg-primary text-ink" : "text-muted"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
        <p className="font-display text-sm uppercase tracking-[0.2em] text-primary">
          Carpathian Hard Enduro 2027
        </p>
        <h1 className="mt-4 font-display text-5xl font-bold uppercase leading-none tracking-tight sm:text-6xl">
          {t(ui.entryListTitle)}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted sm:text-lg">
          {t(ui.entryListDescription)}
        </p>

        <p className="mt-6 rounded-lg border border-line bg-surface p-4 text-sm leading-6 text-muted">
          {t(ui.entryListAutoUpdate)}
        </p>

        <section className="mt-8 rounded-lg border border-line bg-surface p-5 sm:p-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-display text-sm uppercase tracking-widest text-muted">
                {t(ui.entryListTotal)}
              </p>
              <p className="mt-1 font-display text-4xl font-bold text-primary" aria-live="polite">
                {loadState === "ready" ? riders.length : "—"}
              </p>
            </div>
            <div className="grid gap-4 sm:min-w-[26rem] sm:grid-cols-2">
              <label className="block text-sm font-medium">
                <span className="mb-2 block">{t(ui.entryListSearch)}</span>
                <span className="relative block">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
                  />
                  <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.currentTarget.value)}
                    placeholder={t(ui.entryListSearchPlaceholder)}
                    className="min-h-12 w-full rounded-lg border border-line bg-canvas py-2 pl-10 pr-3 text-fg placeholder:text-muted focus:border-primary focus:outline-none"
                  />
                </span>
              </label>
              <label className="block text-sm font-medium">
                <span className="mb-2 block">{t(ui.entryListCategory)}</span>
                <select
                  value={selectedCategory}
                  onChange={(event) => setSelectedCategory(event.currentTarget.value)}
                  className="min-h-12 w-full rounded-lg border border-line bg-canvas px-3 py-2 text-fg focus:border-primary focus:outline-none"
                >
                  <option value="">{t(ui.entryListAllCategories)}</option>
                  {categoryOptions.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </section>

        <section className="mt-6" aria-live="polite" aria-busy={loadState === "loading"}>
          {loadState === "loading" ? (
            <p className="rounded-lg border border-line bg-surface p-6 text-center text-muted">
              {t(ui.entryListLoading)}
            </p>
          ) : null}
          {loadState === "error" ? (
            <div className="rounded-lg border border-line bg-surface p-6 text-center">
              <p className="text-muted">{t(ui.entryListError)}</p>
              <button
                type="button"
                onClick={() => setRefreshKey((key) => key + 1)}
                className="mt-4 min-h-11 rounded-lg bg-primary px-5 font-display text-sm uppercase tracking-wide text-ink hover:bg-primary-deep"
              >
                {t(ui.entryListRetry)}
              </button>
            </div>
          ) : null}
          {loadState === "ready" && refreshError ? (
            <div className="mb-4 flex flex-col items-start justify-between gap-3 rounded-lg border border-line bg-surface p-4 sm:flex-row sm:items-center">
              <p className="text-sm text-muted" role="status">{t(ui.entryListRefreshError)}</p>
              <button
                type="button"
                onClick={() => setRefreshKey((key) => key + 1)}
                className="min-h-11 rounded-lg border border-line px-4 font-display text-sm uppercase tracking-wide hover:border-primary hover:text-primary"
              >
                {t(ui.entryListRetry)}
              </button>
            </div>
          ) : null}
          {loadState === "ready" && riders.length === 0 ? (
            <p className="rounded-lg border border-line bg-surface p-6 text-center text-muted">
              {t(ui.entryListEmpty)}
            </p>
          ) : null}
          {loadState === "ready" && riders.length > 0 && filteredRiders.length === 0 ? (
            <p className="rounded-lg border border-line bg-surface p-6 text-center text-muted">
              {t(ui.entryListNoMatches)}
            </p>
          ) : null}
          {loadState === "ready" && filteredRiders.length > 0 ? (
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredRiders.map((rider, index) => (
                <li
                  key={`${rider.name}-${rider.category}-${index}`}
                  className="rounded-lg border border-line bg-surface p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-display text-xl font-semibold uppercase">{rider.name}</h2>
                    <span className="shrink-0 rounded-md bg-primary/15 px-2.5 py-1 text-xs font-semibold uppercase text-primary">
                      {rider.category || t(ui.entryListUnknownCategory)}
                    </span>
                  </div>
                  {rider.club ? (
                    <p className="mt-4 text-sm leading-6 text-muted">
                      <span className="font-semibold text-fg">{t(ui.entryListClub)}:</span> {rider.club}
                    </p>
                  ) : null}
                  {rider.country ? (
                    <p className="mt-1 text-sm leading-6 text-muted">
                      <span className="font-semibold text-fg">{t(ui.entryListCountry)}:</span> {rider.country}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : null}
        </section>
      </main>
    </div>
  );
}
