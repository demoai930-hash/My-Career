import {LocalizedText} from '../types/career';

export interface QuizOption {
  id: string;
  label: LocalizedText;
  weights: Record<string, number>;
  traitTag: LocalizedText;
}

export interface QuizQuestion {
  id: string;
  dimension: LocalizedText;
  prompt: LocalizedText;
  options: QuizOption[];
}

export const APTITUDE_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1-subject',
    dimension: {en: 'Favourite Subjects', hi: 'पसंदीदा विषय', pa: 'ਮਨਪਸੰਦ ਵਿਸ਼ੇ'},
    prompt: {
      en: 'Which school subject group excites you the most right now?',
      hi: 'आपको स्कूल में किस विषय समूह को पढ़ने में सबसे अधिक रुचि आती है?',
      pa: 'ਤੁਹਾਨੂੰ ਸਕੂਲ ਵਿੱਚ ਕਿਹੜਾ ਵਿਸ਼ਾ ਸਮੂਹ ਪੜ੍ਹਨਾ ਸਭ ਤੋਂ ਵੱਧ ਪਸੰਦ ਹੈ?',
    },
    options: [
      {
        id: 'bio',
        label: {
          en: 'Biology, human body & life sciences',
          hi: 'जीव विज्ञान, मानव शरीर और चिकित्सा विज्ञान',
          pa: 'ਜੀਵ ਵਿਗਿਆਨ, ਮਨੁੱਖੀ ਸਰੀਰ ਅਤੇ ਸਿਹਤ ਵਿਗਿਆਨ',
        },
        weights: {doctor: 4, pharmacist: 4, psychologist: 3, scientist: 3},
        traitTag: {en: 'Life Sciences', hi: 'जीव विज्ञान रुचि', pa: 'ਜੀਵ ਵਿਗਿਆਨ ਰੁਚੀ'},
      },
      {
        id: 'math-tech',
        label: {
          en: 'Mathematics, physics, coding & problem solving',
          hi: 'गणित, भौतिकी, कोडिंग और तार्किक समस्या समाधान',
          pa: 'ਗਣਿਤ, ਭੌਤਿਕ ਵਿਗਿਆਨ, ਕੋਡਿੰਗ ਅਤੇ ਤਰਕ',
        },
        weights: {
          engineer: 4,
          'software-developer': 4,
          'data-scientist': 4,
          architect: 3,
          pilot: 3,
          scientist: 3,
        },
        traitTag: {en: 'Analytical STEM', hi: 'गणित व तकनीक', pa: 'ਗਣਿਤ ਅਤੇ ਤਕਨੀਕ'},
      },
      {
        id: 'commerce',
        label: {
          en: 'Accounts, finance, numbers & business',
          hi: 'लेखाशास्त्र, वित्त, व्यापार और आर्थिक विश्लेषण',
          pa: 'ਅਕਾਊਂਟਸ, ਵਿੱਤ, ਵਪਾਰ ਅਤੇ ਅਰਥਸ਼ਾਸਤਰ',
        },
        weights: {'chartered-accountant': 5, 'data-scientist': 2, 'ias-officer': 2},
        traitTag: {en: 'Financial Acumen', hi: 'वित्तीय समझ', pa: 'ਵਿੱਤੀ ਸਮਝ'},
      },
      {
        id: 'humanities',
        label: {
          en: 'Civics, history, society, debate & writing',
          hi: 'राजनीति, इतिहास, समाज, वाद-विवाद और लेखन',
          pa: 'ਰਾਜਨੀਤੀ, ਇਤਿਹਾਸ, ਸਮਾਜ, ਬਹਿਸ ਅਤੇ ਲਿਖਤ',
        },
        weights: {
          'ias-officer': 4,
          judge: 4,
          advocate: 4,
          journalist: 4,
          teacher: 3,
          professor: 3,
          psychologist: 2,
        },
        traitTag: {en: 'Governance & Communication', hi: 'प्रशासन व संवाद', pa: 'ਪ੍ਰਸ਼ਾਸਨ ਅਤੇ ਸੰਚਾਰ'},
      },
    ],
  },
  {
    id: 'q2-interest',
    dimension: {en: 'Core Interests', hi: 'मुख्य रुचि', pa: 'ਮੁੱਖ ਰੁਚੀ'},
    prompt: {
      en: 'What kind of real-world impact feels most rewarding to you?',
      hi: 'समाज में किस प्रकार का योगदान आपको सबसे संतुष्टि देता है?',
      pa: 'ਤੁਹਾਨੂੰ ਕਿਸ ਤਰ੍ਹਾਂ ਦਾ ਕੰਮ ਕਰਨ ਵਿੱਚ ਸਭ ਤੋਂ ਵੱਧ ਖੁਸ਼ੀ ਮਿਲਦੀ ਹੈ?',
    },
    options: [
      {
        id: 'heal',
        label: {
          en: 'Treating illness, improving health & supporting minds',
          hi: 'बीमारियों का इलाज, स्वास्थ्य सुधार और मानसिक परामर्श',
          pa: 'ਬਿਮਾਰੀਆਂ ਦਾ ਇਲਾਜ, ਸਿਹਤ ਸੁਧਾਰ ਅਤੇ ਮਾਨਸਿਕ ਸਹਾਇਤਾ',
        },
        weights: {doctor: 4, pharmacist: 3, psychologist: 4},
        traitTag: {en: 'Care & Healing', hi: 'सेवा और उपचार', pa: 'ਸੇਵਾ ਅਤੇ ਇਲਾਜ'},
      },
      {
        id: 'build',
        label: {
          en: 'Building software, infrastructure, buildings or machines',
          hi: 'सॉफ्टवेयर, इमारतें, सिस्टम या तकनीक का निर्माण करना',
          pa: 'ਸਾਫਟਵੇਅਰ, ਇਮਾਰਤਾਂ, ਮਸ਼ੀਨਾਂ ਜਾਂ ਸਿਸਟਮ ਬਣਾਉਣਾ',
        },
        weights: {engineer: 4, 'software-developer': 4, architect: 4, 'data-scientist': 3},
        traitTag: {en: 'Design & Building', hi: 'निर्माण व तकनीक', pa: 'ਨਿਰਮਾਣ ਅਤੇ ਤਕਨੀਕ'},
      },
      {
        id: 'justice',
        label: {
          en: 'Upholding law, public administration & national security',
          hi: 'कानून व्यवस्था, जन प्रशासन और देश की सुरक्षा',
          pa: 'ਕਾਨੂੰਨ, ਜਨਤਕ ਪ੍ਰਸ਼ਾਸਨ ਅਤੇ ਦੇਸ਼ ਦੀ ਸੁਰੱਖਿਆ',
        },
        weights: {
          judge: 4,
          advocate: 4,
          'ias-officer': 4,
          'ips-officer': 4,
          'pcs-officer': 4,
          'army-officer': 4,
          'police-officer': 4,
        },
        traitTag: {en: 'Public Service & Law', hi: 'लोक सेवा व न्याय', pa: 'ਲੋਕ ਸੇਵਾ ਅਤੇ ਕਾਨੂੰਨ'},
      },
      {
        id: 'knowledge',
        label: {
          en: 'Teaching students, researching discoveries or reporting truth',
          hi: 'छात्रों को पढ़ाना, नया शोध करना या पत्रकारिता करना',
          pa: 'ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਪੜ੍ਹਾਉਣਾ, ਖੋਜ ਕਰਨਾ ਜਾਂ ਪੱਤਰਕਾਰੀ ਕਰਨਾ',
        },
        weights: {teacher: 4, professor: 4, scientist: 4, journalist: 4},
        traitTag: {en: 'Knowledge & Discovery', hi: 'ज्ञान और शोध', pa: 'ਗਿਆਨ ਅਤੇ ਖੋਜ'},
      },
    ],
  },
  {
    id: 'q3-skill',
    dimension: {en: 'Natural Skills', hi: 'स्वाभाविक कौशल', pa: 'ਕੁਦਰਤੀ ਹੁਨਰ'},
    prompt: {
      en: 'Which skill do teachers or friends notice most in you?',
      hi: 'आपकी कौन-सी क्षमता सबसे मजबूत है?',
      pa: 'ਤੁਹਾਡਾ ਕਿਹੜਾ ਹੁਨਰ ਸਭ ਤੋਂ ਮਜ਼ਬੂਤ ਹੈ?',
    },
    options: [
      {
        id: 'logic-data',
        label: {
          en: 'Spotting patterns in numbers, coding or logical puzzles',
          hi: 'डेटा, संख्याओं या कोडिंग में पैटर्न व समाधान खोजना',
          pa: 'ਅੰਕੜਿਆਂ, ਕੋਡਿੰਗ ਜਾਂ ਗਣਿਤ ਵਿੱਚ ਹੱਲ ਲੱਭਣਾ',
        },
        weights: {'data-scientist': 4, 'software-developer': 4, 'chartered-accountant': 3, scientist: 3},
        traitTag: {en: 'Data & Logic', hi: 'तर्क व डेटा कौशल', pa: 'ਤਰਕ ਅਤੇ ਡਾਟਾ ਹੁਨਰ'},
      },
      {
        id: 'speak-write',
        label: {
          en: 'Explaining ideas clearly, arguing a point or interviewing people',
          hi: 'बात को स्पष्ट समझाना, बहस करना या लेखन करना',
          pa: 'ਗੱਲ ਸਪਸ਼ਟ ਸਮਝਾਉਣਾ, ਬਹਿਸ ਕਰਨਾ ਜਾਂ ਲਿਖਣਾ',
        },
        weights: {advocate: 4, judge: 3, teacher: 4, professor: 3, journalist: 4},
        traitTag: {en: 'Articulation', hi: 'प्रभावी संवाद', pa: 'ਪ੍ਰਭਾਵਸ਼ਾਲੀ ਸੰਚਾਰ'},
      },
      {
        id: 'field-discipline',
        label: {
          en: 'Physical stamina, quick decision-making & team leadership',
          hi: 'शारीरिक फिटनेस, त्वरित निर्णय और टीम का नेतृत्व',
          pa: 'ਸਰੀਰਕ ਤੰਦਰੁਸਤੀ, ਤੇਜ਼ ਫ਼ੈਸਲੇ ਅਤੇ ਟੀਮ ਲੀਡਰਸ਼ਿਪ',
        },
        weights: {'army-officer': 5, 'police-officer': 4, 'ips-officer': 4, pilot: 4},
        traitTag: {en: 'Leadership & Courage', hi: 'नेतृत्व व अनुशासन', pa: 'ਲੀਡਰਸ਼ਿਪ ਅਤੇ ਅਨੁਸ਼ਾਸਨ'},
      },
      {
        id: 'empathy-precision',
        label: {
          en: 'Patient listening, careful observation & detail accuracy',
          hi: 'धैर्यपूर्वक सुनना, सूक्ष्म अवलोकन और सटीकता',
          pa: 'ਧਿਆਨ ਨਾਲ ਸੁਣਨਾ, ਬਾਰੀਕੀ ਨਾਲ ਦੇਖਣਾ ਅਤੇ ਸਹੀ ਕੰਮ ਕਰਨਾ',
        },
        weights: {psychologist: 4, doctor: 3, pharmacist: 3, architect: 3, 'chartered-accountant': 3},
        traitTag: {en: 'Empathy & Precision', hi: 'सटीकता व संवेदनशीलता', pa: 'ਬਾਰੀਕੀ ਅਤੇ ਹਮਦਰਦੀ'},
      },
    ],
  },
  {
    id: 'q4-workstyle',
    dimension: {en: 'Work Environment', hi: 'कार्य वातावरण', pa: 'ਕੰਮ ਦਾ ਮਾਹੌਲ'},
    prompt: {
      en: 'Where do you imagine yourself working comfortably?',
      hi: 'आप किस कार्य माहौल में सबसे बेहतर काम कर सकते हैं?',
      pa: 'ਤੁਸੀਂ ਕਿਸ ਤਰ੍ਹਾਂ ਦੇ ਕੰਮ-ਕਾਜ ਵਾਲੇ ਮਾਹੌਲ ਵਿੱਚ ਖੁਸ਼ ਰਹੋਗੇ?',
    },
    options: [
      {
        id: 'hospital-lab',
        label: {
          en: 'Hospitals, clinics, laboratories or research institutes',
          hi: 'अस्पताल, क्लिनिक, प्रयोगशाला या शोध संस्थान',
          pa: 'ਹਸਪਤਾਲ, ਕਲੀਨਿਕ, ਲੈਬਾਰਟਰੀ ਜਾਂ ਖੋਜ ਸੰਸਥਾ',
        },
        weights: {doctor: 4, pharmacist: 4, scientist: 4, psychologist: 3},
        traitTag: {en: 'Clinical / Lab', hi: 'क्लिनिक / लैब', pa: 'ਕਲੀਨਿਕ / ਲੈਬ'},
      },
      {
        id: 'tech-studio',
        label: {
          en: 'Tech offices, design studios, aircraft cockpits or project sites',
          hi: 'टेक ऑफिस, डिज़ाइन स्टूडियो, कॉकपिट या प्रोजेक्ट साइट',
          pa: 'ਟੈੱਕ ਦਫ਼ਤਰ, ਡਿਜ਼ਾਈਨ ਸਟੂਡੀਓ, ਕਾਕਪਿਟ ਜਾਂ ਸਾਈਟ',
        },
        weights: {'software-developer': 4, 'data-scientist': 3, architect: 4, pilot: 4, engineer: 3},
        traitTag: {en: 'Tech & Field Operations', hi: 'टेक व फील्ड', pa: 'ਟੈੱਕ ਅਤੇ ਫੀਲਡ'},
      },
      {
        id: 'court-govt',
        label: {
          en: 'Courts, government administrative offices or field postings',
          hi: 'न्यायालय, प्रशासनिक कार्यालय या फील्ड ड्यूटी',
          pa: 'ਅਦਾਲਤਾਂ, ਪ੍ਰਸ਼ਾਸਨਿਕ ਦਫ਼ਤਰ ਜਾਂ ਫੀਲਡ ਡਿਊਟੀ',
        },
        weights: {
          judge: 4,
          advocate: 4,
          'ias-officer': 4,
          'ips-officer': 4,
          'pcs-officer': 4,
          'police-officer': 3,
          'army-officer': 3,
        },
        traitTag: {en: 'Court & Administration', hi: 'प्रशासन व न्यायालय', pa: 'ਅਦਾਲਤ ਅਤੇ ਪ੍ਰਸ਼ਾਸਨ'},
      },
      {
        id: 'campus-media',
        label: {
          en: 'Classrooms, university campuses, newsrooms or corporate finance',
          hi: 'कक्षाएं, विश्वविद्यालय, न्यूज़ रूम या कॉर्पोरेट वित्त',
          pa: 'ਕਲਾਸਰੂਮ, ਯੂਨੀਵਰਸਿਟੀ, ਨਿਊਜ਼ਰੂਮ ਜਾਂ ਵਿੱਤ ਦਫ਼ਤਰ',
        },
        weights: {teacher: 4, professor: 4, journalist: 4, 'chartered-accountant': 3},
        traitTag: {en: 'Campus & Media', hi: 'शिक्षा व मीडिया', pa: 'ਸਿੱਖਿਆ ਅਤੇ ਮੀਡੀਆ'},
      },
    ],
  },
  {
    id: 'q5-study-horizon',
    dimension: {en: 'Study Horizon', hi: 'अध्ययन अवधि', pa: 'ਪੜ੍ਹਾਈ ਦੀ ਮਿਆਦ'},
    prompt: {
      en: 'How long are you comfortable studying or training before full career stability?',
      hi: 'करियर में स्थिरता से पहले आप कितने वर्ष की उच्च शिक्षा के लिए तैयार हैं?',
      pa: 'ਤੁਸੀਂ ਕਰੀਅਰ ਤੋਂ ਪਹਿਲਾਂ ਕਿੰਨੇ ਸਾਲ ਦੀ ਪੜ੍ਹਾਈ/ਸਿਖਲਾਈ ਲਈ ਤਿਆਰ ਹੋ?',
    },
    options: [
      {
        id: 'long-academic',
        label: {
          en: '5–8+ years (deep medical, doctoral or competitive prep)',
          hi: '5–8+ वर्ष (मेडिकल, पीएचडी या उच्च प्रतियोगी परीक्षा)',
          pa: '5–8+ ਸਾਲ (ਮੈਡੀਕਲ, PhD ਜਾਂ ਉੱਚ ਪ੍ਰੀਖਿਆ ਤਿਆਰੀ)',
        },
        weights: {doctor: 4, professor: 4, scientist: 4, 'ias-officer': 3, judge: 3},
        traitTag: {en: 'Long-Horizon Study', hi: 'दीर्घकालिक अध्ययन', pa: 'ਲੰਬੀ ਮਿਆਦ ਦੀ ਪੜ੍ਹਾਈ'},
      },
      {
        id: 'medium-prof',
        label: {
          en: '3–5 years (B.Tech, B.Arch, LL.B, CA or B.Pharm)',
          hi: '3–5 वर्ष (B.Tech, B.Arch, LL.B, CA या B.Pharm)',
          pa: '3–5 ਸਾਲ (B.Tech, B.Arch, LL.B, CA ਜਾਂ B.Pharm)',
        },
        weights: {
          engineer: 3,
          architect: 3,
          advocate: 3,
          'chartered-accountant': 3,
          pharmacist: 3,
          'software-developer': 3,
          'data-scientist': 3,
        },
        traitTag: {en: 'Professional Degree', hi: 'व्यावसायिक डिग्री', pa: 'ਪ੍ਰੋਫੈਸ਼ਨਲ ਡਿਗਰੀ'},
      },
      {
        id: 'early-entry',
        label: {
          en: 'Fast-track entry after 12th / 3-year degree (NDA, Pilot, Police, Teaching)',
          hi: '12वीं या 3-वर्षीय डिग्री के तुरंत बाद प्रवेश (NDA, पायलट, पुलिस, शिक्षक)',
          pa: '12ਵੀਂ ਜਾਂ 3-ਸਾਲਾ ਡਿਗਰੀ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ (NDA, ਪਾਇਲਟ, ਪੁਲਿਸ)',
        },
        weights: {'army-officer': 4, pilot: 4, 'police-officer': 4, teacher: 3, journalist: 3},
        traitTag: {en: 'Early Career Entry', hi: 'शीघ्र करियर प्रवेश', pa: 'ਜਲਦੀ ਕਰੀਅਰ ਪ੍ਰਵੇਸ਼'},
      },
    ],
  },
  {
    id: 'q6-goal',
    dimension: {en: 'Career Goal', hi: 'करियर लक्ष्य', pa: 'ਕਰੀਅਰ ਟੀਚਾ'},
    prompt: {
      en: 'What matters most to you in your long-term career?',
      hi: 'दीर्घकालिक करियर में आपके लिए सबसे महत्वपूर्ण क्या है?',
      pa: 'ਲੰਬੇ ਸਮੇਂ ਦੇ ਕਰੀਅਰ ਵਿੱਚ ਤੁਹਾਡੇ ਲਈ ਸਭ ਤੋਂ ਮਹੱਤਵਪੂਰਨ ਕੀ ਹੈ?',
    },
    options: [
      {
        id: 'govt-authority',
        label: {
          en: 'Government service stability, public authority & civic impact',
          hi: 'सरकारी सेवा स्थिरता, प्रशासनिक अधिकार और जन-कल्याण',
          pa: 'ਸਰਕਾਰੀ ਨੌਕਰੀ ਦੀ ਸਥਿਰਤਾ, ਅਧਿਕਾਰ ਅਤੇ ਲੋਕ-ਭਲਾਈ',
        },
        weights: {
          'ias-officer': 4,
          'ips-officer': 4,
          'pcs-officer': 4,
          judge: 4,
          'army-officer': 3,
          'police-officer': 3,
        },
        traitTag: {en: 'Public Authority', hi: 'सरकारी सेवा', pa: 'ਸਰਕਾਰੀ ਸੇਵਾ'},
      },
      {
        id: 'global-tech',
        label: {
          en: 'High-growth private tech, global mobility & innovation',
          hi: 'तेज़ तकनीकी विकास, वैश्विक अवसर और नवाचार',
          pa: 'ਤੇਜ਼ ਤਕਨੀਕੀ ਤਰੱਕੀ, ਗਲੋਬਲ ਮੌਕੇ ਅਤੇ ਨਵੀਨਤਾ',
        },
        weights: {'software-developer': 4, 'data-scientist': 4, engineer: 3, pilot: 3, architect: 3},
        traitTag: {en: 'Innovation & Growth', hi: 'तकनीकी विकास', pa: 'ਤਕਨੀਕੀ ਵਿਕਾਸ'},
      },
      {
        id: 'independent-practice',
        label: {
          en: 'Independent practice or respected advisory expertise',
          hi: 'स्वतंत्र प्रैक्टिस या विशेषज्ञ सलाहकार भूमिका',
          pa: 'ਆਜ਼ਾਦ ਪ੍ਰੈਕਟਿਸ ਜਾਂ ਮਾਹਰ ਸਲਾਹਕਾਰ ਵਜੋਂ ਪਛਾਣ',
        },
        weights: {doctor: 3, advocate: 4, 'chartered-accountant': 4, psychologist: 3, architect: 3},
        traitTag: {en: 'Independent Practice', hi: 'स्वतंत्र प्रैक्टिस', pa: 'ਆਜ਼ਾਦ ਪ੍ਰੈਕਟਿਸ'},
      },
      {
        id: 'mentorship-impact',
        label: {
          en: 'Educating next generations, research breakthroughs or public voice',
          hi: 'नई पीढ़ी को पढ़ाना, शोध या जन-जागरूकता फैलाना',
          pa: 'ਨਵੀਂ ਪੀੜ੍ਹੀ ਨੂੰ ਪੜ੍ਹਾਉਣਾ, ਖੋਜ ਜਾਂ ਲੋਕ-ਆਵਾਜ਼ ਬਣਨਾ',
        },
        weights: {teacher: 4, professor: 4, scientist: 3, journalist: 4},
        traitTag: {en: 'Education & Voice', hi: 'शिक्षा व जागरूकता', pa: 'ਸਿੱਖਿਆ ਅਤੇ ਜਾਗਰੂਕਤਾ'},
      },
    ],
  },
];
