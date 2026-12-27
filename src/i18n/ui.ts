export const languages = {
  de: 'Deutsch',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'de';

/**
 * URL-Segmente pro Bereich und Sprache.
 * Deutsch ist Default und hat kein Präfix, Englisch liegt unter /en/.
 */
export const sections = {
  home: { de: '', en: '' },
  blog: { de: 'blog', en: 'blog' },
  projects: { de: 'bauanleitungen', en: 'projects' },
  games: { de: 'games4kids', en: 'games4kids' },
  schools: { de: 'fuer-schulen', en: 'for-schools' },
  kitas: { de: 'fuer-kitas', en: 'for-preschools' },
  about: { de: 'ueber', en: 'about' },
  imprint: { de: 'impressum', en: 'imprint' },
  privacy: { de: 'datenschutz', en: 'privacy' },
  support: { de: 'unterstuetzen', en: 'support' },
  contact: { de: 'kontakt', en: 'contact' },
} as const;

export type Section = keyof typeof sections;

export const ui = {
  de: {
    'site.title': 'AI for Parents',
    'site.tagline': 'Wie bereiten wir als Eltern unsere Kinder aufs Zeitalter mit KI vor? Gedanken, Bauanleitungen und Lernspiele für Familien.',
    'site.seoTitle': 'KI für Kinder: Tipps, Projekte & Lernspiele',
    'nav.home': 'Start',
    'nav.blog': 'Gedanken',
    'nav.projects': 'Bauanleitungen',
    'nav.games': 'Games4Kids',
    'nav.schools': 'Für Schulen',
    'nav.kitas': 'Für Kitas',
    'nav.about': 'Über mich',
    'nav.skip': 'Zum Inhalt springen',
    'lang.switch': 'Sprache',

    'home.hero.kicker': 'Parenting im Zeitalter von KI',

    'blog.title': 'Gedanken',
    'blog.intro': 'Was heißt es eigentlich, Kinder auf ein Leben mit KI vorzubereiten? Hier ordne ich ein, was sich verändert, was Kinder wirklich brauchen und was wir als Eltern tun können.',
    'projects.title': 'Bauanleitungen',
    'projects.intro': 'Kinder lernen den Umgang mit KI am besten, indem sie selbst etwas damit bauen. Diese Projekte macht ihr gemeinsam am Küchentisch, mit Altersangabe, Dauer und Materialliste.',
    'games.title': 'Games4Kids',
    'games.intro': 'Spielerisch verstehen, wie Maschinen lernen und denken. Die Lernspiele laufen direkt im Browser, ohne Anmeldung und ohne Tracking.',
    'games.play': 'Spielen',
    'games.fullscreen': 'Vollbild',
    'games.newTab': 'In neuem Tab öffnen',
    'games.languageNote': 'Dieses Spiel gibt es bisher nur auf Deutsch.',
    'games.guide': 'So baut ihr dieses Spiel selbst: zur Bauanleitung',

    'meta.age': 'Alter',
    'meta.duration': 'Dauer',
    'meta.difficulty': 'Schwierigkeit',
    'meta.materials': 'Material',
    'meta.published': 'Veröffentlicht',
    'difficulty.easy': 'leicht',
    'difficulty.medium': 'mittel',
    'difficulty.hard': 'anspruchsvoll',
    'post.back': 'Zurück zur Übersicht',
    'empty': 'Hier entsteht gerade etwas. Schau bald wieder vorbei!',

    'footer.linkedin': 'LinkedIn',
    'footer.imprint': 'Impressum',
    'footer.privacy': 'Datenschutz',
    'footer.support': 'Unterstützen',
    'footer.contact': 'Kontakt',
    'footer.made': 'Mit Neugier gebaut.',
    'footer.noCookies': 'Keine Cookies, kein Tracking',
    '404.title': 'Seite nicht gefunden',
    '404.text': 'Diese Seite gibt es (noch) nicht.',
  },
  en: {
    'site.title': 'AI for Parents',
    'site.tagline': 'How do we, as parents, prepare our kids for the age of AI? Thoughts, hands-on projects and learning games for families.',
    'site.seoTitle': 'AI for kids: tips, projects & learning games',
    'nav.home': 'Home',
    'nav.blog': 'Thoughts',
    'nav.projects': 'Projects',
    'nav.games': 'Games4Kids',
    'nav.schools': 'For schools',
    'nav.kitas': 'For preschools',
    'nav.about': 'About me',
    'nav.skip': 'Skip to content',
    'lang.switch': 'Language',

    'home.hero.kicker': 'Parenting in the age of AI',

    'blog.title': 'Thoughts',
    'blog.intro': 'What does it actually mean to prepare kids for a life with AI? Here I look at what is changing, what kids really need and what we as parents can do.',
    'projects.title': 'Projects',
    'projects.intro': 'Kids learn to work with AI best by building something with it themselves. Do these projects together at the kitchen table, with age range, duration and a materials list.',
    'games.title': 'Games4Kids',
    'games.intro': 'Learn through play how machines learn and think. The games run right in your browser, no sign-up and no tracking.',
    'games.play': 'Play',
    'games.fullscreen': 'Fullscreen',
    'games.newTab': 'Open in new tab',
    'games.languageNote': 'This game is currently available in German only.',
    'games.guide': 'Build this game yourself: read the guide',

    'meta.age': 'Age',
    'meta.duration': 'Duration',
    'meta.difficulty': 'Difficulty',
    'meta.materials': 'Materials',
    'meta.published': 'Published',
    'difficulty.easy': 'easy',
    'difficulty.medium': 'medium',
    'difficulty.hard': 'challenging',
    'post.back': 'Back to overview',
    'empty': 'Something is being built here. Check back soon!',

    'footer.linkedin': 'LinkedIn',
    'footer.imprint': 'Imprint',
    'footer.privacy': 'Privacy',
    'footer.support': 'Support',
    'footer.contact': 'Contact',
    'footer.made': 'Built with curiosity.',
    'footer.noCookies': 'No cookies, no tracking',
    '404.title': 'Page not found',
    '404.text': 'This page does not exist (yet).',
  },
} as const;

export type UIKey = keyof (typeof ui)['de'];
