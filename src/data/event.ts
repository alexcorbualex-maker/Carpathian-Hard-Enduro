export type Lang = "ro" | "en";
export type Copy = Record<Lang, string>;

export const COUNTDOWN_TARGET = "2027-08-21T08:00:00+03:00";

export const categories = [
  {
    id: "PRO",
    group: "HARD_ENDURO" as const,
    name: { ro: "PRO", en: "PRO" },
    badge: { ro: "Clasa regină", en: "Premier class" },
    image: "/media/pro.jpg",
    imageAlt: {
      ro: "Pilot de hard enduro în wheelie pe o potecă de pădure",
      en: "Hard enduro rider wheelieing a forest trail",
    },
    description: {
      ro: "Pentru piloții cu experiență avansată. Cele mai tehnice secțiuni montane ale weekendului.",
      en: "For highly experienced riders. The most technical mountain sections of the weekend.",
    },
    difficulty: { ro: "Extrem", en: "Extreme" },
    difficultyLevel: 5,
    eligibility: {
      ro: "Piloți experimentați. Cerințele tehnice sunt în regulamentul oficial.",
      en: "Experienced riders. Technical requirements are in the official regulations.",
    },
    route: { ro: "Traseu PRO, publicat în regulament", en: "PRO route, published in the regulations" },
    format: { ro: "Hard enduro", en: "Hard enduro" },
  },
  {
    id: "EXPERT",
    group: "HARD_ENDURO" as const,
    name: { ro: "EXPERT", en: "EXPERT" },
    badge: { ro: "Tehnic", en: "Technical" },
    image: "/media/expert.jpg",
    imageAlt: {
      ro: "Pilot care urcă o motocicletă de enduro peste stânci cu mușchi",
      en: "Rider hauling an enduro bike over mossy rocks",
    },
    description: {
      ro: "Pentru piloții de hard enduro care vor un traseu tehnic pe crestele și văile din jurul Bertei.",
      en: "For hard enduro riders who want technical terrain on the ridges and valleys around Bertea.",
    },
    difficulty: { ro: "Ridicat", en: "High" },
    difficultyLevel: 3,
    eligibility: {
      ro: "Piloți de hard enduro cu experiență.",
      en: "Experienced hard enduro riders.",
    },
    route: { ro: "Traseu EXPERT, publicat în regulament", en: "EXPERT route, published in the regulations" },
    format: { ro: "Hard enduro", en: "Hard enduro" },
  },
  {
    id: "HOBBY",
    group: "HARD_ENDURO" as const,
    name: { ro: "HOBBY", en: "HOBBY" },
    badge: { ro: "Amatori", en: "Amateur" },
    image: "/media/hobby.jpg",
    imageAlt: {
      ro: "Pilot pe o potecă îngustă de pădure, printre rădăcini și pietre",
      en: "Rider on a narrow forest trail among roots and rocks",
    },
    description: {
      ro: "Pentru piloții amatori care vor hard enduro autentic în Carpați, pe un traseu mai accesibil.",
      en: "For amateur riders who want a real Carpathian hard enduro on a more accessible route.",
    },
    difficulty: { ro: "Accesibil", en: "Accessible" },
    difficultyLevel: 2,
    eligibility: {
      ro: "Piloți amatori. Condițiile de participare sunt în regulament.",
      en: "Amateur riders. Entry conditions are in the regulations.",
    },
    route: { ro: "Traseu HOBBY, publicat în regulament", en: "HOBBY route, published in the regulations" },
    format: { ro: "Hard enduro", en: "Hard enduro" },
  },
  {
    id: "VETERANI",
    group: "HARD_ENDURO" as const,
    name: { ro: "VETERANI", en: "VETERANI" },
    badge: { ro: "Clasa veterani", en: "Veterans class" },
    image: "/media/veterani.jpg",
    imageAlt: {
      ro: "Pilot care trece o motocicletă de enduro peste un bolovan",
      en: "Rider lifting an enduro bike over a boulder",
    },
    description: {
      ro: "Categorie pentru piloții veterani, cu experiență în off-road montan.",
      en: "A class for veteran riders with mountain off-road experience.",
    },
    difficulty: { ro: "Ridicat", en: "High" },
    difficultyLevel: 3,
    eligibility: {
      ro: "Vârsta minimă se publică în regulamentul oficial.",
      en: "The minimum age is published in the official regulations.",
    },
    route: { ro: "Traseu VETERANI, publicat în regulament", en: "VETERANI route, published in the regulations" },
    format: { ro: "Hard enduro", en: "Hard enduro" },
  },
  {
    id: "FETE",
    group: "FETE" as const,
    name: { ro: "FETE", en: "FETE" },
    badge: { ro: "Categoria FETE", en: "FETE class" },
    image: "/media/fete.jpg",
    imageAlt: {
      ro: "Pilot de enduro traversând un pârâu de pădure",
      en: "Enduro rider crossing a forest stream",
    },
    description: {
      ro: "Formatul și criteriile de participare pentru categoria FETE vor fi precizate în regulamentul oficial.",
      en: "The format and entry criteria for the FETE class will be set out in the official regulations.",
    },
    difficulty: { ro: "Dedicat", en: "Dedicated" },
    difficultyLevel: 3,
    eligibility: {
      ro: "Criteriile de participare vor fi precizate în regulamentul oficial.",
      en: "Entry criteria will be set out in the official regulations.",
    },
    route: { ro: "Traseu FETE, publicat în regulament", en: "FETE route, published in the regulations" },
    format: { ro: "Competiție, clasament separat", en: "Race, separate standings" },
  },
  {
    id: "ADVENTURE",
    group: "ADVENTURE" as const,
    name: { ro: "ADVENTURE", en: "ADVENTURE" },
    badge: { ro: "Motociclete adventure", en: "Adventure motorcycles" },
    image: "/media/adventure.jpg",
    imageAlt: {
      ro: "Motocicletă adventure sărind pe un drum de pământ, printre brazi",
      en: "Adventure motorcycle jumping a dirt track among pines",
    },
    description: {
      ro: "Clasă pentru motocicletele adventure. Traseul și formatul sunt diferite de hard enduro.",
      en: "A class for adventure motorcycles. The route and format differ from hard enduro.",
    },
    difficulty: { ro: "Format propriu", en: "Own format" },
    difficultyLevel: 0,
    eligibility: {
      ro: "Motociclete adventure. Detaliile sunt în regulament.",
      en: "Adventure motorcycles. Details are in the regulations.",
    },
    route: { ro: "Traseu adventure, separat", en: "Separate adventure route" },
    format: { ro: "Format propriu, publicat în regulament", en: "Own format, published in the regulations" },
    adventure: true,
  },
];

