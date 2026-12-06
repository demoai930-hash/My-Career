import {CareerRoadmap} from '../types/career';

export const CAREERS_PART_1: CareerRoadmap[] = [
  {
    id: 'doctor',
    sectorId: 'medical',
    title: {en: 'Doctor (MBBS)', hi: 'डॉक्टर (MBBS चिकित्सक)', pa: 'ਡਾਕਟਰ (MBBS)'},
    shortTagline: {
      en: 'Diagnose, treat, and save lives across hospitals, clinics, and public health.',
      hi: 'अस्पतालों, क्लिनिक और जन-स्वास्थ्य में रोगों की जांच व उपचार।',
      pa: 'ਹਸਪਤਾਲਾਂ, ਕਲੀਨਿਕਾਂ ਅਤੇ ਜਨ-ਸਿਹਤ ਵਿੱਚ ਬਿਮਾਰੀਆਂ ਦਾ ਇਲਾਜ।',
    },
    introduction: {
      en: 'Medical doctors (MBBS) diagnose illnesses, prescribe evidence-based treatment, perform medical procedures, and lead preventive healthcare in government and private hospitals across India.',
      hi: 'MBBS डॉक्टर रोगों का निदान करते हैं, उपचार लिखते हैं और भारत के सरकारी व निजी अस्पतालों में स्वास्थ्य सेवाएं देते हैं।',
      pa: 'MBBS ਡਾਕਟਰ ਬਿਮਾਰੀਆਂ ਦੀ ਜਾਂਚ ਕਰਦੇ ਹਨ, ਇਲਾਜ ਦੱਸਦੇ ਹਨ ਅਤੇ ਭਾਰਤ ਦੇ ਸਰਕਾਰੀ ਤੇ ਪ੍ਰਾਈਵੇਟ ਹਸਪਤਾਲਾਂ ਵਿੱਚ ਸੇਵਾਵਾਂ ਦਿੰਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'Class 12 pass with Physics, Chemistry, Biology/Biotech & English (50% aggregate for General; 40% SC/ST/OBC per NMC/NTA norms) and minimum 17 years age.',
      hi: 'भौतिकी, रसायन, जीव विज्ञान और अंग्रेजी के साथ 12वीं उत्तीर्ण (सामान्य 50%, आरक्षित 40%) और न्यूनतम आयु 17 वर्ष।',
      pa: 'ਫਿਜ਼ਿਕਸ, ਕੈਮਿਸਟਰੀ, ਬਾਇਓਲੋਜੀ ਅਤੇ ਅੰਗਰੇਜ਼ੀ ਨਾਲ 12ਵੀਂ ਪਾਸ (ਜਨਰਲ 50%, ਰਾਖਵੀਂ ਸ਼੍ਰੇਣੀ 40%) ਅਤੇ ਘੱਟੋ-ਘੱਟ ਉਮਰ 17 ਸਾਲ।',
    },
    requiredStreamAfter10th: {
      en: 'Science Medical (PCB)',
      hi: 'विज्ञान मेडिकल (PCB)',
      pa: 'ਸਾਇੰਸ ਮੈਡੀਕਲ (PCB)',
    },
    subjectsClass11And12: {
      en: 'Physics, Chemistry, Biology (Botany & Zoology), English',
      hi: 'भौतिक विज्ञान, रसायन विज्ञान, जीव विज्ञान, अंग्रेजी',
      pa: 'ਫਿਜ਼ਿਕਸ, ਕੈਮਿਸਟਰੀ, ਬਾਇਓਲੋਜੀ, ਅੰਗਰੇਜ਼ੀ',
    },
    requiredCourse: {
      en: 'MBBS (Bachelor of Medicine & Bachelor of Surgery) + optional MD/MS specialization',
      hi: 'MBBS डिग्री + वैकल्पिक MD/MS विशेषज्ञता',
      pa: 'MBBS ਡਿਗਰੀ + ਵਿਕਲਪਿਕ MD/MS ਸਪੈਸ਼ਲਾਈਜ਼ੇਸ਼ਨ',
    },
    entranceExams: [
      {name: 'NEET-UG', conductingBody: 'National Testing Agency (NTA)', url: 'https://neet.nta.nic.in/'},
      {name: 'NEET-PG / INI-CET (Post-MBBS)', conductingBody: 'NBEMS / AIIMS', url: 'https://natboard.edu.in/'},
    ],
    steps: [
      {en: 'Choose PCB in Class 11–12 and master NCERT Biology, Chemistry & Physics.', hi: 'कक्षा 11–12 में PCB चुनें और NCERT की गहन तैयारी करें।', pa: '11ਵੀਂ–12ਵੀਂ ਵਿੱਚ PCB ਚੁਣੋ ਅਤੇ NCERT ਚੰਗੀ ਤਰ੍ਹਾਂ ਪੜ੍ਹੋ।'},
      {en: 'Qualify NEET-UG with competitive percentile and participate in MCC / State medical counselling.', hi: 'NEET-UG उत्तीर्ण कर MCC या राज्य काउंसलिंग में भाग लें।', pa: 'NEET-UG ਪਾਸ ਕਰਕੇ MCC ਜਾਂ ਰਾਜ ਕਾਊਂਸਲਿੰਗ ਵਿੱਚ ਭਾਗ ਲਓ।'},
      {en: 'Complete 4.5 years of MBBS academics plus 1-year compulsory rotating internship.', hi: '4.5 वर्ष MBBS और 1 वर्ष अनिवार्य इंटर्नशिप पूरी करें।', pa: '4.5 ਸਾਲ MBBS ਅਤੇ 1 ਸਾਲ ਲਾਜ਼ਮੀ ਇੰਟਰਨਸ਼ਿਪ ਪੂਰੀ ਕਰੋ।'},
      {en: 'Register with State Medical Council / NMC to practice, or clear NEET-PG for MD/MS.', hi: 'NMC/राज्य मेडिकल काउंसिल में पंजीकरण कराएं या MD/MS के लिए NEET-PG दें।', pa: 'NMC/ਰਾਜ ਮੈਡੀਕਲ ਕੌਂਸਲ ਵਿੱਚ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਕਰਵਾਓ ਜਾਂ MD/MS ਲਈ NEET-PG ਦਿਓ।'},
    ],
    duration: {
      en: '5.5 years (MBBS + 1-year internship); +3 years for MD/MS',
      hi: '5.5 वर्ष (MBBS + 1 वर्ष इंटर्नशिप); MD/MS के लिए +3 वर्ष',
      pa: '5.5 ਸਾਲ (MBBS + 1 ਸਾਲ ਇੰਟਰਨਸ਼ਿਪ); MD/MS ਲਈ +3 ਸਾਲ',
    },
    estimatedExpenses: {
      en: 'Govt Medical Colleges: approx. INR 50,000–5 Lakh total; Private Colleges: INR 50 Lakh–1.2 Crore+ (Sample estimate — verify college fee notice).',
      hi: 'सरकारी कॉलेज: लगभग ₹50,000–₹5 लाख कुल; निजी कॉलेज: ₹50 लाख–₹1.2 करोड़+ (अनुमानित)।',
      pa: 'ਸਰਕਾਰੀ ਕਾਲਜ: ਲਗਭਗ ₹50,000–₹5 ਲੱਖ ਕੁੱਲ; ਪ੍ਰਾਈਵੇਟ ਕਾਲਜ: ₹50 ਲੱਖ–₹1.2 ਕਰੋੜ+ (ਅੰਦਾਜ਼ਨ)।',
    },
    govtOpportunities: {
      en: 'AIIMS, Central Health Services (UPSC CMS), State Medical Officer, Armed Forces Medical Services (AFMS), ESIC & Railway Hospitals.',
      hi: 'AIIMS, UPSC CMS, राज्य चिकित्सा अधिकारी, सेना चिकित्सा कोर (AFMS), रेलवे व ESIC अस्पताल।',
      pa: 'AIIMS, UPSC CMS, ਰਾਜ ਮੈਡੀਕਲ ਅਧਿਕਾਰੀ, ਫ਼ੌਜ ਮੈਡੀਕਲ ਕੋਰ, ਰੇਲਵੇ ਤੇ ESIC ਹਸਪਤਾਲ।',
    },
    privateOpportunities: {
      en: 'Corporate multispecialty hospitals, private clinics, telemedicine, clinical research & medical education.',
      hi: 'निजी मल्टीस्पेशलिटी अस्पताल, स्वयं का क्लिनिक, टेलीमेडिसिन व क्लिनिकल शोध।',
      pa: 'ਪ੍ਰਾਈਵੇਟ ਮਲਟੀਸਪੈਸ਼ਲਿਟੀ ਹਸਪਤਾਲ, ਨਿੱਜੀ ਕਲੀਨਿਕ, ਟੈਲੀਮੈਡੀਸਿਨ ਅਤੇ ਖੋਜ।',
    },
    salaryInfo: {
      govtScale: {
        en: 'Central Govt Medical Officer starts at 7th CPC Pay Level 10 (Basic INR 56,100 + NPA & allowances)',
        hi: 'केंद्र सरकार में Pay Level 10 (मूल वेतन ₹56,100 + NPA व भत्ते)',
        pa: 'ਕੇਂਦਰ ਸਰਕਾਰ ਵਿੱਚ Pay Level 10 (ਮੁੱਢਲੀ ਤਨਖਾਹ ₹56,100 + NPA ਅਤੇ ਭੱਤੇ)',
      },
      privateRange: {
        en: 'Illustrative early-career MBBS in private hospitals: approx. INR 6–12 LPA; MD/MS specialists higher',
        hi: 'निजी अस्पतालों में प्रारंभिक MBBS: लगभग ₹6–12 लाख/वर्ष (अनुमानित)',
        pa: 'ਪ੍ਰਾਈਵੇਟ ਹਸਪਤਾਲਾਂ ਵਿੱਚ ਸ਼ੁਰੂਆਤੀ MBBS: ਲਗਭਗ ₹6–12 ਲੱਖ/ਸਾਲ (ਅੰਦਾਜ਼ਨ)',
      },
      source: '7th Central Pay Commission Matrix (Govt) & Illustrative Industry Sample',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: true,
    },
    alternativePaths: [
      {en: 'BDS (Dental), BAMS / BHMS (AYUSH), B.Sc Nursing, BPT (Physiotherapy)', hi: 'BDS, BAMS/BHMS, B.Sc नर्सिंग, फिजियोथेरेपी (BPT)', pa: 'BDS, BAMS/BHMS, B.Sc ਨਰਸਿੰਗ, ਫਿਜ਼ੀਓਥੈਰੇਪੀ (BPT)'},
      {en: 'Biomedical Research or Public Health (MPH)', hi: 'बायोमेडिकल रिसर्च या पब्लिक हेल्थ (MPH)', pa: 'ਬਾਇਓਮੈਡੀਕਲ ਰਿਸਰਚ ਜਾਂ ਪਬਲਿਕ ਹੈਲਥ (MPH)'},
    ],
    officialWebsites: [
      {label: 'National Medical Commission (NMC)', url: 'https://www.nmc.org.in/'},
      {label: 'NTA NEET-UG Portal', url: 'https://neet.nta.nic.in/'},
      {label: 'Medical Counselling Committee (MCC)', url: 'https://mcc.nic.in/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'judge',
    sectorId: 'law',
    title: {en: 'Judge (Judicial Services)', hi: 'जज (न्यायिक सेवा अधिकारी)', pa: 'ਜੱਜ (ਨਿਆਂਇਕ ਸੇਵਾ)'},
    shortTagline: {
      en: 'Preside over civil and criminal courts to deliver impartial justice under Indian law.',
      hi: 'भारतीय संविधान और कानून के अंतर्गत सिविल व आपराधिक न्यायालयों में न्याय प्रदान करना।',
      pa: 'ਭਾਰਤੀ ਕਾਨੂੰਨ ਅਤੇ ਸੰਵਿਧਾਨ ਅਧੀਨ ਅਦਾਲਤਾਂ ਵਿੱਚ ਨਿਆਂ ਪ੍ਰਦਾਨ ਕਰਨਾ।',
    },
    introduction: {
      en: 'Judicial Officers (Civil Judge Junior Division / Judicial Magistrate) hear evidence, interpret statutes, and deliver binding verdicts in District and Sessions Courts across Indian states.',
      hi: 'न्यायिक अधिकारी (सिविल जज / न्यायिक मजिस्ट्रेट) जिला व सत्र न्यायालयों में मामलों की सुनवाई कर निर्णय सुनाते हैं।',
      pa: 'ਨਿਆਂਇਕ ਅਧਿਕਾਰੀ (ਸਿਵਲ ਜੱਜ / ਜੁਡੀਸ਼ੀਅਲ ਮੈਜਿਸਟਰੇਟ) ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤਾਂ ਵਿੱਚ ਕੇਸਾਂ ਦੀ ਸੁਣਵਾਈ ਤੇ ਫ਼ੈਸਲੇ ਕਰਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'Recognized LL.B degree (3-year or 5-year integrated) + enrolment as Advocate under Advocates Act + state-notified minimum practice/age rules (verify recent Supreme Court & High Court PCS-J rules).',
      hi: 'मान्यता प्राप्त LL.B डिग्री + अधिवक्ता पंजीकरण + राज्य न्यायिक सेवा (PCS-J) की वर्तमान पात्रता शर्तें।',
      pa: 'ਮਾਨਤਾ ਪ੍ਰਾਪਤ LL.B ਡਿਗਰੀ + ਵਕੀਲ ਵਜੋਂ ਰਜਿਸਟ੍ਰੇਸ਼ਨ + ਰਾਜ ਨਿਆਂਇਕ ਸੇਵਾ (PCS-J) ਦੇ ਮੌਜੂਦਾ ਨਿਯਮ।',
    },
    requiredStreamAfter10th: {
      en: 'Any Stream (Arts / Commerce / Science — Arts with Political Science is popular)',
      hi: 'कोई भी स्ट्रीम (Arts/Commerce/Science — राजनीति विज्ञान उपयोगी)',
      pa: 'ਕੋਈ ਵੀ ਸਟ੍ਰੀਮ (Arts/Commerce/Science — ਪੋਲੀਟੀਕਲ ਸਾਇੰਸ ਲਾਭਦਾਇਕ)',
    },
    subjectsClass11And12: {
      en: 'English + Political Science, History, Economics, Legal Studies (or Commerce/Science)',
      hi: 'अंग्रेजी + राजनीति विज्ञान, इतिहास, अर्थशास्त्र, लीगल स्टडीज (या कॉमर्स/विज्ञान)',
      pa: 'ਅੰਗਰੇਜ਼ੀ + ਰਾਜਨੀਤੀ ਵਿਗਿਆਨ, ਇਤਿਹਾਸ, ਅਰਥਸ਼ਾਸਤਰ (ਜਾਂ ਕਾਮਰਸ/ਸਾਇੰਸ)',
    },
    requiredCourse: {
      en: '5-Year Integrated LL.B (B.A. LL.B / BBA LL.B) after 12th OR 3-Year LL.B after graduation',
      hi: '12वीं के बाद 5-वर्षीय LL.B या स्नातक के बाद 3-वर्षीय LL.B',
      pa: '12ਵੀਂ ਤੋਂ ਬਾਅਦ 5-ਸਾਲਾ LL.B ਜਾਂ ਗ੍ਰੈਜੂਏਸ਼ਨ ਤੋਂ ਬਾਅਦ 3-ਸਾਲਾ LL.B',
    },
    entranceExams: [
      {name: 'CLAT / AILET / State Law CET', conductingBody: 'Consortium of NLUs / NLU Delhi', url: 'https://consortiumofnlus.ac.in/'},
      {name: 'State Judicial Services Exam (PCS-J)', conductingBody: 'Respective State High Court / PSC', url: 'https://doj.gov.in/'},
    ],
    steps: [
      {en: 'Complete Class 12 in any stream and clear CLAT/AILET/University Law Entrance for LL.B.', hi: '12वीं के बाद CLAT या विश्वविद्यालय प्रवेश परीक्षा से LL.B में दाखिला लें।', pa: '12ਵੀਂ ਤੋਂ ਬਾਅਦ CLAT ਜਾਂ ਯੂਨੀਵਰਸਿਟੀ ਟੈਸਟ ਰਾਹੀਂ LL.B ਵਿੱਚ ਦਾਖਲਾ ਲਓ।'},
      {en: 'Master Constitutional Law, BNS/BNSS/BSA (criminal codes), CPC, Contract & Evidence.', hi: 'संविधान, दीवानी (CPC), संविदा और नई आपराधिक संहिताओं (BNS/BNSS/BSA) का अध्ययन करें।', pa: 'ਸੰਵਿਧਾਨ, ਸਿਵਲ ਤੇ ਅਪਰਾਧਿਕ ਕਾਨੂੰਨਾਂ (BNS/BNSS/BSA) ਦੀ ਡੂੰਘੀ ਪੜ੍ਹਾਈ ਕਰੋ।'},
      {en: 'Clear AIBE and check current High Court / State PCS-J notification for practice requirements.', hi: 'AIBE उत्तीर्ण करें और अपने राज्य के High Court / PCS-J नियम जांचें।', pa: 'AIBE ਪਾਸ ਕਰੋ ਅਤੇ ਆਪਣੇ ਰਾਜ ਦੇ High Court / PCS-J ਨਿਯਮਾਂ ਦੀ ਜਾਂਚ ਕਰੋ।'},
      {en: 'Qualify Preliminary, Mains, and Interview stages of State Judicial Services (PCS-J).', hi: 'राज्य न्यायिक सेवा (प्रारंभिक, मुख्य और साक्षात्कार) परीक्षा उत्तीर्ण करें।', pa: 'ਰਾਜ ਨਿਆਂਇਕ ਸੇਵਾ (ਪ੍ਰੀ, ਮੇਨਜ਼ ਅਤੇ ਇੰਟਰਵਿਊ) ਪ੍ਰੀਖਿਆ ਪਾਸ ਕਰੋ।'},
    ],
    duration: {
      en: '5 years (Integrated LL.B) or 6 years (Graduation + 3-yr LL.B) + exam/practice prep',
      hi: '5 वर्ष (इंटीग्रेटेड LL.B) या 6 वर्ष (स्नातक + 3-वर्षीय LL.B) + परीक्षा तैयारी',
      pa: '5 ਸਾਲ (ਇੰਟੀਗ੍ਰੇਟਿਡ LL.B) ਜਾਂ 6 ਸਾਲ (ਗ੍ਰੈਜੂਏਸ਼ਨ + 3-ਸਾਲਾ LL.B) + ਤਿਆਰੀ',
    },
    estimatedExpenses: {
      en: 'State/Central Law Faculties: approx. INR 10,000–60,000/yr; NLUs: INR 2.5–4.2 Lakh/yr (Sample estimate).',
      hi: 'सरकारी लॉ कॉलेज: ₹10,000–₹60,000/वर्ष; NLU: ₹2.5–₹4.2 लाख/वर्ष (अनुमानित)।',
      pa: 'ਸਰਕਾਰੀ ਲਾਅ ਕਾਲਜ: ₹10,000–₹60,000/ਸਾਲ; NLU: ₹2.5–₹4.2 ਲੱਖ/ਸਾਲ (ਅੰਦਾਜ਼ਨ)।',
    },
    govtOpportunities: {
      en: 'Civil Judge (Junior Division), Judicial Magistrate, Additional District Judge (Higher Judicial Service), Tribunal Members.',
      hi: 'सिविल जज (जूनियर डिवीजन), न्यायिक मजिस्ट्रेट, अतिरिक्त जिला जज (HJS)।',
      pa: 'ਸਿਵਲ ਜੱਜ (ਜੂਨੀਅਰ ਡਿਵੀਜ਼ਨ), ਜੁਡੀਸ਼ੀਅਲ ਮੈਜਿਸਟਰੇਟ, ਵਧੀਕ ਜ਼ਿਲ੍ਹਾ ਜੱਜ।',
    },
    privateOpportunities: {
      en: 'Retired judges serve in Arbitration, Mediation, Tribunals, and Legal Advisory.',
      hi: 'अनुभव के बाद मध्यस्थता (Arbitration), ट्रिब्यूनल व कानूनी सलाहकार भूमिकाएं।',
      pa: 'ਤਜਰਬੇ ਤੋਂ ਬਾਅਦ ਆਰਬਿਟ੍ਰੇਸ਼ਨ, ਟ੍ਰਿਬਿਊਨਲ ਅਤੇ ਕਾਨੂੰਨੀ ਸਲਾਹਕਾਰ ਭੂਮਿਕਾਵਾਂ।',
    },
    salaryInfo: {
      govtScale: {
        en: 'Second National Judicial Pay Commission (SNJPC) entry Civil Judge (Jr Div) Basic Pay starts at INR 77,840 + DA & judicial allowances',
        hi: 'द्वितीय राष्ट्रीय न्यायिक वेतन आयोग (SNJPC) के अनुसार प्रारंभिक मूल वेतन ₹77,840 + भत्ते',
        pa: 'SNJPC ਤਨਖਾਹ ਕਮਿਸ਼ਨ ਅਨੁਸਾਰ ਸਿਵਲ ਜੱਜ ਦੀ ਸ਼ੁਰੂਆਤੀ ਮੁੱਢਲੀ ਤਨਖਾਹ ₹77,840 + ਭੱਤੇ',
      },
      privateRange: {
        en: 'Purely a Constitutional / Government Judicial post (not a private-sector role)',
        hi: 'यह पूर्णतः संवैधानिक/सरकारी न्यायिक पद है',
        pa: 'ਇਹ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸੰਵਿਧਾਨਕ ਅਤੇ ਸਰਕਾਰੀ ਨਿਆਂਇਕ ਅਹੁਦਾ ਹੈ',
      },
      source: 'Second National Judicial Pay Commission (Dept of Justice, Govt of India)',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: false,
    },
    alternativePaths: [
      {en: 'Advocate / Senior Counsel, JAG Officer (Indian Army Legal Branch), Public Prosecutor', hi: 'अधिवक्ता, JAG अधिकारी (भारतीय सेना), लोक अभियोजक', pa: 'ਵਕੀਲ, JAG ਅਧਿਕਾਰੀ (ਫ਼ੌਜ), ਸਰਕਾਰੀ ਵਕੀਲ'},
    ],
    officialWebsites: [
      {label: 'Department of Justice, India', url: 'https://doj.gov.in/'},
      {label: 'Bar Council of India', url: 'https://www.barcouncilofindia.org/'},
      {label: 'Consortium of NLUs (CLAT)', url: 'https://consortiumofnlus.ac.in/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'advocate',
    sectorId: 'law',
    title: {en: 'Advocate (Lawyer)', hi: 'अधिवक्ता (वकील)', pa: 'ਵਕੀਲ (ਐਡਵੋਕੇਟ)'},
    shortTagline: {
      en: 'Represent clients in courts, draft legal agreements, and advise corporations or citizens.',
      hi: 'न्यायालयों में पक्षकारों की पैरवी करना, कानूनी दस्तावेज बनाना और सलाह देना।',
      pa: 'ਅਦਾਲਤਾਂ ਵਿੱਚ ਕੇਸ ਲੜਨਾ, ਕਾਨੂੰਨੀ ਦਸਤਾਵੇਜ਼ ਤਿਆਰ ਕਰਨਾ ਅਤੇ ਸਲਾਹ ਦੇਣਾ।',
    },
    introduction: {
      en: 'Advocates practice across District Courts, High Courts, Supreme Court, and corporate law firms, handling civil, criminal, constitutional, tax, and intellectual property matters.',
      hi: 'अधिवक्ता जिला न्यायालय, उच्च न्यायालय, सर्वोच्च न्यायालय व कॉर्पोरेट फर्मों में दीवानी, फौजदारी, कर और संवैधानिक मामलों में वकालत करते हैं।',
      pa: 'ਵਕੀਲ ਜ਼ਿਲ੍ਹਾ ਅਦਾਲਤਾਂ, ਹਾਈ ਕੋਰਟ, ਸੁਪਰੀਮ ਕੋਰਟ ਅਤੇ ਕਾਰਪੋਰੇਟ ਫਰਮਾਂ ਵਿੱਚ ਸਿਵਲ, ਫੌਜਦਾਰੀ ਅਤੇ ਟੈਕਸ ਕੇਸਾਂ ਦੀ ਪੈਰਵੀ ਕਰਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'Class 12 pass (45% General / 40% SC-ST per BCI rules) for 5-year LL.B, OR Graduation for 3-year LL.B, plus passing AIBE.',
      hi: '5-वर्षीय LL.B के लिए 12वीं (45% सामान्य / 40% SC-ST) या 3-वर्षीय LL.B के लिए स्नातक + AIBE उत्तीर्ण।',
      pa: '5-ਸਾਲਾ LL.B ਲਈ 12ਵੀਂ (45% ਜਨਰਲ / 40% SC-ST) ਜਾਂ ਗ੍ਰੈਜੂਏਸ਼ਨ + AIBE ਪਾਸ।',
    },
    requiredStreamAfter10th: {en: 'Any Stream (Arts / Commerce / Science)', hi: 'कोई भी स्ट्रीम', pa: 'ਕੋਈ ਵੀ ਸਟ੍ਰੀਮ'},
    subjectsClass11And12: {
      en: 'English + Political Science, History, Economics, Accountancy or Legal Studies',
      hi: 'अंग्रेजी + राजनीति विज्ञान, इतिहास, अर्थशास्त्र, लेखाशास्त्र या लीगल स्टडीज',
      pa: 'ਅੰਗਰੇਜ਼ੀ + ਰਾਜਨੀਤੀ ਵਿਗਿਆਨ, ਇਤਿਹਾਸ, ਅਰਥਸ਼ਾਸਤਰ ਜਾਂ ਕਾਮਰਸ',
    },
    requiredCourse: {
      en: 'B.A. LL.B / BBA LL.B / B.Com LL.B (5 years) OR 3-Year LL.B',
      hi: 'B.A. LL.B / BBA LL.B (5 वर्ष) या 3-वर्षीय LL.B',
      pa: 'B.A. LL.B / BBA LL.B (5 ਸਾਲ) ਜਾਂ 3-ਸਾਲਾ LL.B',
    },
    entranceExams: [
      {name: 'CLAT / AILET / CUET-UG / MH-CET Law', conductingBody: 'NLUs / NTA / State Cells', url: 'https://consortiumofnlus.ac.in/'},
      {name: 'All India Bar Examination (AIBE)', conductingBody: 'Bar Council of India', url: 'https://www.allindiabarexamination.com/'},
    ],
    steps: [
      {en: 'Gain admission to a BCI-approved Law University/College via CLAT or State/University test.', hi: 'BCI मान्यता प्राप्त लॉ कॉलेज में प्रवेश लें।', pa: 'BCI ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਲਾਅ ਕਾਲਜ ਵਿੱਚ ਦਾਖਲਾ ਲਓ।'},
      {en: 'Complete internships under advocates, judges, or law firms during LL.B semesters.', hi: 'पढ़ाई के दौरान कोर्ट, वकीलों और लॉ फर्मों में इंटर्नशिप करें।', pa: 'ਪੜ੍ਹਾਈ ਦੌਰਾਨ ਅਦਾਲਤਾਂ ਅਤੇ ਲਾਅ ਫਰਮਾਂ ਵਿੱਚ ਇੰਟਰਨਸ਼ਿਪ ਕਰੋ।'},
      {en: 'Enrol with your State Bar Council and pass the All India Bar Examination (AIBE) for Certificate of Practice.', hi: 'राज्य बार काउंसिल में पंजीकरण कराकर AIBE परीक्षा पास करें।', pa: 'ਰਾਜ ਬਾਰ ਕੌਂਸਲ ਵਿੱਚ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਕਰਵਾ ਕੇ AIBE ਪ੍ਰੀਖਿਆ ਪਾਸ ਕਰੋ।'},
    ],
    duration: {en: '5 years (after 12th) or 3 years (after graduation)', hi: '5 वर्ष (12वीं बाद) या 3 वर्ष (स्नातक बाद)', pa: '5 ਸਾਲ (12ਵੀਂ ਤੋਂ ਬਾਅਦ) ਜਾਂ 3 ਸਾਲ (ਗ੍ਰੈਜੂਏਸ਼ਨ ਤੋਂ ਬਾਅਦ)'},
    estimatedExpenses: {
      en: 'Govt Universities: INR 10,000–60,000/yr; NLUs & Private: INR 1.5–4.5 Lakh/yr (Sample estimate).',
      hi: 'सरकारी विश्वविद्यालय: ₹10,000–₹60,000/वर्ष; NLU/निजी: ₹1.5–₹4.5 लाख/वर्ष (अनुमानित)।',
      pa: 'ਸਰਕਾਰੀ ਯੂਨੀਵਰਸਿਟੀ: ₹10,000–₹60,000/ਸਾਲ; NLU/ਪ੍ਰਾਈਵੇਟ: ₹1.5–₹4.5 ਲੱਖ/ਸਾਲ (ਅੰਦਾਜ਼ਨ)।',
    },
    govtOpportunities: {
      en: 'Assistant Public Prosecutor, Government Advocate, PSU Law Officer (IBPS SO Law, SEBI, RBI), Army JAG.',
      hi: 'सहायक लोक अभियोजक, सरकारी वकील, PSU व बैंक लॉ ऑफिसर (IBPS SO), सेना JAG।',
      pa: 'ਸਰਕਾਰੀ ਵਕੀਲ, PSU ਤੇ ਬੈਂਕ ਲਾਅ ਅਫਸਰ (IBPS SO), ਫ਼ੌਜ JAG।',
    },
    privateOpportunities: {
      en: 'Independent Litigation Practice, Corporate Law Firms, In-House Legal Counsel, Tax & IP Advisory.',
      hi: 'स्वतंत्र वकालत, कॉर्पोरेट लॉ फर्म, कंपनी कानूनी सलाहकार, कर व IP विशेषज्ञ।',
      pa: 'ਆਜ਼ਾਦ ਵਕਾਲਤ, ਕਾਰਪੋਰੇਟ ਲਾਅ ਫਰਮ, ਕੰਪਨੀ ਕਾਨੂੰਨੀ ਸਲਾਹਕਾਰ।',
    },
    salaryInfo: {
      govtScale: {
        en: 'Govt Law Officers / Prosecutors typically Pay Level 7–10 (INR 44,900–56,100+ basic)',
        hi: 'सरकारी लॉ ऑफिसर/अभियोजक: Pay Level 7–10 (मूल ₹44,900–₹56,100+)',
        pa: 'ਸਰਕਾਰੀ ਲਾਅ ਅਫਸਰ: Pay Level 7–10 (ਮੁੱਢਲੀ ਤਨਖਾਹ ₹44,900–₹56,100+)',
      },
      privateRange: {
        en: 'Illustrative range: District litigation starts modest (INR 2–5 LPA), Tier-1 corporate law firms INR 12–18+ LPA',
        hi: 'अनुमानित: प्रारंभिक वकालत ₹2–5 लाख/वर्ष; बड़ी कॉर्पोरेट लॉ फर्म ₹12–18+ लाख/वर्ष',
        pa: 'ਅੰਦਾਜ਼ਨ: ਸ਼ੁਰੂਆਤੀ ਵਕਾਲਤ ₹2–5 ਲੱਖ/ਸਾਲ; ਵੱਡੀਆਂ ਕਾਰਪੋਰੇਟ ਫਰਮਾਂ ₹12–18+ ਲੱਖ/ਸਾਲ',
      },
      source: '7th CPC Reference & Illustrative Legal Market Sample',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: true,
    },
    alternativePaths: [
      {en: 'Judicial Services (Judge), Company Secretary (ICSI), Policy Analyst', hi: 'न्यायिक सेवा (जज), कंपनी सेक्रेटरी (CS), नीति विश्लेषक', pa: 'ਨਿਆਂਇਕ ਸੇਵਾ (ਜੱਜ), ਕੰਪਨੀ ਸੈਕਟਰੀ (CS), ਨੀਤੀ ਵਿਸ਼ਲੇਸ਼ਕ'},
    ],
    officialWebsites: [
      {label: 'Bar Council of India', url: 'https://www.barcouncilofindia.org/'},
      {label: 'All India Bar Examination', url: 'https://www.allindiabarexamination.com/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'engineer',
    sectorId: 'engineering',
    title: {en: 'Engineer (B.Tech / B.E.)', hi: 'इंजीनियर (B.Tech / B.E.)', pa: 'ਇੰਜੀਨੀਅਰ (B.Tech / B.E.)'},
    shortTagline: {
      en: 'Design infrastructure, machines, electronics, power systems, and industrial solutions.',
      hi: 'बुनियादी ढांचे, मशीनों, इलेक्ट्रॉनिक्स, ऊर्जा और आधुनिक तकनीक का निर्माण।',
      pa: 'ਇਮਾਰਤਾਂ, ਮਸ਼ੀਨਾਂ, ਇਲੈਕਟ੍ਰਾਨਿਕਸ, ਊਰਜਾ ਅਤੇ ਤਕਨੀਕੀ ਪ੍ਰਣਾਲੀਆਂ ਦਾ ਨਿਰਮਾਣ।',
    },
    introduction: {
      en: 'Engineers apply mathematics and physics to solve real-world problems across Civil, Mechanical, Electrical, Electronics, Chemical, Aerospace, and Computer disciplines.',
      hi: 'इंजीनियर सिविल, मैकेनिकल, इलेक्ट्रिकल, इलेक्ट्रॉनिक्स और कंप्यूटर क्षेत्रों में गणित व विज्ञान से व्यावहारिक समाधान बनाते हैं।',
      pa: 'ਇੰਜੀਨੀਅਰ ਸਿਵਲ, ਮਕੈਨੀਕਲ, ਇਲੈਕਟ੍ਰੀਕਲ, ਇਲੈਕਟ੍ਰਾਨਿਕਸ ਅਤੇ ਕੰਪਿਊਟਰ ਖੇਤਰਾਂ ਵਿੱਚ ਤਕਨੀਕੀ ਹੱਲ ਤਿਆਰ ਕਰਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'Class 12 pass with Physics, Chemistry & Mathematics (or 3-year Polytechnic Diploma for lateral entry to 2nd year B.Tech).',
      hi: 'भौतिकी, रसायन और गणित (PCM) के साथ 12वीं उत्तीर्ण (या 3-वर्षीय पॉलिटेक्निक डिप्लोमा)।',
      pa: 'ਫਿਜ਼ਿਕਸ, ਕੈਮਿਸਟਰੀ ਅਤੇ ਗਣਿਤ (PCM) ਨਾਲ 12ਵੀਂ ਪਾਸ (ਜਾਂ 3-ਸਾਲਾ ਪੌਲੀਟੈਕਨਿਕ ਡਿਪਲੋਮਾ)।',
    },
    requiredStreamAfter10th: {en: 'Science Non-Medical (PCM) or Engineering Polytechnic Diploma', hi: 'विज्ञान नॉन-मेडिकल (PCM) या पॉलिटेक्निक डिप्लोमा', pa: 'ਸਾਇੰਸ ਨਾਨ-ਮੈਡੀਕਲ (PCM) ਜਾਂ ਪੌਲੀਟੈਕਨਿਕ ਡਿਪਲੋਮਾ'},
    subjectsClass11And12: {
      en: 'Physics, Chemistry, Mathematics, English + Computer Science / Engineering Graphics',
      hi: 'भौतिकी, रसायन, गणित, अंग्रेजी + कंप्यूटर साइंस',
      pa: 'ਫਿਜ਼ਿਕਸ, ਕੈਮਿਸਟਰੀ, ਗਣਿਤ, ਅੰਗਰੇਜ਼ੀ + ਕੰਪਿਊਟਰ ਸਾਇੰਸ',
    },
    requiredCourse: {
      en: 'B.Tech or B.E. (4-year AICTE/UGC recognized engineering degree)',
      hi: 'B.Tech या B.E. (4-वर्षीय मान्यता प्राप्त इंजीनियरिंग डिग्री)',
      pa: 'B.Tech ਜਾਂ B.E. (4-ਸਾਲਾ ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਇੰਜੀਨੀਅਰिंग ਡਿਗਰੀ)',
    },
    entranceExams: [
      {name: 'JEE Main', conductingBody: 'National Testing Agency (NTA)', url: 'https://jeemain.nta.nic.in/'},
      {name: 'JEE Advanced (for IITs)', conductingBody: 'IIT System', url: 'https://jeeadv.ac.in/'},
      {name: 'GATE (Post-B.Tech for PSUs & M.Tech)', conductingBody: 'IITs / IISc', url: 'https://gate2025.iitr.ac.in/'},
    ],
    steps: [
      {en: 'Select PCM after Class 10 and build strong problem-solving fundamentals.', hi: '10वीं के बाद PCM चुनें और गणित व भौतिकी पर मजबूत पकड़ बनाएं।', pa: '10ਵੀਂ ਤੋਂ ਬਾਅਦ PCM ਚੁਣੋ ਅਤੇ ਗਣਿਤ ਤੇ ਫਿਜ਼ਿਕਸ ਮਜ਼ਬੂਤ ਕਰੋ।'},
      {en: 'Appear in JEE Main / State Engineering CETs and participate in JoSAA or State counselling.', hi: 'JEE Main या राज्य इंजीनियरिंग परीक्षा देकर मान्यता प्राप्त कॉलेज चुनें।', pa: 'JEE Main ਜਾਂ ਰਾਜ ਇੰਜੀਨੀਅਰिंग ਪ੍ਰੀਖਿਆ ਰਾਹੀਂ ਕਾਲਜ ਚੁਣੋ।'},
      {en: 'Complete 4-year B.Tech with internships, projects, and GATE/campus placement prep.', hi: '4-वर्षीय B.Tech में प्रोजेक्ट्स व इंटर्नशिप करें; PSU/M.Tech के लिए GATE दें।', pa: '4-ਸਾਲਾ B.Tech ਵਿੱਚ ਪ੍ਰੋਜੈਕਟ ਤੇ ਇੰਟਰਨਸ਼ਿਪ ਕਰੋ; PSU ਲਈ GATE ਦਿਓ।'},
    ],
    duration: {en: '4 years (B.Tech/B.E.)', hi: '4 वर्ष (B.Tech/B.E.)', pa: '4 ਸਾਲ (B.Tech/B.E.)'},
    estimatedExpenses: {
      en: 'Govt Universities: INR 1.5–4 Lakh total; NITs/IITs: INR 6–10 Lakh total (fee waivers available); Private: INR 6–20 Lakh (Sample estimate).',
      hi: 'सरकारी कॉलेज: ₹1.5–₹4 लाख कुल; NIT/IIT: ₹6–₹10 लाख; निजी: ₹6–₹20 लाख (अनुमानित)।',
      pa: 'ਸਰਕਾਰੀ ਕਾਲਜ: ₹1.5–₹4 ਲੱਖ ਕੁੱਲ; NIT/IIT: ₹6–₹10 ਲੱਖ; ਪ੍ਰਾਈਵੇਟ: ₹6–₹20 ਲੱਖ (ਅੰਦਾਜ਼ਨ)।',
    },
    govtOpportunities: {
      en: 'UPSC Engineering Services (IES), PSUs via GATE (ONGC, NTPC, BHEL, IOCL, PGCIL), ISRO, DRDO, SSC JE & State PWD/Irrigation.',
      hi: 'UPSC IES, GATE द्वारा PSU (ONGC, NTPC, BHEL), ISRO, DRDO, SSC JE व राज्य PWD।',
      pa: 'UPSC IES, GATE ਰਾਹੀਂ PSU (ONGC, NTPC, BHEL), ISRO, DRDO, SSC JE ਤੇ ਰਾਜ ਵਿਭਾਗ।',
    },
    privateOpportunities: {
      en: 'Core manufacturing, automotive, semiconductors, renewable energy, construction, and IT engineering.',
      hi: 'ऑटोमोबाइल, मैन्युफैक्चरिंग, सेमीकंडक्टर, ऊर्जा, निर्माण और IT कंपनियां।',
      pa: 'ਆਟੋਮੋਬਾਈਲ, ਮੈਨੂਫੈਕਚਰਿੰਗ, ਸੈਮੀਕੰਡਕਟਰ, ਊਰਜਾ, ਨਿਰਮਾਣ ਅਤੇ IT ਕੰਪਨੀਆਂ।',
    },
    salaryInfo: {
      govtScale: {
        en: 'UPSC IES / PSU / ISRO Engineer starts at Pay Level 10 (Basic INR 56,100 + allowances); SSC JE at Level 6',
        hi: 'IES / PSU / ISRO इंजीनियर: Pay Level 10 (मूल ₹56,100 + भत्ते); SSC JE Level 6',
        pa: 'IES / PSU / ISRO ਇੰਜੀਨੀਅਰ: Pay Level 10 (ਮੁੱਢਲੀ ਤਨਖਾਹ ₹56,100 + ਭੱਤੇ)',
      },
      privateRange: {
        en: 'Illustrative fresh graduate range: approx. INR 4–12 LPA (higher at top IITs/NITs & product roles)',
        hi: 'निजी क्षेत्र में प्रारंभिक अनुमान: लगभग ₹4–12 लाख/वर्ष (संस्थान व कौशल अनुसार)',
        pa: 'ਪ੍ਰਾਈਵੇਟ ਖੇਤਰ ਸ਼ੁਰੂਆਤੀ ਅੰਦਾਜ਼ਾ: ਲਗਭਗ ₹4–12 ਲੱਖ/ਸਾਲ (ਕਾਲਜ ਤੇ ਹੁਨਰ ਅਨੁਸਾਰ)',
      },
      source: '7th CPC / PSU Pay Scales & Illustrative Campus Sample',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: true,
    },
    alternativePaths: [
      {en: '3-Year Polytechnic Diploma -> Junior Engineer, Merchant Navy, MBA, UPSC Civil Services', hi: 'पॉलिटेक्निक डिप्लोमा -> JE, मर्चेंट नेवी, MBA, UPSC', pa: 'ਪੌਲੀਟੈਕਨਿਕ ਡਿਪਲੋਮਾ -> JE, ਮਰਚੈਂਟ ਨੇਵੀ, MBA, UPSC'},
    ],
    officialWebsites: [
      {label: 'AICTE India', url: 'https://www.aicte-india.org/'},
      {label: 'NTA JEE Main', url: 'https://jeemain.nta.nic.in/'},
      {label: 'JoSAA Counselling', url: 'https://josaa.nic.in/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'ias-officer',
    sectorId: 'civil-services',
    title: {en: 'IAS Officer', hi: 'IAS अधिकारी (भारतीय प्रशासनिक सेवा)', pa: 'IAS ਅਧਿਕਾਰੀ (ਭਾਰਤੀ ਪ੍ਰਸ਼ਾਸਨਿਕ ਸੇਵਾ)'},
    shortTagline: {
      en: 'Lead district administration, public policy implementation, and national governance.',
      hi: 'जिला प्रशासन, सरकारी नीतियों के क्रियान्वयन और जन-कल्याण का नेतृत्व।',
      pa: 'ਜ਼ਿਲ੍ਹਾ ਪ੍ਰਸ਼ਾਸਨ, ਸਰਕਾਰੀ ਨੀਤੀਆਂ ਅਤੇ ਲੋਕ ਭਲਾਈ ਕਾਰਜਾਂ ਦੀ ਅਗਵਾਈ।',
    },
    introduction: {
      en: 'Indian Administrative Service (IAS) officers serve as Sub-Divisional Magistrates, District Collectors/Magistrates, and Secretaries in State and Central Ministries.',
      hi: 'IAS अधिकारी SDM, जिला कलेक्टर/मजिस्ट्रेट तथा राज्य एवं केंद्र सरकार के मंत्रालयों में सचिव के रूप में सेवा करते हैं।',
      pa: 'IAS ਅਧਿਕਾਰੀ SDM, ਡਿਪਟੀ ਕਮਿਸ਼ਨਰ/ਕਲੈਕਟਰ ਅਤੇ ਰਾਜ ਤੇ ਕੇਂਦਰ ਸਰਕਾਰ ਦੇ ਮੰਤਰਾਲਿਆਂ ਵਿੱਚ ਸਕੱਤਰ ਵਜੋਂ ਕੰਮ ਕਰਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'Bachelor degree in any discipline from a recognized university + Indian citizenship + age 21–32 years (General; relaxations per UPSC notification).',
      hi: 'मान्यता प्राप्त विश्वविद्यालय से किसी भी विषय में स्नातक + भारतीय नागरिकता + आयु 21–32 वर्ष (नियमानुसार छूट)।',
      pa: 'ਕਿਸੇ ਵੀ ਵਿਸ਼ੇ ਵਿੱਚ ਗ੍ਰੈਜੂਏਸ਼ਨ + ਭਾਰਤੀ ਨਾਗਰਿਕ + ਉਮਰ 21–32 ਸਾਲ (ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਛੋਟ)।',
    },
    requiredStreamAfter10th: {
      en: 'Any Stream (Arts / Science / Commerce — Humanities aligns closely with GS & CSAT)',
      hi: 'कोई भी स्ट्रीम (आर्ट्स/विज्ञान/कॉमर्स — मानविकी विषय GS में सहायक)',
      pa: 'ਕੋਈ ਵੀ ਸਟ੍ਰੀਮ (ਆਰਟਸ/ਸਾਇੰਸ/ਕਾਮਰਸ — ਆਰਟਸ ਵਿਸ਼ੇ GS ਵਿੱਚ ਸਹਾਇਕ)',
    },
    subjectsClass11And12: {
      en: 'Any stream; Political Science, History, Geography, Economics build strong NCERT foundation',
      hi: 'कोई भी विषय; राजनीति विज्ञान, इतिहास, भूगोल, अर्थशास्त्र उपयोगी आधार बनाते हैं',
      pa: 'ਕੋਈ ਵੀ ਵਿਸ਼ਾ; ਰਾਜਨੀਤੀ ਵਿਗਿਆਨ, ਇਤਿਹਾਸ, ਭੂਗੋਲ, ਅਰਥਸ਼ਾਸਤਰ ਵਧੀਆ ਨੀਂਹ ਰੱਖਦੇ ਹਨ',
    },
    requiredCourse: {
      en: 'Any recognized Graduation degree (B.A., B.Sc., B.Com., B.Tech., MBBS, etc.)',
      hi: 'कोई भी मान्यता प्राप्त स्नातक डिग्री (B.A., B.Sc., B.Com., B.Tech. आदि)',
      pa: 'ਕੋਈ ਵੀ ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਗ੍ਰੈਜੂਏਸ਼ਨ ਡਿਗਰੀ (B.A., B.Sc., B.Com., B.Tech. ਆਦਿ)',
    },
    entranceExams: [
      {name: 'UPSC Civil Services Examination (CSE)', conductingBody: 'Union Public Service Commission', url: 'https://upsc.gov.in/'},
    ],
    steps: [
      {en: 'Complete Class 12 and earn a recognized graduation degree while building NCERT + newspaper reading habits.', hi: '12वीं के बाद स्नातक पूरा करें और NCERT व समाचार पत्र पढ़ने की आदत डालें।', pa: '12ਵੀਂ ਤੋਂ ਬਾਅਦ ਗ੍ਰੈਜੂਏਸ਼ਨ ਪੂਰੀ ਕਰੋ ਅਤੇ NCERT ਤੇ ਅਖ਼ਬਾਰ ਪੜ੍ਹਨ ਦੀ ਆਦਤ ਪਾਓ।'},
      {en: 'Qualify UPSC CSE Stage 1: Preliminary Exam (GS + CSAT).', hi: 'UPSC प्रारंभिक परीक्षा (GS + CSAT) उत्तीर्ण करें।', pa: 'UPSC ਪ੍ਰੀਲਿਮਜ਼ (GS + CSAT) ਪ੍ਰੀਖਿਆ ਪਾਸ ਕਰੋ।'},
      {en: 'Qualify UPSC CSE Stage 2: Mains (Essay, 4 GS Papers, 2 Optional Papers) and Stage 3: Personality Test.', hi: 'UPSC मुख्य परीक्षा (9 पेपर) और साक्षात्कार (Interview) में शीर्ष रैंक प्राप्त करें।', pa: 'UPSC ਮੇਨਜ਼ ਪ੍ਰੀਖਿਆ ਅਤੇ ਇੰਟਰਵਿਊ ਵਿੱਚ ਉੱਚ ਰੈਂਕ ਹਾਸਲ ਕਰੋ।'},
      {en: 'Complete foundation & phase training at LBSNAA, Mussoorie before cadre posting.', hi: 'LBSNAA मसूरी में प्रशिक्षण पूरा कर राज्य कैडर में कार्यभार संभालें।', pa: 'LBSNAA ਮਸੂਰੀ ਵਿੱਚ ਸਿਖਲਾਈ ਪੂਰੀ ਕਰਕੇ ਰਾਜ ਕਾਡਰ ਵਿੱਚ ਡਿਊਟੀ ਸੰਭਾਲੋ।'},
    ],
    duration: {en: '3–4 years graduation + 1–2 years UPSC preparation + ~2 years training', hi: '3–4 वर्ष स्नातक + 1–2 वर्ष तैयारी + ~2 वर्ष प्रशिक्षण', pa: '3–4 ਸਾਲ ਗ੍ਰੈਜੂਏਸ਼ਨ + 1–2 ਸਾਲ ਤਿਆਰੀ + ~2 ਸਾਲ ਸਿਖਲਾਈ'},
    estimatedExpenses: {
      en: 'Graduation cost depends on college; UPSC exam fee is nominal (INR 100, exempted for women/SC/ST/PwBD). Coaching is optional.',
      hi: 'स्नातक शुल्क कॉलेज अनुसार; UPSC परीक्षा शुल्क ₹100 (महिला/SC/ST निःशुल्क)। कोचिंग वैकल्पिक है।',
      pa: 'ਗ੍ਰੈਜੂਏਸ਼ਨ ਫੀਸ ਕਾਲਜ ਅਨੁਸਾਰ; UPSC ਪ੍ਰੀਖਿਆ ਫੀਸ ₹100 (ਮਹਿਲਾ/SC/ST ਮੁਫ਼ਤ)।',
    },
    govtOpportunities: {
      en: 'SDM, District Magistrate / Deputy Commissioner, Municipal Commissioner, State & Central Ministry Secretary, Cabinet Secretary.',
      hi: 'SDM, जिला मजिस्ट्रेट/कलेक्टर, नगर आयुक्त, राज्य व केंद्रीय मंत्रालयों के सचिव।',
      pa: 'SDM, ਡਿਪਟੀ ਕਮਿਸ਼ਨਰ, ਮਿਊਂਸੀਪਲ ਕਮਿਸ਼ਨਰ, ਰਾਜ ਅਤੇ ਕੇਂਦਰੀ ਮੰਤਰਾਲਿਆਂ ਦੇ ਸਕੱਤਰ।',
    },
    privateOpportunities: {
      en: 'Purely All India Government Civil Service; retired officers often advise global think tanks & policy boards.',
      hi: 'यह अखिल भारतीय सरकारी सेवा है।',
      pa: 'ਇਹ ਆਲ ਇੰਡੀਆ ਸਰਕਾਰੀ ਸਿਵਲ ਸੇਵਾ ਹੈ।',
    },
    salaryInfo: {
      govtScale: {
        en: '7th CPC Pay Level 10 at entry (Basic INR 56,100 + DA, HRA, official residence/transport perks), rising up to Level 18 (Cabinet Secretary INR 2,50,000 fixed)',
        hi: '7वें वेतन आयोग में प्रारंभिक Pay Level 10 (मूल ₹56,100 + भत्ते व आवास), शीर्ष Level 18 (₹2,50,000)',
        pa: '7ਵੇਂ ਤਨਖਾਹ ਕਮਿਸ਼ਨ ਅਨੁਸਾਰ ਸ਼ੁਰੂਆਤੀ Pay Level 10 (ਮੁੱਢਲੀ ₹56,100 + ਭੱਤੇ), ਉੱਚਤਮ Level 18 (₹2,50,000)',
      },
      privateRange: {
        en: 'Government service only (not applicable)',
        hi: 'केवल सरकारी सेवा',
        pa: 'ਕੇਵਲ ਸਰਕਾਰੀ ਸੇਵਾ',
      },
      source: '7th Central Pay Commission & DoPT All India Services Rules',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: false,
    },
    alternativePaths: [
      {en: 'State PCS Officer, IPS Officer, Indian Foreign Service (IFS), RBI Grade B, CAPF AC', hi: 'राज्य PCS अधिकारी, IPS, IFS, RBI ग्रेड B, CAPF AC', pa: 'ਰਾਜ PCS ਅਧਿਕਾਰੀ, IPS, IFS, RBI ਗ੍ਰੇਡ B, CAPF AC'},
    ],
    officialWebsites: [
      {label: 'Union Public Service Commission (UPSC)', url: 'https://upsc.gov.in/'},
      {label: 'DoPT Civil Services Portal', url: 'https://dopt.gov.in/'},
      {label: 'LBSNAA Mussoorie', url: 'https://www.lbsnaa.gov.in/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'ips-officer',
    sectorId: 'civil-services',
    title: {en: 'IPS Officer', hi: 'IPS अधिकारी (भारतीय पुलिस सेवा)', pa: 'IPS ਅਧਿਕਾਰੀ (ਭਾਰਤੀ ਪੁਲਿਸ ਸੇਵਾ)'},
    shortTagline: {
      en: 'Lead police administration, law and order, crime investigation, and internal security.',
      hi: 'पुलिस प्रशासन, कानून-व्यवस्था, अपराध जांच और आंतरिक सुरक्षा का नेतृत्व।',
      pa: 'ਪੁਲਿਸ ਪ੍ਰਸ਼ਾਸਨ, ਅਮਨ-ਕਾਨੂੰਨ, ਅਪਰਾਧ ਜਾਂਚ ਅਤੇ ਅੰਦਰੂਨੀ ਸੁਰੱਖਿਆ ਦੀ ਅਗਵਾਈ।',
    },
    introduction: {
      en: 'Indian Police Service (IPS) officers command district police forces as SP/SSP, lead state intelligence, and head central agencies such as CBI, IB, NIA, and CAPFs.',
      hi: 'IPS अधिकारी जिलों में SP/SSP के रूप में पुलिस बल का नेतृत्व करते हैं और CBI, IB, NIA व CAPF जैसी केंद्रीय एजेंसियों में कार्य करते हैं।',
      pa: 'IPS ਅਧਿਕਾਰੀ ਜ਼ਿਲ੍ਹਿਆਂ ਵਿੱਚ SP/SSP ਵਜੋਂ ਪੁਲਿਸ ਦੀ ਅਗਵਾਈ ਕਰਦੇ ਹਨ ਅਤੇ CBI, IB, NIA ਤੇ CAPF ਵਿੱਚ ਸੇਵਾ ਨਿਭਾਉਂਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'Any Graduation degree + Indian citizenship + UPSC CSE age (21–32 yrs General) + UPSC IPS Physical & Medical standards (height/chest/vision norms).',
      hi: 'किसी भी विषय में स्नातक + भारतीय नागरिकता + आयु 21–32 वर्ष + IPS शारीरिक व चिकित्सा मानक।',
      pa: 'ਕਿਸੇ ਵੀ ਵਿਸ਼ੇ ਵਿੱਚ ਗ੍ਰੈਜੂਏਸ਼ਨ + ਭਾਰਤੀ ਨਾਗਰਿਕ + ਉਮਰ 21–32 ਸਾਲ + IPS ਸਰੀਰਕ ਤੇ ਮੈਡੀਕਲ ਮਾਪਦੰਡ।',
    },
    requiredStreamAfter10th: {en: 'Any Stream (Arts / Science / Commerce)', hi: 'कोई भी स्ट्रीम', pa: 'ਕੋਈ ਵੀ ਸਟ੍ਰੀਮ'},
    subjectsClass11And12: {
      en: 'Any stream + regular physical fitness and awareness of Indian Polity & Constitution',
      hi: 'कोई भी विषय + नियमित शारीरिक फिटनेस और भारतीय राजव्यवस्था की समझ',
      pa: 'ਕੋਈ ਵੀ ਵਿਸ਼ਾ + ਸਰੀਰਕ ਤੰਦਰੁਸਤੀ ਅਤੇ ਭਾਰਤੀ ਰਾਜਨੀਤੀ ਦੀ ਸਮਝ',
    },
    requiredCourse: {en: 'Any recognized Graduation degree', hi: 'कोई भी मान्यता प्राप्त स्नातक डिग्री', pa: 'ਕੋਈ ਵੀ ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਗ੍ਰੈਜੂਏਸ਼ਨ ਡਿਗਰੀ'},
    entranceExams: [
      {name: 'UPSC Civil Services Examination (CSE)', conductingBody: 'Union Public Service Commission', url: 'https://upsc.gov.in/'},
    ],
    steps: [
      {en: 'Complete graduation in any subject while maintaining IPS medical/physical fitness standards.', hi: 'किसी भी विषय में स्नातक करें और शारीरिक फिटनेस बनाए रखें।', pa: 'ਕਿਸੇ ਵੀ ਵਿਸ਼ੇ ਵਿੱਚ ਗ੍ਰੈਜੂਏਸ਼ਨ ਪੂਰੀ ਕਰੋ ਅਤੇ ਸਰੀਰਕ ਫਿਟਨੈੱਸ ਬਣਾਈ ਰੱਖੋ।'},
      {en: 'Clear UPSC CSE Prelims, Mains & Interview with IPS preference and rank.', hi: 'UPSC CSE प्रारंभिक, मुख्य और साक्षात्कार उत्तीर्ण कर IPS रैंक प्राप्त करें।', pa: 'UPSC CSE ਪ੍ਰੀਲਿਮਜ਼, ਮੇਨਜ਼ ਅਤੇ ਇੰਟਰਵਿਊ ਪਾਸ ਕਰਕੇ IPS ਰੈਂਕ ਲਓ।'},
      {en: 'Undergo rigorous policing, law, and tactical training at SVP National Police Academy, Hyderabad.', hi: 'SVP राष्ट्रीय पुलिस अकादमी, हैदराबाद में कानून व पुलिस प्रशिक्षण पूरा करें।', pa: 'SVP ਨੈਸ਼ਨਲ ਪੁਲਿਸ ਅਕੈਡਮੀ, ਹੈਦਰਾਬਾਦ ਵਿੱਚ ਸਿਖਲਾਈ ਪੂਰੀ ਕਰੋ।'},
    ],
    duration: {en: '3–4 years graduation + 1–2 years prep + ~2 years NPA training', hi: '3–4 वर्ष स्नातक + तैयारी + ~2 वर्ष प्रशिक्षण', pa: '3–4 ਸਾਲ ਗ੍ਰੈਜੂਏਸ਼ਨ + ਤਿਆਰੀ + ~2 ਸਾਲ ਸਿਖਲਾਈ'},
    estimatedExpenses: {
      en: 'Graduation fees vary by college; UPSC CSE exam fee INR 100 (exemptions apply).',
      hi: 'स्नातक खर्च कॉलेज अनुसार; UPSC शुल्क ₹100 (नियमानुसार छूट)।',
      pa: 'ਗ੍ਰੈਜੂਏਸ਼ਨ ਖਰਚ ਕਾਲਜ ਅਨੁਸਾਰ; UPSC ਫੀਸ ₹100 (ਨਿਯਮਾਂ ਅਨੁਸਾਰ ਛੋਟ)।',
    },
    govtOpportunities: {
      en: 'ASP, SP/SSP, DIG, IG, DGP in State Police; leadership in CBI, NIA, RAW, IB, BSF, CRPF, CISF.',
      hi: 'ASP, SP/SSP, DIG, IG, DGP; साथ ही CBI, NIA, IB, BSF, CRPF व CISF में नेतृत्व।',
      pa: 'ASP, SP/SSP, DIG, IG, DGP; ਅਤੇ CBI, NIA, IB, BSF, CRPF ਵਿੱਚ ਅਗਵਾਈ।',
    },
    privateOpportunities: {
      en: 'Government All India Service (post-retirement roles in corporate security & cybersecurity advisory).',
      hi: 'पूर्णतः अखिल भारतीय सरकारी सेवा।',
      pa: 'ਪੂਰੀ ਤਰ੍ਹਾਂ ਆਲ ਇੰਡੀਆ ਸਰਕਾਰੀ ਸੇਵਾ।',
    },
    salaryInfo: {
      govtScale: {
        en: '7th CPC Pay Level 10 at entry (Basic INR 56,100 + allowances), rising to Level 17 (DGP INR 2,25,000)',
        hi: 'Pay Level 10 प्रारंभिक (मूल ₹56,100 + भत्ते), DGP स्तर Level 17 (₹2,25,000)',
        pa: 'Pay Level 10 ਸ਼ੁਰੂਆਤੀ (ਮੁੱਢਲੀ ₹56,100 + ਭੱਤੇ), DGP ਪੱਧਰ Level 17 (₹2,25,000)',
      },
      privateRange: {en: 'Government service only', hi: 'केवल सरकारी सेवा', pa: 'ਕੇਵਲ ਸਰਕਾਰੀ ਸੇਵਾ'},
      source: '7th Central Pay Commission & Ministry of Home Affairs IPS Rules',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: false,
    },
    alternativePaths: [
      {en: 'State Police DSP via State PCS, CAPF Assistant Commandant (UPSC CAPF), State Police SI', hi: 'राज्य PCS DSP, UPSC CAPF असिस्टेंट कमांडेंट, पुलिस सब-इंस्पेक्टर', pa: 'ਰਾਜ PCS DSP, UPSC CAPF ਅਸਿਸਟੈਂਟ ਕਮਾਂਡੈਂਟ, ਪੁਲਿਸ SI'},
    ],
    officialWebsites: [
      {label: 'UPSC Official Portal', url: 'https://upsc.gov.in/'},
      {label: 'SVP National Police Academy', url: 'https://www.svpnpa.gov.in/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'pcs-officer',
    sectorId: 'civil-services',
    title: {en: 'PCS Officer (State Civil Services)', hi: 'PCS अधिकारी (राज्य सिविल सेवा)', pa: 'PCS ਅਧਿਕਾਰੀ (ਰਾਜ ਸਿਵਲ ਸੇਵਾ)'},
    shortTagline: {
      en: 'Serve as SDM, DSP, Tehsildar, or Excise & Taxation Officer in your home state.',
      hi: 'अपने राज्य में SDM, DSP, तहसीलदार या आबकारी एवं कराधान अधिकारी बनें।',
      pa: 'ਆਪਣੇ ਰਾਜ ਵਿੱਚ SDM, DSP, ਤਹਿਸੀਲਦਾਰ ਜਾਂ ਆਬਕਾਰੀ ਤੇ ਕਰ ਅਧਿਕਾਰੀ ਵਜੋਂ ਸੇਵਾ।',
    },
    introduction: {
      en: 'Provincial Civil Service (PCS) officers form the backbone of state administration across Punjab (PPSC), UP (UPPSC), Bihar (BPSC), Rajasthan (RAS), Haryana (HCS), and other states.',
      hi: 'राज्य सिविल सेवा (PCS/RAS/HCS) अधिकारी राज्य प्रशासन की रीढ़ होते हैं जो SDM, DSP, BDO और जिला अधिकारियों के रूप में कार्य करते हैं।',
      pa: 'ਰਾਜ ਸਿਵਲ ਸੇਵਾ (PCS) ਅਧਿਕਾਰੀ ਰਾਜ ਪ੍ਰਸ਼ਾਸਨ ਦੀ ਰੀੜ੍ਹ ਹੁੰਦੇ ਹਨ ਜੋ SDM, DSP, ਤਹਿਸੀਲਦਾਰ ਅਤੇ ਜ਼ਿਲ੍ਹਾ ਅਧਿਕਾਰੀਆਂ ਵਜੋਂ ਕੰਮ ਕਰਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'Recognized Bachelor degree in any stream + state-notified age limit (typically 21–37/40 years depending on state PSC) + state language test where applicable.',
      hi: 'किसी भी विषय में स्नातक + संबंधित राज्य PSC द्वारा निर्धारित आयु (आमतौर पर 21–37/40 वर्ष) व राज्य भाषा ज्ञान।',
      pa: 'ਕਿਸੇ ਵੀ ਵਿਸ਼ੇ ਵਿੱਚ ਗ੍ਰੈਜੂਏਸ਼ਨ + ਰਾਜ PSC ਅਨੁਸਾਰ ਉਮਰ ਸੀਮਾ (ਆਮ ਤੌਰ ਤੇ 21–37/40 ਸਾਲ) ਅਤੇ ਰਾਜ ਭਾਸ਼ਾ ਦਾ ਗਿਆਨ।',
    },
    requiredStreamAfter10th: {en: 'Any Stream (Arts / Commerce / Science)', hi: 'कोई भी स्ट्रीम', pa: 'ਕੋਈ ਵੀ ਸਟ੍ਰੀਮ'},
    subjectsClass11And12: {
      en: 'Any stream + strong command over state language (e.g., Punjabi up to Matric for Punjab PCS) and Social Studies',
      hi: 'कोई भी विषय + राज्य भाषा व सामान्य अध्ययन की मजबूत पकड़',
      pa: 'ਕੋਈ ਵੀ ਵਿਸ਼ਾ + ਪੰਜਾਬ ਵਿੱਚ ਦਸਵੀਂ ਤੱਕ ਪੰਜਾਬੀ ਅਤੇ ਸਮਾਜਿਕ ਅਧਿਐਨ ਦੀ ਸਮਝ',
    },
    requiredCourse: {en: 'Any recognized Graduation degree', hi: 'कोई भी मान्यता प्राप्त स्नातक डिग्री', pa: 'ਕੋਈ ਵੀ ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਗ੍ਰੈਜੂਏਸ਼ਨ ਡਿਗਰੀ'},
    entranceExams: [
      {name: 'State PSC Combined Competitive Exam (PPSC PCS / UPPSC / BPSC / RAS / HCS)', conductingBody: 'State Public Service Commissions', url: 'https://ppsc.gov.in/'},
    ],
    steps: [
      {en: 'Complete graduation and check your state PSC official syllabus (including state GK & language paper).', hi: 'स्नातक पूरा करें और अपने राज्य PSC का पाठ्यक्रम (राज्य GK व भाषा सहित) समझें।', pa: 'ਗ੍ਰੈਜੂਏਸ਼ਨ ਪੂਰੀ ਕਰੋ ਅਤੇ ਆਪਣੇ ਰਾਜ ਦੇ PSC ਸਿਲੇਬਸ ਤੇ ਰਾਜ ਭਾਸ਼ਾ ਦੀ ਤਿਆਰੀ ਕਰੋ।'},
      {en: 'Clear State PCS Prelims, Descriptive Mains, and Interview.', hi: 'प्रारंभिक, मुख्य परीक्षा और साक्षात्कार उत्तीर्ण करें।', pa: 'ਪ੍ਰੀਲਿਮਜ਼, ਮੇਨਜ਼ ਅਤੇ ਇੰਟਰਵਿਊ ਪਾਸ ਕਰੋ।'},
      {en: 'Complete State Administrative Training Institute induction and join as SDM/DSP/ETO/Tehsildar.', hi: 'राज्य प्रशासनिक प्रशिक्षण संस्थान में प्रशिक्षण के बाद पदभार ग्रहण करें।', pa: 'ਰਾਜ ਪ੍ਰਸ਼ਾਸਨਿਕ ਸਿਖਲਾਈ ਤੋਂ ਬਾਅਦ SDM/DSP/ਤਹਿਸੀਲਦਾਰ ਵਜੋਂ ਜੁਆਇਨ ਕਰੋ।'},
    ],
    duration: {en: '3–4 years graduation + 1–2 years preparation', hi: '3–4 वर्ष स्नातक + 1–2 वर्ष तैयारी', pa: '3–4 ਸਾਲ ਗ੍ਰੈਜੂਏਸ਼ਨ + 1–2 ਸਾਲ ਤਿਆਰੀ'},
    estimatedExpenses: {
      en: 'Graduation cost by college + State PSC exam application fee (verify official notification).',
      hi: 'स्नातक खर्च कॉलेज अनुसार + राज्य PSC आवेदन शुल्क।',
      pa: 'ਗ੍ਰੈਜੂਏਸ਼ਨ ਫੀਸ ਕਾਲਜ ਅਨੁਸਾਰ + ਰਾਜ PSC ਅਰਜ਼ੀ ਫੀਸ।',
    },
    govtOpportunities: {
      en: 'SDM (PCS Executive), Deputy Superintendent of Police (DSP), Excise & Taxation Officer, Tehsildar, Block Development Officer; later eligible for IAS/IPS promotion.',
      hi: 'SDM, DSP, आबकारी अधिकारी, तहसीलदार, BDO; सेवा अनुभव के बाद IAS/IPS में पदोन्नति।',
      pa: 'SDM, DSP, ਆਬਕਾਰੀ ਅਧਿਕਾਰੀ, ਤਹਿਸੀਲਦਾਰ, BDO; ਤਜਰਬੇ ਤੋਂ ਬਾਅਦ IAS/IPS ਵਿੱਚ ਤਰੱਕੀ।',
    },
    privateOpportunities: {en: 'State Government Civil Service only', hi: 'केवल राज्य सरकारी सेवा', pa: 'ਕੇਵਲ ਰਾਜ ਸਰਕਾਰੀ ਸੇਵਾ'},
    salaryInfo: {
      govtScale: {
        en: 'Entry State PCS Executive/DSP typically aligns with Level 10 / State Group-A Pay Matrix (approx. INR 56,100 basic + state allowances; varies slightly by state)',
        hi: 'प्रारंभिक राज्य ग्रुप-A पे स्केल (लगभग ₹56,100 मूल + राज्य भत्ते; राज्य अनुसार भिन्न)',
        pa: 'ਰਾਜ ਗਰੁੱਪ-A ਪੇ-ਸਕੇਲ (ਲਗਭਗ ₹56,100 ਮੁੱਢਲੀ ਤਨਖਾਹ + ਭੱਤੇ; ਰਾਜ ਅਨੁਸਾਰ ਵੱਖ-ਵੱਖ)',
      },
      privateRange: {en: 'Government service only', hi: 'केवल सरकारी सेवा', pa: 'ਕੇਵਲ ਸਰਕਾਰੀ ਸੇਵਾ'},
      source: 'State Pay Matrices & 7th CPC Parity Reference',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: true,
    },
    alternativePaths: [
      {en: 'UPSC CSE, State Subordinate Services (Naib Tehsildar / Inspector), SSC CGL', hi: 'UPSC CSE, नायब तहसीलदार / इंस्पेक्टर, SSC CGL', pa: 'UPSC CSE, ਨਾਇਬ ਤਹਿਸੀਲਦਾਰ / ਇੰਸਪੈਕਟਰ, SSC CGL'},
    ],
    officialWebsites: [
      {label: 'Punjab PSC (PPSC)', url: 'https://ppsc.gov.in/'},
      {label: 'UPPSC Official Portal', url: 'https://uppsc.up.nic.in/'},
      {label: 'BPSC Official Portal', url: 'https://www.bpsc.bih.nic.in/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'teacher',
    sectorId: 'teaching',
    title: {en: 'School Teacher (PRT / TGT / PGT)', hi: 'स्कूल शिक्षक (PRT / TGT / PGT)', pa: 'ਸਕੂਲ ਅਧਿਆਪਕ (PRT / TGT / PGT)'},
    shortTagline: {
      en: 'Shape young minds in government and CBSE/ICSE/State schools across India.',
      hi: 'सरकारी और निजी स्कूलों में छात्रों के ज्ञान व चरित्र का निर्माण करना।',
      pa: 'ਸਰਕਾਰੀ ਅਤੇ ਪ੍ਰਾਈਵੇਟ ਸਕੂਲਾਂ ਵਿੱਚ ਵਿਦਿਆਰਥੀਆਂ ਦਾ ਭਵਿੱਖ ਸਵਾਰਨਾ।',
    },
    introduction: {
      en: 'School teachers educate students across Primary (Classes 1–5), Trained Graduate (6–10), and Post Graduate (11–12) levels in Kendriya Vidyalayas, Navodaya Vidyalayas, State Govt schools, and private schools.',
      hi: 'स्कूल शिक्षक KVS, NVS, राज्य सरकारी और निजी स्कूलों में प्राथमिक (PRT), माध्यमिक (TGT) और उच्चतर माध्यमिक (PGT) कक्षाओं को पढ़ाते हैं।',
      pa: 'ਸਕੂਲ ਅਧਿਆਪਕ KVS, NVS, ਰਾਜ ਸਰਕਾਰੀ ਅਤੇ ਪ੍ਰਾਈਵੇਟ ਸਕੂਲਾਂ ਵਿੱਚ PRT, TGT ਅਤੇ PGT ਪੱਧਰ ਤੇ ਪੜ੍ਹਾਉਂਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'PRT: 12th + D.El.Ed / 4-yr B.El.Ed + CTET Paper 1; TGT: Graduation + B.Ed / 4-yr ITEP + CTET Paper 2; PGT: Master Degree + B.Ed (verify NCTE latest rules).',
      hi: 'PRT: 12वीं + D.El.Ed + CTET; TGT: स्नातक + B.Ed + CTET; PGT: स्नातकोत्तर + B.Ed (NCTE नियम देखें)।',
      pa: 'PRT: 12ਵੀਂ + D.El.Ed + CTET/PSTET; TGT: ਗ੍ਰੈਜੂਏਸ਼ਨ + B.Ed + TET; PGT: ਮਾਸਟਰ ਡਿਗਰੀ + B.Ed।',
    },
    requiredStreamAfter10th: {
      en: 'Any Stream (choose subjects you wish to teach later)',
      hi: 'कोई भी स्ट्रीम (अपना पसंदीदा शिक्षण विषय चुनें)',
      pa: 'ਕੋਈ ਵੀ ਸਟ੍ਰੀਮ (ਆਪਣੇ ਪਸੰਦੀਦਾ ਵਿਸ਼ੇ ਅਨੁਸਾਰ)',
    },
    subjectsClass11And12: {
      en: 'Relevant subjects (Science/Maths, Commerce, or Humanities/Languages) depending on teaching specialization',
      hi: 'शिक्षण विषय के अनुसार विज्ञान, गणित, वाणिज्य या मानविकी/भाषाएं',
      pa: 'ਪੜ੍ਹਾਉਣ ਵਾਲੇ ਵਿਸ਼ੇ ਅਨੁਸਾਰ ਸਾਇੰਸ, ਗਣਿਤ, ਕਾਮਰਸ ਜਾਂ ਆਰਟਸ/ਭਾਸ਼ਾਵਾਂ',
    },
    requiredCourse: {
      en: '4-Year Integrated ITEP (B.A. B.Ed / B.Sc B.Ed / B.Com B.Ed) OR Graduation + B.Ed / D.El.Ed',
      hi: '4-वर्षीय ITEP (B.A./B.Sc B.Ed) या स्नातक + B.Ed / D.El.Ed',
      pa: '4-ਸਾਲਾ ITEP (B.A./B.Sc B.Ed) ਜਾਂ ਗ੍ਰੈਜੂਏਸ਼ਨ + B.Ed / D.El.Ed',
    },
    entranceExams: [
      {name: 'NCET (for 4-Yr ITEP)', conductingBody: 'NTA / NCTE', url: 'https://ncet.samarth.ac.in/'},
      {name: 'CTET / State TET (PSTET, UPTET, HTET)', conductingBody: 'CBSE / State Boards', url: 'https://ctet.nic.in/'},
      {name: 'KVS / NVS / DSSSB / State Master Cadre', conductingBody: 'Govt Recruitment Boards', url: 'https://kvsangathan.nic.in/'},
    ],
    steps: [
      {en: 'After Class 12, enrol in NCTE-approved 4-Year ITEP (or Graduation + B.Ed / D.El.Ed).', hi: '12वीं के बाद NCTE मान्यता प्राप्त ITEP या स्नातक + B.Ed/D.El.Ed करें।', pa: '12ਵੀਂ ਤੋਂ ਬਾਅਦ NCTE ਮਾਨਤਾ ਪ੍ਰਾਪਤ ITEP ਜਾਂ ਗ੍ਰੈਜੂਏਸ਼ਨ + B.Ed/D.El.Ed ਕਰੋ।'},
      {en: 'Qualify CTET or your State Teacher Eligibility Test (TET).', hi: 'CTET या राज्य TET परीक्षा उत्तीर्ण करें।', pa: 'CTET ਜਾਂ ਰਾਜ TET ਪ੍ਰੀਖਿਆ ਪਾਸ ਕਰੋ।'},
      {en: 'Apply for KVS, NVS, EMRS, DSSSB, or State Teacher recruitment exams.', hi: 'KVS, NVS, DSSSB या राज्य शिक्षक भर्ती परीक्षा दें।', pa: 'KVS, NVS ਜਾਂ ਰਾਜ ਅਧਿਆਪਕ ਭਰਤੀ ਪ੍ਰੀਖਿਆ ਦਿਓ।'},
    ],
    duration: {en: '4 years (ITEP) or 5 years (Graduation + B.Ed); +2 yrs Masters for PGT', hi: '4 वर्ष (ITEP) या 5 वर्ष (स्नातक + B.Ed); PGT के लिए +2 वर्ष', pa: '4 ਸਾਲ (ITEP) ਜਾਂ 5 ਸਾਲ (ਗ੍ਰੈਜੂਏਸ਼ਨ + B.Ed); PGT ਲਈ +2 ਸਾਲ'},
    estimatedExpenses: {
      en: 'Govt DIETs / State Universities: INR 15,000–60,000 total; Private B.Ed: INR 60,000–1.5 Lakh (Sample estimate).',
      hi: 'सरकारी संस्थान: ₹15,000–₹60,000; निजी: ₹60,000–₹1.5 लाख (अनुमानित)।',
      pa: 'ਸਰਕਾਰੀ ਸੰਸਥਾ: ₹15,000–₹60,000; ਪ੍ਰਾਈਵੇਟ: ₹60,000–₹1.5 ਲੱਖ (ਅੰਦਾਜ਼ਨ)।',
    },
    govtOpportunities: {
      en: 'Kendriya Vidyalaya (KVS), Navodaya (NVS), EMRS, State Govt Primary/Master Cadre/Lecturer, Army Public Schools.',
      hi: 'केंद्रीय विद्यालय (KVS), नवोदय (NVS), EMRS, राज्य सरकारी स्कूल शिक्षक।',
      pa: 'ਕੇਂਦਰੀ ਵਿਦਿਆਲਿਆ (KVS), ਨਵੋਦਿਆ (NVS), EMRS, ਰਾਜ ਸਰਕਾਰੀ ਸਕੂਲ ਅਧਿਆਪਕ।',
    },
    privateOpportunities: {
      en: 'CBSE/ICSE/IB schools, EdTech content & instruction, curriculum design, academic coaching.',
      hi: 'CBSE/ICSE निजी स्कूल, एडटेक शिक्षण व पाठ्यक्रम निर्माण।',
      pa: 'CBSE/ICSE ਪ੍ਰਾਈਵੇਟ ਸਕੂਲ, ਐਡਟੈੱਕ ਅਧਿਆਪਨ ਅਤੇ ਪਾਠਕ੍ਰਮ ਡਿਜ਼ਾਈਨ।',
    },
    salaryInfo: {
      govtScale: {
        en: 'Central Govt KVS/NVS 7th CPC: PRT Level 6 (Basic INR 35,400), TGT Level 7 (Basic INR 44,900), PGT Level 8 (Basic INR 47,600) + DA/HRA',
        hi: 'KVS/NVS 7वां वेतन आयोग: PRT Level 6 (₹35,400), TGT Level 7 (₹44,900), PGT Level 8 (₹47,600) + भत्ते',
        pa: 'KVS/NVS 7ਵਾਂ ਤਨਖਾਹ ਕਮਿਸ਼ਨ: PRT Level 6 (₹35,400), TGT Level 7 (₹44,900), PGT Level 8 (₹47,600) + ਭੱਤੇ',
      },
      privateRange: {
        en: 'Illustrative private school range: approx. INR 2.5–7 LPA depending on city, board & experience',
        hi: 'निजी स्कूल अनुमान: लगभग ₹2.5–₹7 लाख/वर्ष (शहर व अनुभव अनुसार)',
        pa: 'ਪ੍ਰਾਈਵੇਟ ਸਕੂਲ ਅੰਦਾਜ਼ਾ: ਲਗਭਗ ₹2.5–₹7 ਲੱਖ/ਸਾਲ (ਸ਼ਹਿਰ ਤੇ ਤਜਰਬੇ ਅਨੁਸਾਰ)',
      },
      source: '7th CPC KVS Pay Matrix & Illustrative School Sample',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: true,
    },
    alternativePaths: [
      {en: 'College Professor, Special Educator (RCI), School Principal / Education Officer', hi: 'कॉलेज प्रोफेसर, स्पेशल एजुकेटर, शिक्षा अधिकारी', pa: 'ਕਾਲਜ ਪ੍ਰੋਫੈਸਰ, ਸਪੈਸ਼ਲ ਐਜੂਕੇਟਰ, ਸਿੱਖਿਆ ਅਧਿਕਾਰੀ'},
    ],
    officialWebsites: [
      {label: 'NCTE Official Portal', url: 'https://ncte.gov.in/'},
      {label: 'CTET (CBSE)', url: 'https://ctet.nic.in/'},
      {label: 'Kendriya Vidyalaya Sangathan', url: 'https://kvsangathan.nic.in/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'professor',
    sectorId: 'teaching',
    title: {en: 'College Professor (Assistant Professor)', hi: 'कॉलेज प्रोफेसर (असिस्टेंट प्रोफेसर)', pa: 'ਕਾਲਜ ਪ੍ਰੋਫੈਸਰ (ਅਸਿਸਟੈਂਟ ਪ੍ਰੋਫੈਸਰ)'},
    shortTagline: {
      en: 'Teach undergraduate/postgraduate students and conduct research in universities.',
      hi: 'विश्वविद्यालयों व कॉलेजों में उच्च शिक्षा अध्यापन और अकादमिक शोध करना।',
      pa: 'ਯੂਨੀਵਰਸਿਟੀਆਂ ਅਤੇ ਕਾਲਜਾਂ ਵਿੱਚ ਉੱਚ ਸਿੱਖਿਆ ਪੜ੍ਹਾਉਣਾ ਅਤੇ ਖੋਜ ਕਰਨਾ।',
    },
    introduction: {
      en: 'Assistant Professors, Associate Professors, and Professors teach specialized subjects in Central/State Universities, IITs, NITs, and colleges while publishing research and guiding Ph.D. scholars.',
      hi: 'कॉलेज प्रोफेसर विश्वविद्यालयों और महाविद्यालयों में विशेषज्ञ विषय पढ़ाते हैं, शोध पत्र प्रकाशित करते हैं और पीएचडी छात्रों का मार्गदर्शन करते हैं।',
      pa: 'ਪ੍ਰੋਫੈਸਰ ਯੂਨੀਵਰਸਿਟੀਆਂ ਅਤੇ ਕਾਲਜਾਂ ਵਿੱਚ ਉੱਚ ਪੱਧਰੀ ਵਿਸ਼ੇ ਪੜ੍ਹਾਉਂਦੇ ਹਨ, ਖੋਜ ਪੱਤਰ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰਦੇ ਹਨ ਅਤੇ PhD ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਗਾਈਡ ਕਰਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'Master degree (55% General / 50% reserved per UGC) + UGC-NET / CSIR-NET / State SET qualification; Ph.D. required/preferred for promotions & IITs/Central Universities.',
      hi: '55% अंकों के साथ मास्टर डिग्री + UGC-NET / CSIR-NET / SET उत्तीर्ण; पदोन्नति व प्रमुख संस्थानों के लिए Ph.D.।',
      pa: '55% ਅੰਕਾਂ ਨਾਲ ਮਾਸਟਰ ਡਿਗਰੀ + UGC-NET / CSIR-NET / SET ਪਾਸ; ਤਰੱਕੀ ਅਤੇ ਪ੍ਰਮੁੱਖ ਸੰਸਥਾਵਾਂ ਲਈ PhD।',
    },
    requiredStreamAfter10th: {en: 'Any Stream matching your chosen academic discipline', hi: 'अपनी विषय रुचि के अनुसार कोई भी स्ट्रीम', pa: 'ਆਪਣੇ ਮਨਪਸंद ਵਿਸ਼ੇ ਅਨੁਸਾਰ ਕੋਈ ਵੀ ਸਟ੍ਰੀਮ'},
    subjectsClass11And12: {
      en: 'Strong foundation in the subject you want to specialize in up to Master/Ph.D. level',
      hi: 'जिस विषय में प्रोफेसर बनना है, उसकी कक्षा 11–12 से मजबूत नींव',
      pa: 'ਜਿਸ ਵਿਸ਼ੇ ਦੇ ਪ੍ਰੋਫੈਸਰ ਬਣਨਾ ਹੈ, ਉਸ ਦੀ 11ਵੀਂ–12ਵੀਂ ਤੋਂ ਮਜ਼ਬੂਤ ਨੀਂਹ',
    },
    requiredCourse: {
      en: 'Bachelor Degree (3–4 yrs) -> Master Degree (2 yrs) -> UGC-NET / Ph.D. (3–5 yrs)',
      hi: 'स्नातक (3–4 वर्ष) -> स्नातकोत्तर (2 वर्ष) -> UGC-NET / Ph.D.',
      pa: 'ਗ੍ਰੈਜੂਏਸ਼ਨ (3–4 ਸਾਲ) -> ਮਾਸਟਰ ਡਿਗਰੀ (2 ਸਾਲ) -> UGC-NET / PhD',
    },
    entranceExams: [
      {name: 'UGC-NET / CSIR-NET (JRF & Assistant Professor)', conductingBody: 'NTA / UGC / CSIR', url: 'https://ugcnet.nta.ac.in/'},
      {name: 'State Eligibility Test (SET) / GATE', conductingBody: 'State Agencies / IITs', url: 'https://www.ugc.gov.in/'},
    ],
    steps: [
      {en: 'Complete Bachelor and Master degrees in your chosen discipline with >= 55% marks.', hi: 'अपने विषय में कम से कम 55% अंकों के साथ स्नातक व मास्टर डिग्री पूरी करें।', pa: 'ਆਪਣੇ ਵਿਸ਼ੇ ਵਿੱਚ ਘੱਟੋ-ਘੱਟ 55% ਅੰਕਾਂ ਨਾਲ ਗ੍ਰੈਜੂਏਸ਼ਨ ਅਤੇ ਮਾਸਟਰ ਡਿਗਰੀ ਪੂਰੀ ਕਰੋ।'},
      {en: 'Qualify UGC-NET / CSIR-NET (aim for JRF fellowship to fund your Ph.D.).', hi: 'UGC-NET / CSIR-NET (विशेषतः JRF फेलोशिप सहित) उत्तीर्ण करें।', pa: 'UGC-NET / CSIR-NET (ਖ਼ਾਸ ਕਰਕੇ JRF ਫੈਲੋਸ਼ਿਪ ਸਮੇਤ) ਪਾਸ ਕਰੋ।'},
      {en: 'Complete Ph.D. / publish peer-reviewed research and apply to university faculty selections.', hi: 'Ph.D. व शोध प्रकाशन पूरा कर कॉलेज/विश्वविद्यालय चयन में आवेदन करें।', pa: 'PhD ਅਤੇ ਖੋਜ ਪ੍ਰਕਾਸ਼ਨ ਪੂਰਾ ਕਰਕੇ ਯੂਨੀਵਰਸਿਟੀ ਭਰਤੀਆਂ ਵਿੱਚ ਅਪਲਾਈ ਕਰੋ।'},
    ],
    duration: {en: '5 years (UG+PG) for NET eligibility; 8–10 years including Ph.D.', hi: 'NET के लिए 5 वर्ष (UG+PG); Ph.D. सहित 8–10 वर्ष', pa: 'NET ਲਈ 5 ਸਾਲ (UG+PG); PhD ਸਮੇਤ 8–10 ਸਾਲ'},
    estimatedExpenses: {
      en: 'Public universities charge low tuition (INR 10,000–40,000/yr); JRF fellows receive monthly stipend during Ph.D.',
      hi: 'सरकारी विश्वविद्यालय शुल्क कम (₹10,000–₹40,000/वर्ष); JRF छात्रों को Ph.D. में फेलोशिप मिलती है।',
      pa: 'ਸਰਕਾਰੀ ਯੂਨੀਵਰਸਿਟੀ ਫੀਸ ਘੱਟ (₹10,000–₹40,000/ਸਾਲ); JRF ਨੂੰ PhD ਦੌਰਾਨ ਵਜ਼ੀਫ਼ਾ ਮਿਲਦਾ ਹੈ।',
    },
    govtOpportunities: {
      en: 'Assistant Professor in Central Universities, State Govt Colleges (via State PSC), IITs, NITs, IIMs, IISERs.',
      hi: 'केंद्रीय विश्वविद्यालय, राज्य सरकारी कॉलेज (PSC), IIT, NIT, IISER।',
      pa: 'ਕੇਂਦਰੀ ਯੂਨੀਵਰਸਿਟੀਆਂ, ਰਾਜ ਸਰਕਾਰੀ ਕਾਲਜ, IIT, NIT, IISER।',
    },
    privateOpportunities: {
      en: 'Private & Deemed Universities, Research Think Tanks, Academic Publishing & EdTech leadership.',
      hi: 'निजी व डीम्ड विश्वविद्यालय, रिसर्च थिंक टैंक, अकादमिक प्रकाशन।',
      pa: 'ਪ੍ਰਾਈਵੇਟ ਯੂਨੀਵਰਸਿਟੀਆਂ, ਖੋਜ ਸੰਸਥਾਵਾਂ ਅਤੇ ਅਕਾਦਮਿਕ ਪ੍ਰਕਾਸ਼ਨ।',
    },
    salaryInfo: {
      govtScale: {
        en: 'UGC 7th CPC Academic Level 10 for Assistant Professor (Entry Basic INR 57,700 + DA, HRA), rising to Level 14 Professor (INR 1,44,200+ basic)',
        hi: 'UGC 7वां वेतन आयोग: असिस्टेंट प्रोफेसर Academic Level 10 (मूल ₹57,700 + भत्ते), प्रोफेसर Level 14',
        pa: 'UGC 7ਵਾਂ ਤਨਖਾਹ ਕਮਿਸ਼ਨ: ਅਸਿਸਟੈਂਟ ਪ੍ਰੋਫੈਸਰ Academic Level 10 (ਮੁੱਢਲੀ ₹57,700 + ਭੱਤੇ), ਪ੍ਰੋਫੈਸਰ Level 14',
      },
      privateRange: {
        en: 'Illustrative private university Assistant Professor range: approx. INR 5–12 LPA',
        hi: 'निजी विश्वविद्यालय अनुमान: लगभग ₹5–₹12 लाख/वर्ष',
        pa: 'ਪ੍ਰਾਈਵੇਟ ਯੂਨੀਵਰਸਿਟੀ ਅੰਦਾਜ਼ਾ: ਲਗਭਗ ₹5–₹12 ਲੱਖ/ਸਾਲ',
      },
      source: 'UGC Regulations & 7th CPC Academic Pay Matrix',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: true,
    },
    alternativePaths: [
      {en: 'Scientist / Policy Researcher, PGT Lecturer, Academic Dean / Author', hi: 'वैज्ञानिक/शोधकर्ता, PGT लेक्चरर, लेखक', pa: 'ਵਿਗਿਆਨੀ/ਖੋਜਕਰਤਾ, PGT ਲੈਕਚਰਾਰ, ਲੇਖਕ'},
    ],
    officialWebsites: [
      {label: 'University Grants Commission (UGC)', url: 'https://www.ugc.gov.in/'},
      {label: 'NTA UGC-NET Portal', url: 'https://ugcnet.nta.ac.in/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
  {
    id: 'chartered-accountant',
    sectorId: 'banking',
    title: {en: 'Chartered Accountant (CA)', hi: 'चार्टर्ड अकाउंटेंट (CA)', pa: 'ਚਾਰਟਰਡ ਅਕਾਊਂਟੈਂਟ (CA)'},
    shortTagline: {
      en: 'Lead statutory auditing, taxation, corporate finance, and business advisory.',
      hi: 'ऑडिटिंग, कराधान (Taxation), कॉर्पोरेट वित्त और वित्तीय सलाहकार नेतृत्व।',
      pa: 'ਆਡਿਟਿੰਗ, ਟੈਕਸ, ਕਾਰਪੋਰੇਟ ਵਿੱਤ ਅਤੇ ਵਿੱਤੀ ਸਲਾਹਕਾਰ ਵਜੋਂ ਅਗਵਾਈ।',
    },
    introduction: {
      en: 'Chartered Accountants regulated by ICAI are India’s premier accounting, audit, GST/income tax, and financial strategy professionals.',
      hi: 'ICAI द्वारा प्रमाणित चार्टर्ड अकाउंटेंट भारत में लेखा, ऑडिट, GST/आयकर और कॉर्पोरेट वित्त के शीर्ष विशेषज्ञ होते हैं।',
      pa: 'ICAI ਵੱਲੋਂ ਪ੍ਰਮਾਣਿਤ ਚਾਰਟਰਡ ਅਕਾਊਂਟੈਂਟ ਭਾਰਤ ਵਿੱਚ ਆਡਿਟ, ਟੈਕਸ, GST ਅਤੇ ਕਾਰਪੋਰੇਟ ਵਿੱਤ ਦੇ ਪ੍ਰਮੁੱਖ ਮਾਹਰ ਹੁੰਦੇ ਹਨ।',
    },
    eligibility: {
      en: 'Class 12 pass in any stream from a recognized board for CA Foundation route (or Graduation 55%/60% for Direct Entry to Intermediate).',
      hi: 'CA फाउंडेशन के लिए किसी भी स्ट्रीम से 12वीं उत्तीर्ण (या स्नातक के बाद डायरेक्ट एंट्री)।',
      pa: 'CA ਫਾਊਂਡੇਸ਼ਨ ਲਈ ਕਿਸੇ ਵੀ ਸਟ੍ਰੀਮ ਤੋਂ 12ਵੀਂ ਪਾਸ (ਜਾਂ ਗ੍ਰੈਜੂਏਸ਼ਨ ਤੋਂ ਬਾਅਦ ਸਿੱਧੀ ਐਂਟਰੀ)।',
    },
    requiredStreamAfter10th: {
      en: 'Commerce (recommended for Accountancy & Economics foundation; Science/Arts also eligible)',
      hi: 'कॉमर्स (अनुशंसित; विज्ञान व कला छात्र भी पात्र हैं)',
      pa: 'ਕਾਮਰਸ (ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ; ਸਾਇੰਸ ਤੇ ਆਰਟਸ ਵਿਦਿਆਰਥੀ ਵੀ ਯੋਗ ਹਨ)',
    },
    subjectsClass11And12: {
      en: 'Accountancy, Business Studies, Economics, English + Mathematics / Applied Maths',
      hi: 'लेखाशास्त्र, व्यवसाय अध्ययन, अर्थशास्त्र, अंग्रेजी + गणित',
      pa: 'ਅਕਾਊਂਟੈਂਸੀ, ਬਿਜ਼ਨਸ ਸਟੱਡੀਜ਼, ਅਰਥਸ਼ਾਸਤਰ, ਅੰਗਰੇਜ਼ੀ + ਗਣਿਤ',
    },
    requiredCourse: {
      en: 'ICAI CA Course: Foundation -> Intermediate -> 2-Year Articleship -> Final',
      hi: 'ICAI CA पाठ्यक्रम: फाउंडेशन -> इंटरमीडिएट -> 2-वर्षीय आर्टिकलशिप -> फाइनल',
      pa: 'ICAI CA ਕੋਰਸ: ਫਾਊਂਡੇਸ਼ਨ -> ਇੰਟਰਮੀਡੀਏਟ -> 2-ਸਾਲਾ ਆਰਟੀਕਲਸ਼ਿਪ -> ਫਾਈਨਲ',
    },
    entranceExams: [
      {name: 'CA Foundation, Intermediate & Final', conductingBody: 'Institute of Chartered Accountants of India (ICAI)', url: 'https://www.icai.org/'},
    ],
    steps: [
      {en: 'Register with ICAI after Class 10/12 and clear CA Foundation after Class 12.', hi: 'कक्षा 12 के बाद ICAI CA फाउंडेशन परीक्षा उत्तीर्ण करें।', pa: '12ਵੀਂ ਤੋਂ ਬਾਅਦ ICAI CA ਫਾਊਂਡੇਸ਼ਨ ਪ੍ਰੀਖਿਆ ਪਾਸ ਕਰੋ।'},
      {en: 'Pass both groups of CA Intermediate and complete mandatory IT/Soft Skills training.', hi: 'CA इंटरमीडिएट के दोनों ग्रुप और अनिवार्य प्रशिक्षण पूरा करें।', pa: 'CA ਇੰਟਰਮੀਡੀਏਟ ਦੇ ਦੋਵੇਂ ਗਰੁੱਪ ਅਤੇ ਸਿਖਲਾਈ ਪੂਰੀ ਕਰੋ।'},
      {en: 'Complete 2 years of practical Articleship under a practicing CA and clear CA Final.', hi: '2 वर्ष की आर्टिकलशिप पूरी कर CA फाइनल परीक्षा उत्तीर्ण करें।', pa: '2 ਸਾਲ ਦੀ ਪ੍ਰੈਕਟੀਕਲ ਆਰਟੀਕਲਸ਼ਿਪ ਪੂਰੀ ਕਰਕੇ CA ਫਾਈਨਲ ਪਾਸ ਕਰੋ।'},
    ],
    duration: {en: '4.5–5 years (under ICAI revised scheme)', hi: '4.5–5 वर्ष (ICAI संशोधित पाठ्यक्रम अनुसार)', pa: '4.5–5 ਸਾਲ (ICAI ਨਵੇਂ ਨਿਯਮਾਂ ਅਨੁਸਾਰ)'},
    estimatedExpenses: {
      en: 'Official ICAI registration & exam fees are very affordable (approx. INR 60,000–85,000 total across all levels; coaching optional).',
      hi: 'ICAI आधिकारिक शुल्क काफी किफायती (कुल लगभग ₹60,000–₹85,000; कोचिंग वैकल्पिक)।',
      pa: 'ICAI ਦੀ ਅਧਿਕਾਰਤ ਫੀਸ ਬਹੁਤ ਕਿਫ਼ਾਇਤੀ (ਕੁੱਲ ਲਗਭਗ ₹60,000–₹85,000; ਕੋਚਿੰਗ ਵਿਕਲਪਿਕ)।',
    },
    govtOpportunities: {
      en: 'PSUs (ONGC, NTPC, BHEL), RBI, SEBI, CAG audit panels, Income Tax & Banking Officer roles.',
      hi: 'PSU कंपनियां, RBI, SEBI, सरकारी ऑडिट पैनल व सार्वजनिक क्षेत्र के बैंक।',
      pa: 'PSU ਕੰਪਨੀਆਂ, RBI, SEBI, ਸਰਕਾਰੀ ਆਡਿਟ ਅਤੇ ਬੈਂਕਿੰਗ ਸੈਕਟਰ।',
    },
    privateOpportunities: {
      en: 'Big-4 & CA Audit Firms, Corporate CFO track, Investment Banking, M&A, and Independent CA Practice.',
      hi: 'Big-4 व ऑडिट फर्म, कॉर्पोरेट CFO ट्रैक, इन्वेस्टमेंट बैंकिंग व स्वतंत्र CA प्रैक्टिस।',
      pa: 'Big-4 ਆਡਿਟ ਫਰਮਾਂ, ਕਾਰਪੋਰੇਟ CFO, ਇਨਵੈਸਟਮੈਂਟ ਬੈਂਕਿੰਗ ਅਤੇ ਆਜ਼ਾਦ CA ਪ੍ਰੈਕਟिस।',
    },
    salaryInfo: {
      govtScale: {
        en: 'PSU / Bank Specialist Officer Finance posts typically Pay Level 10 / Scale II–III',
        hi: 'PSU व बैंक वित्त अधिकारी: Pay Level 10 / स्केल II–III के समकक्ष',
        pa: 'PSU ਤੇ ਬੈਂਕ ਵਿੱਤ ਅਧਿਕਾਰੀ: Pay Level 10 / ਸਕੇਲ II–III ਦੇ ਬਰਾਬਰ',
      },
      privateRange: {
        en: 'Illustrative newly qualified CA placement range: approx. INR 8–14+ LPA (higher for rank-holders)',
        hi: 'नव-उत्तीर्ण CA अनुमान: लगभग ₹8–₹14+ लाख/वर्ष (रैंक धारकों को अधिक)',
        pa: 'ਨਵੇਂ ਬਣੇ CA ਲਈ ਅੰਦਾਜ਼ਾ: ਲਗਭਗ ₹8–₹14+ ਲੱਖ/ਸਾਲ (ਰੈਂਕ ਵਾਲਿਆਂ ਲਈ ਵੱਧ)',
      },
      source: 'ICAI Placement Reports & Illustrative Market Reference',
      referenceDate: '2025 Reference',
      isIllustrativeEstimate: true,
    },
    alternativePaths: [
      {en: 'Company Secretary (CS), Cost & Management Accountant (CMA), CFA, MBA Finance', hi: 'कंपनी सेक्रेटरी (CS), CMA, CFA, MBA फाइनेंस', pa: 'ਕੰਪਨੀ ਸੈਕਟਰੀ (CS), CMA, CFA, MBA ਫਾਈਨਾਂਸ'},
    ],
    officialWebsites: [
      {label: 'ICAI Official Portal', url: 'https://www.icai.org/'},
      {label: 'ICAI Student Services (SSP)', url: 'https://eservices.icai.org/'},
    ],
    verificationStatus: 'official-path-with-sample-estimates',
  },
];
