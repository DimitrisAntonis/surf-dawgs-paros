// Edit this file to update the Surf Dawgs website content.
// English and Greek copy live side by side so the language switcher is easy to maintain.
// Replace placeholder image URLs with the real business images when ready.

const commonsImage = (fileName, width = 1600) =>
  `https://commons.wikimedia.org/wiki/Special:Redirect/file/${encodeURIComponent(fileName)}?width=${width}`;

const parasporosImage = (name) =>
  `https://www.paros-villas.com/wp-content/uploads/2025/03/${name}`;

export const sharedContent = {
  businessName: 'Surf Dawgs Paros',

  links: {
    // Instagram link for the main CTA.
    instagram: 'https://instagram.com/surf.dawgs.paros',
    // Replace with the real WhatsApp click-to-chat link when available.
    whatsapp: 'https://wa.me/300000000000',
    // Google Maps search link for Surf Dawgs at Parasporos Beach.
    maps: 'https://www.google.com/maps/place/Surf+Dawgs+Paros/@37.0707165,25.1238613,17z/data=!3m1!4b1!4m6!3m5!1s0x14987100301ba89b:0x6b3e518cfe16366b!8m2!3d37.0707122!4d25.1264362!16s%2Fg%2F11w244msmr?entry=ttu',
  },

  contact: {
    // Replace this WhatsApp number with the real one. Use international format.
    whatsapp: '+30 000 000 0000',
    // Replace this phone number with the real one.
    phone: '+30 000 000 0000',
    // Replace this email with the real one.
    email: 'hello@surfdawgsparos.com',
  },

  images: {
    // Replace this with the real logo file. Put it in /public and update the path if needed.
    logo: '/images/surf-dawgs-logo-polished.png',
    // Main hero background image.
    hero: '/images/surf-dawgs-wave-barrel-optimized.jpg',
    // About section image. Temporary Parasporos Beach reference.
    about: '/images/surf-dawgs-beach-club-optimized.jpg',
    // Meeting point image. Replace with a real Surf Dawgs / Parasporos image when available.
    mapPlaceholder: '/images/surf-dawgs-beach-club-optimized.jpg',
    // Small visual strip near the location section.
    locationExtra: '/images/surf-dawgs-sunset-paddle-optimized.jpg',
    // Temporary instructor/owner image. Replace with a real photo of Alex "Teo".
    owner: '/images/surf-dawgs-action-turn-optimized.jpg',
  },

  // Gallery placeholder images. Replace each src with real Surf Dawgs / Parasporos images later.
  gallery: [
    {
      src: '/images/surf-dawgs-wave-barrel-optimized.jpg',
      alt: {
        en: 'Surfer tucked into a clear blue wave',
        el: 'Σέρφερ μέσα σε καθαρό γαλάζιο κύμα',
      },
    },
    {
      src: '/images/surf-dawgs-logo.jpeg',
      alt: {
        en: 'Surf Dawgs Paros logo',
        el: 'Λογότυπο Surf Dawgs Paros',
      },
    },
    {
      src: '/images/surf-dawgs-action-turn-optimized.jpg',
      alt: {
        en: 'Surf action at Parasporos',
        el: 'Surf action στον Παρασπόρο',
      },
    },
    {
      src: '/images/surf-dawgs-sunset-paddle-optimized.jpg',
      alt: {
        en: 'Paddling out at sunset',
        el: 'Paddle στο ηλιοβασίλεμα',
      },
    },
    {
      src: '/images/surf-dawgs-beach-club-optimized.jpg',
      alt: {
        en: 'Surf Dawgs beach club setup',
        el: 'Το beach setup του Surf Dawgs',
      },
    },
    {
      src: commonsImage('Paros Agia Irini 01.jpg', 1200),
      alt: {
        en: 'Clear blue water in Paros',
        el: 'Καθαρά γαλάζια νερά στην Πάρο',
      },
    },
    {
      src: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=85',
      alt: {
        en: 'Clear blue beach water',
        el: 'Καθαρά γαλάζια νερά παραλίας',
      },
    },
    {
      src: 'https://images.unsplash.com/photo-1484291470158-b8f8d608850d?auto=format&fit=crop&w=900&q=85',
      alt: {
        en: 'Surfer walking by the ocean',
        el: 'Σέρφερ περπατάει δίπλα στη θάλασσα',
      },
    },
  ],
};

