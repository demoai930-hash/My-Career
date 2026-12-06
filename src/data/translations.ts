import {Language, LocalizedText} from '../types/career';

export function pickText(text: LocalizedText | string | undefined, lang: Language): string {
  if (!text) return '';
  if (typeof text === 'string') return text;
  return text[lang] || text.en;
}

export interface UIStrings {
  appName: string;
  tagline: string;
  founderCredit: string;
  founderName: string;
  founderRole: string;
  continueBtn: string;
  skipSplash: string;
  languageLabel: string;
  searchPlaceholder: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  nav: {
    home: string;
    explore: string;
    mentor: string;
    roadmap: string;
    more: string;
  };
  quickModules: {
    after10th: string;
    after10thDesc: string;
    after12th: string;
    after12thDesc: string;
    exploreCareers: string;
    exploreCareersDesc: string;
    aiMentor: string;
    aiMentorDesc: string;
    quiz: string;
    quizDesc: string;
    myRoadmap: string;
    myRoadmapDesc: string;
    colleges: string;
    collegesDesc: string;
    scholarships: string;
    scholarshipsDesc: string;
  };
  sectionTitles: {
    allModules: string;
    popularCareers: string;
    after10thTitle: string;
    after10thSubtitle: string;
    after12thTitle: string;
    after12thSubtitle: string;
    careersTitle: string;
    careersSubtitle: string;
    mentorTitle: string;
    mentorSubtitle: string;
    quizTitle: string;
    quizSubtitle: string;
    collegesTitle: string;
    collegesSubtitle: string;
    scholarshipsTitle: string;
    scholarshipsSubtitle: string;
    roadmapTitle: string;
    roadmapSubtitle: string;
    aboutTitle: string;
    settingsTitle: string;
    privacyTitle: string;
  };
  careerDetail: {
    backToList: string;
    saveToRoadmap: string;
    savedInRoadmap: string;
    intro: string;
    eligibility: string;
    streamAfter10th: string;
    subjects11_12: string;
    requiredCourse: string;
    entranceExams: string;
    stepByStep: string;
    duration: string;
    expenses: string;
    govtJobs: string;
    privateJobs: string;
    salaryTitle: string;
    govtScaleLabel: string;
    privateRangeLabel: string;
    sourceLabel: string;
    dateLabel: string;
    sampleEstimateNotice: string;
    alternatives: string;
    officialLinks: string;
  };
  mentor: {
    askPlaceholder: string;
    send: string;
    thinking: string;
    clearChat: string;
    modeGemini: string;
    modeOffline: string;
    accuracyNotice: string;
    suggestedLabel: string;
    suggestions: string[];
  };
  quiz: {
    disclaimer: string;
    questionOf: string;
    next: string;
    previous: string;
    seeResults: string;
    retake: string;
    recommendedTitle: string;
    whyFits: string;
    viewRoadmap: string;
  };
  colleges: {
    filterState: string;
    allStates: string;
    searchCourse: string;
    admissionLabel: string;
    feesLabel: string;
    visitOfficial: string;
    sampleNotice: string;
  };
  scholarships: {
    allLevels: string;
    centralOnly: string;
    stateOnly: string;
    eligibilityLabel: string;
    benefitsLabel: string;
    applyOfficial: string;
  };
  roadmap: {
    selectedStream: string;
    noStreamYet: string;
    chooseStreamLink: string;
    savedCareers: string;
    noCareersYet: string;
    exploreCareersLink: string;
    milestonesTitle: string;
    addMilestonePlaceholder: string;
    addMilestoneBtn: string;
    stageLabel: string;
    cloudSyncTitle: string;
    cloudSyncDesc: string;
    resetData: string;
  };
  common: {
    viewDetails: string;
    officialPortal: string;
    unverifiedBanner: string;
    noResults: string;
    loading: string;
    aboutLink: string;
    settingsLink: string;
    privacyLink: string;
    adminAccessLink: string;
    all: string;
  };
}

