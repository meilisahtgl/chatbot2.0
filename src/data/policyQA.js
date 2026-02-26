/**
 * Zurich Travel Insurance – Policy Wording Q&A Knowledge Base
 * Sourced from policy_wording_zurich.md
 */

export const POLICY_TOPICS = [
  { label: '✈️ Trip Cancellation', key: 'trip_cancellation' },
  { label: '🏥 Medical & Emergency', key: 'medical' },
  { label: '⏱ Flight Delay & Missed Connection', key: 'travel_delay' },
  { label: '🎒 Baggage & Belongings', key: 'baggage' },
  { label: '⚠️ Personal Accident', key: 'personal_accident' },
  { label: "🚫 What's Not Covered", key: 'exclusions' },
  { label: '🦠 Covid-19 & Add-ons', key: 'optional' },
  { label: '📝 How to Claim', key: 'claims' },
  { label: '📋 Policy Types & Eligibility', key: 'policy_types' },
];

const QA = [
  // ─── SECTION A: TRIP CANCELLATION ───────────────────────────────────────────
  {
    keys: ['trip cancellation', 'cancel trip', 'cancellation', 'cancel my trip', 'cancel travel', 'cancel flight', 'unable to travel', 'forced to cancel', 'alter', 'alteration', 'trip alteration'],
    topic: 'trip_cancellation',
    answer: `**✈️ Trip Cancellation & Alteration (Section A)**

Zurich covers loss of deposits and prepaid travel/accommodation costs if you're **forced to cancel or alter your trip before departure** due to:

✅ **What's Covered:**
• Death or serious medical condition of you, a family member, travel companion, business partner, or the person you planned to stay with
• Unforeseen witness summons from court
• Unexpected strike, riot, or civil disturbance affecting pre-booked transport
• Natural disaster or extreme weather at your departure point or destination
• Police requiring you to stay after burglary, fire, or natural disaster at your home or business

📅 **Timing Rules:**
• Causes 1–2 above: must occur within **30 calendar days** before departure
• Causes 3–5 above: must occur within **7 calendar days** before departure

❌ **Not Covered:**
• Changing your mind or voluntary changes
• Pre-existing medical conditions (unless declared and accepted)
• Pregnancy and childbirth
• Cancellation because of visa issues (unless optional Visa Protection is added)
• Cancellations where the reason was known before you bought the policy`,
  },

  // ─── SECTION B: MEDICAL ─────────────────────────────────────────────────────
  {
    keys: ['medical', 'hospital', 'sick', 'illness', 'injury', 'doctor', 'treatment', 'emergency', 'evacuation', 'repatriat', 'compassionate visit', 'hospital daily', 'follow-up', 'follow up treatment', 'phone charges', 'emergency call'],
    topic: 'medical',
    answer: `**🏥 Medical & Emergency Expenses (Section B)**

Zurich covers unexpected medical costs during your trip, including:

✅ **What's Covered:**
• Emergency medical treatment (illness or injury during the trip)
• Emergency medical evacuation to the nearest suitable hospital
• Repatriation to Indonesia for further treatment
• Compassionate visit — travel & accommodation for one family member to visit you if hospitalized abroad
• Return of children — extra travel costs to send your children home if you're hospitalized
• Hospital daily benefit — fixed daily amount while hospitalized abroad
• Emergency telephone charges for urgent calls to Zurich Assist, family, or doctors
• Follow-up treatment in Indonesia for conditions first treated during the trip

⚙️ **Important Conditions:**
• You **must contact Zurich Assist** before being admitted as an inpatient or arranging evacuation
• All expenses must be medically necessary and reasonable

❌ **Not Covered:**
• Pre-existing conditions (unless declared and accepted)
• Routine check-ups, preventive care, or cosmetic surgery
• Pregnancy and childbirth (except acute complications)
• Treatment due to alcohol or drug use
• Mental illness
• Travel against medical advice`,
  },

  // ─── SECTION C: TRAVEL DELAY ────────────────────────────────────────────────
  {
    keys: ['flight delay', 'travel delay', 'delay', 'missed connection', 'missed flight', 'divert', 'diverted', 'overbooked', 'overbooking', 'denied boarding', 'curtailment', 'curtail', 'cut short', 'early return', 'extra hotel', 'extra accommodation'],
    topic: 'travel_delay',
    answer: `**⏱ Travel & Associated Expenses (Section C)**

Zurich covers extra costs caused by unexpected travel disruptions.

✅ **What's Covered:**
• **Trip Curtailment** — costs to return home earlier than planned due to a covered reason (e.g., death or serious illness of a family member)
• **Travel Delay Allowance** — fixed amount per delay period beyond the minimum hours
• **Extra Hotel Accommodation** — additional hotel costs caused by delay
• **Extra Transportation** — additional travel costs to continue your trip after delay
• **Missed Flight Connection** — costs from missing an onward connection due to a late incoming carrier
• **Overbooked Flight** — extra travel/accommodation if you're denied boarding due to overbooking
• **Flight Diversion** — extra accommodation and meal costs if your flight is diverted

❌ **Not Covered:**
• Failing to check in or arrive at departure on time
• Voluntary changes or rescheduling
• Delays not documented by the carrier or authority
• Strikes that were announced before you bought the policy
• Delays shorter than the minimum period stated in the policy
• Costs recoverable from another source (e.g., airline compensation)`,
  },

  // ─── SECTION D: BAGGAGE ─────────────────────────────────────────────────────
  {
    keys: ['baggage', 'luggage', 'bag', 'lost bag', 'stolen bag', 'baggage delay', 'personal belonging', 'passport', 'travel document', 'money', 'cash', 'credit card', 'wallet', 'valuables', 'clothing'],
    topic: 'baggage',
    answer: `**🎒 Baggage & Personal Belongings (Section D)**

Zurich covers loss, theft, damage, or delay of your baggage and personal items.

✅ **What's Covered:**
• **Baggage Delay** — compensation if checked baggage is delayed beyond the minimum hours in your policy
• **Baggage & Personal Belongings** — loss, theft, or accidental damage to personal baggage, clothing, and belongings carried during the trip
• **Personal Money** — loss of cash or traveler's cheques (limits apply)
• **Travel Documents & Payment Cards** — loss of passport, visa, tickets, credit/debit cards

⚙️ **Important Conditions:**
• Report loss or theft to police within **24 hours** and get a written report
• Report to the carrier or authority and get written confirmation
• Keep proof of ownership (receipts) for valuables
• Limits apply per item, per category, and in total

❌ **Not Covered:**
• Loss not reported to police or carrier and not documented
• Leaving items unattended (carelessness)
• Mechanical/electrical breakdown or wear and tear
• Valuables left in checked baggage
• Items confiscated by customs or authorities
• Sports equipment while in use`,
  },

  // ─── SECTION E: PERSONAL ACCIDENT ───────────────────────────────────────────
  {
    keys: ['personal accident', 'accidental death', 'death', 'disability', 'permanent disability', 'loss of limb', 'loss of sight', 'lump sum', 'accident benefit', 'pa cover'],
    topic: 'personal_accident',
    answer: `**⚠️ Personal Accident (Section E)**

Zurich pays a lump sum if you suffer death or permanent disability due to an accident during your trip.

✅ **What's Covered:**
• **Death** caused solely and directly by an accident during the trip
• **Permanent Total Disablement** — when you can no longer engage in any occupation
• **Loss of Limb or Sight** — permanent loss as defined in the policy wording

⚙️ **Important Conditions:**
• Death or disability must occur within **12 months** of the accident
• The accident must occur during the period of insurance and outside your home country (unless specified)
• Medical evidence and proof required

❌ **Not Covered:**
• Participation in dangerous sports (unless optional Adventure Activities cover is purchased)
• Self-inflicted injury or suicide
• War, invasion, or terrorism (unless specifically covered)
• Under the influence of alcohol or drugs
• Sickness or disease (unless direct result of accidental injury)
• Natural death or pre-existing disability`,
  },

  // ─── SECTION F: REPATRIATION OF REMAINS ────────────────────────────────────
  {
    keys: ['repatriation of remains', 'mortal remains', 'death abroad', 'funeral', 'burial', 'cremation', 'return body', 'compassionate death'],
    topic: 'repatriation',
    answer: `**⚰️ Repatriation of Mortal Remains (Section F)**

Zurich covers the costs to return your remains to Indonesia if you pass away during your trip.

✅ **What's Covered:**
• Reasonable costs to return your body to Indonesia
• Local burial or cremation abroad (as an alternative to repatriation)
• **Compassionate Death Visit** — cost for one family member to travel to accompany the remains or attend a local funeral

⚙️ **Important Conditions:**
• Zurich Assist must be contacted and must arrange or approve repatriation or local burial
• Reasonable and necessary costs only
• Proof required (death certificate, invoices)

❌ **Not Covered:**
• Death from suicide or self-inflicted injury
• Death from pre-existing medical conditions
• Death from hazardous activities (unless covered)
• Costs recoverable from another source (airline, government)
• Expenses not approved by Zurich Assist`,
  },

  // ─── SECTION G: OTHER BENEFITS ──────────────────────────────────────────────
  {
    keys: ['personal liability', 'liability', 'legal expense', 'legal fees', 'lawsuit', 'home contents', 'home burglary', 'hijack', 'rental car', 'rental vehicle', 'golf', 'golf equipment', 'terrorism', 'recreational sport', 'credit card fraud', 'fraudulent'],
    topic: 'other_benefits',
    answer: `**🎁 Other Benefits (Section G)**

Depending on your plan, Zurich may also cover:

✅ **Personal Liability** — if you accidentally cause bodily injury or property damage to a third party
✅ **Legal Expenses** — costs to pursue or defend legal action related to your trip
✅ **Loss of Home Contents** — theft or burglary at your primary home in Indonesia while you're abroad
✅ **Hijack Allowance** — daily amount if the public transport you're on is hijacked
✅ **Rental Vehicle Excess** — excess you must pay under a rental vehicle damage/theft policy
✅ **Terrorism Cover** — specified benefits if a terrorism event causes a covered claim
✅ **Recreational Sports** — cover for certain non-professional sports activities
✅ **Fraudulent Use of Credit Cards** — financial loss from theft and fraudulent card use
✅ **Golf Benefit** — lost/damaged golf equipment or prepaid green fees

❌ **Not Covered:**
• Intentional or illegal acts
• Liability to family members
• Professional sports participation
• Damage to property you own, use, or control`,
  },

  // ─── GENERAL EXCLUSIONS ─────────────────────────────────────────────────────
  {
    keys: ['exclusion', 'not covered', 'excluded', 'what is not covered', 'general exclusion', 'general exclusions', 'what doesnt cover', "what doesn't cover"],
    topic: 'exclusions',
    answer: `**🚫 General Exclusions — What Zurich Travel Insurance Does NOT Cover**

These apply across all sections:

❌ Pre-existing medical conditions (unless declared and accepted)
❌ War, invasion, or acts of foreign enemy (except covered terrorism)
❌ Suicide, self-injury, or mental disorder
❌ Pregnancy and childbirth (except listed complications)
❌ Alcohol or drug-related incidents
❌ Professional sports or racing
❌ Dangerous activities (unless optional Adventure Activities cover is purchased)
❌ Travelling against medical advice
❌ Losses already recoverable from another source (airline, government, etc.)
❌ Fraud, criminal, or intentional acts
❌ Nuclear, biological, or chemical exposure

> 💡 Many exclusions can be addressed with optional add-ons such as Adventure Activities, Winter Sports, Covid-19 Protection, or Visa Protection.`,
  },

  // ─── PRE-EXISTING CONDITIONS ────────────────────────────────────────────────
  {
    keys: ['pre-existing', 'pre existing', 'existing condition', 'chronic', 'diabetes', 'heart condition', 'asthma', 'declared condition', 'existing illness'],
    topic: 'exclusions',
    answer: `**🩺 Pre-Existing Medical Conditions**

Pre-existing medical conditions are **generally not covered** under Zurich Travel Insurance unless they have been **declared and accepted** by Zurich at the time of purchase.

❌ Claims related to undeclared pre-existing conditions will typically be declined — this applies to:
• Trip cancellation due to a flare-up of an existing condition
• Medical expenses arising from the pre-existing condition
• Any other section where the cause relates to a known condition

💡 **Tip:** Always declare all existing medical conditions when purchasing your policy. Zurich will assess and may offer cover with or without an additional premium.`,
  },

  // ─── PREGNANCY ──────────────────────────────────────────────────────────────
  {
    keys: ['pregnant', 'pregnancy', 'childbirth', 'maternity', 'prenatal'],
    topic: 'exclusions',
    answer: `**🤰 Pregnancy & Childbirth**

Pregnancy and childbirth are **generally excluded** from Zurich Travel Insurance.

❌ What is NOT covered:
• Routine prenatal check-ups
• Normal childbirth costs
• Voluntary pregnancy-related travel changes

✅ **Exception — what may be covered:**
• Acute and unexpected **pregnancy complications** that require emergency medical treatment (subject to policy terms and benefit limits)

💡 If you are pregnant and planning to travel, we recommend speaking with your insurer directly to understand what limited cover may apply.`,
  },

  // ─── SPORTS & ADVENTURE ─────────────────────────────────────────────────────
  {
    keys: ['sport', 'adventure', 'skiing', 'snowboard', 'winter sport', 'scuba', 'diving', 'climbing', 'bungee', 'extreme sport', 'surfing', 'rafting', 'dangerous activity', 'adventure activity', 'recreational'],
    topic: 'optional',
    answer: `**🏄 Sports & Adventure Activities**

Standard Zurich Travel Insurance covers **recreational (non-professional) sports** under Section G.

For more extreme or adventure activities, **optional add-ons** are available:

✅ **Winter Sports Add-on:**
• Medical and equipment cover while skiing or snowboarding (non-professional)

✅ **Adventure Activities Add-on:**
• Cover for listed adventure sports such as scuba diving, rock climbing, white-water rafting, bungee jumping, etc. (non-professional)

❌ **Standard policy does NOT cover:**
• Professional sports participation
• Racing (other than on foot)
• Dangerous activities without the relevant optional cover

💡 Add these optional covers at the time of purchase to make sure your activities are protected.`,
  },

  // ─── COVID-19 ───────────────────────────────────────────────────────────────
  {
    keys: ['covid', 'covid-19', 'coronavirus', 'pandemic', 'quarantine', 'positive test'],
    topic: 'optional',
    answer: `**🦠 Covid-19 Protection (Optional Add-on)**

Covid-19 is **not included** in the standard Zurich Travel Insurance policy.

You can purchase the **Covid-19 Protection add-on** which covers:

✅ Trip cancellation if you test positive for Covid-19 before departure
✅ Trip curtailment if you test positive during the trip
✅ Emergency medical expenses if hospitalized due to Covid-19 while abroad

⚙️ Subject to specific terms and conditions — a positive test result or official diagnosis is typically required.

💡 This add-on must be purchased when you buy your policy.`,
  },

  // ─── OPTIONAL ADD-ONS ───────────────────────────────────────────────────────
  {
    keys: ['optional', 'add-on', 'addon', 'extra cover', 'additional cover', 'cruise', 'visa protection', 'visa refusal', 'missed event', 'business travel', 'business trip', 'work trip', 'laptop', 'business equipment'],
    topic: 'optional',
    answer: `**➕ Optional Add-on Covers (Zurich Travel Insurance)**

These optional benefits can be purchased alongside your standard policy:

🎿 **Winter Sports** — medical & equipment cover for skiing/snowboarding
🚢 **Cruise Cover** — missed port departure, cabin confinement, cruise cancellation
🧗 **Adventure Activities** — cover for listed adventure sports (non-professional)
🛂 **Visa Protection** — trip cancellation due to visa refusal (proof required)
💼 **Business Travel** — lost/damaged business documents, equipment, and replacement staff costs
🦠 **Covid-19 Protection** — cancellation, curtailment, or medical expenses related to Covid-19
🎫 **Missed Event** — loss of prepaid event tickets due to trip interruption

💡 All add-ons have their own conditions and exclusions. They must be selected when purchasing the policy.`,
  },

  // ─── CLAIMS PROCEDURE ───────────────────────────────────────────────────────
  {
    keys: ['claim', 'how to claim', 'file a claim', 'submit claim', 'claims process', 'claims procedure', 'make a claim', 'reimburse', 'reimbursement', 'how do i claim', 'document', 'receipt'],
    topic: 'claims',
    answer: `**📝 How to File a Claim — Zurich Travel Insurance**

If something goes wrong on your trip, here's how to claim:

1️⃣ **Notify Zurich** as soon as possible after the event (within required timeframes)
2️⃣ **Complete and sign** the Zurich Travel Insurance claim form
3️⃣ **Submit supporting documents:**
   • Original receipts, invoices, and proof of purchase
   • Medical certificates or hospital reports (for medical claims)
   • Police report (for loss/theft — must be filed within 24 hours)
   • Written confirmation from carrier (for delay/cancellation)
4️⃣ **Cooperate** in any investigation Zurich may conduct

📌 **Important:**
• Zurich may request an independent medical examination
• Document translations may be required
• Payments are made in Indonesian Rupiah (IDR)
• Claims are subject to policy limits, conditions, and deductibles

🆘 **Emergency:** For medical emergencies, contact **Zurich Assist** before hospitalization or evacuation.`,
  },

  // ─── POLICY TYPES ───────────────────────────────────────────────────────────
  {
    keys: ['annual policy', 'annual plan', 'unlimited trips', 'one way', 'one-way', 'round trip', 'already traveling', 'already departed', 'buy after departure', 'policy type'],
    topic: 'policy_types',
    answer: `**📋 Types of Zurich Travel Insurance Policy**

**Round Trip Policy:**
• Trip starts and ends at your home in Indonesia — the most common type

**One Way Trip Policy:**
• Travel from Indonesia without a return trip

**Already Traveling Policy:**
• Bought after you've already departed (within 3 days of departure)
• Subject to a **72-hour waiting period** and special conditions

**Annual Policy:**
• Unlimited trips per year, with each trip up to 90 or 180 days (depending on the plan)
• ⚠️ Not available if you are aged 70 or above`,
  },

  // ─── ELIGIBILITY / WHO IS COVERED ───────────────────────────────────────────
  {
    keys: ['who is covered', 'eligible', 'eligibility', 'who can buy', 'who can get', 'ktp', 'kitas', 'resident', 'foreigner', 'expat', 'indonesian'],
    topic: 'policy_types',
    answer: `**👥 Who Can Buy Zurich Travel Insurance?**

You are eligible if you:
✅ Are a **resident or worker in Indonesia**, OR
✅ Hold a valid Indonesian ID (**KTP, KITAS, KITAP**, or equivalent)
✅ Your trip must **depart from Indonesia**

**Family Policy:**
• Maximum payout per adult or child: 100% of benefit limit
• Total per trip: up to 200% of the policy limit

**Duo Plus Policy:**
• Each insured person receives up to 100% of the benefit plan

> ⚠️ Some benefits may not apply for domestic trips — check your policy schedule.`,
  },

  // ─── COOLING OFF / REFUND ───────────────────────────────────────────────────
  {
    keys: ['cooling off', 'cooling-off', 'cancel policy', 'refund policy', 'policy refund', 'cancel insurance', 'money back', 'cancel after buying'],
    topic: 'policy_types',
    answer: `**🔄 Cooling-off Period & Policy Cancellation**

**14-day Cooling-off Period:**
• You can cancel your policy within **14 days** of purchase for a **full refund**, provided:
  • No claim has been made
  • Your trip has not yet started
  • No rights under the policy have been exercised

**After the Cooling-off Period:**
• **Annual policies** — a partial refund may apply based on the unused period
• **Non-annual policies** — generally no refund, except if your visa is denied (proof of visa refusal required)`,
  },

  // ─── TERRORISM ──────────────────────────────────────────────────────────────
  {
    keys: ['terrorism', 'terrorist attack', 'bomb', 'war', 'invasion', 'conflict', 'civil war'],
    topic: 'exclusions',
    answer: `**☠️ War & Terrorism**

**War and invasion** are **excluded** from all Zurich Travel Insurance covers.

**Terrorism** has limited coverage:
✅ Section G includes a **Terrorism Cover** benefit — a specified payout if a terrorism event causes a claim under your covered sections
❌ General acts of war, invasion, or civil conflict are excluded across all sections

💡 If you are travelling to regions with elevated risk advisories, check whether your destination affects your coverage and consider the terrorism optional add-on if available.`,
  },

  // ─── AUTOMATIC EXTENSION ────────────────────────────────────────────────────
  {
    keys: ['policy extension', 'extend policy', 'automatic extension', 'trip extended', 'stuck abroad', 'delayed return'],
    topic: 'policy_types',
    answer: `**⏳ Automatic Extension of Policy Period (Section G)**

If your trip is delayed beyond the scheduled end date due to a covered event, Zurich will **automatically extend your policy** at no extra cost:

✅ Extension applies when delay is caused by:
• Illness or injury while abroad
• Delay by carrier or other covered event

The extension continues until you are able to return home safely, subject to policy terms and limits.`,
  },
];

