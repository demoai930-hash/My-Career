import {CareerRoadmap} from '../types/career';

export const CAREERS_PART_2: CareerRoadmap[] = [
  {
    id: 'architect',
    sectorId: 'engineering',
    title: {en: 'Architect (B.Arch)', hi: 'आर्किटेक्ट (वास्तुकार)', pa: 'ਆਰਕੀਟੈਕਟ (B.Arch)'},
    shortTagline: {
      en: 'Design sustainable buildings, smart campuses, interiors, and urban spaces.',
      hi: 'टिकाऊ इमारतों, स्मार्ट परिसरों, इंटीरियर और शहरी स्थानों का डिज़ाइन।',
      pa: 'ਟਿਕਾਊ ਇਮਾਰਤਾਂ, ਸਮਾਰਟ ਕੈਂਪਸ, ਇੰਟੀਰੀਅਰ ਅਤੇ ਸ਼ਹਿਰੀ ਢਾਂਚਿਆਂ ਦਾ ਡਿਜ਼ਾਈਨ।',
    },
    introduction: {
      en: 'Registered Architects combine engineering principles, aesthetics, and environmental sustainability to plan residential, commercial, and civic structures regulated by the Council of Architecture (COA).',
      hi: 'पंजीकृत आर्किटेक्ट इंजीनियरिंग, सौंदर्यशास्त्र और पर्यावरण संतुलन को मिलाकर भवनों व शहरों का डिज़ाइन तैयार करते हैं।',
      pa: 'ਰਜਿਸਟਰਡ ਆਰਕੀਟੈਕਟ ਇੰਜੀਨੀਅਰਿੰਗ, ਕਲਾ ਅਤੇ ਵਾਤਾਵਰਣ ਸੰਤੁਲਨ ਨੂੰ ਮਿਲਾ ਕੇ ਇਮਾਰਤਾਂ ਤੇ ਸ਼ਹਿਰਾਂ ਦਾ ਡਿਜ਼ਾਈਨ ਬਣਾਉਂਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'Class 12 pass with Physics, Chemistry & Mathematics (or 10+3 Diploma with Mathematics) with minimum marks per COA norms + qualifying NATA / JEE Main Paper 2.',
      hi: 'भौतिकी, रसायन और गणित (PCM) के साथ 12वीं उत्तीर्ण + NATA / JEE Main पेपर 2 उत्तीर्ण।',
      pa: 'ਫਿਜ਼ਿਕਸ, ਕੈਮਿਸਟਰੀ ਅਤੇ ਗਣਿਤ (PCM) ਸਮੇਤ 12ਵੀਂ ਪਾਸ + NATA / JEE Main ਪੇਪਰ 2 ਪਾਸ।',
    },
    requiredStreamAfter10th: {en: 'Science Non-Medical (PCM)', hi: 'विज्ञान नॉन-मेडिकल (PCM)', pa: 'ਸਾਇੰਸ ਨਾਨ-ਮੈਡੀਕਲ (PCM)'},
    subjectsClass11And12: {
      en: 'Physics, Chemistry, Mathematics, English + Engineering Graphics / Fine Arts (helpful)',
      hi: 'भौतिकी, रसायन, गणित, अंग्रेजी + इंजीनियरिंग ग्राफिक्स / फाइन आर्ट्स',
      pa: 'ਫਿਜ਼ਿਕਸ, ਕੈਮਿਸਟਰੀ, ਗਣਿਤ, ਅੰਗਰੇਜ਼ੀ + ਇੰਜੀਨੀਅਰिंग ਗ੍ਰਾਫਿਕਸ / ਫਾਈਨ ਆਰਟਸ',
    },
    requiredCourse: {
      en: 'B.Arch (5-Year Bachelor of Architecture approved by COA)',
      hi: 'B.Arch (COA मान्यता प्राप्त 5-वर्षीय बैचलर ऑफ आर्किटेक्चर)',
      pa: 'B.Arch (COA ਮਾਨਤਾ ਪ੍ਰਾਪਤ 5-ਸਾਲਾ ਬੈਚਲਰ ਆਫ ਆਰਕੀਟੈਕਚਰ)',
    },
    entranceExams: [
      {name: 'NATA (National Aptitude Test in Architecture)', conductingBody: 'Council of Architecture (COA)', url: 'https://www.nata.in/'},
      {name: 'JEE Main Paper 2 (B.Arch / B.Plan)', conductingBody: 'NTA', url: 'https://jeemain.nta.nic.in/'},
    ],
    steps: [
      {en: 'Take PCM in Class 11–12 and practice architectural sketching, spatial reasoning & maths.', hi: '11वीं–12वीं में PCM लें और स्केचिंग व स्थानिक तर्क का अभ्यास करें।', pa: '11ਵੀਂ–12ਵੀਂ ਵਿੱਚ PCM ਲਓ ਅਤੇ ਸਕੈਚਿੰਗ ਤੇ ਗਣਿਤ ਦਾ ਅਭਿਆਸ ਕਰੋ।'},
      {en: 'Qualify NATA and/or JEE Main Paper 2 to enter NITs, SPAs, or COA-approved colleges.', hi: 'NATA या JEE Main पेपर 2 पास कर SPA, NIT या मान्यता प्राप्त कॉलेज में दाखिला लें।', pa: 'NATA ਜਾਂ JEE Main ਪੇਪਰ 2 ਪਾਸ ਕਰਕੇ SPA, NIT ਜਾਂ ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਕਾਲਜ ਚੁਣੋ।'},
      {en: 'Complete 5-year B.Arch (including practical studio training) and register with COA.', hi: '5-वर्षीय B.Arch पूरा कर काउंसिल ऑफ आर्किटेक्चर (COA) में पंजीकरण कराएं।', pa: '5-ਸਾਲਾ B.Arch ਪੂਰਾ ਕਰਕੇ ਕੌਂਸਲ ਆਫ ਆਰਕੀਟੈਕਚਰ (COA) ਵਿੱਚ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਕਰਵਾਓ।'},
    ],
    duration: {en: '5 years (B.Arch)', hi: '5 वर्ष (B.Arch)', pa: '5 ਸਾਲ (B.Arch)'},
    estimatedExpenses: {
      en: 'Govt SPAs/NITs: INR 3–8 Lakh total; Private Architecture schools: INR 8–18 Lakh (Sample estimate).',
      hi: 'सरकारी SPA/NIT: ₹3–₹8 लाख कुल; निजी कॉलेज: ₹8–₹18 लाख (अनुमानित)।',
      pa: 'ਸਰਕਾਰੀ SPA/NIT: ₹3–₹8 ਲੱਖ ਕੁੱਲ; ਪ੍ਰਾਈਵੇਟ ਕਾਲਜ: ₹8–₹18 ਲੱਖ (ਅੰਦਾਜ਼ਨ)।',
    },
    govtOpportunities: {
      en: 'CPWD, State PWD, NBCC, Municipal Corporations, Urban Development Authorities, Defence MES.',
      hi: 'CPWD, राज्य PWD, NBCC, नगर निगम, शहरी विकास प्राधिकरण व MES।',
      pa: 'CPWD, ਰਾਜ PWD, NBCC, ਨਗਰ ਨਿਗਮ, ਸ਼ਹਿਰੀ ਵਿਕਾਸ ਅਥਾਰਟੀਆਂ ਅਤੇ MES।',
    },
    privateOpportunities: {
      en: 'Architecture & Urban Design Studios, Real Estate Developers, Green Building Consultancy, Independent Practice.',
      hi: 'आर्किटेक्चर फर्म, रियल एस्टेट, ग्रीन बिल्डिंग कंसल्टेंसी व स्वतंत्र स्टूडियो।',
      pa: 'ਆਰਕੀਟੈਕਚਰ ਸਟੂਡੀਓ, ਰੀਅਲ ਅਸਟੇਟ, ਗ੍ਰੀਨ ਬਿਲਡਿੰਗ ਸਲਾਹਕਾਰ ਅਤੇ ਨਿੱਜੀ ਪ੍ਰੈਕਟਿਸ।',
    },
    salaryInfo: {
      govtScale: {
        en: 'Central Govt Assistant Architect starts at Pay Level 10 (Basic INR 56,100 + allowances)',
        hi: 'केंद्र सरकार सहायक आर्किटेक्ट: Pay Level 10 (मूल ₹56,100 + भत्ते)',
        pa: 'ਕੇਂਦਰ ਸਰਕਾਰ ਅਸਿਸਟੈਂਟ ਆਰਕੀਟੈਕਟ: Pay Level 10 (ਮੁੱਢਲੀ ₹56,100 + ਭੱਤੇ)',
      },
      privateRange: {
        en: 'Illustrative early-career studio salary: approx. INR 3.5–8 LPA; grows substantially with independent projects',
        hi: 'निजी स्टूडियो प्रारंभिक अनुमान: लगभग ₹3.5–₹8 लाख/वर्ष',
        pa: 'ਪ੍ਰਾਈਵੇਟ ਸਟੂਡੀਓ ਸ਼ੁਰੂਆਤੀ ਅੰਦਾਜ਼ਾ: ਲਗਭਗ ₹3.5–₹8 ਲੱਖ/ਸਾਲ',
      },
      source: '7th CPC CPWD Scale & Illustrative Design Industry Sample',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: true,
    },
    alternativePaths: [
      {en: 'B.Plan (Urban Planning), B.Des (Product/UI-UX/Interior Design), Civil Engineering', hi: 'B.Plan (शहरी नियोजन), B.Des (डिज़ाइन), सिविल इंजीनियरिंग', pa: 'B.Plan, B.Des (ਡਿਜ਼ਾਈਨ), ਸਿਵਲ ਇੰਜੀਨੀਅਰिंग'},
    ],
    officialWebsites: [
      {label: 'Council of Architecture (COA)', url: 'https://www.coa.gov.in/'},
      {label: 'NATA Official Portal', url: 'https://www.nata.in/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'scientist',
    sectorId: 'other-careers',
    title: {en: 'Scientist / Researcher', hi: 'वैज्ञानिक एवं शोधकर्ता (Scientist)', pa: 'ਵਿਗਿਆਨੀ ਅਤੇ ਖੋਜਕਰਤਾ'},
    shortTagline: {
      en: 'Advance space, defence, medicine, agriculture, and pure sciences in premier labs.',
      hi: 'ISRO, DRDO, CSIR, BARC और कृषि संस्थानों में वैज्ञानिक खोज और नवाचार।',
      pa: 'ISRO, DRDO, CSIR, BARC ਅਤੇ ਖੇਤੀਬਾੜੀ ਸੰਸਥਾਵਾਂ ਵਿੱਚ ਵਿਗਿਆਨਕ ਖੋਜ।',
    },
    introduction: {
      en: 'Scientists conduct fundamental and applied research in Physics, Chemistry, Biology, Space, Defence, Atomic Energy, and Agricultural Sciences across India’s national laboratories.',
      hi: 'वैज्ञानिक भारत की राष्ट्रीय प्रयोगशालाओं में अंतरिक्ष, रक्षा, परमाणु ऊर्जा, जीव विज्ञान और कृषि क्षेत्र में शोध करते हैं।',
      pa: 'ਵਿਗਿਆਨੀ ਭਾਰਤ ਦੀਆਂ ਰਾਸ਼ਟਰੀ ਲੈਬਾਂ ਵਿੱਚ ਪੁਲਾੜ, ਰੱਖਿਆ, ਪਰਮਾਣੂ ਊਰਜਾ, ਜੀਵ ਵਿਗਿਆਨ ਅਤੇ ਖੇਤੀਬਾੜੀ ਖੋਜ ਕਰਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'Class 12 Science (PCM or PCB) -> B.Sc / BS-MS / B.Tech -> M.Sc / Ph.D. for R&D scientist roles.',
      hi: '12वीं विज्ञान (PCM या PCB) -> B.Sc / BS-MS / B.Tech -> M.Sc / Ph.D.।',
      pa: '12ਵੀਂ ਸਾਇੰਸ (PCM ਜਾਂ PCB) -> B.Sc / BS-MS / B.Tech -> M.Sc / PhD।',
    },
    requiredStreamAfter10th: {en: 'Science (PCM or PCB)', hi: 'विज्ञान (PCM या PCB)', pa: 'ਸਾਇੰਸ (PCM ਜਾਂ PCB)'},
    subjectsClass11And12: {
      en: 'Physics, Chemistry + Mathematics and/or Biology, English',
      hi: 'भौतिक विज्ञान, रसायन विज्ञान + गणित और/या जीव विज्ञान, अंग्रेजी',
      pa: 'ਫਿਜ਼ਿਕਸ, ਕੈਮਿਸਟਰੀ + ਗਣਿਤ ਅਤੇ/ਜਾਂ ਬਾਇਓਲੋਜੀ, ਅੰਗਰੇਜ਼ੀ',
    },
    requiredCourse: {
      en: 'BS-MS Dual Degree (IISER/NISER), B.Sc (Research) at IISc, B.Tech, or B.Sc + M.Sc + Ph.D.',
      hi: 'BS-MS (IISER/NISER), B.Sc रिसर्च (IISc), B.Tech, या B.Sc + M.Sc + Ph.D.',
      pa: 'BS-MS (IISER/NISER), B.Sc ਖੋਜ (IISc), B.Tech, ਜਾਂ B.Sc + M.Sc + PhD',
    },
    entranceExams: [
      {name: 'IAT (IISER Aptitude Test) / NEST', conductingBody: 'IISERs / NISER-DAE', url: 'https://iiseradmission.in/'},
      {name: 'GATE / CSIR-NET / ICRB (ISRO) / BARC OCES', conductingBody: 'IITs / CSIR / ISRO / DAE', url: 'https://www.isro.gov.in/'},
    ],
    steps: [
      {en: 'Excel in Class 11–12 Science and apply for IISER IAT, NEST, JEE, or CUET-UG.', hi: '11वीं–12वीं विज्ञान में मजबूत आधार बनाकर IISER IAT, NEST या CUET दें।', pa: '11ਵੀਂ–12ਵੀਂ ਸਾਇੰਸ ਵਿੱਚ ਮਿਹਨਤ ਕਰਕੇ IISER IAT, NEST ਜਾਂ CUET ਦਿਓ।'},
      {en: 'Complete undergraduate + master/research degree and pursue summer fellowships (e.g., INSPIRE).', hi: 'स्नातक/मास्टर डिग्री के साथ ग्रीष्मकालीन शोध इंटर्नशिप करें।', pa: 'ਗ੍ਰੈਜੂਏਸ਼ਨ/ਮਾਸਟਰਜ਼ ਦੇ ਨਾਲ ਸਮਰ ਰਿਸਰਚ ਇੰਟਰਨਸ਼ਿਪ ਕਰੋ।'},
      {en: 'Qualify GATE / CSIR-NET / ISRO ICRB / DRDO RAC / ICAR ARS Scientist recruitment.', hi: 'GATE, CSIR-NET, ISRO ICRB, DRDO RAC या ICAR ARS परीक्षा उत्तीर्ण करें।', pa: 'GATE, CSIR-NET, ISRO ICRB, DRDO RAC ਜਾਂ ICAR ARS ਪ੍ਰੀਖਿਆ ਪਾਸ ਕਰੋ।'},
    ],
    duration: {en: '4–5 years (B.Tech / BS-MS) for entry Scientist-B/SC; +4–5 years for Ph.D.', hi: 'वैज्ञानिक-B/SC प्रवेश के लिए 4–5 वर्ष; Ph.D. सहित 8–10 वर्ष', pa: 'ਵਿਗਿਆਨੀ-B/SC ਲਈ 4–5 ਸਾਲ; PhD ਸਮੇਤ 8–10 ਸਾਲ'},
    estimatedExpenses: {
      en: 'IISERs/NISER/Central Universities: approx. INR 40,000–1.2 Lakh/yr; INSPIRE/DAE fellowships support many students.',
      hi: 'IISER/NISER/केंद्रीय विश्वविद्यालय: ₹40,000–₹1.2 लाख/वर्ष (कई छात्रवृत्तियां उपलब्ध)।',
      pa: 'IISER/NISER/ਕੇਂਦਰੀ ਯੂਨੀਵਰਸਿਟੀਆਂ: ₹40,000–₹1.2 ਲੱਖ/ਸਾਲ (ਕਈ ਵਜ਼ੀਫ਼ੇ ਉਪਲਬਧ)।',
    },
    govtOpportunities: {
      en: 'ISRO, DRDO, BARC (DAE), CSIR Laboratories, ICMR, ICAR Agricultural Research Service.',
      hi: 'ISRO, DRDO, BARC, CSIR प्रयोगशालाएं, ICMR और ICAR कृषि अनुसंधान सेवा।',
      pa: 'ISRO, DRDO, BARC, CSIR ਲੈਬਾਂ, ICMR ਅਤੇ ICAR ਖੇਤੀਬਾੜੀ ਖੋਜ ਸੇਵਾ।',
    },
    privateOpportunities: {
      en: 'Pharmaceutical R&D, Biotech, Aerospace, Semiconductor & AI Research Labs.',
      hi: 'फार्मा R&D, बायोटेक, एयरोस्पेस, सेमीकंडक्टर व AI शोध केंद्र।',
      pa: 'ਫਾਰਮਾ R&D, ਬਾਇਓਟੈੱਕ, ਏਅਰੋਸਪੇਸ, ਸੈਮੀਕੰਡਕਟਰ ਅਤੇ AI ਖੋਜ ਲੈਬਾਂ।',
    },
    salaryInfo: {
      govtScale: {
        en: 'ISRO Scientist/Engineer-SC & DRDO Scientist-B start at 7th CPC Pay Level 10 (Basic INR 56,100 + allowances)',
        hi: 'ISRO/DRDO वैज्ञानिक प्रारंभिक: Pay Level 10 (मूल ₹56,100 + भत्ते)',
        pa: 'ISRO/DRDO ਵਿਗਿਆਨੀ ਸ਼ੁਰੂਆਤੀ: Pay Level 10 (ਮੁੱਢਲੀ ₹56,100 + ਭੱਤੇ)',
      },
      privateRange: {
        en: 'Illustrative private R&D range: approx. INR 6–16+ LPA depending on Ph.D. & domain',
        hi: 'निजी R&D अनुमान: लगभग ₹6–₹16+ लाख/वर्ष',
        pa: 'ਪ੍ਰਾਈਵੇਟ R&D ਅੰਦਾਜ਼ਾ: ਲਗਭਗ ₹6–₹16+ ਲੱਖ/ਸਾਲ',
      },
      source: '7th CPC Scientific Cadre Pay Matrix & Illustrative R&D Sample',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: true,
    },
    alternativePaths: [
      {en: 'University Professor, Data Scientist, Science Policy Advisor, Patent Examiner', hi: 'प्रोफेसर, डेटा साइंटिस्ट, पेटेंट परीक्षक', pa: 'ਪ੍ਰੋਫੈਸਰ, ਡਾਟਾ ਸਾਇੰਟਿਸਟ, ਪੇਟੈਂਟ ਪ੍ਰੀਖਿਅਕ'},
    ],
    officialWebsites: [
      {label: 'ISRO Careers', url: 'https://www.isro.gov.in/'},
      {label: 'DRDO Recruitment (RAC)', url: 'https://rac.gov.in/'},
      {label: 'IISER Admissions', url: 'https://iiseradmission.in/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'pharmacist',
    sectorId: 'medical',
    title: {en: 'Pharmacist (B.Pharm / D.Pharm)', hi: 'फार्मासिस्ट (औषधि विशेषज्ञ)', pa: 'ਫਾਰਮਾਸਿਸਟ (B.Pharm / D.Pharm)'},
    shortTagline: {
      en: 'Manage safe medicine dispensing, clinical pharmacy, and pharmaceutical manufacturing.',
      hi: 'दवाओं के निर्माण, गुणवत्ता नियंत्रण, अस्पताल फार्मेसी और सुरक्षित वितरण की जिम्मेदारी।',
      pa: 'ਦਵਾਈਆਂ ਦੇ ਨਿਰਮਾਣ, ਗੁਣਵੱਤਾ ਜਾਂਚ, ਹਸਪਤਾਲ ਫਾਰਮੇਸੀ ਅਤੇ ਸੁਰੱਖਿਅਤ ਵੰਡ।',
    },
    introduction: {
      en: 'Registered Pharmacists regulated by the Pharmacy Council of India (PCI) work in hospital pharmacies, drug regulatory bodies, pharmaceutical manufacturing, QA/QC, and community medical stores.',
      hi: 'PCI द्वारा पंजीकृत फार्मासिस्ट सरकारी व निजी अस्पतालों, दवा निर्माण उद्योग, औषधि नियंत्रण और मेडिकल स्टोर में कार्य करते हैं।',
      pa: 'PCI ਵੱਲੋਂ ਰਜਿਸਟਰਡ ਫਾਰਮਾਸਿਸਟ ਹਸਪਤਾਲਾਂ, ਦਵਾਈ ਕੰਪਨੀਆਂ, ਡਰੱਗ ਕੰਟਰੋਲ ਅਤੇ ਮੈਡੀਕਲ ਸਟੋਰਾਂ ਵਿੱਚ ਕੰਮ ਕਰਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'Class 12 pass with Physics, Chemistry and Biology or Mathematics (PCB/PCM) from a recognized board (per PCI norms).',
      hi: 'भौतिकी, रसायन और जीव विज्ञान या गणित (PCB/PCM) के साथ 12वीं उत्तीर्ण।',
      pa: 'ਫਿਜ਼ਿਕਸ, ਕੈਮਿਸਟਰੀ ਅਤੇ ਬਾਇਓਲੋਜੀ ਜਾਂ ਗਣਿਤ (PCB/PCM) ਸਮੇਤ 12ਵੀਂ ਪਾਸ।',
    },
    requiredStreamAfter10th: {en: 'Science (PCB or PCM)', hi: 'विज्ञान (PCB या PCM)', pa: 'ਸਾਇੰਸ (PCB ਜਾਂ PCM)'},
    subjectsClass11And12: {
      en: 'Physics, Chemistry, Biology (or Mathematics), English',
      hi: 'भौतिक विज्ञान, रसायन विज्ञान, जीव विज्ञान (या गणित), अंग्रेजी',
      pa: 'ਫਿਜ਼ਿਕਸ, ਕੈਮਿਸਟਰੀ, ਬਾਇਓਲੋਜੀ (ਜਾਂ ਗਣਿਤ), ਅੰਗਰੇਜ਼ੀ',
    },
    requiredCourse: {
      en: 'B.Pharm (4 years) or D.Pharm (2 years) or Pharm.D (6 years) from a PCI-approved institution',
      hi: 'PCI मान्यता प्राप्त संस्थान से B.Pharm (4 वर्ष) या D.Pharm (2 वर्ष) या Pharm.D',
      pa: 'PCI ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਕਾਲਜ ਤੋਂ B.Pharm (4 ਸਾਲ) ਜਾਂ D.Pharm (2 ਸਾਲ)',
    },
    entranceExams: [
      {name: 'CUET-UG / State Pharmacy CETs (MHT-CET, WBJEE, PU-CET)', conductingBody: 'NTA / State Boards', url: 'https://www.pci.nic.in/'},
      {name: 'GPAT (Post-B.Pharm for M.Pharm)', conductingBody: 'NBEMS / NTA', url: 'https://natboard.edu.in/'},
    ],
    steps: [
      {en: 'Complete Class 12 with PCB or PCM and verify the college has active PCI approval.', hi: '12वीं PCB/PCM से करें और प्रवेश से पहले कॉलेज की PCI मान्यता जांचें।', pa: '12ਵੀਂ PCB/PCM ਨਾਲ ਕਰੋ ਅਤੇ ਕਾਲਜ ਦੀ PCI ਮਾਨਤਾ ਜ਼ਰੂਰ ਜਾਂਚੋ।'},
      {en: 'Complete D.Pharm (2 yrs) or B.Pharm (4 yrs) with hospital/industrial training.', hi: 'D.Pharm या B.Pharm और अनिवार्य प्रशिक्षण पूरा करें।', pa: 'D.Pharm ਜਾਂ B.Pharm ਅਤੇ ਲਾਜ਼ਮੀ ਸਿਖਲਾਈ ਪੂਰੀ ਕਰੋ।'},
      {en: 'Register with your State Pharmacy Council to practice or apply for Drug Inspector / Hospital Pharmacist posts.', hi: 'राज्य फार्मेसी काउंसिल में पंजीकरण कराकर प्रैक्टिस या सरकारी भर्ती परीक्षा दें।', pa: 'ਰਾਜ ਫਾਰਮੇਸੀ ਕੌਂਸਲ ਵਿੱਚ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਕਰਵਾ ਕੇ ਨੌਕਰੀ ਜਾਂ ਨਿੱਜੀ ਪ੍ਰੈਕਟਿਸ ਕਰੋ।'},
    ],
    duration: {en: '2 years (D.Pharm) or 4 years (B.Pharm)', hi: '2 वर्ष (D.Pharm) या 4 वर्ष (B.Pharm)', pa: '2 ਸਾਲ (D.Pharm) ਜਾਂ 4 ਸਾਲ (B.Pharm)'},
    estimatedExpenses: {
      en: 'Govt Pharmacy colleges: INR 40,000–1.8 Lakh total; Private: INR 3–6 Lakh total (Sample estimate).',
      hi: 'सरकारी कॉलेज: ₹40,000–₹1.8 लाख; निजी: ₹3–₹6 लाख कुल (अनुमानित)।',
      pa: 'ਸਰਕਾਰੀ ਕਾਲਜ: ₹40,000–₹1.8 ਲੱਖ; ਪ੍ਰਾਈਵੇਟ: ₹3–₹6 ਲੱਖ ਕੁੱਲ (ਅੰਦਾਜ਼ਨ)।',
    },
    govtOpportunities: {
      en: 'Govt Hospital Pharmacist (AIIMS, ESIC, Railways, State Health), Drug Inspector (State PSC / UPSC CDSCO), Armed Forces Pharmacist.',
      hi: 'सरकारी अस्पताल फार्मासिस्ट (AIIMS, रेलवे, ESIC), ड्रग इंस्पेक्टर, सेना फार्मेसी।',
      pa: 'ਸਰਕਾਰੀ ਹਸਪਤਾਲ ਫਾਰਮਾਸਿਸਟ (AIIMS, ਰੇਲਵੇ, ESIC), ਡਰੱਗ ਇੰਸਪੈਕਟਰ।',
    },
    privateOpportunities: {
      en: 'Pharma R&D, Production, QA/QC, Pharmacovigilance, Clinical Trials, Licensed Retail/Wholesale Pharmacy.',
      hi: 'फार्मा उत्पादन, QA/QC, क्लिनिकल ट्रायल, मेडिकल स्टोर/डिस्ट्रीब्यूशन व्यवसाय।',
      pa: 'ਫਾਰਮਾ ਉਤਪਾਦਨ, QA/QC, ਕਲੀਨਿਕਲ ਟ੍ਰਾਇਲ ਅਤੇ ਲਾਇਸੈਂਸਸ਼ੁਦਾ ਮੈਡੀਕਲ ਸਟੋਰ।',
    },
    salaryInfo: {
      govtScale: {
        en: 'Central Govt Pharmacist starts at Pay Level 5 (Basic INR 29,200); Drug Inspector at Level 7–8 (Basic INR 44,900–47,600)',
        hi: 'सरकारी फार्मासिस्ट: Pay Level 5 (मूल ₹29,200); ड्रग इंस्पेक्टर: Level 7–8 (₹44,900+)',
        pa: 'ਸਰਕਾਰੀ ਫਾਰਮਾਸਿਸਟ: Pay Level 5 (ਮੁੱਢਲੀ ₹29,200); ਡਰੱਗ ਇੰਸਪੈਕਟਰ: Level 7–8',
      },
      privateRange: {
        en: 'Illustrative private pharma entry: approx. INR 2.5–6 LPA; M.Pharm/R&D higher',
        hi: 'निजी फार्मा प्रारंभिक अनुमान: लगभग ₹2.5–₹6 लाख/वर्ष',
        pa: 'ਪ੍ਰਾਈਵੇਟ ਫਾਰਮਾ ਸ਼ੁਰੂਆਤੀ ਅੰਦਾਜ਼ਾ: ਲਗਭਗ ₹2.5–₹6 ਲੱਖ/ਸਾਲ',
      },
      source: '7th CPC Healthcare Cadre & Illustrative Pharma Sample',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: true,
    },
    alternativePaths: [
      {en: 'Clinical Research, MBA Pharma Management, Medical Coding, Biotech', hi: 'क्लिनिकल रिसर्च, फार्मा MBA, मेडिकल कोडिंग', pa: 'ਕਲੀਨਿਕਲ ਰਿਸਰਚ, ਫਾਰਮਾ MBA, ਮੈਡੀਕਲ ਕੋਡਿੰਗ'},
    ],
    officialWebsites: [
      {label: 'Pharmacy Council of India (PCI)', url: 'https://www.pci.nic.in/'},
      {label: 'CDSCO India', url: 'https://cdsco.gov.in/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'software-developer',
    sectorId: 'computer-science',
    title: {en: 'Software Developer', hi: 'सॉफ्टवेयर डेवलपर', pa: 'ਸਾਫਟਵੇਅਰ ਡਿਵੈਲਪਰ'},
    shortTagline: {
      en: 'Build web apps, mobile platforms, cloud backends, and digital products.',
      hi: 'वेबसाइट, मोबाइल ऐप, क्लाउड सिस्टम और आधुनिक डिजिटल उत्पाद बनाना।',
      pa: 'ਵੈੱਬ ਐਪਸ, ਮੋਬਾਈਲ ਐਪਸ, ਕਲਾਊਡ ਸਿਸਟਮ ਅਤੇ ਸਾਫਟਵੇਅਰ ਤਿਆਰ ਕਰਨਾ।',
    },
    introduction: {
      en: 'Software Developers design, write, test, and maintain software applications powering banking, healthcare, e-commerce, governance (like UPI/DigiLocker), and global technology products.',
      hi: 'सॉफ्टवेयर डेवलपर बैंकिंग, स्वास्थ्य, शिक्षा, डिजिटल इंडिया और वैश्विक टेक कंपनियों के लिए एप्लिकेशन व सिस्टम बनाते हैं।',
      pa: 'ਸਾਫਟਵੇਅਰ ਡਿਵੈਲਪਰ ਬੈਂਕਿੰਗ, ਸਿਹਤ, ਸਿੱਖਿਆ ਅਤੇ ਗਲੋਬਲ ਟੈੱਕ ਕੰਪਨੀਆਂ ਲਈ ਐਪਲੀਕੇਸ਼ਨਾਂ ਤੇ ਸਿਸਟਮ ਬਣਾਉਂਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'Class 12 PCM for B.Tech CSE; or Class 12 (often with Maths/CS depending on university) for BCA / B.Sc CS.',
      hi: 'B.Tech CSE के लिए 12वीं PCM; BCA / B.Sc CS के लिए 12वीं (अधिकतर विश्वविद्यालयों में गणित/कंप्यूटर सहित)।',
      pa: 'B.Tech CSE ਲਈ 12ਵੀਂ PCM; BCA / B.Sc CS ਲਈ 12ਵੀਂ (ਗਣਿਤ/ਕੰਪਿਊਟਰ ਸਹਿਤ)।',
    },
    requiredStreamAfter10th: {en: 'Science PCM (ideal) or Commerce/Arts with Mathematics/CS for BCA', hi: 'विज्ञान PCM (सर्वोत्तम) या BCA के लिए गणित/कंप्यूटर सहित स्ट्रीम', pa: 'ਸਾਇੰਸ PCM (ਸਭ ਤੋਂ ਵਧੀਆ) ਜਾਂ BCA ਲਈ ਗਣਿਤ/ਕੰਪਿਊਟਰ ਵਾਲੀ ਸਟ੍ਰੀਮ'},
    subjectsClass11And12: {
      en: 'Mathematics, Physics, Chemistry / Computer Science / Informatics Practices, English',
      hi: 'गणित, भौतिकी, रसायन / कंप्यूटर साइंस / IP, अंग्रेजी',
      pa: 'ਗਣਿਤ, ਫਿਜ਼ਿਕਸ, ਕੈਮਿਸਟਰੀ / ਕੰਪਿਊਟਰ ਸਾਇੰਸ / IP, ਅੰਗਰੇਜ਼ੀ',
    },
    requiredCourse: {
      en: 'B.Tech / B.E. (CSE / IT) OR BCA + MCA OR B.Sc Computer Science',
      hi: 'B.Tech / B.E. (CSE/IT) या BCA + MCA या B.Sc कंप्यूटर साइंस',
      pa: 'B.Tech / B.E. (CSE/IT) ਜਾਂ BCA + MCA ਜਾਂ B.Sc ਕੰਪਿਊਟਰ ਸਾਇੰਸ',
    },
    entranceExams: [
      {name: 'JEE Main / State CETs (for B.Tech)', conductingBody: 'NTA / State Agencies', url: 'https://jeemain.nta.nic.in/'},
      {name: 'CUET-UG / NIMCET (for NIT MCA)', conductingBody: 'NTA / NITs', url: 'https://cuet.nta.nic.in/'},
    ],
    steps: [
      {en: 'Build programming fundamentals (Python/Java/C++/JavaScript) alongside Class 11–12 Maths.', hi: 'कक्षा 11–12 गणित के साथ प्रोग्रामिंग की बुनियादी समझ बनाएं।', pa: '11ਵੀਂ–12ਵੀਂ ਗਣਿਤ ਦੇ ਨਾਲ ਪ੍ਰੋਗਰਾਮਿੰਗ ਦੀ ਸ਼ੁਰੂਆਤ ਕਰੋ।'},
      {en: 'Pursue B.Tech CSE/IT or BCA/B.Sc CS and build real projects + Data Structures skills.', hi: 'B.Tech CSE या BCA करें और डेटा स्ट्रक्चर व रियल प्रोजेक्ट्स पर काम करें।', pa: 'B.Tech CSE ਜਾਂ BCA ਕਰੋ ਅਤੇ ਡਾਟਾ ਸਟ੍ਰਕਚਰ ਤੇ ਅਸਲ ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ।'},
      {en: 'Complete internships and apply for software engineering roles in tech firms or govt IT bodies.', hi: 'इंटर्नशिप पूरी कर टेक कंपनियों या सरकारी IT संगठनों में आवेदन करें।', pa: 'ਇੰਟਰਨਸ਼ਿਪ ਪੂਰੀ ਕਰਕੇ ਟੈੱਕ ਕੰਪਨੀਆਂ ਜਾਂ ਸਰਕਾਰੀ IT ਅਦਾਰਿਆਂ ਵਿੱਚ ਅਪਲਾਈ ਕਰੋ।'},
    ],
    duration: {en: '4 years (B.Tech) or 3–5 years (BCA / BCA+MCA)', hi: '4 वर्ष (B.Tech) या 3–5 वर्ष (BCA / BCA+MCA)', pa: '4 ਸਾਲ (B.Tech) ਜਾਂ 3–5 ਸਾਲ (BCA / BCA+MCA)'},
    estimatedExpenses: {
      en: 'Govt Universities/NITs: INR 1.5–8 Lakh total; Private B.Tech/BCA: INR 3–16 Lakh (Sample estimate).',
      hi: 'सरकारी संस्थान: ₹1.5–₹8 लाख कुल; निजी: ₹3–₹16 लाख (अनुमानित)।',
      pa: 'ਸਰਕਾਰੀ ਸੰਸਥਾ: ₹1.5–₹8 ਲੱਖ ਕੁੱਲ; ਪ੍ਰਾਈਵੇਟ: ₹3–₹16 ਲੱਖ (ਅੰਦਾਜ਼ਨ)।',
    },
    govtOpportunities: {
      en: 'NIC (Scientist-B), CDAC, NIELIT, ISRO/DRDO CS roles, IBPS IT Officer, Railway CRIS.',
      hi: 'NIC वैज्ञानिक-B, CDAC, NIELIT, ISRO/DRDO, IBPS IT अधिकारी, रेलवे CRIS।',
      pa: 'NIC ਵਿਗਿਆਨੀ-B, CDAC, NIELIT, ISRO/DRDO, IBPS IT ਅਫਸਰ।',
    },
    privateOpportunities: {
      en: 'Product companies, IT services, Fintech, SaaS startups, Mobile/Cloud/AI engineering & remote work.',
      hi: 'प्रोडक्ट कंपनियां, IT सेवाएं, फिनटेक, स्टार्टअप और क्लाउड/AI इंजीनियरिंग।',
      pa: 'ਪ੍ਰੋਡਕਟ ਕੰਪਨੀਆਂ, IT ਸਰਵਿਸਿਜ਼, ਫਿਨਟੈੱਕ, ਸਟਾਰਟਅੱਪ ਅਤੇ AI/ਕਲਾਊਡ ਇੰਜੀਨੀਅਰਿੰਗ।',
    },
    salaryInfo: {
      govtScale: {
        en: 'NIC Scientist-B / IBPS Specialist IT Officer: Pay Level 7–10 (Basic INR 44,900–56,100)',
        hi: 'NIC वैज्ञानिक-B / बैंक IT ऑफिसर: Pay Level 7–10 (मूल ₹44,900–₹56,100)',
        pa: 'NIC ਵਿਗਿਆਨੀ-B / ਬੈਂਕ IT ਅਫਸਰ: Pay Level 7–10 (ਮੁੱਢਲੀ ₹44,900–₹56,100)',
      },
      privateRange: {
        en: 'Illustrative fresher range: approx. INR 4–12+ LPA (higher at Tier-1 product companies)',
        hi: 'निजी क्षेत्र फ्रेशर अनुमान: लगभग ₹4–₹12+ लाख/वर्ष (शीर्ष प्रोडक्ट कंपनियों में अधिक)',
        pa: 'ਪ੍ਰਾਈਵੇਟ ਖੇਤਰ ਸ਼ੁਰੂਆਤੀ ਅੰਦਾਜ਼ਾ: ਲਗਭਗ ₹4–₹12+ ਲੱਖ/ਸਾਲ',
      },
      source: '7th CPC NIC Scale & Illustrative Indian Tech Market Sample',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: true,
    },
    alternativePaths: [
      {en: 'Data Scientist, Cybersecurity Analyst, UI/UX Designer, Cloud Architect', hi: 'डेटा साइंटिस्ट, साइबर सुरक्षा विशेषज्ञ, UI/UX डिज़ाइनर', pa: 'ਡਾਟਾ ਸਾਇੰਟਿਸਟ, ਸਾਈਬਰ ਸੁਰੱਖਿਆ ਮਾਹਰ, UI/UX ਡਿਜ਼ਾਈਨਰ'},
    ],
    officialWebsites: [
      {label: 'AICTE India', url: 'https://www.aicte-india.org/'},
      {label: 'National Informatics Centre (NIC)', url: 'https://www.nic.in/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'data-scientist',
    sectorId: 'computer-science',
    title: {en: 'Data Scientist', hi: 'डेटा साइंटिस्ट (Data Scientist)', pa: 'ਡਾਟਾ ਸਾਇੰਟਿਸਟ'},
    shortTagline: {
      en: 'Turn complex datasets into AI models, predictions, and business/policy insights.',
      hi: 'डेटा विश्लेषण, सांख्यिकी और AI/मशीन लर्निंग द्वारा सटीक निर्णय प्रणाली बनाना।',
      pa: 'ਅੰਕੜਿਆਂ, ਗਣਿਤ ਅਤੇ AI/ਮਸ਼ੀਨ ਲਰਨਿੰਗ ਰਾਹੀਂ ਵੱਡੇ ਡਾਟਾ ਤੋਂ ਸਹੀ ਨਤੀਜੇ ਕੱਢਣਾ।',
    },
    introduction: {
      en: 'Data Scientists combine statistics, Python programming, and machine learning to forecast demand, detect fraud, optimize supply chains, and build intelligent systems.',
      hi: 'डेटा साइंटिस्ट सांख्यिकी, पायथन और मशीन लर्निंग की मदद से धोखाधड़ी रोकने, स्वास्थ्य व व्यापार के पूर्वानुमान लगाने वाले मॉडल बनाते हैं।',
      pa: 'ਡਾਟਾ ਸਾਇੰਟਿਸਟ ਸਟੈਟਿਸਟਿਕਸ, ਪਾਈਥਨ ਅਤੇ ਮਸ਼ੀਨ ਲਰਨਿੰਗ ਨਾਲ ਬੈਂਕਿੰਗ, ਸਿਹਤ ਅਤੇ ਵਪਾਰ ਲਈ AI ਮਾਡਲ ਬਣਾਉਂਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'Class 12 with Mathematics/Statistics (PCM ideal; Commerce/Arts with Maths eligible for B.Sc Data Science/Statistics/Economics).',
      hi: 'गणित/सांख्यिकी के साथ 12वीं उत्तीर्ण (PCM या गणित सहित कॉमर्स/आर्ट्स)।',
      pa: 'ਗਣਿਤ/ਸਟੈਟਿਸਟਿਕਸ ਸਮੇਤ 12ਵੀਂ ਪਾਸ (PCM ਜਾਂ ਗਣਿਤ ਸਹਿਤ ਕਾਮਰਸ/ਆਰਟਸ)।',
    },
    requiredStreamAfter10th: {en: 'Science PCM or Commerce/Arts with Mathematics', hi: 'विज्ञान PCM या गणित सहित कॉमर्स/आर्ट्स', pa: 'ਸਾਇੰਸ PCM ਜਾਂ ਗਣਿਤ ਸਮੇਤ ਕਾਮਰਸ/ਆਰਟਸ'},
    subjectsClass11And12: {
      en: 'Mathematics (essential), Physics/Economics, Computer Science / Statistics, English',
      hi: 'गणित (अनिवार्य), भौतिकी/अर्थशास्त्र, कंप्यूटर साइंस / सांख्यिकी, अंग्रेजी',
      pa: 'ਗਣਿਤ (ਜ਼ਰੂਰੀ), ਫਿਜ਼ਿਕਸ/ਅਰਥਸ਼ਾਸਤਰ, ਕੰਪਿਊਟਰ ਸਾਇੰਸ / ਸਟੈਟਿਸਟਿਕਸ',
    },
    requiredCourse: {
      en: 'B.Tech (CSE / AI & Data Science), B.S. Data Science (e.g. IIT Madras BS), B.Stat (ISI), or B.Sc Maths/Stats + M.Sc',
      hi: 'B.Tech (CSE / AI-DS), BS डेटा साइंस (IIT मद्रास), B.Stat (ISI), या B.Sc सांख्यिकी + M.Sc',
      pa: 'B.Tech (CSE / AI-DS), BS ਡਾਟਾ ਸਾਇੰਸ, B.Stat (ISI), ਜਾਂ B.Sc ਗਣਿਤ/ਸਟੈਟਸ + M.Sc',
    },
    entranceExams: [
      {name: 'JEE Main / ISI Admission Test / CUET-UG', conductingBody: 'NTA / ISI Kolkata', url: 'https://www.isical.ac.in/'},
    ],
    steps: [
      {en: 'Focus heavily on Class 11–12 Mathematics (Probability, Calculus, Matrices) and basic coding.', hi: 'कक्षा 11–12 के गणित (प्रायिकता, कैलकुलस, मैट्रिक्स) और कोडिंग पर ध्यान दें।', pa: '11ਵੀਂ–12ਵੀਂ ਦੇ ਗਣਿਤ (Probability, Calculus) ਅਤੇ ਕੋਡਿੰਗ ਨੂੰ ਮਜ਼ਬੂਤ ਕਰੋ।'},
      {en: 'Earn a degree in CS, Statistics, or Data Science and build SQL, Python & ML portfolio projects.', hi: 'CS, सांख्यिकी या डेटा साइंस में डिग्री लेकर Python, SQL व ML प्रोजेक्ट बनाएं।', pa: 'CS, ਸਟੈਟਿਸਟਿਕਸ ਜਾਂ ਡਾਟਾ ਸਾਇੰਸ ਦੀ ਡਿਗਰੀ ਦੇ ਨਾਲ Python, SQL ਤੇ ML ਪ੍ਰੋਜੈਕਟ ਬਣਾਓ।'},
      {en: 'Gain internship experience in analytics or AI engineering before full-time placement.', hi: 'डेटा एनालिटिक्स या AI इंटर्नशिप कर पूर्णकालिक भूमिका में प्रवेश करें।', pa: 'ਡਾਟਾ ਐਨਾਲਿਟਿਕਸ ਜਾਂ AI ਇੰਟਰਨਸ਼ਿਪ ਕਰਕੇ ਪੂਰੀ ਨੌਕਰੀ ਹਾਸਲ ਕਰੋ।'},
    ],
    duration: {en: '3–4 years undergraduate (plus optional 2-year M.Sc/M.Tech)', hi: '3–4 वर्ष स्नातक (वैकल्पिक 2 वर्ष M.Sc/M.Tech)', pa: '3–4 ਸਾਲ ਗ੍ਰੈਜੂਏਸ਼ਨ (ਵਿਕਲਪਿਕ 2 ਸਾਲ M.Sc/M.Tech)'},
    estimatedExpenses: {
      en: 'ISI / Central Universities: very low (INR 20,000–1 Lakh total); IIT/NIT/Private: INR 3–15 Lakh (Sample estimate).',
      hi: 'ISI / केंद्रीय विश्वविद्यालय: ₹20,000–₹1 लाख; IIT/निजी: ₹3–₹15 लाख (अनुमानित)।',
      pa: 'ISI / ਕੇਂਦਰੀ ਯੂਨੀਵਰਸਿਟੀ: ₹20,000–₹1 ਲੱਖ; IIT/ਪ੍ਰਾਈਵੇਟ: ₹3–₹15 ਲੱਖ (ਅੰਦਾਜ਼ਨ)।',
    },
    govtOpportunities: {
      en: 'Indian Statistical Service (UPSC ISS), RBI Data Analytics, NITI Aayog, NIC, ISRO & Defence AI.',
      hi: 'भारतीय सांख्यिकी सेवा (UPSC ISS), RBI डेटा एनालिटिक्स, नीति आयोग, NIC, ISRO।',
      pa: 'ਭਾਰਤੀ ਸਟੈਟਿਸਟੀਕਲ ਸਰਵਿਸ (UPSC ISS), RBI, ਨੀਤੀ ਆਯੋਗ, NIC, ISRO।',
    },
    privateOpportunities: {
      en: 'Banking & FinTech analytics, E-commerce, Telecom, Healthcare AI, Consulting & Global Tech firms.',
      hi: 'बैंकिंग/फिनटेक एनालिटिक्स, ई-कॉमर्स, हेल्थकेयर AI और कंसल्टिंग कंपनियां।',
      pa: 'ਬੈਂਕਿੰਗ/ਫਿਨਟੈੱਕ, ਈ-ਕਾਮਰਸ, ਹੈਲਥਕੇਅਰ AI ਅਤੇ ਕੰਸਲਟਿੰਗ ਕੰਪਨੀਆਂ।',
    },
    salaryInfo: {
      govtScale: {
        en: 'UPSC Indian Statistical Service (ISS) starts at Pay Level 10 (Basic INR 56,100 + allowances)',
        hi: 'UPSC ISS अधिकारी: Pay Level 10 (मूल ₹56,100 + भत्ते)',
        pa: 'UPSC ISS ਅਧਿਕਾਰੀ: Pay Level 10 (ਮੁੱਢਲੀ ₹56,100 + ਭੱਤੇ)',
      },
      privateRange: {
        en: 'Illustrative private entry range: approx. INR 6–15 LPA; experienced ML/Data Scientists higher',
        hi: 'निजी क्षेत्र प्रारंभिक अनुमान: लगभग ₹6–₹15 लाख/वर्ष',
        pa: 'ਪ੍ਰਾਈਵੇਟ ਖੇਤਰ ਸ਼ੁਰੂਆਤੀ ਅੰਦਾਜ਼ਾ: ਲਗਭਗ ₹6–₹15 ਲੱਖ/ਸਾਲ',
      },
      source: '7th CPC ISS Scale & Illustrative Tech Market Sample',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: true,
    },
    alternativePaths: [
      {en: 'Software Developer, Quantitative Financial Analyst, Business Analyst, Statistician', hi: 'सॉफ्टवेयर डेवलपर, क्वांट एनालिस्ट, बिजनेस एनालिस्ट', pa: 'ਸਾਫਟਵੇਅਰ ਡਿਵੈਲਪਰ, ਬਿਜ਼ਨਸ ਐਨਾਲਿਸਟ, ਸਟੈਟਿਸਟੀਸ਼ੀਅਨ'},
    ],
    officialWebsites: [
      {label: 'Indian Statistical Institute (ISI)', url: 'https://www.isical.ac.in/'},
      {label: 'IIT Madras BS Data Science', url: 'https://study.iitm.ac.in/ds/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'police-officer',
    sectorId: 'defence',
    title: {en: 'Police Officer (SI / CAPF / Constable)', hi: 'पुलिस अधिकारी (SI / CAPF / पुलिस बल)', pa: 'ਪੁਲਿਸ ਅਧਿਕਾਰੀ (SI / CAPF / ਪੁਲਿਸ ਫੋਰਸ)'},
    shortTagline: {
      en: 'Maintain public safety, investigate crimes, and protect citizens at state and central levels.',
      hi: 'नागरिकों की सुरक्षा, अपराध रोकथाम और कानून-व्यवस्था बनाए रखना।',
      pa: 'ਨਾਗਰਿਕਾਂ ਦੀ ਸੁਰੱਖਿਆ, ਅਪਰਾਧ ਰੋਕਥਾਮ ਅਤੇ ਅਮਨ-ਕਾਨੂੰਨ ਬਣਾਈ ਰੱਖਣਾ।',
    },
    introduction: {
      en: 'Police Officers serve as State Police Sub-Inspectors (SI), DSPs (via State PCS), and Sub-Inspectors or Assistant Commandants in Central Armed Police Forces (CRPF, BSF, CISF, ITBP, SSB, Delhi Police).',
      hi: 'पुलिस अधिकारी राज्य पुलिस (SI/DSP) तथा दिल्ली पुलिस और केंद्रीय सशस्त्र पुलिस बलों (CISF, CRPF, BSF, ITBP) में सेवा देते हैं।',
      pa: 'ਪੁਲਿਸ ਅਧਿਕਾਰੀ ਰਾਜ ਪੁਲਿਸ (SI/DSP), ਦਿੱਲੀ ਪੁਲਿਸ ਅਤੇ ਕੇਂਦਰੀ ਸੁਰੱਖਿਆ ਬਲਾਂ (CISF, CRPF, BSF, ITBP) ਵਿੱਚ ਸੇਵਾ ਕਰਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'Constable: 12th pass; Sub-Inspector (SSC CPO / State SI) & CAPF AC: Graduation in any discipline + strict Physical Efficiency & Medical standards.',
      hi: 'कांस्टेबल: 12वीं उत्तीर्ण; सब-इंस्पेक्टर (SI) व CAPF AC: किसी भी विषय में स्नातक + शारीरिक व चिकित्सा मानक।',
      pa: 'ਕਾਂਸਟੇਬਲ: 12ਵੀਂ ਪਾਸ; ਸਬ-ਇੰਸਪੈਕਟਰ (SI) ਅਤੇ CAPF AC: ਗ੍ਰੈਜੂਏਸ਼ਨ + ਸਰੀਰਕ ਤੇ ਮੈਡੀਕਲ ਮਾਪਦੰਡ।',
    },
    requiredStreamAfter10th: {en: 'Any Stream (Arts / Commerce / Science)', hi: 'कोई भी स्ट्रीम', pa: 'ਕੋਈ ਵੀ ਸਟ੍ਰੀਮ'},
    subjectsClass11And12: {
      en: 'Any stream + regular running, endurance fitness, and general awareness',
      hi: 'कोई भी विषय + नियमित दौड़, शारीरिक अभ्यास व सामान्य ज्ञान',
      pa: 'ਕੋਈ ਵੀ ਵਿਸ਼ਾ + ਨਿਯਮਿਤ ਦੌੜ, ਸਰੀਰਕ ਅਭਿਆਸ ਅਤੇ ਜਨਰਲ ਨਾਲੇਜ',
    },
    requiredCourse: {
      en: 'Class 12 for Constable posts; Any Graduation degree for Sub-Inspector / CAPF / DSP',
      hi: 'कांस्टेबल के लिए 12वीं; सब-इंस्पेक्टर / CAPF AC / DSP के लिए कोई भी स्नातक',
      pa: 'ਕਾਂਸਟੇਬਲ ਲਈ 12ਵੀਂ; SI / CAPF AC / DSP ਲਈ ਕੋਈ ਵੀ ਗ੍ਰੈਜੂਏਸ਼ਨ',
    },
    entranceExams: [
      {name: 'SSC CPO (SI in Delhi Police & CAPFs)', conductingBody: 'Staff Selection Commission', url: 'https://ssc.gov.in/'},
      {name: 'UPSC CAPF (Assistant Commandant)', conductingBody: 'UPSC', url: 'https://upsc.gov.in/'},
      {name: 'State Police Recruitment Boards (Punjab/UP/etc.)', conductingBody: 'State Police Boards', url: 'https://www.punjabpolice.gov.in/'},
    ],
    steps: [
      {en: 'Complete Class 12 (for Constable) or Graduation (for SI/CAPF AC) while building physical stamina.', hi: '12वीं (कांस्टेबल) या स्नातक (SI/CAPF) पूरी कर शारीरिक क्षमता बढ़ाएं।', pa: '12ਵੀਂ (ਕਾਂਸਟੇਬਲ) ਜਾਂ ਗ੍ਰੈਜੂਏਸ਼ਨ (SI/CAPF) ਦੇ ਨਾਲ ਸਰੀਰਕ ਤਿਆਰੀ ਕਰੋ।'},
      {en: 'Clear the Computer-Based Written Exam (Reasoning, GK, Quant, English/State Language).', hi: 'लिखित परीक्षा (तर्कशक्ति, सामान्य ज्ञान, गणित, भाषा) उत्तीर्ण करें।', pa: 'ਲਿਖਤੀ ਪ੍ਰੀਖਿਆ (ਰੀਜ਼ਨਿੰਗ, GK, ਗਣਿਤ, ਭਾਸ਼ਾ) ਪਾਸ ਕਰੋ।'},
      {en: 'Pass Physical Standard Test (PST), Physical Endurance Test (PET), and Medical Exam.', hi: 'शारीरिक माप-तौल (PST), दौड़/PET और मेडिकल परीक्षा उत्तीर्ण करें।', pa: 'ਸਰੀਰਕ ਮਾਪ-ਤੋਲ (PST), ਦੌੜ/PET ਅਤੇ ਮੈਡੀਕਲ ਟੈਸਟ ਪਾਸ ਕਰੋ।'},
    ],
    duration: {en: 'After 12th (Constable) or 3-year Graduation (SI/CAPF)', hi: '12वीं के बाद (कांस्टेबल) या 3-वर्षीय स्नातक (SI/CAPF)', pa: '12ਵੀਂ ਤੋਂ ਬਾਅਦ (ਕਾਂਸਟੇਬਲ) ਜਾਂ 3-ਸਾਲਾ ਗ੍ਰੈਜੂਏਸ਼ਨ (SI/CAPF)'},
    estimatedExpenses: {
      en: 'Govt exam fees are nominal (INR 100–1,000); training is fully funded by the Government with stipend.',
      hi: 'परीक्षा शुल्क बहुत कम; चयन के बाद प्रशिक्षण सरकार द्वारा वेतन सहित होता है।',
      pa: 'ਪ੍ਰੀਖਿਆ ਫੀਸ ਬਹੁਤ ਘੱਟ; ਚੋਣ ਤੋਂ ਬਾਅਦ ਸਿਖਲਾਈ ਸਰਕਾਰ ਵੱਲੋਂ ਤਨਖਾਹ ਸਮੇਤ ਹੁੰਦੀ ਹੈ।',
    },
    govtOpportunities: {
      en: 'State Police (Constable, SI, Inspector, DSP), Delhi Police, CISF, CRPF, BSF, ITBP, SSB, RPF (Railways).',
      hi: 'राज्य पुलिस, दिल्ली पुलिस, CISF, CRPF, BSF, ITBP, SSB और रेलवे RPF।',
      pa: 'ਰਾਜ ਪੁਲਿਸ, ਦਿੱਲੀ ਪੁਲਿਸ, CISF, CRPF, BSF, ITBP, SSB ਅਤੇ ਰੇਲਵੇ RPF।',
    },
    privateOpportunities: {en: 'Public Government Service (post-service roles in Corporate Security Management)', hi: 'पूर्णतः सरकारी वर्दीधारी सेवा', pa: 'ਪੂਰੀ ਤਰ੍ਹਾਂ ਸਰਕਾਰੀ ਸੁਰੱਖਿਆ ਸੇਵਾ'},
    salaryInfo: {
      govtScale: {
        en: 'Central 7th CPC: Constable Level 3 (Basic INR 21,700), Sub-Inspector Level 6 (Basic INR 35,400), CAPF AC Level 10 (Basic INR 56,100) + allowances',
        hi: '7वां वेतन आयोग: कांस्टेबल Level 3 (₹21,700), SI Level 6 (₹35,400), CAPF AC Level 10 (₹56,100) + भत्ते',
        pa: '7ਵਾਂ ਤਨਖਾਹ ਕਮਿਸ਼ਨ: ਕਾਂਸਟੇਬਲ Level 3 (₹21,700), SI Level 6 (₹35,400), CAPF AC Level 10 (₹56,100) + ਭੱਤੇ',
      },
      privateRange: {en: 'Government service only', hi: 'केवल सरकारी सेवा', pa: 'ਕੇਵਲ ਸਰਕਾਰੀ ਸੇਵਾ'},
      source: '7th Central Pay Commission & SSC/UPSC Pay Scales',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: false,
    },
    alternativePaths: [
      {en: 'IPS Officer, Army Officer, Intelligence Bureau (IB ACIO), State PCS DSP', hi: 'IPS अधिकारी, सेना अधिकारी, IB ACIO, राज्य PCS DSP', pa: 'IPS ਅਧਿਕਾਰੀ, ਫ਼ੌਜ ਅਧਿਕਾਰੀ, IB ACIO, ਰਾਜ PCS DSP'},
    ],
    officialWebsites: [
      {label: 'Staff Selection Commission (SSC)', url: 'https://ssc.gov.in/'},
      {label: 'Punjab Police Recruitment', url: 'https://www.punjabpolice.gov.in/'},
      {label: 'UPSC CAPF Portal', url: 'https://upsc.gov.in/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'army-officer',
    sectorId: 'defence',
    title: {en: 'Army Officer (NDA / CDS)', hi: 'सेना अधिकारी (NDA / CDS)', pa: 'ਫ਼ੌਜ ਅਧਿਕਾਰੀ (NDA / CDS)'},
    shortTagline: {
      en: 'Command troops and defend the nation as a Commissioned Officer in the Indian Armed Forces.',
      hi: 'भारतीय थल सेना में कमीशन्ड अधिकारी के रूप में देश की रक्षा और सैनिकों का नेतृत्व।',
      pa: 'ਭਾਰਤੀ ਫ਼ੌਜ ਵਿੱਚ ਕਮਿਸ਼ਨਡ ਅਧਿਕਾਰੀ ਵਜੋਂ ਦੇਸ਼ ਦੀ ਰੱਖਿਆ ਅਤੇ ਅਗਵਾਈ ਕਰਨੀ।',
    },
    introduction: {
      en: 'Commissioned Officers in the Indian Army enter through NDA (after 12th), 10+2 TES (PCM), or CDS / NCC Special Entry (after graduation), training at NDA Khadakwasla and IMA Dehradun / OTA Chennai.',
      hi: 'भारतीय थल सेना में अधिकारी NDA (12वीं बाद), 10+2 TES (PCM) या CDS (स्नातक बाद) से चुने जाते हैं और NDA खडकवासला व IMA देहरादून में प्रशिक्षण लेते हैं।',
      pa: 'ਭਾਰਤੀ ਫ਼ੌਜ ਵਿੱਚ ਅਧਿਕਾਰੀ NDA (12ਵੀਂ ਬਾਅਦ), 10+2 TES (PCM) ਜਾਂ CDS (ਗ੍ਰੈਜੂਏਸ਼ਨ ਬਾਅਦ) ਰਾਹੀਂ ਚੁਣੇ ਜਾਂਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'NDA Army Wing: Class 12 pass in any stream (Air Force/Navy require 12th PCM); CDS IMA/OTA: Graduation + UPSC/SSB & Military Medical fitness (verify current age/marital norms on UPSC).',
      hi: 'NDA आर्मी: किसी भी स्ट्रीम से 12वीं (वायु/नौसेना के लिए PCM); CDS: स्नातक + SSB साक्षात्कार व मेडिकल फिटनेस।',
      pa: 'NDA ਆਰਮੀ: ਕਿਸੇ ਵੀ ਸਟ੍ਰੀਮ ਤੋਂ 12ਵੀਂ (ਏਅਰ ਫੋਰਸ/ਨੇਵੀ ਲਈ PCM); CDS: ਗ੍ਰੈਜੂਏਸ਼ਨ + SSB ਤੇ ਮੈਡੀਕਲ ਫਿਟਨੈੱਸ।',
    },
    requiredStreamAfter10th: {
      en: 'Any Stream for Army NDA/CDS; Science PCM required for 10+2 TES, Navy & Air Force',
      hi: 'थल सेना NDA/CDS के लिए कोई भी स्ट्रीम; TES, नौसेना व वायुसेना के लिए PCM अनिवार्य',
      pa: 'ਆਰਮੀ NDA/CDS ਲਈ ਕੋਈ ਵੀ ਸਟ੍ਰੀਮ; TES, ਨੇਵੀ ਅਤੇ ਏਅਰ ਫੋਰਸ ਲਈ PCM ਲਾਜ਼ਮੀ',
    },
    subjectsClass11And12: {
      en: 'Physics, Chemistry, Maths (for TES/AF/Navy) OR Humanities/Commerce (for NDA Army Wing) + NDA Maths & GAT prep',
      hi: 'TES/वायु/नौसेना के लिए PCM; आर्मी विंग के लिए कोई भी विषय + NDA गणित व GAT तैयारी',
      pa: 'TES/ਏਅਰ ਫੋਰਸ ਲਈ PCM; ਆਰਮੀ ਵਿੰਗ ਲਈ ਕੋਈ ਵੀ ਵਿਸ਼ਾ + NDA ਗਣਿਤ ਤੇ GAT ਤਿਆਰੀ',
    },
    requiredCourse: {
      en: '3-Year NDA Degree (B.A./B.Sc/B.Tech) + 1-Yr IMA, OR Any Graduation -> CDS -> IMA/OTA',
      hi: 'NDA में 3-वर्षीय डिग्री + 1 वर्ष IMA, या स्नातक के बाद CDS -> IMA/OTA',
      pa: 'NDA ਵਿੱਚ 3-ਸਾਲਾ ਡਿਗਰੀ + 1 ਸਾਲ IMA, ਜਾਂ ਗ੍ਰੈਜੂਏਸ਼ਨ ਤੋਂ ਬਾਅਦ CDS -> IMA/OTA',
    },
    entranceExams: [
      {name: 'UPSC NDA & NA Examination', conductingBody: 'Union Public Service Commission', url: 'https://upsc.gov.in/'},
      {name: 'UPSC CDS / 10+2 TES / SSB Interview', conductingBody: 'UPSC & Indian Army Directorate', url: 'https://joinindianarmy.nic.in/'},
    ],
    steps: [
      {en: 'During Class 11–12, prepare for UPSC NDA Written Exam (Maths + General Ability Test).', hi: 'कक्षा 11–12 के साथ UPSC NDA लिखित परीक्षा (गणित व GAT) की तैयारी करें।', pa: '11ਵੀਂ–12ਵੀਂ ਦੇ ਨਾਲ UPSC NDA ਲਿਖਤੀ ਪ੍ਰੀਖਿਆ (ਗਣਿਤ ਤੇ GAT) ਦੀ ਤਿਆਰੀ ਕਰੋ।'},
      {en: 'Clear the 5-day Services Selection Board (SSB) psychological, group & interview tests.', hi: '5-दिवसीय SSB साक्षात्कार (मनोवैज्ञानिक व ग्रुप टेस्ट) और मेडिकल उत्तीर्ण करें।', pa: '5-ਦਿਨਾਂ ਦੀ SSB ਇੰਟਰਵਿਊ ਅਤੇ ਮੈਡੀਕਲ ਜਾਂਚ ਪਾਸ ਕਰੋ।'},
      {en: 'Complete training at NDA Khadakwasla & IMA Dehradun to be commissioned as Lieutenant.', hi: 'NDA खडकवासला व IMA देहरादून में प्रशिक्षण पूरा कर लेफ्टिनेंट बनें।', pa: 'NDA ਖੜਕਵਾਸਲਾ ਤੇ IMA ਦੇਹਰਾਦੂਨ ਵਿੱਚ ਸਿਖਲਾਈ ਪੂਰੀ ਕਰਕੇ ਲੈਫਟੀਨੈਂਟ ਬਣੋ।'},
    ],
    duration: {en: '4 years (NDA+IMA) after 12th; or 1–1.5 years academy training after Graduation (CDS)', hi: '12वीं के बाद 4 वर्ष (NDA+IMA); स्नातक के बाद 1–1.5 वर्ष प्रशिक्षण', pa: '12ਵੀਂ ਤੋਂ ਬਾਅਦ 4 ਸਾਲ (NDA+IMA); ਗ੍ਰੈਜੂਏਸ਼ਨ ਤੋਂ ਬਾਅਦ 1–1.5 ਸਾਲ ਸਿਖਲਾਈ'},
    estimatedExpenses: {
      en: 'Training at NDA, IMA, and OTA is government-funded; cadets receive monthly stipend during final training year.',
      hi: 'NDA, IMA व OTA में प्रशिक्षण खर्च सरकार वहन करती है और अंतिम वर्ष में स्टाइपेंड मिलता है।',
      pa: 'NDA, IMA ਤੇ OTA ਵਿੱਚ ਸਿਖਲਾਈ ਦਾ ਖਰਚ ਸਰਕਾਰ ਕਰਦੀ ਹੈ ਅਤੇ ਅੰਤਿਮ ਸਾਲ ਵਿੱਚ ਵਜ਼ੀਫ਼ਾ ਮਿਲਦਾ ਹੈ।',
    },
    govtOpportunities: {
      en: 'Permanent or Short Service Commission in Infantry, Armoured Corps, Artillery, Engineers, Signals, Aviation & Medical/JAG.',
      hi: 'इन्फैंट्री, आर्मर्ड, आर्टिलरी, सिग्नल्स, इंजीनियरिंग, एविएशन और JAG में कमीशन्ड अधिकारी।',
      pa: 'ਇਨਫੈਂਟਰੀ, ਆਰਮਰਡ, ਆਰਟਿਲਰੀ, ਸਿਗਨਲਜ਼, ਇੰਜੀਨੀਅਰਿੰਗ ਅਤੇ ਏਵੀਏਸ਼ਨ ਵਿੱਚ ਕਮਿਸ਼ਨਡ ਅਧਿਕਾਰੀ।',
    },
    privateOpportunities: {en: 'Armed Forces Service (corporate leadership & operations roles post-retirement/SSC)', hi: 'भारतीय सशस्त्र बल सेवा', pa: 'ਭਾਰਤੀ ਹਥਿਆਰਬੰਦ ਸੈਨਾ ਸੇਵਾ'},
    salaryInfo: {
      govtScale: {
        en: 'Lieutenant starts at Military Pay Level 10 (Basic INR 56,100 + Military Service Pay INR 15,500 + DA & allowances)',
        hi: 'लेफ्टिनेंट प्रारंभिक: Pay Level 10 (मूल ₹56,100 + MSP ₹15,500 + भत्ते व सुविधाएं)',
        pa: 'ਲੈਫਟੀਨੈਂਟ ਸ਼ੁਰੂਆਤੀ: Pay Level 10 (ਮੁੱਢਲੀ ₹56,100 + MSP ₹15,500 + ਭੱਤੇ)',
      },
      privateRange: {en: 'Armed Forces Commissioned Service', hi: 'केवल सशस्त्र बल सेवा', pa: 'ਕੇਵਲ ਹਥਿਆਰਬੰਦ ਸੈਨਾ ਸੇਵਾ'},
      source: '7th CPC Defence Pay Matrix (Join Indian Army)',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: false,
    },
    alternativePaths: [
      {en: 'Indian Air Force (AFCAT/NDA), Indian Navy, Coast Guard, CAPF Assistant Commandant', hi: 'भारतीय वायुसेना, नौसेना, तटरक्षक बल, CAPF असिस्टेंट कमांडेंट', pa: 'ਭਾਰਤੀ ਹਵਾਈ ਸੈਨਾ, ਜਲ ਸੈਨਾ, ਕੋਸਟ ਗਾਰਡ, CAPF AC'},
    ],
    officialWebsites: [
      {label: 'Join Indian Army', url: 'https://joinindianarmy.nic.in/'},
      {label: 'UPSC NDA / CDS', url: 'https://upsc.gov.in/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'pilot',
    sectorId: 'computer-science',
    title: {en: 'Commercial Pilot (DGCA CPL)', hi: 'कमर्शियल पायलट (DGCA CPL)', pa: 'ਕਮਰਸ਼ੀਅਲ ਪਾਇਲਟ (DGCA CPL)'},
    shortTagline: {
      en: 'Fly passenger and cargo aircraft with Indian and international airlines.',
      hi: 'राष्ट्रीय और अंतर्राष्ट्रीय एयरलाइंस के यात्री व कार्गो विमान उड़ाना।',
      pa: 'ਭਾਰਤੀ ਅਤੇ ਅੰਤਰਰਾਸ਼ਟਰੀ ਏਅਰਲਾਈਨਜ਼ ਦੇ ਯਾਤਰੀ ਅਤੇ ਕਾਰਗੋ ਜਹਾਜ਼ ਉਡਾਉਣਾ।',
    },
    introduction: {
      en: 'Commercial Pilots operate scheduled commercial aircraft after earning a Commercial Pilot License (CPL) regulated by the Directorate General of Civil Aviation (DGCA) and completing airline type ratings.',
      hi: 'कमर्शियल पायलट DGCA से CPL लाइसेंस और एयरलाइन टाइप-रेटिंग प्राप्त कर यात्री व मालवाहक विमान उड़ाते हैं।',
      pa: 'ਕਮਰਸ਼ੀਅਲ ਪਾਇਲਟ DGCA ਤੋਂ CPL ਲਾਇਸੈਂਸ ਅਤੇ ਏਅਰਲਾਈਨ ਟਾਈਪ-ਰੇਟਿੰਗ ਲੈ ਕੇ ਜਹਾਜ਼ ਉਡਾਉਂਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'Class 12 pass with Physics & Mathematics (verify NIOS on-demand option if non-PCM) + DGCA Class 2 & Class 1 Medical Fitness + minimum 18 years for CPL issue.',
      hi: 'भौतिकी और गणित (Physics & Maths) के साथ 12वीं उत्तीर्ण + DGCA क्लास-1 मेडिकल फिटनेस + न्यूनतम आयु 18 वर्ष।',
      pa: 'ਫਿਜ਼ਿਕਸ ਅਤੇ ਗਣਿਤ ਸਮੇਤ 12ਵੀਂ ਪਾਸ + DGCA ਕਲਾਸ-1 ਮੈਡੀਕਲ ਫਿਟਨੈੱਸ + ਘੱਟੋ-ਘੱਟ ਉਮਰ 18 ਸਾਲ।',
    },
    requiredStreamAfter10th: {en: 'Science Non-Medical (PCM)', hi: 'विज्ञान नॉन-मेडिकल (PCM)', pa: 'ਸਾਇੰਸ ਨਾਨ-ਮੈਡੀਕਲ (PCM)'},
    subjectsClass11And12: {
      en: 'Physics, Mathematics, Chemistry, English (Physics & Maths are mandatory under DGCA)',
      hi: 'भौतिक विज्ञान, गणित, रसायन विज्ञान, अंग्रेजी (भौतिकी व गणित अनिवार्य)',
      pa: 'ਫਿਜ਼ਿਕਸ, ਗਣਿਤ, ਕੈਮਿਸਟਰੀ, ਅੰਗਰੇਜ਼ੀ (ਫਿਜ਼ਿਕਸ ਤੇ ਗਣਿਤ ਲਾਜ਼ਮੀ)',
    },
    requiredCourse: {
      en: 'DGCA Ground Theory + 200 Hours Flying Training at DGCA-approved Flying Training Organisation (FTO) -> CPL',
      hi: 'DGCA थ्योरी परीक्षाएं + DGCA मान्यता प्राप्त FTO से 200 घंटे उड़ान प्रशिक्षण -> CPL',
      pa: 'DGCA ਥਿਊਰੀ ਪ੍ਰੀਖਿਆਵਾਂ + DGCA ਮਾਨਤਾ ਪ੍ਰਾਪਤ FTO ਤੋਂ 200 ਘੰਟੇ ਫਲਾਇੰਗ ਟ੍ਰੇਨਿੰਗ -> CPL',
    },
    entranceExams: [
      {name: 'DGCA CPL Exams (Navigation, Meteorology, Regulations, Tech) & RTR(A)', conductingBody: 'DGCA / WPC', url: 'https://www.dgca.gov.in/'},
      {name: 'IGRUA Entrance / Airline Cadet Pilot Selection', conductingBody: 'IGRUA / Airlines', url: 'https://igrua.gov.in/'},
    ],
    steps: [
      {en: 'Pass Class 12 with Physics & Maths and obtain DGCA Class 2 & Class 1 Medical Certificates first.', hi: '12वीं PCM के बाद सबसे पहले DGCA क्लास-2 और क्लास-1 मेडिकल प्रमाणपत्र प्राप्त करें।', pa: '12ਵੀਂ PCM ਤੋਂ ਬਾਅਦ ਪਹਿਲਾਂ DGCA ਕਲਾਸ-2 ਅਤੇ ਕਲਾਸ-1 ਮੈਡੀਕਲ ਸਰਟੀਫਿਕੇਟ ਲਓ।'},
      {en: 'Join a DGCA-approved Flying School (like IGRUA) or Airline Cadet Program, clear DGCA papers & complete 200 flying hours.', hi: 'DGCA मान्यता प्राप्त फ्लाइंग स्कूल (जैसे IGRUA) में 200 घंटे उड़ान व परीक्षाएं पूरी करें।', pa: 'DGCA ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਫਲਾਇੰਗ ਸਕੂਲ ਵਿੱਚ 200 ਘੰਟੇ ਉਡਾਣ ਅਤੇ ਪ੍ਰੀਖਿਆਵਾਂ ਪੂਰੀਆਂ ਕਰੋ।'},
      {en: 'Obtain CPL, complete Multi-Engine / Instrument / Aircraft Type Rating, and apply for Junior First Officer roles.', hi: 'CPL प्राप्त कर टाइप-रेटिंग पूरी करें और एयरलाइन में फर्स्ट ऑफिसर बनें।', pa: 'CPL ਲੈ ਕੇ ਟਾਈਪ-ਰੇਟਿੰਗ ਪੂਰੀ ਕਰੋ ਅਤੇ ਏਅਰਲਾਈਨ ਵਿੱਚ ਫਸਟ ਅਫਸਰ ਬਣੋ।'},
    ],
    duration: {en: '18–30 months (CPL + Type Rating; weather & flying slot dependent)', hi: '18–30 माह (CPL व टाइप-रेटिंग)', pa: '18–30 ਮਹੀਨੇ (CPL ਅਤੇ ਟਾਈਪ-ਰੇਟਿੰਗ)'},
    estimatedExpenses: {
      en: 'High investment: approx. INR 35–55 Lakh for CPL + INR 15–25 Lakh for Type Rating (Sample estimate — verify FTO & airline cadet fees carefully).',
      hi: 'उच्च खर्च: CPL लगभग ₹35–₹55 लाख + टाइप-रेटिंग ₹15–₹25 लाख (अनुमानित; प्रमाणित FTO से जांचें)।',
      pa: 'ਉੱਚ ਖਰਚ: CPL ਲਗਭਗ ₹35–₹55 ਲੱਖ + ਟਾਈਪ-ਰੇਟਿੰਗ ₹15–₹25 ਲੱਖ (ਅੰਦਾਜ਼ਨ; FTO ਤੋਂ ਪੁਸ਼ਟੀ ਕਰੋ)।',
    },
    govtOpportunities: {
      en: 'Indian Air Force Pilot (via NDA/AFCAT — zero tuition cost), Coast Guard, Pawan Hans, State Aviation.',
      hi: 'भारतीय वायुसेना पायलट (NDA/AFCAT — निःशुल्क प्रशिक्षण), कोस्ट गार्ड, पवन हंस।',
      pa: 'ਭਾਰਤੀ ਹਵਾਈ ਸੈਨਾ ਪਾਇਲਟ (NDA/AFCAT — ਮੁਫ਼ਤ ਸਿਖਲਾਈ), ਕੋਸਟ ਗਾਰਡ, ਪਵਨ ਹੰਸ।',
    },
    privateOpportunities: {
      en: 'Domestic & International Scheduled Airlines (IndiGo, Air India, Akasa), Cargo Airlines, Charter Aviation & Flight Instructor.',
      hi: 'घरेलू व अंतर्राष्ट्रीय एयरलाइंस, कार्गो फ्लाइट्स, चार्टर सेवा व फ्लाइट इंस्ट्रक्टर।',
      pa: 'ਘਰੇਲੂ ਤੇ ਅੰਤਰਰਾਸ਼ਟਰੀ ਏਅਰਲਾਈਨਜ਼, ਕਾਰਗੋ, ਚਾਰਟਰ ਅਤੇ ਫਲਾਈਟ ਇੰਸਟ੍ਰਕਟਰ।',
    },
    salaryInfo: {
      govtScale: {
        en: 'IAF Flying Officer starts at Defence Level 10 (Basic INR 56,100 + Flying Allowance + MSP)',
        hi: 'वायुसेना फ्लाइंग ऑफिसर: Level 10 (मूल ₹56,100 + फ्लाइंग व MSP भत्ता)',
        pa: 'ਹਵਾਈ ਸੈਨਾ ਫਲਾਇੰਗ ਅਫਸਰ: Level 10 (ਮੁੱਢਲੀ ₹56,100 + ਫਲਾਇੰਗ ਤੇ MSP ਭੱਤਾ)',
      },
      privateRange: {
        en: 'Illustrative airline range: Junior First Officer approx. INR 12–24 LPA; Captains earn higher depending on flying hours',
        hi: 'निजी एयरलाइन अनुमान: जूनियर फर्स्ट ऑफिसर ₹12–₹24 लाख/वर्ष; कैप्टन अधिक',
        pa: 'ਪ੍ਰਾਈਵੇਟ ਏਅਰਲਾਈਨ ਅੰਦਾਜ਼ਾ: ਜੂਨੀਅਰ ਫਸਟ ਅਫਸਰ ₹12–₹24 ਲੱਖ/ਸਾਲ; ਕੈਪਟਨ ਵੱਧ',
      },
      source: '7th CPC IAF Pay Matrix & Illustrative Aviation Industry Sample',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: true,
    },
    alternativePaths: [
      {en: 'Indian Air Force (NDA/AFCAT), Air Traffic Controller (AAI ATC), Aircraft Maintenance Engineer (AME)', hi: 'भारतीय वायुसेना, एयर ट्रैफिक कंट्रोलर (AAI ATC), AME इंजीनियर', pa: 'ਭਾਰਤੀ ਹਵਾਈ ਸੈਨਾ, ਏਅਰ ਟ੍ਰੈਫਿਕ ਕੰਟਰੋਲਰ (ATC), AME ਇੰਜੀਨੀਅਰ'},
    ],
    officialWebsites: [
      {label: 'DGCA India', url: 'https://www.dgca.gov.in/'},
      {label: 'IGRUA (Ministry of Civil Aviation)', url: 'https://igrua.gov.in/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'journalist',
    sectorId: 'journalism',
    title: {en: 'Journalist & Media Professional', hi: 'पत्रकार एवं मीडिया विशेषज्ञ', pa: 'ਪੱਤਰਕਾਰ ਅਤੇ ਮੀਡੀਆ ਮਾਹਰ'},
    shortTagline: {
      en: 'Investigate public-interest stories, report news, and anchor digital/broadcast media.',
      hi: 'जनहित की खबरों की जांच, रिपोर्टिंग, लेखन और डिजिटल/टीवी मीडिया का संचालन।',
      pa: 'ਲੋਕ-ਹਿਤ ਦੀਆਂ ਖ਼ਬਰਾਂ ਦੀ ਜਾਂਚ, ਰਿਪੋਰਟਿੰਗ, ਲੇਖਣ ਅਤੇ ਡਿਜੀਟਲ/ਟੀਵੀ ਮੀਡੀਆ।',
    },
    introduction: {
      en: 'Journalists research facts, interview experts, verify sources, and produce accurate news reports across print newspapers, digital publications, radio, podcasts, and television.',
      hi: 'पत्रकार तथ्यों की पुष्टि कर प्रिंट, डिजिटल न्यूज़ पोर्टल, रेडियो और टेलीविजन चैनलों के लिए निष्पक्ष खबरें व विश्लेषण तैयार करते हैं।',
      pa: 'ਪੱਤਰਕਾਰ ਤੱਥਾਂ ਦੀ ਜਾਂਚ ਕਰਕੇ ਅਖ਼ਬਾਰਾਂ, ਡਿਜੀਟਲ ਪੋਰਟਲਾਂ, ਰੇਡੀਓ ਅਤੇ ਟੀਵੀ ਲਈ ਖ਼ਬਰਾਂ ਤੇ ਰਿਪੋਰਟਾਂ ਤਿਆਰ ਕਰਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'Class 12 pass in any stream for BJMC / B.A. Journalism; or Any Graduation + PG Diploma (e.g., IIMC) / MJMC.',
      hi: 'BJMC के लिए किसी भी स्ट्रीम से 12वीं; या किसी भी स्नातक के बाद IIMC/MJMC।',
      pa: 'BJMC ਲਈ ਕਿਸੇ ਵੀ ਸਟ੍ਰੀਮ ਤੋਂ 12ਵੀਂ; ਜਾਂ ਗ੍ਰੈਜੂਏਸ਼ਨ ਤੋਂ ਬਾਅਦ IIMC/MJMC।',
    },
    requiredStreamAfter10th: {en: 'Any Stream (Arts / Humanities preferred for Polity, History & Languages)', hi: 'कोई भी स्ट्रीम (आर्ट्स/भाषा विषय उपयोगी)', pa: 'ਕੋਈ ਵੀ ਸਟ੍ਰੀਮ (ਆਰਟਸ ਅਤੇ ਭਾਸ਼ਾਵਾਂ ਲਾਭਦਾਇਕ)'},
    subjectsClass11And12: {
      en: 'English + Hindi/Punjabi/Regional Language, Political Science, History, Economics or Mass Media Studies',
      hi: 'अंग्रेजी + हिंदी/पंजाबी, राजनीति विज्ञान, इतिहास, अर्थशास्त्र या मास मीडिया',
      pa: 'ਅੰਗਰੇਜ਼ੀ + ਪੰਜਾਬੀ/ਹਿੰਦੀ, ਰਾਜਨੀਤੀ ਵਿਗਿਆਨ, ਇਤਿਹਾਸ, ਅਰਥਸ਼ਾਸਤਰ',
    },
    requiredCourse: {
      en: 'BJMC / B.A. Journalism & Mass Communication (3–4 yrs) OR Any Degree + PG Diploma at IIMC',
      hi: 'BJMC / B.A. पत्रकारिता एवं जनसंचार, या स्नातक + IIMC PG डिप्लोमा',
      pa: 'BJMC / B.A. ਪੱਤਰਕਾਰੀ ਤੇ ਜਨ-ਸੰਚਾਰ, ਜਾਂ ਗ੍ਰੈਜੂਏਸ਼ਨ + IIMC PG ਡਿਪਲੋਮਾ',
    },
    entranceExams: [
      {name: 'CUET-UG & CUET-PG (for IIMC & Central Universities)', conductingBody: 'NTA', url: 'https://iimc.gov.in/'},
    ],
    steps: [
      {en: 'Develop strong writing, fact-checking, and bilingual communication skills in Class 11–12.', hi: '11वीं–12वीं में लेखन, तथ्य-जांच और भाषा कौशल विकसित करें।', pa: '11ਵੀਂ–12ਵੀਂ ਵਿੱਚ ਲਿਖਣ, ਤੱਥ-ਜਾਂਚ ਅਤੇ ਭਾਸ਼ਾ ਹੁਨਰ ਮਜ਼ਬੂਤ ਕਰੋ।'},
      {en: 'Complete BJMC or a strong Humanities/Economics degree followed by IIMC / Mass Comm specialization.', hi: 'BJMC या स्नातक के बाद IIMC/विश्वविद्यालय से पत्रकारिता डिग्री करें।', pa: 'BJMC ਜਾਂ ਗ੍ਰੈਜੂਏਸ਼ਨ ਤੋਂ ਬਾਅਦ IIMC/ਯੂਨੀਵਰਸਿਟੀ ਤੋਂ ਪੱਤਰਕਾਰੀ ਕਰੋ।'},
      {en: 'Build a published portfolio through campus newsletters and newsroom internships.', hi: 'न्यूज़रूम इंटर्नशिप कर अपना लेखन व रिपोर्टिंग पोर्टफोलियो बनाएं।', pa: 'ਨਿਊਜ਼ਰੂਮ ਇੰਟਰਨਸ਼ਿਪ ਕਰਕੇ ਆਪਣਾ ਰਿਪੋਰਟਿੰਗ ਪੋਰਟਫੋਲੀਓ ਬਣਾਓ।'},
    ],
    duration: {en: '3–4 years (UG) or +1–2 years (PG Diploma / MJMC)', hi: '3–4 वर्ष (UG) या +1–2 वर्ष (PG डिप्लोमा / MJMC)', pa: '3–4 ਸਾਲ (UG) ਜਾਂ +1–2 ਸਾਲ (PG ਡਿਪਲੋਮਾ / MJMC)'},
    estimatedExpenses: {
      en: 'Central Universities / IIMC: approx. INR 30,000–2 Lakh total; Private Media Schools: INR 3–10 Lakh (Sample estimate).',
      hi: 'केंद्रीय विश्वविद्यालय / IIMC: ₹30,000–₹2 लाख; निजी संस्थान: ₹3–₹10 लाख (अनुमानित)।',
      pa: 'ਕੇਂਦਰੀ ਯੂਨੀਵਰਸਿਟੀ / IIMC: ₹30,000–₹2 ਲੱਖ; ਪ੍ਰਾਈਵੇਟ: ₹3–₹10 ਲੱਖ (ਅੰਦਾਜ਼ਨ)।',
    },
    govtOpportunities: {
      en: 'Indian Information Service (IIS via UPSC CSE), Prasar Bharati (DD News / Akashvani), PIB, State Public Relations Officer (PRO).',
      hi: 'भारतीय सूचना सेवा (IIS via UPSC), प्रसार भारती (DD/आकाशवाणी), PIB, राज्य जनसंपर्क अधिकारी (PRO)।',
      pa: 'ਭਾਰਤੀ ਸੂਚਨਾ ਸੇਵਾ (IIS via UPSC), ਪ੍ਰਸਾਰ ਭਾਰਤੀ (DD/ਆਕਾਸ਼ਵਾਣੀ), PIB, ਰਾਜ PRO।',
    },
    privateOpportunities: {
      en: 'Print & Digital Newsrooms, TV Broadcast Channels, Documentary Filmmaking, Corporate Communications & PR.',
      hi: 'अखबार, डिजिटल मीडिया, टीवी न्यूज़ चैनल, डॉक्यूमेंट्री व कॉर्पोरेट PR।',
      pa: 'ਅਖ਼ਬਾਰ, ਡਿਜੀਟਲ ਮੀਡੀਆ, ਟੀਵੀ ਚੈਨਲ, ਡਾਕੂਮੈਂਟਰੀ ਅਤੇ ਕਾਰਪੋਰੇਟ PR।',
    },
    salaryInfo: {
      govtScale: {
        en: 'UPSC Indian Information Service (IIS) starts at Pay Level 10 (Basic INR 56,100); State PROs Level 7–10',
        hi: 'UPSC IIS अधिकारी: Pay Level 10 (मूल ₹56,100); राज्य PRO Level 7–10',
        pa: 'UPSC IIS ਅਧਿਕਾਰੀ: Pay Level 10 (ਮੁੱਢਲੀ ₹56,100); ਰਾਜ PRO Level 7–10',
      },
      privateRange: {
        en: 'Illustrative private media entry: approx. INR 3–6.5 LPA; senior editors & anchors higher',
        hi: 'निजी मीडिया प्रारंभिक अनुमान: लगभग ₹3–₹6.5 लाख/वर्ष',
        pa: 'ਪ੍ਰਾਈਵੇਟ ਮੀਡੀਆ ਸ਼ੁਰੂਆਤੀ ਅੰਦਾਜ਼ਾ: ਲਗਭਗ ₹3–₹6.5 ਲੱਖ/ਸਾਲ',
      },
      source: '7th CPC IIS Scale & Illustrative Media Sample',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: true,
    },
    alternativePaths: [
      {en: 'Civil Services (UPSC), Corporate PR, Legal Journalism, Documentary Production', hi: 'UPSC सिविल सेवा, कॉर्पोरेट PR, डॉक्यूमेंट्री निर्माण', pa: 'UPSC ਸਿਵਲ ਸੇਵਾ, ਕਾਰਪੋਰੇਟ PR, ਡਾਕੂਮੈਂਟਰੀ ਨਿਰਮਾਣ'},
    ],
    officialWebsites: [
      {label: 'Indian Institute of Mass Communication (IIMC)', url: 'https://iimc.gov.in/'},
      {label: 'Press Information Bureau (PIB)', url: 'https://pib.gov.in/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'psychologist',
    sectorId: 'other-careers',
    title: {en: 'Psychologist (Clinical / Counselling)', hi: 'मनोवैज्ञानिक (Psychologist)', pa: 'ਮਨੋਵਿਗਿਆਨੀ (Psychologist)'},
    shortTagline: {
      en: 'Support mental health, student counselling, organizational wellbeing, and behavioural research.',
      hi: 'मानसिक स्वास्थ्य परामर्श, क्लिनिकल थेरेपी, स्कूल काउंसलिंग और व्यवहार शोध।',
      pa: 'ਮਾਨਸਿਕ ਸਿਹਤ ਕਾਊਂਸਲਿੰਗ, ਕਲੀਨਿਕਲ ਥੈਰੇਪੀ, ਸਕੂਲ ਕਾਊਂਸਲਿੰਗ ਅਤੇ ਖੋਜ।',
    },
    introduction: {
      en: 'Psychologists study human behaviour and mental processes. Counselling, School, and Organizational Psychologists work after Masters, while Clinical Psychologists require RCI-approved M.Phil / M.Psy Clinical Psychology licensure.',
      hi: 'मनोवैज्ञानिक मानसिक स्वास्थ्य व व्यवहार का अध्ययन कर परामर्श देते हैं। भारत में क्लिनिकल साइकोलॉजिस्ट के लिए RCI मान्यता प्राप्त प्रशिक्षण व पंजीकरण आवश्यक है।',
      pa: 'ਮਨੋਵਿਗਿਆਨੀ ਮਾਨਸਿਕ ਸਿਹਤ ਅਤੇ ਵਿਵਹਾਰ ਦਾ ਅਧਿਐਨ ਕਰਕੇ ਕਾਊਂਸਲਿੰਗ ਦਿੰਦੇ ਹਨ। ਕਲੀਨਿਕਲ ਪ੍ਰੈਕਟਿਸ ਲਈ RCI ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਡਿਗਰੀ ਜ਼ਰੂਰੀ ਹੈ।',
    },
    eligibility: {
      en: 'Class 12 pass in any stream (Psychology/Biology helpful) -> B.A./B.Sc Psychology -> M.A./M.Sc Psychology -> RCI-approved Clinical program for clinical practice.',
      hi: 'किसी भी स्ट्रीम से 12वीं -> B.A./B.Sc मनोविज्ञान -> M.A./M.Sc मनोविज्ञान -> क्लिनिकल प्रैक्टिस हेतु RCI मान्य कोर्स।',
      pa: 'ਕਿਸੇ ਵੀ ਸਟ੍ਰੀਮ ਤੋਂ 12ਵੀਂ -> B.A./B.Sc ਮਨੋਵਿਗਿਆਨ -> M.A./M.Sc -> ਕਲੀਨਿਕਲ ਪ੍ਰੈਕਟਿਸ ਲਈ RCI ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਕੋਰਸ।',
    },
    requiredStreamAfter10th: {en: 'Arts / Humanities or Science (PCB)', hi: 'आर्ट्स / मानविकी या विज्ञान (PCB)', pa: 'ਆਰਟਸ / ਹਿਊਮੈਨਿਟੀਜ਼ ਜਾਂ ਸਾਇੰਸ (PCB)'},
    subjectsClass11And12: {
      en: 'Psychology (if offered), Biology / Sociology / English',
      hi: 'मनोविज्ञान (यदि स्कूल में हो), जीव विज्ञान / समाजशास्त्र / अंग्रेजी',
      pa: 'ਮਨੋਵਿਗਿਆਨ (ਜੇਕਰ ਉਪਲਬਧ ਹੋਵੇ), ਬਾਇਓਲੋਜੀ / ਸਮਾਜ ਸ਼ਾਸਤਰ / ਅੰਗਰੇਜ਼ੀ',
    },
    requiredCourse: {
      en: 'B.A. / B.Sc (Hons) Psychology -> M.A. / M.Sc Psychology -> RCI M.Phil / M.Psy (Clinical)',
      hi: 'B.A./B.Sc मनोविज्ञान -> M.A./M.Sc मनोविज्ञान -> RCI क्लिनिकल साइकोलॉजी प्रशिक्षण',
      pa: 'B.A./B.Sc ਮਨੋਵਿਗਿਆਨ -> M.A./M.Sc ਮਨੋਵਿਗਿਆਨ -> RCI ਕਲੀਨਿਕਲ ਸਿਖਲਾਈ',
    },
    entranceExams: [
      {name: 'CUET-UG & CUET-PG (Psychology)', conductingBody: 'NTA', url: 'https://cuet.nta.nic.in/'},
      {name: 'NIMHANS / RCI Institute Clinical Psychology Entrance', conductingBody: 'NIMHANS / RCI Institutes', url: 'https://nimhans.ac.in/'},
    ],
    steps: [
      {en: 'Complete B.A. or B.Sc in Psychology (3–4 years) followed by M.A./M.Sc in Psychology (2 years).', hi: 'मनोविज्ञान में स्नातक (3–4 वर्ष) और मास्टर डिग्री (2 वर्ष) पूरी करें।', pa: 'ਮਨੋਵਿਗਿਆਨ ਵਿੱਚ ਗ੍ਰੈਜੂਏਸ਼ਨ (3–4 ਸਾਲ) ਅਤੇ ਮਾਸਟਰ ਡਿਗਰੀ (2 ਸਾਲ) ਪੂਰੀ ਕਰੋ।'},
      {en: 'For Counselling/School roles, complete supervised practicum; for Clinical Psychologist license, complete an RCI-recognized program (check latest RCI/NCAHP guidelines).', hi: 'काउंसलिंग के लिए इंटर्नशिप करें; क्लिनिकल लाइसेंस के लिए RCI मान्यता प्राप्त कोर्स (RCI नियम देखें) पूरा करें।', pa: 'ਕਾਊਂਸਲਿੰਗ ਲਈ ਇੰਟਰਨਸ਼ਿਪ ਕਰੋ; ਕਲੀਨਿਕਲ ਲਾਇਸੈਂਸ ਲਈ RCI ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਕੋਰਸ ਪੂਰਾ ਕਰੋ।'},
      {en: 'Register with Rehabilitation Council of India (RCI) if practicing as a Clinical Psychologist.', hi: 'क्लिनिकल साइकोलॉजिस्ट के रूप में RCI में पंजीकरण कराएं।', pa: 'ਕਲੀਨਿਕਲ ਸਾਈਕੋਲੋਜਿਸਟ ਵਜੋਂ RCI ਵਿੱਚ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਕਰਵਾਓ।'},
    ],
    duration: {en: '5 years (UG+PG for Counselling); 7 years including RCI Clinical program', hi: 'काउंसलिंग हेतु 5 वर्ष (UG+PG); क्लिनिकल लाइसेंस सहित 7 वर्ष', pa: 'ਕਾਊਂਸਲਿੰਗ ਲਈ 5 ਸਾਲ (UG+PG); ਕਲੀਨਿਕਲ ਲਾਇਸੈਂਸ ਸਮੇਤ 7 ਸਾਲ'},
    estimatedExpenses: {
      en: 'Central/State Universities (DU, NIMHANS, BHU, PU): INR 15,000–60,000/yr; Private: INR 1–3 Lakh/yr (Sample estimate).',
      hi: 'सरकारी/केंद्रीय विश्वविद्यालय: ₹15,000–₹60,000/वर्ष; निजी: ₹1–₹3 लाख/वर्ष (अनुमानित)।',
      pa: 'ਸਰਕਾਰੀ/ਕੇਂਦਰੀ ਯੂਨੀਵਰਸਿਟੀਆਂ: ₹15,000–₹60,000/ਸਾਲ; ਪ੍ਰਾਈਵੇਟ: ₹1–₹3 ਲੱਖ/ਸਾਲ (ਅੰਦਾਜ਼ਨ)।',
    },
    govtOpportunities: {
      en: 'AIIMS / NIMHANS / Govt Hospital Clinical Psychologists, School Counsellors (KVS/State), DRDO DIPR Defence Psychologist, Social Welfare Boards.',
      hi: 'AIIMS/NIMHANS व सरकारी अस्पताल, सरकारी स्कूल काउंसलर, DRDO रक्षा मनोवैज्ञानिक।',
      pa: 'AIIMS/NIMHANS ਤੇ ਸਰਕਾਰੀ ਹਸਪਤਾਲ, ਸਕੂਲ ਕਾਊਂਸਲਰ, DRDO ਰੱਖਿਆ ਮਨੋਵਿਗਿਆਨੀ।',
    },
    privateOpportunities: {
      en: 'Hospitals, Mental Health Clinics, Corporate HR & Employee Wellbeing, Career Counselling, Private Practice.',
      hi: 'निजी अस्पताल, मानसिक स्वास्थ्य क्लिनिक, कॉर्पोरेट HR, करियर काउंसलिंग व स्वतंत्र प्रैक्टिस।',
      pa: 'ਪ੍ਰਾਈਵੇਟ ਹਸਪਤਾਲ, ਮਾਨਸਿਕ ਸਿਹਤ ਕਲੀਨਿਕ, ਕਾਰਪੋਰੇਟ HR, ਕਰੀਅਰ ਕਾਊਂਸਲਿੰਗ।',
    },
    salaryInfo: {
      govtScale: {
        en: 'Govt Clinical Psychologist / School Counsellor typically Pay Level 7–10 (Basic INR 44,900–56,100)',
        hi: 'सरकारी क्लिनिकल साइकोलॉजिस्ट/काउंसलर: Pay Level 7–10 (मूल ₹44,900–₹56,100)',
        pa: 'ਸਰਕਾਰੀ ਕਲੀਨਿਕਲ ਮਨੋਵਿਗਿਆਨੀ/ਕਾਊਂਸਲਰ: Pay Level 7–10 (ਮੁੱਢਲੀ ₹44,900–₹56,100)',
      },
      privateRange: {
        en: 'Illustrative early-career counselling range: approx. INR 3.5–8 LPA; licensed clinical specialists higher',
        hi: 'निजी क्षेत्र प्रारंभिक अनुमान: लगभग ₹3.5–₹8 लाख/वर्ष',
        pa: 'ਪ੍ਰਾਈਵੇਟ ਖੇਤਰ ਸ਼ੁਰੂਆਤੀ ਅੰਦਾਜ਼ਾ: ਲਗਭਗ ₹3.5–₹8 ਲੱਖ/ਸਾਲ',
      },
      source: '7th CPC Healthcare / Academic Scale & Illustrative Sample',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: true,
    },
    alternativePaths: [
      {en: 'Psychiatrist (via MBBS + MD Psychiatry), HR Specialist, Special Educator, Behavioural Researcher', hi: 'साइकियाट्रिस्ट (MBBS + MD), HR विशेषज्ञ, स्पेशल एजुकेटर', pa: 'ਸਾਈਕਿਆਟ੍ਰਿਸਟ (MBBS + MD), HR ਮਾਹਰ, ਸਪੈਸ਼ਲ ਐਜੂਕੇਟਰ'},
    ],
    officialWebsites: [
      {label: 'Rehabilitation Council of India (RCI)', url: 'https://rehabcouncil.nic.in/'},
      {label: 'NIMHANS Bengaluru', url: 'https://nimhans.ac.in/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
];
