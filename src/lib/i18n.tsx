import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { TOTAL_GAMES_COUNT, TOTAL_TOOLS_COUNT } from "./site-metrics";

export type AppLanguage = "en" | "mr" | "hi";

export const LANGUAGE_STORAGE_KEY = "toolnami-language";

export const LANGUAGE_OPTIONS: { code: AppLanguage; label: string; nativeLabel: string }[] = [
  { code: "en", label: "English", nativeLabel: "EN" },
  { code: "mr", label: "मराठी", nativeLabel: "मराठी" },
  { code: "hi", label: "हिंदी", nativeLabel: "हिंदी" },
];

export type Translations = {
  nav: {
    home: string;
    tools: string;
    games: string;
    search: string;
    about: string;
    contact: string;
    support: string;
    saved: string;
    categories: string;
    exploreAll: string;
    language: string;
    menu: string;
    closeMenu: string;
    signIn: string;
  };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    searchPlaceholder: string;
    searchButton: string;
    exploreCta: string;
    surpriseMe: string;
  };
  stats: {
    toolsLabel: string;
    gamesLabel: string;
    freeLabel: string;
    noUploadValue: string;
    noUploadLabel: string;
  };
  sections: {
    continueTitle: string;
    savedTitle: string;
    clear: string;
    manageAll: string;
    popularTitle: string;
    popularSubtitle: string;
    viewAllTools: string;
    allToolsDir: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    seeAllInCategory: string;
    trendingTitle: string;
    trendingSubtitle: string;
    aiSuiteTitle: string;
    aiSuiteSubtitle: string;
    arcadeTitle: string;
    arcadeSubtitle: string;
    openArcade: string;
    playAllGames: string;
    whyTitle: string;
    whySubtitle: string;
    trustTitle: string;
    calmBannerTitle: string;
    calmBannerBody: string;
    calmBannerCta: string;
    ctaTitle: string;
    ctaBody: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    footerSuites: string;
    footerPlatform: string;
    footerLegal: string;
    footerDisclaimerTitle: string;
    footerDisclaimerBody: string;
    footerTagline: string;
    privacy: string;
    terms: string;
  };
  why: {
    fastTitle: string;
    fastBody: string;
    privateTitle: string;
    privateBody: string;
    freeTitle: string;
    freeBody: string;
    noSignupTitle: string;
    noSignupBody: string;
  };
  badges: {
    Hot: string;
    New: string;
    Trending: string;
  };
  categories: Record<string, string>;
  pwa: {
    install: string;
    installShort: string;
    offline: string;
    iosTitle: string;
    iosSteps: string;
    close: string;
  };
  tour: {
    stepOf: string;
    skip: string;
    back: string;
    next: string;
    done: string;
    steps: { title: string; body: string }[];
  };
};