export type Category = (typeof categories)[number];

export const adventureSpecs: { label: Copy; value: Copy }[] = [
  {
    label: { ro: "Traseu", en: "Route" },
    value: { ro: "Separat de hard enduro", en: "Separate from hard enduro" },
  },
  {
    label: { ro: "Distanță", en: "Distance" },
    value: { ro: "În regulamentul oficial", en: "In the official regulations" },
  },
  {
    label: { ro: "Dificultate", en: "Difficulty" },
    value: { ro: "Format propriu", en: "Own format" },
  },
  {
    label: { ro: "Motocicletă", en: "Motorcycle" },
    value: { ro: "Adventure / dual-sport", en: "Adventure / dual-sport" },
  },
  {
    label: { ro: "Navigație", en: "Navigation" },
    value: { ro: "În regulamentul oficial", en: "In the official regulations" },
  },
  {
    label: { ro: "Cronometraj", en: "Timing" },
    value: { ro: "În regulamentul oficial", en: "In the official regulations" },
  },
  {
    label: { ro: "Format", en: "Format" },
    value: { ro: "Distinct față de hard enduro", en: "Distinct from hard enduro" },
  },
  {
    label: { ro: "Taxă", en: "Entry fee" },
    value: { ro: "Odată cu înscrierile", en: "With registration" },
  },
];

