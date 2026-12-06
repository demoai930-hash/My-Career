import {CAREERS_LIST} from '../data/careers';
import {STREAM_OPTIONS} from '../data/streams';
import {pickText} from '../data/translations';
import {Language} from '../types/career';

/**
 * Reliable, transparent offline Career Knowledge Guide used when Gemini API key
 * is not configured or when a user switches to offline mode. Never invents dates or rules.
 */
export function buildOfflineMentorReply(
  query: string,
  lang: Language,
  extraCareers = CAREERS_LIST
): string {
  const q = query.toLowerCase();

  // Check if user asks about Class 10 stream selection
  if (
    q.includes('10') ||
    q.includes('stream') ||
    q.includes('स्ट्रीम') ||
    q.includes('10ਵੀਂ') ||
    q.includes('ਸਟ੍ਰੀਮ') ||
    q.includes('10वीं')
  ) {
    if (lang === 'hi') {
      return `कक्षा 10 के बाद मुख्य 5 स्ट्रीम विकल्प हैं:\n\n• **Science Medical (PCB)**: डॉक्टर, फार्मासिस्ट, नर्सिंग, बायोटेक (NEET-UG)।\n• **Science Non-Medical (PCM)**: इंजीनियर, सॉफ्टवेयर डेवलपर, आर्किटेक्ट, पायलट, NDA वायु/नौसेना (JEE/NATA)।\n• **Commerce**: चार्टर्ड अकाउंटेंट (CA), बैंकिंग, वित्त, BBA/MBA व लॉ।\n• **Arts / Humanities**: IAS/IPS/PCS सिविल सेवा, जज, वकील (CLAT), पत्रकारिता, शिक्षक, मनोविज्ञान।\n• **Vocational / Polytechnic**: 3-वर्षीय डिप्लोमा, ITI और कौशल आधारित रोजगार।\n\nसही चयन के लिए अपनी रुचि वाले विषय देखें और हमारी "10वीं के बाद स्ट्रीम" व "एप्टीट्यूड क्विज़" अनुभाग का उपयोग करें।`;
    }
    if (lang === 'pa') {
      return `10ਵੀਂ ਤੋਂ ਬਾਅਦ ਮੁੱਖ 5 ਸਟ੍ਰੀਮ ਵਿਕਲਪ ਹਨ:\n\n• **Science Medical (PCB)**: ਡਾਕਟਰ, ਫਾਰਮਾਸਿਸਟ, ਨਰਸਿੰਗ, ਬਾਇਓਟੈੱਕ (NEET-UG)।\n• **Science Non-Medical (PCM)**: ਇੰਜੀਨੀਅਰ, ਸਾਫਟਵੇਅਰ ਡਿਵੈਲਪਰ, ਆਰਕੀਟੈਕਟ, ਪਾਇਲਟ, NDA।\n• **Commerce**: ਚਾਰਟਰਡ ਅਕਾਊਂਟੈਂਟ (CA), ਬੈਂਕਿੰਗ, ਵਿੱਤ, BBA ਤੇ ਕਾਨੂੰਨ।\n• **Arts / Humanities**: IAS/IPS/PCS, ਜੱਜ, ਵਕੀਲ (CLAT), ਪੱਤਰਕਾਰੀ, ਅਧਿਆਪਕ, ਮਨੋਵਿਗਿਆਨ।\n• **Vocational / Polytechnic**: ਪੌਲੀਟੈਕਨਿਕ ਡਿਪਲੋਮਾ, ITI ਅਤੇ ਹੁਨਰ ਕੋਰਸ।\n\nਮਿਤੀਆਂ ਅਤੇ ਦਾਖਲਾ ਨਿਯਮਾਂ ਲਈ ਹਮੇਸ਼ਾ ਅਧਿਕਾਰਤ ਸਕੂਲ/ਬੋਰਡ ਨੋਟਿਸ ਦੇਖੋ।`;
    }
    return `After Class 10 in India, you have 5 main stream pathways:\n\n• **Science Medical (PCB)**: Doctor (MBBS), Pharmacist, Nursing, Biotechnology (NEET-UG).\n• **Science Non-Medical (PCM)**: Engineer, Software Developer, Data Scientist, Architect, Commercial Pilot, NDA Technical.\n• **Commerce**: Chartered Accountant (ICAI CA), Banking, Finance, Economics, Law.\n• **Arts / Humanities**: IAS/IPS/PCS Civil Services, Judge/Advocate (CLAT), Journalism, Teaching, Psychology.\n• **Vocational / Polytechnic**: 3-Year Engineering Diploma, ITI trades & skill degrees.\n\nTip: Explore "After 10th Streams" and take the "Career Aptitude Quiz" to compare subjects and advantages.`;
  }

  // Check if user asks about Arts careers
  if (q.includes('arts') || q.includes('humanities') || q.includes('आर्ट्स') || q.includes('ਆਰਟਸ')) {
    if (lang === 'hi') {
      return `आर्ट्स (Humanities) के बाद प्रमुख और प्रतिष्ठित करियर विकल्प:\n\n• **सिविल सेवा**: IAS, IPS, IFS, राज्य PCS अधिकारी (किसी भी स्नातक के बाद UPSC/State PSC)।\n• **कानून व न्यायपालिका**: जज (PCS-J) और वकील (CLAT द्वारा 5-वर्षीय B.A. LL.B)।\n• **शिक्षण व शोध**: स्कूल शिक्षक (ITEP/B.Ed + CTET) और कॉलेज प्रोफेसर (UGC-NET)।\n• **पत्रकारिता व मनोविज्ञान**: पत्रकार (BJMC/IIMC) और मनोवैज्ञानिक (B.A./M.A. Psychology)।\n• **सरकारी व रक्षा सेवाएं**: SSC CGL/CHSL, रेलवे और NDA (आर्मी विंग)।`;
    }
    if (lang === 'pa') {
      return `ਆਰਟਸ (Humanities) ਤੋਂ ਬਾਅਦ ਮੁੱਖ ਕਰੀਅਰ ਵਿਕਲਪ:\n\n• **ਸਿਵਲ ਸੇਵਾਵਾਂ**: IAS, IPS, IFS, ਰਾਜ PCS ਅਧਿਕਾਰੀ (ਗ੍ਰੈਜੂਏਸ਼ਨ ਤੋਂ ਬਾਅਦ UPSC/PSC)।\n• **ਕਾਨੂੰਨ ਅਤੇ ਨਿਆਂਪਾਲਿਕਾ**: ਜੱਜ (PCS-J) ਅਤੇ ਵਕੀਲ (CLAT ਰਾਹੀਂ B.A. LL.B)।\n• **ਅਧਿਆਪਨ**: ਸਕੂਲ ਅਧਿਆਪਕ (ITEP/B.Ed + TET) ਅਤੇ ਪ੍ਰੋਫੈਸਰ (UGC-NET)।\n• **ਪੱਤਰਕਾਰੀ ਅਤੇ ਮਨੋਵਿਗਿਆਨ**: ਪੱਤਰਕਾਰ (BJMC/IIMC) ਅਤੇ ਮਨੋਵਿਗਿਆਨੀ।\n• **ਸਰਕਾਰੀ ਤੇ ਰੱਖਿਆ ਨੌਕਰੀਆਂ**: SSC CGL/CHSL, ਰੇਲਵੇ ਅਤੇ NDA (ਆਰਮੀ ਵਿੰਗ)।`;
    }
    return `Strong career pathways available after Arts / Humanities:\n\n• **Civil Services**: IAS, IPS, IFS, and State PCS Officer (after graduation via UPSC / State PSC).\n• **Law & Judiciary**: Advocate & Judge (via CLAT 5-Year B.A. LL.B and State PCS-J).\n• **Teaching & Academia**: School Teacher (ITEP/B.Ed + CTET) and College Professor (Master's + UGC-NET).\n• **Media & Mental Health**: Journalist (BJMC / IIMC) and Psychologist (B.A./M.A. Psychology).\n• **Government & Defence**: SSC CHSL/CGL, Railways, and Army Wing via NDA.`;
  }

  // Check if user asks about Government Jobs
  if (
    q.includes('government') ||
    q.includes('govt') ||
    q.includes('सरकारी') ||
    q.includes('ਸਰਕਾਰੀ')
  ) {
    if (lang === 'hi') {
      return `कक्षा 12 और स्नातक के बाद प्रमुख सरकारी नौकरी मार्ग:\n\n• **12वीं के तुरंत बाद**: UPSC NDA (रक्षा अधिकारी), SSC CHSL, रेलवे (RRB), राज्य पुलिस कांस्टेबल।\n• **स्नातक के बाद**: UPSC CSE (IAS/IPS), राज्य PCS (SDM/DSP), SSC CGL, IBPS/SBI बैंक PO, UPSC CDS/CAPF।\n• **प्रोफेशनल डिग्री के बाद**: सरकारी डॉक्टर (UPSC CMS), इंजीनियर (IES/GATE PSU), जज (PCS-J), शिक्षक (KVS/NVS)।\n\nपात्रता और ताज़ा परीक्षा तिथियों के लिए हमेशा upsc.gov.in, ssc.gov.in और राज्य PSC पोर्टल देखें।`;
    }
    if (lang === 'pa') {
      return `12ਵੀਂ ਅਤੇ ਗ੍ਰੈਜੂਏਸ਼ਨ ਤੋਂ ਬਾਅਦ ਪ੍ਰਮੁੱਖ ਸਰਕਾਰੀ ਨੌਕਰੀਆਂ:\n\n• **12ਵੀਂ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ**: UPSC NDA (ਫ਼ੌਜ ਅਧਿਕਾਰੀ), SSC CHSL, ਰੇਲਵੇ, ਰਾਜ ਪੁਲਿਸ ਕਾਂਸਟੇਬਲ।\n• **ਗ੍ਰੈਜੂਏਸ਼ਨ ਤੋਂ ਬਾਅਦ**: UPSC CSE (IAS/IPS), ਰਾਜ PCS (SDM/DSP), SSC CGL, ਬੈਂਕ PO, UPSC CDS/CAPF।\n• **ਪ੍ਰੋਫੈਸ਼ਨਲ ਡਿਗਰੀ ਤੋਂ ਬਾਅਦ**: ਸਰਕਾਰੀ ਡਾਕਟਰ, ਇੰਜੀਨੀਅਰ (IES/GATE), ਜੱਜ (PCS-J), ਅਧਿਆਪਕ (KVS/NVS)।\n\nਮਿਤੀਆਂ ਤੇ ਨਿਯਮਾਂ ਲਈ upsc.gov.in ਅਤੇ ssc.gov.in ਜ਼ਰੂਰ ਦੇਖੋ।`;
    }
    return `Major Government Job Pathways in India:\n\n• **Right After Class 12**: UPSC NDA (Armed Forces Officer), SSC CHSL, Railways (RRB), State Police Constable.\n• **After Graduation**: UPSC CSE (IAS/IPS/IFS), State PCS (SDM/DSP), SSC CGL, IBPS/SBI Bank PO, UPSC CDS & CAPF.\n• **After Professional Degrees**: Govt Doctor (UPSC CMS), Engineer (IES / GATE PSUs), Judge (State PCS-J), School Teacher (KVS/NVS/State).\n\nAlways verify current-year eligibility and notification dates on upsc.gov.in, ssc.gov.in, and state PSC portals.`;
  }

  // Match specific career from our 20-career dataset
  const matchedCareer = extraCareers.find((c) => {
    const keywords = [
      c.id.replace('-', ' '),
      c.title.en.toLowerCase(),
      c.title.hi.toLowerCase(),
      c.title.pa.toLowerCase(),
    ];
    if (c.id === 'doctor' && (q.includes('neet') || q.includes('mbbs') || q.includes('डॉक्टर') || q.includes('ਡਾਕਟਰ'))) return true;
    if (c.id === 'judge' && (q.includes('judge') || q.includes('जज') || q.includes('ਜੱਜ'))) return true;
    if (c.id === 'advocate' && (q.includes('lawyer') || q.includes('advocate') || q.includes('वकील') || q.includes('ਵਕੀਲ'))) return true;
    if (c.id === 'engineer' && (q.includes('jee') || q.includes('b.tech') || q.includes('इंजीनियर') || q.includes('ਇੰਜੀਨੀਅਰ'))) return true;
    if (c.id === 'ias-officer' && (q.includes('ias') || q.includes('upsc'))) return true;
    if (c.id === 'ips-officer' && q.includes('ips')) return true;
    if (c.id === 'pcs-officer' && q.includes('pcs')) return true;
    if (c.id === 'chartered-accountant' && (q.includes('ca') || q.includes('chartered') || q.includes('accountant'))) return true;
    if (c.id === 'pilot' && (q.includes('pilot') || q.includes('पायलट') || q.includes('ਪਾਇਲਟ'))) return true;
    if (c.id === 'army-officer' && (q.includes('army') || q.includes('nda') || q.includes('सेना') || q.includes('ਫ਼ੌਜ'))) return true;
    return keywords.some((k) => q.includes(k));
  });

  if (matchedCareer) {
    const title = pickText(matchedCareer.title, lang);
    const stream = pickText(matchedCareer.requiredStreamAfter10th, lang);
    const course = pickText(matchedCareer.requiredCourse, lang);
    const duration = pickText(matchedCareer.duration, lang);
    const exams = matchedCareer.entranceExams.map((e) => e.name).join(', ');
    const official = matchedCareer.officialWebsites.map((w) => w.url).join(' | ');

    if (lang === 'hi') {
      return `**${title} — मुख्य रोडमैप**\n\n• **10वीं के बाद स्ट्रीम**: ${stream}\n• **आवश्यक कोर्स**: ${course}\n• **अवधि**: ${duration}\n• **प्रमुख परीक्षाएं**: ${exams}\n• **सरकारी वेतन संदर्भ**: ${pickText(matchedCareer.salaryInfo.govtScale, lang)}\n• **आधिकारिक वेबसाइट**: ${official}\n\nविस्तृत चरण-दर-चरण जानकारी के लिए "20 करियर रोडमैप" में ${title} पेज खोलें।`;
    }
    if (lang === 'pa') {
      return `**${title} — ਮੁੱਖ ਰੋਡਮੈਪ**\n\n• **10ਵੀਂ ਤੋਂ ਬਾਅਦ ਸਟ੍ਰੀਮ**: ${stream}\n• **ਲੋੜੀਂਦਾ ਕੋਰਸ**: ${course}\n• **ਮਿਆਦ**: ${duration}\n• **ਦਾਖਲਾ ਪ੍ਰੀਖਿਆਵਾਂ**: ${exams}\n• **ਸਰਕਾਰੀ ਤਨਖਾਹ ਹਵਾਲਾ**: ${pickText(matchedCareer.salaryInfo.govtScale, lang)}\n• **ਅਧਿਕਾਰਤ ਵੈੱਬਸਾਈਟ**: ${official}\n\nਪੂਰੀ ਜਾਣਕਾਰੀ ਲਈ "20 ਕਰੀਅਰ ਰੋਡਮੈਪ" ਵਿੱਚ ${title} ਪੰਨਾ ਖੋਲ੍ਹੋ।`;
    }
    return `**${title} — Key Career Roadmap**\n\n• **Stream after Class 10**: ${stream}\n• **Required Course**: ${course}\n• **Duration**: ${duration}\n• **Entrance Exams**: ${exams}\n• **Govt Pay Reference**: ${pickText(matchedCareer.salaryInfo.govtScale, lang)}\n• **Official Portals**: ${official}\n\nOpen the full "${title}" page inside 20 Career Roadmaps for step-by-step guidance, fees, and alternatives.`;
  }

  // Check PCM/PCB/Commerce general after-12th queries
  const matchedStream = STREAM_OPTIONS.find(
    (s) => q.includes(s.id) || q.includes(s.code.toLowerCase())
  );
  if (matchedStream) {
    const sTitle = pickText(matchedStream.title, lang);
    const courses = matchedStream.futureCourses.map((c) => pickText(c, lang)).join('; ');
    const careers = matchedStream.careerOptions.map((c) => pickText(c, lang)).join('; ');
    if (lang === 'hi') {
      return `**${sTitle} के बाद विकल्प**\n\n• **प्रमुख कोर्स**: ${courses}\n• **करियर अवसर**: ${careers}\n\nअधिक विवरण के लिए "10वीं के बाद स्ट्रीम" और "12वीं के बाद करियर" अनुभाग देखें।`;
    }
    if (lang === 'pa') {
      return `**${sTitle} ਤੋਂ ਬਾਅਦ ਵਿਕਲਪ**\n\n• **ਪ੍ਰਮੁੱਖ ਕੋਰਸ**: ${courses}\n• **ਕਰੀਅਰ ਮੌਕੇ**: ${careers}\n\nਵਧੇਰੇ ਜਾਣਕਾਰੀ ਲਈ "10ਵੀਂ ਤੋਂ ਬਾਅਦ ਸਟ੍ਰੀਮ" ਅਤੇ "12ਵੀਂ ਤੋਂ ਬਾਅਦ ਕਰੀਅਰ" ਸੈਕਸ਼ਨ ਦੇਖੋ।`;
    }
    return `**Pathways with ${sTitle}**\n\n• **Key Courses**: ${courses}\n• **Career Options**: ${careers}\n\nVisit "After 10th Streams" and "After 12th Explorer" for full entrance exam details.`;
  }

  if (lang === 'hi') {
    return `आपने पूछा: "${query}"\n\nमैं आपकी कक्षा 10 स्ट्रीम चयन (PCB, PCM, कॉमर्स, आर्ट्स, वोकेशनल), 12वीं के बाद के 15 क्षेत्रों और 20 प्रमुख करियर (डॉक्टर, जज, वकील, इंजीनियर, IAS, IPS, PCS, शिक्षक, प्रोफेसर, CA, आर्किटेक्ट, वैज्ञानिक, फार्मासिस्ट, सॉफ्टवेयर डेवलपर, डेटा साइंटिस्ट, पुलिस, सेना अधिकारी, पायलट, पत्रकार, मनोवैज्ञानिक) में मदद कर सकता हूँ।\n\nकृपया किसी विशिष्ट करियर या परीक्षा (जैसे NEET, JEE, CLAT, UPSC) के बारे में पूछें। सटीक परीक्षा तिथियों के लिए आधिकारिक वेबसाइट nta.ac.in या upsc.gov.in अवश्य देखें।`;
  }
  if (lang === 'pa') {
    return `ਤੁਹਾਡਾ ਸਵਾਲ: "${query}"\n\nਮੈਂ 10ਵੀਂ ਸਟ੍ਰੀਮ (PCB, PCM, ਕਾਮਰਸ, ਆਰਟਸ, ਵੋਕੇਸ਼ਨਲ), 12ਵੀਂ ਤੋਂ ਬਾਅਦ ਦੇ 15 ਖੇਤਰਾਂ ਅਤੇ 20 ਪ੍ਰਮੁੱਖ ਕਰੀਅਰ (ਡਾਕਟਰ, ਜੱਜ, ਵਕੀਲ, ਇੰਜੀਨੀਅਰ, IAS, IPS, PCS, ਅਧਿਆਪਕ, ਪ੍ਰੋਫੈਸਰ, CA, ਆਰਕੀਟੈਕਟ, ਵਿਗਿਆਨੀ, ਫਾਰਮਾਸਿਸਟ, ਸਾਫਟਵੇਅਰ ਡਿਵੈਲਪਰ, ਡਾਟਾ ਸਾਇੰਟਿਸਟ, ਪੁਲਿਸ, ਫ਼ੌਜ ਅਧਿਕਾਰੀ, ਪਾਇਲਟ, ਪੱਤਰਕਾਰ, ਮਨੋਵਿਗਿਆਨੀ) ਬਾਰੇ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ।\n\nਕਿਰਪਾ ਕਰਕੇ ਕਿਸੇ ਖ਼ਾਸ ਕਰੀਅਰ ਜਾਂ ਪ੍ਰੀਖਿਆ (ਜਿਵੇਂ NEET, JEE, CLAT, UPSC) ਬਾਰੇ ਪੁੱਛੋ।`;
  }
  return `I can guide you across all 5 Class 10 streams, 15 After-12th sectors, and 20 detailed Indian careers (Doctor, Judge, Advocate, Engineer, IAS, IPS, PCS, Teacher, Professor, CA, Architect, Scientist, Pharmacist, Software Developer, Data Scientist, Police Officer, Army Officer, Pilot, Journalist, and Psychologist).\n\nTry asking about a specific career, stream (PCB/PCM/Commerce/Arts), or exam (NEET, JEE, CLAT, UPSC). For current-year deadlines, always verify on official portals such as nta.ac.in or upsc.gov.in.`;
}
