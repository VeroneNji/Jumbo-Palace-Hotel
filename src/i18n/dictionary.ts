// All interface copy, in both languages. Plain, short sentences.
// Add a key to `en` first; TypeScript will then require it in `fr`.

export const en = {
  nav: {
    home: "Home",
    rooms: "Rooms",
    services: "Facilities",
    gallery: "Photos",
    about: "About",
    reviews: "Reviews",
    faq: "Questions",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    language: "Language",
    skip: "Skip to content",
  },
  cta: {
    book: "Book a room",
    call: "Call",
    whatsapp: "WhatsApp",
    directions: "Get directions",
  },
  footer: {
    contactHeading: "Contact",
    siteHeading: "Pages",
    addressHeading: "Address",
    followHeading: "Follow",
    rights: "All rights reserved.",
    privacy: "Privacy notice",
  },
  home: {
    kicker: "Limbe, Cameroon",
    title: "Jumbo Palace Hotel",
    subtitle:
      "Stay in Limbe, Cameroon. Book by phone, on WhatsApp, or with a request from this site.",
    primaryCta: "Book a room",
    secondaryCta: "Message the front desk",
    roomsHeading: "Rooms",
    roomsIntro:
      "We keep two room types. Send a request and we will confirm availability with you.",
    facilitiesHeading: "Facilities",
    facilitiesIntro: "What you will find at the hotel.",
    photosHeading: "Photos",
    photosIntro: "Real photos of the rooms and grounds.",
    allPhotos: "See all photos",
    locationHeading: "Finding us",
    locationIntro:
      "The hotel sits on Adamu Street, in New Town, Limbe. Call us if you need directions.",
  },
  rooms: {
    title: "Rooms",
    intro: "Two room types. Send a request and we will confirm what is available and the rate with you.",
    perNight: "per night",
    included: "In the room",
    requestRoom: "Request this room",
    pendingNote:
      "Rates and room details are shown on the preview only and are being confirmed.",
  },
  services: {
    title: "Facilities",
    intro: "What is available during your stay.",
    publicNote:
      "We are confirming our list of facilities with the hotel. Call or message us and we will tell you what is available.",
    pendingNote:
      "Opening hours and facilities are shown on the preview only and are being confirmed.",
  },
  gallery: {
    title: "Photos",
    intro: "Real photos of the hotel. Tap any photo to see it larger.",
    all: "All",
    rooms: "Rooms",
    exterior: "Building",
    "snack-bar": "Snack bar",
    close: "Close photo",
    prev: "Previous photo",
    next: "Next photo",
  },
  about: {
    title: "About",
    intro: "A short introduction to the hotel.",
    body1:
      "Jumbo Palace Hotel is on Adamu Street in New Town, Limbe, in Cameroon's South West Region. It is a place to stay for visitors to Limbe and for people passing through the South West.",
    body2:
      "Our team can help with luggage and with any questions about the town.",
    bodyFacilities:
      "The hotel has rooms, a restaurant and a snack bar, with parking on the grounds.",
    contactHeading: "Talk to us",
    contactBody:
      "The quickest way to reach us is by phone or WhatsApp. We answer questions about rooms, directions and group stays.",
  },
  reviews: {
    title: "Reviews",
    intro: "What guests say about the hotel.",
    empty: "We do not publish reviews on this site.",
    emptyBody:
      "You can read what guests have written on our public Google listing, and leave a review of your own.",
    googleCta: "Read reviews on Google",
  },
  faq: {
    title: "Questions",
    intro: "Common questions about staying with us.",
    moreHeading: "Still have a question?",
    moreBody: "Call or message the front desk and we will help.",
  },
  contact: {
    title: "Contact",
    intro: "Send a message, call, or write to us on WhatsApp.",
    formHeading: "Send a message",
    formNote:
      "This opens WhatsApp with your message ready to send. We do not receive anything until you press Send in WhatsApp.",
    fallbackHeading: "Prefer to call?",
    phoneHeading: "Phone",
    whatsappHeading: "WhatsApp",
    emailHeading: "Email",
    addressHeading: "Address",
    hoursHeading: "Front desk",
  },
  booking: {
    title: "Booking request",
    intro:
      "Tell us your dates and we will confirm availability with you. This is a request, not a confirmed booking.",
    roomType: "Room type",
    any: "No preference",
    nightlyRate: "Nightly rate",
    nights: "nights",
    night: "night",
    estimatedTotal: "Estimated total",
    estimateNote: "Estimate only. We will confirm the final rate.",
    send: "Send request on WhatsApp",
    note:
      "This opens WhatsApp with your request ready to send. We do not receive anything until you press Send in WhatsApp.",
  },
  form: {
    name: "Your name",
    phone: "Phone number",
    email: "Email (optional)",
    date: "Date",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "Guests",
    message: "Message",
    optional: "optional",
    required: "This field is required.",
    invalidEmail: "Enter a valid email address.",
    invalidPhone: "Enter a valid phone number.",
    checkOutAfter: "Check-out must be after check-in.",
    pastDate: "Please choose today or a later date.",
    guestsRange: "Enter a number between 1 and 10.",
    fixErrors: "Please check the highlighted fields.",
  },
  notFound: {
    title: "Page not found",
    body: "The page you were looking for is not here. It may have moved, or the link may be wrong.",
    cta: "Back to the home page",
  },
  privacy: {
    title: "Privacy notice",
    body1:
      "This site does not run a database and does not store the details you type into the forms.",
    body2:
      "When you send a message or a booking request, the site opens WhatsApp on your device with the details filled in. Nothing is sent anywhere until you press Send inside WhatsApp. WhatsApp then handles the message under its own privacy terms.",
    body3:
      "We do not use advertising or tracking cookies. If that changes, this notice will be updated.",
    contactHeading: "Questions about your data",
    contactBody: "Contact the front desk and we will help.",
  },
  lang: { en: "English", fr: "Français" },
};

