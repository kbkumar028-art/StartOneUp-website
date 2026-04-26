// ============================================================
// StartOneUp — Clean JavaScript
// All functions defined before DOM loads so onclick handlers work
// ============================================================

var IS_PAID = false; // Set true after 10,000 visits
var _pendingForm = null;
var _rawReport = '';
var currentLang = 'en';

// ============================================================
// TRANSLATION TABLE
// ============================================================
var TRANS = {
  en: {
    h1a: 'Supporting ', h1b: 'Ideas', h1c: ' into', h1d: 'Scalable Startups',
    heroSub: "India's most intelligent startup analyzer — validate tech startups, content creator businesses, sports ventures and more, in minutes.",
    pFree: 'FREE', pNote: 'Limited Early Access',
    heroCta1: 'Analyze Your Idea', heroCta2: 'See How It Works',
    pillTxt: 'Powered by Advanced AI · HA Kalyan Group',
    freeTag: '✦ FREE NOW', navCtaLbl: 'Analyze Your Idea',
    sc0lbl: 'Overall Score', sc1lbl: 'Market Potential', sc2lbl: 'Scalability', sc3lbl: 'Risk Index',
    featEyebrow: 'PLATFORM CAPABILITIES',
    featTitle: 'Everything You Need to Launch Smart',
    featSub: 'AI-powered analysis for entrepreneurs, content creators, sports businesses, and athletes',
    azEyebrow: 'AI ANALYSIS ENGINE', azTitle: 'Analyze Your Startup Idea',
    azSub: 'Fill in the details — our AI generates your full business intelligence report in under 60 seconds',
    azHdrTitle: 'Idea Intelligence Engine', azHdrSub: 'Powered by Advanced AI · Results in ~45 seconds',
    step1lbl: 'Input', step2lbl: 'Analysis', step3lbl: 'Report',
    sl1t: 'Idea Identity', sl2t: 'Business Context',
    lname: 'Idea / Startup Name', lcat: 'Category / Type',
    ldesc: 'Describe your idea',
    descHint: 'What is your startup, what problem does it solve, who are your customers, and what makes it different?',
    laud: 'Target Audience', lmkt: 'Target Market',
    lstage: 'Current Stage', lbudget: 'Starting Budget', lbiz: 'Business Model',
    ledge: 'Your Unique Edge (optional)',
    analyzeBtnLbl: 'Generate AI Analysis',
    formNote: '* Required fields · Your data is never stored · Analysis ready in ~45 seconds',
    ldTitle: 'Analysing your startup idea…',
    ldSub: 'Our AI engine is generating your complete business intelligence report',
    pgTitle: 'Unlock Your Full Report',
    pgSub: "Get the world's most detailed AI startup analysis.",
    howEyebrow: 'PROCESS', howTitle: 'How StartOneUp Works',
    howSub: 'From idea to full startup blueprint in under 60 seconds',
    hw1t: 'Describe Your Idea', hw1p: 'Tell us your startup concept, industry category, target audience, and the problem you solve.',
    hw2t: 'AI Analyses', hw2p: 'Our engine evaluates market potential, scalability, risks, and specialist layers for creators or sports.',
    hw3t: 'Get Your Blueprint', hw3p: 'Full action plan — scaling roadmap, legal steps, govt funding schemes, and creator or sports strategy.',
    hw4t: 'Launch Confidently', hw4p: 'Use your report to attract investors, build your audience, register legally, and grow fast.',
    priEyebrow: 'PRICING', priTitle: 'Simple, Transparent Pricing',
    priSub: "Start free. Pay only after we've proven value to 10,000 entrepreneurs.",
    pt1: '🟢 EARLY ACCESS — NOW', pn1: 'FREE', pd1: 'Limited to first 10,000 users. Full access, no credit card required.',
    pt2: '🔵 AFTER 10,000 USERS', pn2: '₹199', pd2: 'Premium detailed report — pay only for what you use.',
    pcta1: 'Get Free Analysis →',
    ftTag: 'Supporting ideas into scalable startups — for entrepreneurs, content creators, sports businesses, and athletes.',
    ftCopy: '© 2025 StartOneUp · A HA Kalyan Group Product. All rights reserved.',
    ftIp: 'IP Protected · Concept Patent Pending',
    errReq: '⚠️ Please fill in Category/Type, Idea Description, and Target Audience to continue.',
    errFail: '❌ Analysis failed. Please check your internet connection and try again.'
  },
  hi: {
    h1a: 'विचारों को ', h1b: 'बड़े', h1c: ' स्टार्टअप में', h1d: 'बदलें',
    heroSub: 'भारत का सबसे स्मार्ट AI स्टार्टअप वेलिडेटर — कंटेंट क्रिएटर, स्पोर्ट्स और हर बिज़नेस के लिए।',
    pFree: 'मुफ़्त', pNote: 'सीमित एक्सेस', heroCta1: 'अपना आइडिया Analyse करें', heroCta2: 'कैसे काम करता है?',
    freeTag: '✦ अभी मुफ़्त', navCtaLbl: 'आइडिया Analyse करें',
    sc0lbl: 'कुल स्कोर', sc1lbl: 'बाज़ार क्षमता', sc2lbl: 'स्केलेबिलिटी', sc3lbl: 'जोखिम',
    azTitle: 'अपना आइडिया Analyse करें', azSub: 'जानकारी भरें — 60 सेकंड में पूरी रिपोर्ट',
    ldTitle: 'आपका आइडिया Analyse हो रहा है…', analyzeBtnLbl: 'AI विश्लेषण करें',
    howTitle: 'StartOneUp कैसे काम करता है',
    errReq: '⚠️ श्रेणी, विवरण और लक्षित ग्राहक भरें।', errFail: '❌ विश्लेषण विफल। पुनः प्रयास करें।'
  },
  ta: {
    h1a: 'யோசனைகளை ', h1b: 'வெற்றிகரமான', h1c: ' தொழில்களாக', h1d: 'மாற்றுங்கள்',
    heroSub: 'இந்தியாவின் சிறந்த AI ஸ்டார்ட்அப் ஆய்வாளர்.',
    pFree: 'இலவசம்', pNote: 'வரையறுக்கப்பட்ட அணுகல்',
    heroCta1: 'பகுப்பாய்வு செய்யுங்கள்', heroCta2: 'எப்படி?',
    freeTag: '✦ இலவசம்', navCtaLbl: 'பகுப்பாய்வு',
    ldTitle: 'பகுப்பாய்வு…', analyzeBtnLbl: 'AI பகுப்பாய்வு',
    errReq: '⚠️ வகை, விளக்கம் மற்றும் பார்வையாளர்களை நிரப்பவும்.', errFail: '❌ பகுப்பாய்வு தோல்வி.'
  },
  te: {
    h1a: 'ఆలోచనలను ', h1b: 'విజయవంతమైన', h1c: ' స్టార్టప్లుగా', h1d: 'మార్చండి',
    heroSub: 'భారతదేశంలో అత్యుత్తమ AI స్టార్టప్ అనలైజర్.',
    pFree: 'ఉచితం', pNote: 'పరిమిత ప్రవేశం',
    heroCta1: 'విశ్లేషించండి', heroCta2: 'ఎలా?',
    freeTag: '✦ ఉచితం', navCtaLbl: 'విశ్లేషించు',
    ldTitle: 'విశ్లేషించబడుతోంది…', analyzeBtnLbl: 'AI విశ్లేషణ',
    errReq: '⚠️ కేటగిరీ, వివరణ మరియు ప్రేక్షకులు పూరించండి.', errFail: '❌ విశ్లేషణ విఫలమైంది.'
  },
  mr: {
    h1a: 'कल्पनांना ', h1b: 'मोठ्या', h1c: ' स्टार्टअप्समध्ये', h1d: 'रूपांतरित करा',
    heroSub: 'भारतातील सर्वोत्तम AI स्टार्टअप विश्लेषक.',
    pFree: 'मोफत', pNote: 'मर्यादित प्रवेश',
    heroCta1: 'विश्लेषण करा', heroCta2: 'कसे?',
    freeTag: '✦ मोफत', navCtaLbl: 'विश्लेषण',
    ldTitle: 'विश्लेषण सुरू…', analyzeBtnLbl: 'AI विश्लेषण',
    errReq: '⚠️ श्रेणी, वर्णन आणि प्रेक्षक भरा.', errFail: '❌ विश्लेषण अयशस्वी.'
  },
  kn: {
    h1a: 'ಆಲೋಚನೆಗಳನ್ನು ', h1b: 'ಯಶಸ್ವಿ', h1c: ' ಸ್ಟಾರ್ಟಪ್', h1d: 'ಮಾಡಿ',
    heroSub: 'ಭಾರತದ ಅತ್ಯುತ್ತಮ AI ಸ್ಟಾರ್ಟಪ್ ವಿಶ್ಲೇಷಕ.',
    pFree: 'ಉಚಿತ', pNote: 'ಸೀಮಿತ ಪ್ರವೇಶ',
    heroCta1: 'ವಿಶ್ಲೇಷಿಸಿ', heroCta2: 'ಹೇಗೆ?',
    freeTag: '✦ ಉಚಿತ', navCtaLbl: 'ವಿಶ್ಲೇಷಿಸಿ',
    ldTitle: 'ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ…', analyzeBtnLbl: 'AI ವಿಶ್ಲೇಷಣೆ',
    errReq: '⚠️ ವರ್ಗ, ವಿವರಣೆ ಮತ್ತು ಪ್ರೇಕ್ಷಕರು ಭರ್ತಿ ಮಾಡಿ.', errFail: '❌ ವಿಶ್ಲೇಷಣೆ ವಿಫಲ.'
  },
  bn: {
    h1a: 'ধারণাগুলিকে ', h1b: 'সফল', h1c: ' স্টার্টআপে', h1d: 'পরিণত করুন',
    heroSub: 'ভারতের সেরা AI স্টার্টআপ বিশ্লেষক।',
    pFree: 'বিনামূল্যে', pNote: 'সীমিত প্রবেশ',
    heroCta1: 'বিশ্লেষণ করুন', heroCta2: 'কীভাবে?',
    freeTag: '✦ বিনামূল্যে', navCtaLbl: 'বিশ্লেষণ',
    ldTitle: 'বিশ্লেষণ হচ্ছে…', analyzeBtnLbl: 'AI বিশ্লেষণ',
    errReq: '⚠️ বিভাগ, বিবরণ এবং দর্শক পূরণ করুন।', errFail: '❌ বিশ্লেষণ ব্যর্থ।'
  },
  gu: {
    h1a: 'વિચારોને ', h1b: 'સફળ', h1c: ' સ્ટાર્ટઅપ', h1d: 'બનાવો',
    heroSub: 'ભારતના સૌથી સ્માર્ટ AI સ્ટાર્ટઅપ વિશ્લેષક.',
    pFree: 'મફત', pNote: 'મર્યાદિત ઍક્સેસ',
    heroCta1: 'વિશ્લેષણ', heroCta2: 'કેવી રીતે?',
    freeTag: '✦ મફત', navCtaLbl: 'વિશ્લેષણ',
    ldTitle: 'વિશ્લેષણ…', analyzeBtnLbl: 'AI વિશ્લેષણ',
    errReq: '⚠️ કૅટેગરી, વર્ણન અને પ્રેક્ષકો ભરો.', errFail: '❌ વિશ્લેષણ નિષ્ફળ.'
  },
  pa: {
    h1a: 'ਵਿਚਾਰਾਂ ਨੂੰ ', h1b: 'ਸਫਲ', h1c: ' ਸਟਾਰਟਅਪ', h1d: 'ਬਣਾਓ',
    heroSub: 'ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਸਮਾਰਟ AI ਸਟਾਰਟਅਪ ਵਿਸ਼ਲੇਸ਼ਕ।',
    pFree: 'ਮੁਫ਼ਤ', pNote: 'ਸੀਮਤ ਪਹੁੰਚ',
    heroCta1: 'ਵਿਸ਼ਲੇਸ਼ਣ', heroCta2: 'ਕਿਵੇਂ?',
    freeTag: '✦ ਮੁਫ਼ਤ', navCtaLbl: 'ਵਿਸ਼ਲੇਸ਼ਣ',
    ldTitle: 'ਵਿਸ਼ਲੇਸ਼ਣ…', analyzeBtnLbl: 'AI ਵਿਸ਼ਲੇਸ਼ਣ',
    errReq: '⚠️ ਸ਼੍ਰੇਣੀ, ਵੇਰਵਾ ਅਤੇ ਦਰਸ਼ਕ ਭਰੋ.', errFail: '❌ ਵਿਸ਼ਲੇਸ਼ਣ ਅਸਫਲ.'
  }
};