export const UI_TRANSLATIONS: Record<Language, UIStrings> = {
  en: {
    appName: 'Career Margdarshak AI',
    tagline: 'Your Future. Your Career. Your Roadmap.',
    founderCredit: 'Developed & Founded by Somesh Agnihotri',
    founderName: 'Somesh Agnihotri',
    founderRole: 'Founder & App Developer',
    continueBtn: 'Start Exploring',
    skipSplash: 'Enter App',
    languageLabel: 'Language',
    searchPlaceholder: 'Search 20+ careers, exams (NEET, JEE, UPSC, CLAT)...',
    heroTitle: 'Clear Career Roadmaps After Class 10 & 12',
    heroSubtitle:
      'Compare streams, explore 20 verified Indian career paths, find colleges & scholarships, and ask the Career Mentor in English, Hindi, or Punjabi.',
    heroPrimaryCta: 'Explore 20 Careers',
    heroSecondaryCta: 'Take Aptitude Quiz',
    nav: {
      home: 'Home',
      explore: 'Careers',
      mentor: 'AI Mentor',
      roadmap: 'Roadmap',
      more: 'Menu',
    },
    quickModules: {
      after10th: 'After 10th Streams',
      after10thDesc: 'PCB, PCM, Commerce, Arts & Vocational guide',
      after12th: 'After 12th Explorer',
      after12thDesc: '15 career sectors across Science, Commerce & Arts',
      exploreCareers: '20 Career Roadmaps',
      exploreCareersDesc: 'Doctor, Judge, IAS, Engineer, Pilot & more',
      aiMentor: 'AI Career Mentor',
      aiMentorDesc: 'Ask questions in English, Hindi or Punjabi',
      quiz: 'Career Aptitude Quiz',
      quizDesc: 'Interest & skill-based career suggestions',
      myRoadmap: 'My Future Roadmap',
      myRoadmapDesc: 'Saved stream, careers & education milestones',
      colleges: 'College Finder',
      collegesDesc: 'Search Indian colleges by state & course',
      scholarships: 'Scholarship Finder',
      scholarshipsDesc: 'Central & State government schemes',
    },
    sectionTitles: {
      allModules: 'Guidance Modules',
      popularCareers: 'Featured Career Roadmaps',
      after10thTitle: 'After Class 10: Stream Selection',
      after10thSubtitle:
        'Understand Class 11–12 subjects, eligibility, future degrees, and advantages before locking your stream.',
      after12thTitle: 'After Class 12: Career Explorer',
      after12thSubtitle:
        'Browse 15 career domains available after 12th across India with required streams and national entrance exams.',
      careersTitle: 'Detailed Career Roadmaps',
      careersSubtitle:
        'Step-by-step pathways from Class 10 to employment with official Indian regulatory sources.',
      mentorTitle: 'Career Margdarshak AI Mentor',
      mentorSubtitle:
        'Ask any question about streams, courses, or Indian career options in your chosen language.',
      quizTitle: 'Career Aptitude & Interest Quiz',
      quizSubtitle:
        'Answer 6 short questions about your favourite subjects, skills, and work style.',
      collegesTitle: 'Indian College Finder',
      collegesSubtitle:
        'Filter universities and institutes by state and course with official admission links.',
      scholarshipsTitle: 'Scholarship Finder',
      scholarshipsSubtitle:
        'Central and State scholarships for Class 11–12 and undergraduate students in India.',
      roadmapTitle: 'My Future Roadmap',
      roadmapSubtitle:
        'Your personal career plan saved securely on this device, with cloud sync architecture ready.',
      aboutTitle: 'About Career Margdarshak AI',
      settingsTitle: 'Settings & Preferences',
      privacyTitle: 'Privacy Policy & Academic Disclaimer',
    },
    careerDetail: {
      backToList: 'All Careers',
      saveToRoadmap: 'Save to My Roadmap',
      savedInRoadmap: 'Saved in My Roadmap',
      intro: 'Career Introduction',
      eligibility: 'Eligibility Criteria',
      streamAfter10th: 'Required Stream After Class 10',
      subjects11_12: 'Subjects in Class 11 & 12',
      requiredCourse: 'Required Graduation / Professional Course',
      entranceExams: 'Entrance Examinations',
      stepByStep: 'Complete Step-by-Step Roadmap',
      duration: 'Course Duration',
      expenses: 'Estimated Education Expenses',
      govtJobs: 'Government Job Opportunities',
      privateJobs: 'Private & Independent Opportunities',
      salaryTitle: 'Salary & Pay Structure',
      govtScaleLabel: 'Government Pay Reference',
      privateRangeLabel: 'Private / Market Estimate',
      sourceLabel: 'Source',
      dateLabel: 'Reference Date',
      sampleEstimateNotice:
        'Private salary ranges & fee figures are illustrative initial estimates for guidance, not guaranteed offers. Always verify official notifications.',
      alternatives: 'Alternative Career Paths',
      officialLinks: 'Official Websites & References',
    },
    mentor: {
      askPlaceholder: 'Ask about streams, NEET, UPSC, Judge, Arts careers...',
      send: 'Ask Mentor',
      thinking: 'Preparing guidance...',
      clearChat: 'New Chat',
      modeGemini: 'Live Gemini AI Mentor',
      modeOffline: 'Verified Offline Career Guide',
      accuracyNotice:
        'Guidance only: Exam dates, age limits, and reservation rules change annually. Always verify on official websites (nta.ac.in, upsc.gov.in, nmc.org.in).',
      suggestedLabel: 'Common Student Questions',
      suggestions: [
        'Which stream should I choose after Class 10?',
        'How can I become a doctor in India?',
        'How can I become a judge after 12th?',
        'Which careers are available after Arts?',
        'Which government jobs can I apply for after 12th?',
        'What should I study after 12th PCM?',
      ],
    },
    quiz: {
      disclaimer:
        'Guidance Notice: This interactive quiz matches your interests and subject preferences to career options for exploration. It is NOT a scientific psychometric test.',
      questionOf: 'Question',
      next: 'Next Question',
      previous: 'Back',
      seeResults: 'View Suggested Careers',
      retake: 'Retake Quiz',
      recommendedTitle: 'Top Career Matches For You',
      whyFits: 'Matched Strengths',
      viewRoadmap: 'Open Career Roadmap',
    },
    colleges: {
      filterState: 'Filter by State',
      allStates: 'All States & UTs',
      searchCourse: 'Search college, city, or course (B.Tech, MBBS, BA LLB)...',
      admissionLabel: 'Admission Route',
      feesLabel: 'Indicative Fees',
      visitOfficial: 'Official Website',
      sampleNotice:
        'Sample directory entries for initial exploration. Check each university website for current-year seats, cutoffs, and fee structures.',
    },
    scholarships: {
      allLevels: 'All Schemes',
      centralOnly: 'Central Govt',
      stateOnly: 'State Govt',
      eligibilityLabel: 'Eligibility',
      benefitsLabel: 'Benefit Summary',
      applyOfficial: 'Official Application Portal',
    },
    roadmap: {
      selectedStream: 'Selected Class 11–12 Stream',
      noStreamYet: 'No stream selected yet.',
      chooseStreamLink: 'Compare Streams After 10th',
      savedCareers: 'Saved Target Careers',
      noCareersYet: 'No careers saved yet. Open any career roadmap to save it here.',
      exploreCareersLink: 'Browse 20 Career Roadmaps',
      milestonesTitle: 'Education Milestones Tracker',
      addMilestonePlaceholder: 'Add personal milestone (e.g., Fill CUET form)...',
      addMilestoneBtn: 'Add Milestone',
      stageLabel: 'Stage',
      cloudSyncTitle: 'Storage & Cloud Readiness',
      cloudSyncDesc:
        'Your roadmap is saved locally on your device. Firebase Auth & Firestore adapter is pre-configured for future cross-device login.',
      resetData: 'Reset Local Roadmap',
    },
    common: {
      viewDetails: 'View Full Roadmap',
      officialPortal: 'Official Portal',
      unverifiedBanner:
        'Note: Initial sample figures (approximate fees and private salary estimates) are marked clearly and should be verified on official government/university websites.',
      noResults: 'No matching results found. Try another keyword.',
      loading: 'Loading...',
      aboutLink: 'About & Founder',
      settingsLink: 'Settings',
      privacyLink: 'Privacy & Disclaimer',
      adminAccessLink: 'Administrator Access',
      all: 'All',
    },
  },
  hi: {
    appName: 'करियर मार्गदर्शक AI',
    tagline: 'आपका भविष्य। आपका करियर। आपका रोडमैप।',
    founderCredit: 'सोमेश अग्निहोत्री द्वारा विकसित एवं स्थापित',
    founderName: 'सोमेश अग्निहोत्री',
    founderRole: 'संस्थापक और ऐप डेवलपर',
    continueBtn: 'शुरू करें',
    skipSplash: 'ऐप खोलें',
    languageLabel: 'भाषा',
    searchPlaceholder: 'करियर, परीक्षा खोजें (NEET, JEE, UPSC, CLAT)...',
    heroTitle: '10वीं और 12वीं के बाद स्पष्ट करियर रोडमैप',
    heroSubtitle:
      'स्ट्रीम की तुलना करें, 20 भारतीय करियर रोडमैप देखें, कॉलेज और छात्रवृत्ति खोजें, और हिंदी, अंग्रेजी या पंजाबी में करियर मेंटर से पूछें।',
    heroPrimaryCta: '20 करियर देखें',
    heroSecondaryCta: 'एप्टीट्यूड क्विज़ लें',
    nav: {
      home: 'होम',
      explore: 'करियर',
      mentor: 'AI मेंटर',
      roadmap: 'रोडमैप',
      more: 'मेनू',
    },
    quickModules: {
      after10th: '10वीं के बाद स्ट्रीम',
      after10thDesc: 'PCB, PCM, कॉमर्स, आर्ट्स और वोकेशनल गाइड',
      after12th: '12वीं के बाद करियर',
      after12thDesc: 'विज्ञान, वाणिज्य और कला के 15 प्रमुख क्षेत्र',
      exploreCareers: '20 करियर रोडमैप',
      exploreCareersDesc: 'डॉक्टर, जज, IAS, इंजीनियर, पायलट आदि',
      aiMentor: 'AI करियर मेंटर',
      aiMentorDesc: 'हिंदी, अंग्रेजी या पंजाबी में सवाल पूछें',
      quiz: 'करियर एप्टीट्यूड क्विज़',
      quizDesc: 'रुचि और कौशल के आधार पर सुझाव',
      myRoadmap: 'मेरा भविष्य रोडमैप',
      myRoadmapDesc: 'सहेजी गई स्ट्रीम, करियर और लक्ष्य',
      colleges: 'कॉलेज खोजें',
      collegesDesc: 'राज्य और कोर्स के अनुसार भारतीय कॉलेज',
      scholarships: 'छात्रवृत्ति खोजें',
      scholarshipsDesc: 'केंद्र और राज्य सरकार की योजनाएं',
    },
    sectionTitles: {
      allModules: 'मार्गदर्शन मॉड्यूल',
      popularCareers: 'प्रमुख करियर रोडमैप',
      after10thTitle: 'कक्षा 10 के बाद: स्ट्रीम चयन',
      after10thSubtitle:
        'स्ट्रीम चुनने से पहले कक्षा 11–12 के विषय, पात्रता, आगे के कोर्स और लाभ समझें।',
      after12thTitle: 'कक्षा 12 के बाद: करियर एक्सप्लोरर',
      after12thSubtitle:
        'भारत में 12वीं के बाद उपलब्ध 15 करियर क्षेत्रों और प्रवेश परीक्षाओं को देखें।',
      careersTitle: 'विस्तृत करियर रोडमैप',
      careersSubtitle:
        'आधिकारिक भारतीय स्रोतों के साथ कक्षा 10 से नौकरी तक का चरण-दर-चरण मार्ग।',
      mentorTitle: 'करियर मार्गदर्शक AI मेंटर',
      mentorSubtitle:
        'अपनी चुनी हुई भाषा में स्ट्रीम, कोर्स या सरकारी परीक्षाओं के बारे में पूछें।',
      quizTitle: 'करियर रुचि और योग्यता क्विज़',
      quizSubtitle:
        'अपने पसंदीदा विषयों, कौशल और कार्यशैली पर आधारित 6 आसान प्रश्नों के उत्तर दें।',
      collegesTitle: 'भारतीय कॉलेज खोजक',
      collegesSubtitle:
        'आधिकारिक प्रवेश लिंक के साथ राज्य और कोर्स के अनुसार विश्वविद्यालय खोजें।',
      scholarshipsTitle: 'छात्रवृत्ति खोजक',
      scholarshipsSubtitle:
        'भारत में 11वीं–12वीं और स्नातक छात्रों के लिए केंद्र और राज्य छात्रवृत्तियां।',
      roadmapTitle: 'मेरा भविष्य रोडमैप',
      roadmapSubtitle:
        'आपकी व्यक्तिगत करियर योजना इस डिवाइस पर सुरक्षित सहेजी गई है।',
      aboutTitle: 'करियर मार्गदर्शक AI के बारे में',
      settingsTitle: 'सेटिंग्स और प्राथमिकताएं',
      privacyTitle: 'गोपनीयता नीति और अस्वीकरण',
    },
    careerDetail: {
      backToList: 'सभी करियर',
      saveToRoadmap: 'मेरे रोडमैप में सहेजें',
      savedInRoadmap: 'रोडमैप में सहेजा गया',
      intro: 'करियर परिचय',
      eligibility: 'पात्रता मानदंड',
      streamAfter10th: '10वीं के बाद आवश्यक स्ट्रीम',
      subjects11_12: 'कक्षा 11 और 12 के विषय',
      requiredCourse: 'आवश्यक स्नातक / व्यावसायिक कोर्स',
      entranceExams: 'प्रमुख प्रवेश परीक्षाएं',
      stepByStep: 'चरण-दर-चरण पूरा रोडमैप',
      duration: 'कोर्स की अवधि',
      expenses: 'अनुमानित शिक्षा खर्च',
      govtJobs: 'सरकारी नौकरी के अवसर',
      privateJobs: 'निजी और स्वतंत्र अवसर',
      salaryTitle: 'वेतन और पे स्केल जानकारी',
      govtScaleLabel: 'सरकारी वेतन संदर्भ',
      privateRangeLabel: 'निजी / बाज़ार अनुमान',
      sourceLabel: 'स्रोत',
      dateLabel: 'संदर्भ तिथि',
      sampleEstimateNotice:
        'निजी वेतन और शुल्क के आंकड़े केवल मार्गदर्शन के लिए अनुमानित उदाहरण हैं। सटीक जानकारी के लिए आधिकारिक वेबसाइट जांचें।',
      alternatives: 'वैकल्पिक करियर मार्ग',
      officialLinks: 'आधिकारिक वेबसाइट और संदर्भ',
    },
    mentor: {
      askPlaceholder: 'स्ट्रीम, NEET, UPSC, जज या आर्ट्स करियर के बारे में पूछें...',
      send: 'पूछें',
      thinking: 'उत्तर तैयार हो रहा है...',
      clearChat: 'नई चैट',
      modeGemini: 'लाइव Gemini AI मेंटर',
      modeOffline: 'सत्यापित ऑफ़लाइन करियर गाइड',
      accuracyNotice:
        'केवल मार्गदर्शन: परीक्षा तिथियां और नियम हर वर्ष बदलते हैं। हमेशा आधिकारिक पोर्टल (nta.ac.in, upsc.gov.in, nmc.org.in) देखें।',
      suggestedLabel: 'छात्रों के सामान्य प्रश्न',
      suggestions: [
        '10वीं के बाद मुझे कौन-सी स्ट्रीम चुननी चाहिए?',
        'भारत में डॉक्टर कैसे बनें?',
        '12वीं के बाद जज कैसे बन सकते हैं?',
        'आर्ट्स लेने के बाद कौन-से करियर विकल्प हैं?',
        '12वीं के बाद कौन-सी सरकारी नौकरियां मिल सकती हैं?',
        '12वीं PCM के बाद क्या पढ़ाई करनी चाहिए?',
      ],
    },
    quiz: {
      disclaimer:
        'सूचना: यह क्विज़ आपकी रुचि के आधार पर करियर सुझाव देता है। यह कोई वैज्ञानिक या मनोवैज्ञानिक परीक्षण नहीं है।',
      questionOf: 'प्रश्न',
      next: 'अगला प्रश्न',
      previous: 'पिछला',
      seeResults: 'सुझाए गए करियर देखें',
      retake: 'फिर से क्विज़ लें',
      recommendedTitle: 'आपके लिए उपयुक्त करियर विकल्प',
      whyFits: 'मेल खाने वाले गुण',
      viewRoadmap: 'पूरा रोडमैप देखें',
    },
    colleges: {
      filterState: 'राज्य चुनें',
      allStates: 'सभी राज्य और केंद्र शासित प्रदेश',
      searchCourse: 'कॉलेज, शहर या कोर्स खोजें (B.Tech, MBBS, BA LLB)...',
      admissionLabel: 'प्रवेश प्रक्रिया',
      feesLabel: 'अनुमानित वार्षिक शुल्क',
      visitOfficial: 'आधिकारिक वेबसाइट',
      sampleNotice:
        'यह प्रारंभिक जानकारी के लिए नमूना सूची है। सीटों और शुल्क के लिए संबंधित कॉलेज की आधिकारिक वेबसाइट देखें।',
    },
    scholarships: {
      allLevels: 'सभी योजनाएं',
      centralOnly: 'केंद्र सरकार',
      stateOnly: 'राज्य सरकार',
      eligibilityLabel: 'पात्रता',
      benefitsLabel: 'लाभ सारांश',
      applyOfficial: 'आधिकारिक आवेदन पोर्टल',
    },
    roadmap: {
      selectedStream: 'चयनित कक्षा 11–12 स्ट्रीम',
      noStreamYet: 'अभी कोई स्ट्रीम नहीं चुनी गई है।',
      chooseStreamLink: '10वीं के बाद स्ट्रीम तुलना करें',
      savedCareers: 'सहेजे गए करियर लक्ष्य',
      noCareersYet: 'अभी कोई करियर सहेजा नहीं गया है। किसी भी करियर को खोलकर सहेजें।',
      exploreCareersLink: '20 करियर रोडमैप देखें',
      milestonesTitle: 'शिक्षा लक्ष्य (माइलस्टोन) ट्रैकर',
      addMilestonePlaceholder: 'नया लक्ष्य जोड़ें (जैसे CUET फॉर्म भरना)...',
      addMilestoneBtn: 'जोड़ें',
      stageLabel: 'चरण',
      cloudSyncTitle: 'डेटा स्टोरेज और क्लाउड तैयारी',
      cloudSyncDesc:
        'आपका रोडमैप इस डिवाइस पर सहेजा जाता है। भविष्य के क्लाउड सिंक के लिए Firebase संरचना तैयार है।',
      resetData: 'लोकल रोडमैप रीसेट करें',
    },
    common: {
      viewDetails: 'रोडमैप देखें',
      officialPortal: 'आधिकारिक पोर्टल',
      unverifiedBanner:
        'नोट: प्रारंभिक नमूना आंकड़े (अनुमानित फीस व निजी वेतन) स्पष्ट रूप से चिह्नित हैं; अंतिम निर्णय से पहले आधिकारिक पोर्टल जांचें।',
      noResults: 'कोई परिणाम नहीं मिला। कृपया दूसरा शब्द आज़माएं।',
      loading: 'लोड हो रहा है...',
      aboutLink: 'परिचय और संस्थापक',
      settingsLink: 'सेटिंग्स',
      privacyLink: 'गोपनीयता और अस्वीकरण',
      adminAccessLink: 'एडमिन लॉगिन',
      all: 'सभी',
    },
  },
  pa: {
    appName: 'ਕਰੀਅਰ ਮਾਰਗਦਰਸ਼ਕ AI',
    tagline: 'ਤੁਹਾਡਾ ਭਵਿੱਖ। ਤੁਹਾਡਾ ਕਰੀਅਰ। ਤੁਹਾਡਾ ਰੋਡਮੈਪ।',
    founderCredit: 'ਸੋਮੇਸ਼ ਅਗਨੀਹੋਤਰੀ ਵੱਲੋਂ ਵਿਕਸਿਤ ਅਤੇ ਸਥਾਪਿਤ',
    founderName: 'ਸੋਮੇਸ਼ ਅਗਨੀਹੋਤਰੀ',
    founderRole: 'ਸੰਸਥਾਪਕ ਅਤੇ ਐਪ ਡਿਵੈਲਪਰ',
    continueBtn: 'ਸ਼ੁਰੂ ਕਰੋ',
    skipSplash: 'ਐਪ ਖੋਲ੍ਹੋ',
    languageLabel: 'ਭਾਸ਼ਾ',
    searchPlaceholder: 'ਕਰੀਅਰ, ਪ੍ਰੀਖਿਆ ਖੋਜੋ (NEET, JEE, UPSC, CLAT)...',
    heroTitle: '10ਵੀਂ ਅਤੇ 12ਵੀਂ ਤੋਂ ਬਾਅਦ ਸਪਸ਼ਟ ਕਰੀਅਰ ਰੋਡਮੈਪ',
    heroSubtitle:
      'ਸਟ੍ਰੀਮ ਦੀ ਤੁਲਨਾ ਕਰੋ, 20 ਭਾਰਤੀ ਕਰੀਅਰ ਮਾਰਗ ਦੇਖੋ, ਕਾਲਜ ਤੇ ਵਜ਼ੀਫ਼ੇ ਲੱਭੋ, ਅਤੇ ਪੰਜਾਬੀ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ AI ਮੈਂਟਰ ਤੋਂ ਪੁੱਛੋ।',
    heroPrimaryCta: '20 ਕਰੀਅਰ ਦੇਖੋ',
    heroSecondaryCta: 'ਐਪਟੀਟਿਊਡ ਕੁਇਜ਼ ਲਓ',
    nav: {
      home: 'ਹੋਮ',
      explore: 'ਕਰੀਅਰ',
      mentor: 'AI ਮੈਂਟਰ',
      roadmap: 'ਰੋਡਮੈਪ',
      more: 'ਮੀਨੂ',
    },
    quickModules: {
      after10th: '10ਵੀਂ ਤੋਂ ਬਾਅਦ ਸਟ੍ਰੀਮ',
      after10thDesc: 'PCB, PCM, ਕਾਮਰਸ, ਆਰਟਸ ਅਤੇ ਵੋਕੇਸ਼ਨਲ ਗਾਈਡ',
      after12th: '12ਵੀਂ ਤੋਂ ਬਾਅਦ ਕਰੀਅਰ',
      after12thDesc: 'ਵਿਗਿਆਨ, ਕਾਮਰਸ ਅਤੇ ਆਰਟਸ ਦੇ 15 ਖੇਤਰ',
      exploreCareers: '20 ਕਰੀਅਰ ਰੋਡਮੈਪ',
      exploreCareersDesc: 'ਡਾਕਟਰ, ਜੱਜ, IAS, ਇੰਜੀਨੀਅਰ, ਪਾਇਲਟ ਆਦਿ',
      aiMentor: 'AI ਕਰੀਅਰ ਮੈਂਟਰ',
      aiMentorDesc: 'ਪੰਜਾਬੀ, ਹਿੰਦੀ ਜਾਂ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ ਸਵਾਲ ਪੁੱਛੋ',
      quiz: 'ਕਰੀਅਰ ਐਪਟੀਟਿਊਡ ਕੁਇਜ਼',
      quizDesc: 'ਰੁਚੀ ਅਤੇ ਹੁਨਰ ਅਨੁਸਾਰ ਕਰੀਅਰ ਸੁਝਾਅ',
      myRoadmap: 'ਮੇਰਾ ਭਵਿੱਖ ਰੋਡਮੈਪ',
      myRoadmapDesc: 'ਸੇਵ ਕੀਤੀ ਸਟ੍ਰੀਮ, ਕਰੀਅਰ ਅਤੇ ਟੀਚੇ',
      colleges: 'ਕਾਲਜ ਖੋਜੋ',
      collegesDesc: 'ਰਾਜ ਅਤੇ ਕੋਰਸ ਮੁਤਾਬਕ ਭਾਰਤੀ ਕਾਲਜ',
      scholarships: 'ਵਜ਼ੀਫ਼ੇ (Scholarships)',
      scholarshipsDesc: 'ਕੇਂਦਰ ਅਤੇ ਰਾਜ ਸਰਕਾਰ ਦੀਆਂ ਸਕੀਮਾਂ',
    },
    sectionTitles: {
      allModules: 'ਮਾਰਗਦਰਸ਼ਨ ਮਾਡਿਊਲ',
      popularCareers: 'ਪ੍ਰਮੁੱਖ ਕਰੀਅਰ ਰੋਡਮੈਪ',
      after10thTitle: '10ਵੀਂ ਤੋਂ ਬਾਅਦ: ਸਟ੍ਰੀਮ ਚੋਣ',
      after10thSubtitle:
        'ਸਟ੍ਰੀਮ ਚੁਣਨ ਤੋਂ ਪਹਿਲਾਂ 11ਵੀਂ–12ਵੀਂ ਦੇ ਵਿਸ਼ੇ, ਯੋਗਤਾ, ਅਗਲੇ ਕੋਰਸ ਅਤੇ ਫ਼ਾਇਦੇ ਸਮਝੋ।',
      after12thTitle: '12ਵੀਂ ਤੋਂ ਬਾਅਦ: ਕਰੀਅਰ ਐਕਸਪਲੋਰਰ',
      after12thSubtitle:
        'ਭਾਰਤ ਵਿੱਚ 12ਵੀਂ ਤੋਂ ਬਾਅਦ ਉਪਲਬਧ 15 ਕਰੀਅਰ ਖੇਤਰ ਅਤੇ ਦਾਖਲਾ ਪ੍ਰੀਖਿਆਵਾਂ ਦੇਖੋ।',
      careersTitle: 'ਵਿਸਤ੍ਰਿਤ ਕਰੀਅਰ ਰੋਡਮੈਪ',
      careersSubtitle:
        'ਅਧਿਕਾਰਤ ਭਾਰਤੀ ਸਰੋਤਾਂ ਸਮੇਤ 10ਵੀਂ ਤੋਂ ਨੌਕਰੀ ਤੱਕ ਦਾ ਕਦਮ-ਦਰ-ਕਦਮ ਮਾਰਗ।',
      mentorTitle: 'ਕਰੀਅਰ ਮਾਰਗਦਰਸ਼ਕ AI ਮੈਂਟਰ',
      mentorSubtitle:
        'ਆਪਣੀ ਚੁਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਸਟ੍ਰੀਮ, ਕੋਰਸ ਜਾਂ ਸਰਕਾਰੀ ਨੌਕਰੀਆਂ ਬਾਰੇ ਪੁੱਛੋ।',
      quizTitle: 'ਕਰੀਅਰ ਰੁਚੀ ਅਤੇ ਯੋਗਤਾ ਕੁਇਜ਼',
      quizSubtitle:
        'ਆਪਣੇ ਮਨਪਸੰਦ ਵਿਸ਼ਿਆਂ, ਹੁਨਰ ਅਤੇ ਕੰਮ ਦੇ ਢੰਗ ਬਾਰੇ 6 ਸਵਾਲਾਂ ਦੇ ਜਵਾਬ ਦਿਓ।',
      collegesTitle: 'ਭਾਰਤੀ ਕਾਲਜ ਖੋਜਕ',
      collegesSubtitle:
        'ਅਧਿਕਾਰਤ ਦਾਖਲਾ ਲਿੰਕਾਂ ਸਮੇਤ ਰਾਜ ਅਤੇ ਕੋਰਸ ਅਨੁਸਾਰ ਯੂਨੀਵਰਸਿਟੀਆਂ ਲੱਭੋ।',
      scholarshipsTitle: 'ਵਜ਼ੀਫ਼ਾ ਖੋਜਕ (Scholarship Finder)',
      scholarshipsSubtitle:
        'ਭਾਰਤ ਵਿੱਚ 11ਵੀਂ–12ਵੀਂ ਅਤੇ ਗ੍ਰੈਜੂਏਸ਼ਨ ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਕੇਂਦਰ ਅਤੇ ਰਾਜ ਵਜ਼ੀਫ਼ੇ।',
      roadmapTitle: 'ਮੇਰਾ ਭਵਿੱਖ ਰੋਡਮੈਪ',
      roadmapSubtitle:
        'ਤੁਹਾਡੀ ਨਿੱਜੀ ਕਰੀਅਰ ਯੋਜਨਾ ਇਸ ਡਿਵਾਈਸ ਤੇ ਸੁਰੱਖਿਅਤ ਸੇਵ ਕੀਤੀ ਗਈ ਹੈ।',
      aboutTitle: 'ਕਰੀਅਰ ਮਾਰਗਦਰਸ਼ਕ AI ਬਾਰੇ',
      settingsTitle: 'ਸੈਟਿੰਗਜ਼ ਅਤੇ ਤਰਜੀਹਾਂ',
      privacyTitle: 'ਗੋਪਨੀਯਤਾ ਨੀਤੀ ਅਤੇ ਬੇਦਾਅਵਾ',
    },
    careerDetail: {
      backToList: 'ਸਾਰੇ ਕਰੀਅਰ',
      saveToRoadmap: 'ਮੇਰੇ ਰੋਡਮੈਪ ਵਿੱਚ ਸੇਵ ਕਰੋ',
      savedInRoadmap: 'ਰੋਡਮੈਪ ਵਿੱਚ ਸੇਵ ਹੈ',
      intro: 'ਕਰੀਅਰ ਜਾਣ-ਪਛਾਣ',
      eligibility: 'ਯੋਗਤਾ ਦੇ ਨਿਯਮ',
      streamAfter10th: '10ਵੀਂ ਤੋਂ ਬਾਅਦ ਲੋੜੀਂਦੀ ਸਟ੍ਰੀਮ',
      subjects11_12: '11ਵੀਂ ਅਤੇ 12ਵੀਂ ਦੇ ਵਿਸ਼ੇ',
      requiredCourse: 'ਲੋੜੀਂਦੀ ਡਿਗਰੀ / ਕੋਰਸ',
      entranceExams: 'ਦਾਖਲਾ ਪ੍ਰੀਖਿਆਵਾਂ',
      stepByStep: 'ਕਦਮ-ਦਰ-ਕਦਮ ਪੂਰਾ ਰੋਡਮੈਪ',
      duration: 'ਕੋਰਸ ਦੀ ਮਿਆਦ',
      expenses: 'ਅੰਦਾਜ਼ਨ ਪੜ੍ਹਾਈ ਖਰਚ',
      govtJobs: 'ਸਰਕਾਰੀ ਨੌਕਰੀ ਦੇ ਮੌਕੇ',
      privateJobs: 'ਪ੍ਰਾਈਵੇਟ ਅਤੇ ਸੁਤੰਤਰ ਮੌਕੇ',
      salaryTitle: 'ਤਨਖਾਹ ਅਤੇ ਪੇ-ਸਕੇਲ ਜਾਣਕਾਰੀ',
      govtScaleLabel: 'ਸਰਕਾਰੀ ਤਨਖਾਹ ਹਵਾਲਾ',
      privateRangeLabel: 'ਪ੍ਰਾਈਵੇਟ / ਮਾਰਕੀਟ ਅੰਦਾਜ਼ਾ',
      sourceLabel: 'ਸਰੋਤ',
      dateLabel: 'ਹਵਾਲਾ ਮਿਤੀ',
      sampleEstimateNotice:
        'ਪ੍ਰਾਈਵੇਟ ਤਨਖਾਹ ਅਤੇ ਫੀਸ ਦੇ ਅੰਕੜੇ ਸਿਰਫ਼ ਮਾਰਗਦਰਸ਼ਨ ਲਈ ਅੰਦਾਜ਼ਨ ਉਦਾਹਰਣ ਹਨ। ਪੱਕੀ ਜਾਣਕਾਰੀ ਲਈ ਅਧਿਕਾਰਤ ਵੈੱਬਸਾਈਟ ਦੇਖੋ।',
      alternatives: 'ਬਦਲਵੇਂ ਕਰੀਅਰ ਮਾਰਗ',
      officialLinks: 'ਅਧਿਕਾਰਤ ਵੈੱਬਸਾਈਟਾਂ ਅਤੇ ਹਵਾਲੇ',
    },
    mentor: {
      askPlaceholder: 'ਸਟ੍ਰੀਮ, NEET, UPSC, ਜੱਜ ਜਾਂ ਆਰਟਸ ਕਰੀਅਰ ਬਾਰੇ ਪੁੱਛੋ...',
      send: 'ਪੁੱਛੋ',
      thinking: 'ਜਵਾਬ ਤਿਆਰ ਹੋ ਰਿਹਾ ਹੈ...',
      clearChat: 'ਨਵੀਂ ਚੈਟ',
      modeGemini: 'ਲਾਈਵ Gemini AI ਮੈਂਟਰ',
      modeOffline: 'ਪ੍ਰਮਾਣਿਤ ਆਫ਼ਲਾਈਨ ਕਰੀਅਰ ਗਾਈਡ',
      accuracyNotice:
        'ਸਿਰਫ਼ ਮਾਰਗਦਰਸ਼ਨ: ਪ੍ਰੀਖਿਆ ਮਿਤੀਆਂ ਅਤੇ ਨਿਯਮ ਹਰ ਸਾਲ ਬਦਲਦੇ ਹਨ। ਹਮੇਸ਼ਾ ਅਧਿਕਾਰਤ ਵੈੱਬਸਾਈਟ (nta.ac.in, upsc.gov.in, nmc.org.in) ਦੇਖੋ।',
      suggestedLabel: 'ਵਿਦਿਆਰਥੀਆਂ ਦੇ ਆਮ ਸਵਾਲ',
      suggestions: [
        '10ਵੀਂ ਤੋਂ ਬਾਅਦ ਕਿਹੜੀ ਸਟ੍ਰੀਮ ਚੁਣਨੀ ਚਾਹੀਦੀ ਹੈ?',
        'ਭਾਰਤ ਵਿੱਚ ਡਾਕਟਰ ਕਿਵੇਂ ਬਣੀਏ?',
        '12ਵੀਂ ਤੋਂ ਬਾਅਦ ਜੱਜ ਕਿਵੇਂ ਬਣ ਸਕਦੇ ਹਾਂ?',
        'ਆਰਟਸ (Arts) ਤੋਂ ਬਾਅਦ ਕਿਹੜੇ ਕਰੀਅਰ ਹਨ?',
        '12ਵੀਂ ਤੋਂ ਬਾਅਦ ਕਿਹੜੀਆਂ ਸਰਕਾਰੀ ਨੌਕਰੀਆਂ ਹਨ?',
        '12ਵੀਂ PCM ਤੋਂ ਬਾਅਦ ਕੀ ਪੜ੍ਹਾਈ ਕਰੀਏ?',
      ],
    },
    quiz: {
      disclaimer:
        'ਸੂਚਨਾ: ਇਹ ਕੁਇਜ਼ ਤੁਹਾਡੀ ਰੁਚੀ ਅਨੁਸਾਰ ਕਰੀਅਰ ਸੁਝਾਅ ਦਿੰਦਾ ਹੈ। ਇਹ ਕੋਈ ਵਿਗਿਆਨਕ ਜਾਂ ਮਨੋਵਿਗਿਆਨਕ ਟੈਸਟ ਨਹੀਂ ਹੈ।',
      questionOf: 'ਸਵਾਲ',
      next: 'ਅਗਲਾ ਸਵਾਲ',
      previous: 'ਪਿੱਛੇ',
      seeResults: 'ਸੁਝਾਏ ਕਰੀਅਰ ਦੇਖੋ',
      retake: 'ਕੁਇਜ਼ ਦੁਬਾਰਾ ਲਓ',
      recommendedTitle: 'ਤੁਹਾਡੇ ਲਈ ਢੁੱਕਵੇਂ ਕਰੀਅਰ',
      whyFits: 'ਮੇਲ ਖਾਂਦੇ ਗੁਣ',
      viewRoadmap: 'ਪੂਰਾ ਰੋਡਮੈਪ ਦੇਖੋ',
    },
    colleges: {
      filterState: 'ਰਾਜ ਚੁਣੋ',
      allStates: 'ਸਾਰੇ ਰਾਜ ਅਤੇ ਕੇਂਦਰ ਸ਼ਾਸਤ ਪ੍ਰਦੇਸ਼',
      searchCourse: 'ਕਾਲਜ, ਸ਼ਹਿਰ ਜਾਂ ਕੋਰਸ ਖੋਜੋ (B.Tech, MBBS, BA LLB)...',
      admissionLabel: 'ਦਾਖਲਾ ਪ੍ਰਕਿਰਿਆ',
      feesLabel: 'ਅੰਦਾਜ਼ਨ ਸਾਲਾਨਾ ਫੀਸ',
      visitOfficial: 'ਅਧਿਕਾਰਤ ਵੈੱਬਸਾਈਟ',
      sampleNotice:
        'ਇਹ ਸ਼ੁਰੂਆਤੀ ਜਾਣਕਾਰੀ ਲਈ ਨਮੂਨਾ ਸੂਚੀ ਹੈ। ਸੀਟਾਂ ਅਤੇ ਫੀਸਾਂ ਲਈ ਕਾਲਜ ਦੀ ਅਧਿਕਾਰਤ ਵੈੱਬਸਾਈਟ ਦੇਖੋ।',
    },
    scholarships: {
      allLevels: 'ਸਾਰੀਆਂ ਸਕੀਮਾਂ',
      centralOnly: 'ਕੇਂਦਰ ਸਰਕਾਰ',
      stateOnly: 'ਰਾਜ ਸਰਕਾਰ',
      eligibilityLabel: 'ਯੋਗਤਾ',
      benefitsLabel: 'ਲਾਭ ਵੇਰਵਾ',
      applyOfficial: 'ਅਧਿਕਾਰਤ ਅਰਜ਼ੀ ਪੋਰਟਲ',
    },
    roadmap: {
      selectedStream: 'ਚੁਣੀ ਗਈ 11ਵੀਂ–12ਵੀਂ ਸਟ੍ਰੀਮ',
      noStreamYet: 'ਹਾਲੇ ਕੋਈ ਸਟ੍ਰੀਮ ਨਹੀਂ ਚੁਣੀ ਗਈ।',
      chooseStreamLink: '10ਵੀਂ ਤੋਂ ਬਾਅਦ ਸਟ੍ਰੀਮ ਤੁਲਨਾ ਕਰੋ',
      savedCareers: 'ਸੇਵ ਕੀਤੇ ਕਰੀਅਰ ਟੀਚੇ',
      noCareersYet: 'ਹਾਲੇ ਕੋਈ ਕਰੀਅਰ ਸੇਵ ਨਹੀਂ ਹੈ। ਕਿਸੇ ਵੀ ਕਰੀਅਰ ਨੂੰ ਖੋਲ੍ਹ ਕੇ ਸੇਵ ਕਰੋ।',
      exploreCareersLink: '20 ਕਰੀਅਰ ਰੋਡਮੈਪ ਦੇਖੋ',
      milestonesTitle: 'ਪੜ੍ਹਾਈ ਦੇ ਟੀਚੇ (Milestones)',
      addMilestonePlaceholder: 'ਨਵਾਂ ਟੀਚਾ ਸ਼ਾਮਲ ਕਰੋ (ਜਿਵੇਂ CUET ਫਾਰਮ ਭਰਨਾ)...',
      addMilestoneBtn: 'ਸ਼ਾਮਲ ਕਰੋ',
      stageLabel: 'ਪੜਾਅ',
      cloudSyncTitle: 'ਡੇਟਾ ਸਟੋਰੇਜ ਅਤੇ ਕਲਾਊਡ ਤਿਆਰੀ',
      cloudSyncDesc:
        'ਤੁਹਾਡਾ ਰੋਡਮੈਪ ਇਸ ਡਿਵਾਈਸ ਤੇ ਸੇਵ ਹੈ। ਭਵਿੱਖ ਵਿੱਚ ਕਲਾਊਡ ਸਿੰਕ ਲਈ Firebase ਢਾਂਚਾ ਤਿਆਰ ਹੈ।',
      resetData: 'ਲੋਕਲ ਰੋਡमैਪ ਰੀਸੈੱਟ ਕਰੋ',
    },
    common: {
      viewDetails: 'ਪੂਰਾ ਰੋਡਮੈਪ ਦੇਖੋ',
      officialPortal: 'ਅਧਿਕਾਰਤ ਪੋਰਟਲ',
      unverifiedBanner:
        'ਨੋਟ: ਸ਼ੁਰੂਆਤੀ ਨਮੂਨਾ ਅੰਕੜੇ (ਅੰਦਾਜ਼ਨ ਫੀਸਾਂ ਅਤੇ ਪ੍ਰਾਈਵੇਟ ਤਨਖਾਹ) ਸਪਸ਼ਟ ਦਰਸਾਏ ਗਏ ਹਨ; ਅੰਤਿਮ ਫ਼ੈਸਲੇ ਤੋਂ ਪਹਿਲਾਂ ਅਧਿਕਾਰਤ ਵੈੱਬਸਾਈਟਾਂ ਜ਼ਰੂਰ ਦੇਖੋ।',
      noResults: 'ਕੋਈ ਨਤੀਜਾ ਨਹੀਂ ਮਿਲਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਹੋਰ ਸ਼ਬਦ ਵਰਤੋ।',
      loading: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...',
      aboutLink: 'ਬਾਰੇ ਅਤੇ ਸੰਸਥਾਪਕ',
      settingsLink: 'ਸੈਟਿੰਗਜ਼',
      privacyLink: 'ਗੋਪਨੀਯਤਾ ਅਤੇ ਬੇਦਾਅਵਾ',
      adminAccessLink: 'ਐਡਮਿਨ ਲੌਗਇਨ',
      all: 'ਸਾਰੇ',
    },
  },
};