/**
 * Match user text to a policy Q&A entry.
 * Returns { answer, topic } or null.
 */
export function getPolicyAnswer(text) {
  const lower = text.toLowerCase().trim();
  let best = null;
  let bestScore = 0;
  for (const entry of QA) {
    let score = 0;
    for (const kw of entry.keys) {
      if (lower.includes(kw)) score += kw.length; // longer keyword match = higher confidence
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  if (bestScore > 0) return { answer: best.answer, topic: best.topic };
  return null;
}

// Chip labels that should NEVER be treated as policy questions
const CHIP_LABELS = new Set([
  'buy this plan', 'view all benefits', 'see other plans', 'find other insurance',
  'ask a question 📋', 'ask another question 🔍', 'back to menu', 'get a quote 💰',
  'confirm & proceed ✅', 'edit details ✏️', 'qr code 📱', 'virtual account (bca) 🏦',
  'yes, personalize it! ✨', 'no, show me plans',
  'comprehensive coverage', 'budget-friendly', 'medical focus', 'trip protection focus',
  'sompo insurance', 'tugu insurance', 'back to zurich',
  'yes', 'no', 'talk to agent 👤', 'my policy 📄', 'file a claim 🛡️',
]);

/**
 * Detect whether a user message looks like a policy/coverage question.
 * Uses a two-tier system: strong single-word signals + multi-word phrase patterns.
 * Avoids false positives from short chip labels and structured inputs.
 */
export function isPolicyQuestion(text) {
  const lower = text.toLowerCase().trim();

  // Too short to be a real question (unless it's a known keyword like "covid")
  if (lower.length < 5) return false;

  // Exact chip label matches are never policy questions
  if (CHIP_LABELS.has(lower)) return false;

  // Strong single-term signals — unambiguous policy terms
  const strongTerms = [
    'pre-existing', 'pre existing', 'existing condition',
    'exclusion', 'excluded', 'not covered',
    'repatriat', 'mortal remains', 'compassionate visit',
    'evacuation', 'evacuate',
    'cooling-off', 'cooling off',
    'deductible', 'excess',
    'terrorism', 'hijack',
    'policy wording', 'policy terms', 'policy condition',
    'annual policy', 'one-way trip', 'one way trip',
    'winter sport', 'adventure activit',
    'visa protection', 'visa refusal',
    'covid', 'coronavirus', 'pandemic',
    'personal liability', 'legal expense',
    'golf benefit', 'rental vehicle', 'rental car excess',
    'home content', 'loss of home',
    'trip curtail', 'curtailment',
    'overbook', 'overbooking', 'denied boarding',
    'flight divert', 'diversion',
    'hospital daily', 'daily benefit',
    'missed connection', 'missed flight connection',
  ];
  if (strongTerms.some(t => lower.includes(t))) return true;

  // Question-intent phrases — require intent words + domain words together
  const intentWords = [
    'does it cover', 'is it covered', 'will it cover', 'would it cover',
    'can i claim', 'how do i claim', 'how to claim',
    'what is covered', 'what is not covered', 'what does it cover',
    'what if i', 'what if my', 'what happens if', 'what happens when',
    'am i covered', 'are we covered', 'is there cover', 'is there coverage',
    'do you cover', 'do you include', 'does the policy',
    'covered under', 'cover for', 'cover if',
    'how long', 'how much', 'when can i', 'can i get',
    'tell me more about', 'tell me about', 'more about', 'what about',
    'explain', 'details about', 'detail about', 'info about', 'information about',
    'what is', 'what are', 'how does',
  ];
  const domainWords = [
    'medical', 'hospital', 'sick', 'illness', 'injury', 'accident',
    'cancel', 'cancellation', 'trip', 'flight', 'travel',
    'baggage', 'luggage', 'bag', 'passport', 'document',
    'delay', 'late', 'missed',
    'death', 'accident', 'disability',
    'sport', 'skiing', 'diving', 'adventure',
    'pregnant', 'pregnancy', 'childbirth',
    'alcohol', 'drug',
    'war', 'natural disaster', 'earthquake', 'flood',
    'claim', 'reimburse',
    'refund', 'cancel policy',
  ];
  const hasIntent = intentWords.some(w => lower.includes(w));
  const hasDomain = domainWords.some(w => lower.includes(w));
  if (hasIntent && hasDomain) return true;
  if (hasIntent) return true; // intent alone is usually enough

  // Question mark + domain — "my bag was stolen?" or "skiing covered?"
  if (text.includes('?') && hasDomain) return true;

  // Standalone strong domain questions
  const standaloneQuestions = [
    'what is excluded', 'general exclusion', 'what are exclusion',
    'how to file', 'claims procedure', 'claims process',
    'who is covered', 'who can buy', 'who is eligible',
    'is alcohol covered', 'is war covered', 'is terrorism covered',
    'is pregnancy covered', 'is covid covered', 'is sports covered',
    'is skiing covered', 'is diving covered',
    'is pre-existing', 'is death covered',
  ];
  if (standaloneQuestions.some(t => lower.includes(t))) return true;

  return false;
}

/**
 * Generate a concise, conversational assumed answer when the KB has no exact match.
 */
export function generateAssumedAnswer(text) {
  const lower = text.toLowerCase();

  if (lower.includes('medical') || lower.includes('hospital') || lower.includes('doctor') || lower.includes('sick') || lower.includes('illness') || lower.includes('treatment')) {
    return `🏥 Yes, medical expenses are covered! This includes emergency treatment, hospitalization, doctor fees, and ambulance costs overseas. Routine check-ups and pre-existing conditions aren't covered though. The exact limit depends on your plan — Classic, Premier, or Supreme.`;
  }

  if (lower.includes('delay') || lower.includes('late') || lower.includes('flight delay')) {
    return `⏰ If your flight is delayed by 4+ hours due to bad weather, mechanical issues, or strikes, you'll get a cash payout to cover meals and accommodation while you wait. The amount is paid per delay period and varies by plan.`;
  }

  if (lower.includes('baggage') || lower.includes('luggage') || lower.includes('belongings') || lower.includes('stolen') || lower.includes('lost bag')) {
    return `🧳 Lost, stolen, or damaged bags are covered — just make sure to file a report with the airline or police within 24 hours. High-value items like laptops and jewelry have sub-limits. If your bags are delayed, you also get a payout for emergency purchases.`;
  }

  if (lower.includes('cancellation') || lower.includes('cancel')) {
    return `✈️ If you have to cancel for a covered reason — like a serious illness, a death in the family, or a natural disaster — Zurich reimburses your non-refundable travel costs. Note that "change of mind" cancellations aren't covered.`;
  }

  if (lower.includes('accident') || lower.includes('death') || lower.includes('disability') || lower.includes('permanent')) {
    return `🛡️ In the event of accidental death or permanent disability during your trip, Zurich pays out a lump sum to you or your beneficiary. The amount scales with the severity of the disability, and varies between plans.`;
  }

  if (lower.includes('liability') || lower.includes('legal') || lower.includes('third party')) {
    return `⚖️ If you accidentally injure someone or damage someone else's property, personal liability covers your legal costs and compensation — up to the plan limit. Intentional acts and activities like driving aren't covered.`;
  }

  if (lower.includes('evacuation') || lower.includes('repatri') || lower.includes('emergency transport')) {
    return `🚁 Emergency evacuation is covered if you need to be moved to a suitable hospital or flown back to Indonesia for medical reasons. Zurich's 24/7 assistance line coordinates this — just make sure to contact them first. This benefit is typically very high or unlimited across all plans.`;
  }

  if (lower.includes('covid') || lower.includes('coronavirus') || lower.includes('pandemic')) {
    return `🦠 Covid-19 coverage is available as an optional add-on. With it, you're covered for medical expenses if you catch Covid during your trip, and can cancel if you test positive before departure. The standard plan doesn't include this — you'd need to add it at purchase.`;
  }

  if (lower.includes('claim') || lower.includes('reimburse') || lower.includes('submit') || lower.includes('file')) {
    return `📝 To file a claim: gather your supporting docs (medical reports, receipts, police reports), then submit within 30 days to cs.id@iglooinsure.com. For emergencies, call +6221 5088-6381 (24/7). Zurich usually processes claims within 7–14 business days.`;
  }

  if (lower.includes('sport') || lower.includes('ski') || lower.includes('diving') || lower.includes('adventure') || lower.includes('extreme')) {
    return `🏔️ Leisure sports like swimming, hiking, and cycling are covered under the standard plan. High-risk activities like skiing, scuba diving, or skydiving typically need a sports add-on — it's worth adding if you're planning anything adventurous!`;
  }

  if (lower.includes('exclude') || lower.includes('not covered') || lower.includes('exclusion')) {
    return `🚫 The main things not covered: pre-existing conditions, self-inflicted injuries, incidents while under the influence of alcohol or drugs, war and terrorism (without the rider), pregnancy complications, illegal activities, and change-of-mind cancellations. Always good to double-check the full policy schedule!`;
  }

  if (lower.includes('pregnant') || lower.includes('pregnancy') || lower.includes('maternity')) {
    return `🤰 Routine pregnancy and childbirth are generally not covered. However, if an unexpected pregnancy complication occurs during your trip, it may be considered under medical emergency coverage — this varies by plan and circumstances.`;
  }

  if (lower.includes('pre-existing') || lower.includes('existing condition') || lower.includes('chronic')) {
    return `⚕️ Pre-existing conditions are generally excluded from standard coverage. If you have a known condition, it's worth disclosing it upfront — in some cases, Zurich can offer coverage with a loading or specific exclusion. Always best to declare rather than risk a rejected claim.`;
  }

  // Generic conversational fallback
  const topic = text.replace(/^(tell me more about|tell me about|more about|what about|explain|details about|info about|information about|what is|what are|how does|how do i|can i|is|are|does|do)\s*/i, '').trim();
  const topicLabel = topic.length > 3 ? topic.charAt(0).toUpperCase() + topic.slice(1) : 'that';
  return `Good question about ${topicLabel}! Generally, Zurich Travel Insurance covers sudden and unexpected events that happen during your insured trip — as long as they're not listed under the general exclusions. For anything specific, our team can give you a definitive answer:\n📧 cs.id@iglooinsure.com  📞 +6221 5088-6381`;
}
