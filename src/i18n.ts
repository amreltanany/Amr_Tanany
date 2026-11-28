// All visible copy lives here, in English and Arabic. Layout data (prices, images, urls, flags) lives in App.tsx.
// Package features starting with "+" are the ones a package adds on top of the previous one (rendered bold).
// An FAQ answer left as "" is a placeholder: it shows only in dev, never on the published site.
// A testimonial that is empty or still "[TESTIMONIAL_n]" is hidden; with none filled the whole block is hidden.

export type Lang = "en" | "ar";

// cta / wa / priceText override the default button label, WhatsApp message and empty-price label.
type Pkg = { name: string; tagline: string; time: string; features: string[]; cta?: string; wa?: string; priceText?: string };

const pay = {
  en: "You see the homepage design first. If you like it, you pay 25% upfront and the rest on delivery.",
  ar: "بتشوف تصميم الصفحة الرئيسية الأول. لو عجبك، بتدفع 25% مقدم والباقي عند التسليم.",
};

const en = {
  meta: {
    title: "Amr ElTanany | Online Stores & Apps in Egypt",
    description: "Amr ElTanany (amreltanany) builds online stores, mobile apps and company software such as KPI systems, in Egypt.",
  },
  nav: { pricing: "Pricing", about: "About", work: "Work", solutions: "Solutions", process: "Process", start: "Start a project", toggle: "العربية", toggleLabel: "Switch to Arabic", back: "Back to top", menu: "Toggle navigation", mainNav: "Main navigation" },
  hero: {
    h1a: "Your store and app,", h1b: "and software for your company.",
    intro: "A KPI system that shows your team's performance in numbers, and an app that runs your work from your phone.",
    cta1: "Message me on WhatsApp", cta2: "See my work",
    caption: ["Design + engineering"], side: ["Crafted", "With Care"],
    imgAlt: "Editorial workspace with interface studies",
  },
  wa: {
    general: "Hi Amr, I saw your website and I'd like to know more about…",
    pkg: (name: string, type: string) => `Hi Amr, I'm interested in the ${name} package (${type}).`,
    proposal: "Hi Amr, I'd like a quote for my project. Here is a short description:",
    call: "Hi Amr, I'd like to book a 20-minute call.",
    offer: "Hi Amr, I want the free design. Here is my page link:",
    floating: "Message me on WhatsApp",
    demo: "Hi Amr, I'd like a demo of the contractors app.",
  },
  clients: "Companies that trusted us",
  partners: "Partners",
  offer: { text: "🎁 Send me your page link and I'll design your store's homepage free in 48 hours.", button: "Send your page link" },
  statement: { marker: "Point of view", kicker: "A better website is not decoration.", h2a: "It is your next", h2b: "sales conversation.", copy: "The strongest digital experiences make a business easier to trust and easier to choose. That is where design meets engineering." },
  pricing: {
    marker: "Packages", kicker: "Clear scope, clear price", h2a: "Pick a package.", h2b: "Know the cost.",
    tabsLabel: "Package types", from: "From", perMonth: "/ month", mostChosen: "Most chosen",
    choose: (name: string) => `Choose ${name}`, quote: "Get a quote", custom: "Custom quote",
    money: (n: number) => `EGP ${n.toLocaleString("en-US")}`,
    yearly: (n: number) => `Pay yearly: EGP ${n.toLocaleString("en-US")}`, twoFree: "2 months free",
    currencyNote: "Prices are in Egyptian pounds. A custom quote is confirmed after a short call.",
    faqKicker: "Questions about packages", faqPending: "Answer pending: add it in src/i18n.ts",
    types: {
      rental: {
        label: "For rent", short: "rent",
        note: "Rent a ready, fully managed website. You pay monthly and skip the big upfront cost.",
        terms: ["Minimum commitment: 1 month. No setup fee. The first month is paid after you approve the design."],
        linkText: "",
        packages: [
          { name: "Portfolio", tagline: "Your work, online.", time: "Monthly", features: ["Custom design", "Hosting included (monthly)", "Ongoing support", "SSL security", "Backup", "Responsive design"] },
          { name: "E-commerce", tagline: "Your store, online.", time: "Monthly", features: ["Custom design", "Hosting included (monthly)", "Ongoing support", "SSL security", "Backup", "Responsive design", "+Domain", "+Admin dashboard"] },
        ] as Pkg[],
      },
      sale: {
        label: "Websites", short: "website purchase",
        note: "You pay once and own the website and its code.",
        terms: [pay.en, "Hosting is included for the first year. After that, you can continue with Website management from EGP 1,000 / month."],
        linkText: "See Website management",
        packages: [
          { name: "Portfolio", tagline: "Your work, online.", time: "One-time payment", features: ["Professional design", "1 year of hosting", "Domain", "Technical support", "SSL security"] },
          { name: "E-commerce", tagline: "Your store, online.", time: "One-time payment", features: ["Professional design", "1 year of hosting", "Domain", "Technical support", "SSL security", "+Admin dashboard", "+Backup"] },
          { name: "Bespoke", tagline: "Built around your business.", time: "Scoped after a short call", features: ["Professional design", "1 year of hosting", "Domain", "Technical support", "SSL security", "Admin dashboard", "Backup", "+Custom features and integrations", "+Backend, database and APIs", "+Booking, management or custom systems"] },
        ] as Pkg[],
      },
      mobile: {
        label: "Mobile apps", short: "mobile app",
        note: "One-time payment for an Android and iOS app.",
        terms: ["You see the main screen design first. If you like it, you pay 25% upfront and the rest on delivery."],
        linkText: "",
        packages: [
          { name: "Mobile app for your brand", tagline: "Your brand on their phone.", time: "One-time payment", features: ["Android + iOS", "Your brand name and logo", "Connected to your store", "Push notifications", "Publishing on the app stores"], cta: "Ask about the app", wa: "Hi Amr, I'm interested in a mobile app for my brand." },
        ] as Pkg[],
      },
      software: {
        label: "Software", short: "software",
        note: "Systems built around how your company works.",
        terms: ["You see the main screen design first. If you like it, you pay 25% upfront and the rest on delivery."],
        linkText: "",
        packages: [
          { name: "KPI system", tagline: "Your team's performance in numbers.", time: "Scoped after a short call", features: ["KPIs per employee and department","Manager dashboard","Attendance and absence points","Giveaways and rewards for top performers","Employee ranking by points","Leave and permission requests","Employee notifications","Monthly reports","User roles and permissions","Excel import and export"], cta: "Get a quote", wa: "Hi Amr, I'd like a quote for a KPI system."},
          { name: "Custom software", tagline: "Built around your work.", time: "Scoped after a short call", features: ["Management systems: clients, stock, accounts","Dashboard and permissions","Database and APIs","Connects to your current tools","Training and technical support"], cta: "Get a quote", wa: "Hi Amr, I'd like a quote for custom software for my company."},
        ] as Pkg[],
      },
      management: {
        label: "Website management", short: "management",
        note: "I manage, maintain and secure your website month after month.",
        terms: [] as string[],
        linkText: "",
        packages: [
          { name: "Standard Management", tagline: "Keep it running.", time: "Monthly", features: ["Website management and routine maintenance", "Up to 10 design or content update requests per month", "Technical support and bug fixing", "Monthly summary of work and site health"] },
          { name: "Full Management + Hosting", tagline: "Hosting included.", time: "Monthly", features: ["Website management and routine maintenance", "Up to 10 design or content update requests per month", "Technical support and bug fixing", "Monthly summary of work and site health", "+Hosting and server management", "+Automated backups and security updates", "+Uptime monitoring with alerts"] },
          { name: "Custom Management", tagline: "Built around your site.", time: "Scoped after a short call", features: ["Everything in Full Management + Hosting", "+Higher update volume and priority response", "+Custom systems, integrations and backend support", "+Tailored to your business needs"] },
        ] as Pkg[],
      },
    },
    faq: [
      ["When do I pay?", pay.en],
      ["Is there a minimum rental period?", "The minimum is one month, with no setup fee. The first month is paid after you approve the design."],
      ["What happens after the first year of hosting?", "You can continue with Website management from EGP 1,000 / month."],
      ["What happens if I want to stop renting?", "You can pause your website for one full month, and bringing it back costs nothing. There is no reactivation fee."],
      ["Is the domain registered in my name?", "Yes. The domain is registered in your name."],
    ] as [string, string][],
  },
  about: {
    marker: "About", kicker: "The person behind the work", h2a: "Hi, I'm Amr.", h2b: "Software developer.",
    p1: "I build apps and systems that make work easier, save time and support your project's growth.",
    p2: "Every detail has a reason, and every step is there so you get a strong product you can rely on.",
    stats: ["Projects built", "Industries", "Free intro call"], call: "20 min", alt: "Portrait of Amr ElTanany",
  },
  work: {
    marker: "Selected work", kicker: "Built for the real world", h2a: "Case studies", h2b: "with intent.", viewAll: "View all work", prev: "Previous project", next: "Next project",
    browse: "Browse by practice", choose: "Choose a direction.", tabsLabel: "Case study categories", open: "Open project", demo: "Book a 15-minute demo", openAria: (t: string) => `Open ${t}`,
    categories: { All: "All", "E-commerce": "E-commerce", Construction: "Construction", Business: "Business", Marketing: "Marketing" } as Record<string, string>,
    projects: [
      { type: "HEALTHCARE / FULL-STACK", title: "TAJ Clinics", description: "A comprehensive healthcare management platform designed for modern clinics, featuring seamless appointment scheduling, interactive UI components, and integrated backend services." },
      { type: "Construction / CORPORATE", title: "Meridian", description: "A modern corporate website for a high-end architectural and precision engineering firm, featuring dynamic project showcases, service offerings, and interactive inquiry forms." },
      { type: "CONSTRUCTION / CORPORATE", title: "SAM Construction", description: "Developed a web platform for a leading Egyptian construction and general investments firm. Built with a clean, modern WordPress layout highlighting architectural services, corporate portfolios, and project management." },
      { type: "E-COMMERCE / FURNITURE", title: "Switch On", description: "A sleek, responsive e-commerce platform for a modern furniture brand, focused on minimalist aesthetics, smooth user interactions, and high-quality product displays." },
      { type: "E-COMMERCE / PUBLISHING", title: "Qaro2a", description: "Architecting complex digital ecosystems like Qaro2a, designed for author publishing, e-commerce, and broadcasting. I combine top-tier engineering with sleek UI design to deliver fast, conversion-driven platforms." },
      { type: "E-COMMERCE / FOOTWEAR", title: "Sneaks", description: "A bold sneaker storefront with a scroll-driven parallax hero, live color-variant switching, a best-sellers carousel, and category browsing, built for smooth, high-impact product storytelling." },
      { type: "Business / INTERACTIVE", title: "Apex//Nine Racing", description: "An original cinematic GT3 motorsport driver portfolio featuring an immersive contact experience." },
      { type: "Portfolio", title: "Portfolio", description: "Architected a portfolio to serve as a high-speed central hub for cutting-edge web projects, combining slick motion design and interactive features." },
      { type: "Portfolio", title: "Portfolio", description: "Architected a portfolio to serve as a high-speed central hub for cutting-edge web projects, combining slick motion design and interactive features." },
      { type: "Portfolio", title: "Portfolio", description: "A responsive front-end showcase site highlighting developer projects, technical skills, and experience with a modern, tabbed interactive layout." },
      { type: "CREATIVE UI", title: "Interactive Masking", description: "Dynamic radial-gradient mask that moves with mouse/touch events to reveal an alternate image layer underneath." },
      { type: "MARKETING / OUTDOOR MEDIA", title: "Display Egypt", description: "Developed DisplayEgypt, a dynamic WordPress platform built for an outdoor advertising leader, highlighting street-level campaigns, digital billboards, and high-impact urban displays." },
      { type: "MARKETING / CREATIVE AGENCY", title: "Cairo Creatives", description: "A single-page website for my own creative agency in Cairo (video, web development and graphic design). An animated night scene of the Cairo Tower and Qasr El Nil bridge drawn in code, with 3D depth parallax, scroll-linked animation and a live portfolio of real client work." },
      { type: "E-COMMERCE / BAKERY", title: "Elbaz Bakery", description: "An Arabic online store for a bakery in New Cairo: a product menu with prices in EGP and category filters, add to cart and online ordering, order tracking by phone number, and a visit section, with smooth scroll animation." },
      { type: "E-COMMERCE / NEIGHBORHOOD BAKERY", title: "Velloura Bakery", description: "A single-page neighborhood bakery site in Cairo with a bold blue and lime identity: a loading intro, a scroll-driven hero, a best-sellers menu with prices in EGP, click-through ordering cards, a visit card with hours and directions, a catering FAQ and a sign-up form." },
      { type: "E-COMMERCE / SNEAKERS", title: "Shoess", description: "A sneaker storefront designed in Cairo and made in Egypt: a five-model product switcher with a giant scroll-driven wordmark, colour swatches, size finder, prices in EGP and smooth animation throughout." },
      { type: "CONSTRUCTION / MOBILE APP", title: "Site Manager App", description: "A mobile app for finishing and contracting companies: projects and progress, worker attendance sheets, purchase orders, budget alerts and a client report, all from the phone." },
      { type: "MARKETING / CREATIVE STUDIO", title: "Ta2m Studio", description: "A website for a creative studio covering video, software and graphic design: an animated 3D phone hero, services, packages, a portfolio and a playful interactive section, in Arabic and English." },
    ],
  },
  testimonials: {
    marker: "Client words", kicker: "What clients say",
    items: [
      { quote: "[TESTIMONIAL_1]", name: "", business: "" },
      { quote: "[TESTIMONIAL_2]", name: "", business: "" },
      { quote: "[TESTIMONIAL_3]", name: "", business: "" },
    ],
  },
  solutions: {
    marker: "What I build", kicker: "Choose your lane", h2a: "Clearer digital", h2b: "directions.",
    intro: "Different businesses need different proof. Choose a direction and see how I can help you make the next move feel obvious.",
    tracks: [
      { title: "Websites", copy: "Online stores and company websites that look credible and load fast. Orders arrive on the website and your customer gets a message on their phone, or they land on your WhatsApp.", tags: ["Online stores","Company websites","Website orders","Customer phone messages","WhatsApp orders","Payment gateways","Admin dashboard"] },
      { title: "Mobile apps", copy: "An Android and iOS app for your business, with your name and logo, connected to your system and sending notifications to your customers.", tags: ["Android + iOS","Notifications","Connected to your store","Publishing on the app stores"] },
      { title: "Software", copy: "Software built around how your company works: a KPI system that shows your team's performance in numbers, and management systems for clients, stock and accounts.", tags: ["KPI systems","Management systems","Dashboards","Database and APIs"] },
    ],
  },
  process: {
    marker: "How it works", kicker: "From first brief to launch day", h2a: "A clear process", h2b: "keeps things moving.",
    steps: [
      ["Discover", "We find the sharpest version of the problem, audience, and opportunity."],
      ["Design", "We shape the visual direction and user journey around the outcome."],
      ["Build", "I turn the approved direction into a fast, responsive, production-ready experience."],
      ["Launch", "We test the details, make the handoff clear, and put the work in the world."],
    ],
  },
  stack: {
    marker: "The toolkit", h2a: "Which technology", h2b: "fits your project?",
    cols: ["Technology","Best for","Main strength"],
    rows: [
      [".NET","Large business systems and complex APIs","Strong performance, high security and excellent scalability"],
      ["Laravel","Medium sites, stores and MVPs","Fast development and clearly organised features"],
      ["Node.js","Real-time apps and concurrent services","Handles many connections at the same time with ease"],
      ["Next.js","Sites and stores that need SEO and fast loading","SSR/SSG and a fast front end"],
      ["React","Interactive interfaces, dashboards and SPA apps","Very flexible, reusable components"],
      ["WordPress","Company sites, blogs and quick content sites","Easy content management and lower starting cost"],
    ],
  },
  faq: {
    marker: "Good to know", kicker: "The short version", h2a: "Before we", h2b: "begin.",
    items: [
      ["What kind of projects do you take on?", "Websites, mobile apps and company software: online stores, KPI and management systems, and dashboards."],
      ["How much does a website cost?", "You can rent a managed website from EGP 500 per month, or buy one outright from EGP 5,000. Custom projects are quoted after a short call. All prices are on this page."],
      ["Do you handle design and development?", "Yes. I can take a project from the first content direction and wireframe through visual design, development, launch, and performance refinement."],
      ["Can you work with an existing brand?", "Absolutely. I can preserve what already works, clarify the visual language, and build a web experience that feels unmistakably yours."],
      ["How do we start?", "Send me a short message on WhatsApp. We will use a focused 20-minute call to understand the goal, audience, and best first step."],
    ] as [string, string][],
  },
  contact: { marker: "Let's make it clear", kicker: "Have a project in mind?", h2a: "Bring the brief.", h2b: "Leave with a direction.", main: "Message me on WhatsApp", call: "Book a 20-minute call", proposal: "Request a website proposal" },
};

