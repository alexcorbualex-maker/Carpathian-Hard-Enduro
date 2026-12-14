import { ArrowLeft, ChevronDown, ExternalLink, Printer, TriangleAlert } from "lucide-react";
import { categories } from "@/data/event";

const regulationsPdfUrl = "/Regulament_Carpathian_Hard_Enduro_2027.pdf";
const registrationFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSe30ZA25loEzroEdVlm_e4ca6MMH_8GrMfh4br4o7TO9aLX8Q/viewform";
const embeddedRegistrationFormUrl = `${registrationFormUrl}?embedded=true`;

type RegulationListItem = {
  text: string;
  details?: string[];
};

type RegulationBlock =
  | { type: "paragraph"; text: string }
  | { type: "ordered"; items: RegulationListItem[] }
  | { type: "unordered"; items: string[] };

type RegulationArticle = {
  title: string;
  content: RegulationBlock[];
};

type RegulationScheduleDay = {
  title: string;
  items: { time: string; activity: string }[];
  notes?: string[];
};

type RegulationChapter = {
  title: string;
  summary: string;
  articles: RegulationArticle[];
  program?: RegulationScheduleDay[];
};

const chapters: RegulationChapter[] = [
  {
    title: "Capitolul I · Dispoziții generale",
    summary: "Denumirea și organizarea evenimentului, obiectivele, datele, clasele și principiile generale de participare.",
    articles: [
      {
        title: "Denumirea și organizarea evenimentului",
        content: [
          {
            type: "ordered",
            items: [
              { text: "Evenimentul sportiv se desfășoară sub denumirea CARPATHIAN HARD ENDURO 2027." },
              {
                text: "Competiția va avea loc în perioada 21–22 august 2027, în zona localității Bertea, județul Prahova, cu centrul evenimentului în zona Vârfului Păltinet – Munții Carpați.",
              },
              {
                text: "În organizarea evenimentului sunt implicate următoarele structuri:",
                details: ["Clubul Sportiv GoRacing;", "Clubul Sportiv Comunal Bertea."],
              },
              {
                text: "Rolurile juridice, sportive și administrative ale fiecărei structuri vor fi stabilite prin acordurile de colaborare și documentele oficiale încheiate între părți.",
              },
              {
                text: "Evenimentul este conceput ca o competiție regională de Hard Enduro, în colaborare cu Federația Română de Motociclism (FRM), în condițiile calendarului, regulamentelor și aprobărilor aplicabile ediției 2027.",
              },
              {
                text: "Desfășurarea competiției se va realiza cu respectarea prezentului regulament, a regulamentelor sportive aplicabile și a dispozițiilor autorităților competente.",
              },
            ],
          },
        ],
      },
      {
        title: "Scopul și obiectivele competiției",
        content: [
          { type: "paragraph", text: "Carpathian Hard Enduro urmărește:" },
          {
            type: "unordered",
            items: [
              "promovarea disciplinei Hard Enduro și a motociclismului off-road;",
              "dezvoltarea unei competiții sportive regionale cu potențial de integrare ulterioară în Campionatul Național de Hard Enduro;",
              "încurajarea participării sportivilor de diferite niveluri de experiență;",
              "promovarea zonei Bertea și a Munților Carpați;",
              "organizarea unui eveniment sportiv la standarde ridicate de siguranță, fair-play și profesionalism;",
              "dezvoltarea colaborării dintre cluburi sportive, parteneri, sponsori și comunitatea locală.",
            ],
          },
        ],
      },
      {
        title: "Data și formatul competiției",
        content: [
          {
            type: "ordered",
            items: [
              {
                text: "Competiția se desfășoară pe parcursul a două zile:",
                details: [
                  "Sâmbătă, 21 august 2027 – verificări administrative și tehnice, briefing și Prolog – probă de calificare;",
                  "Duminică, 22 august 2027 – cursa principală și festivitatea de premiere.",
                ],
              },
              {
                text: "Înscrierile participanților vor fi disponibile și vineri, 20 august 2027, conform programului oficial.",
              },
              {
                text: "Programul detaliat poate fi modificat de Organizator în funcție de condițiile meteorologice, starea traseului, numărul participanților și cerințele autorităților sau ale forurilor sportive competente.",
              },
            ],
          },
        ],
      },
      {
        title: "Clasele competiției",
        content: [
          { type: "paragraph", text: "Competiția va include următoarele clase:" },
          {
            type: "unordered",
            items: ["PRO", "EXPERT", "HOBBY", "VETERANI", "FETE", "ADVENTURE"],
          },
          {
            type: "paragraph",
            text: "Încadrarea sportivilor în clase se va face conform criteriilor de participare și nivelului tehnic stabilite în regulamentul competiției, cu respectarea criteriilor sportive FRM.",
          },
        ],
      },
      {
        title: "Principii generale de participare",
        content: [
          {
            type: "ordered",
            items: [
              {
                text: "Participarea la competiție presupune acceptarea prezentului regulament și a instrucțiunilor oficiale transmise de Organizator.",
              },
              {
                text: "Fiecare participant are obligația să respecte regulile de siguranță, indicațiile oficialilor, semnalizarea traseului și regulile de fair-play.",
              },
              {
                text: "Participanții sunt responsabili pentru starea tehnică a motocicletelor utilizate și pentru echipamentul individual de protecție.",
              },
              {
                text: "Este interzisă orice conduită care poate pune în pericol participanții, oficialii, voluntarii, spectatorii sau alte persoane.",
              },
              {
                text: "Organizatorul își rezervă dreptul de a lua măsuri în cazul încălcării regulamentului, în limitele competențelor sale și ale regulamentelor sportive aplicabile.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Capitolul II · Programul oficial",
    summary: "Programul de mai jos reprezintă programul de lucru al competiției. Orele pot suferi modificări, acestea urmând să fie comunicate oficial participanților.",
    articles: [],
    program: [
      {
        title: "Vineri, 20 august 2027 – Sosire și înscrieri",
        items: [
          { time: "17:00–20:00", activity: "Sosirea participanților în zona paddock-ului" },
          { time: "17:00–20:00", activity: "Înscrieri și verificări administrative" },
          { time: "17:00–20:00", activity: "Ridicarea kiturilor de participare, conform procedurii Organizatorului" },
        ],
      },
      {
        title: "Sâmbătă, 21 august 2027 – Prolog / Calificări",
        items: [
          {
            time: "08:00–11:00",
            activity: "Înscrieri și verificări administrative pentru participanții neînscriși vineri",
          },
          {
            time: "08:00–12:00",
            activity: "Verificări tehnice ale motocicletelor și echipamentului",
          },
          { time: "12:00–12:30", activity: "Briefing tehnic obligatoriu" },
          { time: "12:30–13:00", activity: "Deplasarea participanților către zona de start" },
          { time: "13:00", activity: "Start Prolog – probă de calificare" },
          {
            time: "16:00–19:00",
            activity: "Activități organizatorice și pregătirea zilei de cursă",
          },
        ],
        notes: [
          "Participanții înscriși vineri nu vor fi obligați să repete procedura administrativă sâmbătă. Aceștia se vor prezenta pentru verificările tehnice sau formalitățile rămase, după caz.",
        ],
      },
      {
        title: "Duminică, 22 august 2027 – Cursa principală",
        items: [
          { time: "08:00–08:30", activity: "Briefing tehnic și ultimele comunicări" },
          {
            time: "08:30–09:00",
            activity: "Pregătirea participanților și deplasarea către zona de start",
          },
          { time: "10:00", activity: "Start clasa PRO" },
          {
            time: "După ora 10:00",
            activity: "Starturile celorlalte clase, individual, la intervale stabilite de Organizator",
          },
          {
            time: "17:00",
            activity: "Oră estimativă pentru închiderea traseului și centralizarea rezultatelor",
          },
          { time: "18:00", activity: "Festivitatea oficială de premiere" },
          { time: "18:30", activity: "Încheierea evenimentului" },
        ],
        notes: [
          "Ordinea de start a claselor, intervalele dintre participanți și eventualele ajustări ale programului vor fi comunicate înaintea cursei.",
        ],
      },
    ],
  },
  {
    title: "Capitolul III · Formatul competiției și desfășurarea probelor",
    summary: "Structura competiției, prologul de calificare, cursa principală, clasa Adventure și modificările de traseu sau program.",
    articles: [
      {
        title: "Structura competiției",
        content: [
          {
            type: "ordered",
            items: [
              {
                text: "Carpathian Hard Enduro 2027 cuprinde două probe principale:",
                details: [
                  "Prologul de sâmbătă, cu rol de calificare;",
                  "cursa principală de duminică, care stabilește clasamentul final al competiției.",
                ],
              },
              {
                text: "Participanții vor concura în clasele în care au fost înscriși și validați de Organizator.",
              },
              {
                text: "Organizatorul va comunica traseele, procedurile de start, punctele de control și condițiile de desfășurare înainte de începerea probelor.",
              },
            ],
          },
        ],
      },
      {
        title: "Prologul – proba de calificare",
        content: [
          {
            type: "ordered",
            items: [
              {
                text: "Prologul se desfășoară sâmbătă, 21 august 2027, începând cu ora 13:00.",
              },
              {
                text: "Prologul are rol de probă de calificare, fiind utilizat pentru stabilirea ordinii de start în cursa principală de duminică.",
              },
              {
                text: "Participanții vor parcurge traseul de Prolog individual, conform ordinii și intervalelor comunicate de Organizator.",
              },
              {
                text: "Rezultatele obținute vor fi înregistrate și centralizate de echipa de cronometraj.",
              },
              {
                text: "Ordinea de start pentru cursa principală va fi stabilită pe baza rezultatelor Prologului, cu respectarea procedurii de calificare și a eventualelor excepții prevăzute de regulamentele sportive aplicabile.",
              },
              {
                text: "Organizatorul va comunica modul de departajare în cazul egalității de timp și procedura aplicabilă participanților care nu finalizează Prologul sau nu se prezintă la start.",
              },
              {
                text: "Prologul nu va avea un clasament și o festivitate de premiere independente de cursa principală, rezultatele sale fiind utilizate pentru stabilirea ordinii de start.",
              },
            ],
          },
        ],
      },
      {
        title: "Cursa principală",
        content: [
          {
            type: "ordered",
            items: [
              { text: "Cursa principală se desfășoară duminică, 22 august 2027." },
              { text: "Startul clasei PRO este programat la ora 10:00." },
              {
                text: "Starturile celorlalte clase se vor desfășura individual, la intervale stabilite de Organizator.",
              },
              {
                text: "Ordinea de start va ține cont de rezultatele Prologului și de procedura specifică fiecărei clase.",
              },
              {
                text: "Fiecare participant are obligația de a respecta traseul oficial, marcajele, punctele de control și indicațiile oficialilor.",
              },
              {
                text: "Părăsirea traseului în mod neautorizat, evitarea punctelor de control sau nerespectarea instrucțiunilor oficialilor poate atrage sancțiuni, conform capitolului privind penalizările.",
              },
              {
                text: "Durata maximă de parcurgere a traseului, ora-limită de sosire și procedura de închidere a traseului vor fi comunicate înainte de start.",
              },
            ],
          },
        ],
      },
      {
        title: "Clasa ADVENTURE",
        content: [
          {
            type: "ordered",
            items: [
              {
                text: "Clasa ADVENTURE este o clasă competițională, cu participare la cursa principală de duminică.",
              },
              {
                text: "Participanții înscriși la această clasă vor parcurge traseul stabilit de Organizator pentru categoria ADVENTURE.",
              },
              {
                text: "Participarea presupune respectarea acelorași principii generale de siguranță, disciplină sportivă și fair-play aplicabile celorlalte clase.",
              },
              {
                text: "Rezultatele participanților vor fi înregistrate și vor contribui la întocmirea unui clasament distinct pentru clasa ADVENTURE.",
              },
              {
                text: "Condițiile tehnice de participare, motocicletele acceptate, traseul, punctele de control și criteriile de clasare vor fi detaliate în regulamentul tehnic.",
              },
            ],
          },
        ],
      },
      {
        title: "Modificarea traseului sau a programului",
        content: [
          {
            type: "ordered",
            items: [
              {
                text: "Organizatorul poate modifica traseul, programul, ordinea de start sau procedurile de desfășurare atunci când condițiile de siguranță, meteorologice ori organizatorice o impun.",
              },
              {
                text: "În cazul unor situații neprevăzute, Organizatorul poate opri temporar sau definitiv o probă.",
              },
              {
                text: "Orice modificare va fi comunicată participanților prin canalele oficiale ale evenimentului și, după caz, prin anunțuri în zona de concurs.",
              },
              {
                text: "Deciziile privind siguranța și desfășurarea competiției vor fi luate cu respectarea regulamentelor sportive aplicabile și a competențelor oficialilor desemnați.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Capitolul IV · Înscrierea și validarea participanților",
    summary: "Procedura de înscriere, documentele și verificările administrative, verificarea tehnică și echipamentul de protecție.",
    articles: [
      {
        title: "Procedura de înscriere",
        content: [
          {
            type: "ordered",
            items: [
              {
                text: "Înscrierea la Carpathian Hard Enduro 2027 se va realiza prin intermediul formularului oficial pus la dispoziție de Organizator.",
              },
              {
                text: "Înscrierile se desfășoară:",
                details: [
                  "vineri, 20 august 2027, în intervalul 17:00–20:00;",
                  "sâmbătă, 21 august 2027, în intervalul 08:00–11:00.",
                ],
              },
              {
                text: "Participanții care au efectuat înscrierea vineri nu sunt obligați să repete procedura administrativă sâmbătă.",
              },
              {
                text: "Participanții care se înscriu sâmbătă trebuie să finalizeze procedura administrativă până la ora 11:00.",
              },
              {
                text: "Verificarea tehnică a motocicletelor și a echipamentului se va efectua sâmbătă, în intervalul 08:00–12:00, inclusiv pentru participanții înscriși vineri.",
              },
              {
                text: "Înscrierea este considerată validă după completarea procedurii administrative și îndeplinirea condițiilor de participare stabilite de Organizator.",
              },
              {
                text: "Organizatorul poate refuza sau invalida o înscriere care nu respectă condițiile regulamentului sau cerințele sportive aplicabile.",
              },
            ],
          },
        ],
      },
      {
        title: "Documente și verificări administrative",
        content: [
          {
            type: "ordered",
            items: [
              {
                text: "La validarea înscrierii, participanții vor prezenta documentele solicitate de Organizator și de regulamentele sportive aplicabile.",
              },
              {
                text: "Lista exactă a documentelor, inclusiv condițiile privind vârsta, acordul reprezentantului legal pentru minori, licența sportivă și asigurarea, va fi publicată în procedura oficială de înscriere.",
              },
              {
                text: "Cerințele privind licențele și asigurările vor fi stabilite în conformitate cu regulamentele FRM, în măsura în care acestea sunt aplicabile competiției.",
              },
            ],
          },
        ],
      },
      {
        title: "Verificarea tehnică",
        content: [
          {
            type: "ordered",
            items: [
              {
                text: "Motocicletele înscrise în competiție vor fi supuse verificării tehnice înainte de participarea la probe.",
              },
              {
                text: "Verificarea urmărește identificarea unor deficiențe tehnice care pot pune în pericol participantul sau alte persoane.",
              },
              {
                text: "Organizatorul va comunica lista elementelor verificate și cerințele tehnice specifice fiecărei clase.",
              },
              {
                text: "O motocicletă care nu îndeplinește condițiile de siguranță nu va fi acceptată la start până la remedierea deficiențelor și efectuarea unei noi verificări.",
              },
              {
                text: "Participantul este responsabil pentru menținerea motocicletei într-o stare tehnică corespunzătoare pe întreaga durată a competiției.",
              },
            ],
          },
        ],
      },
      {
        title: "Echipamentul de protecție",
        content: [
          {
            type: "ordered",
            items: [
              {
                text: "Participanții au obligația să utilizeze echipament individual de protecție adecvat disciplinei Hard Enduro.",
              },
              {
                text: "Cerințele minime privind casca, protecțiile corporale, încălțămintea, mănușile și celelalte elemente de protecție vor fi stabilite în regulamentul tehnic și în conformitate cu normele sportive aplicabile.",
              },
              { text: "Participanții nu vor putea lua startul fără echipamentul obligatoriu." },
              {
                text: "Oficialii desemnați pot solicita verificarea echipamentului înainte de start sau pe parcursul competiției.",
              },
            ],
          },
        ],
      },
    ],
  },
];

function RegulationArticleContent({ content }: { content: RegulationBlock[] }) {
  return (
    <div className="space-y-3 pl-12 pt-3 text-sm leading-6 text-muted">
      {content.map((block, index) => {
        if (block.type === "paragraph") {
          return <p key={index}>{block.text}</p>;
        }

        if (block.type === "unordered") {
          return (
            <ul key={index} className="list-disc space-y-1 pl-5">
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }

        return (
          <ol key={index} className="list-decimal space-y-2 pl-5">
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex}>
                {item.text}
                {item.details ? (
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {item.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
        );
      })}
    </div>
  );
}

export function RegulationsPage() {
  let articleNumber = 0;

  return (
    <div className="regulations-page min-h-screen bg-canvas text-fg">
      <header className="print:hidden border-b border-line">
        <div className="mx-auto flex min-h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <a
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-fg transition-colors hover:text-primary"
          >
            <ArrowLeft aria-hidden="true" size={18} />
            Înapoi la eveniment
          </a>
          <span className="font-display text-xs uppercase tracking-[0.16em] text-muted sm:text-sm">
            21–22 august 2027 · Bertea
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
        <div className="max-w-3xl">
          <p className="font-display text-sm uppercase tracking-[0.2em] text-primary">
            Regulament oficial
          </p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
            <div>
              <h1 className="font-display text-5xl font-bold uppercase leading-none tracking-tight sm:text-6xl">
                Regulament
              </h1>
              <div className="mt-4 max-w-2xl space-y-1 text-base leading-7 text-muted sm:text-lg">
                <p>CARPATHIAN HARD ENDURO 2027</p>
                <p>21–22 AUGUST 2027</p>
                <p>Bertea, județul Prahova</p>
                <p>Vârful Păltinet – Munții Carpați</p>
                <p className="pt-2">PROIECT DE REGULAMENT</p>
                <p>Versiune consolidată de lucru</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="print:hidden inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-line px-4 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              <Printer aria-hidden="true" size={17} />
              Printează pagina
            </button>
            <a
              href={regulationsPdfUrl}
              download
              className="print:hidden inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-ink hover:bg-primary-deep"
            >
              Descarcă proiectul PDF
            </a>
          </div>
        </div>

        <section
          aria-label="Starea documentului"
          className="mt-8 flex gap-4 rounded-lg border border-primary/50 bg-surface p-5 sm:p-6"
        >
          <TriangleAlert aria-hidden="true" className="mt-0.5 shrink-0 text-primary" size={22} />
          <div>
            <h2 className="font-semibold text-fg">Document de lucru — nu este versiunea finală</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Document de lucru – prevederile care depind de aprobările și regulamentele FRM vor fi
              armonizate înainte de publicarea versiunii oficiale.
            </p>
          </div>
        </section>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-line bg-surface p-5">
            <p className="text-sm text-muted">Versiune consolidată de lucru</p>
            <p className="mt-1 font-display text-2xl font-semibold uppercase">4 capitole · 14 articole</p>
          </div>
          <div className="rounded-lg border border-line bg-surface p-5">
            <p className="text-sm text-muted">Eveniment</p>
            <p className="mt-1 font-display text-2xl font-semibold uppercase">21–22 august 2027</p>
          </div>
        </div>

        <div className="mt-12 space-y-5">
          {chapters.map((chapter, chapterIndex) => (
            <section
              key={chapter.title}
              aria-labelledby={`chapter-${chapterIndex + 1}`}
              className="overflow-hidden rounded-lg border border-line bg-surface"
            >
              <h2
                id={`chapter-${chapterIndex + 1}`}
                className="border-b border-line px-5 py-4 font-display text-xl font-semibold uppercase tracking-wide sm:px-6"
              >
                {chapter.title}
              </h2>
              <p className="px-5 pt-4 text-sm leading-6 text-muted sm:px-6">{chapter.summary}</p>
              {chapter.program ? (
                <div className="space-y-8 px-5 pb-5 pt-5 sm:px-6">
                  {chapter.program.map((day) => (
                    <section key={day.title}>
                      <h3 className="font-display text-lg font-semibold uppercase">{day.title}</h3>
                      <div className="mt-3 overflow-x-auto rounded-lg border border-line">
                        <table className="w-full text-left text-sm">
                          <thead className="bg-canvas font-display text-xs uppercase tracking-wide text-muted">
                            <tr>
                              <th scope="col" className="px-4 py-3">ORA</th>
                              <th scope="col" className="px-4 py-3">ACTIVITATE</th>
                            </tr>
                          </thead>
                          <tbody>
                            {day.items.map((item, index) => (
                              <tr key={`${item.time}-${index}`} className="border-t border-line">
                                <td className="whitespace-nowrap px-4 py-3 align-top font-semibold text-primary">
                                  {item.time}
                                </td>
                                <td className="px-4 py-3 text-fg">{item.activity}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {day.notes?.map((note) => (
                        <p key={note} className="mt-3 text-sm leading-6 text-muted">
                          {note}
                        </p>
                      ))}
                    </section>
                  ))}
                </div>
              ) : null}
              {chapter.articles.length > 0 ? (
                <ol className="mt-4 divide-y divide-line">
                  {chapter.articles.map((article) => {
                    articleNumber += 1;
                    return (
                      <li key={article.title}>
                        <details className="group px-5 py-4 sm:px-6">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-fg">
                            <span className="flex items-center gap-4">
                              <span className="shrink-0 font-display text-sm font-semibold text-primary">
                                Art. {articleNumber}
                              </span>
                              <span>{article.title}</span>
                            </span>
                            <ChevronDown
                              aria-hidden="true"
                              className="shrink-0 transition-transform duration-200 group-open:rotate-180"
                              size={18}
                            />
                          </summary>
                          <RegulationArticleContent content={article.content} />
                        </details>
                      </li>
                    );
                  })}
                </ol>
              ) : null}
            </section>
          ))}
        </div>

        <p className="mt-8 text-sm leading-6 text-muted">
          Notă privind versiunea de lucru: Prezentul document reprezintă baza de lucru pentru
          regulamentul Carpathian Hard Enduro 2027. Denumirea asociației, responsabilitățile juridice
          ale structurilor organizatoare și cerințele tehnice și sportive care depind de aprobarea FRM
          vor fi completate și armonizate înainte de publicarea versiunii oficiale.
        </p>
      </main>
    </div>
  );
}

export function RegistrationPage() {
  return (
    <div className="min-h-screen bg-canvas text-fg">
      <header className="border-b border-line">
        <div className="mx-auto flex min-h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <a
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-fg transition-colors hover:text-primary"
          >
            <ArrowLeft aria-hidden="true" size={18} />
            Înapoi la eveniment
          </a>
          <span className="font-display text-xs uppercase tracking-[0.16em] text-muted sm:text-sm">
            21–22 august 2027 · Bertea
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
        <p className="font-display text-sm uppercase tracking-[0.2em] text-primary">
          Carpathian Hard Enduro 2027
        </p>
        <h1 className="mt-4 font-display text-5xl font-bold uppercase leading-none tracking-tight sm:text-6xl">
          Înscriere online
        </h1>
        <p className="mt-4 text-base leading-7 text-muted sm:text-lg">
          Completează formularul Google pentru a transmite informațiile de înscriere.
        </p>

        <section className="mt-8 flex gap-4 rounded-lg border border-primary/50 bg-surface p-5 sm:p-6">
          <TriangleAlert aria-hidden="true" className="mt-0.5 shrink-0 text-primary" size={22} />
          <div>
            <h2 className="font-semibold text-fg">Formular găzduit de Google Forms</h2>
            <p className="mt-2 text-sm leading-6 text-muted">
              Completarea și transmiterea răspunsurilor au loc în Google Forms. Consultă informațiile
              afișate acolo înainte de a trimite date personale.
            </p>
          </div>
        </section>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={registrationFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 font-display text-base uppercase tracking-wide text-ink hover:bg-primary-deep"
          >
            Deschide formularul separat
            <ExternalLink aria-hidden="true" size={17} />
          </a>
          <a
            href="/inscrisi"
            className="inline-flex min-h-12 items-center justify-center rounded-lg border border-line bg-surface px-5 font-display text-base uppercase tracking-wide text-fg hover:border-primary hover:text-primary"
          >
            Vezi lista înscrișilor / View registered riders
          </a>
        </div>
        <section className="mt-10" aria-labelledby="registration-categories-title">
          <h2 id="registration-categories-title" className="font-display text-2xl font-semibold uppercase">
            Categorii de concurs
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {categories.map((category) => (
              <li
                key={category.id}
                className="rounded-lg border border-line bg-surface p-4 font-display text-base font-semibold uppercase"
              >
                {category.name.ro}
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-lg border border-line bg-surface p-4 text-sm leading-6 text-muted">
            Fiecare categorie are propriul podium.
          </p>
        </section>
        <iframe
          src={embeddedRegistrationFormUrl}
          title="Formular de înscriere Carpathian Hard Enduro 2027"
          width="640"
          height="2269"
          frameBorder="0"
          marginHeight={0}
          marginWidth={0}
          loading="lazy"
          className="registration-form-embed mt-6"
        >
          Se încarcă formularul de înscriere…
        </iframe>
      </main>
    </div>
  );
}