export const schedule = [
  {
    id: "friday",
    short: { ro: "Vineri · 20 aug", en: "Friday · 20 Aug" },
    title: { ro: "Sosire în paddock și înregistrare administrativă", en: "Paddock arrival and administrative registration" },
    place: { ro: "Bertea, Prahova", en: "Bertea, Prahova" },
    items: [
      {
        time: "17:00–20:00",
        title: { ro: "Sosirea participanților în zona paddock-ului", en: "Participant arrival at the paddock area" },
        note: { ro: "Primirea echipelor", en: "Team arrival" },
      },
      {
        time: "17:00–20:00",
        title: { ro: "Înscrieri și verificări administrative", en: "Registration and administrative checks" },
        note: { ro: "Formalități pentru participanți", en: "Participant administration" },
      },
      {
        time: "17:00–20:00",
        title: { ro: "Ridicarea kiturilor de participare", en: "Participant kit collection" },
        note: { ro: "Conform procedurii organizatorului", en: "According to the organizer's procedure" },
      },
    ],
  },
  {
    id: "saturday",
    short: { ro: "Sâmbătă · 21 aug", en: "Saturday · 21 Aug" },
    title: { ro: "Verificări, briefing și calificări", en: "Checks, briefing and qualification" },
    place: { ro: "Bertea, Prahova", en: "Bertea, Prahova" },
    items: [
      {
        time: "08:00–11:00",
        title: { ro: "Înregistrare și verificări administrative", en: "Registration and administrative checks" },
        note: { ro: "Pentru piloții care nu s-au înregistrat vineri", en: "For riders who did not register on Friday" },
      },
      {
        time: "08:00–12:00",
        title: { ro: "Inspecții tehnice", en: "Technical inspections" },
        note: { ro: "Motociclete și echipament", en: "Motorcycles and equipment" },
      },
      {
        time: "12:00–12:30",
        title: { ro: "Briefing tehnic obligatoriu", en: "Mandatory technical briefing" },
        note: { ro: "Detaliile vor fi comunicate de organizator", en: "Details will be provided by the organizer" },
      },
      {
        time: "12:30–13:00",
        title: { ro: "Deplasarea piloților la startul prologului", en: "Riders move to the prologue start" },
        note: { ro: "Acces în zona de start", en: "Access to the start area" },
      },
      {
        time: "13:00",
        title: { ro: "START PROLOG – CALIFICARE", en: "PROLOGUE START – QUALIFICATION" },
        note: { ro: "Ordinea și formatul se confirmă prin regulamentul oficial", en: "Order and format will be confirmed in the official regulations" },
      },
      {
        time: "16:00–19:00",
        title: { ro: "Activități organizatorice și pregătirea zilei de cursă", en: "Organizational activities and race-day preparation" },
        note: { ro: "Programul poate fi ajustat de organizator", en: "The organizer may adjust the schedule" },
      },
    ],
  },
  {
    id: "sunday",
    short: { ro: "Duminică · 22 aug", en: "Sunday · 22 Aug" },
    title: { ro: "Cursa principală și ceremonia de premiere", en: "Main race and awards ceremony" },
    place: { ro: "Bertea, Prahova", en: "Bertea, Prahova" },
    items: [
      {
        time: "08:00–08:30",
        title: { ro: "Briefing tehnic și anunțuri finale", en: "Technical briefing and final announcements" },
        note: { ro: "Instrucțiunile organizatorului pentru ziua de cursă", en: "Organizer instructions for race day" },
      },
      {
        time: "08:30–09:00",
        title: { ro: "Pregătirea piloților și deplasarea la start", en: "Rider preparation and movement to the start" },
        note: { ro: "Acces în zona de start", en: "Access to the start area" },
      },
      {
        time: "10:00",
        title: { ro: "START CLASA PRO", en: "PRO CLASS START" },
        note: { ro: "Startul celorlalte clase urmează la intervale stabilite de organizator", en: "Other classes start at intervals determined by the organizer" },
      },
      {
        time: "După ora 10:00",
        title: { ro: "Starturi individuale pentru celelalte clase", en: "Individual starts for the remaining classes" },
        note: { ro: "La intervale stabilite de organizator", en: "At intervals determined by the organizer" },
      },
      {
        time: "17:00",
        title: { ro: "Închiderea estimată a traseului și procesarea rezultatelor", en: "Estimated course closure and results processing" },
        note: { ro: "Ora estimativă, în funcție de desfășurarea curselor", en: "Estimated time, depending on race progress" },
      },
      {
        time: "18:00",
        title: { ro: "Ceremonia oficială de premiere", en: "Official awards ceremony" },
        note: { ro: "Clasamentele vor fi publicate după verificarea organizatorului", en: "Standings will be published after organizer verification" },
      },
      {
        time: "18:30",
        title: { ro: "Închiderea evenimentului", en: "Event closing" },
        note: { ro: "Programul poate fi ajustat de organizator", en: "The organizer may adjust the schedule" },
      },
    ],
  },
];

