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
  about: { de: 'ueber', en: 'about' },
  imprint: { de: 'impressum', en: 'imprint' },
  privacy: { de: 'datenschutz', en: 'privacy' },
} as const;

export type Section = keyof typeof sections;

export const ui = {
  de: {
    'site.title': 'AI for Parents',
    'site.tagline': 'Familie, Kinder und Künstliche Intelligenz: verstehen, gestalten, gemeinsam bauen.',
    'nav.home': 'Start',
    'nav.blog': 'Gedanken',
    'nav.projects': 'Bauanleitungen',
    'nav.games': 'Games4Kids',
    'nav.schools': 'Für Schulen',
    'nav.about': 'Über',
    'nav.skip': 'Zum Inhalt springen',
    'lang.switch': 'Sprache',

    'home.hero.kicker': 'Parenting im Zeitalter von KI',
    'home.hero.title': 'Wie wir unsere Kinder auf eine Welt mit KI vorbereiten',
    'home.hero.text':
      'Gedanken zu Erziehung und Technologie, Bastelprojekte für die ganze Familie und kleine Lernspiele, die zeigen, wie Maschinen „denken“.',
    'home.hero.cta': 'Erste Bauanleitung ansehen',
    'home.pillars.title': 'Was dich hier erwartet',
    'home.pillar.blog.text': 'Essays und Einordnungen: Was bedeutet KI für Familie, Schule und Kindheit?',
    'home.pillar.projects.text': 'Schritt-für-Schritt-Projekte, die du mit deinen Kindern am Küchentisch bauen kannst.',
    'home.pillar.games.text': 'Spielerisch lernen: kleine Browser-Spiele rund um Logik, Muster und KI.',
    'home.schools.kicker': 'Für Schulen',
    'home.schools.title': 'KI spielend lehren: das Zertifikat für Lehrkräfte',
    'home.schools.text': 'Eine Online-Fortbildung für ganze Kollegien. Vier Module, angepasst an Klasse 1 bis zur Oberstufe, mit Praxisaufgaben und Zertifikat.',
    'home.schools.cta': 'Mehr erfahren',
    'home.latest.blog': 'Neueste Gedanken',
    'home.latest.projects': 'Neueste Bauanleitungen',
    'home.all': 'Alle ansehen',

    'blog.title': 'Gedanken',
    'blog.intro': 'Thought Leadership rund um Parenting in Zeiten von KI.',
    'projects.title': 'Bauanleitungen',
    'projects.intro': 'KI-Projekte, die Eltern und Kinder gemeinsam bauen können. Mit Altersangabe, Dauer und Materialliste.',
    'games.title': 'Games4Kids',
    'games.intro': 'Lernspiele, die direkt im Browser laufen. Ohne Anmeldung, ohne Tracking.',
    'games.play': 'Spielen',
    'games.fullscreen': 'Vollbild',
    'games.newTab': 'In neuem Tab öffnen',
    'games.languageNote': 'Dieses Spiel gibt es bisher nur auf Deutsch.',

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

    'footer.imprint': 'Impressum',
    'footer.privacy': 'Datenschutz',
    'footer.made': 'Mit Neugier gebaut.',
    '404.title': 'Seite nicht gefunden',
    '404.text': 'Diese Seite gibt es (noch) nicht.',
  },
  en: {
    'site.title': 'AI for Parents',
    'site.tagline': 'Family, kids and artificial intelligence: understand it, shape it, build it together.',
    'nav.home': 'Home',
    'nav.blog': 'Thoughts',
    'nav.projects': 'Projects',
    'nav.games': 'Games4Kids',
    'nav.schools': 'For schools',
    'nav.about': 'About',
    'nav.skip': 'Skip to content',
    'lang.switch': 'Language',

    'home.hero.kicker': 'Parenting in the age of AI',
    'home.hero.title': 'How we prepare our kids for a world with AI',
    'home.hero.text':
      'Thoughts on parenting and technology, hands-on projects for the whole family and small learning games that show how machines “think”.',
    'home.hero.cta': 'See the first project',
    'home.pillars.title': 'What you will find here',
    'home.pillar.blog.text': 'Essays and perspectives: what does AI mean for family, school and childhood?',
    'home.pillar.projects.text': 'Step-by-step projects you can build with your kids at the kitchen table.',
    'home.pillar.games.text': 'Learning through play: small browser games about logic, patterns and AI.',
    'home.schools.kicker': 'For schools',
    'home.schools.title': 'Teaching AI through play: the certificate for teachers',
    'home.schools.text': 'An online training for whole staff teams. Four modules, adapted from grade 1 to upper secondary, with practical tasks and a certificate.',
    'home.schools.cta': 'Learn more',
    'home.latest.blog': 'Latest thoughts',
    'home.latest.projects': 'Latest projects',
    'home.all': 'See all',

    'blog.title': 'Thoughts',
    'blog.intro': 'Thought leadership on parenting in the age of AI.',
    'projects.title': 'Projects',
    'projects.intro': 'AI projects parents and kids can build together, with age range, duration and a materials list.',
    'games.title': 'Games4Kids',
    'games.intro': 'Learning games that run right in your browser. No sign-up, no tracking.',
    'games.play': 'Play',
    'games.fullscreen': 'Fullscreen',
    'games.newTab': 'Open in new tab',
    'games.languageNote': 'This game is currently available in German only.',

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

    'footer.imprint': 'Imprint',
    'footer.privacy': 'Privacy',
    'footer.made': 'Built with curiosity.',
    '404.title': 'Page not found',
    '404.text': 'This page does not exist (yet).',
  },
} as const;

export type UIKey = keyof (typeof ui)['de'];
