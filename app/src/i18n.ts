const base = import.meta.env.BASE_URL.replace(/\/$/, "");
const path = window.location.pathname.replace(/\/$/, "");
const requestedLanguage = new URLSearchParams(window.location.search).get("lang");
export type Language = "pl" | "en" | "fr";
export const language: Language = requestedLanguage === "pl" || requestedLanguage === "en" || requestedLanguage === "fr"
  ? requestedLanguage : path === `${base}/fr` ? "fr" : path === `${base}/en` ? "en" : "pl";
export const isEnglish = language === "en";
export const languageUrl = (locale: Language) => `${base}/${locale === "pl" ? "" : locale + "/"}`;
const english: Record<string, string> = {
  "Odkryj tę drogę": "Explore this path",
  "Hala. Strona główna": "Hala. Home",
  "Film o życiu na tatrzańskiej hali": "A film about life in the Tatra mountain pastures",
  "POCZUJ TĘ PRZESTRZEŃ": "FEEL THE OPEN SPACE",
  "Każdy krok": "Every step",
  "bliżej ": "closer to ",
  "natury.": "nature.",
  "Lato na hali. W rytmie stada.": "Summer in the pastures. In rhythm with the flock.",
  "Podaj imię, aby przygotować wiadomość.": "Enter your name to prepare a message.",
  "Podaj poprawny adres e-mail.": "Enter a valid email address.",
  "Zainteresowanie pasterstwem w Tatrach": "Interested in shepherding in the Tatras",
  "Nawigacja główna": "Main navigation",
  "O zawodzie": "The craft",
  "Codzienność": "Daily life",
  "Jak zacząć": "Getting started",
  "Dołącz do nas": "Join us",
  "Zamknij menu": "Close menu",
  "Otwórz menu": "Open menu",
  "TATRY / PODHALE / TRADYCJA": "TATRAS / PODHALE / TRADITION",
  "Więcej niż praca": "More than a job",
  "Nie każdy dzień musi wyglądać ": "Every day can be ",
  "tak samo.": "different.",
  "Poranki z widokiem na szczyty. Stado, które znasz po głosie. Wiedza przekazywana przez pokolenia. Pasterstwo to życie bliżej tego, co naprawdę ważne.": "Mornings overlooking the peaks. A flock you know by its voices. Knowledge passed down through generations. Shepherding brings you closer to what really matters.",
  "Zobacz, jak wygląda dzień": "Discover a day in the pastures",
  "Ilustracyjny kadr pasterza w stroju podhalańskim przy owcach na słonecznej letniej hali": "Illustration of a shepherd in traditional Podhale clothing with sheep in a sunny summer pasture",
  "01 / CODZIENNOŚĆ NA HALI": "01 / DAILY LIFE IN THE PASTURES",
  "TWÓJ NOWY RYTM": "YOUR NEW RHYTHM",
  "Życie, które czuć wszystkimi zmysłami.": "Life you can feel with every sense.",
  "Świeże powietrze o świcie, dźwięk dzwonków, smak tradycji. Każdy dzień stawia nowe wyzwania i daje coś, czego nie znajdziesz za biurkiem.": "Fresh air at dawn, the sound of bells, a taste of tradition. Every day brings new challenges and something you cannot find behind a desk.",
  "Praca na świeżym powietrzu": "Working in the fresh air",
  "Bliskość gór i przyrody": "Close to mountains and nature",
  "Rzemiosło z pokolenia na pokolenie": "A craft passed down through generations",
  "Tu rytm dnia": "Here, the rhythm of the day",
  "wyznacza ": "is set by ",
  "stado.": "the flock.",
  "WYPAS. OPIEKA. CODZIENNA OBECNOŚĆ.": "GRAZING. CARE. BEING THERE EVERY DAY.",
  "OD CIEKAWOŚCI DO PIERWSZEJ HALI": "FROM CURIOSITY TO YOUR FIRST PASTURE",
  "Każda przygoda ma swój początek.": "Every adventure starts somewhere.",
  "Nie musisz znać wszystkich tajników wypasu. Najważniejsze są ciekawość, szacunek do zwierząt i gotowość do nauki.": "You do not need to know every secret of shepherding. What matters most is curiosity, respect for animals and a willingness to learn.",
  "Odkryj pasterstwo": "Discover shepherding",
  "Poznaj rytm sezonu, górskie zwyczaje i realia codziennej pracy.": "Discover the rhythm of the season, mountain traditions and the realities of daily work.",
  "Porozmawiaj z praktykami": "Talk to experienced shepherds",
  "Zapytaj o wymagania, doświadczenie i możliwości przyuczenia.": "Ask about requirements, experience and opportunities to learn on the job.",
  "Postaw pierwszy krok": "Take the first step",
  "Poszukaj sezonowej okazji do nauki u doświadczonego bacy.": "Look for a seasonal opportunity to learn from an experienced master shepherd.",
  "Ilustracyjny widok słonecznej letniej hali ze ścieżką, owcami i drewnianą bacówką": "Illustration of a sunny summer pasture with a path, sheep and a wooden shepherd’s hut",
  "Lato na Podhalu / wizualizacja": "Summer in Podhale / illustration",
  "HALA. / BLISKO TEGO, CO WAŻNE": "HALA. / CLOSE TO WHAT MATTERS",
  "MOŻE TO TWOJA DROGA?": "COULD THIS BE YOUR PATH?",
  "Góry czekają.": "The mountains are calling.",
  "A Ty?": "Will you answer?",
  "Przygotuj wiadomość wyrażającą zainteresowanie pasterstwem. Otworzymy ją w Twoim programie pocztowym.": "Prepare a message about your interest in shepherding. We will open it in your email app.",
  "Twoje imię": "Your name",
  "Jak masz na imię?": "What is your name?",
  "Adres e-mail": "Email address",
  "twoj@email.pl": "you@example.com",
  "Kilka słów o sobie": "A few words about yourself",
  "(opcjonalnie)": "(optional)",
  "Co przyciąga Cię do życia w górach?": "What draws you to life in the mountains?",
  "Otwórz ponownie e-mail": "Reopen email",
  "Przygotuj wiadomość": "Prepare message",
  "Wiadomość została przygotowana w programie pocztowym. Wybierz odbiorcę i wyślij ją samodzielnie.": "Your message is ready in your email app. Choose a recipient and send it yourself.",
  "To demonstracyjna strona informacyjna, nie oficjalna rekrutacja. Nie zapisujemy Twoich danych.": "This is a concept information page, not an official recruitment campaign. We do not store your data.",
  "Góry. Owce. Tradycja.": "Mountains. Sheep. Tradition.",
  "Projekt koncepcyjny. Wizualizacje i filmy AI. © ": "Concept project. AI images and films. © ",
  "Powrót na górę": "Back to top",
  "Poznaj Tatry": "Discover the Tatras",
  "ZAWÓD, KTÓRY MA KORZENIE": "A CRAFT WITH DEEP ROOTS",
  "Twoje miejsce jest tutaj.": "This is where you belong.",
  "Zamień codzienny pośpiech na rytm gór. Poznaj życie pasterza pośród tatrzańskich hal.": "Trade the daily rush for the rhythm of the mountains. Discover a shepherd’s life in the Tatra pastures.",
  "Wybierz język": "Choose language"
};
const french: Record<string, string> = {
  "Odkryj tę drogę": "Découvrez cette voie",
  "Hala. Strona główna": "Hala. Accueil",
  "Film o życiu na tatrzańskiej hali": "Un film sur la vie dans les alpages des Tatras",
  "POCZUJ TĘ PRZESTRZEŃ": "RESSENTEZ LES GRANDS ESPACES",
  "Każdy krok": "Chaque pas",
  "bliżej ": "plus près de la ",
  "natury.": "nature.",
  "Lato na hali. W rytmie stada.": "L’été dans les alpages. Au rythme du troupeau.",
  "Podaj imię, aby przygotować wiadomość.": "Indiquez votre prénom pour préparer le message.",
  "Podaj poprawny adres e-mail.": "Indiquez une adresse e-mail valide.",
  "Zainteresowanie pasterstwem w Tatrach": "Intérêt pour le métier de berger dans les Tatras",
  "Nawigacja główna": "Navigation principale",
  "O zawodzie": "Le métier",
  "Codzienność": "Le quotidien",
  "Jak zacząć": "Comment commencer",
  "Dołącz do nas": "Rejoignez-nous",
  "Zamknij menu": "Fermer le menu",
  "Otwórz menu": "Ouvrir le menu",
  "TATRY / PODHALE / TRADYCJA": "TATRAS / PODHALE / TRADITION",
  "Więcej niż praca": "Plus qu’un métier",
  "Nie każdy dzień musi wyglądać ": "Chaque journée peut être ",
  "tak samo.": "différente.",
  "Poranki z widokiem na szczyty. Stado, które znasz po głosie. Wiedza przekazywana przez pokolenia. Pasterstwo to życie bliżej tego, co naprawdę ważne.": "Des matins face aux sommets. Un troupeau dont vous reconnaissez les voix. Un savoir transmis de génération en génération. Être berger, c’est vivre plus près de l’essentiel.",
  "Zobacz, jak wygląda dzień": "Découvrez une journée dans les alpages",
  "Ilustracyjny kadr pasterza w stroju podhalańskim przy owcach na słonecznej letniej hali": "Illustration d’un berger en tenue traditionnelle du Podhale avec des moutons dans un alpage ensoleillé en été",
  "01 / CODZIENNOŚĆ NA HALI": "01 / LE QUOTIDIEN DANS LES ALPAGES",
  "TWÓJ NOWY RYTM": "VOTRE NOUVEAU RYTHME",
  "Życie, które czuć wszystkimi zmysłami.": "Une vie qui éveille tous les sens.",
  "Świeże powietrze o świcie, dźwięk dzwonków, smak tradycji. Każdy dzień stawia nowe wyzwania i daje coś, czego nie znajdziesz za biurkiem.": "L’air frais à l’aube, le son des cloches, le goût de la tradition. Chaque jour apporte de nouveaux défis et ce que vous ne trouverez pas derrière un bureau.",
  "Praca na świeżym powietrzu": "Travailler au grand air",
  "Bliskość gór i przyrody": "La proximité des montagnes et de la nature",
  "Rzemiosło z pokolenia na pokolenie": "Un savoir-faire transmis de génération en génération",
  "Tu rytm dnia": "Ici, le rythme du jour",
  "wyznacza ": "est donné par ",
  "stado.": "le troupeau.",
  "WYPAS. OPIEKA. CODZIENNA OBECNOŚĆ.": "PÂTURAGE. SOINS. PRÉSENCE AU QUOTIDIEN.",
  "OD CIEKAWOŚCI DO PIERWSZEJ HALI": "DE LA CURIOSITÉ À VOTRE PREMIER ALPAGE",
  "Każda przygoda ma swój początek.": "Toute aventure a un commencement.",
  "Nie musisz znać wszystkich tajników wypasu. Najważniejsze są ciekawość, szacunek do zwierząt i gotowość do nauki.": "Vous n’avez pas besoin de connaître tous les secrets du pastoralisme. L’essentiel, c’est la curiosité, le respect des animaux et l’envie d’apprendre.",
  "Odkryj pasterstwo": "Découvrez le pastoralisme",
  "Poznaj rytm sezonu, górskie zwyczaje i realia codziennej pracy.": "Découvrez le rythme des saisons, les traditions montagnardes et la réalité du travail quotidien.",
  "Porozmawiaj z praktykami": "Échangez avec des bergers",
  "Zapytaj o wymagania, doświadczenie i możliwości przyuczenia.": "Renseignez-vous sur les exigences, l’expérience et les possibilités d’apprentissage.",
  "Postaw pierwszy krok": "Faites le premier pas",
  "Poszukaj sezonowej okazji do nauki u doświadczonego bacy.": "Cherchez une occasion saisonnière d’apprendre auprès d’un maître berger expérimenté.",
  "Ilustracyjny widok słonecznej letniej hali ze ścieżką, owcami i drewnianą bacówką": "Illustration d’un alpage ensoleillé en été avec un sentier, des moutons et une cabane de berger en bois",
  "Lato na Podhalu / wizualizacja": "L’été dans le Podhale / illustration",
  "HALA. / BLISKO TEGO, CO WAŻNE": "HALA. / PRÈS DE L’ESSENTIEL",
  "MOŻE TO TWOJA DROGA?": "ET SI C’ÉTAIT VOTRE VOIE ?",
  "Góry czekają.": "Les montagnes vous attendent.",
  "A Ty?": "Et vous ?",
  "Przygotuj wiadomość wyrażającą zainteresowanie pasterstwem. Otworzymy ją w Twoim programie pocztowym.": "Préparez un message pour exprimer votre intérêt pour le pastoralisme. Nous l’ouvrirons dans votre application de messagerie.",
  "Twoje imię": "Votre prénom",
  "Jak masz na imię?": "Comment vous appelez-vous ?",
  "Adres e-mail": "Adresse e-mail",
  "twoj@email.pl": "vous@exemple.fr",
  "Kilka słów o sobie": "Quelques mots sur vous",
  "(opcjonalnie)": "(facultatif)",
  "Co przyciąga Cię do życia w górach?": "Qu’est-ce qui vous attire dans la vie à la montagne ?",
  "Otwórz ponownie e-mail": "Rouvrir l’e-mail",
  "Przygotuj wiadomość": "Préparer le message",
  "Wiadomość została przygotowana w programie pocztowym. Wybierz odbiorcę i wyślij ją samodzielnie.": "Le message est prêt dans votre application de messagerie. Choisissez un destinataire et envoyez-le vous-même.",
  "To demonstracyjna strona informacyjna, nie oficjalna rekrutacja. Nie zapisujemy Twoich danych.": "Ceci est une page d’information conceptuelle, pas une campagne de recrutement officielle. Nous ne conservons pas vos données.",
  "Góry. Owce. Tradycja.": "Montagnes. Moutons. Tradition.",
  "Projekt koncepcyjny. Wizualizacje i filmy AI. © ": "Projet conceptuel. Images et films générés par IA. © ",
  "Powrót na górę": "Retour en haut",
  "Poznaj Tatry": "Découvrez les Tatras",
  "ZAWÓD, KTÓRY MA KORZENIE": "UN MÉTIER AUX RACINES PROFONDES",
  "Twoje miejsce jest tutaj.": "Votre place est ici.",
  "Zamień codzienny pośpiech na rytm gór. Poznaj życie pasterza pośród tatrzańskich hal.": "Remplacez l’agitation du quotidien par le rythme des montagnes. Découvrez la vie de berger dans les alpages des Tatras.",
  "Wybierz język": "Choisir la langue"
};
export const t = (polish: string): string => language === "pl" ? polish : (language === "fr" ? french : english)[polish] ?? polish;