const ar: typeof en = {
  meta: {
    title: "عمرو الطناني | متاجر وأبلكيشن لبراندك",
    description: "عمرو الطناني بيعمل متاجر أونلاين وأبلكيشنات موبايل وسوفت وير للشركات زي أنظمة KPI، من مصر.",
  },
  nav: { pricing: "الأسعار", about: "أنا مين", work: "شغلي", solutions: "بعمل إيه", process: "بنشتغل إزاي", start: "ابدأ مشروعك", toggle: "EN", toggleLabel: "التبديل للإنجليزي", back: "ارجع لفوق", menu: "القائمة", mainNav: "القائمة الرئيسية" },
  hero: {
    h1a: "متجر وأبلكيشن لبراندك…", h1b: "وسوفت وير لشركتك",
    intro: "سيستم KPI يوريك أداء فريقك بالأرقام، وأبلكيشن يمشّي شغلك من الموبايل.",
    cta1: "ابعتلي على الواتساب", cta2: "سابقة أعمال",
    caption: ["تصميم + برمجة"], side: ["معمول", "بمزاج"],
    imgAlt: "مكتب شغل عليه تصميمات واجهات",
  },
  wa: {
    general: "أهلًا يا عمرو، شفت موقعك وعايز أعرف أكتر عن…",
    pkg: (name: string, type: string) => `أهلًا يا عمرو، مهتم بباقة ${name} (${type})`,
    proposal: "أهلًا يا عمرو، عايز عرض سعر لمشروعي. ده وصف سريع:",
    call: "أهلًا يا عمرو، عايز أحجز مكالمة 20 دقيقة.",
    offer: "أهلًا يا عمرو، عايز التصميم المجاني. ده لينك صفحتي:",
    floating: "ابعتلي على الواتساب",
    demo: "أهلًا يا عمرو، عايز ديمو لأبلكيشن المقاولات",
  },
  clients: "شركات وثقت فينا",
  partners: "شركاؤنا",
  offer: { text: "🎁 ابعتلي لينك صفحتك، وأصمملك الصفحة الرئيسية لمتجرك ببلاش في 48 ساعة.", button: "ابعت لينك صفحتك" },
  statement: { marker: "رأيي", kicker: "الموقع الحلو مش مجرد شكل.", h2a: "ده أول كلام", h2b: "بينك وبين زبونك.", copy: "أحسن موقع هو اللي يخلي الناس تثق فيك بسرعة وتختارك بسهولة. وهنا التصميم والبرمجة بيشتغلوا مع بعض." },
  pricing: {
    marker: "الباقات", kicker: "عارف هتاخد إيه وبكام", h2a: "اختار باقتك.", h2b: "واعرف السعر.",
    tabsLabel: "أنواع الباقات", from: "من", perMonth: "/ شهر", mostChosen: "الأكثر اختياراً",
    choose: (name: string) => `اختار ${name}`, quote: "اطلب سعر", custom: "سعر حسب طلبك",
    money: (n: number) => `${n.toLocaleString("en-US")} ج.م`,
    yearly: (n: number) => `لو دفعت سنوي: ${n.toLocaleString("en-US")} ج.م`, twoFree: "شهرين ببلاش",
    currencyNote: "الأسعار بالجنيه المصري. السعر المخصص بنحدده بعد مكالمة قصيرة.",
    faqKicker: "أسئلة عن الباقات", faqPending: "الإجابة لسه ناقصة: ضيفها في src/i18n.ts",
    types: {
      rental: {
        label: "إيجار", short: "إيجار",
        note: "أجّر موقع جاهز وأنا بديرهولك. بتدفع كل شهر من غير مبلغ كبير في الأول.",
        terms: ["أقل مدة شهر واحد، ومفيش رسوم تأسيس. أول شهر بتدفعه بعد ما توافق على التصميم."],
        linkText: "",
        packages: [
          { name: "بورتفوليو", tagline: "شغلك على النت.", time: "كل شهر", features: ["تصميم خاص بيك", "استضافة شهرية داخلة في السعر", "دعم مستمر", "حماية SSL", "نسخ احتياطي", "مظبوط على الموبايل"] },
          { name: "متجر إلكتروني", tagline: "متجرك على النت.", time: "كل شهر", features: ["تصميم خاص بيك", "استضافة شهرية داخلة في السعر", "دعم مستمر", "حماية SSL", "نسخ احتياطي", "مظبوط على الموبايل", "+دومين", "+لوحة تحكم"] },
        ],
      },
      sale: {
        label: "مواقع", short: "شراء",
        note: "بتدفع مرة واحدة، والموقع وكوده بيبقوا ملكك.",
        terms: [pay.ar, "الاستضافة داخلة في السعر أول سنة. بعدها تقدر تكمل مع إدارة المواقع من 1,000 ج.م في الشهر."],
        linkText: "شوف إدارة المواقع",
        packages: [
          { name: "بورتفوليو", tagline: "شغلك على النت.", time: "دفعة واحدة", features: ["تصميم احترافي", "استضافة سنة", "دومين", "دعم فني", "حماية SSL"] },
          { name: "متجر إلكتروني", tagline: "متجرك على النت.", time: "دفعة واحدة", features: ["تصميم احترافي", "استضافة سنة", "دومين", "دعم فني", "حماية SSL", "+لوحة تحكم", "+نسخ احتياطي"] },
          { name: "مخصص", tagline: "متفصل على شغلك.", time: "بنحدده بعد مكالمة قصيرة", features: ["تصميم احترافي", "استضافة سنة", "دومين", "دعم فني", "حماية SSL", "لوحة تحكم", "نسخ احتياطي", "+مميزات وربط حسب طلبك", "+Backend وقواعد بيانات وAPIs", "+أنظمة حجز أو إدارة أو أنظمة خاصة"] },
        ],
      },
      mobile: {
        label: "موبايل أبلكيشن", short: "موبايل",
        note: "دفعة واحدة لأبلكيشن أندرويد وiOS.",
        terms: ["بتشوف تصميم الشاشة الرئيسية الأول. لو عجبك، بتدفع 25% مقدم والباقي عند التسليم."],
        linkText: "",
        packages: [
          { name: "أبلكيشن موبايل لبراندك", tagline: "براندك على موبايل عميلك.", time: "دفعة واحدة", features: ["أندرويد + iOS", "باسم براندك ولوجوه", "مربوط بمتجرك", "إشعارات للعملاء", "رفعه على المتاجر"], cta: "اسأل عن الأبلكيشن", wa: "أهلًا يا عمرو، مهتم بأبلكيشن موبايل لبراندي" },
        ] as Pkg[],
      },
      software: {
        label: "سوفت وير", short: "سوفت وير",
        note: "أنظمة متفصلة على طريقة شغل شركتك.",
        terms: ["بتشوف تصميم الشاشة الرئيسية الأول. لو عجبك، بتدفع 25% مقدم والباقي عند التسليم."],
        linkText: "",
        packages: [
          { name: "نظام KPI", tagline: "أداء فريقك بالأرقام.", time: "بنحدده بعد مكالمة قصيرة", features: ["مؤشرات أداء لكل موظف وقسم","لوحة متابعة للمدير","نقاط حضور وغياب","هدايا وجيف أواي للموظفين المتميزين","ترتيب الموظفين بالنقاط","طلبات الإجازات والأذونات","إشعارات للموظفين","تقارير شهرية","صلاحيات للمستخدمين","استيراد وتصدير Excel"], cta: "اطلب عرض سعر", wa: "أهلًا يا عمرو، عايز عرض سعر لنظام KPI"},
          { name: "سوفت وير مخصص", tagline: "متفصل على شغلك.", time: "بنحدده بعد مكالمة قصيرة", features: ["أنظمة إدارة: عملاء ومخازن وحسابات","لوحة تحكم وصلاحيات","قاعدة بيانات وAPIs","ربط بالأدوات اللي عندك","تدريب ودعم فني"], cta: "اطلب عرض سعر", wa: "أهلًا يا عمرو، عايز عرض سعر لسوفت وير لشركتي"},
        ] as Pkg[],
      },
      management: {
        label: "إدارة المواقع", short: "إدارة",
        note: "بدير موقعك وأصينه وأأمّنه شهر بشهر.",
        terms: [] as string[],
        linkText: "",
        packages: [
          { name: "الإدارة العادية", tagline: "موقعك يفضل شغال.", time: "كل شهر", features: ["إدارة الموقع وصيانة دورية", "لحد 10 تعديلات تصميم أو محتوى في الشهر", "دعم فني وحل المشاكل", "ملخص شهري بالشغل وحالة الموقع"] },
          { name: "الإدارة الكاملة + الاستضافة", tagline: "الاستضافة داخلة.", time: "كل شهر", features: ["إدارة الموقع وصيانة دورية", "لحد 10 تعديلات تصميم أو محتوى في الشهر", "دعم فني وحل المشاكل", "ملخص شهري بالشغل وحالة الموقع", "+إدارة الاستضافة والسيرفر", "+نسخ احتياطي تلقائي وتحديثات أمان", "+مراقبة الموقع وتنبيهات لو وقع"] },
          { name: "الإدارة المخصصة", tagline: "على مقاس موقعك.", time: "بنحددها بعد مكالمة قصيرة", features: ["كل اللي في الإدارة الكاملة + الاستضافة", "+تعديلات أكتر ورد أسرع", "+دعم الأنظمة الخاصة والربط والباك إند", "+حسب احتياجات شغلك"] },
        ],
      },
    },
    faq: [
      ["هدفع إمتى؟", pay.ar],
      ["فيه أقل مدة للإيجار؟", "أقل مدة شهر واحد، ومفيش رسوم تأسيس. وأول شهر بتدفعه بعد ما توافق على التصميم."],
      ["إيه اللي بيحصل بعد أول سنة استضافة؟", "تقدر تكمل مع إدارة المواقع من 1,000 ج.م في الشهر."],
      ["لو عايز أوقف الإيجار؟", "تقدر توقف موقعك شهر كامل، وترجعه من غير أي رسوم. مفيش رسوم لإعادة التشغيل."],
      ["الدومين بيتسجل باسمي؟", "أيوه، الدومين بيتسجل باسمك."],
    ],
  },
  about: {
    marker: "أنا مين", kicker: "اللي ورا الشغل", h2a: "أهلاً، أنا عمرو.", h2b: "مطوّر سوفت وير.",
    p1: "ببني تطبيقات وأنظمة بتسهل الشغل وتختصر الوقت وتدعم نمو المشروع.",
    p2: "كل تفصيلة ليها سبب، وكل خطوة معمولة علشان تسلم منتج قوي تقدر تعتمد عليه.",
    stats: ["مشروع اتعمل", "مجالات", "مكالمة تعارف ببلاش"], call: "20 دقيقة", alt: "صورة عمرو الطناني",
  },
  work: {
    marker: "شغلي", kicker: "شغل حقيقي", h2a: "مشاريع", h2b: "ليها هدف.", prev: "المشروع اللي قبله", next: "المشروع اللي بعده", viewAll: "شوف كل الشغل",
    browse: "اتفرج حسب المجال", choose: "اختار مجال.", tabsLabel: "تصنيفات المشاريع", open: "افتح المشروع", demo: "احجز ديمو 15 دقيقة", openAria: (t: string) => `افتح ${t}`,
    categories: { All: "الكل", "E-commerce": "متاجر", Construction: "مقاولات", Business: "شركات", Marketing: "تسويق" },
    projects: [
      { type: "رعاية صحية / Full-Stack", title: "TAJ Clinics", description: "منصة كاملة لإدارة العيادات: حجز مواعيد سهل، وواجهة تفاعلية، وسيستم متكامل ورا الكواليس." },
      { type: "مقاولات / شركات", title: "Meridian", description: "موقع شركة لمكتب هندسة معمارية، بيعرض المشاريع والخدمات وفيه نماذج استفسار تفاعلية." },
      { type: "مقاولات / شركات", title: "SAM Construction", description: "موقع WordPress لشركة مقاولات واستثمارات مصرية، بيبرز الخدمات المعمارية وسابقة الأعمال وإدارة المشاريع." },
      { type: "متاجر / أثاث", title: "Switch On", description: "متجر إلكتروني شيك ومظبوط على الموبايل لبراند أثاث، بتصميم بسيط وعرض منتجات بجودة عالية." },
      { type: "متاجر / نشر", title: "Qaro2a", description: "منظومة كاملة للنشر وبيع الكتب والبث، بتجمع بين برمجة قوية وتصميم سريع بيساعد على البيع." },
      { type: "متاجر / أحذية", title: "Sneaks", description: "متجر أحذية رياضية جريء: حركة مع السكرول، وتغيير ألوان المنتج مباشرة، وقسم الأكثر مبيعاً وتصفح بالفئات." },
      { type: "شركات / تفاعلي", title: "Apex//Nine Racing", description: "بورتفوليو سينمائي لسائق سباقات GT3 بتجربة تواصل مختلفة." },
      { type: "بورتفوليو", title: "بورتفوليو", description: "بورتفوليو سريع بيجمع مشاريع الويب، بحركات حلوة ومميزات تفاعلية." },
      { type: "بورتفوليو", title: "بورتفوليو", description: "بورتفوليو سريع بيجمع مشاريع الويب، بحركات حلوة ومميزات تفاعلية." },
      { type: "بورتفوليو", title: "بورتفوليو", description: "موقع بيعرض مشاريع المطوّر ومهاراته وخبرته بتبويبات تفاعلية." },
      { type: "واجهة إبداعية", title: "Interactive Masking", description: "دايرة بتتحرك مع الماوس أو صباعك وتكشف صورة تانية تحتها." },
      { type: "تسويق / إعلانات خارجية", title: "Display Egypt", description: "موقع WordPress لشركة إعلانات خارجية، بيعرض الحملات في الشارع والشاشات الرقمية." },
      { type: "تسويق / وكالة إبداعية", title: "Cairo Creatives", description: "موقع صفحة واحدة لوكالتي الإبداعية في القاهرة (فيديو وويب وجرافيك). مشهد ليلي متحرك لبرج القاهرة وكوبري قصر النيل مرسوم بالكود، ومعرض لشغل عملاء حقيقيين." },
      { type: "متاجر / مخبز", title: "مخبز الباز", description: "متجر أونلاين لمخبز في القاهرة الجديدة: منيو بالأسعار بالجنيه وتصنيفات، وسلة وطلب أونلاين، ومتابعة الطلب برقم الموبايل، وعنوان المخبز، مع حركة سكرول ناعمة." },
      { type: "متاجر / مخبز الحي", title: "Velloura Bakery", description: "موقع صفحة واحدة لمخبز في القاهرة بألوان زرقا وليموني: منيو الأكثر مبيعاً بالجنيه، وبطاقات طلب، ومواعيد وعنوان، وأسئلة عن الطلبات الكبيرة." },
      { type: "متاجر / أحذية رياضية", title: "Shoess", description: "متجر أحذية متصمم في القاهرة: تبديل بين 5 موديلات، وألوان، وأداة تحديد المقاس، وأسعار بالجنيه، وحركة ناعمة في كل الصفحة." },
      { type: "مقاولات / أبلكيشن موبايل", title: "أبلكيشن إدارة المواقع", description: "أبلكيشن لشركات التشطيبات والمقاولات: المشاريع ونسبة الإنجاز، وسركي العمال، وورقة المشتريات، وتنبيهات الميزانية، وتقرير للعميل، كله من الموبايل." },
      { type: "تسويق / ستوديو إبداعي", title: "Ta2m Studio", description: "موقع لستوديو إبداعي بيعمل تصوير ومونتاج وبرمجة وجرافيك: موبايل متحرك في الواجهة، وخدمات، وباكدجات، وبورتفوليو، وملعب تفاعلي، بالعربي والإنجليزي." },
    ],
  },
  testimonials: {
    marker: "رأي العملاء", kicker: "العملاء بيقولوا إيه",
    items: [
      { quote: "[TESTIMONIAL_1]", name: "", business: "" },
      { quote: "[TESTIMONIAL_2]", name: "", business: "" },
      { quote: "[TESTIMONIAL_3]", name: "", business: "" },
    ],
  },
  solutions: {
    marker: "بعمل إيه", kicker: "اختار مجالك", h2a: "طريقك", h2b: "أوضح.",
    intro: "كل شغل محتاج حاجة مختلفة. اختار مجالك وشوف هساعدك إزاي في خطوتك الجاية.",
    tracks: [
      { title: "ويب سايت", copy: "متاجر أونلاين ومواقع شركات شكلها يطمّن وسريعة. الأوردر يوصلك على الموقع والعميل تجيله رسالة على موبايله، أو يوصلك على الواتساب.", tags: ["متاجر أونلاين","مواقع شركات","أوردرات على الموقع","رسالة للعميل على موبايله","أوردرات على الواتساب","بوابات دفع","لوحة تحكم"] },
      { title: "موبايل أبلكيشن", copy: "أبلكيشن أندرويد وiOS لشغلك، باسمك ولوجوك، مربوط بالسيستم بتاعك وبيبعت إشعارات لعملائك.", tags: ["أندرويد + iOS","إشعارات","مربوط بمتجرك","رفعه على المتاجر"] },
      { title: "سوفت وير", copy: "سوفت وير متفصل على طريقة شغل شركتك: سيستم KPI يوريك أداء فريقك بالأرقام، وأنظمة إدارة للعملاء والمخازن والحسابات.", tags: ["أنظمة KPI","أنظمة إدارة","لوحات تحكم","قاعدة بيانات وAPIs"] },
    ],
  },
  process: {
    marker: "بنشتغل إزاي", kicker: "من أول كلام لحد الإطلاق", h2a: "خطوات واضحة", h2b: "عشان الشغل يمشي.",
    steps: [
      ["نفهم", "نعرف المشكلة بالظبط، وزبونك مين، والفرصة فين."],
      ["نصمم", "نحدد الشكل ورحلة الزبون على حسب النتيجة اللي عايزها."],
      ["نبرمج", "أحوّل التصميم اللي وافقت عليه لموقع أو أبلكيشن سريع وجاهز."],
      ["نطلق", "نجرّب كل التفاصيل، أسلّمك كل حاجة بوضوح، وننزل للناس."],
    ],
  },
  stack: {
    marker: "أدواتي", h2a: "أنهي تقنية", h2b: "تناسب مشروعك؟",
    cols: ["التقنية","الأنسب لـ","الميزة الرئيسية"],
    rows: [
      [".NET","الأنظمة الكبيرة والتجارية والـ APIs المعقدة","أداء قوي، أمان عالي، وقابلية توسع ممتازة"],
      ["Laravel","المواقع المتوسطة، المتاجر، والـ MVPs","سرعة تطوير عالية وتنظيم واضح للخصائص"],
      ["Node.js","التطبيقات اللحظية والخدمات المتزامنة","تعامل مرن مع اتصالات كثيرة في نفس الوقت"],
      ["Next.js","المواقع والمتاجر اللي بتحتاج SEO وسرعة تحميل","SSR/SSG وأداء سريع للواجهات"],
      ["React","واجهات تفاعلية وداشبوردات وتطبيقات SPA","مرونة عالية في بناء المكونات وإعادة استخدامها"],
      ["WordPress","مواقع الشركات والمدونات والمحتوى السريع","سهولة إدارة المحتوى وتكلفة مبدئية أقل"],
    ],
  },
  faq: {
    marker: "معلومة تهمك", kicker: "باختصار", h2a: "قبل ما", h2b: "نبدأ.",
    items: [
      ["بتشتغل على مشاريع إيه؟", "ويب سايت، وموبايل أبلكيشن، وسوفت وير للشركات: متاجر أونلاين، وأنظمة KPI وإدارة، ولوحات تحكم."],
      ["الموقع بيتكلف كام؟", "تقدر تأجّر موقع من 500 ج.م في الشهر، أو تشتريه من 5,000 ج.م. المشاريع الخاصة بنحدد سعرها بعد مكالمة قصيرة. كل الأسعار موجودة في الصفحة دي."],
      ["بتعمل التصميم والبرمجة؟", "أيوه. من أول فكرة المحتوى والرسم المبدئي لحد التصميم والبرمجة والإطلاق وتحسين السرعة."],
      ["ينفع تشتغل على براند موجود؟", "طبعاً. بحافظ على اللي ناجح، وأوضّح الشكل، وأعملك موقع شبهك بالظبط."],
      ["نبدأ إزاي؟", "ابعتلي رسالة قصيرة على الواتساب. وهنعمل مكالمة 20 دقيقة نفهم فيها هدفك وزبونك وأحسن أول خطوة."],
    ],
  },
  contact: { marker: "يلا نبدأ", kicker: "عندك مشروع في دماغك؟", h2a: "احكيلي فكرتك.", h2b: "واخرج بخطة.", main: "ابعتلي على الواتساب", call: "احجز مكالمة 20 دقيقة", proposal: "اطلب عرض سعر" },
};

export const copy = { en, ar };
