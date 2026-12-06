import {StreamOption} from '../types/career';

export const STREAM_OPTIONS: StreamOption[] = [
  {
    id: 'pcb',
    code: 'PCB',
    title: {
      en: 'Science Medical (PCB)',
      hi: 'विज्ञान मेडिकल (PCB)',
      pa: 'ਸਾਇੰਸ ਮੈਡੀਕਲ (PCB)',
    },
    shortDesc: {
      en: 'Physics, Chemistry & Biology pathway for Medicine, Pharmacy, Allied Health & Life Sciences.',
      hi: 'चिकित्सा, फार्मेसी, स्वास्थ्य सेवाओं और जीव विज्ञान के लिए भौतिकी, रसायन और जीव विज्ञान मार्ग।',
      pa: 'ਮੈਡੀਕਲ, ਫਾਰਮੇਸੀ, ਹੈਲਥਕੇਅਰ ਅਤੇ ਬਾਇਓ-ਸਾਇੰਸਜ਼ ਲਈ ਫਿਜ਼ਿਕਸ, ਕੈਮਿਸਟਰੀ ਅਤੇ ਬਾਇਓਲੋਜੀ ਮਾਰਗ।',
    },
    eligibility: {
      en: 'Class 10 pass from CBSE/ICSE/State Board (schools typically ask 60%+ in Science & Maths; check your school admission notice).',
      hi: 'CBSE/ICSE/राज्य बोर्ड से 10वीं उत्तीर्ण (आमतौर पर विज्ञान व गणित में 60%+ अंक अपेक्षित; स्कूल नियम देखें)।',
      pa: 'CBSE/ICSE/ਰਾਜ ਬੋਰਡ ਤੋਂ 10ਵੀਂ ਪਾਸ (ਆਮ ਤੌਰ ਤੇ ਸਾਇੰਸ ਤੇ ਗਣਿਤ ਵਿੱਚ 60%+ ਅੰਕ; ਸਕੂਲ ਨਿਯਮ ਦੇਖੋ)।',
    },
    subjects: [
      {en: 'Physics', hi: 'भौतिक विज्ञान (Physics)', pa: 'ਭੌਤਿਕ ਵਿਗਿਆਨ (Physics)'},
      {en: 'Chemistry', hi: 'रसायन विज्ञान (Chemistry)', pa: 'ਰਸਾਇਣ ਵਿਗਿਆਨ (Chemistry)'},
      {en: 'Biology (Botany & Zoology)', hi: 'जीव विज्ञान (Biology)', pa: 'ਜੀਵ ਵਿਗਿਆਨ (Biology)'},
      {en: 'English (Compulsory)', hi: 'अंग्रेजी (अनिवार्य)', pa: 'ਅੰਗਰੇਜ਼ੀ (ਲਾਜ਼ਮੀ)'},
      {en: 'Optional: Maths / Psychology / Biotechnology / PE', hi: 'वैकल्पिक: गणित / मनोविज्ञान / बायोटेक', pa: 'ਵਿਕਲਪਿਕ: ਗਣਿਤ / ਮਨੋਵਿਗਿਆਨ / ਬਾਇਓਟੈਕ'},
    ],
    futureCourses: [
      {en: 'MBBS, BDS, BAMS, BHMS, BUMS', hi: 'MBBS, BDS, BAMS, BHMS, BUMS', pa: 'MBBS, BDS, BAMS, BHMS, BUMS'},
      {en: 'B.Sc Nursing, BPT (Physiotherapy), B.Pharm', hi: 'B.Sc नर्सिंग, फिजियोथेरेपी (BPT), B.Pharm', pa: 'B.Sc ਨਰਸਿੰਗ, BPT, B.Pharm'},
      {en: 'B.Sc Biotechnology, Microbiology, Agriculture', hi: 'B.Sc बायोटेक्नोलॉजी, माइक्रोबायोलॉजी, कृषि', pa: 'B.Sc ਬਾਇਓਟੈਕਨਾਲੋਜੀ, ਮਾਈਕ੍ਰੋਬਾਇਓਲੋਜੀ, ਖੇਤੀਬਾੜੀ'},
    ],
    careerOptions: [
      {en: 'Doctor, Dentist, AYUSH Physician', hi: 'डॉक्टर, डेंटिस्ट, आयुष चिकित्सक', pa: 'ਡਾਕਟਰ, ਦੰਦਾਂ ਦੇ ਡਾਕਟਰ, ਆਯੁਸ਼ ਡਾਕਟਰ'},
      {en: 'Pharmacist, Clinical Psychologist, Research Scientist', hi: 'फार्मासिस्ट, क्लिनिकल साइकोलॉजिस्ट, वैज्ञानिक', pa: 'ਫਾਰਮਾਸਿਸਟ, ਮਨੋਵਿਗਿਆਨੀ, ਵਿਗਿਆਨੀ'},
      {en: 'IAS/IPS, Agricultural Officer, Professor', hi: 'IAS/IPS, कृषि अधिकारी, प्रोफेसर', pa: 'IAS/IPS, ਖੇਤੀਬਾੜੀ ਅਧਿਕਾਰੀ, ਪ੍ਰੋਫੈਸਰ'},
    ],
    advantages: [
      {en: 'Direct eligibility for NEET-UG medical & allied health admissions.', hi: 'NEET-UG और पैरामेडिकल प्रवेश के लिए सीधी पात्रता।', pa: 'NEET-UG ਅਤੇ ਪੈਰਾਮੈਡੀਕਲ ਦਾਖਲਿਆਂ ਲਈ ਸਿੱਧੀ ਯੋਗਤਾ।'},
      {en: 'Keeps both Science research and UPSC/Law/Management paths open after 12th.', hi: '12वीं के बाद विज्ञान शोध, UPSC, लॉ और प्रबंधन के रास्ते खुले रहते हैं।', pa: '12ਵੀਂ ਤੋਂ ਬਾਅਦ ਵਿਗਿਆਨ ਖੋਜ, UPSC, ਕਾਨੂੰਨ ਅਤੇ ਮੈਨੇਜਮੈਂਟ ਦੇ ਰਾਹ ਖੁੱਲ੍ਹੇ ਰਹਿੰਦੇ ਹਨ।'},
    ],
    relatedCareerIds: ['doctor', 'pharmacist', 'scientist', 'psychologist', 'professor'],
  },
  {
    id: 'pcm',
    code: 'PCM',
    title: {
      en: 'Science Non-Medical (PCM)',
      hi: 'विज्ञान नॉन-मेडिकल (PCM)',
      pa: 'ਸਾਇੰਸ ਨਾਨ-ਮੈਡੀਕਲ (PCM)',
    },
    shortDesc: {
      en: 'Physics, Chemistry & Mathematics for Engineering, Architecture, Aviation, Defence & Computing.',
      hi: 'इंजीनियरिंग, आर्किटेक्चर, एविएशन, रक्षा और कंप्यूटर विज्ञान के लिए भौतिकी, रसायन और गणित मार्ग।',
      pa: 'ਇੰਜੀਨੀਅਰਿੰਗ, ਆਰਕੀਟੈਕਚਰ, ਏਵੀਏਸ਼ਨ, ਰੱਖਿਆ ਅਤੇ ਕੰਪਿਊਟਰ ਸਾਇੰਸ ਲਈ ਫਿਜ਼ਿਕਸ, ਕੈਮਿਸਟਰੀ ਅਤੇ ਗਣਿਤ।',
    },
    eligibility: {
      en: 'Class 10 pass with Standard Mathematics & Science (many boards/schools ask 60%+ in Maths & Science).',
      hi: 'स्टैंडर्ड गणित और विज्ञान के साथ 10वीं उत्तीर्ण (अधिकतर स्कूलों में 60%+ अंक अपेक्षित)।',
      pa: 'ਸਟੈਂਡਰਡ ਗਣਿਤ ਅਤੇ ਸਾਇੰਸ ਸਮੇਤ 10ਵੀਂ ਪਾਸ (ਆਮ ਤੌਰ ਤੇ 60%+ ਅੰਕ ਲੋੜੀਂਦੇ ਹਨ)।',
    },
    subjects: [
      {en: 'Physics', hi: 'भौतिक विज्ञान (Physics)', pa: 'ਭੌਤਿਕ ਵਿਗਿਆਨ (Physics)'},
      {en: 'Chemistry', hi: 'रसायन विज्ञान (Chemistry)', pa: 'ਰਸਾਇਣ ਵਿਗਿਆਨ (Chemistry)'},
      {en: 'Mathematics', hi: 'गणित (Mathematics)', pa: 'ਗਣਿਤ (Mathematics)'},
      {en: 'English (Compulsory)', hi: 'अंग्रेजी (अनिवार्य)', pa: 'ਅੰਗਰੇਜ਼ੀ (ਲਾਜ਼ਮੀ)'},
      {en: 'Optional: Computer Science / IP / Engineering Graphics / Economics', hi: 'वैकल्पिक: कंप्यूटर साइंस / IP / अर्थशास्त्र', pa: 'ਵਿਕਲਪਿਕ: ਕੰਪਿਊਟਰ ਸਾਇੰਸ / IP / ਅਰਥਸ਼ਾਸਤਰ'},
    ],
    futureCourses: [
      {en: 'B.Tech / B.E. (CSE, AI/ML, Mechanical, Civil, ECE)', hi: 'B.Tech / B.E. (कंप्यूटर, AI, मैकेनिकल, सिविल)', pa: 'B.Tech / B.E. (ਕੰਪਿਊਟਰ, AI, ਮਕੈਨੀਕਲ, ਸਿਵਲ)'},
      {en: 'B.Arch (Architecture), BCA, B.Sc Data Science / Physics', hi: 'B.Arch (आर्किटेक्चर), BCA, B.Sc डेटा साइंस', pa: 'B.Arch (ਆਰਕੀਟੈਕਚਰ), BCA, B.Sc ਡਾਟਾ ਸਾਇੰਸ'},
      {en: 'NDA (Army/Navy/Air Force), DGCA CPL Pilot Training', hi: 'NDA (रक्षा सेवाएं), कमर्शियल पायलट प्रशिक्षण', pa: 'NDA (ਰੱਖਿਆ ਸੇਵਾਵਾਂ), ਕਮਰਸ਼ੀਅਲ ਪਾਇਲਟ ਸਿਖਲਾਈ'},
    ],
    careerOptions: [
      {en: 'Engineer, Software Developer, Data Scientist', hi: 'इंजीनियर, सॉफ्टवेयर डेवलपर, डेटा साइंटिस्ट', pa: 'ਇੰਜੀਨੀਅਰ, ਸਾਫਟਵੇਅਰ ਡਿਵੈਲਪਰ, ਡਾਟਾ ਸਾਇੰਟਿਸਟ'},
      {en: 'Architect, Commercial Pilot, Army/Air Force Officer', hi: 'आर्किटेक्ट, कमर्शियल पायलट, सेना अधिकारी', pa: 'ਆਰਕੀਟੈਕਟ, ਕਮਰਸ਼ੀਅਲ ਪਾਇਲਟ, ਫ਼ੌਜ ਅਧਿਕਾਰੀ'},
      {en: 'ISRO/DRDO Scientist, IAS Officer, Chartered Accountant', hi: 'ISRO/DRDO वैज्ञानिक, IAS अधिकारी, CA', pa: 'ISRO/DRDO ਵਿਗਿਆਨੀ, IAS ਅਧਿਕਾਰੀ, CA'},
    ],
    advantages: [
      {en: 'Maximum flexibility: PCM students can switch to Commerce, Law, Design, or Arts later, whereas non-PCM cannot enter Engineering/Pilot/Navy-AF NDA.', hi: 'सबसे अधिक विकल्प: PCM के छात्र बाद में कॉमर्स, लॉ या आर्ट्स में भी जा सकते हैं।', pa: 'ਸਭ ਤੋਂ ਵੱਧ ਵਿਕਲਪ: PCM ਵਿਦਿਆਰਥੀ ਬਾਅਦ ਵਿੱਚ ਕਾਮਰਸ, ਕਾਨੂੰਨ ਜਾਂ ਆਰਟਸ ਵਿੱਚ ਵੀ ਜਾ ਸਕਦੇ ਹਨ।'},
      {en: 'Strong quantitative foundation for JEE, CUET, NDA, and tech careers.', hi: 'JEE, CUET, NDA और तकनीकी करियर के लिए मजबूत गणितीय आधार।', pa: 'JEE, CUET, NDA ਅਤੇ ਤਕਨੀਕੀ ਕਰੀਅਰ ਲਈ ਮਜ਼ਬੂਤ ਗਣਿਤਕ ਨੀਂਹ।'},
    ],
    relatedCareerIds: ['engineer', 'software-developer', 'data-scientist', 'architect', 'pilot', 'army-officer'],
  },
  {
    id: 'commerce',
    code: 'COMM',
    title: {
      en: 'Commerce',
      hi: 'वाणिज्य (Commerce)',
      pa: 'ਕਾਮਰਸ (Commerce)',
    },
    shortDesc: {
      en: 'Accountancy, Business & Economics pathway for CA, Finance, Banking, Management & Corporate Law.',
      hi: 'CA, वित्त, बैंकिंग, प्रबंधन और कॉर्पोरेट कानून के लिए लेखांकन, व्यवसाय और अर्थशास्त्र मार्ग।',
      pa: 'CA, ਵਿੱਤ, ਬੈਂਕਿੰਗ, ਮੈਨੇਜਮੈਂਟ ਅਤੇ ਕਾਰਪੋਰੇਟ ਕਾਨੂੰਨ ਲਈ ਅਕਾਊਂਟੈਂਸੀ, ਬਿਜ਼ਨਸ ਅਤੇ ਅਰਥਸ਼ਾਸਤਰ।',
    },
    eligibility: {
      en: 'Class 10 pass from a recognized board (Maths in 11–12 recommended for Finance, Actuarial, or Economics Honours).',
      hi: 'मान्यता प्राप्त बोर्ड से 10वीं उत्तीर्ण (फाइनेंस व अर्थशास्त्र ऑनर्स के लिए गणित उपयोगी)।',
      pa: 'ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਬੋਰਡ ਤੋਂ 10ਵੀਂ ਪਾਸ (ਫਾਈਨਾਂਸ ਤੇ ਅਰਥਸ਼ਾਸਤਰ ਲਈ ਗਣਿਤ ਲਾਭਦਾਇਕ)।',
    },
    subjects: [
      {en: 'Accountancy', hi: 'लेखाशास्त्र (Accountancy)', pa: 'ਅਕਾਊਂਟੈਂਸੀ (Accountancy)'},
      {en: 'Business Studies', hi: 'व्यवसाय अध्ययन (Business Studies)', pa: 'ਬਿਜ਼ਨਸ ਸਟੱਡੀਜ਼ (Business Studies)'},
      {en: 'Economics', hi: 'अर्थशास्त्र (Economics)', pa: 'ਅਰਥਸ਼ਾਸਤਰ (Economics)'},
      {en: 'English (Compulsory)', hi: 'अंग्रेजी (अनिवार्य)', pa: 'ਅੰਗਰੇਜ਼ੀ (ਲਾਜ਼ਮੀ)'},
      {en: 'Optional: Applied/Core Maths / Entrepreneurship / Informatics Practices', hi: 'वैकल्पिक: गणित / उद्यमिता / IP', pa: 'ਵਿਕਲਪਿਕ: ਗਣਿਤ / ਉਦਯਮਤਾ / IP'},
    ],
    futureCourses: [
      {en: 'B.Com (Hons), BBA, BMS, B.A. Economics (Hons)', hi: 'B.Com (ऑनर्स), BBA, BMS, अर्थशास्त्र ऑनर्स', pa: 'B.Com (ਆਨਰਜ਼), BBA, BMS, ਅਰਥਸ਼ਾਸਤਰ ਆਨਰਜ਼'},
      {en: 'Chartered Accountancy (CA), CS, CMA', hi: 'चार्टर्ड अकाउंटेंसी (CA), CS, CMA', pa: 'ਚਾਰਟਰਡ ਅਕਾਊਂਟੈਂਸੀ (CA), CS, CMA'},
      {en: '5-Year Integrated Law (B.Com LLB / BBA LLB), MBA later', hi: '5-वर्षीय लॉ (B.Com LLB / BBA LLB), MBA', pa: '5-ਸਾਲਾ ਕਾਨੂੰਨ (B.Com LLB / BBA LLB), MBA'},
    ],
    careerOptions: [
      {en: 'Chartered Accountant, Investment Banker, Financial Analyst', hi: 'चार्टर्ड अकाउंटेंट, बैंकर, वित्तीय विश्लेषक', pa: 'ਚਾਰਟਰਡ ਅਕਾਊਂਟੈਂਟ, ਬੈਂਕਰ, ਵਿੱਤੀ ਵਿਸ਼ਲੇਸ਼ਕ'},
      {en: 'Advocate, Judge, IAS/PCS Officer, Business Owner', hi: 'वकील, जज, IAS/PCS अधिकारी, उद्यमी', pa: 'ਵਕੀਲ, ਜੱਜ, IAS/PCS ਅਧਿਕਾਰੀ, ਕਾਰੋਬਾਰੀ'},
    ],
    advantages: [
      {en: 'Practical financial literacy, taxation, and business management skills early.', hi: 'वित्त, कर और व्यवसाय प्रबंधन की व्यावहारिक समझ मिलती है।', pa: 'ਵਿੱਤ, ਟੈਕਸ ਅਤੇ ਬਿਜ਼ਨਸ ਪ੍ਰਬੰਧਨ ਦੀ ਵਿਹਾਰਕ ਸਮਝ ਮਿਲਦੀ ਹੈ।'},
      {en: 'Direct gateway to ICAI CA right after Class 12 without needing an engineering/science degree.', hi: '12वीं के तुरंत बाद ICAI CA और बैंकिंग परीक्षाओं का सीधा मार्ग।', pa: '12ਵੀਂ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ICAI CA ਅਤੇ ਬੈਂਕਿੰਗ ਖੇਤਰ ਦਾ ਸਿੱਧਾ ਰਾਹ।'},
    ],
    relatedCareerIds: ['chartered-accountant', 'advocate', 'judge', 'ias-officer', 'teacher'],
  },
  {
    id: 'arts',
    code: 'ARTS',
    title: {
      en: 'Arts / Humanities',
      hi: 'कला / मानविकी (Arts & Humanities)',
      pa: 'ਆਰਟਸ / ਹਿਊਮੈਨਿਟੀਜ਼',
    },
    shortDesc: {
      en: 'Polity, History, Sociology, Psychology & Languages for Civil Services, Law, Judiciary, Media & Teaching.',
      hi: 'सिविल सेवा, कानून, न्यायपालिका, पत्रकारिता और शिक्षण के लिए राजनीति, इतिहास, मनोविज्ञान व भाषाएं।',
      pa: 'ਸਿਵਲ ਸੇਵਾਵਾਂ, ਕਾਨੂੰਨ, ਨਿਆਂਪਾਲਿਕਾ, ਪੱਤਰਕਾਰੀ ਅਤੇ ਅਧਿਆਪਨ ਲਈ ਰਾਜਨੀਤੀ, ਇਤਿਹਾਸ, ਮਨੋਵਿਗਿਆਨ।',
    },
    eligibility: {
      en: 'Class 10 pass from any recognized Indian education board.',
      hi: 'किसी भी मान्यता प्राप्त भारतीय बोर्ड से 10वीं उत्तीर्ण।',
      pa: 'ਕਿਸੇ ਵੀ ਮਾਨਤਾ ਪ੍ਰਾਪਤ ਭਾਰਤੀ ਬੋਰਡ ਤੋਂ 10ਵੀਂ ਪਾਸ।',
    },
    subjects: [
      {en: 'Political Science', hi: 'राजनीति विज्ञान (Political Science)', pa: 'ਰਾਜਨੀਤੀ ਵਿਗਿਆਨ (Political Science)'},
      {en: 'History / Geography', hi: 'इतिहास / भूगोल', pa: 'ਇਤਿਹਾਸ / ਭੂਗੋਲ'},
      {en: 'Economics / Sociology / Psychology', hi: 'अर्थशास्त्र / समाजशास्त्र / मनोविज्ञान', pa: 'ਅਰਥਸ਼ਾਸਤਰ / ਸਮਾਜ ਸ਼ਾਸਤਰ / ਮਨੋਵਿਗਿਆਨ'},
      {en: 'English + Hindi / Punjabi / Regional Language', hi: 'अंग्रेजी + हिंदी / पंजाबी / क्षेत्रीय भाषा', pa: 'ਅੰਗਰੇਜ਼ੀ + ਪੰਜਾਬੀ / ਹਿੰਦੀ'},
    ],
    futureCourses: [
      {en: 'B.A. (Hons), B.A. LLB (5-Year Law), BJMC (Journalism)', hi: 'B.A. (ऑनर्स), B.A. LLB (5-वर्षीय लॉ), BJMC (पत्रकारिता)', pa: 'B.A. (ਆਨਰਜ਼), B.A. LLB (5-ਸਾਲਾ ਕਾਨੂੰਨ), BJMC'},
      {en: 'B.A. Psychology, B.Des (Design), B.Ed / ITEP (Integrated Teacher Education)', hi: 'B.A. मनोविज्ञान, B.Des, B.Ed / ITEP', pa: 'B.A. ਮਨੋਵਿਗਿਆਨ, B.Des, B.Ed / ITEP'},
    ],
    careerOptions: [
      {en: 'IAS / IPS / PCS Officer, Judge, Advocate', hi: 'IAS / IPS / PCS अधिकारी, जज, वकील', pa: 'IAS / IPS / PCS ਅਧਿਕਾਰੀ, ਜੱਜ, ਵਕੀਲ'},
      {en: 'Journalist, Clinical Psychologist, School Teacher, Professor', hi: 'पत्रकार, मनोवैज्ञानिक, शिक्षक, प्रोफेसर', pa: 'ਪੱਤਰਕਾਰ, ਮਨੋਵਿਗਿਆਨੀ, ਅਧਿਆਪਕ, ਪ੍ਰੋਫੈਸਰ'},
    ],
    advantages: [
      {en: 'Core overlap with UPSC CSE, State PCS, CLAT, and Judiciary syllabi.', hi: 'UPSC CSE, राज्य PCS, CLAT और न्यायपालिका पाठ्यक्रम से सीधा जुड़ाव।', pa: 'UPSC CSE, ਰਾਜ PCS, CLAT ਅਤੇ ਨਿਆਂਪਾਲਿਕਾ ਸਿਲੇਬਸ ਨਾਲ ਸਿੱਧਾ ਮੇਲ।'},
      {en: 'Develops critical reading, writing, public policy, and human-behaviour insight.', hi: 'विश्लेषणात्मक लेखन, नीति समझ और संचार कौशल विकसित करता है।', pa: 'ਵਿਸ਼ਲੇਸ਼ਣਾਤਮਕ ਲਿਖਤ, ਨੀਤੀਗਤ ਸਮਝ ਅਤੇ ਸੰਚਾਰ ਹੁਨਰ ਵਿਕਸਿਤ ਕਰਦਾ ਹੈ।'},
    ],
    relatedCareerIds: ['ias-officer', 'judge', 'advocate', 'journalist', 'psychologist', 'teacher'],
  },
  {
    id: 'vocational',
    code: 'SKILL',
    title: {
      en: 'Vocational & Skill Streams',
      hi: 'व्यावसायिक एवं कौशल स्ट्रीम (Vocational)',
      pa: 'ਵੋਕੇਸ਼ਨਲ ਅਤੇ ਹੁਨਰ ਕੋਰਸ',
    },
    shortDesc: {
      en: 'Practical job-ready diplomas, ITI, Polytechnic, Design, IT & Healthcare Skill courses after Class 10.',
      hi: '10वीं के बाद पॉलिटेक्निक, ITI, IT, डिज़ाइन और हेल्थकेयर जैसे रोजगार-उन्मुख कौशल पाठ्यक्रम।',
      pa: '10ਵੀਂ ਤੋਂ ਬਾਅਦ ਪੌਲੀਟੈਕਨਿਕ, ITI, IT, ਡਿਜ਼ਾਈਨ ਅਤੇ ਹੈਲਥਕੇਅਰ ਵਰਗੇ ਰੁਜ਼ਗਾਰ-ਮੁਖੀ ਕੋਰਸ।',
    },
    eligibility: {
      en: 'Class 10 pass (Polytechnic Engineering Diplomas generally require Science & Maths in 10th).',
      hi: '10वीं उत्तीर्ण (इंजीनियरिंग पॉलिटेक्निक डिप्लोमा के लिए विज्ञान और गणित आवश्यक)।',
      pa: '10ਵੀਂ ਪਾਸ (ਇੰਜੀਨੀਅਰिंग ਪੌਲੀਟੈਕਨਿਕ ਡਿਪਲੋਮੇ ਲਈ ਸਾਇੰਸ ਤੇ ਗਣਿਤ ਲੋੜੀਂਦੇ ਹਨ)।',
    },
    subjects: [
      {en: 'IT / Software & Web Applications', hi: 'IT / सॉफ्टवेयर व वेब एप्लिकेशन', pa: 'IT / ਸਾਫਟਵੇਅਰ ਤੇ ਵੈੱਬ ਐਪਲੀਕੇਸ਼ਨ'},
      {en: '3-Year Polytechnic Diploma (Mechanical, Civil, CSE, Electrical)', hi: '3-वर्षीय पॉलिटेक्निक डिप्लोमा', pa: '3-ਸਾਲਾ ਪੌਲੀਟੈਕਨਿਕ ਡਿਪਲੋਮਾ'},
      {en: 'ITI Trades (Electrician, Fitter, COPA, Mechanic)', hi: 'ITI ट्रेड (इलेक्ट्रीशियन, फिटर, COPA)', pa: 'ITI ਟ੍ਰੇਡ (ਇਲੈਕਟ੍ਰੀਸ਼ੀਅਨ, ਫਿਟਰ, COPA)'},
      {en: 'Hospitality, Retail, Agriculture & Paramedical Skill Modules', hi: 'हॉस्पिटैलिटी, रिटेल, कृषि व पैरामेडिकल कौशल', pa: 'ਹੌਸਪਿਟੈਲਿਟੀ, ਖੇਤੀਬਾੜੀ ਤੇ ਪੈਰਾਮੈਡੀਕਲ ਹੁਨਰ'},
    ],
    futureCourses: [
      {en: 'Lateral Entry to 2nd Year B.Tech after 3-Year Polytechnic Diploma', hi: 'पॉलिटेक्निक के बाद B.Tech द्वितीय वर्ष में सीधे प्रवेश (Lateral Entry)', pa: 'ਪੌਲੀਟੈਕਨਿਕ ਤੋਂ ਬਾਅਦ B.Tech ਦੂਜੇ ਸਾਲ ਵਿੱਚ ਸਿੱਧਾ ਦਾਖਲਾ'},
      {en: 'B.Voc (Bachelor of Vocation), Skill India / NCVET Certifications', hi: 'B.Voc डिग्री, स्किल इंडिया / NCVET प्रमाणपत्र', pa: 'B.Voc ਡਿਗਰੀ, ਸਕਿੱਲ ਇੰਡੀਆ / NCVET ਸਰਟੀਫਿਕੇਟ'},
    ],
    careerOptions: [
      {en: 'Junior Engineer (JE), Technician, Software Support / Web Developer', hi: 'जूनियर इंजीनियर (JE), तकनीशियन, वेब डेवलपर', pa: 'ਜੂਨੀਅਰ ਇੰਜੀਨੀਅਰ (JE), ਟੈਕਨੀਸ਼ੀਅਨ, ਵੈੱਬ ਡਿਵੈਲਪਰ'},
      {en: 'Self-Employed Entrepreneur, Railway/PSU Apprentice', hi: 'स्व-रोजगार उद्यमी, रेलवे/PSU अप्रेंटिस', pa: 'ਸਵੈ-ਰੁਜ਼ਗਾਰ ਉਦਯਮੀ, ਰੇਲਵੇ/PSU ਅਪ੍ਰੈਂਟਿਸ'},
    ],
    advantages: [
      {en: 'Earlier entry to paid employment, apprenticeships, and government Junior Engineer/Technician posts.', hi: 'कम समय में रोजगार, अप्रेंटिसशिप और सरकारी JE/तकनीशियन पदों का अवसर।', pa: 'ਘੱਟ ਸਮੇਂ ਵਿੱਚ ਰੁਜ਼ਗਾਰ, ਅਪ੍ਰੈਂਟਿਸਸ਼ਿਪ ਅਤੇ ਸਰਕਾਰੀ JE/ਟੈਕਨੀਸ਼ੀਅਨ ਨੌਕਰੀਆਂ।'},
      {en: 'Lower education cost with strong hands-on practical training.', hi: 'कम खर्च में व्यावहारिक प्रशिक्षण और कौशल निर्माण।', pa: 'ਘੱਟ ਖਰਚ ਵਿੱਚ ਵਿਹਾਰਕ ਸਿਖਲਾਈ ਅਤੇ ਹੁਨਰ ਵਿਕਾਸ।'},
    ],
    relatedCareerIds: ['engineer', 'software-developer', 'police-officer'],
  },
];
