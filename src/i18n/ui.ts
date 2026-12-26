/* ==========================================================================
   Interface text (buttons, labels, navigation) in English and German.
   Page copy the team edits often lives in src/data/copy.json (editable in
   the CMS). Product names and campaign headlines stay in English.
   ========================================================================== */

export const languages = ['en', 'de'] as const;
export type Lang = (typeof languages)[number];

export const ui = {
  en: {
    'nav.collection': 'Collection',
    'nav.rings': 'Rings',
    'nav.earrings': 'Earrings',
    'nav.findUs': 'Find Us',
    'nav.about': 'About',
    'nav.menu': 'Menu',
    'nav.close': 'Close',
    'nav.skip': 'Skip to content',
    'nav.main': 'Main',

    'cta.exploreCollection': 'EXPLORE THE COLLECTION',
    'cta.findUs': 'FIND US IN BERLIN',
    'cta.discover': 'DISCOVER WEAR BERLIN',
    'cta.viewAll': 'VIEW ALL',
    'cta.findInStore': 'FIND IN STORE',
    'cta.enquire': 'ENQUIRE TO BUY',
    'cta.becomeStockist': 'BECOME A STOCKIST',
    'cta.contact': 'CONTACT US',
    'cta.send': 'SEND ENQUIRY',
    'cta.directions': 'Directions',
    'cta.website': 'Website',

    'cat.rings': 'Rings',
    'cat.earrings': 'Earrings',
    'cat.all': 'Collection',
    'cat.ring': 'Ring',
    'cat.earring': 'Earrings',
    'cat.allShort': 'All',

    'product.taxNote': 'Retail price incl. VAT',
    'product.related': 'More from WEAR BERLIN',
    'product.safety': 'Product safety',
    'product.manufacturer': 'Manufacturer',
    'product.safetyInfo': 'Safety information',
    'product.sku': 'Product ID',
    'product.tbc': 'To be confirmed.',
    'product.buying': 'How to buy',
    'product.buyingText': 'Find our jewellery at selected stores, markets and pop-ups in Berlin. Not in Berlin? Email us and we will reply with availability and direct shipping options. Nothing on this website is a binding order.',
    'product.images': 'Product images',

    'findus.title': 'Find Us',
    'findus.stores': 'Stores',
    'findus.events': 'Markets & pop-ups',
    'findus.noEvents': 'No upcoming dates yet.',
    'findus.followInstagram': 'Follow us on Instagram for new dates.',
    'findus.market': 'Design market',
    'findus.popup': 'Pop-up',
    'findus.hours': 'Opening hours',

    'partners.title': 'Retail Partnerships',


    'mail.general': 'General enquiry',
    'mail.purchase': 'Purchase enquiry',
    'mail.stockist': 'Stockist enquiry',
    'cta.email': 'EMAIL US',
    'cta.emailPurchase': 'PURCHASE ENQUIRY',

    'contact.title': 'Contact',
    'contact.intro': 'Questions about our jewellery, availability or collaborations? Email us — we reply as soon as we can.',
    'contact.location': 'Berlin, Germany',

    'cookies.title': 'Cookie Settings',
    'cookies.body': 'We use essential storage to operate our website. With your permission, we also use Google Analytics to understand how our website is used.',
    'cookies.bannerTitle': 'Cookie preferences',
    'cookies.bannerText': 'With your permission, we use Google Analytics to understand how our website is used. You can change your choice at any time.',
    'cookies.reject': 'REJECT',
    'cookies.accept': 'ACCEPT',
    'cookies.manage': 'Settings',
    'cookies.necessary': 'Essential',
    'cookies.necessaryText': 'Remembers your cookie choice. Required for the website to work. Always on.',
    'cookies.analytics': 'Analytics',
    'cookies.analyticsText': 'Google Analytics 4: which pages and products are viewed, and how visitors find us. Only loaded with your consent.',
    'cookies.save': 'SAVE SETTINGS',
    'cookies.saved': 'Your settings have been saved.',

    'footer.collection': 'Collection',
    'footer.allJewellery': 'All Jewellery',
    'footer.information': 'Information',
    'footer.contact': 'Contact',
    'footer.general': 'General enquiries',
    'footer.purchase': 'Purchase enquiries',
    'footer.partners': 'Retail Partnerships',
    'footer.rights': 'All rights reserved.',
    'footer.language': 'Language',

    'legal.impressum': 'Impressum',
    'legal.privacy': 'Privacy Policy',
    'legal.shipping': 'Shipping Enquiries',
    'legal.withdrawal': 'Right of Withdrawal',
    'legal.cookies': 'Cookie Settings',

    'notFound.title': 'Page not found.',
    'notFound.body': 'The page you are looking for does not exist.',

    'meta.home': 'Playful metallic lettering jewellery inspired by Berlin. Find WEAR BERLIN at selected stores, markets and pop-ups across the city.',
    'meta.collection': 'The Core City Collection: rings and earrings named after Berlin. Polished silver-plated brass.',
    'meta.findUs': 'Find WEAR BERLIN jewellery at selected independent stores, design markets and pop-up events in Berlin.',
    'meta.about': 'WEAR BERLIN is an independent jewellery brand inspired by the places, people and culture of Berlin.',
    'meta.partners': 'Bring WEAR BERLIN to your store. We collaborate with independent retailers and concept stores.',
    'meta.contact': 'Contact WEAR BERLIN for general and purchase enquiries, availability and direct shipping.'
  },

  de: {
    'nav.collection': 'Kollektion',
    'nav.rings': 'Ringe',
    'nav.earrings': 'Ohrringe',
    'nav.findUs': 'Finde uns',
    'nav.about': 'Über uns',
    'nav.menu': 'Menü',
    'nav.close': 'Schließen',
    'nav.skip': 'Zum Inhalt springen',
    'nav.main': 'Hauptmenü',

    'cta.exploreCollection': 'KOLLEKTION ENTDECKEN',
    'cta.findUs': 'FINDE UNS IN BERLIN',
    'cta.discover': 'WEAR BERLIN ENTDECKEN',
    'cta.viewAll': 'ALLE ANSEHEN',
    'cta.findInStore': 'IM LADEN FINDEN',
    'cta.enquire': 'KAUF ANFRAGEN',
    'cta.becomeStockist': 'HÄNDLER WERDEN',
    'cta.contact': 'KONTAKT',
    'cta.send': 'ANFRAGE SENDEN',
    'cta.directions': 'Route',
    'cta.website': 'Website',

    'cat.rings': 'Ringe',
    'cat.earrings': 'Ohrringe',
    'cat.all': 'Kollektion',
    'cat.ring': 'Ring',
    'cat.earring': 'Ohrringe',
    'cat.allShort': 'Alle',

    'product.taxNote': 'Verkaufspreis inkl. MwSt.',
    'product.related': 'Mehr von WEAR BERLIN',
    'product.safety': 'Produktsicherheit',
    'product.manufacturer': 'Hersteller',
    'product.safetyInfo': 'Sicherheitshinweise',
    'product.sku': 'Artikelnummer',
    'product.tbc': 'Wird noch bestätigt.',
    'product.buying': 'So kaufst du',
    'product.buyingText': 'Unseren Schmuck findest du in ausgewählten Läden, auf Märkten und bei Pop-ups in Berlin. Nicht in Berlin? Schreib uns eine E-Mail, wir antworten mit Verfügbarkeit und Versandmöglichkeiten. Diese Website nimmt keine verbindlichen Bestellungen entgegen.',
    'product.images': 'Produktbilder',

    'findus.title': 'Finde uns',
    'findus.stores': 'Läden',
    'findus.events': 'Märkte & Pop-ups',
    'findus.noEvents': 'Noch keine neuen Termine.',
    'findus.followInstagram': 'Folge uns auf Instagram für neue Termine.',
    'findus.market': 'Designmarkt',
    'findus.popup': 'Pop-up',
    'findus.hours': 'Öffnungszeiten',

    'partners.title': 'Händler',


    'mail.general': 'Allgemeine Anfrage',
    'mail.purchase': 'Kaufanfrage',
    'mail.stockist': 'Händleranfrage',
    'cta.email': 'SCHREIB UNS',
    'cta.emailPurchase': 'KAUFANFRAGE',

    'contact.title': 'Kontakt',
    'contact.intro': 'Fragen zu unserem Schmuck, zur Verfügbarkeit oder zu Kooperationen? Schreib uns eine E-Mail – wir antworten so schnell wie möglich.',
    'contact.location': 'Berlin, Deutschland',

    'cookies.title': 'Cookie-Einstellungen',
    'cookies.body': 'Wir verwenden notwendige Speicherfunktionen, um unsere Website zu betreiben. Mit deiner Erlaubnis verwenden wir außerdem Google Analytics, um zu verstehen, wie unsere Website genutzt wird.',
    'cookies.bannerTitle': 'Cookie-Einstellungen',
    'cookies.bannerText': 'Mit deiner Erlaubnis verwenden wir Google Analytics, um zu verstehen, wie unsere Website genutzt wird. Du kannst deine Wahl jederzeit ändern.',
    'cookies.reject': 'ABLEHNEN',
    'cookies.accept': 'AKZEPTIEREN',
    'cookies.manage': 'Einstellungen',
    'cookies.necessary': 'Notwendig',
    'cookies.necessaryText': 'Speichert deine Cookie-Auswahl. Für den Betrieb der Website erforderlich. Immer aktiv.',
    'cookies.analytics': 'Analyse',
    'cookies.analyticsText': 'Google Analytics 4: welche Seiten und Produkte angesehen werden und wie Besucher uns finden. Wird nur mit deiner Einwilligung geladen.',
    'cookies.save': 'EINSTELLUNGEN SPEICHERN',
    'cookies.saved': 'Deine Einstellungen wurden gespeichert.',

    'footer.collection': 'Kollektion',
    'footer.allJewellery': 'Alle Schmuckstücke',
    'footer.information': 'Informationen',
    'footer.contact': 'Kontakt',
    'footer.general': 'Allgemeine Anfragen',
    'footer.purchase': 'Kaufanfragen',
    'footer.partners': 'Händler',
    'footer.rights': 'Alle Rechte vorbehalten.',
    'footer.language': 'Sprache',

    'legal.impressum': 'Impressum',
    'legal.privacy': 'Datenschutzerklärung',
    'legal.shipping': 'Versandanfragen',
    'legal.withdrawal': 'Widerrufsrecht',
    'legal.cookies': 'Cookie-Einstellungen',

    'notFound.title': 'Seite nicht gefunden.',
    'notFound.body': 'Die gesuchte Seite existiert nicht.',

    'meta.home': 'Verspielter Buchstabenschmuck aus Metall, inspiriert von Berlin. WEAR BERLIN in ausgewählten Läden, auf Märkten und bei Pop-ups in der ganzen Stadt.',
    'meta.collection': 'Die Core City Collection: Ringe und Ohrringe, benannt nach Berlin. Poliertes, versilbertes Messing.',
    'meta.findUs': 'WEAR BERLIN Schmuck in ausgewählten unabhängigen Läden, auf Designmärkten und bei Pop-up-Events in Berlin.',
    'meta.about': 'WEAR BERLIN ist eine unabhängige Schmuckmarke, inspiriert von den Orten, Menschen und der Kultur Berlins.',
    'meta.partners': 'Bring WEAR BERLIN in deinen Laden. Wir arbeiten mit unabhängigen Händlern und Concept Stores zusammen.',
    'meta.contact': 'Kontakt zu WEAR BERLIN für allgemeine Anfragen, Kaufanfragen, Verfügbarkeit und Direktversand.'
  }
} as const;

export type UIKey = keyof (typeof ui)['en'];
