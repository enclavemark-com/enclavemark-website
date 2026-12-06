// English copy: the source of truth. Other languages must match this shape exactly
// (TypeScript enforces it). Keep wording simple and non-technical: committee members
// are not tech people.

const en = {
  meta: {
    siteDescription:
      "Enclavemark is a simple society management app for RWAs in India: gate and security, maintenance payments, facility upkeep and resident services in one place. Free pilot month.",
    home: {
      title: "Enclavemark | Society management made easy",
      description:
        "One simple app for your society: visitors, maintenance payments, complaints, notices and trusted services. Start with a free pilot month.",
    },
    features: {
      title: "Features",
      description:
        "Gate & Security, Financial ERP, Asset & Facility Operations and Resident Experience: everything your society needs, explained simply.",
    },
    whoItsFor: {
      title: "Who it’s for",
      description: "How Enclavemark helps committees, residents, guards, visitors and delivery partners.",
    },
    howItWorks: {
      title: "How it works",
      description: "From the first meeting to everyday use: how we set up and train your society, step by step.",
    },
    pricing: {
      title: "Pricing & free pilot month",
      description: "Fair per-flat pricing tailored to your society. Start with a free pilot month and request a quote.",
    },
    contact: {
      title: "Book a free demo",
      description: "Book a free demo of Enclavemark for your society committee, or send us a question.",
    },
    about: {
      title: "About us",
      description: "Why we built Enclavemark and what we believe about running housing societies.",
    },
    services: {
      title: "Services",
      description: "Residents find trusted tutors, home bakers, plumbers, electricians and more inside their own society.",
    },
    partner: {
      title: "Partner with us",
      description: "Service providers: list your service on Enclavemark and get customers inside housing societies.",
    },
    advertise: {
      title: "Advertise with us",
      description: "Reach residents of managed housing societies with relevant, society-friendly ad formats.",
    },
    download: {
      title: "Download the app",
      description: "Get the Enclavemark app for residents, committee members and guards.",
    },
    support: {
      title: "Support",
      description: "Get help with the Enclavemark app. Email, WhatsApp and response times.",
    },
  },

  common: {
    bookDemo: "Book a Free Demo",
    bookDemoShort: "Free demo",
    startPilot: "Start Free Pilot Month",
    learnMore: "Learn more",
    showLess: "Show less",
    partnerWithUs: "Partner With Us",
    advertiseWithUs: "Advertise With Us",
    downloadApp: "Download App",
    chatOnWhatsApp: "Chat on WhatsApp",
    whatsappMessage: "Hi Enclavemark, I would like to know more about the app for our society.",
    contactUs: "Contact us",
    emailUs: "Email us",
    menu: "Menu",
    close: "Close",
    language: "Language",
    lightMode: "Light mode",
    darkMode: "Dark mode",
    skipToContent: "Skip to content",
    legalEnglishOnly: "This page is available in English.",
    lastUpdated: "Last updated",
    seeAll: "See all",
    backHome: "Back to home",
  },

  nav: {
    product: "Product",
    features: "Features",
    whoItsFor: "Who it’s for",
    howItWorks: "How it works",
    pricing: "Pricing",
    services: "Services",
    partner: "Partner With Us",
    advertise: "Advertise With Us",
    about: "About",
    contact: "Contact",
    download: "Download app",
    support: "Support",
  },

  footer: {
    ctaTitle: "Your first month is free",
    ctaText: "Book a demo for your committee and start your free pilot month.",
    product: "Product",
    company: "Company",
    grow: "Grow with us",
    legal: "Legal",
    businessDetails: "Business details",
    rights: "All rights reserved.",
    about: "A simple society management platform for Resident Welfare Associations in India.",
  },

  legalTitles: {
    privacy: "Privacy Policy",
    terms: "Terms of Use",
    refund: "Refund & Cancellation",
    deletion: "Data Deletion",
    partnerTerms: "Partner Terms",
    adPolicy: "Advertising Policy",
  },

  cookie: {
    text: "We use cookies to understand how visitors use this website, so we can improve it. You can accept or decline.",
    accept: "Accept",
    decline: "Decline",
    policy: "Privacy Policy",
  },

  // The four modules, shared by the home page and the Features page
  modules: [
    {
      id: "gate",
      name: "Gate & Security",
      short: "Know who comes in and out, without paper registers.",
      description:
        "Guards check visitors in on the app, residents approve guests from their phone, and help arrives fast in an emergency.",
      features: [
        { title: "QR guest entry", text: "Share a QR pass with guests. The guard scans it and lets them in, with no calls and no waiting." },
        { title: "Delivery & cab verification", text: "Guards log deliveries and cabs and check with the flat before letting them in." },
        { title: "Staff biometric check-in", text: "Maids, drivers and society staff check in with a quick biometric scan, so attendance is always correct." },
        { title: "Digital guard intercom", text: "The guard reaches the right flat through the app, even when the phone line is busy." },
        { title: "SOS panic alarm", text: "One tap alerts the gate and the committee in an emergency." },
      ],
    },
    {
      id: "finance",
      name: "Financial ERP",
      short: "Collect maintenance and keep clean accounts with less effort.",
      description:
        "Bills go out on time, residents pay online and every rupee is recorded, so the treasurer spends less time chasing and calculating.",
      features: [
        { title: "Automatic invoicing", text: "Maintenance bills are created and sent to every flat each month." },
        { title: "Online payments", text: "Residents pay by UPI, card or net banking, and receipts are sent automatically." },
        { title: "Follow-up on pending dues", text: "Reminders go out on their own, and the committee sees who still has to pay." },
        { title: "Proper double-entry accounts", text: "Every entry is recorded the way your auditor expects." },
        { title: "Petty cash approvals", text: "Small expenses are requested, approved and recorded in the app. No loose slips." },
      ],
    },
    {
      id: "operations",
      name: "Asset & Facility Operations",
      short: "Keep lifts, pumps and common areas running smoothly.",
      description:
        "Track service contracts, plan maintenance before things break, and let residents book the clubhouse or court without the back-and-forth.",
      features: [
        { title: "AMC tracker", text: "See every annual maintenance contract and get a reminder before it expires." },
        { title: "Preventive maintenance", text: "Schedule regular checks for lifts, pumps, generators and fire systems." },
        { title: "Facility booking", text: "Residents book the clubhouse, court or party hall in the app, with your rules and charges." },
        { title: "Inventory", text: "Know what the society owns and what is in stock, from chairs to spare parts." },
      ],
    },
    {
      id: "experience",
      name: "Resident Experience",
      short: "One simple app for complaints, notices and community life.",
      description:
        "Residents raise issues, read notices, vote and find trusted help, all in one place and in their own language.",
      features: [
        { title: "Helpdesk & complaints", text: "Residents raise a complaint with a photo and track it until it is fixed." },
        { title: "Notice board", text: "Post a notice once and every resident gets it. No more lost WhatsApp messages." },
        { title: "Digital voting", text: "Run polls and committee elections in the app, with clear results." },
        { title: "Marketplace & services", text: "Buy, sell or rent within the society, and find trusted tutors, cooks and repair people." },
        { title: "Document vault", text: "Keep bylaws, minutes and important papers safe and easy to find." },
      ],
    },
  ],

  // Benefits by role, shared by the home page tabs and the Who It's For page
  roles: [
    {
      id: "committee",
      tab: "Committee",
      title: "For the managing committee",
      intro: "Spend less time on registers, follow-ups and accounts.",
      benefits: [
        "See collections, expenses and pending dues at a glance.",
        "Send notices and run polls without chasing people on WhatsApp.",
        "Track every complaint until it is resolved.",
        "Keep clean, audit-ready accounts without extra work.",
        "Get a personal society manager who helps your team.",
      ],
    },
    {
      id: "resident",
      tab: "Resident",
      title: "For residents",
      intro: "Everything about your home, in one simple app.",
      benefits: [
        "Approve guests and deliveries from your phone.",
        "Pay maintenance online and get instant receipts.",
        "Raise complaints and see the status at every step.",
        "Book the clubhouse or court in a few taps.",
        "Find trusted tutors, bakers and repair people nearby.",
      ],
    },
    {
      id: "visitor",
      tab: "Visitor",
      title: "For visitors and delivery partners",
      intro: "Quicker, smoother entry at the gate.",
      benefits: [
        "Walk in with a QR pass shared by the resident.",
        "Less waiting while the guard tries to call the flat.",
        "Deliveries are approved quickly, even when residents are busy.",
        "The same clear process at every society that uses Enclavemark.",
      ],
    },
    {
      id: "guard",
      tab: "Guard",
      title: "For guards and staff",
      intro: "A simple app that makes the job easier.",
      benefits: [
        "Check visitors in within seconds, without a thick logbook.",
        "Reach any flat through the app intercom.",
        "Get an alert instantly when a resident presses SOS.",
        "Mark attendance with a quick biometric check-in.",
        "Use the app in Hindi, Assamese or Bengali too.",
      ],
    },
  ],

  // Onboarding phases (How It Works page)
  phases: [
    { label: "Phase 0", name: "Pre-onboarding", timing: "Before start", text: "We meet your committee, understand how your society works and collect resident details." },
    { label: "Phase 1", name: "Setup", timing: "Day 1 to 2", text: "We create resident profiles and send sign-in details by email or WhatsApp." },
    { label: "Phase 2", name: "Activation", timing: "Day 3 to 7", text: "Our ground team trains your guards and residents on the app, in person." },
    { label: "Phase 3", name: "Adoption (free pilot)", timing: "Day 8 to 30", text: "Your society uses the app every day, and your personal society manager handles questions." },
    { label: "Phase 4", name: "Steady state", timing: "Day 30 onwards", text: "Ongoing support, regular check-ins and new features when your society asks for them." },
  ],

  // Service categories (Services section, Services page, Partner form)
  serviceCategories: {
    tutors: "Tutors & tuition",
    bakers: "Home bakers & cakes",
    tiffin: "Tiffin & home food",
    plumbers: "Plumbers",
    electricians: "Electricians",
    carpenters: "Carpenters",
    cleaning: "Cleaning & housekeeping",
    appliance: "Appliance repair",
    beauty: "Beauty & grooming",
    fitness: "Yoga & fitness",
    petcare: "Pet care",
    decor: "Décor & events",
  },

  home: {
    hero: {
      chip: "First month free for new societies",
      title: "Running your society, made easy.",
      subtitle:
        "Gate, payments, maintenance and resident requests in one simple app, with a personal society manager to help your committee.",
      points: ["Free pilot month", "Personal society manager", "4 languages"],
      floatGuest: "Guest approved",
      floatPaid: "Maintenance paid",
      floatResolved: "Complaint resolved",
      floatBooked: "Clubhouse booked",
      pause: "Pause animation",
      play: "Play animation",
      phoneAlt: "Enclavemark app home screen with dues status, quick actions and notices",
    },
    problem: {
      eyebrow: "Sound familiar?",
      title: "Running a society still means paper, phone calls and chasing",
      items: [
        { title: "Manual registers", text: "Visitor books and paper slips that nobody can search." },
        { title: "Scattered WhatsApp groups", text: "Important notices lost between forwards and good-morning messages." },
        { title: "Cash collections", text: "Treasurers chasing dues and counting cash at the door." },
        { title: "Guard logbooks", text: "Handwritten entries that are hard to read and easy to skip." },
      ],
      resolution: "Enclavemark brings all of it into one simple app.",
    },
    modules: {
      eyebrow: "What you get",
      title: "Four modules. One simple app.",
      subtitle: "Everything a society needs to run well, without spreadsheets or paper.",
      cta: "See all features",
    },
    roles: {
      eyebrow: "Made for everyone",
      title: "Easier for everyone in your society",
      subtitle: "Pick a role to see how Enclavemark helps.",
      link: "See who it’s for",
    },
    steps: {
      eyebrow: "How it works",
      title: "Up and running in about a week",
      subtitle: "We do the setup and the training. Your committee just says yes.",
      items: [
        { title: "Meet", text: "A short meeting with your committee." },
        { title: "Set up", text: "We add your flats and residents." },
        { title: "Train", text: "We train guards and residents on site." },
        { title: "Go live", text: "Your society starts using the app." },
        { title: "Support", text: "A personal manager stays with you." },
      ],
      link: "See the full onboarding plan",
    },
    pilot: {
      title: "Try Enclavemark free for a full month",
      text: "Use the app with your residents and guards for 30 days, with our team by your side. Then decide.",
    },
    services: {
      eyebrow: "Services",
      title: "Trusted help, right inside the society",
      subtitle:
        "Residents find tutors, home bakers, plumbers, electricians and more, recommended and verified by their own society.",
      more: "and many more",
      verified: "Verified by the society",
      partnerTitle: "Do you offer a service?",
      partnerText: "Get customers inside housing societies.",
      link: "How Services work",
    },
    advertise: {
      eyebrow: "For brands",
      title: "Reach residents where they live",
      text: "Enclavemark reaches residents of managed societies directly, inside an app they use every day. Promote your business with relevant, society-friendly formats.",
      points: ["Sponsored listings in Services", "Banners inside the app", "Sponsored notice-board posts", "Target by society or city"],
    },
    screens: {
      eyebrow: "Inside the app",
      title: "Simple screens. Clear actions.",
      subtitle: "Real screens from the Enclavemark app.",
      prev: "Previous screen",
      next: "Next screen",
    },
    faq: {
      title: "Questions committees ask us",
      items: [
        {
          q: "How much does Enclavemark cost?",
          a: "Pricing is per flat and depends on your society’s size and the modules you choose. Your first month is free, and then we send a tailored quote.",
        },
        {
          q: "Our residents are not tech-savvy. Will they manage?",
          a: "Yes. The app is simple, works in English, Hindi, Assamese and Bengali, and our ground team trains residents and guards in person.",
        },
        {
          q: "How long does setup take?",
          a: "Resident profiles are usually set up in one to two days, and guards and residents are trained within the first week.",
        },
        {
          q: "Is our society’s data safe?",
          a: "Your data is stored securely and used only to run your society. Residents’ personal data is never sold to advertisers.",
        },
        {
          q: "Can we try it before we decide?",
          a: "Yes. Every new society gets a free pilot month with full setup, training and support.",
        },
      ],
      more: "Have another question?",
      moreCta: "Talk to us",
    },
    final: {
      title: "Ready to make your society easier to run?",
      text: "Book a free demo. We will show you the app and plan your free pilot month together.",
    },
  },

  screenCaptions: {
    home: "Home",
    visitors: "Visitors at the gate",
    payments: "Payments",
    expenses: "Society expenses",
    amenity: "Book an amenity",
    complaint: "Complaints",
    services: "Services",
    community: "Community",
    buySell: "Buy & sell",
    requests: "Requests",
    parking: "Parking issues",
    more: "Votes, vendor slips and more",
  },

  features: {
    eyebrow: "Features",
    title: "Everything your society needs, in four simple parts",
    subtitle:
      "Enclavemark covers the gate, the money, the building and the people. Here are the highlights of each module.",
    moreNote: "The app has many more features. Ask us in your demo about anything you need.",
    screenshotAlt: "Screenshot of the {module} module in the Enclavemark app",
  },

  whoItsFor: {
    eyebrow: "Who it’s for",
    title: "Built for everyone who lives, works or visits",
    subtitle: "Enclavemark makes daily life easier for each person in your society, not just the committee.",
  },

  howItWorks: {
    eyebrow: "How it works",
    title: "From first meeting to everyday use",
    subtitle: "We handle setup and training so your committee doesn’t have to. Here is what the first month looks like.",
    promiseTitle: "What you can count on",
    promises: [
      { title: "We do the setup", text: "Our team creates resident profiles and sends sign-in details." },
      { title: "In-person training", text: "Our ground team trains guards and residents at your society." },
      { title: "A personal manager", text: "One person who knows your society and answers your questions." },
    ],
  },

  pricing: {
    eyebrow: "Pricing",
    title: "Fair pricing, tailored to your society",
    subtitle:
      "Every society is different, so we price per flat, based on the number of flats and the modules you use.",
    pilotBadge: "Free pilot month",
    pilotTitle: "Start with a free pilot month",
    pilotText: "Use Enclavemark with your residents and guards for 30 days, with our team by your side.",
    pilotPoints: [
      "Setup of your flats and residents",
      "Training for guards and residents",
      "A personal society manager",
      "Help at every step",
    ],
    howTitle: "How pricing works",
    how: [
      { title: "Free pilot month", text: "Try the app with your whole society. Nothing to pay to start." },
      { title: "Tailored quote", text: "After the pilot, we send a clear per-flat quote based on your flats and chosen modules." },
      { title: "Pay for what you use", text: "Choose the modules your society needs, and add more later if you wish." },
    ],
    whyTitle: "Why no price list?",
    whyText:
      "A 40-flat building and a 600-flat township need very different things. A tailored per-flat quote keeps it fair for both.",
    formTitle: "Request a quote or start your free pilot",
    formText: "Tell us about your society and we will get back to you, usually within one working day.",
  },

  contact: {
    eyebrow: "Book a demo",
    title: "See Enclavemark in action",
    subtitle:
      "Book a free demo for your committee. We will show you the app, answer your questions and plan your free pilot month.",
    tabDemo: "Book a demo",
    tabContact: "Ask a question",
    channelsTitle: "Other ways to reach us",
    email: "Email",
    whatsapp: "WhatsApp",
    linkedin: "LinkedIn",
    instagram: "Instagram",
    phone: "Phone",
    responseTime: "We usually reply within one working day.",
    nextTitle: "What happens next",
    next: [
      "We call you to fix a time that suits your committee.",
      "A short demo, online or at your society.",
      "We plan your free pilot month together.",
    ],
  },

  about: {
    eyebrow: "About us",
    title: "Making society life simpler",
    subtitle: "Enclavemark is a society management platform for Resident Welfare Associations (RWAs) in India.",
    missionTitle: "Our mission",
    missionText:
      "To make managing and living in a housing society easy and efficient for committee members, residents, guards and everyone who visits.",
    storyTitle: "Why we built Enclavemark",
    story: [
      "Committee members are volunteers. They have jobs and families, yet they spend their evenings on registers, WhatsApp groups and cash collections.",
      "We built Enclavemark to take that load off: one simple app for the gate, the money, the building and resident requests, in the languages people speak at home, with real people to help when needed.",
    ],
    valuesTitle: "What we believe",
    values: [
      { title: "Simple first", text: "If it is hard to use, we redesign it." },
      { title: "Personal support", text: "Every society gets a real person to talk to." },
      { title: "Your language", text: "English, Hindi, Assamese and Bengali from day one." },
      { title: "Honest with data", text: "Resident data is used to run the society, never sold." },
    ],
    teamTitle: "Our team",
    teamPending: "Founding team profiles will be added here soon.",
    roles: {
      ceo: "Chief Executive Officer",
      cso: "Chief Strategy Officer",
      cto: "Chief Technology Officer",
      sales: "Director of Sales",
      associate: "Founding Associate",
    },
    contactTitle: "Talk to us",
    contactText: "Questions, partnerships or press? We would love to hear from you.",
  },

  services: {
    eyebrow: "Services",
    title: "Trusted help, from your own society",
    subtitle:
      "Enclavemark Services connects residents with tutors, home bakers, tiffin services, plumbers, electricians and more, inside the app.",
    residentsTitle: "For residents",
    residentsLead: "Find trusted help inside your own society.",
    residentsPoints: [
      "Providers recommended by your neighbours",
      "A “Verified by the society” badge on checked providers",
      "See reviews and rates before you call",
      "Ask for a rate and contact them from the app",
    ],
    providersTitle: "For service providers",
    providersLead: "Get customers without middlemen.",
    providersPoints: [
      "Reach families in housing societies near you",
      "Build trust with reviews from residents",
      "Get requests directly, with no agency in between",
      "Simple sign-up and verification",
    ],
    categoriesTitle: "Popular categories",
    residentsCanList:
      "Residents can list themselves too. A home baker, a retired teacher giving tuition or a neighbour who repairs laptops can offer services to their own society.",
    howTitle: "How it works for residents",
    how: [
      { title: "Search", text: "Search by name or trade, or browse categories." },
      { title: "Check", text: "See reviews, rates and the society’s verification badge." },
      { title: "Connect", text: "Ask for a rate and fix a time directly with the provider." },
    ],
    ctaTitle: "Offer a service, or find one",
    ctaText: "Providers can apply to be listed. Residents can find help in the app today.",
  },

  partner: {
    eyebrow: "Partner With Us",
    title: "Get customers inside housing societies",
    subtitle:
      "List your service on Enclavemark and reach residents who are looking for trusted help close to home.",
    applyCta: "Apply now",
    whyTitle: "Why list on Enclavemark",
    why: [
      { title: "Customers next door", text: "Residents of managed societies see your service inside an app they use every day." },
      { title: "Trusted by residents", text: "Verified providers get a badge and reviews from real neighbours." },
      { title: "No middlemen", text: "Residents contact you directly. You agree the price and the time." },
      { title: "Clear listing terms", text: "We explain the listing options and any fees before you go live." },
    ],
    stepsTitle: "How it works",
    steps: [
      { title: "Apply", text: "Fill in the short form on this page." },
      { title: "Get verified", text: "Our team checks your details and may ask for ID or references." },
      { title: "Start receiving requests", text: "Residents find you in the app and contact you directly." },
    ],
    whoTitle: "Who can apply",
    formTitle: "Apply to list your service",
    formText: "It takes about two minutes. We will contact you on WhatsApp or phone.",
    termsNote: "Listing is subject to verification and our Partner Terms.",
    termsLink: "Read the Partner Terms",
    faqTitle: "Questions from providers",
    faq: [
      { q: "Is listing free?", a: "We will explain the listing options and any fees when we call you, before you go live." },
      { q: "What documents do I need?", a: "Usually a government ID, and for some trades, proof of experience. We will tell you exactly what is needed." },
      { q: "Which areas do you cover?", a: "We are growing society by society. Tell us your city and the societies you serve, and we will let you know." },
      { q: "I live in a society. Can I list myself?", a: "Yes. Residents can also offer services to their own society from the app." },
    ],
  },

  advertise: {
    eyebrow: "Advertise With Us",
    title: "Reach families where they live",
    subtitle:
      "Enclavemark reaches residents of managed housing societies directly, inside an app they open for everyday tasks: visitors, payments, notices and services.",
    ctaKit: "Get the media kit",
    ctaEnquire: "Send an enquiry",
    audienceTitle: "Who you reach",
    audience: [
      { title: "Homes", text: "Families living in managed housing societies." },
      { title: "Societies", text: "Gated communities and apartment complexes run on Enclavemark." },
      { title: "Cities", text: "Society-level or city-level reach as we grow." },
      { title: "Everyday use", text: "Residents open the app for the gate, payments and notices." },
    ],
    audienceNote: "Verified audience numbers are shared in the media kit.",
    formatsTitle: "Ad formats",
    formats: [
      { title: "Sponsored listing in Services", text: "Appear first when residents look for services like yours." },
      { title: "In-app banners", text: "Banner placements on busy screens inside the app." },
      { title: "Sponsored notice-board posts", text: "A clearly marked post on the society notice board." },
      { title: "Society or city targeting", text: "Choose specific societies, or reach a whole city." },
    ],
    formatsNote: "Formats and availability are confirmed when you enquire.",
    howTitle: "How it works",
    how: [
      { title: "Enquire", text: "Tell us about your brand and your goals." },
      { title: "Plan", text: "We suggest formats, societies and a package." },
      { title: "Review", text: "Every ad is checked against our Advertising Policy." },
      { title: "Go live", text: "Your campaign runs and we share how it performed." },
    ],
    trustTitle: "Relevant, society-friendly promotions only",
    trustText:
      "We review every ad. Nothing misleading or unsafe is allowed, and residents’ personal data is never sold to advertisers.",
    policyLink: "Read our Advertising Policy",
    formTitle: "Advertise with Enclavemark",
    formText: "Packages are by enquiry. Fill in the form and we will send the media kit and options.",
    kitDownload: "Download media kit (PDF)",
  },

  download: {
    eyebrow: "Download the app",
    title: "Get the Enclavemark app",
    subtitle: "For residents, committee members and guards. Sign in with the details your society shares with you.",
    playTop: "GET IT ON",
    playName: "Google Play",
    appleTop: "Download on the",
    appleName: "App Store",
    notLive:
      "The app is rolling out to societies now. Ask your committee, or message us on WhatsApp for the download link.",
    qrTitle: "On a computer?",
    qrText: "Scan this code with your phone camera to get the app.",
    qrAlt: "QR code to download the Enclavemark app",
    screensTitle: "A look inside",
    startTitle: "Getting started",
    start: [
      { title: "Download", text: "Install Enclavemark from your app store." },
      { title: "Sign in", text: "Use the sign-in details your society sent by email or WhatsApp." },
      { title: "Choose your language", text: "English, Hindi, Assamese or Bengali." },
    ],
    helpText: "Need help signing in?",
    helpCta: "Contact support",
  },

  support: {
    eyebrow: "Support",
    title: "We are here to help",
    subtitle: "For residents, committee members, guards, service partners and advertisers.",
    emailTitle: "Email support",
    emailText: "Write to us with your name, society and flat number so we can help faster.",
    responseTitle: "Response time",
    responseText: "We usually reply within one working day.",
    whatsappTitle: "WhatsApp",
    whatsappText: "Message us for quick questions.",
    inAppTitle: "Inside the app",
    inAppText: "Residents can raise a complaint or request from the app. Your society team sees it right away.",
    urgentTitle: "Emergency at your society?",
    urgentText: "Use the SOS button in the app or contact your security gate directly.",
    deletionText: "Want to delete your account or data?",
    deletionCta: "See how",
  },

  forms: {
    optional: "optional",
    select: "Select…",
    submit: "Submit",
    sending: "Sending…",
    submitDemo: "Book my free demo",
    submitQuote: "Request a quote",
    submitContact: "Send message",
    submitPartner: "Submit application",
    submitAdvertiser: "Send enquiry",
    privacyNote: "We use your details only to reply to you. Read our Privacy Policy.",
    fields: {
      name: "Your name",
      role: "Your role",
      societyName: "Society name",
      city: "City",
      flats: "Number of flats",
      phone: "Phone number",
      email: "Email",
      language: "Preferred language",
      message: "Message",
      businessName: "Business name",
      category: "Service category",
      otherService: "Other service",
      areas: "City and societies you serve",
      experience: "Years of experience",
      whatsapp: "WhatsApp number",
      sameAsPhone: "Same as phone number",
      website: "Website or Instagram",
      portfolio: "Photo or portfolio link",
      consent: "I agree to be contacted by Enclavemark about my application.",
      brand: "Business or brand name",
      contactPerson: "Contact person",
      designation: "Designation",
      industry: "Industry",
      target: "City or target societies",
      adType: "Ad type of interest",
      budget: "Approximate budget",
      mediaKit: "Send me the media kit (PDF)",
    },
    placeholders: {
      name: "Full name",
      societyName: "e.g. Green Valley Apartments",
      city: "e.g. Guwahati",
      flats: "e.g. 120",
      phone: "10-digit mobile number",
      email: "you@example.com",
      message: "Anything you would like us to know",
      businessName: "If you have one",
      otherService: "Tell us your service",
      areas: "e.g. Kolkata: Salt Lake, New Town",
      website: "Link or @handle",
      portfolio: "Google Drive, Instagram or website link",
      brand: "Brand name",
      designation: "e.g. Marketing Manager",
      target: "e.g. Pune, or specific societies",
    },
    roles: {
      president: "President",
      secretary: "Secretary",
      treasurer: "Treasurer",
      resident: "Resident",
      other: "Other",
    },
    languages: { en: "English", hi: "Hindi", as: "Assamese", bn: "Bengali" },
    otherCategory: "Other",
    experience: {
      lt1: "Less than 1 year",
      "1to3": "1 to 3 years",
      "3to5": "3 to 5 years",
      "5to10": "5 to 10 years",
      gt10: "More than 10 years",
    },
    industries: {
      retail: "Retail & shopping",
      food: "Food & groceries",
      home: "Real estate & home",
      education: "Education",
      health: "Health & wellness",
      finance: "Banking & finance",
      auto: "Automobile",
      local: "Local services",
      other: "Other",
    },
    adTypes: {
      listing: "Sponsored listing in Services",
      banner: "In-app banner",
      notice: "Sponsored notice-board post",
      society: "Society-level campaign",
      city: "City-level campaign",
      unsure: "Not sure yet",
    },
    budgets: {
      lt25k: "Under ₹25,000",
      "25kto1l": "₹25,000 to ₹1 lakh",
      "1lto5l": "₹1 lakh to ₹5 lakh",
      gt5l: "Above ₹5 lakh",
      na: "Prefer not to say",
    },
    errors: {
      required: "Please fill this in.",
      email: "Please enter a valid email address.",
      phone: "Please enter a valid 10-digit mobile number.",
      consent: "Please tick this box so we can contact you.",
      invalid: "Please check this value.",
      generic: "Something went wrong. Please try again, or message us on WhatsApp.",
      rateLimited: "Too many attempts. Please wait a few minutes and try again.",
      verification: "Please complete the verification check.",
    },
    success: {
      title: "Thank you!",
      demo: "We have received your request and will call you soon to fix a demo time.",
      quote: "We have received your details and will get back to you with a quote and pilot plan.",
      contact: "We have received your message and will reply soon.",
      partner: "We have received your application. Our team will contact you for verification.",
      advertiser: "We have received your enquiry. Our team will contact you with options.",
      emailNote: "A confirmation has been sent to your email.",
      again: "Send another response",
    },
  },

  notFound: {
    title: "Page not found",
    text: "The page you are looking for does not exist or has moved.",
  },
};

export default en;
export type Dictionary = typeof en;