export const faqs: { q: Copy; a: Copy }[] = [
  {
    q: {
      ro: "Când și unde are loc Carpathian Hard Enduro 2027?",
      en: "When and where is Carpathian Hard Enduro 2027?",
    },
    a: {
      ro: "În weekendul 21–22 august 2027, sâmbătă și duminică, la Bertea, județul Prahova, în Munții Carpați.",
      en: "On the weekend of 21–22 August 2027, Saturday and Sunday, in Bertea, Prahova County, in the Carpathian Mountains.",
    },
  },
  {
    q: { ro: "Care sunt cele 6 categorii?", en: "What are the 6 classes?" },
    a: {
      ro: "PRO, EXPERT, HOBBY, VETERANI, FETE (clasament și podium separat) și ADVENTURE (motociclete adventure).",
      en: "PRO, EXPERT, HOBBY, VETERANI, FETE (own standings and podium) and ADVENTURE (adventure motorcycles).",
    },
  },
  {
    q: {
      ro: "Cum mă înscriu și cât costă?",
      en: "How do I register, and what does it cost?",
    },
    a: {
      ro: "Formularul online este disponibil pe pagina de înscriere. Taxa de participare nu este precizată în informațiile publicate.",
      en: "The online form is available on the registration page. The entry fee is not specified in the published information.",
    },
  },
  {
    q: {
      ro: "Ce vârstă minimă au participanții la VETERANI?",
      en: "What is the minimum age for VETERANI participants?",
    },
    a: {
      ro: "Pragul de vârstă se publică în regulamentul oficial.",
      en: "The age threshold is published in the official regulations.",
    },
  },
  {
    q: { ro: "Cum funcționează categoria ADVENTURE?", en: "How does the ADVENTURE class work?" },
    a: {
      ro: "Este pentru motociclete adventure. Traseul, distanța, navigația și formatul sunt diferite de hard enduro și apar în regulament.",
      en: "It is for adventure motorcycles. Route, distance, navigation and format differ from hard enduro and are in the regulations.",
    },
  },
  {
    q: { ro: "Ce detalii sunt disponibile despre categoria FETE?", en: "What is confirmed about the FETE class?" },
    a: {
      ro: "FETE este una dintre cele șase clase. Formatul și criteriile de participare vor fi precizate în regulamentul oficial.",
      en: "FETE is one of the six classes. Its format and entry criteria will be set out in the official regulations.",
    },
  },
];