export const TRANSLATIONS: Record<AppLanguage, Translations> = {
  en: {
    nav: {
      home: "Home",
      tools: "Tools",
      games: "Games",
      search: "Search",
      about: "About",
      contact: "Contact",
      support: "Support",
      saved: "Saved",
      categories: "Categories",
      exploreAll: `Explore ${TOTAL_TOOLS_COUNT} Tools`,
      language: "Language",
      menu: "Open menu",
      closeMenu: "Close menu",
      signIn: "Sign in",
    },
    hero: {
      eyebrow: `${TOTAL_TOOLS_COUNT} free tools · Runs in your browser`,
      titleStart: "Everyday tasks, ",
      titleHighlight: "solved in seconds",
      subtitle:
        "PDF, image, text, SEO, calculators, and developer utilities in one calm, private workspace.",
      searchPlaceholder: `Search ${TOTAL_TOOLS_COUNT} tools & ${TOTAL_GAMES_COUNT} games...`,
      searchButton: "Search",
      exploreCta: `Explore All ${TOTAL_TOOLS_COUNT} Tools`,
      surpriseMe: "Surprise Me",
    },
    stats: {
      toolsLabel: "Free Tools",
      gamesLabel: "Browser Games",
      freeLabel: "Always Free",
      noUploadValue: "No Upload",
      noUploadLabel: "Runs Locally",
    },
    sections: {
      continueTitle: "Continue where you left off",
      savedTitle: "Your Favorites",
      clear: "Clear",
      manageAll: "View all",
      popularTitle: "Flagship Tools",
      popularSubtitle: "Our signature browser utilities led by Xphantor Studio.",
      viewAllTools: `View all ${TOTAL_TOOLS_COUNT} tools`,
      allToolsDir: `${TOTAL_TOOLS_COUNT} Tools`,
      categoriesTitle: "Explore by category",
      categoriesSubtitle: "Pick a shelf to preview tools instantly.",
      seeAllInCategory: "See all",
      trendingTitle: "Trending Tools",
      trendingSubtitle: "Swipe horizontally to discover fast everyday favorites.",
      aiSuiteTitle: "AI writing, code & image studio",
      aiSuiteSubtitle:
        "Generate artwork, summarize documents in English, Marathi, or Hindi, and draft code or emails.",
      arcadeTitle: "Games",
      arcadeSubtitle: "Instant browser classics with saved high scores — no downloads needed.",
      openArcade: "Open Arcade",
      playAllGames: `Play All ${TOTAL_GAMES_COUNT} Games`,
      whyTitle: "Why ToolNami?",
      whySubtitle: "Built to stay calm, fast, and respectful of your time.",
      trustTitle: "Built to be fast, calm, and private",
      calmBannerTitle: "Keep ToolNami free & ad-light",
      calmBannerBody: `No pop-ups, no deceptive ads, no sign-up walls across ${TOTAL_TOOLS_COUNT} tools and ${TOTAL_GAMES_COUNT} games.`,
      calmBannerCta: "Support via UPI",
      ctaTitle: "Everything you need, one tap away",
      ctaBody: `Browse all ${TOTAL_TOOLS_COUNT} free browser tools or install ToolNami directly on your phone.`,
      newsletterPlaceholder: "you@email.com",
      newsletterButton: "Subscribe",
      footerSuites: "Tool Suites",
      footerPlatform: "Platform",
      footerLegal: "Legal & Privacy",
      footerDisclaimerTitle: "Privacy & Utility Notice:",
      footerDisclaimerBody:
        "Core PDF, image, text, and developer tools run locally in your browser. Calculators are for informational use only.",
      footerTagline: "Fast, calm, privacy-first browser utilities.",
      privacy: "Privacy",
      terms: "Terms",
    },
    why: {
      fastTitle: "Fast",
      fastBody: "Instant results directly in your browser with zero wait queues.",
      privateTitle: "Private",
      privateBody: "Your files stay on your device — no hidden server uploads.",
      freeTitle: "Free",
      freeBody: `All ${TOTAL_TOOLS_COUNT} tools and ${TOTAL_GAMES_COUNT} games are 100% free to use.`,
      noSignupTitle: "No Signup",
      noSignupBody: "Open any tool or game immediately — no account required.",
    },
    badges: {
      Hot: "Hot",
      New: "New",
      Trending: "Trending",
    },
    categories: {
      all: "All",
      pdf: "PDF",
      image: "Image",
      text: "Text",
      developer: "Developer",
      seo: "SEO",
      calculator: "Calculators",
      utility: "Utilities",
      ai: "AI",
      games: "Games",
    },
    pwa: {
      install: "Install App",
      installShort: "Install",
      offline: "You are offline — cached tools are still available.",
      iosTitle: "Install ToolNami on iPhone / iPad",
      iosSteps: "Tap the Share icon in Safari, then choose Add to Home Screen.",
      close: "Close",
    },
    tour: {
      stepOf: "Step {current} of {total}",
      skip: "Skip",
      back: "Back",
      next: "Next",
      done: "Get started",
      steps: [
        {
          title: "Search instantly with Ctrl+K",
          body: `Press Ctrl+K (or ⌘K on Mac) anytime to jump to any of the ${TOTAL_TOOLS_COUNT} tools and ${TOTAL_GAMES_COUNT} games.`,
        },
        {
          title: "Save Your Favorites",
          body: "Tap the heart button on any tool card to pin it to Your Favorites right on the Home page.",
        },
        {
          title: "Switch theme or language",
          body: "Try the sun/moon button for a smooth theme ripple, pick English, मराठी, or हिंदी, or tap Surprise Me.",
        },
      ],
    },
  },
  mr: {
    nav: {
      home: "होम",
      tools: "टूल्स",
      games: "गेम्स",
      search: "शोध",
      about: "बद्दल",
      contact: "संपर्क",
      support: "मदत करा",
      saved: "आवडते",
      categories: "कॅटेगरी",
      exploreAll: `${TOTAL_TOOLS_COUNT} टूल्स पहा`,
      language: "भाषा",
      menu: "मेनू उघडा",
      closeMenu: "मेनू बंद करा",
      signIn: "Sign in",
    },
    hero: {
      eyebrow: `${TOTAL_TOOLS_COUNT} मोफत टूल्स · तुमच्या ब्राउझरमध्ये सुरक्षित`,
      titleStart: "रोजची ऑनलाइन कामं, ",
      titleHighlight: "काही सेकंदात पूर्ण",
      subtitle: "PDF, फोटो, मजकूर, SEO, कॅल्क्युलेटर आणि डेव्हलपर टूल्स — एकाच स्वच्छ आणि सुरक्षित ठिकाणी.",
      searchPlaceholder: `${TOTAL_TOOLS_COUNT} टूल्स आणि ${TOTAL_GAMES_COUNT} गेम्स शोधा...`,
      searchButton: "शोधा",
      exploreCta: `सर्व ${TOTAL_TOOLS_COUNT} टूल्स पहा`,
      surpriseMe: "सरप्राइज मी",
    },
    stats: {
      toolsLabel: "मोफत टूल्स",
      gamesLabel: "ब्राउझर गेम्स",
      freeLabel: "पूर्ण मोफत",
      noUploadValue: "No Upload",
      noUploadLabel: "स्थानिक ब्राउझरमध्ये",
    },
    sections: {
      continueTitle: "जिथे थांबला होता तिथून सुरू करा",
      savedTitle: "तुमची आवडती टूल्स",
      clear: "साफ करा",
      manageAll: "सर्व पहा",
      popularTitle: "Flagship टूल्स",
      popularSubtitle: "Xphantor Studio सह आमची निवडक प्रमुख टूल्स.",
      viewAllTools: `सर्व ${TOTAL_TOOLS_COUNT} टूल्स पहा`,
      allToolsDir: `${TOTAL_TOOLS_COUNT} टूल्स`,
      categoriesTitle: "कॅटेगरीनुसार शोधा",
      categoriesSubtitle: "हवी असलेली कॅटेगरी निवडा आणि टूल्स त्वरित पहा.",
      seeAllInCategory: "सर्व पहा",
      trendingTitle: "ट्रेंडिंग टूल्स",
      trendingSubtitle: "आडवं सरकवून लोकप्रिय टूल्स त्वरित पहा.",
      aiSuiteTitle: "AI लेखन, कोड आणि इमेज स्टुडिओ",
      aiSuiteSubtitle: "AI इमेजेस तयार करा, मराठी/हिंदी/इंग्रजीत सारांश काढा आणि कोड किंवा ईमेल लिहा.",
      arcadeTitle: "गेम्स",
      arcadeSubtitle: "डाऊनलोडशिवाय झटपट खेळा आणि तुमचा हाय स्कोर सेव्ह करा.",
      openArcade: "गेम्स खेळा",
      playAllGames: `Play All ${TOTAL_GAMES_COUNT} Games`,
      whyTitle: "ToolNami का?",
      whySubtitle: "वेगवान, सुरक्षित आणि त्रासमुक्त अनुभवासाठी बनवलेलं.",
      trustTitle: "वेगवान, शांत आणि पूर्णपणे सुरक्षित",
      calmBannerTitle: "ToolNami कायम मोफत आणि स्वच्छ ठेवा",
      calmBannerBody: `कोणत्याही पॉप-अप किंवा फसव्या जाहिराती नाहीत — ${TOTAL_TOOLS_COUNT} टूल्स आणि ${TOTAL_GAMES_COUNT} गेम्स पूर्ण मोफत.`,
      calmBannerCta: "UPI ने सपोर्ट करा",
      ctaTitle: "तुम्हाला हवं असलेलं प्रत्येक टूल एका टॅपवर",
      ctaBody: `सर्व ${TOTAL_TOOLS_COUNT} टूल्स वापरा किंवा ToolNami तुमच्या फोनवर ॲपसारखं install करा.`,
      newsletterPlaceholder: "tumcha@email.com",
      newsletterButton: "जोडा",
      footerSuites: "टूल कॅटेगरी",
      footerPlatform: "प्लॅटफॉर्म",
      footerLegal: "नियम आणि प्रायव्हसी",
      footerDisclaimerTitle: "प्रायव्हसी सूचना:",
      footerDisclaimerBody:
        "मुख्य PDF, इमेज, टेक्स्ट आणि डेव्हलपर टूल्स तुमच्या ब्राउझरमध्येच चालतात. कॅल्क्युलेटर फक्त माहितीसाठी आहेत.",
      footerTagline: "वेगवान, स्वच्छ आणि सुरक्षित ऑनलाइन टूल्स.",
      privacy: "Privacy",
      terms: "Terms",
    },
    why: {
      fastTitle: "Fast",
      fastBody: "कोणत्याही रांगेशिवाय थेट ब्राउझरमध्ये झटपट निकाल.",
      privateTitle: "Private",
      privateBody: "तुमच्या फाइल्स तुमच्याच डिव्हाइसवर राहतात — कुठेही अपलोड होत नाहीत.",
      freeTitle: "Free",
      freeBody: `सर्व ${TOTAL_TOOLS_COUNT} टूल्स आणि ${TOTAL_GAMES_COUNT} गेम्स १००% मोफत.`,
      noSignupTitle: "No Signup",
      noSignupBody: "खातं न उघडता कोणतंही टूल किंवा गेम लगेच वापरा.",
    },
    badges: {
      Hot: "हॉट",
      New: "नवीन",
      Trending: "ट्रेंडिंग",
    },
    categories: {
      all: "सर्व",
      pdf: "PDF",
      image: "Image",
      text: "Text",
      developer: "Developer",
      seo: "SEO",
      calculator: "Calculators",
      utility: "Utilities",
      ai: "AI",
      games: "Games",
    },
    pwa: {
      install: "ॲप Install करा",
      installShort: "Install",
      offline: "इंटरनेट बंद आहे — सेव्ह केलेली टूल्स वापरता येतील.",
      iosTitle: "iPhone / iPad वर ToolNami Install करा",
      iosSteps: "Safari मध्ये Share आयकॉनवर टॅप करा आणि Add to Home Screen निवडा.",
      close: "बंद करा",
    },
    tour: {
      stepOf: "पायरी {current} / {total}",
      skip: "वगळा",
      back: "मागे",
      next: "पुढे",
      done: "सुरू करा",
      steps: [
        {
          title: "Ctrl+K ने त्वरित शोधा",
          body: `कधीही Ctrl+K (किंवा ⌘K) दाबा आणि ${TOTAL_TOOLS_COUNT} टूल्स व ${TOTAL_GAMES_COUNT} गेम्सपैकी कोणतंही लगेच उघडा.`,
        },
        {
          title: "आवडती टूल्स जतन करा",
          body: "कोणत्याही टूल कार्डवर हृदय बटण दाबा; ते तुमच्या डिव्हाइसवर Home वर दिसतील.",
        },
        {
          title: "थीम आणि भाषा बदला",
          body: "सूर्य/चंद्र बटणाने थीम बदला, मराठी, हिंदी किंवा English निवडा किंवा Surprise Me दाबून नवं टूल पहा.",
        },
      ],
    },
  },
  hi: {
    nav: {
      home: "होम",
      tools: "टूल्स",
      games: "गेम्स",
      search: "खोजें",
      about: "परिचय",
      contact: "संपर्क",
      support: "सपोर्ट",
      saved: "पसंदीदा",
      categories: "कैटेगरी",
      exploreAll: `${TOTAL_TOOLS_COUNT} टूल्स देखें`,
      language: "भाषा",
      menu: "मेनू खोलें",
      closeMenu: "मेनू बंद करें",
      signIn: "Sign in",
    },
    hero: {
      eyebrow: `${TOTAL_TOOLS_COUNT} मुफ़्त टूल्स · आपके ब्राउज़र में सुरक्षित`,
      titleStart: "रोज़ के ऑनलाइन काम, ",
      titleHighlight: "कुछ सेकंड में हल",
      subtitle: "PDF, इमेज, टेक्स्ट, SEO, कैलकुलेटर और डेवलपर यूटिलिटीज़ — एक शांत और सुरक्षित जगह पर।",
      searchPlaceholder: `${TOTAL_TOOLS_COUNT} टूल्स और ${TOTAL_GAMES_COUNT} गेम्स खोजें...`,
      searchButton: "खोजें",
      exploreCta: `सभी ${TOTAL_TOOLS_COUNT} टूल्स देखें`,
      surpriseMe: "सरप्राइज मी",
    },
    stats: {
      toolsLabel: "मुफ़्त टूल्स",
      gamesLabel: "ब्राउज़र गेम्स",
      freeLabel: "हमेशा मुफ़्त",
      noUploadValue: "No Upload",
      noUploadLabel: "स्थानीय ब्राउज़र में",
    },
    sections: {
      continueTitle: "जहाँ छोड़ा था वहीं से शुरू करें",
      savedTitle: "आपके पसंदीदा टूल्स",
      clear: "हटाएं",
      manageAll: "सभी देखें",
      popularTitle: "Flagship टूल्स",
      popularSubtitle: "Xphantor Studio सहित हमारे प्रमुख और लोकप्रिय टूल्स।",
      viewAllTools: `सभी ${TOTAL_TOOLS_COUNT} टूल्स देखें`,
      allToolsDir: `${TOTAL_TOOLS_COUNT} टूल्स`,
      categoriesTitle: "कैटेगरी के अनुसार खोजें",
      categoriesSubtitle: "अपनी पसंद की कैटेगरी चुनें और तुरंत टूल्स देखें।",
      seeAllInCategory: "सभी देखें",
      trendingTitle: "ट्रेंडिंग टूल्स",
      trendingSubtitle: "क्षैतिज स्क्रॉल करके लोकप्रिय टूल्स देखें।",
      aiSuiteTitle: "AI लेखन, कोड और इमेज स्टूडियो",
      aiSuiteSubtitle: "AI इमेज बनाएं, हिंदी/मराठी/अंग्रेज़ी में सारांश निकालें और कोड या ईमेल लिखें।",
      arcadeTitle: "गेम्स",
      arcadeSubtitle: "बिना डाउनलोड के तुरंत खेलें और अपना हाई स्कोर सेव करें।",
      openArcade: "गेम्स खेलें",
      playAllGames: `Play All ${TOTAL_GAMES_COUNT} Games`,
      whyTitle: "ToolNami क्यों?",
      whySubtitle: "तेज़, सुरक्षित और आसान उपयोग के लिए बनाया गया।",
      trustTitle: "तेज़, शांत और पूरी तरह सुरक्षित",
      calmBannerTitle: "ToolNami को मुफ़्त और साफ़ रखें",
      calmBannerBody: `कोई पॉप-अप नहीं, कोई भ्रामक विज्ञापन नहीं — ${TOTAL_TOOLS_COUNT} टूल्स और ${TOTAL_GAMES_COUNT} गेम्स बिल्कुल मुफ़्त।`,
      calmBannerCta: "UPI से सपोर्ट करें",
      ctaTitle: "हर ज़रूरी टूल बस एक टैप दूर",
      ctaBody: `सभी ${TOTAL_TOOLS_COUNT} टूल्स इस्तेमाल करें या ToolNami को अपने फोन पर ऐप की तरह इंस्टॉल करें।`,
      newsletterPlaceholder: "aapka@email.com",
      newsletterButton: "जुड़ें",
      footerSuites: "टूल कैटेगरी",
      footerPlatform: "प्लेटफ़ॉर्म",
      footerLegal: "नियम और गोपनीयता",
      footerDisclaimerTitle: "गोपनीयता सूचना:",
      footerDisclaimerBody:
        "मुख्य PDF, इमेज, टेक्स्ट और डेवलपर टूल्स आपके ब्राउज़र में ही चलते हैं। कैलकुलेटर केवल जानकारी के लिए हैं।",
      footerTagline: "तेज़, शांत और सुरक्षित ऑनलाइन टूल्स।",
      privacy: "Privacy",
      terms: "Terms",
    },
    why: {
      fastTitle: "Fast",
      fastBody: "बिना किसी इंतज़ार के सीधे आपके ब्राउज़र में तुरंत परिणाम।",
      privateTitle: "Private",
      privateBody: "आपकी फाइलें आपके डिवाइस पर रहती हैं — कहीं अपलोड नहीं होतीं।",
      freeTitle: "Free",
      freeBody: `सभी ${TOTAL_TOOLS_COUNT} टूल्स और ${TOTAL_GAMES_COUNT} गेम्स १००% मुफ़्त।`,
      noSignupTitle: "No Signup",
      noSignupBody: "खाता बनाए बिना कोई भी टूल या गेम तुरंत इस्तेमाल करें।",
    },
    badges: {
      Hot: "हॉट",
      New: "नया",
      Trending: "ट्रेंडिंग",
    },
    categories: {
      all: "सभी",
      pdf: "PDF",
      image: "Image",
      text: "Text",
      developer: "Developer",
      seo: "SEO",
      calculator: "Calculators",
      utility: "Utilities",
      ai: "AI",
      games: "Games",
    },
    pwa: {
      install: "ऐप इंस्टॉल करें",
      installShort: "इंस्टॉल",
      offline: "आप ऑफ़लाइन हैं — सेव किए गए टूल्स उपलब्ध हैं।",
      iosTitle: "iPhone / iPad पर ToolNami इंस्टॉल करें",
      iosSteps: "Safari में Share आइकन पर टैप करें और Add to Home Screen चुनें।",
      close: "बंद करें",
    },
    tour: {
      stepOf: "चरण {current} / {total}",
      skip: "छोड़ें",
      back: "पीछे",
      next: "आगे",
      done: "शुरू करें",
      steps: [
        {
          title: "Ctrl+K से तुरंत खोजें",
          body: `किसी भी समय Ctrl+K (या ⌘K) दबाएं और ${TOTAL_TOOLS_COUNT} टूल्स व ${TOTAL_GAMES_COUNT} गेम्स में से तुरंत खोजें।`,
        },
        {
          title: "पसंदीदा टूल्स सेव करें",
          body: "किसी भी टूल कार्ड पर दिल आइकन दबाएं; वे Home पर आपके पसंदीदा में दिखेंगे।",
        },
        {
          title: "थीम और भाषा बदलें",
          body: "थीम बटन से स्मूथ बदलाव देखें, हिंदी, मराठी या English चुनें, या Surprise Me से नया टूल खोलें।",
        },
      ],
    },
  },
};

export function isValidLanguage(value: string | null | undefined): value is AppLanguage {
  return value === "en" || value === "mr" || value === "hi";
}

export function getTranslations(lang: AppLanguage): Translations {
  return TRANSLATIONS[lang] ?? TRANSLATIONS.en;
}

type LanguageContextValue = {
  lang: AppLanguage;
  setLang: (next: AppLanguage) => void;
  t: Translations;
};

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: TRANSLATIONS.en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (isValidLanguage(saved)) {
        setLangState(saved);
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const setLang = useCallback((next: AppLanguage) => {
    setLangState(next);
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: getTranslations(lang) }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
