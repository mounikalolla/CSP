import { SchemeObj } from '../types';

export const SCHEMES_DATA: SchemeObj[] = [
  // =========================================================================
  // CATEGORY A: AADHAAR AND IDENTITY SERVICES
  // =========================================================================
  {
    id: 'aadhaar-update',
    category: 'AadhaarIdentity',
    nameEN: 'Aadhaar Card Demographic Update',
    nameTE: 'ఆధార్ కార్డు జనాభా వివరాల నవీకరణ',
    departmentEN: 'UIDAI & GSWS Identity Division',
    departmentTE: 'UIDAI మరియు గ్రామ సచివాలయ గుర్తింపు విభాగం',
    sloganEN: 'Keep identity updated for social security schemes.',
    sloganTE: 'సామాజిక భద్రతా పథకాల కోసం మీ ఆధార్ వివరాలను అప్‌డేట్ చేసుకోండి.',
    descEN: 'Correct Name, Date of Birth, Gender, or Address in the Aadhaar Database. Discrepancies in Aadhaar profile lead to scheme rejections.',
    descTE: 'ఆధార్ డేటాబేస్‌లో పేరు, పుట్టిన తేదీ, లింగం లేదా చిరునామాను సరిదిద్దుకోండి. ఆధార్ ప్రొఫైల్ తేడాలుంటే సంక్షేమ పథకాలు తిరస్కరణకు గురికాకుండా సరిచేయబడుతుంది.',
    meaningEN: 'This service allows citizens to update demographic fields (Name, Address, Gender, DOB) directly through the digital Sachivalayam portal.',
    meaningTE: 'ఈ సేవ ద్వారా పౌరులు తమ ఆధార్‌లోని పేరు, చిరునామా, పుట్టిన తేదీ తదితర వివరాలను సచివాలయం పోర్టల్ ద్వారా డిజిటల్‌గా సవరించుకోవచ్చు.',
    eligibilityEN: [
      'Must possess an active 12-digit Aadhaar number with linked mobile number for OTP.',
      'Citizen seeking legitimate demographic correction.'
    ],
    eligibilityTE: [
      'క్రియాశీల 12 అంకెల ఆధార్ నంబర్ మరియు OTP కోసం మొబైల్ అనుసంధానమై ఉండాలి.',
      'సరైన జనాభా వివరాల సవరణ కోరుతున్న పౌరులు.'
    ],
    // IMPORTANT PROTOTYPE WORKFLOW REQUIREMENT:
    // For Aadhaar Card Demographic Update:
    // Supporting documents = Optional
    // Aadhaar document = Not required by this prototype workflow
    documentsRequiredEN: [
      { key: 'poi', name: 'Proof of Identity (Optional in prototype - Voter ID / PAN / Passport)', isMandatory: false, description: 'Optional supporting identity proof' },
      { key: 'poa', name: 'Proof of Address (Optional in prototype - Utility Bill / Rental Agreement)', isMandatory: false, description: 'Optional supporting address proof' }
    ],
    documentsRequiredTE: [
      { key: 'poi', name: 'గుర్తింపు రుజువు (ప్రోటోటైప్‌లో ఐచ్ఛికం - ఓటర్ కార్డు / పాన్ / పాస్‌పోర్ట్)', isMandatory: false, description: 'ఐచ్ఛిక గుర్తింపు పత్రం' },
      { key: 'poa', name: 'చిరునామా రుజువు (ప్రోటోటైప్‌లో ఐచ్ఛికం - కరెంట్ బిల్లు / అద్దె ఒప్పందం)', isMandatory: false, description: 'ఐచ్ఛిక చిరునామా పత్రం' }
    ],
    processEN: [
      'Select required demographic fields to update (Name, Address, DOB, Gender).',
      'Enter new correction details and optional supporting documents.',
      'Submit the statutory UIDAI portal charge of ₹50.00 securely via online treasury gateway.',
      'Track status in dashboard. Official UIDAI acknowledgement generated within 5-7 business days.'
    ],
    processTE: [
      'సవరించాల్సిన వివరాలను (పేరు, చిరునామా, పుట్టిన తేదీ, లింగం) ఎంచుకోండి.',
      'కొత్త వివరాలను నమోదు చేసి, ఐచ్ఛిక సహాయక పత్రాలను సమర్పించండి.',
      '₹50.00 అధికారిక UIDAI సేవా రుసుమును ఆన్‌లైన్ ట్రెజరీ ద్వారా సురక్షితంగా చెల్లించండి.',
      '5-7 పనిదినాల్లో మీ ఆధార్ అప్‌డేట్ స్థితిని డ్యాష్‌బోర్డ్‌లో ట్రాక్ చేయండి.'
    ],
    officialFee: 50,
    statutoryFee: 50,
    serviceCharge: 0,
    isFree: false,
    slaDays: 7,
    slaTextEN: '5 to 7 Working Days',
    slaTextTE: '5 నుండి 7 పనిదినాలు',
    importantRulesEN: [
      'Prototype workflow assumption: Supporting documents are optional in this prototype workflow.',
      'UIDAI demographic updates are limited: Name update (2 times max), DOB update (1 time only).',
      'For biometric updates (Iris, Fingerprints, Photo), a physical visit to a designated Aadhaar Kendra is mandatory.'
    ],
    importantRulesTE: [
      'ఈ ప్రోటోటైప్ విధానంలో సహాయక పత్రాలు ఐచ్ఛికం.',
      'UIDAI నిబంధనల ప్రకారం: పేరు మార్పు గరిష్టంగా 2 సార్లు, పుట్టిన తేదీ 1 సారి మాత్రమే మార్చబడుతుంది.',
      'ఫోటో, వేలిముద్రలు, ఐరిస్ వంటి బయోమెట్రిక్ మార్పులకు ఆధార్ సేవా కేంద్రానికి స్వయంగా హాజరుకావలసి ఉంటుంది.'
    ],
    faqsEN: [
      { q: 'Can I change my photo via this demographic update?', a: 'No, photo and biometric changes require physical biometric capture at designated Aadhaar centers.' },
      { q: 'How long does the digital update take to reflect?', a: 'Normally between 5 to 7 days upon digital verification.' }
    ],
    faqsTE: [
      { q: 'ఈ ఆన్‌లైన్ ద్వారా ఫోటో మార్చవచ్చా?', a: 'లేదు, ఫోటో మరియు వేలిముద్రల మార్పుకు ఆధార్ కేంద్రంలో బయోమెట్రిక్ స్కాన్ అవసరం.' },
      { q: 'మార్పు ప్రతిబింబించడానికి ఎంత సమయం పడుతుంది?', a: 'డిజిటల్ వెరిఫికేషన్ పూర్తయిన 5 నుండి 7 రోజులలో UIDAI డేటాబేస్‌లో నవీకరణ జరుగుతుంది.' }
    ],
    status: 'Active',
    channel: 'UIDAI'
  },
  {
    id: 'pan-card-assistance',
    category: 'AadhaarIdentity',
    nameEN: 'PAN Card Application & Correction Assistance',
    nameTE: 'పాన్ కార్డ్ దరఖాస్తు మరియు సవరణల సహాయం',
    departmentEN: 'Income Tax Dept / UTIITSL & NSDL Authorized Channel',
    departmentTE: 'ఆదాయపు పన్ను శాఖ / అధికారిక UTIITSL & NSDL సేవ',
    sloganEN: 'Permanent Account Number for banking and financial transactions.',
    sloganTE: 'బ్యాంకింగ్ మరియు ఆర్థిక లావాదేవీల కొరకు శాశ్వత ఖాతా సంఖ్య (PAN).',
    descEN: 'Apply for a new Instant e-PAN or request physical PAN card re-print and corrections with verified Aadhaar linkage.',
    descTE: 'కొత్త ఇ-పాన్ లేదా భౌతిక పాన్ కార్డ్ సవరణలు మరియు రీ-ప్రింట్ కోసం ఆధార్ ఆధారిత అధికారిక సర్వీస్ ద్వారా దరఖాస్తు చేసుకోండి.',
    meaningEN: 'Provides authorized citizen facilitation for issuing new PAN cards and correcting demographic details in existing PAN database.',
    meaningTE: 'కొత్త పాన్ కార్డు జారీ మరియు ఇప్పటికే ఉన్న పాన్ కార్డులో వివరాల సవరణ కొరకు అధీకృత పౌర సహాయ సేవ.',
    eligibilityEN: [
      'Any Indian citizen holding a valid Aadhaar Card.',
      'For minors, parent or legal guardian details and Aadhaar are required.'
    ],
    eligibilityTE: [
      'చెల్లుబాటు అయ్యే ఆధార్ కార్డు కలిగిన ఏ భారతీయ పౌరుడైనా అర్హుడు.',
      'మైనర్ల కొరకు తల్లిదండ్రుల లేదా సంరక్షకుల ఆధార్ వివరాలు అవసరం.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card (Mandatory Identity & Address Proof)', isMandatory: true, description: 'Mandatory Aadhaar Card with DOB' },
      { key: 'photo', name: 'Passport Size Photograph (Optional for e-PAN, Mandatory for Physical)', isMandatory: false, description: 'Recent color photograph' },
      { key: 'signature', name: 'Applicant Signature Scan (Optional)', isMandatory: false, description: 'Clear signature on white background' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'ఆధార్ కార్డ్ (తప్పనిసరి గుర్తింపు మరియు చిరునామా రుజువు)', isMandatory: true, description: 'పుట్టిన తేదీ కలిగిన తప్పనిసరి ఆధార్ కార్డ్' },
      { key: 'photo', name: 'పాస్‌పోర్ట్ సైజ్ ఫోటో (భౌతిక కార్డు కోసం ఐచ్ఛికం)', isMandatory: false, description: 'ఇటీవలి రంగు ఫోటో' },
      { key: 'signature', name: 'సంతకం స్కాన్ కాపీ (ఐచ్ఛికం)', isMandatory: false, description: 'తెల్ల కాగితంపై సంతకం' }
    ],
    processEN: [
      'Enter Aadhaar details and applicant information.',
      'Choose between e-PAN only or Physical + e-PAN card delivery.',
      'Pay statutory Income Tax Department processing fee (₹107.00 for physical card delivery).',
      'Download e-PAN directly or receive physical card at residential address via Speed Post in 7-10 days.'
    ],
    processTE: [
      'ఆధార్ వివరాలు మరియు దరఖాస్తుదారు సమాచారాన్ని నమోదు చేయండి.',
      'ఇ-పాన్ మాత్రమే లేదా ఫిజికల్ కార్డ్ డెలివరీని ఎంచుకోండి.',
      'అధికారిక రుసుము ₹107.00 ఆన్‌లైన్‌లో చెల్లించండి.',
      'ఇ-పాన్ డౌన్‌లోడ్ చేసుకోండి లేదా 7-10 రోజులలో స్పీడ్ పోస్ట్ ద్వారా కార్డును అందుకోండి.'
    ],
    officialFee: 107,
    statutoryFee: 91,
    serviceCharge: 16,
    isFree: false,
    slaDays: 10,
    slaTextEN: '7 to 10 Working Days',
    slaTextTE: '7 నుండి 10 పనిదినాలు',
    importantRulesEN: [
      'Aadhaar name and DOB must match the PAN application details.',
      'Holding more than one PAN is illegal under Section 272B of Income Tax Act.'
    ],
    importantRulesTE: [
      'ఆధార్ లోని పేరు మరియు పుట్టిన తేదీ పాన్ దరఖాస్తుకు సమానంగా ఉండాలి.',
      'ఒకటి కంటే ఎక్కువ పాన్ కార్డులు కలిగి ఉండటం చట్టరీత్యా నేరం.'
    ],
    faqsEN: [
      { q: 'Is physical PAN delivered to home?', a: 'Yes, physical plastic laminated card is dispatched via India Post Speed Post.' }
    ],
    faqsTE: [
      { q: 'భౌతిక కార్డు ఇంటికి డెలివరీ అవుతుందా?', a: 'అవును, స్పీడ్ పోస్ట్ ద్వారా మీ నివాస చిరునామాకు కార్డు పంపబడుతుంది.' }
    ],
    status: 'Active',
    channel: 'UTIITSL/NSDL'
  },

  // =========================================================================
  // CATEGORY B: REVENUE AND CERTIFICATE SERVICES
  // =========================================================================
  {
    id: 'integrated-certificate',
    category: 'RevenueCertificates',
    nameEN: 'Integrated Certificate (Caste, Nativity, DOB)',
    nameTE: 'సమీకృత ధృవీకరణ పత్రం (కుల, నివాస, జనన ధృవీకరణ)',
    departmentEN: 'Revenue Department, Government of Andhra Pradesh',
    departmentTE: 'రెవెన్యూ శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    sloganEN: '3-in-1 consolidated certificate for education admissions and jobs.',
    sloganTE: 'ఉన్నత విద్య మరియు ఉద్యోగ నియామకాల కొరకు 3-ఇన్-1 సమగ్ర పత్రం.',
    descEN: 'Combined certification of Caste, Nativity, and Date of Birth issued with digital signature by the Sub-District Tahsildar.',
    descTE: 'కులం, నివాసం మరియు పుట్టిన తేదీలను ధృవీకరిస్తూ తహసిల్దార్ డిజిటల్ సంతకంతో జారీ చేయబడే సమగ్ర ధృవీకరణ పత్రం.',
    meaningEN: 'An official three-in-one certificate legally certifying a citizen\'s community/caste, nativity, and birth date in Andhra Pradesh.',
    meaningTE: 'పౌరుడి కులం, స్థానిక నివాసం మరియు పుట్టిన తేదీలను ఏకకాలంలో అధికారికంగా ధృవీకరించే 3-ఇన్-1 ప్రభుత్వ పత్రం.',
    eligibilityEN: [
      'Resident citizen of the concerned Grama/Ward Sachivalayam boundary.',
      'Must have lineage or existing community records in state databases.'
    ],
    eligibilityTE: [
      'సంబంధిత గ్రామ/వార్డు సచివాలయ పరిధిలోని స్థానిక పౌరులు.',
      'కుటుంబ పూర్వీకుల కుల మరియు నివాస వివరాలు ఉన్నవారు.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card (Mandatory Identity Proof)', isMandatory: true, description: 'Mandatory applicant Aadhaar' },
      { key: 'ssc_marksheet', name: 'SSC Marks memo / Transfer Certificate (Optional)', isMandatory: false, description: 'School certificate showing DOB and caste' },
      { key: 'ration_card', name: 'Smart Rice Card copy (Optional)', isMandatory: false, description: 'Family ration card' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'ఆధార్ కార్డ్ (తప్పనిసరి గుర్తింపు రుజువు)', isMandatory: true, description: 'తప్పనిసరి దరఖాస్తుదారు ఆధార్ కార్డు' },
      { key: 'ssc_marksheet', name: 'SSC మార్కుల మెమో / టీసీ (ఐచ్ఛికం)', isMandatory: false, description: 'పుట్టిన తేదీ మరియు కులం కలిగిన పాఠశాల పత్రం' },
      { key: 'ration_card', name: 'రైస్ కార్డ్ కాపీ (ఐచ్ఛికం)', isMandatory: false, description: 'కుటుంబ రేషన్ కార్డు' }
    ],
    processEN: [
      'Submit mandatory Aadhaar and optional school or caste records.',
      'Pay standard statutory fee of ₹35.00 via secure treasury channel.',
      'Village Revenue Officer (VRO) conducts automated desk verification.',
      'Tahsildar issues digitally signed e-Certificate with verification QR code.'
    ],
    processTE: [
      'తప్పనిసరి ఆధార్ కార్డు మరియు ఐచ్ఛిక విద్యా పత్రాలను సమర్పించండి.',
      'ఆన్‌లైన్ ద్వారా ₹35.00 ప్రభుత్వ సేవా రుసుమును చెల్లించండి.',
      'గ్రామ రెవెన్యూ అధికారి (VRO) రికార్డులను పరిశీలిస్తారు.',
      'తహసిల్దార్ డిజిటల్ సంతకంతో QR కోడ్ కలిగిన సర్టిఫికెట్ జారీ చేస్తారు.'
    ],
    officialFee: 35,
    statutoryFee: 20,
    serviceCharge: 15,
    isFree: false,
    slaDays: 7,
    slaTextEN: '7 Working Days',
    slaTextTE: '7 పనిదినాలు',
    importantRulesEN: [
      'Permanent validity unless modified by government gazette.',
      'Can be directly downloaded from citizen dashboard anytime with verified digital seal.'
    ],
    importantRulesTE: [
      'ఈ పత్రం శాశ్వతంగా చెల్లుబాటు అవుతుంది.',
      'మీ డ్యాష్‌బోర్డ్ నుండి ఎప్పుడైనా ఉచితంగా డిజిటల్ సర్టిఫికెట్‌ను డౌన్‌లోడ్ చేసుకోవచ్చు.'
    ],
    faqsEN: [
      { q: 'Is a physical visit to Mandal office required?', a: 'No, process is 100% digital with no physical office visits required.' }
    ],
    faqsTE: [
      { q: 'మండల కార్యాలయానికి స్వయంగా వెళ్లాలా?', a: 'అవసరం లేదు, ప్రక్రియ పూర్తిగా డిజిటల్ విధానంలో జరుగుతుంది.' }
    ],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'income-certificate',
    category: 'RevenueCertificates',
    nameEN: 'Integrated Income Certificate',
    nameTE: 'సమీకృత ఆదాయ ధృవీకరణ పత్రం',
    departmentEN: 'Revenue Department, Government of Andhra Pradesh',
    departmentTE: 'రెవెన్యూ శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    sloganEN: 'Mandatory certificate for scholarships, fee reimbursement and welfare benefits.',
    sloganTE: 'స్కాలర్‌షిప్‌లు, ఫీజు రీయింబర్స్‌మెంట్ మరియు ప్రభుత్వ సహాయాల కొరకు అత్యవసర పత్రం.',
    descEN: 'Get an officially certified Income Certificate from the Revenue Department specifying verified household annual income.',
    descTE: 'కుటుంబ వార్షిక ఆదాయాన్ని ధృవీకరిస్తూ రెవెన్యూ శాఖ నుండి అధికారిక డిజిటల్ ఆదాయ ధృవీకరణ పత్రం పొందండి.',
    meaningEN: 'Certifies the legal annual income of the applicant\'s entire family based on land holdings, salary, and tax returns.',
    meaningTE: 'కుటుంబం యొక్క సమగ్ర వార్షిక ఆదాయాన్ని అధికారికంగా నిర్ధారించే రెవెన్యూ ధృవీకరణ పత్రం.',
    eligibilityEN: [
      'Resident citizen of the concerned Grama/Ward boundary.',
      'Income details verified through automated cross-check with tax and civil supplies databases.'
    ],
    eligibilityTE: [
      'సంబంధిత గ్రామ/వార్డు పరిధిలోని స్థానిక పౌరులు.',
      'ఆదాయ వివరాలు ప్రభుత్వ డేటాబేస్ ద్వారా తనిఖీ చేయబడతాయి.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card (Mandatory Identity Proof)', isMandatory: true, description: 'Mandatory Aadhaar of applicant' },
      { key: 'salary_slip', name: 'Salary Slip / Form 16 / Self Declaration (Optional)', isMandatory: false, description: 'Income proof or self-attested declaration' },
      { key: 'ration_card', name: 'Smart Rice Card (Optional)', isMandatory: false, description: 'Household card' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'ఆధార్ కార్డ్ (తప్పనిసరి గుర్తింపు రుజువు)', isMandatory: true, description: 'తప్పనిసరి దరఖాస్తుదారు ఆధార్ కార్డు' },
      { key: 'salary_slip', name: 'జీతం స్లిప్ లేదా స్వీయ-ధృవీకరణ పత్రం (ఐచ్ఛికం)', isMandatory: false, description: 'ఆదాయ రుజువు లేదా డిక్లరేషన్' },
      { key: 'ration_card', name: 'స్మార్ట్ రైస్ కార్డ్ (ఐచ్ఛికం)', isMandatory: false, description: 'కుటుంబ రేషన్ కార్డు' }
    ],
    processEN: [
      'Upload mandatory Aadhaar Card and optional income declaration.',
      'Pay standard government portal fee of ₹35.00 online.',
      'VRO and Revenue Inspector verify income brackets digitally.',
      'Tahsildar approves and signs digitally. Available on dashboard for download.'
    ],
    processTE: [
      'తప్పనిసరి ఆధార్ కార్డును మరియు ఐచ్ఛిక ఆదాయ పత్రాన్ని సమర్పించండి.',
      '₹35.00 ప్రభుత్వ పోర్టల్ ఫీజును ఆన్‌లైన్‌లో చెల్లించండి.',
      'రెవెన్యూ అధికారులు వివరాలను సరిచూస్తారు.',
      'తహసిల్దార్ డిజిటల్ సంతకంతో పత్రం జారీ చేయబడుతుంది.'
    ],
    officialFee: 35,
    statutoryFee: 20,
    serviceCharge: 15,
    isFree: false,
    slaDays: 7,
    slaTextEN: '3 to 7 Working Days',
    slaTextTE: '3 నుండి 7 పనిదినాలు',
    importantRulesEN: [
      'Income Certificate is valid for exactly 1 Year from the date of issue.',
      'Zero extra charges: Do not pay any offline cash to anyone.'
    ],
    importantRulesTE: [
      'ఆదాయ ధృవీకరణ పత్రం జారీ చేసిన తేదీ నుండి 1 సంవత్సరం పాటు చెల్లుబాటు అవుతుంది.',
      'ఎవరికీ భౌతిక నగదు చెల్లించవద్దు.'
    ],
    faqsEN: [
      { q: 'How long is the certificate valid?', a: 'Valid for 1 financial year from issuance date.' }
    ],
    faqsTE: [
      { q: 'ఈ పత్రం ఎంత కాలం చెల్లుతుంది?', a: 'జారీ చేసిన తేదీ నుండి 1 ఆర్థిక సంవత్సరం వరకు చెల్లుబాటు అవుతుంది.' }
    ],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'caste-certificate',
    category: 'RevenueCertificates',
    nameEN: 'Caste / Community Certificate',
    nameTE: 'కుల ధృవీకరణ పత్రం',
    departmentEN: 'Revenue & Backward Classes / Social Welfare Dept',
    departmentTE: 'రెవెన్యూ మరియు సంక్షేమ శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    sloganEN: 'Community recognition for educational reservations and government benefits.',
    sloganTE: 'రిజర్వేషన్లు మరియు ప్రభుత్వ రాయితీల కొరకు అధికారిక కుల ధృవీకరణ.',
    descEN: 'Get certified SC/ST/BC/OBC community certificates issued by the competent revenue authority for educational and employment reservations.',
    descTE: 'ఎస్సీ, ఎస్టీ, బీసీ, ఓబీసీ వర్గాలకు సంబంధించి చట్టబద్ధమైన కుల ధృవీకరణ పత్రాన్ని పొందండి.',
    meaningEN: 'Legally establishes the applicant\'s membership in a scheduled or backward community.',
    meaningTE: 'దరఖాస్తుదారు యొక్క కుల వర్గాన్ని అధికారికంగా నిర్ధారించే ప్రభుత్వ పత్రం.',
    eligibilityEN: [
      'Citizens belonging to recognized communities in Andhra Pradesh state lists.',
      'Family community pedigree verifiable through land records or ancestral certificates.'
    ],
    eligibilityTE: [
      'ఆంధ్రప్రదేశ్ ప్రభుత్వ గుర్తింపు పొందిన కుల వర్గాలకు చెందిన వారు.',
      'కుటుంబ రికార్డుల ఆధారంగా నిర్ధారించదగిన వారు.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card (Mandatory Identity Proof)', isMandatory: true, description: 'Mandatory Aadhaar' },
      { key: 'parent_caste_cert', name: 'Parent or Sibling Caste Certificate (Optional)', isMandatory: false, description: 'Supporting community proof' },
      { key: 'school_tc', name: 'School Transfer Certificate with Caste (Optional)', isMandatory: false, description: 'TC or 10th marks memo' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'ఆధార్ కార్డ్ (తప్పనిసరి గుర్తింపు రుజువు)', isMandatory: true, description: 'తప్పనిసరి ఆధార్ కార్డు' },
      { key: 'parent_caste_cert', name: 'తల్లిదండ్రుల లేదా తోబుట్టువుల కుల ధృవీకరణ పత్రం (ఐచ్ఛికం)', isMandatory: false, description: 'కుటుంబ కుల రికార్డు' },
      { key: 'school_tc', name: 'పాఠశాల టీసీ కాపీ (ఐచ్ఛికం)', isMandatory: false, description: 'కులం పేర్కొన్న పాఠశాల పత్రం' }
    ],
    processEN: [
      'Submit Aadhaar and family caste references.',
      'Pay standard portal fee of ₹35.00.',
      'VRO inspects community genealogy records digitally.',
      'Digitally signed certificate issued by Revenue Mandal Officer.'
    ],
    processTE: [
      'ఆధార్ మరియు కుల వివరాలను సమర్పించండి.',
      '₹35.00 సేవా రుసుము ఆన్‌లైన్‌లో చెల్లించండి.',
      'రెవెన్యూ సిబ్బంది కుల వివరాలను ధృవీకరిస్తారు.',
      'తహసిల్దార్ సంతకంతో పత్రం జారీ చేయబడుతుంది.'
    ],
    officialFee: 35,
    statutoryFee: 20,
    serviceCharge: 15,
    isFree: false,
    slaDays: 7,
    slaTextEN: '7 Working Days',
    slaTextTE: '7 పనిదినాలు',
    importantRulesEN: [
      'Caste Certificate has lifetime validity (except for Non-Creamy Layer annexures which require annual renewal).'
    ],
    importantRulesTE: [
      'కుల ధృవీకరణ పత్రం జీవితకాలం చెల్లుబాటు అవుతుంది (నాన్-క్రీమీలేయర్ మినహా).'
    ],
    faqsEN: [
      { q: 'Is caste certificate valid permanently?', a: 'Yes, community status has permanent validity.' }
    ],
    faqsTE: [
      { q: 'ఈ పత్రం శాశ్వతమైనదా?', a: 'అవును, కుల ధృవీకరణ శాశ్వతంగా చెల్లుతుంది.' }
    ],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'ews-certificate',
    category: 'RevenueCertificates',
    nameEN: 'Economically Weaker Section (EWS) Certificate',
    nameTE: 'ఆర్థికంగా వెనుకబడిన వర్గాల (EWS) సర్టిఫికెట్',
    departmentEN: 'Revenue Department, Government of Andhra Pradesh',
    departmentTE: 'రెవెన్యూ శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    sloganEN: '10% reservation in education and central/state government employment.',
    sloganTE: 'విద్య మరియు ప్రభుత్వ ఉద్యోగాలలో 10% రిజర్వేషన్ ప్రయోజనం.',
    descEN: 'Get certified for Economically Weaker Section (EWS) reservations in higher education admissions (JEE, NEET, AP EAPCET) and civil service recruitment.',
    descTE: 'కేంద్ర, రాష్ట్ర విద్యా సంస్థలు మరియు ఉద్యోగ నియామకాలలో 10% EWS రిజర్వేషన్ పొందడానికి అర్హత పత్రం.',
    meaningEN: 'Certifies that the citizen belongs to an Open/General category family meeting specific annual income and residential asset thresholds.',
    meaningTE: 'జనరల్ కేటగిరీకి చెందిన పేద కుటుంబాలకు 10% రిజర్వేషన్ కల్పించే అధికారిక ఆదాయ మరియు ఆస్తుల ధృవీకరణ పత్రం.',
    eligibilityEN: [
      'Belonging to General Category (not covered under SC, ST, or BC reservations).',
      'Family gross annual income must be below ₹8 Lakhs from all sources.',
      'Must not own agricultural land of 5 acres or above, or residential flat of 1000 sq ft or above.'
    ],
    eligibilityTE: [
      'ఎస్సీ, ఎస్టీ, బీసీ రిజర్వేషన్ల పరిధిలోకి రాని జనరల్ కేటగిరీ పౌరులు.',
      'కుటుంబ వార్షిక ఆదాయం ₹8 లక్షల కన్నా తక్కువ ఉండాలి.',
      '5 ఎకరాలకు మించి వ్యవసాయ భూమి లేదా 1000 చదరపు అడుగులకు మించి నివాస ఫ్లాట్ ఉండకూడదు.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card (Mandatory Identity Proof)', isMandatory: true, description: 'Mandatory Aadhaar of applicant and family' },
      { key: 'income_asset_affidavit', name: 'Income & Asset Self Affidavit (Optional)', isMandatory: false, description: 'Asset ownership self declaration' },
      { key: 'property_tax', name: 'Residential Property Tax or Electricity Bill (Optional)', isMandatory: false, description: 'Proof of dwelling' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'ఆధార్ కార్డ్ (తప్పనిసరి గుర్తింపు రుజువు)', isMandatory: true, description: 'తప్పనిసరి ఆధార్ కార్డు' },
      { key: 'income_asset_affidavit', name: 'ఆదాయం & ఆస్తుల స్వీయ అఫిడవిట్ (ఐచ్ఛికం)', isMandatory: false, description: 'ఆస్తి వివరాల డిక్లరేషన్' },
      { key: 'property_tax', name: 'ఇంటి పన్ను లేదా కరెంట్ బిల్లు కాపీ (ఐచ్ఛికం)', isMandatory: false, description: 'నివాస వివరాల రుజువు' }
    ],
    processEN: [
      'Upload mandatory Aadhaar and optional asset declaration.',
      'Pay standard portal fee of ₹35.00.',
      'Automated check against land and urban property databases.',
      'Tahsildar issues digitally signed EWS Certificate valid across India.'
    ],
    processTE: [
      'తప్పనిసరి ఆధార్ మరియు ఆస్తి వివరాలను నమోదు చేయండి.',
      '₹35.00 ఫీజు ఆన్‌లైన్‌లో చెల్లించండి.',
      'భూమి మరియు ఆస్తి రిజిస్ట్రేషన్ డేటాబేస్ ద్వారా తనిఖీ పూర్తవుతుంది.',
      'తహసిల్దార్ సంతకంతో EWS సర్టిఫికెట్ జారీ చేయబడుతుంది.'
    ],
    officialFee: 35,
    statutoryFee: 20,
    serviceCharge: 15,
    isFree: false,
    slaDays: 7,
    slaTextEN: '7 Working Days',
    slaTextTE: '7 పనిదినాలు',
    importantRulesEN: [
      'Valid for 1 financial year from the date of issue.',
      'Accepted across UPSC, SSC, NEET, JEE, and State PSC examinations.'
    ],
    importantRulesTE: [
      'జారీ చేసిన తేదీ నుండి 1 ఆర్థిక సంవత్సరం వరకు చెల్లుబాటు అవుతుంది.',
      'కేంద్ర మరియు రాష్ట్ర స్థాయి అన్ని ప్రవేశ పరీక్షలు, ఉద్యోగాలకు చెల్లుతుంది.'
    ],
    faqsEN: [
      { q: 'Who can apply for EWS?', a: 'Citizens not covered under SC/ST/BC categories with family income under ₹8 Lakhs.' }
    ],
    faqsTE: [
      { q: 'EWS కోసం ఎవరు దరఖాస్తు చేసుకోవచ్చు?', a: 'ఎస్సీ, ఎస్టీ, బీసీ పరిధిలో లేని, ₹8 లక్షల లోపు ఆదాయం ఉన్న వారు.' }
    ],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'residence-certificate',
    category: 'RevenueCertificates',
    nameEN: 'Residence / Domicile Certificate',
    nameTE: 'నివాస ధృవీకరణ పత్రం',
    departmentEN: 'Revenue Department, Government of Andhra Pradesh',
    departmentTE: 'రెవెన్యూ శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    sloganEN: 'Proof of residence for passport, education and legal requirements.',
    sloganTE: 'పాస్‌పోర్ట్, విద్య మరియు చట్టపరమైన అవసరాల కొరకు నివాస రుజువు.',
    descEN: 'Official proof of continuous residence in a specific Grama or Ward area issued by local revenue authorities.',
    descTE: 'స్థానిక గ్రామ లేదా వార్డు పరిధిలో నివసిస్తున్నట్లు తహసిల్దార్ వారిచే జారీ చేయబడే నివాస ధృవీకరణ పత్రం.',
    meaningEN: 'Certifies that a citizen resides at a specified address within Andhra Pradesh.',
    meaningTE: 'ఒక పౌరుడు నిర్దిష్ట చిరునామాలో స్థానికంగా నివసిస్తున్నట్లు నిర్ధారించే పత్రం.',
    eligibilityEN: [
      'Resident of the specific Ward/Grama boundary in Andhra Pradesh.'
    ],
    eligibilityTE: [
      'ఆంధ్రప్రదేశ్‌లోని సంబంధిత వార్డు లేదా గ్రామంలో నివసిస్తున్న పౌరులు.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card (Mandatory Identity Proof)', isMandatory: true, description: 'Mandatory Aadhaar with address' },
      { key: 'electricity_bill', name: 'Electricity Bill / Water Bill (Optional)', isMandatory: false, description: 'Address verification proof' },
      { key: 'voter_id', name: 'Voter ID Card (Optional)', isMandatory: false, description: 'Electoral photo identity' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'ఆధార్ కార్డ్ (తప్పనిసరి గుర్తింపు రుజువు)', isMandatory: true, description: 'చిరునామా కలిగిన తప్పనిసరి ఆధార్ కార్డు' },
      { key: 'electricity_bill', name: 'కరెంట్ బిల్లు లేదా వాటర్ బిల్లు (ఐచ్ఛికం)', isMandatory: false, description: 'నివాస రుజువు పత్రం' },
      { key: 'voter_id', name: 'ఓటర్ గుర్తింపు కార్డు (ఐచ్ఛికం)', isMandatory: false, description: 'ఓటరు గుర్తింపు పత్రం' }
    ],
    processEN: [
      'Submit mandatory Aadhaar and residential proof.',
      'Pay standard portal fee of ₹35.00.',
      'Ward Sachivalayam staff verify residential address digitally.',
      'Digitally signed certificate dispatched to dashboard.'
    ],
    processTE: [
      'ఆధార్ మరియు నివాస వివరాలు సమర్పించండి.',
      '₹35.00 సేవా రుసుము ఆన్‌లైన్‌లో చెల్లించండి.',
      'సచివాలయ సిబ్బంది నివాసాన్ని పరిశీలిస్తారు.',
      'డిజిటల్ పత్రం జారీ చేయబడుతుంది.'
    ],
    officialFee: 35,
    statutoryFee: 20,
    serviceCharge: 15,
    isFree: false,
    slaDays: 5,
    slaTextEN: '5 Working Days',
    slaTextTE: '5 పనిదినాలు',
    importantRulesEN: ['Valid for 1 year from the date of issuance.'],
    importantRulesTE: ['జారీ చేసిన తేదీ నుండి 1 సంవత్సరం వరకు చెల్లుతుంది.'],
    faqsEN: [{ q: 'Is this required for passport?', a: 'Yes, accepted by Regional Passport Office as valid residence proof.' }],
    faqsTE: [{ q: 'పాస్‌పోర్ట్‌కు ఇది సరిపోతుందా?', a: 'అవును, పాస్‌పోర్ట్ కార్యాలయం దీనిని అంగీకరిస్తుంది.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'family-member-certificate',
    category: 'RevenueCertificates',
    nameEN: 'Family Member Certificate (Legal Heir/Succession)',
    nameTE: 'కుటుంబ సభ్యుల ధృవీకరణ పత్రం (ఫ్యామిలీ మెంబర్ సర్టిఫికెట్)',
    departmentEN: 'Revenue Department, Government of Andhra Pradesh',
    departmentTE: 'రెవెన్యూ శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    sloganEN: 'Essential for settlement of bank accounts, pensions, and property transfer.',
    sloganTE: 'బ్యాంకు ఖాతాలు, పింఛను మరియు ఆస్తి బదిలీ పరిష్కారాల కొరకు అత్యవసరం.',
    descEN: 'Get certified proof of legal surviving family members following the demise of a family member, enabling smooth settlement of benefits and property.',
    descTE: 'కుటుంబ యజమాని మరణించినప్పుడు చట్టబద్ధమైన కుటుంబ సభ్యులను ధృవీకరిస్తూ తహసిల్దార్ ఇచ్చే అధికారిక పత్రం.',
    meaningEN: 'Certifies all surviving immediate family members of a deceased person for administrative settlements.',
    meaningTE: 'మరణించిన వ్యక్తికి సంబంధించిన చట్టబద్ధ కుటుంబ సభ్యుల వివరాలను ధృవీకరించే రెవెన్యూ పత్రం.',
    eligibilityEN: [
      'Surviving family members of deceased resident.',
      'Demise registered with valid Death Certificate.'
    ],
    eligibilityTE: [
      'మరణించిన వ్యక్తి యొక్క చట్టబద్ధ కుటుంబ సభ్యులు.',
      'మరణ ధృవీకరణ పత్రం కలిగి ఉండాలి.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of Applicant (Mandatory)', isMandatory: true, description: 'Mandatory Aadhaar of applying heir' },
      { key: 'death_certificate', name: 'Death Certificate of Deceased (Mandatory)', isMandatory: true, description: 'Official death certificate' },
      { key: 'family_ration_card', name: 'Ration Card showing all member names (Optional)', isMandatory: false, description: 'Household linkage proof' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'దరఖాస్తుదారు ఆధార్ కార్డ్ (తప్పనిసరి)', isMandatory: true, description: 'తప్పనిసరి దరఖాస్తుదారు ఆధార్ కార్డు' },
      { key: 'death_certificate', name: 'మరణ ధృవీకరణ పత్రం (తప్పనిసరి)', isMandatory: true, description: 'అధికారిక మరణ పత్రం' },
      { key: 'family_ration_card', name: 'కుటుంబ సభ్యుల పేర్లు ఉన్న రేషన్ కార్డ్ (ఐచ్ఛికం)', isMandatory: false, description: 'కుటుంబ అనుసంధాన పత్రం' }
    ],
    processEN: [
      'Submit applicant Aadhaar and Death Certificate.',
      'Pay standard portal fee of ₹35.00.',
      'Revenue field enquiry conducted to prevent succession disputes.',
      'Digitally signed certificate issued.'
    ],
    processTE: [
      'ఆధార్ మరియు మరణ ధృవీకరణ పత్రాన్ని సమర్పించండి.',
      '₹35.00 ఫీజు ఆన్‌లైన్‌లో చెల్లించండి.',
      'రెవెన్యూ అధికారులు కుటుంబ విచారణ చేపడతారు.',
      'డిజిటల్ పత్రం జారీ చేయబడుతుంది.'
    ],
    officialFee: 35,
    statutoryFee: 20,
    serviceCharge: 15,
    isFree: false,
    slaDays: 7,
    slaTextEN: '7 Working Days',
    slaTextTE: '7 పనిదినాలు',
    importantRulesEN: ['All living heirs must be declared. Concealing heirs is a punishable offense.'],
    importantRulesTE: ['అర్హులైన సభ్యులందరినీ పేర్కొనాలి. వివరాలు దాచడం చట్టరీత్యా నేరం.'],
    faqsEN: [{ q: 'Can this be used for property transfer?', a: 'Yes, accepted by registration departments and banks.' }],
    faqsTE: [{ q: 'దీనిని ఆస్తి బదిలీకి వాడవచ్చా?', a: 'అవును, బ్యాంకులు మరియు రిజిస్ట్రేషన్ శాఖ అంగీకరిస్తాయి.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'agriculture-income-cert',
    category: 'RevenueCertificates',
    nameEN: 'Agriculture Income Certificate',
    nameTE: 'వ్యవసాయ ఆదాయ ధృవీకరణ పత్రం',
    departmentEN: 'Revenue & Agriculture Department, Government of Andhra Pradesh',
    departmentTE: 'రెవెన్యూ మరియు వ్యవసాయ శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    sloganEN: 'Income proof derived from agricultural land for income tax and subsidies.',
    sloganTE: 'ఆదాయపు పన్ను మినహాయింపు మరియు రాయితీల కొరకు వ్యవసాయ ఆదాయ పత్రం.',
    descEN: 'Official estimation of net annual earnings generated from agricultural land holdings, certified based on 1B and e-Crop records.',
    descTE: 'రైతు సాగు చేస్తున్న వ్యవసాయ భూమి నుండి వచ్చే నికర వార్షిక ఆదాయాన్ని ధృవీకరించే అధికారిక పత్రం.',
    meaningEN: 'Calculates certified crop and agricultural revenue for farmers seeking bank loans and tax deductions.',
    meaningTE: 'రైతులకు బ్యాంకు రుణాలు మరియు పన్ను మినహాయింపుల కొరకు వ్యవసాయ రాబడిని నిర్ధారించే పత్రం.',
    eligibilityEN: [
      'Pattadar passbook holders or recorded cultivators with active agricultural land in AP.'
    ],
    eligibilityTE: [
      'ఆంధ్రప్రదేశ్‌లో వ్యవసాయ భూమి పట్టాదార్ పాస్‌బుక్ కలిగిన రైతులు.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card (Mandatory Identity Proof)', isMandatory: true, description: 'Mandatory cultivator Aadhaar' },
      { key: 'pattadar_passbook', name: 'Pattadar Passbook / 1B Record (Optional)', isMandatory: false, description: 'Land ownership record' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'ఆధార్ కార్డ్ (తప్పనిసరి గుర్తింపు రుజువు)', isMandatory: true, description: 'తప్పనిసరి రైతు ఆధార్ కార్డు' },
      { key: 'pattadar_passbook', name: 'పట్టాదార్ పాస్‌బుక్ లేదా 1బి కాపీ (ఐచ్ఛికం)', isMandatory: false, description: 'భూమి హక్కు పత్రం' }
    ],
    processEN: [
      'Submit Aadhaar and survey/khata number.',
      'Pay standard portal fee of ₹35.00.',
      'Tahsildar and Agriculture Officer assess crop yield data.',
      'Digitally signed certificate issued.'
    ],
    processTE: [
      'ఆధార్ మరియు సర్వే వివరాలు సమర్పించండి.',
      '₹35.00 ఫీజు ఆన్‌లైన్‌లో చెల్లించండి.',
      'పంట దిగుబడి ఆధారంగా అధికారులు ఆదాయాన్ని లెక్కిస్తారు.',
      'డిజిటల్ పత్రం జారీ చేయబడుతుంది.'
    ],
    officialFee: 35,
    statutoryFee: 20,
    serviceCharge: 15,
    isFree: false,
    slaDays: 7,
    slaTextEN: '7 Working Days',
    slaTextTE: '7 పనిదినాలు',
    importantRulesEN: ['Valid for 1 financial year.'],
    importantRulesTE: ['1 ఆర్థిక సంవత్సరానికి చెల్లుబాటు అవుతుంది.'],
    faqsEN: [{ q: 'Is it required for agricultural loan subsidies?', a: 'Yes, banks request this for interest subvention.' }],
    faqsTE: [{ q: 'రైతు రుణ రాయితీకి ఇది అవసరమా?', a: 'అవును, వడ్డీ రాయితీ కొరకు బ్యాంకులు అడుగుతాయి.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'computerized-adangal',
    category: 'RevenueCertificates',
    nameEN: 'Computerized Adangal (Pahani / ROR 1B) Record',
    nameTE: 'కంప్యూటరీకరించిన అడంగల్ (పహణీ / ఆర్.ఓ.ఆర్ 1B) రికార్డు',
    departmentEN: 'Revenue & Land Administration (MeeBhoomi), AP',
    departmentTE: 'రెవెన్యూ మరియు భూ పరిపాలన శాఖ (మీభూమి), ఆంధ్రప్రదేశ్',
    sloganEN: 'Instant authenticated land record with survey number and crop details.',
    sloganTE: 'సర్వే నెంబర్ మరియు సాగు వివరాలతో కూడిన తక్షణ భూ రికార్డు కాపీ.',
    descEN: 'Obtain an authentic digital copy of Computerized Adangal (Pahani) showing land classification, soil type, water source, and current cultivator name.',
    descTE: 'భూమి విస్తీర్ణం, సర్వే నెంబర్, పట్టాదారు పేరు మరియు సాగు వివరాలతో కూడిన అధికారిక అడంగల్ డిజిటల్ కాపీని పొందండి.',
    meaningEN: 'Extract from village land records demonstrating land extent, tenancy, crop patterns, and government liabilities.',
    meaningTE: 'భూమి స్వభావం, సర్వే విస్తీర్ణం మరియు హక్కుదారుల వివరాలను తెలిపే గ్రామ రెవెన్యూ రికార్డు సారాంశం.',
    eligibilityEN: [
      'Any citizen or landowner requiring authenticated land parcel information.'
    ],
    eligibilityTE: [
      'భూమి వివరాలు అవసరమైన ఏ పౌరుడైనా లేదా రైతు అయినా.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card (Mandatory Identity Proof)', isMandatory: true, description: 'Mandatory searcher identity' },
      { key: 'khata_number', name: 'Khata Number / Survey Number (Optional)', isMandatory: false, description: 'Land parcel locator' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'ఆధార్ కార్డ్ (తప్పనిసరి గుర్తింపు రుజువు)', isMandatory: true, description: 'తప్పనిసరి గుర్తింపు కార్డు' },
      { key: 'khata_number', name: 'ఖాతా లేదా సర్వే నెంబర్ (ఐచ్ఛికం)', isMandatory: false, description: 'భూమి సర్వే గుర్తింపు' }
    ],
    processEN: [
      'Enter District, Mandal, Village, and Survey or Khata Number.',
      'Pay portal statutory fee of ₹25.00 online.',
      'System fetches digitally signed Adangal from MeeBhoomi central repository instantly.'
    ],
    processTE: [
      'జిల్లా, మండలం, గ్రామం మరియు సర్వే నెంబర్ ఎంచుకోండి.',
      'కేవలం ₹25.00 అధికారిక రుసుము చెల్లించండి.',
      'మీభూమి సర్వర్ నుండి తక్షణమే ధృవీకరించిన అడంగల్ పత్రాన్ని డౌన్‌లోడ్ చేసుకోండి.'
    ],
    officialFee: 25,
    statutoryFee: 15,
    serviceCharge: 10,
    isFree: false,
    slaDays: 1,
    slaTextEN: 'Instant / Same Day',
    slaTextTE: 'తక్షణమే / అదే రోజు',
    importantRulesEN: ['Adangal carries digital QR verification code. Directly accepted by banks for crop loans.'],
    importantRulesTE: ['క్యూఆర్ కోడ్‌తో కూడిన ఈ కాపీని బ్యాంకులు పంట రుణాలకు అంగీకరిస్తాయి.'],
    faqsEN: [{ q: 'Can I download it instantly?', a: 'Yes, generated within seconds upon digital payment.' }],
    faqsTE: [{ q: 'తక్షణమే డౌన్‌లోడ్ అవుతుందా?', a: 'అవును, రుసుము చెల్లించిన వెంటనే పిడిఎఫ్ లభిస్తుంది.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },

  // =========================================================================
  // CATEGORY C: CIVIL SUPPLIES SERVICES
  // =========================================================================
  {
    id: 'new-rice-card',
    category: 'CivilSupplies',
    nameEN: 'New Smart Rice Card Enrollment',
    nameTE: 'కొత్త స్మార్ట్ రైస్ కార్డ్ నమోదు',
    departmentEN: 'Consumer Affairs, Food & Civil Supplies Dept, AP',
    departmentTE: 'పౌర సరఫరాల మరియు వినియోగదారుల వ్యవహారాల శాఖ, ఆంధ్రప్రదేశ్',
    sloganEN: 'Food grain security and welfare eligibility card for BPL families.',
    sloganTE: 'పేద కుటుంబాలకు ఉచిత ఆహార ధాన్యాల భద్రత మరియు సంక్షేమ కార్డు.',
    descEN: 'Apply for a new household Smart Rice Card providing subsidized food grains (Rice, Dal, Sugar) and serving as primary poverty eligibility proof.',
    descTE: 'ప్రభుత్వ సబ్సిడీ సరుకులు మరియు సంక్షేమ పథకాల అర్హత కోసం కొత్త స్మార్ట్ రైస్ కార్డు కొరకు దరఖాస్తు చేసుకోండి.',
    meaningEN: 'Enrolls an eligible Below Poverty Line (BPL) family into the National Food Security Act (NFSA) public distribution network.',
    meaningTE: 'ఆహార భద్రతా చట్టం కింద నిరుపేద కుటుంబాలను ప్రజా పంపిణీ వ్యవస్థలో నమోదు చేసే సేవ.',
    eligibilityEN: [
      'Family monthly income must be under ₹10,000 (rural) or ₹12,000 (urban).',
      'Must not own four-wheeler (except commercial taxi), or more than 3 acres wet land / 10 acres dry land.',
      'Monthly electricity consumption must be below 300 units.'
    ],
    eligibilityTE: [
      'కుటుంబ నెలవారీ ఆదాయం గ్రామీణ ప్రాంతాల్లో ₹10,000, పట్టణాల్లో ₹12,000 లోపు ఉండాలి.',
      'నాలుగు చక్రాల వాహనం (టాక్సీ మినహా) లేదా 3 ఎకరాల తరి / 10 ఎకరాల ఖుష్కి భూమికి మించి ఉండకూడదు.',
      'నెలవారీ విద్యుత్ వినియోగం 300 యూనిట్లలోపు ఉండాలి.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of All Family Members (Mandatory)', isMandatory: true, description: 'Mandatory Aadhaar of head and family members' },
      { key: 'income_cert', name: 'Integrated Income Certificate (Optional)', isMandatory: false, description: 'Income verification' },
      { key: 'eb_bill', name: 'Electricity Bill copy (Optional)', isMandatory: false, description: 'Residential electricity meter' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'కుటుంబ సభ్యులందరి ఆధార్ కార్డులు (తప్పనిసరి)', isMandatory: true, description: 'తప్పనిసరి ఆధార్ కార్డులు' },
      { key: 'income_cert', name: 'ఆదాయ ధృవీకరణ పత్రం (ఐచ్ఛికం)', isMandatory: false, description: 'ఆదాయ రుజువు' },
      { key: 'eb_bill', name: 'కరెంట్ బిల్లు కాపీ (ఐచ్ఛికం)', isMandatory: false, description: 'విద్యుత్ మీటర్ బిల్లు' }
    ],
    processEN: [
      'Upload mandatory Aadhaar of all family members.',
      'Pay standard card processing fee of ₹40.00 online.',
      'System conducts automated six-step criteria checks (Land, Income, Electricity, Tax).',
      'Civil Supplies Officer (ASO) approves. Card dispatched to local Sachivalayam in 15 days.'
    ],
    processTE: [
      'కుటుంబ సభ్యులందరి తప్పనిసరి ఆధార్ కార్డులను నమోదు చేయండి.',
      '₹40.00 సేవా రుసుము ఆన్‌లైన్‌లో చెల్లించండి.',
      'ఆరు దశల ప్రభుత్వ నిబంధనల ప్రకారం ఆటోమేటిక్ తనిఖీ పూర్తవుతుంది.',
      'పౌర సరఫరాల అధికారి ఆమోదం తర్వాత 15 రోజుల్లో కొత్త స్మార్ట్ కార్డు జారీ చేయబడుతుంది.'
    ],
    officialFee: 40,
    statutoryFee: 25,
    serviceCharge: 15,
    isFree: false,
    slaDays: 15,
    slaTextEN: '15 Working Days',
    slaTextTE: '15 పనిదినాలు',
    importantRulesEN: [
      'All members must have biometric authentication completed upon delivery.',
      'Existing card holders must apply for card split or addition, not new enrollment.'
    ],
    importantRulesTE: [
      'కార్డు తీసుకునే సమయంలో కుటుంబ సభ్యుల బయోమెట్రిక్ తప్పనిసరి.',
      'ఇప్పటికే కార్డు ఉన్నవారు విభజన లేదా సభ్యుల చేరికకు దరఖాస్తు చేసుకోవాలి.'
    ],
    faqsEN: [{ q: 'Can I add members later?', a: 'Yes, through the Rice Card Member Addition service.' }],
    faqsTE: [{ q: 'తర్వాత సభ్యులను చేర్చవచ్చా?', a: 'అవును, సభ్యుల చేరిక సేవ ద్వారా సులభంగా జోడించవచ్చు.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'rice-card-member-add',
    category: 'CivilSupplies',
    nameEN: 'Rice Card Member Addition (Newborn / Marriage)',
    nameTE: 'రైస్ కార్డులో కొత్త సభ్యుల చేరిక (నవజాత శిశువు / వివాహం)',
    departmentEN: 'Consumer Affairs, Food & Civil Supplies Dept, AP',
    departmentTE: 'పౌర సరఫరాల శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    sloganEN: 'Add newly wedded spouse or newborn child to family ration quota.',
    sloganTE: 'కొత్తగా వివాహమైన కోడలు లేదా పుట్టిన బిడ్డను రేషన్ కార్డులో చేర్చండి.',
    descEN: 'Include new family members (newborn child with birth certificate or spouse after marriage) into your existing active Rice Card.',
    descTE: 'ఇప్పటికే ఉన్న రైస్ కార్డులో వివాహమైన భార్యను లేదా కొత్తగా జన్మించిన శిశువును రేషన్ కోటా కొరకు చేర్చుకోండి.',
    meaningEN: 'Updates the registered household composition in the Civil Supplies public distribution database.',
    meaningTE: 'ప్రజా పంపిణీ వ్యవస్థలో కుటుంబ సభ్యుల సంఖ్యను పెంచే అధికారిక సేవ.',
    eligibilityEN: [
      'Active Smart Rice Card holder.',
      'Member to be added must not be active on any other ration card.'
    ],
    eligibilityTE: [
      'యాక్టివ్‌గా ఉన్న స్మార్ట్ రైస్ కార్డు కలిగి ఉండాలి.',
      'చేర్చబోయే వ్యక్తి ఇతర ఏ రేషన్ కార్డులోనూ ఉండకూడదు.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of New Member (Mandatory)', isMandatory: true, description: 'Mandatory Aadhaar of member being added' },
      { key: 'birth_cert', name: 'Birth Certificate (for child) / Marriage Certificate (for spouse) (Optional)', isMandatory: false, description: 'Relationship proof' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'కొత్త సభ్యుడి ఆధార్ కార్డ్ (తప్పనిసరి)', isMandatory: true, description: 'తప్పనిసరి ఆధార్ కార్డు' },
      { key: 'birth_cert', name: 'జనన ధృవీకరణ పత్రం లేదా వివాహ పత్రం (ఐచ్ఛికం)', isMandatory: false, description: 'సంబంధ ధృవీకరణ పత్రం' }
    ],
    processEN: [
      'Enter existing Rice Card number and new member Aadhaar.',
      'Pay standard portal fee of ₹40.00.',
      'Civil Supplies database verifies non-duplication across state.',
      'Member added within 10 business days.'
    ],
    processTE: [
      'రైస్ కార్డు నంబర్ మరియు కొత్త సభ్యుడి ఆధార్ నమోదు చేయండి.',
      '₹40.00 రుసుము ఆన్‌లైన్‌లో చెల్లించండి.',
      'రాష్ట్రవ్యాప్త రేషన్ డేటాలో డూప్లికేషన్ లేదని నిర్ధారించుకుంటారు.',
      '10 పనిదినాలలో సభ్యుడు కార్డులో చేరుస్తారు.'
    ],
    officialFee: 40,
    statutoryFee: 25,
    serviceCharge: 15,
    isFree: false,
    slaDays: 10,
    slaTextEN: '10 Working Days',
    slaTextTE: '10 పనిదినాలు',
    importantRulesEN: ['For a married woman, deletion certificate from parent\'s card is automatically validated digitally.'],
    importantRulesTE: ['వివాహిత మహిళ అయితే తల్లిదండ్రుల కార్డు నుండి తొలగింపు డిజిటల్‌గా ఆటోమేటిక్‌గా సరిపోల్చబడుతుంది.'],
    faqsEN: [{ q: 'Is physical submission needed?', a: 'No, fully digital online verification.' }],
    faqsTE: [{ q: 'ఆఫీసుకు వెళ్లాలా?', a: 'అవసరం లేదు, పూర్తిగా ఆన్‌లైన్ ద్వారానే జరుగుతుంది.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'rice-card-member-del',
    category: 'CivilSupplies',
    nameEN: 'Rice Card Member Deletion (Demise / Migration)',
    nameTE: 'రైస్ కార్డు నుండి సభ్యుల తొలగింపు (మరణం / వలస)',
    departmentEN: 'Consumer Affairs, Food & Civil Supplies Dept, AP',
    departmentTE: 'పౌర సరఫరాల శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    sloganEN: 'Remove deceased or permanently migrated member names.',
    sloganTE: 'మరణించిన లేదా ఇతర ప్రాంతాలకు శాశ్వతంగా మారిన సభ్యులను తొలగించండి.',
    descEN: 'Delete member entries from active Rice Card due to death, marriage relocation, or independent residence setup.',
    descTE: 'వివాహం, మరణం లేదా స్వతంత్ర నివాసం కారణంగా రైస్ కార్డు నుండి సభ్యుల పేర్లను అధికారికంగా తొలగించుకోండి.',
    meaningEN: 'Enables clean ration record management and issues deletion certificates for re-enrollment elsewhere.',
    meaningTE: 'రేషన్ రికార్డులను సక్రమంగా ఉంచుతూ, ఇతర చోట్ల చేరడానికి తొలగింపు పత్రం జారీ చేసే సేవ.',
    eligibilityEN: [
      'Head of family or registered member on the active Rice Card.'
    ],
    eligibilityTE: [
      'రైస్ కార్డులోని కుటుంబ పెద్ద లేదా నమోదిత సభ్యులు.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of Applicant (Mandatory)', isMandatory: true, description: 'Mandatory Aadhaar' },
      { key: 'death_certificate', name: 'Death Certificate (Mandatory in case of Demise)', isMandatory: false, description: 'Proof in case of death' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'దరఖాస్తుదారు ఆధార్ కార్డ్ (తప్పనిసరి)', isMandatory: true, description: 'తప్పనిసరి ఆధార్ కార్డు' },
      { key: 'death_certificate', name: 'మరణ ధృవీకరణ పత్రం (మరణించిన సందర్భంలో)', isMandatory: false, description: 'మరణ రుజువు పత్రం' }
    ],
    processEN: [
      'Select member to delete and state reason.',
      'Pay standard fee of ₹40.00.',
      'Digital deletion certificate issued within 7 days.'
    ],
    processTE: [
      'తొలగించాల్సిన సభ్యుడిని ఎంచుకోండి.',
      '₹40.00 ఫీజు ఆన్‌లైన్‌లో చెల్లించండి.',
      '7 రోజుల్లో అధికారిక తొలగింపు పత్రం అందుతుంది.'
    ],
    officialFee: 40,
    statutoryFee: 25,
    serviceCharge: 15,
    isFree: false,
    slaDays: 7,
    slaTextEN: '7 Working Days',
    slaTextTE: '7 పనిదినాలు',
    importantRulesEN: ['Issuing member deletion certificate is immediate once verified.'],
    importantRulesTE: ['ధృవీకరణ పూర్తయిన వెంటనే తొలగింపు సర్టిఫికెట్ లభిస్తుంది.'],
    faqsEN: [{ q: 'Can a daughter transfer after marriage?', a: 'Yes, this deletion certificate allows her to join her husband\'s card.' }],
    faqsTE: [{ q: 'పెళ్లి తర్వాత అత్తగారి కార్డులో చేరవచ్చా?', a: 'అవును, ఈ తొలగింపు పత్రంతో అత్తగారి కార్డులో చేరవచ్చు.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'rice-card-split',
    category: 'CivilSupplies',
    nameEN: 'Rice Card Splitting (Post-Marriage / Independent)',
    nameTE: 'రైస్ కార్డు విభజన (వివాహానంతరం / స్వతంత్ర కుటుంబం)',
    departmentEN: 'Consumer Affairs, Food & Civil Supplies Dept, AP',
    departmentTE: 'పౌర సరఫరాల శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    sloganEN: 'Separate combined card into independent household smart rice cards.',
    sloganTE: 'ఉమ్మడి కార్డు నుండి వేరుపడి ప్రత్యేక స్మార్ట్ రైస్ కార్డు పొందండి.',
    descEN: 'Split a large joint family Rice Card into independent household cards upon marriage or establishment of a separate residential kitchen.',
    descTE: 'పెళ్లి తర్వాత లేదా వేరుగా నివాసం ఉంటున్న కుటుంబాలు ఉమ్మడి కార్డును విభజించి ప్రత్యేక కార్డు పొందవచ్చు.',
    meaningEN: 'Bifurcates an existing single family rice card into two distinct cards with separate quotas.',
    meaningTE: 'ఒకే కార్డును విభజించి వేర్వేరు కోటాలతో రెండు స్వతంత్ర రైస్ కార్డులను జారీ చేసే సేవ.',
    eligibilityEN: [
      'Married member or adult maintaining a separate household with separate electricity meter.'
    ],
    eligibilityTE: [
      'ప్రత్యేకంగా నివసిస్తున్న వివాహితులు లేదా స్వతంత్ర మీటర్ ఉన్న కుటుంబాలు.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of Splitting Member (Mandatory)', isMandatory: true, description: 'Mandatory Aadhaar' },
      { key: 'marriage_cert', name: 'Marriage Certificate / Separate Kitchen Proof (Optional)', isMandatory: false, description: 'Proof of split' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'విభజన కోరే సభ్యుడి ఆధార్ కార్డ్ (తప్పనిసరి)', isMandatory: true, description: 'తప్పనిసరి ఆధార్ కార్డు' },
      { key: 'marriage_cert', name: 'వివాహ ధృవీకరణ పత్రం లేదా ప్రత్యేక నివాస రుజువు (ఐచ్ఛికం)', isMandatory: false, description: 'విభజన రుజువు' }
    ],
    processEN: [
      'Select members to be transferred to new independent card.',
      'Pay standard processing fee of ₹40.00.',
      'Field verification by Sachivalayam Welfare Assistant.',
      'New independent Rice Card generated in 15 days.'
    ],
    processTE: [
      'కొత్త కార్డులోకి మారాల్సిన సభ్యులను ఎంచుకోండి.',
      '₹40.00 ఫీజు ఆన్‌లైన్‌లో చెల్లించండి.',
      'సచివాలయ సంక్షేమ సహాయకుడు నివాసాన్ని పరిశీలిస్తారు.',
      '15 రోజుల్లో కొత్త స్వతంత్ర కార్డు జారీ అవుతుంది.'
    ],
    officialFee: 40,
    statutoryFee: 25,
    serviceCharge: 15,
    isFree: false,
    slaDays: 15,
    slaTextEN: '15 Working Days',
    slaTextTE: '15 పనిదినాలు',
    importantRulesEN: ['Both households must satisfy the BPL eligibility conditions.'],
    importantRulesTE: ['రెండు కుటుంబాలు కూడా పేదరిక నిబంధనలకు లోబడి ఉండాలి.'],
    faqsEN: [{ q: 'Does parent card remain valid?', a: 'Yes, parent card continues with remaining members.' }],
    faqsTE: [{ q: 'పాత కార్డు చెల్లుతుందా?', a: 'అవును, మిగిలిన సభ్యులతో పాత కార్డు కొనసాగుతుంది.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'rice-card-surrender',
    category: 'CivilSupplies',
    nameEN: 'Rice Card Voluntary Surrender',
    nameTE: 'రైస్ కార్డు స్వచ్ఛంద సమర్పణ (సరెండర్)',
    departmentEN: 'Consumer Affairs, Food & Civil Supplies Dept, AP',
    departmentTE: 'పౌర సరఫరాల శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    sloganEN: 'Voluntary surrender for citizens who exceeded BPL income limits.',
    sloganTE: 'ఆదాయ పరిమితి దాటిన పౌరులు స్వచ్ఛందంగా కార్డును వదులుకోండి.',
    descEN: 'Voluntarily surrender food security cards upon government employment, increased income, or acquiring four-wheeler/real estate. 100% Free Service.',
    descTE: 'ప్రభుత్వ ఉద్యోగం లేదా ఆదాయం పెరిగిన వారు స్వచ్ఛందంగా రైస్ కార్డును సమర్పించే ఉచిత పౌర సేవ.',
    meaningEN: 'Allows citizens to honorably surrender subsidy cards, freeing up resources for poorer families.',
    meaningTE: 'అర్హత లేని స్థితికి చేరినప్పుడు కార్డును రద్దు చేసుకునే పారదర్శక ఉచిత విధానం.',
    eligibilityEN: [
      'Any registered Rice Card holder opting for voluntary surrender.'
    ],
    eligibilityTE: [
      'స్వచ్ఛందంగా కార్డు రద్దు కోరుకునే ఏ పౌరుడైనా.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of Head of Family (Mandatory)', isMandatory: true, description: 'Mandatory Aadhaar' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'కుటుంబ పెద్ద ఆధార్ కార్డ్ (తప్పనిసరి)', isMandatory: true, description: 'తప్పనిసరి ఆధార్ కార్డు' }
    ],
    processEN: [
      'Enter Rice Card number and submit declaration.',
      'Zero application charges (FREE – ₹0).',
      'System cancels quota immediately and issues Surrender Certificate.'
    ],
    processTE: [
      'రైస్ కార్డు నంబర్ నమోదు చేసి డిక్లరేషన్ సమర్పించండి.',
      'పూర్తిగా ఉచిత సేవ (FREE – ₹0).',
      'తక్షణమే సరెండర్ సర్టిఫికెట్ జారీ చేయబడుతుంది.'
    ],
    officialFee: 0,
    statutoryFee: 0,
    serviceCharge: 0,
    isFree: true,
    slaDays: 3,
    slaTextEN: '3 Working Days',
    slaTextTE: '3 పనిదినాలు',
    importantRulesEN: ['No penalty or prosecution for voluntary surrender.'],
    importantRulesTE: ['స్వచ్ఛంద సమర్పణకు ఎటువంటి జరిమానా ఉండదు.'],
    faqsEN: [{ q: 'Is there any fee?', a: 'No, this is completely FREE – ₹0.' }],
    faqsTE: [{ q: 'రుసుము ఏమైనా ఉందా?', a: 'లేదు, ఇది 100% ఉచిత సేవ.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },

  // =========================================================================
  // CATEGORY D: BIRTH AND DEATH SERVICES
  // =========================================================================
  {
    id: 'birth-certificate',
    category: 'BirthDeath',
    nameEN: 'Birth Certificate Issuance',
    nameTE: 'జనన ధృవీకరణ పత్రం జారీ',
    departmentEN: 'Health, Medical & Municipal Administration Dept, AP',
    departmentTE: 'వైద్య ఆరోగ్య మరియు మునిసిపల్ పరిపాలన శాఖ, ఆంధ్రప్రదేశ్',
    sloganEN: 'Official legal birth record with registration number and digital seal.',
    sloganTE: 'రిజిస్ట్రేషన్ సంఖ్య మరియు డిజిటల్ ముద్రతో కూడిన అధికారిక జనన పత్రం.',
    descEN: 'Apply for digitally signed official Birth Certificate for births registered in hospitals or residences within Andhra Pradesh.',
    descTE: 'ఆసుపత్రి లేదా నివాసంలో జరిగిన కాన్పులకు సంబంధించి అధికారిక డిజిటల్ జనన ధృవీకరణ పత్రం పొందండి.',
    meaningEN: 'The legal birth record required for school admissions, passport, voter registration, and citizenship proof.',
    meaningTE: 'పాఠశాల ప్రవేశాలు, పాస్‌పోర్ట్ మరియు పౌరసత్వానికి అత్యవసరమైన చట్టబద్ధ జనన రికార్డు.',
    eligibilityEN: [
      'Birth registered with local Registrar (Hospital or Grama/Ward Sachivalayam).'
    ],
    eligibilityTE: [
      'స్థానిక రిజిస్ట్రార్ వద్ద నమోదైన జననాలు.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of Parent/Informant (Mandatory)', isMandatory: true, description: 'Mandatory parent Aadhaar' },
      { key: 'discharge_summary', name: 'Hospital Discharge Summary / Form 1 (Optional)', isMandatory: false, description: 'Hospital record' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'తల్లి లేదా తండ్రి ఆధార్ కార్డ్ (తప్పనిసరి)', isMandatory: true, description: 'తప్పనిసరి తల్లిదండ్రుల ఆధార్' },
      { key: 'discharge_summary', name: 'ఆసుపత్రి డిశ్చార్జ్ సమ్మరీ లేదా ఫారం 1 (ఐచ్ఛికం)', isMandatory: false, description: 'ఆసుపత్రి జనన రికార్డు' }
    ],
    processEN: [
      'Enter date of birth, mother/father name, and hospital/ward.',
      'Pay standard statutory fee of ₹35.00 online.',
      'Registrar of Births & Deaths validates against hospital births ledger.',
      'Download digitally signed certificate directly from dashboard in 5 days.'
    ],
    processTE: [
      'పుట్టిన తేదీ, తల్లిదండ్రుల పేర్లు, ఆసుపత్రి వివరాలు నమోదు చేయండి.',
      '₹35.00 ప్రభుత్వ ఫీజు ఆన్‌లైన్‌లో చెల్లించండి.',
      'రిజిస్ట్రార్ వివరాలను ఆసుపత్రి రికార్డులతో సరిపోలుస్తారు.',
      '5 రోజులలో మీ డ్యాష్‌బోర్డ్ నుండి డిజిటల్ సర్టిఫికెట్‌ను డౌన్‌లోడ్ చేసుకోండి.'
    ],
    officialFee: 35,
    statutoryFee: 20,
    serviceCharge: 15,
    isFree: false,
    slaDays: 5,
    slaTextEN: '5 Working Days',
    slaTextTE: '5 పనిదినాలు',
    importantRulesEN: ['For births registered after 1 year, Revenue Divisional Officer (RDO) permission is processed online.'],
    importantRulesTE: ['సంవత్సరం దాటిన జననాల నమోదుకు ఆర్డీవో అనుమతి పోర్టల్ ద్వారా పొందవచ్చు.'],
    faqsEN: [{ q: 'Can I get extra copies?', a: 'Yes, download unlimited certified PDF copies anytime for free.' }],
    faqsTE: [{ q: 'మరిన్ని కాపీలు తీసుకోవచ్చా?', a: 'అవును, ఎప్పుడైనా ఉచితంగా ఎన్ని కాపీలైనా ప్రింట్ తీసుకోవచ్చు.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'death-certificate',
    category: 'BirthDeath',
    nameEN: 'Death Certificate Issuance',
    nameTE: 'మరణ ధృవీకరణ పత్రం జారీ',
    departmentEN: 'Health, Medical & Municipal Administration Dept, AP',
    departmentTE: 'వైద్య ఆరోగ్య మరియు మునిసిపల్ పరిపాలన శాఖ, ఆంధ్రప్రదేశ్',
    sloganEN: 'Legal proof of demise for insurance, property, and banking settlements.',
    sloganTE: 'బీమా, ఆస్తి బదిలీ మరియు బ్యాంకింగ్ కొరకు చట్టబద్ధ మరణ ధృవీకరణ పత్రం.',
    descEN: 'Obtain authenticated legal Death Certificate issued by the local Registrar of Births and Deaths with QR code validation.',
    descTE: 'మరణించిన వివరాలను ధృవీకరిస్తూ స్థానిక రిజిస్ట్రార్ వారిచే జారీ చేయబడే చట్టబద్ధ డిజిటల్ మరణ పత్రం.',
    meaningEN: 'Official civil registration document certifying the time, date, place, and cause of a citizen\'s demise.',
    meaningTE: 'ఒక వ్యక్తి మరణాన్ని అధికారికంగా నమోదు చేసి ఇచ్చే చట్టబద్ధ పత్రం.',
    eligibilityEN: [
      'Demise registered with Hospital, Burning/Burial ground, or Grama/Ward Sachivalayam.'
    ],
    eligibilityTE: [
      'స్థానిక సచివాలయం లేదా ఆసుపత్రి వద్ద నమోదైన మరణాలు.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of Informant / Family Member (Mandatory)', isMandatory: true, description: 'Mandatory informant Aadhaar' },
      { key: 'doctor_cert', name: 'Doctor / Hospital Death Slip or Cremation Slip (Optional)', isMandatory: false, description: 'Medical or cremation receipt' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'సమాచారం ఇచ్చే కుటుంబ సభ్యుడి ఆధార్ కార్డ్ (తప్పనిసరి)', isMandatory: true, description: 'తప్పనిసరి కుటుంబ సభ్యుడి ఆధార్' },
      { key: 'doctor_cert', name: 'వైద్యుని మరణ ధృవీకరణ పత్రం లేదా శ్మశాన రసీదు (ఐచ్ఛికం)', isMandatory: false, description: 'మరణ రికార్డు రుజువు' }
    ],
    processEN: [
      'Submit details of deceased and informant Aadhaar.',
      'Pay portal statutory fee of ₹35.00 online.',
      'Registrar validates civil registry records.',
      'Digitally signed certificate issued in 5 days.'
    ],
    processTE: [
      'మరణించిన వ్యక్తి మరియు దరఖాస్తుదారు వివరాలు నమోదు చేయండి.',
      '₹35.00 అధికారిక రుసుము చెల్లించండి.',
      'రిజిస్ట్రార్ వివరాలు పరిశీలించి ధృవీకరిస్తారు.',
      '5 రోజులలో డిజిటల్ పత్రం జారీ చేయబడుతుంది.'
    ],
    officialFee: 35,
    statutoryFee: 20,
    serviceCharge: 15,
    isFree: false,
    slaDays: 5,
    slaTextEN: '5 Working Days',
    slaTextTE: '5 పనిదినాలు',
    importantRulesEN: ['Essential for claiming life insurance, PF, and family member certificates.'],
    importantRulesTE: ['బీమా క్లెయిమ్‌లు, పీఎఫ్ మరియు ఆస్తి పరిష్కారాలకు అత్యవసరం.'],
    faqsEN: [{ q: 'Is cause of death visible on certificate?', a: 'Civil registration certificates do not publish cause of death to protect privacy.' }],
    faqsTE: [{ q: 'మరణ కారణం పత్రంలో ఉంటుందా?', a: 'గోప్యతా నిబంధనల ప్రకారం సర్టిఫికెట్‌పై కారణం ముద్రించబడదు.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'child-name-inclusion',
    category: 'BirthDeath',
    nameEN: 'Child Name Inclusion in Birth Record',
    nameTE: 'జనన రికార్డులో పిల్లల పేరు నమోదు (పేరు చేరిక)',
    departmentEN: 'Health, Medical & Municipal Administration Dept, AP',
    departmentTE: 'మునిసిపల్ మరియు ఆరోగ్య శాఖ, ఆంధ్రప్రదేశ్',
    sloganEN: 'Add child\'s official legal name to unnamed birth certificates.',
    sloganTE: 'పేరు లేకుండా నమోదైన పాత జనన పత్రంలో బిడ్డ పూర్తి పేరును చేర్చండి.',
    descEN: 'Include the official legal name of child into a previously issued unnamed birth record before school admission.',
    descTE: 'ఆసుపత్రిలో పుట్టినప్పుడు పేరు లేకుండా ఉన్న జనన ధృవీకరణ పత్రంలో బిడ్డ చట్టబద్ధమైన పేరును నమోదు చేసుకోండి.',
    meaningEN: 'Completes the civil registration of a child by officially registering the formal first and last name.',
    meaningTE: 'బిడ్డ అధికారిక నామకరణాన్ని ప్రభుత్వ రికార్డులలో చేర్చి పూర్తి పత్రాన్ని జారీ చేసే సేవ.',
    eligibilityEN: [
      'Unnamed birth record registered in Andhra Pradesh.',
      'Biological parents or legal guardians applying.'
    ],
    eligibilityTE: [
      'ఆంధ్రప్రదేశ్‌లో పేరు లేకుండా నమోదైన జనన రికార్డు ఉన్నవారు.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of Parents (Mandatory)', isMandatory: true, description: 'Mandatory parent Aadhaar' },
      { key: 'child_school_record', name: 'School record / Aadhaar of child (Optional)', isMandatory: false, description: 'Supporting child name evidence' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'తల్లిదండ్రుల ఆధార్ కార్డ్ (తప్పనిసరి)', isMandatory: true, description: 'తప్పనిసరి తల్లిదండ్రుల ఆధార్ కార్డు' },
      { key: 'child_school_record', name: 'పాఠశాల రికార్డు లేదా బిడ్డ ఆధార్ కాపీ (ఐచ్ఛికం)', isMandatory: false, description: 'బిడ్డ పేరు రుజువు' }
    ],
    processEN: [
      'Enter Registration Number of unnamed birth record.',
      'Enter child\'s correct legal name in English and Telugu.',
      'Pay standard portal fee of ₹35.00.',
      'Updated birth certificate with full name issued in 5 days.'
    ],
    processTE: [
      'జనన రిజిస్ట్రేషన్ సంఖ్య నమోదు చేయండి.',
      'బిడ్డ సరైన పేరును ఇంగ్లీష్ మరియు తెలుగులో నమోదు చేయండి.',
      '₹35.00 ఫీజు ఆన్‌లైన్‌లో చెల్లించండి.',
      '5 రోజుల్లో పేరుతో కూడిన కొత్త సర్టిఫికెట్ జారీ చేయబడుతుంది.'
    ],
    officialFee: 35,
    statutoryFee: 20,
    serviceCharge: 15,
    isFree: false,
    slaDays: 5,
    slaTextEN: '5 Working Days',
    slaTextTE: '5 పనిదినాలు',
    importantRulesEN: ['Name once entered cannot be easily changed without gazette notification.'],
    importantRulesTE: ['ఒకసారి పేరు నమోదు చేసిన తర్వాత గెజిట్ నోటిఫికేషన్ లేకుండా మార్చడం వీలుకాదు.'],
    faqsEN: [{ q: 'Is there a time limit?', a: 'Can be done anytime before child reaches 15 years.' }],
    faqsTE: [{ q: 'సమయ పరిమితి ఏమైనా ఉందా?', a: 'బిడ్డకు 15 సంవత్సరాలు నిండేలోపు ఎప్పుడైనా చేర్చవచ్చు.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },

  // =========================================================================
  // CATEGORY E: CURRENT WELFARE AND GOVERNMENT SCHEMES (PRESENT GOVT ACTIVE)
  // =========================================================================
  {
    id: 'ntr-bharosa-pension',
    category: 'WelfareSchemes',
    nameEN: 'NTR Bharosa Social Security Pension Scheme',
    nameTE: 'ఎన్టీఆర్ భరోసా సామాజిక భద్రతా పింఛను పథకం',
    departmentEN: 'Rural Development & Social Welfare Dept, AP',
    departmentTE: 'గ్రామీణాభివృద్ధి మరియు సాంఘిక సంక్షేమ శాఖ, ఆంధ్రప్రదేశ్',
    sloganEN: 'Enhanced monthly pension of ₹4,000 for seniors & ₹6,000 for differently-abled.',
    sloganTE: 'వృద్ధులకు నెలకు ₹4,000 మరియు దివ్యాంగులకు నెలకు ₹6,000 వర్ధిత పింఛను.',
    descEN: 'Apply for the active NTR Bharosa Social Security Pension providing ₹4,000 per month to senior citizens (age 60+), widows, weavers, and toddy tappers, and ₹6,000 to differently-abled citizens delivered directly on the 1st of every month.',
    descTE: 'ప్రస్తుత ప్రభుత్వ క్రియాశీల ఎన్టీఆర్ భరోసా పథకం ద్వారా నెలకు ₹4,000 (వృద్ధులు, వితంతువులు) మరియు ₹6,000 (దివ్యాంగులు) నేరుగా మొదటి తేదీనే పొందండి. 100% ఉచిత దరఖాస్తు.',
    meaningEN: 'The flagship social security pension program of Andhra Pradesh ensuring dignified livelihood for vulnerable seniors and persons with disabilities.',
    meaningTE: 'వృద్ధులు, వితంతువులు మరియు దివ్యాంగులకు గౌరవప్రదమైన జీవనాన్ని అందించే ఆంధ్రప్రదేశ్ ప్రభుత్వ ప్రధాన సామాజిక భద్రతా పింఛను పథకం.',
    eligibilityEN: [
      'Old Age Pension: Age 60 years or older belonging to low-income category.',
      'Disabled Pension: Minimum 40% permanent physical disability certified via SADAREM certificate.',
      'Widow Pension: Legally certified widow with husband\'s death certificate.',
      'Family must satisfy basic rural/urban economic thresholds.'
    ],
    eligibilityTE: [
      'వృద్ధాప్య పింఛను: 60 సంవత్సరాలు లేదా అంతకంటే ఎక్కువ వయస్సు కలిగి పేదరిక రేఖకు దిగువన ఉండాలి.',
      'దివ్యాంగుల పింఛను: సదరం (SADAREM) బోర్డు ధృవీకరించిన కనీసం 40% శాశ్వత వైకల్యం ఉండాలి.',
      'వితంతు పింఛను: భర్త మరణ ధృవీకరణ పత్రం కలిగిన మహిళలు.',
      'ఆర్థిక పరిమితులకు లోబడి ఉండాలి.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of Applicant (Mandatory Identity Proof)', isMandatory: true, description: 'Mandatory Aadhaar of applicant' },
      { key: 'sadarem_cert', name: 'SADAREM Certificate (Mandatory for Disabled category, Optional for others)', isMandatory: false, description: 'Medical disability certificate' },
      { key: 'age_proof', name: 'Age Proof - Voter ID / School memo (Optional)', isMandatory: false, description: 'Age verification' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'దరఖాస్తుదారు ఆధార్ కార్డ్ (తప్పనిసరి గుర్తింపు రుజువు)', isMandatory: true, description: 'తప్పనిసరి ఆధార్ కార్డు' },
      { key: 'sadarem_cert', name: 'సదరం సర్టిఫికెట్ (దివ్యాంగులకు తప్పనిసరి, ఇతరులకు ఐచ్ఛికం)', isMandatory: false, description: 'వైద్య బోర్డు వైకల్య పత్రం' },
      { key: 'age_proof', name: 'వయస్సు రుజువు - ఓటర్ కార్డ్ లేదా పాఠశాల పత్రం (ఐచ్ఛికం)', isMandatory: false, description: 'వయస్సు నిర్ధారణ' }
    ],
    processEN: [
      'Submit mandatory Aadhaar and optional disability/age documents.',
      'Apply 100% Free: Application fee is ₹0.00 (Zero charges on social pensions).',
      'Sachivalayam Welfare Assistant verifies applicant residence and eligibility.',
      'MPDO / Municipal Commissioner sanctions pension. Sanction order dispatched in 15 days.'
    ],
    processTE: [
      'తప్పనిసరి ఆధార్ కార్డు మరియు సహాయక పత్రాలను సమర్పించండి.',
      'దరఖాస్తు రుసుము పూర్తిగా ఉచితం (FREE – ₹0). ఎవరికీ పైసా చెల్లించవద్దు.',
      'సచివాలయ సంక్షేమ సహాయకుడు నివాసాన్ని పరిశీలిస్తారు.',
      'ఎంపీడీవో లేదా మునిసిపల్ కమిషనర్ ఆమోదం తెలిపి 15 రోజుల్లో మంజూరు ఉత్తర్వులు ఇస్తారు.'
    ],
    officialFee: 0,
    statutoryFee: 0,
    serviceCharge: 0,
    isFree: true,
    slaDays: 15,
    slaTextEN: '15 Working Days',
    slaTextTE: '15 పనిదినాలు',
    importantRulesEN: [
      'Doorstep cash delivery or direct bank account deposit on the 1st of every month.',
      'Zero application charges: Never pay any fees or commission.'
    ],
    importantRulesTE: [
      'ప్రతి నెలా 1వ తేదీనే నేరుగా నగదు లేదా బ్యాంక్ ఖాతాలో జమ అవుతుంది.',
      'దరఖాస్తు ఉచితం: ఎవరైనా డబ్బు అడిగితే వెంటనే మోసాల విభాగంలో ఫిర్యాదు చేయండి.'
    ],
    faqsEN: [
      { q: 'Is there any fee to apply for NTR Bharosa Pension?', a: 'No, it is 100% FREE – ₹0.' },
      { q: 'What is the enhanced pension amount?', a: '₹4,000/month for senior citizens and widows; ₹6,000/month for differently-abled.' }
    ],
    faqsTE: [
      { q: 'ఎన్టీఆర్ భరోసా పింఛనుకు ఏదైనా ఫీజు ఉందా?', a: 'లేదు, దరఖాస్తు పూర్తిగా ఉచితం (₹0.00).' },
      { q: 'పింఛను మొత్తం ఎంత?', a: 'వృద్ధులు మరియు వితంతువులకు నెలకు ₹4,000; దివ్యాంగులకు నెలకు ₹6,000.' }
    ],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'thalliki-vandanam',
    category: 'WelfareSchemes',
    nameEN: 'Thalliki Vandanam Scheme (Student Welfare)',
    nameTE: 'తల్లికి వందనం పథకం (విద్యార్థి సంక్షేమం)',
    departmentEN: 'Department of School Education, Government of AP',
    departmentTE: 'పాఠశాల విద్యా శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    sloganEN: 'Financial support of ₹15,000/year to mothers for every school-going child.',
    sloganTE: 'బడికి వెళ్లే ప్రతి విద్యార్థి తల్లి ఖాతాలో ఏటా ₹15,000 ఆర్థిక ప్రోత్సాహకం.',
    descEN: 'Apply for the active Thalliki Vandanam educational financial assistance providing ₹15,000 annually into the bank account of eligible mothers for every school-going child from Class 1 to Intermediate 2nd year.',
    descTE: 'ఒకటవ తరగతి నుండి ఇంటర్మీడియట్ వరకు చదువుతున్న ప్రతి విద్యార్థి తల్లి బ్యాంకు ఖాతాలో ఏటా ₹15,000 ఆర్థిక సహాయం అందించే ప్రస్తుత క్రియాశీల పథకం. ఉచిత దరఖాస్తు.',
    meaningEN: 'Incentivizes 100% child enrollment and zero school dropouts by financially empowering mothers for each child\'s education expenses.',
    meaningTE: 'పిల్లల చదువుల భారం తగ్గించి, తల్లులను ప్రోత్సహించడం ద్వారా బడి మానేసే పరిస్థితి లేకుండా చేసే విద్యా సంక్షేమ పథకం.',
    eligibilityEN: [
      'Mother or recognized legal guardian of student studying Class 1 to Intermediate.',
      'Student enrolled in recognized government, aided, or private school/junior college.',
      'Minimum 75% attendance recorded in UDISE school database.'
    ],
    eligibilityTE: [
      '1వ తరగతి నుండి ఇంటర్మీడియట్ చదువుతున్న విద్యార్థుల తల్లులు.',
      'గుర్తింపు పొందిన పాఠశాల లేదా కళాశాలలో చదువుతూ ఉండాలి.',
      'పాఠశాలలో కనీసం 75% హాజరు నమోదు అయి ఉండాలి.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of Mother and Student (Mandatory)', isMandatory: true, description: 'Mandatory Aadhaar of mother & child' },
      { key: 'school_bonafide', name: 'Student Bonafide / Study Certificate (Optional)', isMandatory: false, description: 'School enrollment certificate' },
      { key: 'bank_passbook', name: 'Mother\'s Aadhaar-linked Bank Account Passbook (Optional)', isMandatory: false, description: 'Direct bank transfer passbook' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'తల్లి మరియు విద్యార్థి ఆధార్ కార్డులు (తప్పనిసరి)', isMandatory: true, description: 'తప్పనిసరి ఆధార్ కార్డులు' },
      { key: 'school_bonafide', name: 'స్టడీ సర్టిఫికెట్ లేదా బోనఫైడ్ (ఐచ్ఛికం)', isMandatory: false, description: 'పాఠశాల ప్రవేశ పత్రం' },
      { key: 'bank_passbook', name: 'తల్లి ఆధార్ లింక్ అయిన బ్యాంక్ పాస్‌బుక్ కాపీ (ఐచ్ఛికం)', isMandatory: false, description: 'బ్యాంక్ ఖాతా వివరాలు' }
    ],
    processEN: [
      'Enter Mother Aadhaar and Student UDISE Student ID.',
      'Apply 100% Free: Application fee is ₹0.00 (Zero charges).',
      'Automatic cross-verification with School Education Department enrollment lists.',
      'Funds deposited directly into mother\'s NPCI-mapped bank account.'
    ],
    processTE: [
      'తల్లి ఆధార్ మరియు విద్యార్థి స్టూడెంట్ ఐడీని నమోదు చేయండి.',
      'పూర్తిగా ఉచిత సేవ (FREE – ₹0).',
      'పాఠశాల విద్యా శాఖ విద్యార్థుల వివరాలను ఆటోమేటిక్‌గా సరిపోలుస్తుంది.',
      'తల్లి బ్యాంక్ ఖాతాలో నేరుగా ₹15,000 జమ చేయబడుతుంది.'
    ],
    officialFee: 0,
    statutoryFee: 0,
    serviceCharge: 0,
    isFree: true,
    slaDays: 15,
    slaTextEN: '15 Working Days',
    slaTextTE: '15 పనిదినాలు',
    importantRulesEN: [
      'Applicable to all school-going children in the family (no single-child cap under current guidelines).',
      'Mother\'s bank account must have active Aadhaar NPCI seeding.'
    ],
    importantRulesTE: [
      'కుటుంబంలో బడికి వెళ్లే పిల్లలందరికీ ఈ సహాయం వర్తిస్తుంది.',
      'తల్లి బ్యాంక్ ఖాతాకు ఆధార్ ఎన్‌పీసీఐ లింక్ తప్పనిసరి.'
    ],
    faqsEN: [{ q: 'Is it applicable to private school students too?', a: 'Yes, all recognized schools adhering to state guidelines.' }],
    faqsTE: [{ q: 'ప్రైవేట్ స్కూల్ విద్యార్థులకు వర్తిస్తుందా?', a: 'అవును, గుర్తింపు పొందిన పాఠశాలల విద్యార్థులందరికీ వర్తిస్తుంది.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'annadata-sukhibhava',
    category: 'WelfareSchemes',
    nameEN: 'Annadata Sukhibhava Farmer Financial Assistance',
    nameTE: 'అన్నదాత సుఖీభవ రైతు ఆర్థిక భరోసా పథకం',
    departmentEN: 'Department of Agriculture, Government of Andhra Pradesh',
    departmentTE: 'వ్యవసాయ శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    sloganEN: 'Annual financial support of ₹20,000 per farmer family.',
    sloganTE: 'రైతు కుటుంబానికి ఏటా ₹20,000 ఆర్థిక పెట్టుబడి సహాయం.',
    descEN: 'Apply for the active Annadata Sukhibhava farmer financial assistance providing ₹20,000 per year (including PM-KISAN integration) to all land-owning and verified tenant farmer households in Andhra Pradesh for agricultural inputs.',
    descTE: 'ఆంధ్రప్రదేశ్‌లోని ప్రతి రైతు కుటుంబానికి (కౌలు రైతులతో సహా) ఏటా ₹20,000 పెట్టుబడి సహాయం అందించే ప్రస్తుత క్రియాశీల సంక్షేమ పథకం. ఉచిత నమోదు.',
    meaningEN: 'Provides timely input subsidy before Kharif and Rabi cropping seasons to relieve farmers from non-institutional high-interest debts.',
    meaningTE: 'విత్తనాలు, ఎరువుల కొనుగోలు కొరకు పంట కాలానికి ముందే రైతులకు పెట్టుబడి సహాయాన్ని నేరుగా అందించే పథకం.',
    eligibilityEN: [
      'Cultivating farmer holding Pattadar Passbook in Andhra Pradesh or verified CCRC card holder (Tenant farmer).',
      'Name updated on Webland / MeeBhoomi portal.'
    ],
    eligibilityTE: [
      'ఆంధ్రప్రదేశ్‌లో పట్టాదార్ పాస్‌బుక్ కలిగిన రైతులు లేదా CCRC కార్డు కలిగిన కౌలు రైతులు.',
      'మీభూమి పోర్టల్‌లో పేరు నమోదై ఉండాలి.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of Farmer (Mandatory Identity Proof)', isMandatory: true, description: 'Mandatory farmer Aadhaar' },
      { key: 'pattadar_passbook', name: 'Pattadar Passbook / CCRC Card (Optional)', isMandatory: false, description: 'Land or tenancy evidence' },
      { key: 'bank_passbook', name: 'Aadhaar-linked Bank Account Passbook (Optional)', isMandatory: false, description: 'Bank transfer passbook' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'రైతు ఆధార్ కార్డ్ (తప్పనిసరి గుర్తింపు రుజువు)', isMandatory: true, description: 'తప్పనిసరి రైతు ఆధార్ కార్డు' },
      { key: 'pattadar_passbook', name: 'పట్టాదార్ పాస్‌బుక్ లేదా CCRC కౌలు పత్రం (ఐచ్ఛికం)', isMandatory: false, description: 'భూమి లేదా కౌలు రికార్డు' },
      { key: 'bank_passbook', name: 'బ్యాంక్ పాస్‌బుక్ కాపీ (ఐచ్ఛికం)', isMandatory: false, description: 'బ్యాంక్ ఖాతా వివరాలు' }
    ],
    processEN: [
      'Enter Aadhaar number and verify land parcel records.',
      'Apply 100% Free: Application fee is ₹0.00 (Zero charges).',
      'Village Agriculture Assistant (VAA) conducts digital e-Crop reconciliation.',
      'Direct benefit transfer credited in scheduled installments.'
    ],
    processTE: [
      'ఆధార్ నంబర్ నమోదు చేసి భూమి రికార్డులను సరిచూసుకోండి.',
      'పూర్తిగా ఉచిత సేవ (FREE – ₹0).',
      'గ్రామ వ్యవసాయ సహాయకుడు (VAA) ఈ-పంట ద్వారా వివరాలను ధృవీకరిస్తారు.',
      'రైతు బ్యాంక్ ఖాతాలో వాయిదాల రూపంలో నగదు జమ అవుతుంది.'
    ],
    officialFee: 0,
    statutoryFee: 0,
    serviceCharge: 0,
    isFree: true,
    slaDays: 15,
    slaTextEN: '15 Working Days',
    slaTextTE: '15 పనిదినాలు',
    importantRulesEN: ['Both landowning farmers and certified tenant farmers are covered.'],
    importantRulesTE: ['భూ యజమానులు మరియు సర్టిఫైడ్ కౌలు రైతులు ఇద్దరికీ వర్తిస్తుంది.'],
    faqsEN: [{ q: 'What is the total annual amount?', a: '₹20,000 per eligible farmer family per year.' }],
    faqsTE: [{ q: 'ఏటా లభించే మొత్తం ఎంత?', a: 'అర్హులైన ప్రతి రైతు కుటుంబానికి ఏటా ₹20,000.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'deepam-gas-scheme',
    category: 'WelfareSchemes',
    nameEN: 'Deepam 2.0 Free LPG Gas Cylinders Scheme',
    nameTE: 'దీపం 2.0 ఉచిత గ్యాస్ సిలిండర్ల పథకం',
    departmentEN: 'Civil Supplies & Energy Department, Government of AP',
    departmentTE: 'పౌర సరఫరాలు మరియు ఇంధన శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    sloganEN: '3 Free LPG cooking gas cylinders per year for eligible households.',
    sloganTE: 'అర్హులైన ప్రతి కుటుంబానికి ఏడాదికి 3 ఉచిత గ్యాస్ సిలిండర్లు.',
    descEN: 'Apply for the active Deepam 2.0 Scheme providing 3 completely free LPG cooking gas cylinder refills per year to women in eligible Below Poverty Line (BPL) households across Andhra Pradesh.',
    descTE: 'రాష్ట్రంలోని అర్హులైన పేద కుటుంబాలకు చెందిన మహిళలకు ఏడాదికి 3 ఎల్పీజీ వంటగ్యాస్ సిలిండర్లు పూర్తిగా ఉచితంగా అందించే ప్రస్తుత క్రియాశీల సంక్షేమ పథకం. ఉచిత దరఖాస్తు.',
    meaningEN: 'Promotes clean cooking fuel, smoke-free kitchens, and woman health by fully subsidizing 3 LPG cylinders annually.',
    meaningTE: 'పొగలేని వంటగదులు మరియు మహిళల ఆరోగ్యం కొరకు ఏటా 3 వంటగ్యాస్ సిలిండర్లను పూర్తిగా ఉచితంగా సమకూర్చే పథకం.',
    eligibilityEN: [
      'Woman resident of Andhra Pradesh holding an active domestic LPG gas connection (IOCL, HPCL, BPCL).',
      'Household holding an active Smart Rice Card.',
      'Active bank account linked with Aadhaar NPCI for direct DBT subsidy credit.'
    ],
    eligibilityTE: [
      'ఆంధ్రప్రదేశ్‌లో గ్యాస్ కనెక్షన్ (HP, Indane, Bharat Gas) కలిగిన మహిళలు.',
      'క్రియాశీల స్మార్ట్ రైస్ కార్డు కలిగి ఉండాలి.',
      'సబ్సిడీ రీఫండ్ కోసం బ్యాంక్ ఖాతాకు ఆధార్ లింక్ అయి ఉండాలి.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of Woman Beneficiary (Mandatory)', isMandatory: true, description: 'Mandatory beneficiary Aadhaar' },
      { key: 'lpg_consumer_book', name: 'LPG Gas Consumer Passbook / Consumer Number (Optional)', isMandatory: false, description: 'Gas connection details' },
      { key: 'rice_card', name: 'Smart Rice Card copy (Optional)', isMandatory: false, description: 'Food security card' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'మహిళా లబ్ధిదారు ఆధార్ కార్డ్ (తప్పనిసరి)', isMandatory: true, description: 'తప్పనిసరి మహిళా ఆధార్ కార్డు' },
      { key: 'lpg_consumer_book', name: 'ఎల్పీజీ గ్యాస్ వినియోగదారు పాస్‌బుక్ / కనెక్షన్ నంబర్ (ఐచ్ఛికం)', isMandatory: false, description: 'గ్యాస్ కనెక్షన్ వివరాలు' },
      { key: 'rice_card', name: 'స్మార్ట్ రైస్ కార్డ్ కాపీ (ఐచ్ఛికం)', isMandatory: false, description: 'రేషన్ కార్డు' }
    ],
    processEN: [
      'Enter beneficiary Aadhaar and 17-digit LPG Consumer ID.',
      'Apply 100% Free: Application fee is ₹0.00 (Zero charges).',
      'Central civil supplies system validates cylinder subsidy eligibility.',
      'Book regular refill with oil company; government reimburses 100% refill amount into bank account within 48 hours.'
    ],
    processTE: [
      'ఆధార్ మరియు 17 అంకెల ఎల్పీజీ కన్స్యూమర్ ఐడీని నమోదు చేయండి.',
      'పూర్తిగా ఉచిత సేవ (FREE – ₹0).',
      'సివిల్ సప్లైస్ డేటాబేస్ ద్వారా గ్యాస్ కనెక్షన్ ధృవీకరించబడుతుంది.',
      'సిలిండర్ బుక్ చేసుకున్న 48 గంటల్లో రీఫిల్ మొత్తం పూర్తి సబ్సిడీ రూపంలో మీ బ్యాంక్ ఖాతాలో జమ అవుతుంది.'
    ],
    officialFee: 0,
    statutoryFee: 0,
    serviceCharge: 0,
    isFree: true,
    slaDays: 7,
    slaTextEN: '7 Working Days',
    slaTextTE: '7 పనిదినాలు',
    importantRulesEN: [
      'Beneficiary can avail 1 free refill per 4-month cycle (total 3 cylinders per year).',
      'Subsidy credited directly via Aadhaar-linked DBT.'
    ],
    importantRulesTE: [
      'ప్రతి 4 నెలల కాలానికి 1 సిలిండర్ చొప్పున ఏడాదికి మొత్తం 3 సిలిండర్లు లభిస్తాయి.',
      'సబ్సిడీ మొత్తం నేరుగా ఆధార్ ఆధారిత బ్యాంక్ ఖాతాలో జమ అవుతుంది.'
    ],
    faqsEN: [{ q: 'Do I pay delivery boy?', a: 'Pay regular cylinder price on delivery; exact full amount is reimbursed back to your bank account via state subsidy within 48 hours.' }],
    faqsTE: [{ q: 'డెలివరీ సమయంలో డబ్బు చెల్లించాలా?', a: 'డెలివరీ బాయ్‌కు రసీదు ప్రకారం చెల్లించండి; పూర్తి మొత్తం 48 గంటల్లో మీ బ్యాంక్ ఖాతాకు నేరుగా ప్రభుత్వమే రీయింబర్స్ చేస్తుంది.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'aarogyasri-universal',
    category: 'WelfareSchemes',
    nameEN: 'Dr. NTR / Universal Aarogyasri Health Scheme',
    nameTE: 'డా. ఎన్టీఆర్ / యూనివర్సల్ ఆరోగ్యశ్రీ ఆరోగ్య పథకం',
    departmentEN: 'Health, Medical & Family Welfare Dept, AP',
    departmentTE: 'వైద్య ఆరోగ్య మరియు కుటుంబ సంక్షేమ శాఖ, ఆంధ్రప్రదేశ్',
    sloganEN: 'Cashless super-specialty medical treatment coverage up to ₹25 Lakhs.',
    sloganTE: 'పేదలకు రూ. 25 లక్షల వరకు ఉచిత నగదురహిత సూపర్ స్పెషాలిటీ వైద్య చికిత్స.',
    descEN: 'Apply for or download the Universal Aarogyasri Health Card providing cashless medical treatment coverage up to ₹25 Lakhs per family per year across 3,250+ network hospitals in AP, Hyderabad, Chennai, and Bengaluru.',
    descTE: 'కుటుంబానికి ఏటా రూ. 25 లక్షల వరకు ఉచిత నగదురహిత వైద్యం కోసం ఆరోగ్యశ్రీ కార్డును పొందండి. 3,250 కి పైగా నెట్‌వర్క్ ఆసుపత్రులలో ఉచిత చికిత్స. 100% ఉచిత సేవ.',
    meaningEN: 'Universal catastrophic health protection preventing families from falling into debt due to critical illnesses, surgeries, and cancer treatments.',
    meaningTE: 'తీవ్ర అనారోగ్యాలు, శస్త్రచికిత్సలు మరియు క్యాన్సర్ వంటి వ్యాధులకు పేద కుటుంబాలకు పూర్తి ఉచిత వైద్య రక్షణ కల్పించే పథకం.',
    eligibilityEN: [
      'Resident family in Andhra Pradesh holding an active Rice Card or annual family income below ₹5 Lakhs.',
      'Landholding below 12 acres wet land or 35 acres dry land.'
    ],
    eligibilityTE: [
      'ఆంధ్రప్రదేశ్‌లో రైస్ కార్డు ఉన్నవారు లేదా వార్షిక ఆదాయం ₹5 లక్షల లోపు ఉన్న కుటుంబాలు.',
      '12 ఎకరాల తరి లేదా 35 ఎకరాల ఖుష్కి భూమికి మించి ఉండకూడదు.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of All Family Members (Mandatory)', isMandatory: true, description: 'Mandatory Aadhaar of family' },
      { key: 'rice_card', name: 'Smart Rice Card / Income Certificate (Optional)', isMandatory: false, description: 'Eligibility document' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'కుటుంబ సభ్యులందరి ఆధార్ కార్డులు (తప్పనిసరి)', isMandatory: true, description: 'తప్పనిసరి ఆధార్ కార్డులు' },
      { key: 'rice_card', name: 'స్మార్ట్ రైస్ కార్డ్ లేదా ఆదాయ ధృవీకరణ పత్రం (ఐచ్ఛికం)', isMandatory: false, description: 'అర్హత పత్రం' }
    ],
    processEN: [
      'Enter Aadhaar number to verify household eligibility.',
      'Apply 100% Free: Application fee is ₹0.00 (Zero charges).',
      'Health Card issued digitally with individual UHID (Universal Health ID).',
      'Show digital card on mobile or provide Aadhaar at any network hospital for instant cashless admission.'
    ],
    processTE: [
      'ఆధార్ నంబర్ నమోదు చేసి అర్హతను పరిశీలించండి.',
      'పూర్తిగా ఉచిత సేవ (FREE – ₹0).',
      'యూనివర్సల్ హెల్త్ ఐడీ (UHID) తో కూడిన డిజిటల్ కార్డు జారీ చేయబడుతుంది.',
      'ఏదైనా నెట్‌వర్క్ ఆసుపత్రిలో ఆధార్ లేదా మొబైల్ కార్డు చూపించి ఉచిత చికిత్స పొందండి.'
    ],
    officialFee: 0,
    statutoryFee: 0,
    serviceCharge: 0,
    isFree: true,
    slaDays: 7,
    slaTextEN: '7 Working Days',
    slaTextTE: '7 పనిదినాలు',
    importantRulesEN: [
      'Covers pre-existing illnesses, post-operative medicines, and transport allowance.',
      'Hospital Aarogya Mitra helps patients 24x7 at hospital helpdesk.'
    ],
    importantRulesTE: [
      'గతంలో ఉన్న వ్యాధులు, మందులు మరియు ప్రయాణ ఖర్చులు కూడా వర్తిస్తాయి.',
      'ఆసుపత్రులలో ఆరోగ్య మిత్రలు 24 గంటలు ఉచిత సహాయం అందిస్తారు.'
    ],
    faqsEN: [{ q: 'What is the treatment limit?', a: 'Up to ₹25 Lakhs cashless treatment per family per year.' }],
    faqsTE: [{ q: 'వైద్య పరిమితి ఎంత?', a: 'కుటుంబానికి ఏటా రూ. 25 లక్షల వరకు ఉచిత చికిత్స.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },

  // =========================================================================
  // CATEGORY F: MUNICIPAL AND UTILITY SERVICES
  // =========================================================================
  {
    id: 'property-tax-payment',
    category: 'MunicipalUtility',
    nameEN: 'Property Tax Payment & Assessment',
    nameTE: 'ఆస్తి పన్ను చెల్లింపు మరియు అసెస్‌మెంట్',
    departmentEN: 'Municipal Administration & Urban Development (CDMA), AP',
    departmentTE: 'పురపాలక పరిపాలన శాఖ (CDMA), ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    sloganEN: 'Pay urban property taxes digitally with 5% rebate for early payments.',
    sloganTE: 'ముందస్తు చెల్లింపులపై 5% రాయితీతో ఆస్తి పన్నును ఆన్‌లైన్‌లో చెల్లించండి.',
    descEN: 'Search, verify assessment details, and pay Property Tax online for residential and commercial buildings across all Andhra Pradesh Municipalities and Corporations.',
    descTE: 'ఆంధ్రప్రదేశ్‌లోని అన్ని మునిసిపాలిటీలు మరియు కార్పొరేషన్ల పరిధిలోని భవనాలు, స్థలాల ఆస్తి పన్నును ఆన్‌లైన్‌లో తక్షణమే చెల్లించి అధికారిక రశీదు పొందండి.',
    meaningEN: 'Enables property owners to fulfill civic tax liabilities securely without dealing with municipal tax collection agents.',
    meaningTE: 'మునిసిపల్ పన్నులను ఎవరి ప్రమేయం లేకుండా డిజిటల్ ట్రెజరీ ద్వారా నేరుగా చెల్లించే పౌర సేవ.',
    eligibilityEN: [
      'Owner or occupier of property within municipal limits of Andhra Pradesh.',
      'Must possess a valid 10-digit Property Assessment Number.'
    ],
    eligibilityTE: [
      'ఆంధ్రప్రదేశ్‌లోని మునిసిపల్ పరిధిలో ఇల్లు లేదా ఆస్తి కలిగిన యజమానులు.',
      '10 అంకెల అసెస్‌మెంట్ నంబర్ కలిగి ఉండాలి.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of Property Owner (Mandatory Identity Proof)', isMandatory: true, description: 'Mandatory owner Aadhaar' },
      { key: 'title_deed', name: 'Registered Title Deed / Previous Tax Receipt (Optional)', isMandatory: false, description: 'Property ownership reference' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'ఆస్తి యజమాని ఆధార్ కార్డ్ (తప్పనిసరి గుర్తింపు రుజువు)', isMandatory: true, description: 'తప్పనిసరి ఆధార్ కార్డు' },
      { key: 'title_deed', name: 'రిజిస్టర్డ్ దస్తావేజు లేదా పాత పన్ను రశీదు (ఐచ్ఛికం)', isMandatory: false, description: 'ఆస్తి హక్కు పత్రం' }
    ],
    processEN: [
      'Enter Urban Local Body (ULB) name and Assessment Number.',
      'System fetches exact statutory demand with arrears, penalties, and early-bird discount.',
      'Pay via secure treasury netbanking, debit card, or UPI gateway.',
      'Download officially sealed municipal digital tax receipt instantly.'
    ],
    processTE: [
      'మునిసిపాలిటీ పేరు మరియు అసెస్‌మెంట్ నంబర్ నమోదు చేయండి.',
      'పన్ను డిమాండ్, బకాయిలు మరియు రాయితీ వివరాలు తెరపై కనిపిస్తాయి.',
      'యూపీఐ, నెట్ బ్యాంకింగ్ లేదా డెబిట్ కార్డు ద్వారా సురక్షితంగా చెల్లించండి.',
      'అధికారిక డిజిటల్ మునిసిపల్ రశీదును తక్షణమే డౌన్‌లోడ్ చేసుకోండి.'
    ],
    officialFee: 0,
    statutoryFee: 0,
    serviceCharge: 0,
    isFree: true,
    slaDays: 1,
    slaTextEN: 'Instant Official Receipt',
    slaTextTE: 'తక్షణ అధికారిక రశీదు',
    importantRulesEN: [
      'Service is free of extra portal charges (pay only actual assessed property tax).',
      'Official tax receipt is legally valid for property transfers, trade licenses, and bank loans.'
    ],
    importantRulesTE: [
      'అదనపు పోర్టల్ ఛార్జీలు లేవు (నికర పన్ను మాత్రమే చెల్లించాలి).',
      'ఈ రశీదు బ్యాంక్ రుణాలు మరియు ఆస్తి బదిలీలకు చట్టబద్ధమైనది.'
    ],
    faqsEN: [{ q: 'Is there an extra convenience fee?', a: 'Zero additional fee; pay exact tax demand amount only.' }],
    faqsTE: [{ q: 'అదనపు ఛార్జీలు ఏమైనా ఉంటాయా?', a: 'ఎలాంటి అదనపు ఫీజు లేదు; కేవలం మునిసిపల్ పన్ను మాత్రమే చెల్లించాలి.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'water-tax-payment',
    category: 'MunicipalUtility',
    nameEN: 'Water Tax & Meter Charges Payment',
    nameTE: 'మంచినీటి పన్ను మరియు మీటర్ ఛార్జీల చెల్లింపు',
    departmentEN: 'Public Health & Municipal Engineering Dept, AP',
    departmentTE: 'ప్రజారోగ్య మరియు మునిసిపల్ ఇంజనీరింగ్ శాఖ, ఆంధ్రప్రదేశ్',
    sloganEN: 'Pay monthly/annual tap water charges directly to urban local body.',
    sloganTE: 'కుళాయి మంచినీటి ఛార్జీలను సులభంగా ఆన్‌లైన్‌లో చెల్లించండి.',
    descEN: 'Pay domestic and commercial water tap charges across all municipalities in Andhra Pradesh without waiting in municipal billing queues.',
    descTE: 'మునిసిపల్ కార్యాలయాల్లో క్యూలలో నిలబడకుండా మీ ఇంటి కుళాయి నీటి ఛార్జీలను ఆన్‌లైన్‌లో చెల్లించి రశీదు పొందండి.',
    meaningEN: 'Enables citizens to pay ongoing drinking water supply and sewer maintenance fees to local municipal bodies.',
    meaningTE: 'తాగునీటి సరఫరా మరియు నిర్వహణ పన్నులను డిజిటల్ పద్ధతిలో చెల్లించే పౌర సేవ.',
    eligibilityEN: [
      'Holder of sanctioned tap water connection in municipal or gram panchayat boundary.'
    ],
    eligibilityTE: [
      'సక్రమమైన మునిసిపల్ లేదా గ్రామ పంచాయతీ కుళాయి కనెక్షన్ కలిగిన వారు.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of Consumer (Mandatory Identity Proof)', isMandatory: true, description: 'Mandatory consumer Aadhaar' },
      { key: 'water_consumer_no', name: 'Water Connection Consumer Number (Optional)', isMandatory: false, description: 'Consumer connection ID' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'వినియోగదారు ఆధార్ కార్డ్ (తప్పనిసరి గుర్తింపు రుజువు)', isMandatory: true, description: 'తప్పనిసరి ఆధార్ కార్డు' },
      { key: 'water_consumer_no', name: 'వాటర్ కనెక్షన్ నంబర్ (ఐచ్ఛికం)', isMandatory: false, description: 'కనెక్షన్ గుర్తింపు సంఖ్య' }
    ],
    processEN: [
      'Enter Consumer Connection Number and ULB.',
      'View current bill demand and meter consumption.',
      'Pay via UPI or Netbanking directly.',
      'Official payment receipt issued instantly.'
    ],
    processTE: [
      'కనెక్షన్ నంబర్ మరియు మునిసిపాలిటీ ఎంచుకోండి.',
      'బిల్లు మొత్తం మరియు బకాయిలు పరిశీలించండి.',
      'ఆన్‌లైన్ ద్వారా చెల్లించండి.',
      'తక్షణమే రశీదు లభిస్తుంది.'
    ],
    officialFee: 0,
    statutoryFee: 0,
    serviceCharge: 0,
    isFree: true,
    slaDays: 1,
    slaTextEN: 'Instant Official Receipt',
    slaTextTE: 'తక్షణ అధికారిక రశీదు',
    importantRulesEN: ['Timely payment avoids tap disconnection and penalty charges.'],
    importantRulesTE: ['సమయానికి చెల్లించడం వల్ల కనెక్షన్ తొలగింపు మరియు జరిమానాలను నివారించవచ్చు.'],
    faqsEN: [{ q: 'Can I view previous receipts?', a: 'Yes, full payment history is recorded in your dashboard.' }],
    faqsTE: [{ q: 'పాత రసీదులు చూడవచ్చా?', a: 'అవును, మీ డ్యాష్‌బోర్డ్‌లో పూర్తి చెల్లింపు చరిత్ర భద్రంగా ఉంటుంది.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'new-water-connection',
    category: 'MunicipalUtility',
    nameEN: 'New Domestic Water Tap Connection',
    nameTE: 'కొత్త గృహ కుళాయి (మంచినీటి) కనెక్షన్ దరఖాస్తు',
    departmentEN: 'Municipal Administration & Public Health Dept, AP',
    departmentTE: 'పురపాలక పరిపాలన శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    sloganEN: 'Apply for a safe, pipeline-metered domestic water connection to your doorstep.',
    sloganTE: 'మీ ఇంటి వద్దకే రక్షిత మంచినీటి పైప్‌లైన్ కనెక్షన్ కొరకు దరఖాస్తు చేసుకోండి.',
    descEN: 'Apply for sanctioned new domestic water tap connection for newly constructed or existing homes with municipal road-cutting estimation and inspection.',
    descTE: 'కొత్తగా నిర్మించిన లేదా ఇప్పటికే ఉన్న ఇళ్లకు అధికారిక మునిసిపల్ మంచినీటి కనెక్షన్ కొరకు దరఖాస్తు చేసుకోండి.',
    meaningEN: 'Enables property owners to get lawful, metered drinking water pipe supply connected to the municipal network.',
    meaningTE: 'మునిసిపల్ మెయిన్ పైప్‌లైన్ నుండి ఇంటికి అధికారిక తాగునీటి కుళాయి కనెక్షన్ మంజూరు చేసే సేవ.',
    eligibilityEN: [
      'Owner of residential building within municipal pipeline network coverage.',
      'Property tax assessment must be active with zero arrears.'
    ],
    eligibilityTE: [
      'మునిసిపల్ పైప్‌లైన్ పరిధిలోని నివాస భవన యజమానులు.',
      'ఆస్తి పన్ను బకాయిలు ఉండకూడదు.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of Property Owner (Mandatory Identity Proof)', isMandatory: true, description: 'Mandatory owner Aadhaar' },
      { key: 'property_tax_receipt', name: 'Latest Property Tax Receipt (Optional)', isMandatory: false, description: 'Proof of municipal assessment' },
      { key: 'building_plan', name: 'Sanctioned Building Plan / Ownership Deed (Optional)', isMandatory: false, description: 'Building deed' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'ఆస్తి యజమాని ఆధార్ కార్డ్ (తప్పనిసరి గుర్తింపు రుజువు)', isMandatory: true, description: 'తప్పనిసరి ఆధార్ కార్డు' },
      { key: 'property_tax_receipt', name: 'ఇటీవలి ఆస్తి పన్ను రశీదు కాపీ (ఐచ్ఛికం)', isMandatory: false, description: 'పన్ను చెల్లింపు రుజువు' },
      { key: 'building_plan', name: 'భవన ప్లాన్ లేదా యాజమాన్య హక్కు పత్రం (ఐచ్ఛికం)', isMandatory: false, description: 'ఇంటి నిర్మాణ పత్రం' }
    ],
    processEN: [
      'Submit applicant Aadhaar, assessment number, and connection type (Half-inch domestic).',
      'Pay standard municipal scrutiny and inspection fee of ₹120.00.',
      'Municipal Assistant Engineer (AE) conducts field inspection for pipeline distance.',
      'Sanction order and road-cutting estimation dispatched in 15 days.'
    ],
    processTE: [
      'యజమాని ఆధార్, అసెస్‌మెంట్ నంబర్ వివరాలు సమర్పించండి.',
      '₹120.00 మునిసిపల్ పరిశీలన రుసుము ఆన్‌లైన్‌లో చెల్లించండి.',
      'మునిసిపల్ అసిస్టెంట్ ఇంజనీర్ (AE) స్థలాన్ని పరిశీలించి పైప్‌లైన్ దూరాన్ని అంచనా వేస్తారు.',
      '15 రోజుల్లో మంజూరు ఉత్తర్వులు అందుతాయి.'
    ],
    officialFee: 120,
    statutoryFee: 100,
    serviceCharge: 20,
    isFree: false,
    slaDays: 15,
    slaTextEN: '15 Working Days',
    slaTextTE: '15 పనిదినాలు',
    importantRulesEN: [
      'Illegal unauthorized water tapping attracts heavy statutory penalties and criminal prosecution.',
      'Official connection guarantees metered billing at subsidized rates.'
    ],
    importantRulesTE: [
      'అనధికారికంగా కుళాయి కనెక్షన్ వేయడం చట్టరీత్యా నేరం మరియు భారీ జరిమానా విధించబడుతుంది.',
      'అధికారిక కనెక్షన్ ద్వారా రక్షిత నీరు రాయితీ ధరలకే అందుతుంది.'
    ],
    faqsEN: [{ q: 'What is the pipe size?', a: 'Standard domestic connections are 0.5 inch (15mm).' }],
    faqsTE: [{ q: 'పైప్ పరిమాణం ఎంత?', a: 'సాధారణ గృహ కనెక్షన్లకు అర అంగుళం (15mm) పైపు మంజూరు చేస్తారు.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'trade-license-service',
    category: 'MunicipalUtility',
    nameEN: 'New / Renewal Trade License Services',
    nameTE: 'కొత్త ట్రేడ్ లైసెన్స్ / పునరుద్ధరణ సేవలు',
    departmentEN: 'Municipal Administration & Urban Development, AP',
    departmentTE: 'పురపాలక పరిపాలన శాఖ, ఆంధ్రప్రదేశ్ ప్రభుత్వం',
    sloganEN: 'Authorized business and commercial establishment permit.',
    sloganTE: 'వ్యాపారాలు మరియు వాణిజ్య దుకాణాల కొరకు అధికారిక లైసెన్స్ అనుమతి.',
    descEN: 'Apply for a new Trade License or renew existing commercial permits for shops, small enterprises, and clinics within urban local body limits.',
    descTE: 'దుకాణాలు, వ్యాపార సంస్థలు మరియు వాణిజ్య కార్యకలాపాల నిర్వహణ కోసం మునిసిపల్ ట్రేడ్ లైసెన్స్ కొరకు దరఖాస్తు చేసుకోండి.',
    meaningEN: 'Grants municipal statutory authorization to conduct non-hazardous commercial enterprise within municipal territory.',
    meaningTE: 'మునిసిపల్ పరిధిలో వ్యాపారం నిర్వహించడానికి మునిసిపల్ కమిషనర్ జారీ చేసే చట్టబద్ధ అనుమతి పత్రం.',
    eligibilityEN: [
      'Proprietor, partner, or authorized signatory of commercial establishment.',
      'Premises conforming to municipal zoning guidelines.'
    ],
    eligibilityTE: [
      'వ్యాపార యజమానులు లేదా అధీకృత భాగస్వాములు.',
      'మునిసిపల్ నిబంధనలకు అనుగుణంగా ఉన్న స్థలాలు.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of Business Owner (Mandatory Identity Proof)', isMandatory: true, description: 'Mandatory owner Aadhaar' },
      { key: 'rental_agreement', name: 'Rental Agreement / Ownership Proof of Premises (Optional)', isMandatory: false, description: 'Commercial premises proof' },
      { key: 'trade_photo', name: 'Shop Front Photograph showing Signboard (Optional)', isMandatory: false, description: 'Business sign photo' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'వ్యాపార యజమాని ఆధార్ కార్డ్ (తప్పనిసరి గుర్తింపు రుజువు)', isMandatory: true, description: 'తప్పనిసరి యజమాని ఆధార్ కార్డు' },
      { key: 'rental_agreement', name: 'అద్దె ఒప్పందం లేదా స్వంత ఆస్తి రుజువు (ఐచ్ఛికం)', isMandatory: false, description: 'షాపు స్థల పత్రం' },
      { key: 'trade_photo', name: 'షాప్ బోర్డు కనిపించేలా దుకాణం ఫోటో (ఐచ్ఛికం)', isMandatory: false, description: 'దుకాణం రంగు ఫోటో' }
    ],
    processEN: [
      'Submit applicant Aadhaar, trade category, and square footage.',
      'Pay standard portal verification fee of ₹100.00.',
      'Municipal Sanitary Inspector conducts digital desk audit.',
      'Digitally signed Trade License certificate issued in 7 days.'
    ],
    processTE: [
      'యజమాని ఆధార్, వ్యాపార రకం మరియు విస్తీర్ణం వివరాలు సమర్పించండి.',
      '₹100.00 పోర్టల్ పరిశీలన రుసుము ఆన్‌లైన్‌లో చెల్లించండి.',
      'మునిసిపల్ సానిటరీ ఇన్‌స్పెక్టర్ వివరాలు పరిశీలిస్తారు.',
      '7 రోజుల్లో డిజిటల్ ట్రేడ్ లైసెన్స్ సర్టిఫికెట్ లభిస్తుంది.'
    ],
    officialFee: 100,
    statutoryFee: 80,
    serviceCharge: 20,
    isFree: false,
    slaDays: 7,
    slaTextEN: '7 Working Days',
    slaTextTE: '7 పనిదినాలు',
    importantRulesEN: [
      'License is valid for 1 financial year and renewable every March.',
      'Must be displayed prominently at the business premises.'
    ],
    importantRulesTE: [
      'ఈ లైసెన్స్ 1 ఆర్థిక సంవత్సరానికి చెల్లుతుంది మరియు ప్రతి మార్చిలో పునరుద్ధరించుకోవాలి.',
      'దుకాణంలో కనిపించేలా లైసెన్స్ ప్రదర్శించాలి.'
    ],
    faqsEN: [{ q: 'Is renewal instant?', a: 'Yes, renewal without change of trade is processed automatically within 48 hours.' }],
    faqsTE: [{ q: 'పునరుద్ధరణ త్వరగా అవుతుందా?', a: 'అవును, మార్పులు లేని పునరుద్ధరణలు 48 గంటల్లో పూర్తవుతాయి.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  },
  {
    id: 'electricity-service',
    category: 'MunicipalUtility',
    nameEN: 'Electricity Grievance & Service Assistance',
    nameTE: 'విద్యుత్ సమస్యల పరిష్కారం & సర్వీస్ సహాయం',
    departmentEN: 'Andhra Pradesh Power Distribution Companies (APSPDCL / APEPDCL / APCPDCL)',
    departmentTE: 'ఆంధ్రప్రదేశ్ విద్యుత్ పంపిణీ సంస్థలు (డిస్కంలు)',
    sloganEN: 'Report low voltage, meter faults, billing issues, and line breakdown assistance.',
    sloganTE: 'వోల్టేజ్ సమస్యలు, మీటర్ లోపాలు మరియు విద్యుత్ సరఫరా అంతరాయాలపై తక్షణ సహాయం.',
    descEN: 'Register complaints regarding power supply breakdown, burnt transformers, low voltage, and meter reading discrepancies directly to the Discom control room. 100% Free Service.',
    descTE: 'విద్యుత్ అంతరాయాలు, ట్రాన్స్‌ఫార్మర్ లోపాలు, తక్కువ వోల్టేజ్ మరియు బిల్లులలో వ్యత్యాసాలపై నేరుగా డిస్కం కంట్రోల్ రూమ్‌కు ఫిర్యాదు చేసి పరిష్కారం పొందండి. ఉచిత సేవ.',
    meaningEN: 'Direct citizen interface with state electricity distribution companies ensuring time-bound power quality resolution.',
    meaningTE: 'విద్యుత్ వినియోగదారుల సమస్యలను నిర్ణీత గడువులోగా పరిష్కరించే అధికారిక ఉచిత పౌర సేవ.',
    eligibilityEN: [
      'Electricity consumer holding active Service Connection Consumer Number in Andhra Pradesh.'
    ],
    eligibilityTE: [
      'ఆంధ్రప్రదేశ్‌లో సర్వీస్ కనెక్షన్ నంబర్ కలిగిన ఏ వినియోగదారుడైనా.'
    ],
    documentsRequiredEN: [
      { key: 'aadhaar_card', name: 'Aadhaar Card of Consumer (Mandatory Identity Proof)', isMandatory: true, description: 'Mandatory consumer Aadhaar' },
      { key: 'electricity_bill', name: 'Electricity Bill copy / Service Number (Optional)', isMandatory: false, description: 'Service connection number' }
    ],
    documentsRequiredTE: [
      { key: 'aadhaar_card', name: 'వినియోగదారు ఆధార్ కార్డ్ (తప్పనిసరి గుర్తింపు రుజువు)', isMandatory: true, description: 'తప్పనిసరి ఆధార్ కార్డు' },
      { key: 'electricity_bill', name: 'కరెంట్ బిల్లు కాపీ లేదా సర్వీస్ నంబర్ (ఐచ్ఛికం)', isMandatory: false, description: 'సర్వీస్ కనెక్షన్ వివరాలు' }
    ],
    processEN: [
      'Enter Service Connection Number and select grievance category.',
      'Apply 100% Free: Application fee is ₹0.00 (Zero charges).',
      'Assigned Discom Line Inspector dispatches restoration team.',
      'Citizen receives resolution confirmation with operational report in 3 days.'
    ],
    processTE: [
      'సర్వీస్ కనెక్షన్ నంబర్ నమోదు చేసి సమస్య రకాన్ని ఎంచుకోండి.',
      'పూర్తిగా ఉచిత సేవ (FREE – ₹0).',
      'సంబంధిత లైన్ ఇన్‌స్పెక్టర్ వెంటనే మరమ్మతు బృందాన్ని పంపుతారు.',
      '3 రోజుల్లో సమస్య పరిష్కార నివేదిక అందుతుంది.'
    ],
    officialFee: 0,
    statutoryFee: 0,
    serviceCharge: 0,
    isFree: true,
    slaDays: 3,
    slaTextEN: '1 to 3 Working Days',
    slaTextTE: '1 నుండి 3 పనిదినాలు',
    importantRulesEN: [
      'Emergency hazards (wire snapped, sparks) dispatched within 2 hours.',
      'Never pay any private fee to line staff for grievance resolution.'
    ],
    importantRulesTE: [
      'ప్రమాదకర విద్యుత్ తీగలు తెగిన సందర్భాలలో 2 గంటలలోపు స్పందన ఉంటుంది.',
      'ఫిర్యాదు పరిష్కారానికి సిబ్బందికి ఎటువంటి నగదు ఇవ్వవలసిన అవసరం లేదు.'
    ],
    faqsEN: [{ q: 'Is there any charge for reporting faults?', a: 'No, this service is 100% FREE – ₹0.' }],
    faqsTE: [{ q: 'ఫిర్యాదు చేయడానికి రుసుము ఉందా?', a: 'లేదు, ఇది 100% ఉచిత సేవ.' }],
    status: 'Active',
    channel: 'Grama/Ward Sachivalayam'
  }
];