export const ui = {
  navAbout: { ro: "Despre", en: "About" },
  navCategories: { ro: "Categorii", en: "Classes" },
  navSchedule: { ro: "Program", en: "Schedule" },
  navResults: { ro: "Rezultate", en: "Results" },
  navLocation: { ro: "Locație", en: "Location" },
  navPartners: { ro: "Parteneri", en: "Partners" },
  navMedia: { ro: "Galerie", en: "Gallery" },
  navFaq: { ro: "Întrebări", en: "FAQ" },
  navContact: { ro: "Contact", en: "Contact" },
  navRules: { ro: "Regulament", en: "Regulations" },
  navEntryList: { ro: "Înscriși", en: "Entry list" },
  cta: { ro: "Înscrie-te", en: "Register" },
  entryListTitle: { ro: "Candidați înscriși", en: "Registered riders" },
  entryListDescription: {
    ro: "Consultă lista piloților înscriși la Carpathian Hard Enduro 2027.",
    en: "Browse the riders registered for Carpathian Hard Enduro 2027.",
  },
  entryListAutoUpdate: {
    ro: "Lista se actualizează automat pe măsură ce se completează formularul de înscriere.",
    en: "The list updates automatically as registration forms are submitted.",
  },
  entryListSearch: { ro: "Caută după nume", en: "Search by name" },
  entryListSearchPlaceholder: { ro: "Introdu numele unui pilot", en: "Enter a rider's name" },
  entryListCategory: { ro: "Categorie", en: "Class" },
  entryListAllCategories: { ro: "Toate categoriile", en: "All classes" },
  entryListName: { ro: "Nume", en: "Name" },
  entryListCountry: { ro: "Țară", en: "Country" },
  entryListClub: { ro: "Club / Echipă", en: "Club / Team" },
  entryListTotal: { ro: "Piloți înscriși", en: "Registered riders" },
  entryListLoading: { ro: "Se încarcă lista piloților…", en: "Loading rider list…" },
  entryListError: {
    ro: "Lista nu este disponibilă momentan. Încearcă din nou.",
    en: "The rider list is currently unavailable. Please try again.",
  },
  entryListRefreshError: {
    ro: "Lista nu a putut fi actualizată. Este afișată ultima versiune încărcată.",
    en: "The list could not be refreshed. Showing the last loaded version.",
  },
  entryListRetry: { ro: "Reîncearcă", en: "Try again" },
  entryListEmpty: {
    ro: "Nu există încă piloți înscriși publicați.",
    en: "No registered riders have been published yet.",
  },
  entryListNoMatches: {
    ro: "Nu există piloți care să corespundă căutării și categoriei selectate.",
    en: "No riders match the search and selected class.",
  },
  entryListUnknownCategory: { ro: "Categorie neprecizată", en: "Class not specified" },
  entryListView: { ro: "Vezi lista înscrișilor", en: "View registered riders" },
  dateBadge: { ro: "21–22 august 2027 · sâmbătă – duminică", en: "21–22 August 2027 · Saturday – Sunday" },
  placeBadge: { ro: "Bertea, Prahova · Munții Carpați", en: "Bertea, Prahova · Carpathian Mountains" },
  heroLocation: { ro: "Bertea, Prahova — Vârful Păltinet, România", en: "Bertea, Prahova — Vârful Păltinet, Romania" },
  tagline: {
    ro: "Șase categorii. Un singur munte. Provocarea ta.",
    en: "Six classes. One mountain. Your challenge.",
  },
  secondaryCta: { ro: "Despre eveniment", en: "About the event" },
  rulesCta: { ro: "Regulamentul cursei", en: "Race regulations" },
  countdown: { ro: "Până la deschiderea evenimentului", en: "Until the event opens" },
  days: { ro: "Zile", en: "Days" },
  hours: { ro: "Ore", en: "Hours" },
  minutes: { ro: "Minute", en: "Minutes" },
  seconds: { ro: "Secunde", en: "Seconds" },
  countdownNote: {
    ro: "Numărătoarea este până la deschiderea programului de sâmbătă, 21 august, ora 08:00.",
    en: "The countdown runs to the start of Saturday's program, 21 August, at 08:00.",
  },
  aboutEyebrow: { ro: "Bertea · Prahova · ediția 2027", en: "Bertea · Prahova · 2027 edition" },
  aboutTitle: { ro: "Hard enduro în inima Carpaților", en: "Hard enduro in the heart of the Carpathians" },
  aboutBody: {
    ro: "Carpathian Hard Enduro își propune să aducă împreună piloți cu niveluri diferite de experiență și să susțină dezvoltarea motorsportului regional. Bertea și peisajul montan din jurul Vârfului Păltinet oferă cadrul acestei întâlniri dedicate pasiunii pentru enduro.",
    en: "Carpathian Hard Enduro aims to bring together riders with different levels of experience and support regional motorsport. Bertea and the mountain landscape around Vârful Păltinet provide the setting for this enduro gathering.",
  },
  aboutClasses: {
    ro: "Cele șase clase propuse — PRO, EXPERT, HOBBY, VETERANI, FETE și ADVENTURE — sunt gândite pentru formate și niveluri diferite. Detaliile de participare vor fi stabilite în regulamentul oficial.",
    en: "The six proposed classes—PRO, EXPERT, HOBBY, VETERANI, FETE and ADVENTURE—are designed for different formats and experience levels. Entry details will be set out in the official regulations.",
  },
  frmNote: {
    ro: "Evenimentul este planificat ca o competiție regională Hard Enduro, în colaborare cu Federația Română de Motociclism (FRM), sub rezerva calendarului, aprobărilor și acordurilor aplicabile. Nu este prezentat ca rundă oficială de campionat național sau competiție internațională.",
    en: "The event is planned as a regional Hard Enduro competition in collaboration with the Romanian Motorcycle Federation (FRM), subject to the applicable calendar, approvals and agreements. It is not presented as an official national championship round or international competition.",
  },
  catEyebrow: { ro: "Structura 2027 · 6 clase", en: "2027 structure · 6 classes" },
  catTitle: { ro: "Alege-ți categoria", en: "Choose your class" },
  catSubtitle: {
    ro: "Șase clase în aceeași competiție — fiecare cu propriul podium. De la secțiunile dure de hard enduro până la clasa pentru motociclete adventure. Traseele și distanțele sunt în regulamentul oficial.",
    en: "Six classes in the same competition — each with its own podium. From the hard enduro sections to the adventure-motorcycle class. Routes and distances are in the official regulations.",
  },
  filterAll: { ro: "Toate", en: "All" },
  filterHard: { ro: "Hard enduro", en: "Hard enduro" },
  filterFete: { ro: "Fete", en: "Fete" },
  filterAdv: { ro: "Adventure", en: "Adventure" },
  difficulty: { ro: "Dificultate", en: "Difficulty" },
  eligibility: { ro: "Eligibilitate", en: "Eligibility" },
  route: { ro: "Traseu", en: "Route" },
  format: { ro: "Format", en: "Format" },
  rules: { ro: "Regulament", en: "Regulations" },
  schedEyebrow: { ro: "Bertea · weekend de curse", en: "Bertea · race weekend" },
  schedTitle: { ro: "Program", en: "Schedule" },
  schedNote: {
    ro: "Programul poate fi ajustat de organizator. Proiectul de regulament disponibil este o versiune de lucru; detaliile finale pot fi actualizate.",
    en: "The organizer may adjust the schedule. The available regulations PDF is a working draft; final details may be updated.",
  },
  resEyebrow: { ro: "Clasamente", en: "Standings" },
  resTitle: { ro: "Rezultate și podium", en: "Results and podium" },
  resStatus: { ro: "Ediția 2027 · înainte de start", en: "2027 edition · before the start" },
  resNote: {
    ro: "Rezultatele ediției 2027 nu sunt încă disponibile. Clasamentele vor fi publicate după curse și verificarea organizatorilor.",
    en: "Results for the 2027 edition are not available yet. Standings will be published after the races and organizer verification.",
  },
  bannerKicker: { ro: "Înscrieri · formular online", en: "Registration · online form" },
  bannerTitle: { ro: "Pregătește-te de startul din Carpați", en: "Get ready for the Carpathian start" },
  bannerBody: {
    ro: "Formularul de înscriere este disponibil online prin Google Forms. Consultă proiectul de regulament și informațiile din formular înainte de trimitere.",
    en: "The registration form is available online through Google Forms. Review the regulations draft and the form information before submitting.",
  },
  bannerSecondary: { ro: "Vezi regulamentul", en: "See the regulations" },
  partnersEyebrow: { ro: "Ediția 2027", en: "2027 edition" },
  partnersTitle: { ro: "Parteneri și sponsori", en: "Partners and sponsors" },
  partnersBody: {
    ro: "Organizatorii, sponsorii principali și partenerii care susțin ediția 2027.",
    en: "The organizers, main sponsors and partners supporting the 2027 edition.",
  },
  organizersTitle: { ro: "Organizatori", en: "Organizers" },
  mainSponsorsTitle: { ro: "Sponsori principali", en: "Main Sponsors" },
  partnersGroupTitle: { ro: "Parteneri", en: "Partners" },
  organizerGoracing: { ro: "Clubul Sportiv GoRacing", en: "GoRacing Sports Club" },
  organizerBertea: { ro: "Clubul Sportiv Comunal Bertea", en: "Bertea Communal Sports Club" },
  organizerAssociation: { ro: "Asociația organizatorică este în curs de constituire.", en: "The event association is being established." },
  locationEyebrow: { ro: "Bertea · județul Prahova", en: "Bertea · Prahova County" },
  locationTitle: { ro: "Vârful Păltinet · Munții Carpați", en: "Vârful Păltinet · Carpathian Mountains" },
  locationIntro: {
    ro: "Organizatorul a furnizat un punct de localizare pentru eveniment. Detaliile despre paddock, acces și parcare vor fi comunicate separat după confirmare.",
    en: "The organizer has provided a location pin for the event. Paddock, access and parking details will be shared separately once confirmed.",
  },
  mapTitle: { ro: "Locație indicată de organizator", en: "Organizer-provided location" },
  mapNote: { ro: "Deschide pinul furnizat. Locația paddockului și a traseului poate fi anunțată separat.", en: "Open the supplied pin. The paddock and course locations may be announced separately." },
  mapLink: { ro: "Deschide locația pe hartă", en: "Open the event location map" },
  directionsTitle: { ro: "Indicații de acces", en: "Directions" },
  directionsNote: { ro: "Informațiile oficiale despre acces vor fi publicate prin canalele de social media ale organizatorilor.", en: "Official access information will be published through the organizers' social media channels." },
  paddockTitle: { ro: "Paddock", en: "Paddock" },
  paddockNote: { ro: "Informațiile oficiale despre paddock vor fi publicate prin canalele de social media ale organizatorilor.", en: "Official paddock information will be published through the organizers' social media channels." },
  spectatorTitle: { ro: "Spectatori", en: "Spectators" },
  spectatorNote: { ro: "Informațiile oficiale pentru spectatori vor fi publicate prin canalele de social media ale organizatorilor.", en: "Official spectator information will be published through the organizers' social media channels." },
  parkingTitle: { ro: "Parcare", en: "Parking" },
  parkingNote: { ro: "Informațiile oficiale despre parcare vor fi publicate prin canalele de social media ale organizatorilor.", en: "Official parking information will be published through the organizers' social media channels." },
  mediaEyebrow: { ro: "Peisaj și motorsport", en: "Landscape and motorsport" },
  mediaTitle: { ro: "Galerie", en: "Gallery" },
  mediaIntro: { ro: "Imagini reprezentative pentru terenul și clasele evenimentului. Fotografiile și videoclipurile oficiale vor fi adăugate după ce sunt disponibile.", en: "Representative imagery for the event terrain and classes. Official photographs and videos will be added when available." },
  mediaPlaceholder: { ro: "Imagine reprezentativă · nu este fotografie de la eveniment", en: "Representative image · not an event photograph" },
  mediaVideoTitle: { ro: "Video și momente de cursă", en: "Video and race highlights" },
  mediaVideoNote: { ro: "Materialele video oficiale vor fi publicate după eveniment.", en: "Official video will be published after the event." },
  contactEyebrow: { ro: "Carpathian Hard Enduro 2027", en: "Carpathian Hard Enduro 2027" },
  contactTitle: { ro: "Contact", en: "Contact" },
  contactIntro: { ro: "Contactează organizatorii prin telefon, email sau canalele oficiale de social media.", en: "Contact the organizers by phone, email or the official social media channels." },
  contactDirectTitle: { ro: "Contact direct", en: "Direct contact" },
  contactPhoneLabel: { ro: "Telefon", en: "Phone" },
  contactEmailLabel: { ro: "Email", en: "Email" },
  contactSocialTitle: { ro: "Rețele sociale", en: "Social media" },
  contactFacebook: { ro: "Facebook", en: "Facebook" },
  contactInstagram: { ro: "Instagram", en: "Instagram" },
  contactFormTitle: { ro: "Mesaj pentru organizatori", en: "Message the organizers" },
  contactName: { ro: "Nume", en: "Name" },
  contactEmail: { ro: "Email", en: "Email" },
  contactMessage: { ro: "Mesaj", en: "Message" },
  contactNotConnected: { ro: "Mesajele sunt transmise organizatorilor prin Formspree.", en: "Messages are sent to the organizers through Formspree." },
  contactSuccess: { ro: "Mesajul a fost trimis. Îți mulțumim!", en: "Your message has been sent. Thank you!" },
  contactError: { ro: "Mesajul nu a putut fi trimis. Ne poți scrie la", en: "Your message could not be sent. You can email us at" },
  contactSending: { ro: "Se trimite…", en: "Sending…" },
  contactSend: { ro: "Trimite mesajul", en: "Send message" },
  faqEyebrow: { ro: "Pentru piloți și echipe", en: "For riders and teams" },
  faqTitle: { ro: "Întrebări frecvente", en: "Common questions" },
  about: {
    ro: "Hard enduro în Munții Carpați. Șase categorii, de la PRO până la adventure.",
    en: "Hard enduro in the Carpathian Mountains. Six classes, from PRO to adventure.",
  },
  rights: { ro: "Toate drepturile rezervate.", en: "All rights reserved." },
  footerNote: {
    ro: "Proiectul de regulament 2027 este o versiune de lucru.",
    en: "The 2027 regulations document is a working draft.",
  },
  menu: { ro: "Meniu", en: "Menu" },
  langLabel: { ro: "Limbă", en: "Language" },
} satisfies Record<string, Copy>;

export function tx(copy: Copy, lang: Lang) {
  return copy[lang];
}