export const fr: typeof en = {
  nav: {
    home: "Accueil",
    rooms: "Chambres",
    services: "Équipements",
    gallery: "Photos",
    about: "À propos",
    reviews: "Avis",
    faq: "Questions",
    contact: "Contact",
    menu: "Menu",
    close: "Fermer",
    language: "Langue",
    skip: "Aller au contenu",
  },
  cta: {
    book: "Réserver",
    call: "Appeler",
    whatsapp: "WhatsApp",
    directions: "Itinéraire",
  },
  footer: {
    contactHeading: "Contact",
    siteHeading: "Pages",
    addressHeading: "Adresse",
    followHeading: "Suivez-nous",
    rights: "Tous droits réservés.",
    privacy: "Confidentialité",
  },
  home: {
    kicker: "Limbe, Cameroun",
    title: "Jumbo Palace Hotel",
    subtitle:
      "Séjournez à Limbe, au Cameroun. Réservez par téléphone, sur WhatsApp ou via une demande depuis ce site.",
    primaryCta: "Réserver une chambre",
    secondaryCta: "Écrire à la réception",
    roomsHeading: "Chambres",
    roomsIntro:
      "Nous proposons deux types de chambres. Envoyez une demande et nous confirmerons la disponibilité.",
    facilitiesHeading: "Équipements",
    facilitiesIntro: "Ce que vous trouverez à l'hôtel.",
    photosHeading: "Photos",
    photosIntro: "De vraies photos des chambres et des lieux.",
    allPhotos: "Voir toutes les photos",
    locationHeading: "Nous trouver",
    locationIntro:
      "L'hôtel se trouve à Adamu Street, New Town, Limbe. Appelez-nous si vous avez besoin d'indications.",
  },
  rooms: {
    title: "Chambres",
    intro:
      "Deux types de chambres. Envoyez une demande et nous confirmerons la disponibilité et le tarif.",
    perNight: "par nuit",
    included: "Dans la chambre",
    requestRoom: "Demander cette chambre",
    pendingNote:
      "Les tarifs et les détails des chambres sont affichés uniquement pour l'aperçu et sont en cours de confirmation.",
  },
  services: {
    title: "Équipements",
    intro: "Ce qui est disponible pendant votre séjour.",
    publicNote:
      "Nous confirmons la liste de nos équipements avec l'hôtel. Appelez-nous ou écrivez-nous et nous vous dirons ce qui est disponible.",
    pendingNote:
      "Les horaires et les équipements sont affichés uniquement pour l'aperçu et sont en cours de confirmation.",
  },
  gallery: {
    title: "Photos",
    intro: "De vraies photos de l'hôtel. Touchez une photo pour l'agrandir.",
    all: "Toutes",
    rooms: "Chambres",
    exterior: "Bâtiment",
    "snack-bar": "Snack-bar",
    close: "Fermer la photo",
    prev: "Photo précédente",
    next: "Photo suivante",
  },
  about: {
    title: "À propos",
    intro: "Une courte présentation de l'hôtel.",
    body1:
      "Jumbo Palace Hotel se trouve à Adamu Street, New Town, Limbe, dans la région du Sud-Ouest du Cameroun. C'est un lieu de séjour pour les visiteurs de Limbe et pour ceux qui traversent le Sud-Ouest.",
    body2:
      "Notre équipe peut vous aider avec les bagages et répondre à vos questions sur la ville.",
    bodyFacilities:
      "L'hôtel dispose de chambres, d'un restaurant et d'un snack-bar, avec un parking dans l'enceinte.",
    contactHeading: "Nous joindre",
    contactBody:
      "Le plus simple est de nous appeler ou de nous écrire sur WhatsApp. Nous répondons aux questions sur les chambres, l'itinéraire et les séjours en groupe.",
  },
  reviews: {
    title: "Avis",
    intro: "Ce que disent les clients de l'hôtel.",
    empty: "Nous ne publions pas d'avis sur ce site.",
    emptyBody:
      "Vous pouvez lire ce que les clients ont écrit sur notre fiche Google publique, et laisser votre propre avis.",
    googleCta: "Lire les avis sur Google",
  },
  faq: {
    title: "Questions",
    intro: "Questions fréquentes sur votre séjour.",
    moreHeading: "Une autre question ?",
    moreBody: "Appelez la réception ou écrivez-nous et nous vous aiderons.",
  },
  contact: {
    title: "Contact",
    intro: "Envoyez un message, appelez-nous ou écrivez-nous sur WhatsApp.",
    formHeading: "Envoyer un message",
    formNote:
      "Cela ouvre WhatsApp avec votre message prêt à envoyer. Nous ne recevons rien tant que vous n'appuyez pas sur Envoyer dans WhatsApp.",
    fallbackHeading: "Vous préférez appeler ?",
    phoneHeading: "Téléphone",
    whatsappHeading: "WhatsApp",
    emailHeading: "E-mail",
    addressHeading: "Adresse",
    hoursHeading: "Réception",
  },
  booking: {
    title: "Demande de réservation",
    intro:
      "Indiquez vos dates et nous confirmerons la disponibilité. Il s'agit d'une demande, pas d'une réservation confirmée.",
    roomType: "Type de chambre",
    any: "Peu importe",
    nightlyRate: "Tarif par nuit",
    nights: "nuits",
    night: "nuit",
    estimatedTotal: "Total estimé",
    estimateNote: "Estimation seulement. Nous confirmerons le tarif final.",
    send: "Envoyer la demande sur WhatsApp",
    note:
      "Cela ouvre WhatsApp avec votre demande prête à envoyer. Nous ne recevons rien tant que vous n'appuyez pas sur Envoyer dans WhatsApp.",
  },
  form: {
    name: "Votre nom",
    phone: "Numéro de téléphone",
    email: "E-mail (facultatif)",
    date: "Date",
    checkIn: "Arrivée",
    checkOut: "Départ",
    guests: "Personnes",
    message: "Message",
    optional: "facultatif",
    required: "Ce champ est obligatoire.",
    invalidEmail: "Saisissez une adresse e-mail valide.",
    invalidPhone: "Saisissez un numéro de téléphone valide.",
    checkOutAfter: "Le départ doit être après l'arrivée.",
    pastDate: "Choisissez aujourd'hui ou une date ultérieure.",
    guestsRange: "Saisissez un nombre entre 1 et 10.",
    fixErrors: "Veuillez vérifier les champs indiqués.",
  },
  notFound: {
    title: "Page introuvable",
    body: "La page que vous cherchez n'est pas ici. Elle a peut-être été déplacée, ou le lien est incorrect.",
    cta: "Retour à l'accueil",
  },
  privacy: {
    title: "Confidentialité",
    body1:
      "Ce site n'utilise pas de base de données et ne conserve pas les informations que vous saisissez dans les formulaires.",
    body2:
      "Lorsque vous envoyez un message ou une demande de réservation, le site ouvre WhatsApp sur votre appareil avec les informations remplies. Rien n'est envoyé avant que vous n'appuyiez sur Envoyer dans WhatsApp. WhatsApp gère ensuite le message selon ses propres conditions.",
    body3:
      "Nous n'utilisons pas de cookies publicitaires ni de suivi. Si cela change, cette notice sera mise à jour.",
    contactHeading: "Questions sur vos données",
    contactBody: "Contactez la réception et nous vous aiderons.",
  },
  lang: { en: "English", fr: "Français" },
};