// ============================================================
// HELPER: merge translations
// ============================================================
function getLang() {
  var base = TRANS['en'];
  var over = TRANS[currentLang] || {};
  var merged = {};
  for (var k in base) { merged[k] = base[k]; }
  for (var k in over)  { merged[k] = over[k]; }
  return merged;
}

// ============================================================
// APPLY LANGUAGE TO ALL LABELLED ELEMENTS
// ============================================================
function applyLang(lang) {
  currentLang = lang;
  var m = getLang();
  for (var id in m) {
    var el = document.getElementById(id);
    if (el) el.textContent = m[id];
  }
}

// ============================================================
// SCROLL HELPERS (used by inline onclick in header/hero)
// ============================================================
function scrollToAnalyzer() {
  var el = document.getElementById('analyzer');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}
function scrollToHow() {
  var el = document.getElementById('how');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ============================================================
// FORM SUBMISSION
// ============================================================
function startAnalysis() {
  var industry = document.getElementById('industry').value;
  var desc     = document.getElementById('ideaDesc').value.trim();
  var audience = document.getElementById('audience').value;
  var lang     = getLang();
  var errEl    = document.getElementById('errB');

  if (!industry || !desc || !audience) {
    errEl.style.display = 'block';
    errEl.textContent   = lang.errReq;
    return;
  }
  errEl.style.display = 'none';

  _pendingForm = {
    name:     document.getElementById('ideaName').value.trim() || 'My Startup',
    industry: industry,
    desc:     desc,
    audience: audience,
    market:   document.getElementById('market').value   || 'India',
    stage:    document.getElementById('stage').value    || 'Idea stage',
    budget:   document.getElementById('budget').value   || 'Not specified',
    bizmodel: document.getElementById('bizmodel').value || 'Not decided',
    edge:     document.getElementById('edge').value.trim() || 'Not mentioned'
  };

  if (IS_PAID) {
    document.getElementById('formSec').style.display = 'none';
    document.getElementById('paySec').style.display  = 'block';
  } else {
    runAnalysis(_pendingForm);
  }
}

function proceedPayment() {
  document.getElementById('paySec').style.display = 'none';
  runAnalysis(_pendingForm);
}

// ============================================================
// RESET FORM
// ============================================================
function resetForm() {
  ['resSec', 'ldSec', 'paySec'].forEach(function(id) {
    document.getElementById(id).style.display = 'none';
  });
  document.getElementById('formSec').style.display = 'block';
  document.getElementById('pbWrap').style.display  = 'none';
  document.getElementById('pbFill').style.width    = '0%';
  document.getElementById('ldSteps').innerHTML     = '';
  ['astep2', 'astep3'].forEach(function(id) {
    var el = document.getElementById(id);
    el.style.opacity = '0.45';
    el.classList.remove('active');
  });
  document.getElementById('azCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================================
// RUN ANALYSIS  — fixed fetch with proper error handling
// ============================================================
async function runAnalysis(d) {
  document.getElementById('formSec').style.display = 'none';
  document.getElementById('paySec').style.display  = 'none';
  document.getElementById('ldSec').style.display   = 'block';
  document.getElementById('pbWrap').style.display  = 'block';
  document.getElementById('astep2').style.opacity  = '1';
  document.getElementById('astep2').classList.add('active');

  var ind       = d.industry || '';
  var isContent = /YouTube|Shorts|Vlog|Podcast|Stream|Gaming Content|Blog|Newsletter|Influencer|Instagram|LinkedIn|Music Artist|Voice.over|Dubbing|Design|Animation|Photography|Filmmaking|UI.UX|Copywriting/i.test(ind);
  var isSports  = /Cricket|Football|Basketball|Tennis|Badminton|Gym|Yoga|Running|Cycling|CrossFit|Boxing|MMA|Martial|Swimming|Adventure|E.Sport|Sports/i.test(ind);

  var steps = [
    '🎯 Validating idea concept and market fit…',
    '📊 Analysing market for ' + d.market + '…',
    '🏆 Mapping competition and gaps…',
    '💰 Building financial viability model…',
    '📈 Creating 3-phase scaling roadmap…',
    '🏛️ Matching government funding schemes…',
    '⚖️ Building legal registration guide…',
    isContent ? '🎬 Generating creator intelligence layer…' : isSports ? '⚽ Adding sports business insights…' : '📦 Building operations strategy…',
    '🎯 Writing final recommendation…'
  ];

  var stepsEl = document.getElementById('ldSteps');
  var fillEl  = document.getElementById('pbFill');
  stepsEl.innerHTML = '';

  for (var i = 0; i < steps.length; i++) {
    await new Promise(function(r) { setTimeout(r, 350); });
    var div = document.createElement('div');
    div.className   = 'lst';
    div.textContent = steps[i];
    stepsEl.appendChild(div);
    fillEl.style.width = (((i + 1) / (steps.length + 1)) * 85) + '%';
  }

  try {
    var resp = await fetch('https://api.anthropic.com/v1/messages', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({
        model:      'claude-sonnet-4-20250514',
        max_tokens: 8000,
        messages:   [{ role: 'user', content: buildPrompt(d, isContent, isSports) }]
      })
    });

    if (!resp.ok) {
      var errJson = await resp.json().catch(function() { return {}; });
      throw new Error('HTTP ' + resp.status + ': ' + ((errJson.error && errJson.error.message) || resp.statusText));
    }

    var data = await resp.json();
    if (data.error) throw new Error(data.error.message || 'API error');

    var text = '';
    if (data.content && Array.isArray(data.content)) {
      for (var j = 0; j < data.content.length; j++) {
        if (data.content[j].type === 'text') text += data.content[j].text;
      }
    }

    if (!text || text.length < 50) throw new Error('Received empty response. Please try again.');

    _rawReport = text;
    fillEl.style.width = '100%';
    await new Promise(function(r) { setTimeout(r, 400); });

    document.getElementById('ldSec').style.display  = 'none';
    document.getElementById('resSec').style.display = 'block';
    document.getElementById('astep3').style.opacity = '1';
    document.getElementById('astep3').classList.add('active');

    renderResults(text, d, isContent, isSports);
    document.getElementById('azCard').scrollIntoView({ behavior: 'smooth', block: 'start' });

  } catch (err) {
    console.error('[StartOneUp] Analysis error:', err);
    document.getElementById('ldSec').style.display   = 'none';
    document.getElementById('formSec').style.display = 'block';
    var errEl = document.getElementById('errB');
    errEl.style.display = 'block';
    var lang = getLang();
    errEl.textContent = lang.errFail + ' (' + (err.message || 'unknown error') + ')';
  }
}

// ============================================================
// PROMPT BUILDER — uses template literals safely
// ============================================================
function buildPrompt(d, isContent, isSports) {
  var creatorPart = isContent ? [
    '',
    'CREATOR INTELLIGENCE:',
    'Act as a world-class content strategist for ' + d.industry + '. Provide all of the following:',
    '1. Niche validation — is this content niche profitable and underserved in India right now?',
    '2. Top 5 viral content ideas with specific format (short-form, long-form, or live) and why each will work.',
    '3. Recommended content mix ratio — what percentage short-form vs long-form vs live.',
    '4. Five growth hacks covering hook styles, thumbnail strategy, SEO title formulas, posting schedule, and collaboration tips.',
    '5. Monetization roadmap — realistic timeline in months for first ad revenue, first brand deal, and first digital product, with income estimates in INR.',
    ''
  ].join('\n') : '';

  var sportsPart = isSports ? [
    '',
    'SPORTS BUSINESS INSIGHTS:',
    'Provide specialized sports business strategy for ' + d.industry + '. Cover all of the following:',
    '1. Target demographic with age groups and estimated spending power per month in INR.',
    '2. Five revenue models ranked by viability for Indian market — memberships, coaching, merchandise, events, streaming or sponsorship.',
    '3. Three specific brand partnership opportunities with real company names that sponsor this sport or fitness niche in India.',
    '4. Digital and social media strategy for sports audience — which platforms, what content, how often.',
    '5. Regional demand patterns — which Indian cities or states have the highest demand for this sport or fitness activity.',
    '6. Seasonal calendar showing peak months and off-peak months with tactics for each.',
    ''
  ].join('\n') : '';

  var lines = [
    'You are an elite startup advisor with deep India market knowledge, VC-level analysis skills, legal expertise, and specialized knowledge of content creator and sports businesses in India. Produce a structured, highly accurate, actionable business intelligence report for the startup idea below.',
    'Write in clear plain English. Use specific numbers and real-world Indian examples. No vague generic advice.',
    '',
    'STARTUP DETAILS:',
    'Name: ' + d.name,
    'Industry / Category: ' + d.industry,
    'Description: ' + d.desc,
    'Target Audience: ' + d.audience,
    'Target Market: ' + d.market,
    'Current Stage: ' + d.stage,
    'Starting Budget: ' + d.budget,
    'Business Model: ' + d.bizmodel,
    'Unique Edge: ' + d.edge,
    '',
    'CRITICAL FORMATTING RULES — follow exactly:',
    '- Write each section heading in CAPITAL LETTERS on its own line, followed immediately by a colon',
    '- Write content as plain text paragraphs or numbered lists',
    '- Do NOT use markdown, asterisks, hyphens as bullets, or pound signs',
    '- Score lines must be exactly in this format: VIABILITY SCORE: 74',
    '- Do not add any introductory sentence before the first heading',
    '',
    'OVERALL VERDICT:',
    '[2-3 honest sentences. Is this worth pursuing in ' + d.market + '? Give a direct specific assessment.]',
    '',
    'VIABILITY SCORE: [integer 0-100]',
    '',
    'MARKET POTENTIAL SCORE: [integer 0-100]',
    'SCALABILITY SCORE: [integer 0-100]',
    'FINANCIAL VIABILITY SCORE: [integer 0-100]',
    'RISK INDEX SCORE: [integer 0-100 where higher means more risky]',
    '',
    'MARKET ANALYSIS:',
    '[Analyse market opportunity for ' + d.market + '. Cover estimated market size in rupees, growth trend, top 3 competitors with their weaknesses, target customer behavior, and whether timing is right.]',
    '',
    'FINANCIAL VIABILITY:',
    '[Give realistic monthly earnings at Month 1, Month 6, and Month 12 in rupees. Include estimated monthly fixed and variable costs, break-even timeline, and 3 key metrics to track daily.]',
    '',
    'SCALING ROADMAP:',
    'Phase 1 - Month 1 to 6: [4 specific steps with rupee targets]',
    'Phase 2 - Month 7 to 18: [4 growth actions and new channels to open]',
    'Phase 3 - Month 19 to 36: [Pan-India or global expansion with new revenue streams]',
    '',
    'TOP 5 IMPROVEMENTS:',
    '1. [First specific improvement and why it matters]',
    '2. [Second]',
    '3. [Third]',
    '4. [Fourth]',
    '5. [Fifth]',
    '',
    'RISK AND GAP ANALYSIS:',
    '[Identify 4 key risks. For each: risk name, why it matters, and a specific mitigation. Cover competitive, operational, financial, and market risks.]',
    creatorPart,
    sportsPart,
    'SEASONAL AND MARKET INTELLIGENCE:',
    '[Analyse seasonal and festival impact on this business in India. Name 3 peak months, 2 slow months, top 3 festival opportunities such as Diwali, IPL, exam season, and 2 specific tactics to leverage peak seasons.]',
    '',
    'GOVERNMENT SCHEMES AND FUNDING:',
    '[List 5 most relevant government schemes. For each: scheme name, eligibility criteria, funding amount, application website or office address, and one practical approval tip. Must include PMEGP, Mudra Yojana, and Startup India.]',
    '',
    'LEGAL REGISTRATION GUIDE:',
    '[Recommend the best legal structure for this business and explain why in 2 sentences. Then list the exact registration steps in order, required documents for each step, cost in rupees, timeline in days, and the exact government portal URL for each step. Include GST registration requirements and any sector-specific licenses.]',
    '',
    'FINANCIAL AND COMPLIANCE:',
    '[Recommend 3 accounting tools with specific reasons why each suits this business. List essential insurance types with estimated annual premiums in rupees. Give 3 tax planning tips specific to this business structure. Show a quarterly compliance calendar. List 3 common financial mistakes businesses in this category make.]',
    '',
    'ACTION PLAN - NEXT 30 DAYS:',
    'Week 1: [3 tasks with expected outcomes]',
    'Week 2: [3 tasks]',
    'Week 3: [3 tasks]',
    'Week 4: [3 tasks and the first measurable milestone to celebrate]',
    '',
    'FINAL VERDICT:',
    '[State clearly: STRONG GO or GO or BORDERLINE or NO GO. Explain in 4 sentences: the single biggest opportunity, the single biggest risk, and the most important action to take this week.]'
  ];

  return lines.join('\n');
}

// ============================================================
// SECTION EXTRACTOR — simple, no complex regex
// ============================================================
function extractSection(text, heading, stopList) {
  // Find heading (case-insensitive, with flexible whitespace)
  var upperText = text.toUpperCase();
  var upperHeading = heading.toUpperCase();
  var headIdx = upperText.indexOf(upperHeading);
  if (headIdx === -1) return '';

  // Find the colon after the heading
  var colonIdx = text.indexOf(':', headIdx + upperHeading.length);
  if (colonIdx === -1 || colonIdx > headIdx + upperHeading.length + 5) return '';

  var contentStart = colonIdx + 1;

  // Find earliest stop
  var contentEnd = text.length;
  for (var i = 0; i < stopList.length; i++) {
    var stopUpper = stopList[i].toUpperCase();
    var stopIdx = upperText.indexOf(stopUpper, contentStart);
    if (stopIdx > contentStart && stopIdx < contentEnd) {
      contentEnd = stopIdx;
    }
  }

  return text.slice(contentStart, contentEnd).trim();
}

// ============================================================
// HTML ESCAPE — prevent XSS in rendered results
// ============================================================
function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ============================================================
// RENDER RESULTS
// ============================================================
function renderResults(raw, d, isContent, isSports) {
  function getScore(pattern) {
    var m = raw.match(pattern);
    return m ? Math.min(100, Math.max(0, parseInt(m[1], 10))) : 55;
  }

  var score = getScore(/VIABILITY\s+SCORE\s*:\s*(\d+)/i);
  var mp    = getScore(/MARKET\s+POTENTIAL\s+SCORE\s*:\s*(\d+)/i);
  var sc    = getScore(/SCALABILITY\s+SCORE\s*:\s*(\d+)/i);
  var fv    = getScore(/FINANCIAL\s+VIABILITY\s+SCORE\s*:\s*(\d+)/i);
  var ri    = getScore(/RISK\s+INDEX\s+SCORE\s*:\s*(\d+)/i);

  var verdict    = extractSection(raw, 'OVERALL VERDICT',              ['VIABILITY SCORE', 'MARKET POTENTIAL SCORE', 'MARKET ANALYSIS']);
  var market     = extractSection(raw, 'MARKET ANALYSIS',              ['FINANCIAL VIABILITY', 'SCALING ROADMAP']);
  var financial  = extractSection(raw, 'FINANCIAL VIABILITY',          ['SCALING ROADMAP', 'TOP 5 IMPROVEMENTS']);
  var scaling    = extractSection(raw, 'SCALING ROADMAP',              ['TOP 5 IMPROVEMENTS', 'RISK AND GAP']);
  var top5       = extractSection(raw, 'TOP 5 IMPROVEMENTS',           ['RISK AND GAP', 'CREATOR INTELLIGENCE', 'SPORTS BUSINESS', 'SEASONAL AND MARKET']);
  var risks      = extractSection(raw, 'RISK AND GAP ANALYSIS',        ['CREATOR INTELLIGENCE', 'SPORTS BUSINESS', 'SEASONAL AND MARKET']);
  var creator    = isContent ? extractSection(raw, 'CREATOR INTELLIGENCE',        ['SPORTS BUSINESS', 'SEASONAL AND MARKET', 'GOVERNMENT SCHEMES']) : '';
  var sports     = isSports  ? extractSection(raw, 'SPORTS BUSINESS INSIGHTS',    ['SEASONAL AND MARKET', 'GOVERNMENT SCHEMES']) : '';
  var seasonal   = extractSection(raw, 'SEASONAL AND MARKET INTELLIGENCE',        ['GOVERNMENT SCHEMES', 'LEGAL REGISTRATION']);
  var govt       = extractSection(raw, 'GOVERNMENT SCHEMES AND FUNDING',          ['LEGAL REGISTRATION', 'FINANCIAL AND COMPLIANCE']);
  var legal      = extractSection(raw, 'LEGAL REGISTRATION GUIDE',               ['FINANCIAL AND COMPLIANCE', 'ACTION PLAN']);
  var compliance = extractSection(raw, 'FINANCIAL AND COMPLIANCE',               ['ACTION PLAN', 'FINAL VERDICT']);
  var action     = extractSection(raw, 'ACTION PLAN',                            ['FINAL VERDICT']);
  var finalV     = extractSection(raw, 'FINAL VERDICT',                          ['ZZZNOMATCH']);

  // Fallback
  if (!verdict && !market && !finalV) {
    finalV = raw.length > 2000 ? raw.substring(raw.length - 2000) : raw;
  }

  var isGo   = score >= 70;
  var isMid  = score >= 45 && score < 70;
  var vClass = isGo ? 'vc-go' : isMid ? 'vc-mid' : 'vc-no';
  var vLabel = isGo ? '✅ STRONG GO' : isMid ? '⚡ BORDERLINE' : '⛔ HIGH RISK';
  var sColor = isGo ? 'var(--green)' : isMid ? 'var(--accent)' : 'var(--red)';

  function sco(s) { return s >= 70 ? 'var(--green)' : s >= 45 ? 'var(--gold)' : 'var(--red)'; }
  function rco(s) { return s >= 70 ? 'var(--red)'   : s >= 45 ? 'var(--gold)' : 'var(--green)'; }
  function card(cls, content) {
    return '<div class="rc' + (cls ? ' ' + cls : '') + '">' + esc(content || 'See other tabs for full analysis.') + '</div>';
  }

  var tabs = [
    { id: 't1', label: '📊 Scores & Overview', act: true },
    { id: 't2', label: '🗺️ Market & Finance' },
    { id: 't3', label: '📈 Scaling & Actions' },
    { id: 't4', label: '🏛️ Legal & Govt' },
    { id: 't5', label: '⚠️ Risks & Gaps' }
  ];
  if (creator) tabs.push({ id: 't6', label: '🎬 Creator Intel' });
  if (sports)  tabs.push({ id: 't7', label: '⚽ Sports Insights' });
  tabs.push({ id: 't8', label: '🌦️ Seasonal Intel' });

  var tabBar = tabs.map(function(t) {
    return '<button class="tab-b' + (t.act ? ' act' : '') + '" onclick="switchTab(\'' + t.id + '\',this)">' + t.label + '</button>';
  }).join('');

  var html = '';
  html += '<div class="res-hdr">';
  html += '<div class="res-row">';
  html += '<div>';
  html += '<div class="v-chip ' + vClass + '">' + vLabel + '</div>';
  html += '<div class="res-nm">' + esc(d.name) + '</div>';
  html += '<div class="res-mt">' + esc(d.industry) + ' &nbsp;&middot;&nbsp; ' + esc(d.market) + '</div>';
  html += '</div>';
  html += '<div class="o-sc" style="border-color:' + sColor + ';color:' + sColor + '">';
  html += '<div class="os-n">' + score + '</div><div class="os-l">/ 100</div>';
  html += '</div></div></div>';
  if (verdict) html += '<div class="vt">' + esc(verdict) + '</div>';
  html += '<div class="tabs-bar">' + tabBar + '</div>';

  // Tab 1: Scores & Overview
  html += '<div class="tc act" id="t1">';
  html += '<div class="score-row">';
  html += '<div class="rsc"><div class="rsc-n" style="color:' + sco(mp) + '">' + mp + '</div><div class="rsc-l">Market Potential</div><div class="rsc-bw"><div class="rsc-bf" style="background:' + sco(mp) + ';width:' + mp + '%"></div></div></div>';
  html += '<div class="rsc"><div class="rsc-n" style="color:' + sco(sc) + '">' + sc + '</div><div class="rsc-l">Scalability</div><div class="rsc-bw"><div class="rsc-bf" style="background:' + sco(sc) + ';width:' + sc + '%"></div></div></div>';
  html += '<div class="rsc"><div class="rsc-n" style="color:' + sco(fv) + '">' + fv + '</div><div class="rsc-l">Financial Viability</div><div class="rsc-bw"><div class="rsc-bf" style="background:' + sco(fv) + ';width:' + fv + '%"></div></div></div>';
  html += '<div class="rsc"><div class="rsc-n" style="color:' + rco(ri) + '">' + ri + '</div><div class="rsc-l">Risk Index</div><div class="rsc-bw"><div class="rsc-bf" style="background:' + rco(ri) + ';width:' + ri + '%"></div></div></div>';
  html += '</div>';
  html += '<div class="res-st">⚡ Top 5 Improvements</div>' + card('bc', top5);
  html += '<div class="res-st">🎯 Final Verdict</div>' + card('gc', finalV);
  html += '</div>';

  // Tab 2
  html += '<div class="tc" id="t2">';
  html += '<div class="res-st">🗺️ Market Analysis</div>' + card('', market);
  html += '<div class="res-st">💰 Financial Viability</div>' + card('yc', financial);
  html += '</div>';

  // Tab 3
  html += '<div class="tc" id="t3">';
  html += '<div class="res-st">📈 Scaling Roadmap</div>' + card('gc', scaling);
  html += '<div class="res-st">📅 Action Plan — Next 30 Days</div>' + card('bc', action);
  html += '</div>';

  // Tab 4
  html += '<div class="tc" id="t4">';
  html += '<div class="res-st">🏛️ Government Schemes &amp; Funding</div>' + card('bc', govt);
  html += '<div class="res-st">⚖️ Legal Registration Guide</div>' + card('', legal);
  html += '<div class="res-st">📋 Financial &amp; Compliance</div>' + card('yc', compliance);
  html += '</div>';

  // Tab 5
  html += '<div class="tc" id="t5">';
  html += '<div class="res-st">⚠️ Risk &amp; Gap Analysis</div>' + card('rec', risks);
  html += '</div>';

  // Tab 6 (conditional)
  if (creator) {
    html += '<div class="tc" id="t6">';
    html += '<div class="res-st">🎬 Creator Intelligence Layer</div>' + card('oc', creator);
    html += '</div>';
  }

  // Tab 7 (conditional)
  if (sports) {
    html += '<div class="tc" id="t7">';
    html += '<div class="res-st">⚽ Sports &amp; Athletics Business Insights</div>' + card('gc', sports);
    html += '</div>';
  }

  // Tab 8
  html += '<div class="tc" id="t8">';
  html += '<div class="res-st">🌦️ Seasonal &amp; Market Intelligence</div>' + card('', seasonal);
  html += '</div>';

  // Premium locked sections
  html += '<div style="padding:0 32px 20px">';
  html += '<div style="font-family:var(--h);font-size:15px;font-weight:700;margin-bottom:12px;color:var(--ink)">🔒 Premium Features — Coming Soon</div>';
  html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">';
  html += '<div class="locked-s"><div class="lb"><div style="padding:20px"><strong>Mentor Marketplace</strong><p style="font-size:13px;color:var(--muted);margin-top:6px">Expert mentors matched to your niche for 1:1 guidance.</p></div></div><div class="lov"><div class="lov-i">🧑&#x200D;🏫</div><div class="lov-t">Mentor Marketplace</div><div class="lov-s">Matched mentors for your exact niche</div><div class="lov-b">Coming Soon – ₹499</div></div></div>';
  html += '<div class="locked-s"><div class="lb"><div style="padding:20px"><strong>Angel Investor Network</strong><p style="font-size:13px;color:var(--muted);margin-top:6px">Pitch to angels, schedule calls, raise your round.</p></div></div><div class="lov"><div class="lov-i">💼</div><div class="lov-t">Investor Network</div><div class="lov-s">Pitch to angels, raise your first round</div><div class="lov-b">Coming Soon – ₹499</div></div></div>';
  html += '</div></div>';

  html += '<div class="res-acts">';
  html += '<button class="bs" onclick="resetForm()">← Analyze Another Idea</button>';
  html += '<button class="bp" onclick="window.print()">🖨️ Print / Save PDF</button>';
  html += '<button class="bp" onclick="copyReport()">📋 Copy Report</button>';
  html += '</div>';

  document.getElementById('resContent').innerHTML = html;
}

// ============================================================
// TAB SWITCHING
// ============================================================
function switchTab(id, btn) {
  document.querySelectorAll('.tc').forEach(function(t) { t.classList.remove('act'); });
  document.querySelectorAll('.tab-b').forEach(function(b) { b.classList.remove('act'); });
  var el = document.getElementById(id);
  if (el) el.classList.add('act');
  if (btn) btn.classList.add('act');
}

// ============================================================
// COPY REPORT
// ============================================================
function copyReport() {
  if (_rawReport) {
    navigator.clipboard.writeText(_rawReport).then(function() {
      alert('Full report copied to clipboard!');
    }).catch(function() {
      alert('Could not copy. Please select and copy manually.');
    });
  }
}

// ============================================================
// DOM READY — attach non-inline listeners
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
  // Char counter
  var descEl = document.getElementById('ideaDesc');
  if (descEl) {
    descEl.addEventListener('input', function() {
      var cnt = document.getElementById('descCnt');
      if (cnt) cnt.textContent = this.value.length + '/400';
    });
  }

  // Schema.org SEO
  var s = document.createElement('script');
  s.type = 'application/ld+json';
  s.text = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "StartOneUp",
    "url": "https://startoneup.in",
    "description": "AI startup idea validator for entrepreneurs, content creators, sports businesses and athletes. By HA Kalyan Group.",
    "applicationCategory": "BusinessApplication",
    "author": { "@type": "Organization", "name": "HA Kalyan Group", "founder": "Kalyan" },
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" }
  });
  document.head.appendChild(s);
});
