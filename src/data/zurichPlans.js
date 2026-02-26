export function formatRupiah(amount) {
  if (typeof amount === 'string') return amount;
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export const REGIONS = {
  'Domestic': 'domestic',
  'ASEAN': 'asean',
  'Asia Pacific': 'apac',
  'Worldwide (excl US/CA)': 'worldwide_excl',
  'Worldwide (incl US/CA)': 'worldwide',
};

export const REGION_LABELS = Object.fromEntries(
  Object.entries(REGIONS).map(([k, v]) => [v, k])
);

export const DURATION_OPTIONS = [
  '1-4 days', '5-6 days', '7-8 days', '9-10 days',
  '11-15 days', '16-20 days', '21-25 days', '26-31 days',
];

export const DURATION_KEYS = Object.fromEntries(
  DURATION_OPTIONS.map(d => [d, d.replace(' days', '')])
);

export const PASSENGER_OPTIONS = [
  { label: 'Just me (Individual)', key: 'individual' },
  { label: '2 travelers (Duo Plus)', key: 'duoPlus' },
  { label: 'Family', key: 'family' },
];

export const PASSENGER_LABELS = {
  individual: 'Individual',
  duoPlus: 'Duo Plus',
  family: 'Family',
};

export const PLAN_INFO = {
  premiere: { name: 'Zurich Premiere', tier: 'Premium', emoji: '⭐', color: '#7c3aed', desc: 'Maximum coverage for worry-free travel' },
  executive: { name: 'Zurich Executive', tier: 'Recommended', emoji: '🛡️', color: '#2563eb', desc: 'Balanced protection at great value' },
  basic: { name: 'Zurich Basic', tier: 'Essential', emoji: '💰', color: '#059669', desc: 'Affordable essential coverage' },
  standard: { name: 'Zurich ASEAN', tier: 'ASEAN Coverage', emoji: '🌏', color: '#0891b2', desc: 'Tailored for ASEAN travel' },
  gold: { name: 'Zurich Domestic Gold', tier: 'Premium', emoji: '⭐', color: '#d97706', desc: 'Comprehensive domestic coverage' },
  silver: { name: 'Zurich Domestic Silver', tier: 'Essential', emoji: '💰', color: '#64748b', desc: 'Budget-friendly domestic protection' },
};

export function getAvailablePlans(region) {
  if (region === 'asean') return ['standard'];
  if (region === 'domestic') return ['gold', 'silver'];
  return ['premiere', 'executive', 'basic'];
}

export function recommendPlan(region, priority) {
  const plans = getAvailablePlans(region);
  if (plans.length === 1) return plans[0];
  if (region === 'domestic') {
    return priority === 'Budget-friendly' ? 'silver' : 'gold';
  }
  switch (priority) {
    case 'Comprehensive coverage': return 'premiere';
    case 'Budget-friendly': return 'basic';
    case 'Medical focus': return 'premiere';
    case 'Trip protection focus': return 'executive';
    default: return 'executive';
  }
}

// ── Premium matrices (from ZTI Benefit & Premium Table, July 2024) ──

const P = {
  individual: {
    worldwide: {
      '1-4': { premiere: 264000, executive: 202000, basic: 159000 },
      '5-6': { premiere: 396000, executive: 303000, basic: 239000 },
      '7-8': { premiere: 572000, executive: 438000, basic: 345000 },
      '9-10': { premiere: 704000, executive: 538000, basic: 424000 },
      '11-15': { premiere: 879000, executive: 673000, basic: 530000 },
      '16-20': { premiere: 1099000, executive: 841000, basic: 663000 },
      '21-25': { premiere: 1231000, executive: 942000, basic: 742000 },
      '26-31': { premiere: 1407000, executive: 1076000, basic: 848000 },
    },
    worldwide_excl: {
      '1-4': { premiere: 240000, executive: 184000, basic: 145000 },
      '5-6': { premiere: 360000, executive: 276000, basic: 217000 },
      '7-8': { premiere: 520000, executive: 398000, basic: 314000 },
      '9-10': { premiere: 640000, executive: 489000, basic: 386000 },
      '11-15': { premiere: 799000, executive: 612000, basic: 482000 },
      '16-20': { premiere: 999000, executive: 765000, basic: 603000 },
      '21-25': { premiere: 1119000, executive: 856000, basic: 675000 },
      '26-31': { premiere: 1279000, executive: 978000, basic: 771000 },
    },
    apac: {
      '1-4': { premiere: 180000, executive: 138000, basic: 109000 },
      '5-6': { premiere: 270000, executive: 207000, basic: 163000 },
      '7-8': { premiere: 390000, executive: 298000, basic: 235000 },
      '9-10': { premiere: 480000, executive: 367000, basic: 290000 },
      '11-15': { premiere: 600000, executive: 459000, basic: 362000 },
      '16-20': { premiere: 750000, executive: 574000, basic: 452000 },
      '21-25': { premiere: 839000, executive: 642000, basic: 506000 },
      '26-31': { premiere: 959000, executive: 734000, basic: 579000 },
    },
    asean: {
      '1-4': { standard: 77000 },
      '5-6': { standard: 116000 },
      '7-8': { standard: 167000 },
      '9-10': { standard: 206000 },
      '11-15': { standard: 257000 },
      '16-20': { standard: 321000 },
      '21-25': { standard: 360000 },
      '26-31': { standard: 411000 },
    },
    domestic: {
      '1-4': { gold: 53000, silver: 27000 },
      '5-6': { gold: 79000, silver: 40000 },
      '7-8': { gold: 114000, silver: 57000 },
      '9-10': { gold: 140000, silver: 70000 },
      '11-15': { gold: 175000, silver: 88000 },
      '16-20': { gold: 219000, silver: 110000 },
      '21-25': { gold: 245000, silver: 123000 },
      '26-31': { gold: 280000, silver: 140000 },
    },
  },
  duoPlus: {
    worldwide: {
      '1-4': { premiere: 198000, executive: 152000, basic: 120000 },
      '5-6': { premiere: 297000, executive: 228000, basic: 179000 },
      '7-8': { premiere: 429000, executive: 329000, basic: 259000 },
      '9-10': { premiere: 528000, executive: 404000, basic: 319000 },
      '11-15': { premiere: 660000, executive: 505000, basic: 398000 },
      '16-20': { premiere: 825000, executive: 631000, basic: 497000 },
      '21-25': { premiere: 923000, executive: 707000, basic: 557000 },
      '26-31': { premiere: 1055000, executive: 808000, basic: 637000 },
    },
    worldwide_excl: {
      '1-4': { premiere: 181000, executive: 138000, basic: 109000 },
      '5-6': { premiere: 271000, executive: 207000, basic: 163000 },
      '7-8': { premiere: 391000, executive: 299000, basic: 235000 },
      '9-10': { premiere: 481000, executive: 368000, basic: 290000 },
      '11-15': { premiere: 601000, executive: 460000, basic: 362000 },
      '16-20': { premiere: 751000, executive: 574000, basic: 452000 },
      '21-25': { premiere: 841000, executive: 643000, basic: 507000 },
      '26-31': { premiere: 961000, executive: 735000, basic: 579000 },
    },
    apac: {
      '1-4': { premiere: 136000, executive: 104000, basic: 82000 },
      '5-6': { premiere: 203000, executive: 155000, basic: 123000 },
      '7-8': { premiere: 293000, executive: 224000, basic: 177000 },
      '9-10': { premiere: 361000, executive: 276000, basic: 218000 },
      '11-15': { premiere: 451000, executive: 345000, basic: 272000 },
      '16-20': { premiere: 563000, executive: 431000, basic: 340000 },
      '21-25': { premiere: 631000, executive: 482000, basic: 381000 },
      '26-31': { premiere: 721000, executive: 551000, basic: 435000 },
    },
    asean: {
      '1-4': { standard: 58000 },
      '5-6': { standard: 87000 },
      '7-8': { standard: 126000 },
      '9-10': { standard: 155000 },
      '11-15': { standard: 193000 },
      '16-20': { standard: 241000 },
      '21-25': { standard: 270000 },
      '26-31': { standard: 309000 },
    },
    domestic: {
      '1-4': { gold: 40000, silver: 20000 },
      '5-6': { gold: 60000, silver: 30000 },
      '7-8': { gold: 86000, silver: 43000 },
      '9-10': { gold: 106000, silver: 53000 },
      '11-15': { gold: 132000, silver: 67000 },
      '16-20': { gold: 165000, silver: 83000 },
      '21-25': { gold: 184000, silver: 93000 },
      '26-31': { gold: 211000, silver: 106000 },
    },
  },
  family: {
    worldwide: {
      '1-4': { premiere: 462000, executive: 354000, basic: 279000 },
      '5-6': { premiere: 693000, executive: 530000, basic: 418000 },
      '7-8': { premiere: 1000000, executive: 766000, basic: 603000 },
      '9-10': { premiere: 1231000, executive: 943000, basic: 743000 },
      '11-15': { premiere: 1539000, executive: 1178000, basic: 928000 },
      '16-20': { premiere: 1923000, executive: 1473000, basic: 1160000 },
      '21-25': { premiere: 2154000, executive: 1649000, basic: 1299000 },
      '26-31': { premiere: 2462000, executive: 1885000, basic: 1485000 },
    },
    worldwide_excl: {
      '1-4': { premiere: 420000, executive: 322000, basic: 254000 },
      '5-6': { premiere: 630000, executive: 482000, basic: 380000 },
      '7-8': { premiere: 909000, executive: 697000, basic: 549000 },
      '9-10': { premiere: 1119000, executive: 857000, basic: 675000 },
      '11-15': { premiere: 1399000, executive: 1072000, basic: 844000 },
      '16-20': { premiere: 1748000, executive: 1339000, basic: 1055000 },
      '21-25': { premiere: 1958000, executive: 1500000, basic: 1181000 },
      '26-31': { premiere: 2238000, executive: 1714000, basic: 1350000 },
    },
    apac: {
      '1-4': { premiere: 316000, executive: 241000, basic: 191000 },
      '5-6': { premiere: 473000, executive: 362000, basic: 286000 },
      '7-8': { premiere: 683000, executive: 523000, basic: 412000 },
      '9-10': { premiere: 841000, executive: 643000, basic: 507000 },
      '11-15': { premiere: 1051000, executive: 804000, basic: 634000 },
      '16-20': { premiere: 1313000, executive: 1005000, basic: 792000 },
      '21-25': { premiere: 1471000, executive: 1125000, basic: 887000 },
      '26-31': { premiere: 1681000, executive: 1286000, basic: 1014000 },
    },
    asean: {
      '1-4': { standard: 135000 },
      '5-6': { standard: 203000 },
      '7-8': { standard: 293000 },
      '9-10': { standard: 360000 },
      '11-15': { standard: 450000 },
      '16-20': { standard: 563000 },
      '21-25': { standard: 630000 },
      '26-31': { standard: 720000 },
    },
    domestic: {
      '1-4': { gold: 92000, silver: 47000 },
      '5-6': { gold: 138000, silver: 70000 },
      '7-8': { gold: 200000, silver: 101000 },
      '9-10': { gold: 246000, silver: 124000 },
      '11-15': { gold: 307000, silver: 155000 },
      '16-20': { gold: 383000, silver: 193000 },
      '21-25': { gold: 429000, silver: 216000 },
      '26-31': { gold: 491000, silver: 247000 },
    },
  },
};

export function getPremium(passengerType, region, durationKey, plan) {
  return P[passengerType]?.[region]?.[durationKey]?.[plan];
}

// ── Benefit data (key metrics per plan per benefit region) ──

const B = {
  international: {
    premiere: {
      medicalExpenses: 2500000000,
      evacuation: 'Actual Cost',
      hospitalDaily: '750,000/day, max 22,250,000',
      followUpTreatment: 25000000,
      tripCancellation: 65000000,
      earlyReturn: 45000000,
      travelDelay: '1,000,000/4hr, max 4,000,000',
      missedConnection: 10000000,
      baggageLoss: 30000000,
      baggageDelay: '1,000,000/4hr, max 3,000,000',
      lostDocuments: 10000000,
      personalAccident: 1500000000,
      personalLiability: 2500000000,
    },
    executive: {
      medicalExpenses: 1000000000,
      evacuation: 'Actual Cost',
      hospitalDaily: '500,000/day, max 15,000,000',
      followUpTreatment: 25000000,
      tripCancellation: 50000000,
      earlyReturn: 35000000,
      travelDelay: '750,000/4hr, max 3,000,000',
      missedConnection: 7500000,
      baggageLoss: 25000000,
      baggageDelay: '750,000/4hr, max 2,250,000',
      lostDocuments: 7500000,
      personalAccident: 1250000000,
      personalLiability: 1500000000,
    },
    basic: {
      medicalExpenses: 700000000,
      evacuation: 'Actual Cost',
      hospitalDaily: '500,000/day, max 5,000,000',
      followUpTreatment: 20000000,
      tripCancellation: 35000000,
      earlyReturn: 15000000,
      travelDelay: '500,000/4hr, max 2,000,000',
      missedConnection: 5000000,
      baggageLoss: 15000000,
      baggageDelay: '500,000/4hr, max 1,500,000',
      lostDocuments: 5000000,
      personalAccident: 500000000,
      personalLiability: 1000000000,
    },
  },
  asean: {
    standard: {
      medicalExpenses: 350000000,
      evacuation: 'Actual Cost',
      hospitalDaily: '500,000/day, max 5,000,000',
      followUpTreatment: 20000000,
      tripCancellation: 15000000,
      earlyReturn: 15000000,
      travelDelay: '500,000/4hr, max 1,500,000',
      missedConnection: 5000000,
      baggageLoss: 12000000,
      baggageDelay: '500,000/4hr, max 1,000,000',
      lostDocuments: 5000000,
      personalAccident: 350000000,
      personalLiability: 1000000000,
    },
  },
  domestic: {
    gold: {
      medicalExpenses: 150000000,
      medicalIllness: 10000000,
      evacuation: 150000000,
      tripCancellation: 5000000,
      travelDelay: '250,000/4hr, max 1,000,000',
      baggageLoss: 5000000,
      baggageDelay: '250,000/4hr, max 1,000,000',
      personalAccident: 200000000,
      personalLiability: 50000000,
    },
    silver: {
      medicalExpenses: 75000000,
      medicalIllness: 5000000,
      evacuation: 75000000,
      tripCancellation: 2500000,
      travelDelay: '250,000/4hr, max 500,000',
      baggageLoss: 2500000,
      baggageDelay: '250,000/4hr, max 500,000',
      personalAccident: 100000000,
      personalLiability: 25000000,
    },
  },
};

export function getBenefits(region, plan) {
  const benefitRegion = ['worldwide', 'worldwide_excl', 'apac'].includes(region) ? 'international' : region;
  const planKey = region === 'asean' ? 'standard' : plan;
  return B[benefitRegion]?.[planKey];
}

function buildBenefitDetails(b, region) {
  if (!b) return [];
  const fmt = (v) => typeof v === 'number' ? formatRupiah(v) : `Rp ${v}`;

  if (region === 'domestic') {
    return [
      { category: '🏥 Medical & Emergency', items: [
        { name: 'Medical (Accident)', value: fmt(b.medicalExpenses) },
        { name: 'Medical (Illness)', value: fmt(b.medicalIllness) },
        { name: 'Emergency Evacuation', value: fmt(b.evacuation) },
      ]},
      { category: '✈️ Trip Protection', items: [
        { name: 'Trip Cancellation', value: fmt(b.tripCancellation) },
        { name: 'Travel Delay', value: `Rp ${b.travelDelay}` },
      ]},
      { category: '🧳 Baggage', items: [
        { name: 'Baggage & Belongings', value: fmt(b.baggageLoss) },
        { name: 'Baggage Delay', value: `Rp ${b.baggageDelay}` },
      ]},
      { category: '🛡️ Personal Protection', items: [
        { name: 'Personal Accident', value: fmt(b.personalAccident) },
        { name: 'Personal Liability', value: fmt(b.personalLiability) },
      ]},
    ];
  }

  return [
    { category: '🏥 Medical & Emergency', items: [
      { name: 'Medical Expenses', value: fmt(b.medicalExpenses) },
      { name: 'Emergency Evacuation', value: b.evacuation },
      { name: 'Hospital Daily Benefit', value: `Rp ${b.hospitalDaily}` },
      { name: 'Follow-up Treatment', value: fmt(b.followUpTreatment) },
    ]},
    { category: '✈️ Trip Protection', items: [
      { name: 'Trip Cancellation', value: fmt(b.tripCancellation) },
      { name: 'Early Return Home', value: fmt(b.earlyReturn) },
      { name: 'Travel Delay', value: `Rp ${b.travelDelay}` },
      { name: 'Missed Connection', value: fmt(b.missedConnection) },
    ]},
    { category: '🧳 Baggage & Belongings', items: [
      { name: 'Baggage & Personal Belongings', value: fmt(b.baggageLoss) },
      { name: 'Baggage Delay', value: `Rp ${b.baggageDelay}` },
      { name: 'Lost Travel Documents', value: fmt(b.lostDocuments) },
    ]},
    { category: '🛡️ Personal Protection', items: [
      { name: 'Personal Accident', value: fmt(b.personalAccident) },
      { name: 'Personal Liability', value: fmt(b.personalLiability) },
    ]},
  ];
}

export function getBenefitDetails(region, plan) {
  return buildBenefitDetails(getBenefits(region, plan), region);
}

// ── Destination mapping ──

const DESTINATION_MAP = {
  'bali': 'domestic', 'jakarta': 'domestic', 'surabaya': 'domestic', 'yogyakarta': 'domestic',
  'bandung': 'domestic', 'medan': 'domestic', 'makassar': 'domestic', 'lombok': 'domestic',
  'malang': 'domestic', 'semarang': 'domestic', 'solo': 'domestic', 'manado': 'domestic',
  'balikpapan': 'domestic', 'batam': 'domestic', 'labuan bajo': 'domestic', 'raja ampat': 'domestic',
  'komodo': 'domestic', 'flores': 'domestic', 'sulawesi': 'domestic', 'kalimantan': 'domestic',
  'papua': 'domestic', 'sumatra': 'domestic', 'aceh': 'domestic', 'palembang': 'domestic',

  'singapore': 'asean', 'singapura': 'asean', 'malaysia': 'asean', 'kuala lumpur': 'asean',
  'thailand': 'asean', 'bangkok': 'asean', 'phuket': 'asean', 'chiang mai': 'asean',
  'vietnam': 'asean', 'ho chi minh': 'asean', 'hanoi': 'asean', 'da nang': 'asean',
  'philippines': 'asean', 'filipina': 'asean', 'manila': 'asean', 'cebu': 'asean',
  'cambodia': 'asean', 'kamboja': 'asean', 'phnom penh': 'asean', 'siem reap': 'asean',
  'myanmar': 'asean', 'laos': 'asean', 'brunei': 'asean',

  'japan': 'apac', 'jepang': 'apac', 'tokyo': 'apac', 'osaka': 'apac', 'kyoto': 'apac',
  'south korea': 'apac', 'korea': 'apac', 'korea selatan': 'apac', 'seoul': 'apac', 'busan': 'apac',
  'china': 'apac', 'tiongkok': 'apac', 'beijing': 'apac', 'shanghai': 'apac',
  'hong kong': 'apac', 'hongkong': 'apac', 'taiwan': 'apac', 'taipei': 'apac',
  'australia': 'apac', 'sydney': 'apac', 'melbourne': 'apac', 'perth': 'apac',
  'new zealand': 'apac', 'selandia baru': 'apac', 'auckland': 'apac',
  'india': 'apac', 'mumbai': 'apac', 'delhi': 'apac', 'maldives': 'apac', 'maladewa': 'apac',
  'nepal': 'apac', 'sri lanka': 'apac', 'fiji': 'apac', 'mongolia': 'apac',
  'pakistan': 'apac', 'bangladesh': 'apac', 'bhutan': 'apac',
  'saudi arabia': 'apac', 'saudi': 'apac', 'makkah': 'apac', 'madinah': 'apac',
  'jeddah': 'apac', 'riyadh': 'apac',

  'united states': 'worldwide', 'usa': 'worldwide', 'amerika': 'worldwide', 'america': 'worldwide',
  'new york': 'worldwide', 'los angeles': 'worldwide', 'san francisco': 'worldwide',
  'hawaii': 'worldwide', 'canada': 'worldwide', 'kanada': 'worldwide',
  'toronto': 'worldwide', 'vancouver': 'worldwide',

  'united kingdom': 'worldwide_excl', 'uk': 'worldwide_excl', 'inggris': 'worldwide_excl',
  'london': 'worldwide_excl', 'england': 'worldwide_excl',
  'france': 'worldwide_excl', 'perancis': 'worldwide_excl', 'paris': 'worldwide_excl',
  'germany': 'worldwide_excl', 'jerman': 'worldwide_excl', 'berlin': 'worldwide_excl', 'munich': 'worldwide_excl',
  'italy': 'worldwide_excl', 'italia': 'worldwide_excl', 'rome': 'worldwide_excl', 'milan': 'worldwide_excl',
  'spain': 'worldwide_excl', 'spanyol': 'worldwide_excl', 'barcelona': 'worldwide_excl', 'madrid': 'worldwide_excl',
  'netherlands': 'worldwide_excl', 'belanda': 'worldwide_excl', 'amsterdam': 'worldwide_excl',
  'switzerland': 'worldwide_excl', 'swiss': 'worldwide_excl', 'zurich city': 'worldwide_excl', 'geneva': 'worldwide_excl',
  'turkey': 'worldwide_excl', 'turki': 'worldwide_excl', 'istanbul': 'worldwide_excl',
  'europe': 'worldwide_excl', 'eropa': 'worldwide_excl',
  'greece': 'worldwide_excl', 'yunani': 'worldwide_excl', 'athens': 'worldwide_excl', 'santorini': 'worldwide_excl',
  'portugal': 'worldwide_excl', 'lisbon': 'worldwide_excl',
  'norway': 'worldwide_excl', 'sweden': 'worldwide_excl', 'denmark': 'worldwide_excl',
  'finland': 'worldwide_excl', 'iceland': 'worldwide_excl',
  'austria': 'worldwide_excl', 'vienna': 'worldwide_excl',
  'czech': 'worldwide_excl', 'prague': 'worldwide_excl',
  'hungary': 'worldwide_excl', 'budapest': 'worldwide_excl',
  'poland': 'worldwide_excl', 'croatia': 'worldwide_excl', 'romania': 'worldwide_excl',
  'brazil': 'worldwide_excl', 'brasil': 'worldwide_excl',
  'argentina': 'worldwide_excl', 'chile': 'worldwide_excl', 'mexico': 'worldwide_excl', 'meksiko': 'worldwide_excl',
  'colombia': 'worldwide_excl', 'peru': 'worldwide_excl',
  'egypt': 'worldwide_excl', 'mesir': 'worldwide_excl',
  'south africa': 'worldwide_excl', 'afrika selatan': 'worldwide_excl',
  'morocco': 'worldwide_excl', 'maroko': 'worldwide_excl',
  'kenya': 'worldwide_excl', 'tanzania': 'worldwide_excl',
  'uae': 'worldwide_excl', 'dubai': 'worldwide_excl', 'abu dhabi': 'worldwide_excl',
  'qatar': 'worldwide_excl', 'doha': 'worldwide_excl',
  'israel': 'worldwide_excl', 'jordan': 'worldwide_excl',
  'russia': 'worldwide_excl', 'rusia': 'worldwide_excl',
  'ireland': 'worldwide_excl', 'dublin': 'worldwide_excl',
  'belgium': 'worldwide_excl', 'belgia': 'worldwide_excl',
  'scotland': 'worldwide_excl', 'edinburgh': 'worldwide_excl',
};

export function mapDestination(input) {
  const lower = input.toLowerCase().trim();
  if (DESTINATION_MAP[lower]) return { region: DESTINATION_MAP[lower], matched: true };
  for (const [key, region] of Object.entries(DESTINATION_MAP)) {
    if (lower.includes(key) || key.includes(lower)) return { region, matched: true };
  }
  return { region: null, matched: false };
}

// ── Date parsing ──

export function parseDate(str) {
  if (!str) return null;
  const cleaned = str.trim();
  const ddmmyyyy = cleaned.match(/^(\d{1,2})[/\-.](\d{1,2})[/\-.](\d{4})$/);
  if (ddmmyyyy) {
    const d = new Date(parseInt(ddmmyyyy[3]), parseInt(ddmmyyyy[2]) - 1, parseInt(ddmmyyyy[1]));
    if (!isNaN(d.getTime())) return d;
  }
  const d = new Date(cleaned);
  if (!isNaN(d.getTime())) return d;
  return null;
}

export function calculateDays(departure, arrival) {
  return Math.ceil((arrival.getTime() - departure.getTime()) / (1000 * 60 * 60 * 24));
}

export function getDurationKey(days) {
  if (days <= 4) return '1-4';
  if (days <= 6) return '5-6';
  if (days <= 8) return '7-8';
  if (days <= 10) return '9-10';
  if (days <= 15) return '11-15';
  if (days <= 20) return '16-20';
  if (days <= 25) return '21-25';
  return '26-31';
}

export function formatDate(d) {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

// ── Insurer support (Sompo / Tugu with 20% lower benefits) ──

export const INSURER_INFO = {
  zurich: { name: 'Zurich Insurance', short: 'Zurich', emoji: '🏦', color: '#003781' },
  sompo: { name: 'Sompo Insurance', short: 'Sompo', emoji: '🔴', color: '#C8102E' },
  tugu: { name: 'Tugu Insurance', short: 'Tugu', emoji: '🟢', color: '#006838' },
};

export function getInsurerPremium(passengerType, region, durationKey, plan, insurer = 'zurich') {
  const base = getPremium(passengerType, region, durationKey, plan);
  if (!base) return null;
  if (insurer === 'zurich') return base;
  return Math.round(base * 0.88);
}

export function getInsurerBenefits(region, plan, insurer = 'zurich') {
  const base = getBenefits(region, plan);
  if (!base || insurer === 'zurich') return base;
  const scaled = {};
  for (const [key, value] of Object.entries(base)) {
    scaled[key] = typeof value === 'number' ? Math.round(value * 0.8) : value;
  }
  return scaled;
}

export function getInsurerBenefitDetails(region, plan, insurer = 'zurich') {
  return buildBenefitDetails(getInsurerBenefits(region, plan, insurer), region);
}

export function getInsurerPlanName(plan, insurer) {
  const base = PLAN_INFO[plan];
  if (!base) return plan;
  if (insurer === 'zurich') return base.name;
  const short = INSURER_INFO[insurer]?.short || insurer;
  const tierName = base.name.replace('Zurich ', '');
  return `${short} ${tierName}`;
}
