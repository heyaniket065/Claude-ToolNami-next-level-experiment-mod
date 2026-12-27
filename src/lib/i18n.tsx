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
  appDownload: {
    badge: string;
    title: string;
    subtitle: string;
    downloadBtn: string;
    downloadShort: string;
    githubReleaseBtn: string;
    versionNote: string;
    features: {
      downloads: string;
      uploads: string;
      offline: string;
      free: string;
    };
    guideToggle: string;
    steps: string[];
  };
  tour: {
    stepOf: string;
    skip: string;
    back: string;
    next: string;
    done: string;
    steps: { title: string; body: string }[];
  };
  common: {
    platformHighlights: string;
    noMatches: string;
    clearSearch: string;
    saveToFavorites: string;
    removeFromFavorites: string;
    close: string;
    open: string;
    play: string;
  };
  userMenu: {
    signIn: string;
    accountMenu: string;
    dashboard: string;
    savedFavorites: string;
    accountSettings: string;
    logOut: string;
  };
  searchPalette: {
    title: string;
    placeholder: string;
    quickActions: string;
    gamesAction: string;
    supportAction: string;
    themeAction: string;
    surpriseAction: string;
    savedBookmarks: string;
    recentlyUsed: string;
    arcadeGames: string;
    matchingResults: string;
    popularTools: string;
    keyboardHint: string;
    noDirectMatches: string;
    noMatchHint: string;
    browseDirectory: string;
    openArcade: string;
    viewAllTools: string;
    gameTag: string;
    catLabels: Record<string, string>;
  };
  directory: {
    badge: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchButton: string;
    flagshipBadge: string;
    featuredLiveTitle: string;
    featuredLiveSubtitle: string;
    allTools: string;
    saved: string;
    loading: string;
    showingCount: string;
    inCategory: string;
    inSaved: string;
    forQuery: string;
    sortLabel: string;
    sortFeatured: string;
    sortPopular: string;
    sortAz: string;
    grid: string;
    list: string;
    loadErrorTitle: string;
    loadErrorBody: string;
    noSavedTitle: string;
    noSavedBody: string;
    noMatchTitle: string;
    noMatchBody: string;
    resetFilters: string;
    openTool: string;
    previous: string;
    next: string;
  };
  gamesPage: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    subtitle: string;
    searchPlaceholder: string;
    soundOn: string;
    soundOff: string;
    bestScores: string;
    winsLabel: string;
    matchesLabel: string;
    firstMatchHint: string;
    playChess: string;
    recentlyPlayed: string;
    quickResume: string;
    resume: string;
    allGamesBadge: string;
    sectionTitle: string;
    showingPlayable: string;
    noGamesMatch: string;
    comingNextTitle: string;
    comingNextSubtitle: string;
    queuedLabel: string;
    batchLabel: string;
    winsScore: string;
    scoreLabel: string;
    catLabels: Record<string, string>;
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
    appDownload: {
      badge: "Android App · Direct APK",
      title: "ToolNami in your pocket",
      subtitle: `Get all ${TOTAL_TOOLS_COUNT} tools and ${TOTAL_GAMES_COUNT} games inside a sleek, lightweight Android app with native downloads, camera uploads, and offline fallback.`,
      downloadBtn: "Download APK",
      downloadShort: "Get APK",
      githubReleaseBtn: "GitHub Release",
      versionNote: "Direct install from GitHub · Free · No ads",
      features: {
        downloads: "Direct PDF & image downloads",
        uploads: "Camera & file upload support",
        offline: "Pull-to-refresh & offline mode",
        free: "Lightweight, fast & privacy-first",
      },
      guideToggle: "How to install APK on Android",
      steps: [
        "Tap Download APK to save the file from GitHub Releases.",
        "Open the downloaded APK and allow 'Install unknown apps' for your browser if prompted.",
        "Tap Install and launch ToolNami from your home screen.",
      ],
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
    common: {
      platformHighlights: "Platform highlights",
      noMatches: "No matching tools found.",
      clearSearch: "Clear search",
      saveToFavorites: "Save {title} to favorites",
      removeFromFavorites: "Remove {title} from favorites",
      close: "Close",
      open: "Open",
      play: "Play",
    },
    userMenu: {
      signIn: "Sign in",
      accountMenu: "Account menu",
      dashboard: "Dashboard",
      savedFavorites: "Saved favorites",
      accountSettings: "Account settings",
      logOut: "Log out",
    },
    searchPalette: {
      title: "ToolNami Universal Command Palette",
      placeholder: `Search ${TOTAL_TOOLS_COUNT} tools & ${TOTAL_GAMES_COUNT} games...`,
      quickActions: "Quick Actions",
      gamesAction: `${TOTAL_GAMES_COUNT} Games`,
      supportAction: "Support UPI",
      themeAction: "Theme",
      surpriseAction: "Surprise Me",
      savedBookmarks: "Saved Bookmarks",
      recentlyUsed: "Recently Used",
      arcadeGames: "Arcade Games",
      matchingResults: "Matching Results",
      popularTools: "Popular Tools",
      keyboardHint: "↑↓ and Enter",
      noDirectMatches: "No direct matches for “{query}”",
      noMatchHint: "Try searching PDF, PNG, JSON, Chess, Sudoku, or browse the full directory.",
      browseDirectory: "Browse Directory",
      openArcade: `Open ${TOTAL_GAMES_COUNT}-Game Arcade`,
      viewAllTools: `View all ${TOTAL_TOOLS_COUNT} tools`,
      gameTag: "Game",
      catLabels: {
        all: "All",
        games: `Games (${TOTAL_GAMES_COUNT})`,
        pdf: "PDF",
        image: "Image",
        developer: "Dev",
        calculator: "Calc",
        text: "Text",
        seo: "SEO",
        ai: "AI",
        utility: "Utility",
      },
    },
    directory: {
      badge: `Complete Tool Directory (${TOTAL_TOOLS_COUNT} Tools)`,
      title: "Every ToolNami tool in one place",
      subtitle:
        "Search by keyword, filter by category, sort by popularity, or switch between 3D Grid and Compact List views.",
      searchPlaceholder: `Search ${TOTAL_TOOLS_COUNT} tools by name, format, or keyword…`,
      searchButton: "Search",
      flagshipBadge: "Flagship Studio",
      featuredLiveTitle: "Featured Live Tools",
      featuredLiveSubtitle: "High-demand utilities that run 100% locally in your browser.",
      allTools: "All tools",
      saved: "Saved",
      loading: "Loading tools…",
      showingCount: "Showing {count} tools",
      inCategory: "in {category}",
      inSaved: "in Saved Bookmarks",
      forQuery: "for “{query}”",
      sortLabel: "Sort:",
      sortFeatured: "Featured First",
      sortPopular: "Most Popular",
      sortAz: "Alphabetical (A–Z)",
      grid: "Grid",
      list: "List",
      loadErrorTitle: "We couldn't load the tools",
      loadErrorBody: "Please check your connection and refresh the page.",
      noSavedTitle: "No saved bookmarks yet",
      noSavedBody:
        "Click the heart icon on any tool card to bookmark your favorite utilities for instant access.",
      noMatchTitle: "No tools matched your search",
      noMatchBody: "Try a different keyword or clear the filters to browse the full directory.",
      resetFilters: "Reset filters",
      openTool: "Open Tool",
      previous: "Previous",
      next: "Next",
    },
    gamesPage: {
      badge: `ToolNami Arcade · ${TOTAL_GAMES_COUNT} Games Hub`,
      titleStart: "Instant browser games, ",
      titleHighlight: "built for quick breaks",
      subtitle:
        "Crisp strategy boards, physics arcade classics, and daily brain puzzles — all running locally in your browser with saved high scores and mobile touch controls.",
      searchPlaceholder: `Search ${TOTAL_GAMES_COUNT} games (Sudoku, Minesweeper, Chess, Snake, Math...)`,
      soundOn: "Sound On",
      soundOff: "Sound Off",
      bestScores: "Your Best Scores",
      winsLabel: "wins",
      matchesLabel: "matches",
      firstMatchHint: "Finish your first match to pin your LocalStorage records here.",
      playChess: "Play Chess →",
      recentlyPlayed: "Recently Played",
      quickResume: "Quick resume",
      resume: "Resume",
      allGamesBadge: `All ${TOTAL_GAMES_COUNT} Games · Complete Arcade`,
      sectionTitle: "Board, Arcade, Puzzle & Reflex Classics",
      showingPlayable: "Showing {count} playable games",
      noGamesMatch:
        "No playable games match that filter yet. Try switching back to All or clearing search.",
      comingNextTitle: "Coming Next · Batch 3",
      comingNextSubtitle:
        "8 more Strategy, Puzzle & Reflex games queued up — tap any card to preview rules and save to your watchlist.",
      queuedLabel: "{count} queued",
      batchLabel: "Batch {batch}",
      winsScore: "Wins",
      scoreLabel: "Score",
      catLabels: {
        all: "All Games",
        board: "Board & Strategy",
        arcade: "Arcade",
        puzzle: "Puzzle",
        reflex: "Word & Reflex",
      },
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
      signIn: "साइन इन",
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
      noUploadValue: "अपलोड नाही",
      noUploadLabel: "स्थानिक ब्राउझरमध्ये",
    },
    sections: {
      continueTitle: "जिथे थांबला होता तिथून सुरू करा",
      savedTitle: "तुमची आवडती टूल्स",
      clear: "साफ करा",
      manageAll: "सर्व पहा",
      popularTitle: "प्रमुख टूल्स",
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
      playAllGames: `सर्व ${TOTAL_GAMES_COUNT} गेम्स खेळा`,
      whyTitle: "ToolNami का?",
      whySubtitle: "वेगवान, सुरक्षित आणि त्रासमुक्त अनुभवासाठी बनवलेलं.",
      trustTitle: "वेगवान, शांत आणि पूर्णपणे सुरक्षित",
      calmBannerTitle: "ToolNami कायम मोफत आणि स्वच्छ ठेवा",
      calmBannerBody: `कोणत्याही पॉप-अप किंवा फसव्या जाहिराती नाहीत — ${TOTAL_TOOLS_COUNT} टूल्स आणि ${TOTAL_GAMES_COUNT} गेम्स पूर्ण मोफत.`,
      calmBannerCta: "UPI ने सपोर्ट करा",
      ctaTitle: "तुम्हाला हवं असलेलं प्रत्येक टूल एका टॅपवर",
      ctaBody: `सर्व ${TOTAL_TOOLS_COUNT} टूल्स वापरा किंवा ToolNami तुमच्या फोनवर ॲपसारखं इन्स्टॉल करा.`,
      newsletterPlaceholder: "tumcha@email.com",
      newsletterButton: "जोडा",
      footerSuites: "टूल कॅटेगरी",
      footerPlatform: "प्लॅटफॉर्म",
      footerLegal: "नियम आणि प्रायव्हसी",
      footerDisclaimerTitle: "प्रायव्हसी सूचना:",
      footerDisclaimerBody:
        "मुख्य PDF, इमेज, टेक्स्ट आणि डेव्हलपर टूल्स तुमच्या ब्राउझरमध्येच चालतात. कॅल्क्युलेटर फक्त माहितीसाठी आहेत.",
      footerTagline: "वेगवान, स्वच्छ आणि सुरक्षित ऑनलाइन टूल्स.",
      privacy: "गोपनीयता",
      terms: "अटी",
    },
    why: {
      fastTitle: "वेगवान",
      fastBody: "कोणत्याही रांगेशिवाय थेट ब्राउझरमध्ये झटपट निकाल.",
      privateTitle: "खाजगी",
      privateBody: "तुमच्या फाइल्स तुमच्याच डिव्हाइसवर राहतात — कुठेही अपलोड होत नाहीत.",
      freeTitle: "मोफत",
      freeBody: `सर्व ${TOTAL_TOOLS_COUNT} टूल्स आणि ${TOTAL_GAMES_COUNT} गेम्स १००% मोफत.`,
      noSignupTitle: "नोंदणी नाही",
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
      image: "फोटो",
      text: "मजकूर",
      developer: "डेव्हलपर",
      seo: "SEO",
      calculator: "कॅल्क्युलेटर",
      utility: "युटिलिटी",
      ai: "AI",
      games: "गेम्स",
    },
    pwa: {
      install: "ॲप इन्स्टॉल करा",
      installShort: "इन्स्टॉल",
      offline: "इंटरनेट बंद आहे — सेव्ह केलेली टूल्स वापरता येतील.",
      iosTitle: "iPhone / iPad वर ToolNami इन्स्टॉल करा",
      iosSteps: "Safari मध्ये Share आयकॉनवर टॅप करा आणि Add to Home Screen निवडा.",
      close: "बंद करा",
    },
    appDownload: {
      badge: "Android ॲप · थेट APK",
      title: "ToolNami आता तुमच्या खिशात",
      subtitle: `सर्व ${TOTAL_TOOLS_COUNT} टूल्स आणि ${TOTAL_GAMES_COUNT} गेम्स आता हलक्या आणि वेगवान Android ॲपमध्ये — डायरेक्ट डाउनलोड, कॅमेरा अपलोड आणि ऑफलाइन सपोर्टसह.`,
      downloadBtn: "APK डाउनलोड करा",
      downloadShort: "APK घ्या",
      githubReleaseBtn: "GitHub रिलीज",
      versionNote: "GitHub वरून थेट डाउनलोड · मोफत · जाहिरातमुक्त",
      features: {
        downloads: "थेट PDF व इमेज डाउनलोड",
        uploads: "कॅमेरा व फाइल अपलोड सपोर्ट",
        offline: "पुल-टू-रिफ्रेश आणि ऑफलाइन मोड",
        free: "हलकं, वेगवान आणि प्रायव्हसी-फर्स्ट",
      },
      guideToggle: "Android वर APK कसं इन्स्टॉल करावं",
      steps: [
        "APK डाउनलोड करा बटनावर टॅप करून GitHub वरून फाइल सेव्ह करा.",
        "डाउनलोड केलेली APK फाइल उघडा आणि विचारल्यास ब्राउझरसाठी 'Install unknown apps' ला परवानगी द्या.",
        "Install दाबा आणि होम स्क्रीनवरून ToolNami सुरू करा.",
      ],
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
          body: "सूर्य/चंद्र बटणाने थीम बदला, मराठी, हिंदी किंवा English निवडा किंवा सरप्राइज मी दाबून नवं टूल पहा.",
        },
      ],
    },
    common: {
      platformHighlights: "प्लॅटफॉर्मची वैशिष्ट्ये",
      noMatches: "जुळणारं टूल सापडलं नाही.",
      clearSearch: "शोध साफ करा",
      saveToFavorites: "{title} आवडत्यांमध्ये जतन करा",
      removeFromFavorites: "{title} आवडत्यांमधून काढा",
      close: "बंद करा",
      open: "उघडा",
      play: "खेळा",
    },
    userMenu: {
      signIn: "साइन इन",
      accountMenu: "खाते मेनू",
      dashboard: "डॅशबोर्ड",
      savedFavorites: "आवडती टूल्स",
      accountSettings: "खाते सेटिंग्ज",
      logOut: "लॉग आउट",
    },
    searchPalette: {
      title: "ToolNami शोध खिडकी",
      placeholder: `${TOTAL_TOOLS_COUNT} टूल्स आणि ${TOTAL_GAMES_COUNT} गेम्स शोधा...`,
      quickActions: "झटपट क्रिया",
      gamesAction: `${TOTAL_GAMES_COUNT} गेम्स`,
      supportAction: "UPI सपोर्ट",
      themeAction: "थीम",
      surpriseAction: "सरप्राइज मी",
      savedBookmarks: "जतन केलेले",
      recentlyUsed: "नुकतीच वापरलेली",
      arcadeGames: "गेम्स",
      matchingResults: "जुळणारे निकाल",
      popularTools: "लोकप्रिय टूल्स",
      keyboardHint: "↑↓ आणि Enter",
      noDirectMatches: "“{query}” साठी निकाल सापडले नाहीत",
      noMatchHint: "PDF, PNG, JSON, Chess किंवा Sudoku शोधून पहा.",
      browseDirectory: "सर्व टूल्स पहा",
      openArcade: `${TOTAL_GAMES_COUNT} गेम्स उघडा`,
      viewAllTools: `सर्व ${TOTAL_TOOLS_COUNT} टूल्स पहा`,
      gameTag: "गेम",
      catLabels: {
        all: "सर्व",
        games: `गेम्स (${TOTAL_GAMES_COUNT})`,
        pdf: "PDF",
        image: "फोटो",
        developer: "डेव्हलपर",
        calculator: "कॅल्क्युलेटर",
        text: "मजकूर",
        seo: "SEO",
        ai: "AI",
        utility: "युटिलिटी",
      },
    },
    directory: {
      badge: `संपूर्ण टूल्स यादी (${TOTAL_TOOLS_COUNT} टूल्स)`,
      title: "सर्व ToolNami टूल्स एकाच ठिकाणी",
      subtitle: "नावाने शोधा, कॅटेगरीनुसार निवडा, लोकप्रियतेनुसार क्रम लावा किंवा ग्रिड आणि यादी दृश्य बदला.",
      searchPlaceholder: `${TOTAL_TOOLS_COUNT} टूल्स नाव किंवा शब्दाने शोधा…`,
      searchButton: "शोधा",
      flagshipBadge: "प्रमुख स्टुडिओ",
      featuredLiveTitle: "विशेष लाइव्ह टूल्स",
      featuredLiveSubtitle: "तुमच्या ब्राउझरमध्ये १००% सुरक्षितपणे चालणारी लोकप्रिय टूल्स.",
      allTools: "सर्व टूल्स",
      saved: "आवडते",
      loading: "टूल्स लोड होत आहेत…",
      showingCount: "{count} टूल्स दिसत आहेत",
      inCategory: "{category} मध्ये",
      inSaved: "आवडत्यांमध्ये",
      forQuery: "“{query}” साठी",
      sortLabel: "क्रम:",
      sortFeatured: "प्रमुख आधी",
      sortPopular: "सर्वाधिक लोकप्रिय",
      sortAz: "अक्षरक्रमाने (A–Z)",
      grid: "ग्रिड",
      list: "यादी",
      loadErrorTitle: "टूल्स लोड होऊ शकली नाहीत",
      loadErrorBody: "कृपया इंटरनेट तपासा आणि पेज पुन्हा लोड करा.",
      noSavedTitle: "अजून आवडतं टूल नाही",
      noSavedBody: "कोणत्याही टूल कार्डवरील हृदय बटण दाबून ते इथे सेव्ह करा.",
      noMatchTitle: "शोधाला जुळणारी टूल्स नाहीत",
      noMatchBody: "दुसरा शब्द शोधा किंवा फिल्टर साफ करून सर्व टूल्स पहा.",
      resetFilters: "फिल्टर साफ करा",
      openTool: "टूल उघडा",
      previous: "मागे",
      next: "पुढे",
    },
    gamesPage: {
      badge: `ToolNami गेम्स · ${TOTAL_GAMES_COUNT} गेम्स`,
      titleStart: "झटपट ब्राउझर गेम्स, ",
      titleHighlight: "हलक्या विश्रांतीसाठी",
      subtitle: "बोर्ड, आर्केड आणि कोडी गेम्स — थेट ब्राउझरमध्ये, सेव्ह केलेल्या हाय स्कोर आणि मोबाइल कंट्रोलसह.",
      searchPlaceholder: `${TOTAL_GAMES_COUNT} गेम्स शोधा (Chess, Sudoku, Snake, Math...)`,
      soundOn: "आवाज सुरू",
      soundOff: "आवाज बंद",
      bestScores: "तुमचे सर्वोत्तम स्कोर",
      winsLabel: "विजय",
      matchesLabel: "सामन्यांपैकी",
      firstMatchHint: "तुमचा पहिला गेम पूर्ण करा आणि इथे स्कोर जतन करा.",
      playChess: "बुद्धिबळ खेळा →",
      recentlyPlayed: "नुकतेच खेळलेले",
      quickResume: "लगेच सुरू करा",
      resume: "पुन्हा खेळा",
      allGamesBadge: `सर्व ${TOTAL_GAMES_COUNT} गेम्स`,
      sectionTitle: "बोर्ड, आर्केड, कोडी आणि रिफ्लेक्स गेम्स",
      showingPlayable: "{count} गेम्स खेळण्यासाठी तयार",
      noGamesMatch: "या शोधाला जुळणारे गेम्स नाहीत. सर्व गेम्स निवडून पुन्हा पहा.",
      comingNextTitle: "लवकरच येत आहेत · बॅच 3",
      comingNextSubtitle: "अधिक स्ट्रॅटेजी आणि कोडी गेम्स लवकरच — नियम पाहण्यासाठी कार्डवर टॅप करा.",
      queuedLabel: "{count} रांगेत",
      batchLabel: "बॅच {batch}",
      winsScore: "विजय",
      scoreLabel: "स्कोर",
      catLabels: {
        all: "सर्व गेम्स",
        board: "बोर्ड आणि रणनीती",
        arcade: "आर्केड",
        puzzle: "कोडी",
        reflex: "शब्द आणि वेग",
      },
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
      signIn: "साइन इन",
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
      noUploadValue: "अपलोड नहीं",
      noUploadLabel: "स्थानीय ब्राउज़र में",
    },
    sections: {
      continueTitle: "जहाँ छोड़ा था वहीं से शुरू करें",
      savedTitle: "आपके पसंदीदा टूल्स",
      clear: "हटाएं",
      manageAll: "सभी देखें",
      popularTitle: "प्रमुख टूल्स",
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
      playAllGames: `सभी ${TOTAL_GAMES_COUNT} गेम्स खेलें`,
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
      privacy: "गोपनीयता",
      terms: "नियम",
    },
    why: {
      fastTitle: "तेज़",
      fastBody: "बिना किसी इंतज़ार के सीधे आपके ब्राउज़र में तुरंत परिणाम।",
      privateTitle: "निजी",
      privateBody: "आपकी फाइलें आपके डिवाइस पर रहती हैं — कहीं अपलोड नहीं होतीं।",
      freeTitle: "मुफ़्त",
      freeBody: `सभी ${TOTAL_TOOLS_COUNT} टूल्स और ${TOTAL_GAMES_COUNT} गेम्स १००% मुफ़्त।`,
      noSignupTitle: "साइनअप नहीं",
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
      image: "इमेज",
      text: "टेक्स्ट",
      developer: "डेवलपर",
      seo: "SEO",
      calculator: "कैलकुलेटर",
      utility: "यूटिलिटी",
      ai: "AI",
      games: "गेम्स",
    },
    pwa: {
      install: "ऐप इंस्टॉल करें",
      installShort: "इंस्टॉल",
      offline: "आप ऑफ़लाइन हैं — सेव किए गए टूल्स उपलब्ध हैं।",
      iosTitle: "iPhone / iPad पर ToolNami इंस्टॉल करें",
      iosSteps: "Safari में Share आइकन पर टैप करें और Add to Home Screen चुनें।",
      close: "बंद करें",
    },
    appDownload: {
      badge: "Android ऐप · सीधा APK",
      title: "ToolNami अब आपकी जेब में",
      subtitle: `सभी ${TOTAL_TOOLS_COUNT} टूल्स और ${TOTAL_GAMES_COUNT} गेम्स अब हल्के और तेज़ Android ऐप में — सीधे डाउनलोड, कैमरा अपलोड और ऑफ़लाइन सपोर्ट के साथ।`,
      downloadBtn: "APK डाउनलोड करें",
      downloadShort: "APK लें",
      githubReleaseBtn: "GitHub रिलीज़",
      versionNote: "GitHub से सीधा डाउनलोड · मुफ़्त · बिना विज्ञापन",
      features: {
        downloads: "सीधे PDF व इमेज डाउनलोड",
        uploads: "कैमरा व फ़ाइल अपलोड सपोर्ट",
        offline: "पुल-टू-रिफ्रेश और ऑफ़लाइन मोड",
        free: "हल्का, तेज़ और प्राइवेसी-फ़र्स्ट",
      },
      guideToggle: "Android पर APK कैसे इंस्टॉल करें",
      steps: [
        "APK डाउनलोड करें बटन पर टैप करके GitHub से फ़ाइल सेव करें।",
        "डाउनलोड की गई APK फ़ाइल खोलें और पूछने पर ब्राउज़र के लिए 'Install unknown apps' की अनुमति दें।",
        "Install पर टैप करें और होम स्क्रीन से ToolNami खोलें।",
      ],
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
          body: "थीम बटन से स्मूथ बदलाव देखें, हिंदी, मराठी या English चुनें, या सरप्राइज मी से नया टूल खोलें।",
        },
      ],
    },
    common: {
      platformHighlights: "प्लेटफ़ॉर्म की विशेषताएँ",
      noMatches: "कोई मिलता टूल नहीं मिला।",
      clearSearch: "खोज साफ़ करें",
      saveToFavorites: "{title} पसंदीदा में सहेजें",
      removeFromFavorites: "{title} पसंदीदा से हटाएं",
      close: "बंद करें",
      open: "खोलें",
      play: "खेलें",
    },
    userMenu: {
      signIn: "साइन इन",
      accountMenu: "अकाउंट मेनू",
      dashboard: "डैशबोर्ड",
      savedFavorites: "पसंदीदा टूल्स",
      accountSettings: "अकाउंट सेटिंग्स",
      logOut: "लॉग आउट",
    },
    searchPalette: {
      title: "ToolNami खोज विंडो",
      placeholder: `${TOTAL_TOOLS_COUNT} टूल्स और ${TOTAL_GAMES_COUNT} गेम्स खोजें...`,
      quickActions: "त्वरित कार्य",
      gamesAction: `${TOTAL_GAMES_COUNT} गेम्स`,
      supportAction: "UPI सपोर्ट",
      themeAction: "थीम",
      surpriseAction: "सरप्राइज मी",
      savedBookmarks: "सहेजे गए बुकमार्क",
      recentlyUsed: "हाल ही में उपयोग किए गए",
      arcadeGames: "गेम्स",
      matchingResults: "मिलते-जुलते परिणाम",
      popularTools: "लोकप्रिय टूल्स",
      keyboardHint: "↑↓ और Enter",
      noDirectMatches: "“{query}” के लिए कोई परिणाम नहीं मिला",
      noMatchHint: "PDF, PNG, JSON, Chess या Sudoku खोजकर देखें।",
      browseDirectory: "सभी टूल्स देखें",
      openArcade: `${TOTAL_GAMES_COUNT} गेम्स खोलें`,
      viewAllTools: `सभी ${TOTAL_TOOLS_COUNT} टूल्स देखें`,
      gameTag: "गेम",
      catLabels: {
        all: "सभी",
        games: `गेम्स (${TOTAL_GAMES_COUNT})`,
        pdf: "PDF",
        image: "इमेज",
        developer: "डेवलपर",
        calculator: "कैलकुलेटर",
        text: "टेक्स्ट",
        seo: "SEO",
        ai: "AI",
        utility: "यूटिलिटी",
      },
    },
    directory: {
      badge: `संपूर्ण टूल्स सूची (${TOTAL_TOOLS_COUNT} टूल्स)`,
      title: "सभी ToolNami टूल्स एक ही जगह पर",
      subtitle: "नाम से खोजें, कैटेगरी चुनें, लोकप्रियता से क्रमबद्ध करें या ग्रिड और सूची दृश्य बदलें।",
      searchPlaceholder: `${TOTAL_TOOLS_COUNT} टूल्स नाम या कीवर्ड से खोजें…`,
      searchButton: "खोजें",
      flagshipBadge: "प्रमुख स्टूडियो",
      featuredLiveTitle: "प्रमुख लाइव टूल्स",
      featuredLiveSubtitle: "आपके ब्राउज़र में १००% सुरक्षित चलने वाले लोकप्रिय टूल्स।",
      allTools: "सभी टूल्स",
      saved: "पसंदीदा",
      loading: "टूल्स लोड हो रहे हैं…",
      showingCount: "{count} टूल्स दिखा रहे हैं",
      inCategory: "{category} में",
      inSaved: "पसंदीदा में",
      forQuery: "“{query}” के लिए",
      sortLabel: "क्रम:",
      sortFeatured: "प्रमुख पहले",
      sortPopular: "सबसे लोकप्रिय",
      sortAz: "वर्णमाला क्रम (A–Z)",
      grid: "ग्रिड",
      list: "सूची",
      loadErrorTitle: "टूल्स लोड नहीं हो सके",
      loadErrorBody: "कृपया इंटरनेट जांचें और पेज रीफ्रेश करें।",
      noSavedTitle: "अभी कोई पसंदीदा टूल नहीं है",
      noSavedBody: "किसी भी टूल कार्ड पर दिल आइकन दबाकर उसे यहाँ सहेजें।",
      noMatchTitle: "आपकी खोज से कोई टूल नहीं मिला",
      noMatchBody: "कोई अन्य शब्द खोजें या फ़िल्टर हटाकर सभी टूल्स देखें।",
      resetFilters: "फ़िल्टर साफ़ करें",
      openTool: "टूल खोलें",
      previous: "पिछला",
      next: "अगला",
    },
    gamesPage: {
      badge: `ToolNami गेम्स · ${TOTAL_GAMES_COUNT} गेम्स`,
      titleStart: "तुरंत ब्राउज़र गेम्स, ",
      titleHighlight: "हल्के ब्रेक के लिए",
      subtitle: "बोर्ड, आर्केड और पहेली गेम्स — सीधे ब्राउज़र में, सहेजे गए हाई स्कोर और मोबाइल कंट्रोल के साथ।",
      searchPlaceholder: `${TOTAL_GAMES_COUNT} गेम्स खोजें (Chess, Sudoku, Snake, Math...)`,
      soundOn: "आवाज़ चालू",
      soundOff: "आवाज़ बंद",
      bestScores: "आपके सर्वश्रेष्ठ स्कोर",
      winsLabel: "जीत",
      matchesLabel: "मैच",
      firstMatchHint: "अपना पहला मैच पूरा करें और यहाँ रिकॉर्ड सहेजें।",
      playChess: "शतरंज खेलें →",
      recentlyPlayed: "हाल ही में खेले गए",
      quickResume: "तुरंत शुरू करें",
      resume: "फिर से खेलें",
      allGamesBadge: `सभी ${TOTAL_GAMES_COUNT} गेम्स`,
      sectionTitle: "बोर्ड, आर्केड, पहेली और रिफ्लेक्स गेम्स",
      showingPlayable: "{count} गेम्स खेलने के लिए उपलब्ध",
      noGamesMatch: "इस खोज से कोई गेम नहीं मिला। सभी चुनकर दोबारा देखें।",
      comingNextTitle: "जल्द आ रहे हैं · बैच 3",
      comingNextSubtitle: "और रणनीति और पहेली गेम्स जल्द — नियम देखने के लिए कार्ड पर टैप करें।",
      queuedLabel: "{count} कतार में",
      batchLabel: "बैच {batch}",
      winsScore: "जीत",
      scoreLabel: "स्कोर",
      catLabels: {
        all: "सभी गेम्स",
        board: "बोर्ड और रणनीति",
        arcade: "आर्केड",
        puzzle: "पहेली",
        reflex: "शब्द और गति",
      },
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