export function composeBody(name: string, email: string, message: string): string {
  if (language === "fr") return `Bonjour,\n\nJe m’appelle ${name.trim()} et je m’intéresse au métier de berger dans les Tatras.\nMon e-mail : ${email.trim()}\n\n${message.trim()}\n\nMerci de m’envoyer des informations sur les possibilités de découvrir le travail d’un berger.`;
  if (language === "en") return `Hello,\n\nMy name is ${name.trim()} and I am interested in shepherding in the Tatras.\nMy email: ${email.trim()}\n\n${message.trim()}\n\nPlease send me information about opportunities to learn about a shepherd’s work.`;
  return `Dzień dobry,\n\nMam na imię ${name.trim()} i interesuje mnie pasterstwo w Tatrach.\nMój e-mail: ${email.trim()}\n\n${message.trim()}\n\nProszę o informacje o możliwości poznania pracy pasterza.`;
}

document.documentElement.lang = language;
const metadata = {
 pl: {title:"HALA. Zostań pasterzem w Tatrach",description:"Zamień pośpiech na rytm gór. Odkryj pasterstwo, tradycję i życie na tatrzańskich halach.",locale:"pl_PL"},
 en: {title:"HALA. Become a shepherd in the Tatras",description:"Trade the daily rush for the rhythm of the mountains. Discover shepherding, tradition and life in the Tatra pastures.",locale:"en_GB"},
 fr: {title:"HALA. Devenez berger dans les Tatras",description:"Remplacez l’agitation du quotidien par le rythme des montagnes. Découvrez le pastoralisme, les traditions et la vie dans les alpages des Tatras.",locale:"fr_FR"}
}[language];
document.title = metadata.title;
for (const selector of ['meta[name="description"]','meta[property="og:description"]','meta[name="twitter:description"]'])
 document.querySelector(selector)?.setAttribute("content",metadata.description);
for (const selector of ['meta[property="og:title"]','meta[name="twitter:title"]'])
 document.querySelector(selector)?.setAttribute("content",metadata.title);
document.querySelector('meta[property="og:locale"]')?.setAttribute("content",metadata.locale);
const canonical = new URL(languageUrl(language), window.location.origin).href;
document.querySelector('link[rel="canonical"]')?.setAttribute("href", canonical);
document.querySelector('meta[property="og:url"]')?.setAttribute("content", canonical);
