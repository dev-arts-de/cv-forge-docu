import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Bewerber-Schmiede',
  description: 'Hilfe & Dokumentation – So holst du das Beste aus deiner Bewerbung heraus.',
  lang: 'de-DE',
  ignoreDeadLinks: true,

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }],
    ['meta', { name: 'theme-color', content: '#7C6BFF' }],
  ],

  themeConfig: {
    siteTitle: 'Bewerber-Schmiede',
    logo: '/logo1000x1000.png',

    nav: [
      { text: 'Loslegen', link: '/loslegen/erste-schritte' },
      { text: 'Talentblick', link: '/talentblick/was-ist-talentblick' },
      { text: 'Anschreibomat', link: '/anschreibomat/was-ist-anschreibomat' },
      { text: 'FAQ', link: '/tipps/faq' },
    ],

    sidebar: [
      {
        text: 'Loslegen',
        collapsed: false,
        items: [
          { text: 'Was ist Bewerber-Schmiede?', link: '/loslegen/was-ist-bewerber-schmiede' },
          { text: 'Registrieren & Anmelden', link: '/loslegen/registrieren' },
          { text: 'Erste Schritte', link: '/loslegen/erste-schritte' },
          { text: 'Credits verstehen', link: '/loslegen/credits' },
        ]
      },
      {
        text: 'Talentblick',
        collapsed: false,
        items: [
          { text: 'Was ist Talentblick?', link: '/talentblick/was-ist-talentblick' },
          { text: 'Lebenslauf hochladen', link: '/talentblick/lebenslauf-hochladen' },
          { text: 'Deine Ergebnisse verstehen', link: '/talentblick/ergebnisse-verstehen' },
          { text: 'Die 8 Kategorien erklärt', link: '/talentblick/kategorien' },
          { text: 'Mit Stellenanzeige analysieren', link: '/talentblick/job-matching' },
        ]
      },
      {
        text: 'Anschreibomat',
        collapsed: false,
        items: [
          { text: 'Was ist der Anschreibomat?', link: '/anschreibomat/was-ist-anschreibomat' },
          { text: 'Anschreiben erstellen', link: '/anschreibomat/anschreiben-erstellen' },
          { text: 'Anschreiben analysieren', link: '/anschreibomat/anschreiben-analysieren' },
        ]
      },
      {
        text: 'Mein Konto',
        collapsed: false,
        items: [
          { text: 'Profil & Einstellungen', link: '/konto/einstellungen' },
          { text: 'Lebensläufe speichern', link: '/konto/lebenslaeufe-speichern' },
        ]
      },
      {
        text: 'Tipps & Hilfe',
        collapsed: false,
        items: [
          { text: 'Bessere Ergebnisse erzielen', link: '/tipps/bessere-ergebnisse' },
          { text: 'Foxfolio (Coming Soon)', link: '/tipps/foxfolio' },
          { text: 'Häufige Fragen (FAQ)', link: '/tipps/faq' },
        ]
      },
    ],

    footer: {
      message: 'Entwickelt von <a href="https://www.shopitech.de" target="_blank" rel="noopener">Shopitech</a> – Webentwicklung aus Leidenschaft.',
      copyright: '© 2024–present Bewerber-Schmiede'
    },

    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: 'Suchen', buttonAriaLabel: 'Suchen' },
              modal: {
                noResultsText: 'Keine Ergebnisse für',
                resetButtonTitle: 'Suche zurücksetzen',
                footer: { selectText: 'auswählen', navigateText: 'navigieren' }
              }
            }
          }
        }
      }
    },

    outline: {
      label: 'Auf dieser Seite',
      level: [2, 3]
    },

    docFooter: {
      prev: 'Vorherige Seite',
      next: 'Nächste Seite'
    },
  }
})