export const translations = {
  en: {
    nav: [
      { label: 'About', href: '#about' },
      { label: 'Lessons', href: '#lessons' },
      { label: 'Prices', href: '#prices' },
      { label: 'Gallery', href: '#gallery' },
      { label: 'Reviews', href: '#reviews' },
      { label: 'Contact', href: '#contact' },
    ],
    buttons: {
      instagram: 'Instagram',
      seeLessons: 'See lessons',
      maps: 'Open in Google Maps',
      sticky: 'Message us',
      whatsapp: 'WhatsApp',
    },
    hero: {
      eyebrow: 'Parasporos Beach surf school, rentals and beach days',
      title: 'Surf Dawgs Paros',
      subtitle: 'Surf, SUP & sunset sessions at Parasporos Beach, Paros',
      note: 'Friendly surf lessons with owner and main instructor Alex “Teo”, plus a relaxed beach atmosphere on the west coast of Paros.',
    },
    heroStats: [
      { value: '5.0', label: 'Rated' },
      { value: '2022', label: 'Est.' },
      { value: 'Parasporos', label: 'Beach' },
    ],
    about: {
      eyebrow: 'About',
      title: 'A relaxed surf school with real Parasporos energy',
      text:
        'Surf Dawgs is a beginner-friendly surf school and surf club at Parasporos Beach in Paros, Greece. Owner and main instructor Alex, who everyone calls “Teo” from his surname, keeps the lessons friendly, clear and relaxed, whether you come for private lessons, group sessions, board rentals, SUP or canoe days.',
      cardTitle: 'Beginner-friendly waves, local knowledge, easy island energy.',
      points: [
        'Guidance from Alex “Teo”, the owner and main instructor, for first timers and returning surfers.',
        'Private and group lessons depending on your level and the day conditions.',
        'A relaxed Parasporos beach setup with boards, smiles and local surf knowledge.',
        'Easygoing Paros atmosphere, perfect for friends, families and solo travelers.',
      ],
    },
    meet: {
      eyebrow: 'Meet the instructor',
      title: 'Alex “Teo” keeps it friendly, clear and fun',
      text:
        'Alex is the owner and main instructor behind Surf Dawgs. Most people call him Teo because of his surname. He brings the calm local knowledge, the right board advice and the kind of lesson energy that helps beginners feel confident fast.',
      imageNote: 'Replace this placeholder with a real photo of Alex “Teo” later.',
      highlights: ['Owner & main instructor', 'Beginner-focused coaching', 'Local Parasporos knowledge'],
    },
    lessons: {
      eyebrow: 'Choose Your Day',
      title: 'Wavy days or flat days',
      text: 'Paros sea conditions change. Surf Dawgs helps you pick the right activity for today.',
      cta: 'Message us to check today’s conditions',
      days: [
        {
          title: 'Wavy Days',
          label: 'When the waves are on',
          text:
            'Join a beginner-friendly lesson, rent a board, grab a bodyboard, or capture the session with photos and videos.',
          items: ['Surf lessons', 'Surfboard rentals', 'Bodyboards', 'Photo & video package'],
        },
        {
          title: 'Flat Days',
          label: 'No waves? No problem',
          text:
            'Explore the calm blue water with canoe rentals, SUP sessions, or guided SUP tours with snorkelling.',
          items: ['Single canoe rentals', 'Double canoe rentals', 'SUP rentals', 'SUP tours with snorkelling'],
        },
      ],
      sunsetNote:
        'Stay after your session for beautiful Paros sunset views, sea time and an easy Surf Dawgs beach vibe.',
    },
    prices: {
      eyebrow: 'Prices',
      title: 'Sessions & Prices',
      text: 'Prices will be added soon. Message us to check availability and today’s conditions.',
      groups: [
        {
          title: 'Wavy Days',
          items: [
            { name: 'Surf lesson', price: '€ --' },
            { name: 'Surfboard rental', price: '€ --' },
            { name: 'Bodyboard', price: '€ --' },
            { name: 'Photo & video package', price: '€ --' },
          ],
        },
        {
          title: 'Flat Days',
          items: [
            { name: 'Single canoe', price: '€ --' },
            { name: 'Double canoe', price: '€ --' },
            { name: 'SUP rental', price: '€ --' },
            { name: 'SUP tour with snorkelling', price: '€ --' },
          ],
        },
      ],
      note: 'Final prices may depend on group size, duration and sea conditions.',
    },
    quick: {
      instagram: 'Instagram',
      whatsapp: 'WhatsApp',
      location: 'Location',
    },
    why: {
      eyebrow: 'Why Surf Dawgs',
      title: 'Why Surf Dawgs?',
      text: 'Friendly lessons, local knowledge and a relaxed beach setup in Parasporos.',
      items: [
        'Beginner friendly',
        'Local Paros surf knowledge',
        'Chill surf club vibe',
      ],
    },
    sponsor: {
      eyebrow: 'Powered by',
      title: 'Rip Curl Greece support',
      text: 'A small badge for the Surf Dawgs connection with Rip Curl Greece. Swap this into a real partner logo or brand-approved asset later.',
    },
    gallery: {
      eyebrow: 'Gallery',
      title: 'Parasporos beach moodboard',
      text: 'Surf, sunsets, boards and beach days at Surf Dawgs.',
    },
    reviews: {
      eyebrow: 'Reviews',
      title: 'Real words from the beach',
      rating: '5.0',
      count: '15 Google reviews',
      text: 'A few recent Google review highlights from visitors who found Surf Dawgs at Parasporos.',
      quotes: [
        {
          author: 'James C',
          meta: 'Local Guide',
          text: 'Fun little wedges to surf. Alex and crew = legends. Will be back!',
        },
        {
          author: 'Jayden Kuris',
          meta: 'Google review',
          text: 'Unreal experience — highlight of my stay in Paros. No stress, just genuine good vibes and local knowledge.',
        },
        {
          author: 'Dimitris Antonis',
          meta: 'Google review',
          text: 'The location is perfect, offering stunning views and ideal waves for all levels. Teo is an incredible instructor.',
        },
      ],
    },
    location: {
      eyebrow: 'Location',
      title: 'Find us at Parasporos Beach',
      address: 'Parasporos Beach, Paros, Greece',
      text:
        'Surf Dawgs operates on Parasporos Beach, on the west coast of Paros near Parikia. Message us before you come so we can confirm conditions and availability.',
      label: 'Our beach',
      note: 'We operate on Parasporos Beach. Message us first to check today’s conditions.',
      featureTitle: 'West coast beach days',
      featureText: 'Parasporos is known for golden sand, clear blue water, wind, sunsets and an easy beach-bar atmosphere.',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Good to know before you paddle out',
      items: [
        {
          question: 'Do I need surf experience?',
          answer: 'No. The lessons are beginner-friendly and Alex “Teo” will match the session to your level and the day conditions.',
        },
        {
          question: 'Where do we meet?',
          answer: 'Surf Dawgs is based at Parasporos Beach. Send a message before your lesson and the exact meeting point will be confirmed by message.',
        },
        {
          question: 'What should I bring?',
          answer: 'Swimwear, towel, sunscreen, water and good beach energy. The team will tell you what equipment is included when you message.',
        },
        {
          question: 'Can kids or groups join?',
          answer: 'Yes, depending on conditions and availability. Send a message with the ages, group size and preferred day.',
        },
        {
          question: 'What if the conditions are not right?',
          answer: 'Surf depends on the sea and wind. Alex “Teo” will confirm the safest and best option for the day by message.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Ready to surf in Paros?',
      text:
        'Message Alex “Teo” for availability, conditions and the exact Parasporos meeting point.',
    },
    footerLine: 'Salt, sunsets, soft boards and Parasporos vibes.',
  },

  el: {
    nav: [
      { label: 'Γιατί εμάς', href: '#about' },
      { label: 'Δραστηρ.', href: '#lessons' },
      { label: 'Τιμές', href: '#prices' },
      { label: 'Photos', href: '#gallery' },
      { label: 'Κριτικές', href: '#reviews' },
      { label: 'Επικοινωνία', href: '#contact' },
    ],
    buttons: {
      instagram: 'Instagram',
      seeLessons: 'Δείτε επιλογές',
      maps: 'Άνοιγμα χάρτη',
      sticky: 'Στείλτε μήνυμα',
      whatsapp: 'WhatsApp',
    },
    hero: {
      eyebrow: 'Surf school & θαλάσσιες δραστηριότητες στον Παρασπόρο',
      title: 'Surf Dawgs Paros',
      subtitle: 'Surf, SUP και ηλιοβασιλέματα στον Παρασπόρο της Πάρου',
      note: 'Μαθήματα και ενοικιάσεις με τον Alex “Teo”, σε ένα χαλαρό σημείο για surf στη δυτική πλευρά της Πάρου.',
    },
    heroStats: [
      { value: '5.0', label: 'Βαθμός' },
      { value: '2022', label: 'Est.' },
      { value: 'Παρασπόρος', label: 'Παραλία' },
    ],
    about: {
      eyebrow: 'Σχετικά',
      title: 'Surf school με αυθεντική ενέργεια Παρασπόρου',
      text:
        'Το Surf Dawgs είναι ένα φιλικό surf school και beach club στον Παρασπόρο. Ο Alex, που όλοι φωνάζουν “Teo” από το επώνυμό του, κρατά τα μαθήματα απλά, χαλαρά και προσαρμοσμένα στις συνθήκες της ημέρας.',
      cardTitle: 'Κύματα για αρχάριους, τοπική γνώση και χαλαρή νησιώτικη διάθεση.',
      points: [
        'Καθοδήγηση από τον Alex “Teo” για αρχάριους και όσους θέλουν να ξαναμπούν στο νερό.',
        'Μαθήματα και ενοικιάσεις ανάλογα με το επίπεδό σας και τις συνθήκες.',
        'Χαλαρό παραλιακό στέκι στον Παρασπόρο με σανίδες, χαμόγελα και surf γνώση.',
        'Ιδανικό σημείο για παρέες, οικογένειες και ταξιδιώτες που θέλουν θάλασσα.',
      ],
    },
    meet: {
      eyebrow: 'Ο instructor',
      title: 'Ο Alex “Teo” κρατά το μάθημα απλό και ευχάριστο',
      text:
        'Ο Alex είναι ο ιδιοκτήτης και βασικός instructor του Surf Dawgs. Οι περισσότεροι τον φωνάζουν Teo από το επώνυμό του. Με ήρεμη καθοδήγηση και τοπική γνώση, βοηθά τους αρχάριους να νιώσουν άνετα από την πρώτη στιγμή.',
      imageNote: 'Εδώ μπορεί να μπει αργότερα πραγματική φωτογραφία του Alex “Teo”.',
      highlights: ['Ιδιοκτήτης & βασικός instructor', 'Ιδανικό για αρχάριους', 'Τοπική γνώση Παρασπόρου'],
    },
    lessons: {
      eyebrow: 'Διάλεξε τη μέρα σου',
      title: 'Με κύμα ή χωρίς κύμα',
      text: 'Η θάλασσα αλλάζει κάθε μέρα. Εμείς σας βοηθάμε να διαλέξετε την καλύτερη δραστηριότητα ανάλογα με τις συνθήκες.',
      cta: 'Στείλτε μας μήνυμα για τις σημερινές συνθήκες',
      days: [
        {
          title: 'Μέρες με κύμα',
          label: 'Όταν έχει κύμα',
          text:
            'Ελάτε για μάθημα surf, νοικιάστε σανίδα, πάρτε bodyboard ή κρατήστε το session με φωτογραφίες και βίντεο.',
          items: ['Μαθήματα surf', 'Ενοικιάσεις σανίδων', 'Bodyboards', 'Φωτογραφίες & βίντεο'],
        },
        {
          title: 'Ήρεμες μέρες',
          label: 'Χωρίς κύμα; Κανένα πρόβλημα',
          text:
            'Απολαύστε τα γαλάζια νερά με canoe, SUP ή οργανωμένες SUP βόλτες με snorkelling.',
          items: ['Μονό canoe', 'Διπλό canoe', 'Ενοικίαση SUP', 'SUP βόλτες με μάσκα'],
        },
      ],
      sunsetNote:
        'Μετά το session, μείνετε στην παραλία για χαλάρωση, θάλασσα και ένα από τα όμορφα ηλιοβασιλέματα της Πάρου.',
    },
    prices: {
      eyebrow: 'Τιμές',
      title: 'Sessions & Τιμές',
      text: 'Οι τιμές θα προστεθούν σύντομα. Στείλτε μας μήνυμα για διαθεσιμότητα και σημερινές συνθήκες.',
      groups: [
        {
          title: 'Μέρες με κύμα',
          items: [
            { name: 'Μάθημα surf', price: '€ --' },
            { name: 'Ενοικίαση σανίδας', price: '€ --' },
            { name: 'Bodyboard', price: '€ --' },
            { name: 'Φωτογραφίες & βίντεο', price: '€ --' },
          ],
        },
        {
          title: 'Ήρεμες μέρες',
          items: [
            { name: 'Μονό canoe', price: '€ --' },
            { name: 'Διπλό canoe', price: '€ --' },
            { name: 'Ενοικίαση SUP', price: '€ --' },
            { name: 'SUP βόλτα με μάσκα', price: '€ --' },
          ],
        },
      ],
      note: 'Οι τελικές τιμές μπορεί να εξαρτώνται από άτομα, διάρκεια και συνθήκες θάλασσας.',
    },
    quick: {
      instagram: 'Instagram',
      whatsapp: 'WhatsApp',
      location: 'Τοποθεσία',
    },
    why: {
      eyebrow: 'Γιατί Surf Dawgs',
      title: 'Γιατί Surf Dawgs;',
      text: 'Φιλική καθοδήγηση, τοπική γνώση και χαλαρό παραλιακό στέκι στον Παρασπόρο.',
      items: [
        'Ιδανικό για αρχάριους',
        'Τοπική γνώση της Πάρου',
        'Χαλαρή surf παρέα',
      ],
    },
    sponsor: {
      eyebrow: 'Powered by',
      title: 'Rip Curl Greece support',
      text: 'Ένα μικρό badge για τη σύνδεση του Surf Dawgs με τη Rip Curl Greece. Αργότερα μπορεί να μπει πραγματικό partner logo ή brand-approved asset.',
    },
    gallery: {
      eyebrow: 'Φωτογραφίες',
      title: 'Στιγμές από το Surf Dawgs',
      text: 'Κύματα, σανίδες, ηλιοβασιλέματα και η χαλαρή πλευρά του Surf Dawgs.',
    },
    reviews: {
      eyebrow: 'Κριτικές',
      title: 'Αληθινές κριτικές από την παραλία',
      rating: '5.0',
      count: '15 κριτικές στο Google',
      text: 'Μερικά σύντομα αποσπάσματα από πρόσφατες κριτικές Google για το Surf Dawgs στον Παρασπόρο.',
      quotes: [
        {
          author: 'James C',
          meta: 'Local Guide',
          text: 'Fun little wedges to surf. Alex and crew = legends. Will be back!',
        },
        {
          author: 'Jayden Kuris',
          meta: 'Google review',
          text: 'Unreal experience — highlight of my stay in Paros. No stress, just genuine good vibes and local knowledge.',
        },
        {
          author: 'Dimitris Antonis',
          meta: 'Google review',
          text: 'The location is perfect, offering stunning views and ideal waves for all levels. Teo is an incredible instructor.',
        },
      ],
    },
    location: {
      eyebrow: 'Τοποθεσία',
      title: 'Θα μας βρείτε στην παραλία Παρασπόρος',
      address: 'Παραλία Παρασπόρος, Πάρος, Ελλάδα',
      text:
        'Το Surf Dawgs λειτουργεί στην παραλία Παρασπόρος, στη δυτική πλευρά της Πάρου, κοντά στην Παροικιά. Στείλτε μας μήνυμα πριν έρθετε για να επιβεβαιώσουμε συνθήκες και διαθεσιμότητα.',
      label: 'Η παραλία μας',
      note: 'Λειτουργούμε στην παραλία Παρασπόρος. Στείλτε μήνυμα πρώτα για τις σημερινές συνθήκες.',
      featureTitle: 'Μέρες στη δυτική πλευρά',
      featureText: 'Ο Παρασπόρος είναι γνωστός για την αμμουδιά, τα καθαρά νερά, τον άνεμο, τα ηλιοβασιλέματα και τη χαλαρή ατμόσφαιρα.',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Χρήσιμα πριν μπείτε στο νερό',
      items: [
        {
          question: 'Χρειάζεται εμπειρία στο surf;',
          answer: 'Όχι. Τα μαθήματα είναι φιλικά για αρχάριους και ο Alex “Teo” προσαρμόζει το session στο επίπεδό σας και στις συνθήκες της ημέρας.',
        },
        {
          question: 'Πού συναντιόμαστε;',
          answer: 'Το Surf Dawgs βρίσκεται στον Παρασπόρο. Στείλτε μήνυμα πριν το μάθημα και το ακριβές σημείο συνάντησης θα επιβεβαιωθεί με μήνυμα.',
        },
        {
          question: 'Τι πρέπει να φέρω;',
          answer: 'Μαγιό, πετσέτα, αντηλιακό, νερό και καλή beach ενέργεια. Η ομάδα θα σας πει τι εξοπλισμός περιλαμβάνεται όταν στείλετε μήνυμα.',
        },
        {
          question: 'Μπορούν να έρθουν παιδιά ή groups;',
          answer: 'Ναι, ανάλογα με τις συνθήκες και τη διαθεσιμότητα. Στείλτε μήνυμα με ηλικίες, αριθμό ατόμων και την ημέρα που σας ενδιαφέρει.',
        },
        {
          question: 'Τι γίνεται αν οι συνθήκες δεν είναι καλές;',
          answer: 'Το surf εξαρτάται από θάλασσα και άνεμο. Ο Alex “Teo” θα επιβεβαιώσει την καλύτερη και ασφαλέστερη επιλογή της ημέρας με μήνυμα.',
        },
      ],
    },
    contact: {
      eyebrow: 'Επικοινωνία',
      title: 'Έτοιμοι για θάλασσα στην Πάρο;',
      text:
        'Στείλτε μήνυμα στον Alex “Teo” για διαθεσιμότητα και συνθήκες στην παραλία Παρασπόρος.',
    },
    footerLine: 'Αλάτι, ηλιοβασιλέματα, σανίδες και χαλαρή διάθεση Παρασπόρου.',
  },
};
