import { useState, useRef, useEffect, useCallback } from 'react';
import {
  formatRupiah, REGION_LABELS, PASSENGER_OPTIONS, PASSENGER_LABELS, PLAN_INFO,
  getAvailablePlans, recommendPlan, getInsurerPremium, getInsurerBenefits,
  getInsurerBenefitDetails, getInsurerPlanName, INSURER_INFO,
  mapDestination, parseDate, calculateDays, getDurationKey, formatDate,
} from './data/zurichPlans';
import { getPolicyAnswer, isPolicyQuestion, POLICY_TOPICS, generateAssumedAnswer } from './data/policyQA';

// ── Brand tokens ──
const C = {
  primaryBlue: '#4E4EEB', travelGreen: '#00E08B', dark: '#13131B',
  darkSub: '#5F5E62', bgLight: '#F9F9F9', white: '#FFFFFF', border: '#E8E8F0',
};

const MAIN_MENU = ['Get a quote 💰', 'My policy 📄', 'File a claim 🛡️', 'Ask about coverage 📋', 'Talk to agent 👤'];
const POLICY_MENU = POLICY_TOPICS.map(t => t.label);
const AFTER_POLICY_MENU = ['Ask another question 🔍', 'Get a quote 💰', 'Back to menu'];

// Steps that should NOT be intercepted for policy Q&A
// (they have their own inline policy handling or are transient states)
const POLICY_OWN_STEPS = new Set(['welcome', 'policy_qa', 'plan_recommendation', 'plan_details', 'benefit_qa', 'select_plan', 'select_insurer']);

// Context-aware re-prompts when user resumes mid-flow after a policy question
function getStepResumeMessage(s, td) {
  const dest = td.destination || 'your destination';
  const dep = td.departureLabel || 'your departure date';
  const m = {
    destination:       { text: "Got it! Back to your quote — where are you traveling to?", chips: [] },
    departure_date:    { text: `Great! When are you departing from ${dest}? (e.g. 15 Mar 2026)`, chips: [] },
    return_date:       { text: `And when do you return from ${dest}? (e.g. 20 Mar 2026)`, chips: [] },
    passengers:        { text: "How many travelers will be covered?", chips: ['1 Person (Individual)', '2 Persons (Duo Plus)', 'Family'] },
    ask_personalize:   { text: "Would you like me to personalize the recommendation?", chips: ['Yes, personalize it! ✨', 'No, show me plans'] },
    priority:          { text: "What is your priority when looking for travel insurance?", chips: ['Comprehensive coverage', 'Budget-friendly', 'Medical focus', 'Trip protection focus'] },
    airline:           { text: "Which airline are you flying with?", chips: [] },
    visa:              { text: "Is your travel insurance for a visa application?", chips: ['Yes', 'No'] },
    plan_recommendation: { text: "Back to your plan! Here's what you can do:", chips: ['View all benefits', 'Buy this plan', 'See other plans', 'Find other insurance'] },
    plan_details:      { text: "Back to your plan details. What would you like to do?", chips: ['Buy this plan', 'See other plans'] },
    select_plan:       { text: "Back to plan selection — which plan would you like?", chips: [] },
    select_insurer:    { text: "Back to insurer selection — Zurich, Sompo, or Tugu?", chips: ['Sompo Insurance', 'Tugu Insurance', 'Back to Zurich'] },
    benefit_qa:        { text: "What else would you like to know about your plan?", chips: ['Buy this plan', 'See other plans'] },
    checkout_name:     { text: "Let's continue with your application! What's your full name (as per passport)?", chips: [] },
    checkout_phone:    { text: "What's your phone number? 📞", chips: [] },
    checkout_email:    { text: "What's your email address? 📧", chips: [] },
    checkout_passport: { text: "What's your passport number? 🛂", chips: [] },
    checkout_address:  { text: "Almost done! What's your residential address? 🏠", chips: [] },
    review_summary:    { text: "Back to your summary — ready to confirm?", chips: ['Confirm & proceed ✅', 'Edit details ✏️'] },
    payment_method:    { text: "How would you like to pay?", chips: ['QR Code 📱', 'Virtual Account (BCA) 🏦'] },
  };
  return m[s] || { text: "Let's continue — how can I help?", chips: MAIN_MENU };
}

const fmtTime = d => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

// ── AtlasAvatar ──
function AtlasAvatar({ size = 36 }) {
  return (
    <img
      src="/atlas-avatar.png"
      alt="Atlas"
      width={size}
      height={size}
      style={{ objectFit: 'cover', width: size, height: size }}
    />
  );
}

// ── Icons ──
const SendIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill={C.white}><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>;
const CloseIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="rgba(255,255,255,0.9)"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>;

// ── TypingDots ──
function TypingDots() {
  return (
    <div style={{ padding: '4px 16px 8px' }}>
      <div style={{ background: C.bgLight, borderRadius: '4px 18px 18px 18px', padding: '10px 14px', display: 'inline-flex', gap: 5, alignItems: 'center', border: `1px solid ${C.border}` }}>
        {[0,1,2].map(i => <span key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: C.primaryBlue, opacity: 0.5, display: 'block', animation: `igBounce 1.1s ease-in-out ${i*0.18}s infinite` }}/>)}
      </div>
    </div>
  );
}

// ── Chip (quick reply) ──
function Chip({ label, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ padding: '7px 16px', borderRadius: 100, border: `1.5px solid ${C.primaryBlue}`, background: hov ? C.primaryBlue : C.white, color: hov ? C.white : C.primaryBlue, fontFamily: 'Montserrat,sans-serif', fontWeight: 600, fontSize: '12.5px', cursor: 'pointer', transition: 'all 0.16s', whiteSpace: 'nowrap' }}>
      {label}
    </button>
  );
}

// ── Rich cards ──
function PlanCard({ plan, premium, region, isRecommended, insurer = 'zurich' }) {
  const info = PLAN_INFO[plan];
  const ins = INSURER_INFO[insurer];
  const b = getInsurerBenefits(region, plan, insurer);
  const planName = getInsurerPlanName(plan, insurer);
  const benefits = b ? [
    { label: 'Medical', value: formatRupiah(b.medicalExpenses) },
    { label: 'Trip Cancel', value: formatRupiah(b.tripCancellation) },
    { label: 'Baggage', value: formatRupiah(b.baggageLoss) },
    { label: 'Accident', value: formatRupiah(b.personalAccident) },
  ] : [];
  return (
    <div style={{ minWidth: 210, fontFamily: 'Montserrat,sans-serif' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
        <span style={{ fontSize: 16 }}>{ins.emoji}</span>
        <div>
          <div style={{ fontWeight: 700, fontSize: 13, color: ins.color }}>{planName}</div>
          <div style={{ fontSize: 10, color: C.darkSub }}>{isRecommended ? '✨ Recommended for you' : info.tier}</div>
        </div>
      </div>
      <div style={{ fontSize: 11, color: C.darkSub, marginBottom: 6 }}>{info.desc}</div>
      <div style={{ background: '#f0fdf4', borderRadius: 8, padding: '6px 8px', marginBottom: 6 }}>
        {benefits.map(({ label, value }) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, padding: '2px 0', color: '#1f2937' }}>
            <span>✓ {label}</span><span style={{ fontWeight: 600 }}>{value}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: 10, color: C.darkSub }}>Premium</span>
        <span style={{ fontWeight: 700, fontSize: 14, color: ins.color }}>{formatRupiah(premium)}</span>
      </div>
    </div>
  );
}

function BenefitTable({ details, planName }) {
  return (
    <div style={{ minWidth: 210, fontFamily: 'Montserrat,sans-serif' }}>
      <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 6, color: C.dark }}>📋 {planName} — Full Benefits</div>
      {details.map(({ category, items }) => (
        <div key={category} style={{ marginBottom: 6 }}>
          <div style={{ fontWeight: 600, fontSize: 11, color: '#374151', marginBottom: 3 }}>{category}</div>
          {items.map(({ name, value }) => (
            <div key={name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, padding: '1.5px 0', color: '#4b5563' }}>
              <span>{name}</span><span style={{ fontWeight: 500, textAlign: 'right', marginLeft: 8 }}>{value}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function SummaryCard({ data }) {
  const planName = getInsurerPlanName(data.selectedPlan, data.insurer || 'zurich');
  return (
    <div style={{ minWidth: 210, fontFamily: 'Montserrat,sans-serif' }}>
      <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 8, color: C.dark }}>📝 Application Summary</div>
      <div style={{ background: '#f8fafc', borderRadius: 8, padding: '6px 8px', marginBottom: 6 }}>
        <div style={{ fontWeight: 600, fontSize: 11, color: '#374151', marginBottom: 3 }}>Plan Details</div>
        {[['Plan', planName], ['Destination', data.destination], ['Trip', `${data.departureLabel} — ${data.returnLabel} (${data.days} days)`], ['Travelers', PASSENGER_LABELS[data.passengers]], ['Premium', formatRupiah(data.premium)]].map(([k,v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, padding: '1.5px 0', color: '#4b5563' }}>
            <span>{k}</span><span style={{ fontWeight: 500 }}>{v}</span>
          </div>
        ))}
      </div>
      <div style={{ background: '#f8fafc', borderRadius: 8, padding: '6px 8px' }}>
        <div style={{ fontWeight: 600, fontSize: 11, color: '#374151', marginBottom: 3 }}>👤 Traveler</div>
        {[['Name', data.name], ['Phone', data.phone], ['Email', data.email], ['Passport', data.passport], ['Address', data.address]].map(([k,v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, padding: '1.5px 0', color: '#4b5563' }}>
            <span>{k}</span><span style={{ fontWeight: 500, maxWidth: 140, textAlign: 'right', wordBreak: 'break-word' }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PaymentQR({ amount }) {
  const rows = [[1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],[1,0,0,0,0,0,1,0,0,1,0,1,0,0,1,0,0,0,0,0,1],[1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],[1,0,1,1,1,0,1,0,0,1,1,1,0,0,1,0,1,1,1,0,1],[1,0,1,1,1,0,1,0,1,0,0,0,1,0,1,0,1,1,1,0,1],[1,0,0,0,0,0,1,0,0,1,0,1,0,0,1,0,0,0,0,0,1],[1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0],[1,0,1,0,1,0,1,0,1,1,0,1,0,1,0,1,0,0,1,1,0],[0,1,0,0,1,1,0,1,0,1,1,0,1,0,1,0,1,1,0,0,1],[1,0,1,1,0,0,1,0,1,0,0,1,0,1,0,1,0,0,1,0,0],[0,1,0,0,1,1,0,1,0,0,1,1,0,0,1,0,1,1,0,1,1],[1,0,1,0,0,1,1,0,1,1,0,0,1,1,0,1,0,0,1,0,0],[0,0,0,0,0,0,0,0,1,0,0,1,0,1,1,0,1,0,0,1,0],[1,1,1,1,1,1,1,0,0,1,1,0,1,0,0,1,0,1,1,0,1],[1,0,0,0,0,0,1,0,1,0,0,1,0,1,1,0,1,0,0,1,0],[1,0,1,1,1,0,1,0,0,1,0,1,0,0,1,0,0,1,0,1,1],[1,0,1,1,1,0,1,0,1,0,1,0,1,1,0,1,1,0,1,0,0],[1,0,1,1,1,0,1,0,0,1,0,0,1,0,1,0,0,1,0,1,1],[1,0,0,0,0,0,1,0,1,0,1,1,0,0,0,1,1,0,0,0,0],[1,1,1,1,1,1,1,0,0,1,0,0,1,0,1,1,0,1,1,0,1]];
  const s = 6;
  return (
    <div style={{ minWidth: 210, textAlign: 'center', fontFamily: 'Montserrat,sans-serif' }}>
      <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 6, color: C.dark }}>💳 Scan to Pay</div>
      <div style={{ background: '#fff', border: `2px solid ${C.border}`, borderRadius: 10, padding: 10, display: 'inline-block', margin: '0 auto 6px' }}>
        <svg width={s*21} height={s*21} viewBox={`0 0 ${s*21} ${s*21}`}>{rows.map((r,y) => r.map((c,x) => c ? <rect key={`${x}-${y}`} x={x*s} y={y*s} width={s} height={s} fill="#000"/> : null))}</svg>
      </div>
      <div style={{ fontSize: 13, fontWeight: 700, color: C.primaryBlue }}>{formatRupiah(amount)}</div>
      <div style={{ fontSize: 10, color: C.darkSub, marginTop: 2 }}>Valid for 15 minutes</div>
    </div>
  );
}

function PaymentVA({ amount }) {
  return (
    <div style={{ minWidth: 210, fontFamily: 'Montserrat,sans-serif' }}>
      <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 6, color: C.dark }}>🏦 BCA Virtual Account</div>
      <div style={{ background: '#eff6ff', borderRadius: 8, padding: '10px 8px', textAlign: 'center', marginBottom: 6 }}>
        <div style={{ fontSize: 10, color: C.darkSub, marginBottom: 3 }}>VA Number</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: '#1e40af', letterSpacing: 2, fontFamily: 'monospace' }}>8277 0812 3456 7890</div>
      </div>
      {[['Amount', formatRupiah(amount)], ['Bank', 'BCA'], ['Payee', 'Igloo Insurance']].map(([k,v]) => (
        <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#4b5563', marginTop: 2 }}>
          <span>{k}</span><span style={{ fontWeight: 600 }}>{v}</span>
        </div>
      ))}
      <div style={{ fontSize: 10, color: C.darkSub, marginTop: 6, textAlign: 'center' }}>Valid for 24 hours</div>
    </div>
  );
}

function EPolicyCard({ policyData }) {
  return (
    <div style={{ minWidth: 210, fontFamily: 'Montserrat,sans-serif' }}>
      <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 6, color: C.dark }}>📄 ePolicy Document</div>
      <div style={{ background: '#f0fdf4', borderRadius: 8, padding: '6px 8px', marginBottom: 6 }}>
        {[['Policy No.', policyData.policyNumber], ['Insured', policyData.name], ['Plan', policyData.planName], ['Coverage', policyData.period], ['Destination', policyData.destination]].map(([k,v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, padding: '2px 0', color: '#1f2937' }}>
            <span style={{ color: '#6b7280' }}>{k}</span><span style={{ fontWeight: 600, textAlign: 'right', maxWidth: 140, wordBreak: 'break-word' }}>{v}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, background: C.primaryBlue, color: '#fff', borderRadius: 8, padding: '7px 10px', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
        📥 Download ePolicy PDF
      </div>
    </div>
  );
}

// ── PolicyAnswerCard ──
function PolicyAnswerCard({ text }) {
  const lines = text.split('\n');
  return (
    <div style={{ minWidth: 220, fontFamily: 'Montserrat,sans-serif', maxWidth: 280 }}>
      <div style={{ background: 'linear-gradient(135deg,#f0f0ff,#e8fff5)', borderRadius: 10, padding: '10px 12px', border: `1px solid ${C.border}` }}>
        {lines.map((line, i) => {
          if (!line.trim()) return <div key={i} style={{ height: 5 }}/>;
          if (line.startsWith('**') && line.endsWith('**')) {
            return <div key={i} style={{ fontWeight: 700, fontSize: 12, color: C.primaryBlue, marginBottom: 4, marginTop: i > 0 ? 6 : 0 }}>{line.replace(/\*\*/g, '')}</div>;
          }
          if (line.startsWith('✅') || line.startsWith('❌') || line.startsWith('⚙️') || line.startsWith('📅') || line.startsWith('📌') || line.startsWith('💡') || line.startsWith('📋') || line.startsWith('🔄')) {
            return <div key={i} style={{ fontWeight: 600, fontSize: 11.5, color: '#1f2937', marginTop: 5, marginBottom: 2 }}>{line}</div>;
          }
          if (line.startsWith('• ') || line.startsWith('- ')) {
            return <div key={i} style={{ fontSize: 11, color: '#374151', paddingLeft: 10, lineHeight: 1.6 }}>· {line.slice(2)}</div>;
          }
          if (/^\d[️⃣🎿🚢🧗🛂💼🦠🎫]/.test(line) || /^\d️⃣/.test(line) || /^[1-9][️⃣]/.test(line) || line.match(/^\d+[.️⃣]/)) {
            return <div key={i} style={{ fontSize: 11, color: '#374151', paddingLeft: 8, lineHeight: 1.6, marginTop: 2 }}>{line}</div>;
          }
          return <div key={i} style={{ fontSize: 11.5, color: '#374151', lineHeight: 1.65 }}>{line}</div>;
        })}
      </div>
      <div style={{ fontSize: 10, color: C.darkSub, marginTop: 4, paddingLeft: 2 }}>📖 Source: Zurich Travel Insurance Policy Wording</div>
    </div>
  );
}

// ── Bubble ──
function Bubble({ msg }) {
  const isBot = msg.role === 'bot';
  const isRich = msg.type && msg.type !== 'text';
  const renderContent = () => {
    switch (msg.type) {
      case 'plan-card': return <PlanCard {...msg} />;
      case 'benefits': return <BenefitTable details={msg.details} planName={msg.planName} />;
      case 'summary': return <SummaryCard data={msg.summaryData} />;
      case 'payment-qr': return <PaymentQR amount={msg.amount} />;
      case 'payment-va': return <PaymentVA amount={msg.amount} />;
      case 'epolicy': return <EPolicyCard policyData={msg.policyData} />;
      case 'policy-answer': return <PolicyAnswerCard text={msg.text} />;
      default: return <span style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{msg.text}</span>;
    }
  };
  return (
    <div style={{ display: 'flex', justifyContent: isBot ? 'flex-start' : 'flex-end', padding: '3px 14px', animation: 'igFadeUp 0.22s ease' }}>
      {isBot && (
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(145deg,#fff,#e8e8ff)', border: '1.5px solid #dde', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginRight: 7, alignSelf: 'flex-end', marginBottom: 2, overflow: 'hidden' }}>
          <AtlasAvatar size={28}/>
        </div>
      )}
      <div style={{ maxWidth: isRich ? '82%' : '74%', display: 'flex', flexDirection: 'column', alignItems: isBot ? 'flex-start' : 'flex-end', gap: 2 }}>
        <div style={{ background: isBot ? C.white : C.primaryBlue, color: isBot ? C.dark : C.white, borderRadius: isBot ? '4px 16px 16px 16px' : '16px 4px 16px 16px', padding: isRich ? '10px 12px 8px' : '9px 13px', fontSize: '13.5px', lineHeight: 1.55, fontFamily: 'Montserrat,sans-serif', fontWeight: 500, boxShadow: isBot ? '0 1px 4px rgba(0,0,0,0.08)' : '0 4px 14px rgba(78,78,235,0.3)', border: isBot ? `1px solid ${C.border}` : 'none' }}>
          {renderContent()}
        </div>
        <span style={{ fontSize: 10, color: C.darkSub, paddingInline: 4 }}>{fmtTime(msg.time)}</span>
      </div>
    </div>
  );
}

// ── ChatBot widget ──
function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [chips, setChips] = useState([]);
  const [step, setStep] = useState('welcome');
  const [trip, setTrip] = useState({});
  const [unread, setUnread] = useState(1);
  const [prevStep, setPrevStep] = useState(null);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const stepRef = useRef(step);
  const tripRef = useRef(trip);
  const prevStepRef = useRef(prevStep);
  stepRef.current = step; tripRef.current = trip; prevStepRef.current = prevStep;

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, typing]);
  useEffect(() => { if (open) setUnread(0); }, [open]);

  useEffect(() => {
    setMessages([{ id: 1, role: 'bot', type: 'text', text: "Hi there! 👋 I'm Atlas, your AI Assistant from Igloo Insurance.\n\nHow can I help you today?", time: new Date() }]);
    setChips(MAIN_MENU);
  }, []);

  const respond = useCallback((msgs, replies = [], nextStep = null) => {
    const arr = Array.isArray(msgs) ? msgs : [msgs];
    const newMsgs = arr.map((m, i) => ({ id: Date.now() + 100 + i, role: 'bot', time: new Date(), type: 'text', ...(typeof m === 'string' ? { text: m } : m) }));
    setMessages(p => [...p, ...newMsgs]);
    setTyping(false);
    setChips(replies);
    if (nextStep) setStep(nextStep);
  }, []);

  // Answer a policy question and offer contextual chips to resume or ask more
  const handlePolicyQA = useCallback((text, overrideChips = null) => {
    const result = getPolicyAnswer(text);
    const answer = result ? result.answer : generateAssumedAnswer(text);
    respond(
      [{ type: 'policy-answer', text: answer }],
      overrideChips || AFTER_POLICY_MENU,
      'policy_qa'
    );
  }, [respond]);

  const process = useCallback((text) => {
    const s = stepRef.current;
    const td = tripRef.current;
    const lower = text.toLowerCase();

    // ── Universal policy Q&A interception ────────────────────────────────────
    // Works at EVERY step except ones that handle policy inline (welcome, policy_qa).
    // Smart: skips interception when input is valid for the current step.
    if (!POLICY_OWN_STEPS.has(s) && isPolicyQuestion(text)) {
      // Don't intercept if the input is a valid structured answer for this step
      let skipIntercept = false;
      if ((s === 'departure_date' || s === 'return_date') && parseDate(text)) {
        skipIntercept = true; // valid date — let the flow handle it
      } else if (s === 'destination') {
        const looksLikeQuestion =
          text.includes('?') ||
          ['does', 'is ', 'can ', 'will ', 'what', 'how ', 'are ', 'do ', 'covered'].some(w => lower.includes(w));
        if (!looksLikeQuestion && mapDestination(text).matched) skipIntercept = true;
      } else if (s === 'passengers') {
        if (['1 person (individual)', '2 persons (duo plus)', 'family'].some(p => lower.includes(p))) skipIntercept = true;
      } else if (s === 'visa' || s === 'ask_personalize') {
        if (lower === 'yes' || lower === 'no') skipIntercept = true;
      }

      if (!skipIntercept) {
        const result = getPolicyAnswer(text);
        const answer = result ? result.answer : generateAssumedAnswer(text);
        // Save where the user was so they can continue afterwards
        setPrevStep(s);
        const resumeLabel = getStepResumeMessage(s, td);
        const resumeChip = resumeLabel ? `↩️ Continue: ${resumeLabel.text.split('!')[0].replace(/^(Got it!|Great!|Almost done!|Back to your|Let's continue.*?—|Back to|And when|How many|Would you|What is|Which|Is your|How would)\s*/i, '').trim()}` : null;
        const chips = [
          ...(resumeChip ? [resumeChip] : []),
          'Ask another question 🔍',
          'Back to menu',
        ];
        respond([{ type: 'policy-answer', text: answer }], chips, 'policy_qa');
        return;
      }
    }

    switch (s) {
      case 'welcome': {
        if (lower.includes('quote')) {
          respond("Sure thing! Where are you headed? Just type your destination and I'll take it from there. ✈️", [], 'destination');
        } else if (lower.includes('coverage') || lower.includes('ask about')) {
          respond("Of course! What would you like to know? Pick a topic or just type your question:", POLICY_MENU, 'policy_qa');
        } else if (lower.includes('my policy') || (lower.includes('policy') && !lower.includes('wording') && !lower.includes('cover'))) {
          respond("To check your policy, just log in at iglooinsure.com or reach out to our team:\n📧 cs.id@iglooinsure.com  📞 +6221 5088-6381", MAIN_MENU, 'welcome');
        } else if (lower.includes('file a claim') || lower.includes('file claim')) {
          respond("To file a claim, you'll need your policy number, date of incident, and supporting docs. Send them to:\n📧 cs.id@iglooinsure.com  📞 +6221 5088-6381", MAIN_MENU, 'welcome');
        } else if (lower.includes('agent') || lower.includes('talk to')) {
          respond("Happy to connect you! Reach our team at:\n📧 cs.id@iglooinsure.com  📞 +6221 5088-6381\nMon–Fri, 10am–5pm 🎧", MAIN_MENU, 'welcome');
        } else if (isPolicyQuestion(text)) {
          handlePolicyQA(text, [...AFTER_POLICY_MENU]);
        } else {
          respond("Hey there! How can I help you today?", MAIN_MENU, 'welcome');
        }
        break;
      }
      case 'destination': {
        const result = mapDestination(text);
        if (result.matched) {
          setTrip(p => ({ ...p, destination: text, region: result.region }));
          respond(`${text} sounds great! That's covered under our ${REGION_LABELS[result.region]} plan. 🌍 When are you departing? (e.g. 15 Mar 2026)`, [], 'departure_date');
        } else {
          respond("Hmm, I didn't catch that destination. Could you try again? (e.g. Japan, Singapore, London, Bali, New York)", [], 'destination');
        }
        break;
      }
      case 'departure_date': {
        const d = parseDate(text);
        if (d) {
          setTrip(p => ({ ...p, departureDate: d, departureLabel: formatDate(d) }));
          respond(`Got it — departing ${formatDate(d)}. ✈️ And when's your return date?`, [], 'return_date');
        } else {
          respond("I didn't quite get that — can you try again? (e.g. 15 Mar 2026 or 15/03/2026)", [], 'departure_date');
        }
        break;
      }
      case 'return_date': {
        const d = parseDate(text);
        if (!d) { respond("Please enter a valid return date. (e.g. 20 Mar 2026)", [], 'return_date'); break; }
        const days = calculateDays(td.departureDate, d);
        if (days < 1) { respond("Return date must be after your departure date. Please try again.", [], 'return_date'); break; }
        if (days > 31) { respond("We currently support trips up to 31 days. Please enter a shorter return date.", [], 'return_date'); break; }
        const durationKey = getDurationKey(days);
        setTrip(p => ({ ...p, returnDate: d, returnLabel: formatDate(d), days, durationKey, duration: `${durationKey} days` }));
        respond(`Nice — a ${days}-day trip from ${td.departureLabel} to ${formatDate(d)}! How many travelers are we covering?`, PASSENGER_OPTIONS.map(p => p.label), 'passengers');
        break;
      }
      case 'passengers': {
        const match = PASSENGER_OPTIONS.find(p => text === p.label);
        if (match) {
          setTrip(p => ({ ...p, passengers: match.key }));
          respond("Want me to personalize the recommendation? I'll ask 3 quick questions to find your best fit.", ['Yes, personalize it! ✨', 'No, show me plans'], 'ask_personalize');
        } else { respond("Please select:", PASSENGER_OPTIONS.map(p => p.label), 'passengers'); }
        break;
      }
      case 'ask_personalize': {
        if (lower.includes('yes') || lower.includes('personalize')) {
          respond("What is your priority when looking for travel insurance?", ['Comprehensive coverage', 'Budget-friendly', 'Medical focus', 'Trip protection focus'], 'priority');
        } else { showPlan(td, null); }
        break;
      }
      case 'priority': { setTrip(p => ({ ...p, priority: text })); respond("Got it! Which airline are you flying with?", [], 'airline'); break; }
      case 'airline': { setTrip(p => ({ ...p, airline: text })); respond("One more — is this insurance for a visa application?", ['Yes', 'No'], 'visa'); break; }
      case 'visa': {
        const updated = { ...td, visa: lower.includes('yes') };
        setTrip(updated);
        showPlan(updated, updated.priority);
        break;
      }
      case 'policy_qa': {
        if (lower.includes('↩️') || lower.startsWith('continue')) {
          // Resume where the user left off
          const ps = prevStepRef.current;
          setPrevStep(null);
          if (ps && ps !== 'welcome' && ps !== 'policy_qa') {
            const resume = getStepResumeMessage(ps, td);
            respond(resume.text, resume.chips, ps);
          } else {
            respond("What else can I help you with?", MAIN_MENU, 'welcome');
          }
        } else if (lower.includes('back to menu') || (lower.includes('back') && lower.includes('menu'))) {
          setPrevStep(null);
          respond("What else can I help you with?", MAIN_MENU, 'welcome');
        } else if (lower.includes('get a quote') || lower.includes('quote')) {
          setPrevStep(null);
          respond("Great! Let's find the perfect travel insurance for you. ✈️\n\nWhere are you traveling to? Just type your destination!\n(e.g. Japan, Singapore, London, Bali)", [], 'destination');
        } else if (lower.includes('another question') || lower.includes('ask another')) {
          respond("Sure! What else would you like to know? Pick a topic or just type your question:", POLICY_MENU, 'policy_qa');
        } else {
          // Try to answer the policy question; keep the prevStep so user can still resume
          const ps = prevStepRef.current;
          const result = getPolicyAnswer(text);
          const answer = result ? result.answer : generateAssumedAnswer(text);
          const chips = [
            ...(ps && ps !== 'welcome' ? [`↩️ Continue: ${getStepResumeMessage(ps, td).text.split(/[!?]/)[0].trim()}`] : []),
            'Ask another question 🔍',
            'Back to menu',
          ];
          respond([{ type: 'policy-answer', text: answer }], chips, 'policy_qa');
        }
        break;
      }
      case 'plan_recommendation': {
        if (lower.includes('view all benefits') || lower === 'benefit' || lower === 'view benefits') {
          const details = getInsurerBenefitDetails(td.region, td.selectedPlan, td.insurer || 'zurich');
          const planName = getInsurerPlanName(td.selectedPlan, td.insurer || 'zurich');
          respond([`Here are the detailed benefits for ${planName}:`, { type: 'benefits', details, planName }], ['Buy this plan', 'See other plans', 'Find other insurance'], 'plan_details');
        } else if (lower.includes('buy')) {
          respond("Great choice! Let's get you covered. 🎉\n\nWhat's your full name (as per passport)?", [], 'checkout_name');
        } else if (lower.includes('other plan') || lower.includes('see other')) {
          showOtherPlans(td);
        } else if (lower.includes('other insur') || lower.includes('find other')) {
          showOtherInsurers(td);
        } else {
          // Free-text question — try to answer it inline
          handleBenefitQA(text, td);
        }
        break;
      }
      case 'plan_details': {
        if (lower.includes('buy')) { respond("Great choice! 🎉 Let's get you covered.\n\nWhat's your full name as per your passport?", [], 'checkout_name'); }
        else if ((lower.includes('see other') || lower.includes('other plan')) && !lower.includes('question') && !lower.includes('ask')) { showOtherPlans(td); }
        else { handleBenefitQA(text, td); }
        break;
      }
      case 'benefit_qa': {
        if (lower.includes('buy')) { respond("Great choice! 🎉\n\nWhat's your full name (as per passport)?", [], 'checkout_name'); return; }
        if (lower.includes('other') || lower.includes('back')) { showOtherPlans(td); return; }
        handleBenefitQA(text, td);
        break;
      }
      case 'select_plan': {
        const allPlans = getAvailablePlans(td.region);
        const sel = allPlans.find(p => text.includes(PLAN_INFO[p].name.replace('Zurich ', '')));
        if (sel) {
          const ins = td.insurer || 'zurich';
          const premium = getInsurerPremium(td.passengers, td.region, td.durationKey, sel, ins);
          setTrip(p => ({ ...p, selectedPlan: sel, premium }));
          const planName = getInsurerPlanName(sel, ins);
          respond([`You've selected ${planName}!`, { type: 'plan-card', plan: sel, premium, region: td.region, isRecommended: false, insurer: ins }], ['View all benefits', 'Buy this plan', 'See other plans', 'Find other insurance'], 'plan_recommendation');
        } else { respond("Please select a plan:", allPlans.map(p => `Select ${PLAN_INFO[p].name.replace('Zurich ','')}`), 'select_plan'); }
        break;
      }
      case 'select_insurer': {
        let ins = null;
        if (lower.includes('sompo')) ins = 'sompo';
        else if (lower.includes('tugu')) ins = 'tugu';
        else if (lower.includes('zurich') || lower.includes('back')) ins = 'zurich';
        if (ins) {
          const premium = getInsurerPremium(td.passengers, td.region, td.durationKey, td.selectedPlan, ins);
          setTrip(p => ({ ...p, insurer: ins, premium }));
          const planName = getInsurerPlanName(td.selectedPlan, ins);
          respond([`Here's the ${planName} plan:`, { type: 'plan-card', plan: td.selectedPlan, premium, region: td.region, isRecommended: false, insurer: ins }], ['View all benefits', 'Buy this plan', 'See other plans', 'Find other insurance'], 'plan_recommendation');
        } else { respond("Please select an insurer:", ['Sompo Insurance', 'Tugu Insurance', 'Back to Zurich'], 'select_insurer'); }
        break;
      }
      case 'checkout_name': { setTrip(p => ({ ...p, name: text })); respond(`Got it, ${text}! 📞 What's your phone number?`, [], 'checkout_phone'); break; }
      case 'checkout_phone': { setTrip(p => ({ ...p, phone: text })); respond("What's your email address? 📧", [], 'checkout_email'); break; }
      case 'checkout_email': { setTrip(p => ({ ...p, email: text })); respond("What's your passport number? 🛂", [], 'checkout_passport'); break; }
      case 'checkout_passport': { setTrip(p => ({ ...p, passport: text })); respond("Last one! What's your residential address? 🏠", [], 'checkout_address'); break; }
      case 'checkout_address': {
        const final = { ...td, address: text };
        setTrip(final);
        const premium = final.premium || getInsurerPremium(final.passengers, final.region, final.durationKey, final.selectedPlan, final.insurer || 'zurich');
        respond(["Here's your application summary:", { type: 'summary', summaryData: { ...final, premium } }], ['Confirm & proceed ✅', 'Edit details ✏️'], 'review_summary');
        break;
      }
      case 'review_summary': {
        if (lower.includes('confirm') || lower.includes('proceed')) { respond("How would you like to pay?", ['QR Code 📱', 'Virtual Account (BCA) 🏦'], 'payment_method'); }
        else if (lower.includes('edit')) { respond("Let's update. What's your full name (as per passport)?", [], 'checkout_name'); }
        break;
      }
      case 'payment_method': {
        const premium = td.premium || getInsurerPremium(td.passengers, td.region, td.durationKey, td.selectedPlan, td.insurer || 'zurich');
        if (lower.includes('qr')) {
          respond([`Scan the QR code below to pay ${formatRupiah(premium)}:`, { type: 'payment-qr', amount: premium }], []);
          scheduleConfirmation(td, premium);
        } else if (lower.includes('virtual') || lower.includes('va') || lower.includes('bca')) {
          respond([`Transfer ${formatRupiah(premium)} to the BCA VA below:`, { type: 'payment-va', amount: premium }], []);
          scheduleConfirmation(td, premium);
        } else { respond("Choose a payment method:", ['QR Code 📱', 'Virtual Account (BCA) 🏦'], 'payment_method'); }
        break;
      }
      default: { respond("How can I help?", MAIN_MENU, 'welcome'); }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [respond, handlePolicyQA]);

  const showPlan = useCallback((td, priority) => {
    const plan = recommendPlan(td.region, priority);
    const insurer = 'zurich';
    const premium = getInsurerPremium(td.passengers, td.region, td.durationKey, plan, insurer);
    setTrip(p => ({ ...p, selectedPlan: plan, premium, priority, insurer }));
        const msgs = ["Based on your trip, here's what I'd recommend:", { type: 'plan-card', plan, premium, region: td.region, isRecommended: true, insurer }];
    if (td.visa) msgs.push("💡 Since you mentioned a visa application, you might also want to add Visa Protection (Rp 50,000).");
    const replies = ['View all benefits', 'Buy this plan'];
    if (getAvailablePlans(td.region).length > 1) replies.push('See other plans');
    replies.push('Find other insurance');
    respond(msgs, replies, 'plan_recommendation');
  }, [respond]);

  const showOtherPlans = useCallback((td) => {
    const all = getAvailablePlans(td.region);
    const others = all.filter(p => p !== td.selectedPlan);
    if (!others.length) { respond("This is the only plan for your destination.", ['View all benefits', 'Buy this plan'], 'plan_recommendation'); return; }
    const ins = td.insurer || 'zurich';
    const cards = others.map(plan => ({ type: 'plan-card', plan, premium: getInsurerPremium(td.passengers, td.region, td.durationKey, plan, ins), region: td.region, isRecommended: false, insurer: ins }));
    respond(["Here are other available plans:", ...cards], others.map(p => `Select ${PLAN_INFO[p].name.replace('Zurich ','')}`), 'select_plan');
  }, [respond]);

  const showOtherInsurers = useCallback((td) => {
    const ins = td.insurer || 'zurich';
    const others = ['zurich', 'sompo', 'tugu'].filter(i => i !== ins);
    const cards = others.map(i => ({ type: 'plan-card', plan: td.selectedPlan, premium: getInsurerPremium(td.passengers, td.region, td.durationKey, td.selectedPlan, i), region: td.region, isRecommended: false, insurer: i }));
    respond(["Here are similar plans from other insurers:", ...cards], others.map(i => `${INSURER_INFO[i].name}`), 'select_insurer');
  }, [respond]);

  const handleBenefitQA = useCallback((text, td) => {
    const lower = text.toLowerCase();
    const ins = td.insurer || 'zurich';
    const b = getInsurerBenefits(td.region, td.selectedPlan, ins);
    const pn = getInsurerPlanName(td.selectedPlan, ins);
    const benefitChips = ['Buy this plan', 'See other plans', 'Find other insurance'];

    if (b) {
      if (lower.includes('medical') || lower.includes('doctor') || lower.includes('hospital') || lower.includes('sick') || lower.includes('health')) {
        const evac = typeof b.evacuation === 'number' ? formatRupiah(b.evacuation) : b.evacuation;
        respond(`🏥 For ${pn}, medical expenses are covered up to ${formatRupiah(b.medicalExpenses)}, plus emergency evacuation up to ${evac}. Covers hospital stays, treatment, and doctor fees overseas.`, benefitChips, 'benefit_qa');
        return;
      }
      if (lower.includes('cancel')) {
        respond(`✈️ Trip cancellation for ${pn} covers up to ${formatRupiah(b.tripCancellation)} in non-refundable costs if you have to cancel for a covered reason — like a serious illness or a natural disaster.`, benefitChips, 'benefit_qa');
        return;
      }
      if (lower.includes('baggage') || lower.includes('luggage') || lower.includes('bag')) {
        respond(`🧳 ${pn} covers lost or damaged baggage up to ${formatRupiah(b.baggageLoss)}, and if your bags are delayed, you get Rp ${b.baggageDelay} for emergency purchases while you wait.`, benefitChips, 'benefit_qa');
        return;
      }
      if (lower.includes('delay') && !lower.includes('baggage') && !lower.includes('bag')) {
        respond(`⏰ If your flight is delayed, ${pn} pays Rp ${b.travelDelay} for every 4-hour delay — to cover meals and any extra accommodation you need.`, benefitChips, 'benefit_qa');
        return;
      }
      if (lower.includes('accident') || lower.includes('death') || lower.includes('disability')) {
        respond(`🛡️ ${pn} provides up to ${formatRupiah(b.personalAccident)} for accidental death or permanent disability — paid as a lump sum to you or your beneficiary.`, benefitChips, 'benefit_qa');
        return;
      }
      if (lower.includes('liability')) {
        respond(`⚖️ If you accidentally injure someone or damage property, ${pn} covers your legal liability up to ${formatRupiah(b.personalLiability)}.`, benefitChips, 'benefit_qa');
        return;
      }
      if (lower.includes('evacuation') || lower.includes('repatri') || lower.includes('emergency transport')) {
        const evac = typeof b.evacuation === 'number' ? formatRupiah(b.evacuation) : b.evacuation;
        respond(`🚁 Emergency evacuation for ${pn} is covered up to ${evac} — this includes getting you to the nearest suitable hospital and flying you back to Indonesia if needed.`, benefitChips, 'benefit_qa');
        return;
      }
    }

    // Fall back to policy wording KB, then assumed answer
    const policyResult = getPolicyAnswer(text);
    const answer = policyResult ? policyResult.answer : generateAssumedAnswer(text);
    respond([{ type: 'policy-answer', text: answer }], benefitChips, 'benefit_qa');
  }, [respond, showOtherPlans]);

  const scheduleConfirmation = useCallback((td, premium) => {
    setTimeout(() => {
      setTyping(true);
      setTimeout(() => {
        const policyNumber = `ZTI-2026-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
        const ins = td.insurer || 'zurich';
        const planName = getInsurerPlanName(td.selectedPlan, ins);
        respond([
          "✅ Your payment has been received! Thank you!",
          "Your travel insurance is now active. Here's your ePolicy:",
          { type: 'epolicy', policyData: { policyNumber, name: td.name, planName, period: `${td.departureLabel} — ${td.returnLabel}`, destination: td.destination } },
          "Have a safe trip! ✈️ Anything else I can help with?"
        ], MAIN_MENU, 'welcome');
      }, 1500);
    }, 5000);
  }, [respond]);

  const send = (text) => {
    const t = (text || input).trim();
    if (!t || typing) return;
    setMessages(p => [...p, { id: Date.now(), role: 'user', type: 'text', text: t, time: new Date() }]);
    setInput('');
    setTyping(true);
    setChips([]);
    setTimeout(() => process(t), 800 + Math.random() * 500);
  };

  return (
    <>
      {!open && (
        <button onClick={() => setOpen(true)} style={{ position: 'fixed', bottom: 32, right: 32, width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(145deg,#fff,#eeeeff)', border: `3px solid ${C.primaryBlue}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 28px rgba(78,78,235,0.42)', transition: 'transform 0.2s', overflow: 'hidden', padding: 0, animation: 'igPopIn 0.4s cubic-bezier(0.34,1.56,0.64,1)', zIndex: 1000 }} aria-label="Open chat">
          <AtlasAvatar size={58}/>
          {unread > 0 && <div style={{ position: 'absolute', top: -3, right: -3, width: 20, height: 20, borderRadius: '50%', background: C.travelGreen, color: C.dark, fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Montserrat,sans-serif', border: '2px solid #fff', animation: 'igPulse 2s ease infinite' }}>{unread}</div>}
        </button>
      )}
      {open && (
        <div style={{ position: 'fixed', bottom: 32, right: 32, width: 380, height: 600, background: C.white, borderRadius: 20, boxShadow: '0 24px 64px rgba(78,78,235,0.18), 0 4px 20px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', overflow: 'hidden', fontFamily: 'Montserrat,sans-serif', animation: 'igPopIn 0.35s cubic-bezier(0.34,1.56,0.64,1)', border: `1px solid ${C.border}`, zIndex: 1000 }}>
          {/* Header */}
          <div style={{ background: `linear-gradient(135deg,${C.primaryBlue} 0%,#6060ef 100%)`, padding: '14px 16px', flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -28, right: -28, width: 110, height: 110, borderRadius: '50%', background: 'rgba(0,224,139,0.13)', pointerEvents: 'none' }}/>
            <div style={{ display: 'flex', alignItems: 'center', gap: 11, position: 'relative' }}>
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(145deg,#fff,#e8e8ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2.5px solid rgba(255,255,255,0.5)', flexShrink: 0, overflow: 'hidden', boxShadow: '0 4px 14px rgba(0,0,0,0.18)', position: 'relative' }}>
                <AtlasAvatar size={46}/>
                <div style={{ position: 'absolute', bottom: 2, right: 2, width: 11, height: 11, borderRadius: '50%', background: C.travelGreen, border: `2px solid ${C.primaryBlue}` }}/>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ color: C.white, fontWeight: 700, fontSize: 15, letterSpacing: -0.2 }}>Atlas by Igloo AI Assistant</div>
                <div style={{ color: 'rgba(255,255,255,0.72)', fontSize: 11, marginTop: 2, fontWeight: 500 }}>Igloo Insurance · Online</div>
              </div>
              <button onClick={() => setOpen(false)} style={{ background: 'rgba(255,255,255,0.12)', border: 'none', cursor: 'pointer', width: 30, height: 30, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><CloseIcon/></button>
            </div>
            <div style={{ marginTop: 10, background: 'rgba(0,224,139,0.16)', borderRadius: 8, padding: '6px 12px', display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ fontSize: 13 }}>✈️</span>
              <span style={{ color: C.travelGreen, fontSize: '11.5px', fontWeight: 600 }}>Domestic & International Travel Insurance</span>
            </div>
          </div>
          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', background: '#FAFAFD', padding: '12px 0 6px', display: 'flex', flexDirection: 'column' }} className="igloo-scroll">
            {messages.map(m => <Bubble key={m.id} msg={m}/>)}
            {typing && <TypingDots/>}
            {chips.length > 0 && !typing && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '8px 14px 4px', animation: 'igFadeUp 0.3s ease' }}>
                {chips.map(q => <Chip key={q} label={q} onClick={() => send(q)}/>)}
              </div>
            )}
            <div ref={bottomRef}/>
          </div>
          {/* Input */}
          <div style={{ borderTop: `1px solid ${C.border}`, background: C.white, padding: '10px 12px', display: 'flex', alignItems: 'flex-end', gap: 9 }}>
            <div style={{ flex: 1, background: C.bgLight, borderRadius: 14, border: `1.5px solid ${C.border}`, padding: '8px 13px' }}>
              <textarea ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }} onInput={e => { e.target.style.height = 'auto'; e.target.style.height = Math.min(e.target.scrollHeight, 96) + 'px'; }} placeholder="Type a message…" rows={1} style={{ width: '100%', border: 'none', background: 'transparent', outline: 'none', resize: 'none', fontSize: '13.5px', lineHeight: 1.5, fontFamily: 'Montserrat,sans-serif', fontWeight: 500, color: C.dark, maxHeight: 96 }}/>
            </div>
            <button onClick={() => send()} disabled={!input.trim() || typing} style={{ width: 40, height: 40, borderRadius: 11, background: input.trim() && !typing ? `linear-gradient(135deg,${C.primaryBlue},#6060ef)` : '#E5E5F0', border: 'none', cursor: input.trim() && !typing ? 'pointer' : 'default', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.16s', boxShadow: input.trim() ? '0 4px 12px rgba(78,78,235,0.28)' : 'none' }}>
              <SendIcon/>
            </button>
          </div>
          {/* Footer */}
          <div style={{ background: C.white, borderTop: `1px solid ${C.border}`, padding: '6px 14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, flexShrink: 0 }}>
            <span style={{ fontSize: '10.5px', color: C.darkSub, fontWeight: 500 }}>Powered by</span>
            <span style={{ fontWeight: 900, fontSize: 12, color: C.primaryBlue, fontFamily: 'Montserrat,sans-serif' }}>igloo</span>
            <span style={{ fontWeight: 700, fontSize: 9, color: C.travelGreen, fontFamily: 'Montserrat,sans-serif' }}>travel</span>
          </div>
        </div>
      )}
    </>
  );
}

// ── Page sections ──
function NavBar() {
  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(8px)', borderBottom: '1px solid #f0f0f8', height: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 48px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontWeight: 900, fontSize: 24, color: C.primaryBlue, fontFamily: 'Montserrat,sans-serif' }}>igloo</span>
          <span style={{ fontWeight: 700, fontSize: 12, color: C.travelGreen, fontFamily: 'Montserrat,sans-serif', marginTop: 4 }}>travel</span>
        </div>
        {['Products ▾', 'Partnership', 'About us', 'Blog'].map(item => (
          <span key={item} style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 15, color: C.dark, cursor: 'pointer' }}>{item}</span>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 15, color: C.dark, cursor: 'pointer' }}>EN ▾</span>
        <button style={{ padding: '9px 22px', borderRadius: 100, border: `1.5px solid ${C.primaryBlue}`, background: 'transparent', color: C.primaryBlue, fontFamily: 'Montserrat,sans-serif', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>Log in</button>
        <button style={{ padding: '9px 22px', borderRadius: 100, border: 'none', background: C.primaryBlue, color: C.white, fontFamily: 'Montserrat,sans-serif', fontWeight: 600, fontSize: 14, cursor: 'pointer', boxShadow: '0 4px 12px rgba(78,78,235,0.3)' }}>Sign up</button>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <div style={{ position: 'relative', height: 580, marginTop: 68, overflow: 'hidden', background: 'linear-gradient(135deg, #2a2a7c 0%, #4E4EEB 50%, #6a6af0 100%)' }}>
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <svg viewBox="0 0 1440 200" fill="none" preserveAspectRatio="none" style={{ width: '100%', height: 200 }}>
          <path d="M0 100 Q360 0 720 60 Q1080 120 1440 30 L1440 200 L0 200 Z" fill={C.primaryBlue}/>
        </svg>
      </div>
      <div style={{ position: 'absolute', top: '50%', left: 80, transform: 'translateY(-60%)' }}>
        <h1 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 60, lineHeight: '68px', margin: 0 }}>
          <span style={{ color: C.travelGreen }}>Travel </span>
          <span style={{ color: C.white }}>Insurance</span>
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontFamily: 'Montserrat,sans-serif', fontWeight: 500, fontSize: 18, marginTop: 16, maxWidth: 480, lineHeight: 1.6 }}>
          Protect your journey with comprehensive coverage from trusted insurers. Get a quote in minutes.
        </p>
      </div>
      <div style={{ position: 'absolute', bottom: -80, left: '50%', transform: 'translateX(-50%)', width: 'calc(100% - 160px)', maxWidth: 1000, display: 'flex', gap: 20 }}>
        {[{ icon: '🇮🇩', title: 'Domestic Travel Insurance' }, { icon: '🌍', title: 'International Travel Insurance' }].map(card => (
          <div key={card.title} style={{ flex: 1, background: C.white, borderRadius: 16, padding: '28px 32px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, boxShadow: '0 4px 20px rgba(78,78,235,0.12)' }}>
            <span style={{ fontSize: 40 }}>{card.icon}</span>
            <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 17, color: C.dark, textAlign: 'center' }}>{card.title}</div>
            <button style={{ padding: '12px 32px', borderRadius: 100, border: 'none', background: C.primaryBlue, color: C.white, fontFamily: 'Montserrat,sans-serif', fontWeight: 600, fontSize: 15, cursor: 'pointer', width: '100%', boxShadow: '0 4px 14px rgba(78,78,235,0.3)' }}>Get quote</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function PartnersBar() {
  return (
    <div style={{ background: C.primaryBlue, marginTop: 100, padding: '0 80px', height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40 }}>
      {['Zurich', 'Sompo', 'Tugu'].map(name => (
        <span key={name} style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 20, color: 'rgba(255,255,255,0.85)', letterSpacing: 1 }}>{name}</span>
      ))}
      <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 18 }}>×</span>
      <span style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 20, color: 'rgba(255,255,255,0.9)' }}>igloo</span>
    </div>
  );
}

function WhySection() {
  const items = [
    { icon: '🧳', title: 'Travel inconvenience cover', desc: 'Lost baggage, delayed or cancelled flights? Get reimbursed for the hassle.' },
    { icon: '🏥', title: 'Medical expenses cover', desc: 'Unexpected medical bills abroad can be costly. We help cover these expenses.' },
    { icon: '🛡️', title: 'Accident protection', desc: 'Get covered for unforeseen mishaps during your travels.' },
  ];
  return (
    <div style={{ padding: '70px 80px', background: C.white }}>
      <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 30, textAlign: 'center', color: C.dark, marginBottom: 40 }}>Why you need travel insurance</h2>
      <div style={{ display: 'flex', gap: 20 }}>
        {items.map(item => (
          <div key={item.title} style={{ flex: 1, background: C.bgLight, borderRadius: 16, padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ width: 56, height: 56, borderRadius: 12, background: `linear-gradient(135deg,${C.primaryBlue}22,${C.primaryBlue}11)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>{item.icon}</div>
            <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 18, color: C.dark }}>{item.title}</div>
            <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 500, fontSize: 14, color: C.darkSub, lineHeight: 1.6 }}>{item.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReviewsSection() {
  const reviews = [
    { name: 'Aurelius Thaddeus', text: '"I love igloo — their customer service is lightning fast! Definitely my first choice."' },
    { name: 'Priya Sharma', text: '"Bought my policy in under 5 minutes. Claims were hassle-free!"' },
    { name: 'Marcus Lim', text: '"Had a medical emergency abroad and their support was incredible."' },
  ];
  return (
    <div style={{ padding: '70px 80px', background: C.white }}>
      <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 30, textAlign: 'center', color: C.dark, marginBottom: 40 }}>What our customers say</h2>
      <div style={{ display: 'flex', gap: 24 }}>
        {reviews.map(r => (
          <div key={r.name} style={{ flex: 1, background: C.white, borderRadius: 16, padding: 20, boxShadow: '0 2px 10px rgba(0,0,0,0.09)', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <p style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 500, fontSize: 14, color: C.dark, lineHeight: 1.6, flex: 1, margin: 0 }}>{r.text}</p>
            <div>
              <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 14, color: C.dark }}>{r.name}</div>
              <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 600, fontSize: 12, color: C.travelGreen, marginTop: 2 }}>Travel insurance</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FAQSection() {
  const [openIdx, setOpenIdx] = useState(null);
  const faqs = [
    { q: 'What is travel insurance?', a: 'Travel insurance provides financial protection against unexpected events before or during your trip — medical emergencies, trip cancellations, lost baggage, and more.' },
    { q: 'What types of travel insurance do you offer?', a: 'We offer Domestic and International plans from Zurich, Sompo, and Tugu, with tiers from Basic to Premiere.' },
    { q: 'Why do I need travel insurance?', a: 'Travel insurance protects you from financial losses due to medical emergencies, trip disruptions, and baggage issues abroad.' },
    { q: 'How do I file a claim?', a: 'Contact us at cs.id@iglooinsure.com or call +6221 5088-6381. Have your policy number and supporting documents ready.' },
  ];
  return (
    <div style={{ padding: '70px 80px', background: C.white }}>
      <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 30, textAlign: 'center', color: C.dark, marginBottom: 40 }}>Frequently asked questions</h2>
      {faqs.map((f, i) => (
        <div key={f.q}>
          <div onClick={() => setOpenIdx(openIdx === i ? null : i)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', cursor: 'pointer' }}>
            <span style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 16, color: C.dark }}>{f.q}</span>
            <span style={{ fontSize: 20, color: C.primaryBlue, fontWeight: 300, transform: openIdx === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>⌄</span>
          </div>
          {openIdx === i && <p style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 500, fontSize: 14, color: C.darkSub, lineHeight: 1.7, paddingBottom: 16, margin: 0 }}>{f.a}</p>}
          {i < faqs.length - 1 && <div style={{ height: 1, background: 'rgba(0,0,0,0.08)' }}/>}
        </div>
      ))}
    </div>
  );
}

function ContactSection() {
  return (
    <div style={{ padding: '70px 80px', background: C.white }}>
      <div style={{ textAlign: 'center', marginBottom: 40 }}>
        <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 30, color: C.dark, marginBottom: 8 }}>We're here for you</h2>
        <p style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 400, fontSize: 15, color: C.darkSub, margin: 0 }}>Monday to Friday, 10:00am to 5:00pm.</p>
      </div>
      <div style={{ display: 'flex', gap: 20 }}>
        {[{ icon: '📧', label: 'Email', value: 'cs.id@iglooinsure.com' }, { icon: '📞', label: 'Phone', value: '+6221 5088-6381' }, { icon: '💬', label: 'WhatsApp', value: '+62 877-6686-0381' }].map(c => (
          <div key={c.label} style={{ flex: 1, background: C.white, borderRadius: 16, padding: '28px 24px', display: 'flex', gap: 16, alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <span style={{ fontSize: 36 }}>{c.icon}</span>
            <div>
              <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: 17, color: C.dark }}>{c.label}</div>
              <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 500, fontSize: 14, color: C.darkSub, marginTop: 4 }}>{c.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer style={{ background: '#424242', padding: '60px 80px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 40 }}>
        <div style={{ maxWidth: 300 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 16 }}>
            <span style={{ fontWeight: 900, fontSize: 22, color: '#fff', fontFamily: 'Montserrat,sans-serif' }}>igloo</span>
            <span style={{ fontWeight: 700, fontSize: 10, color: C.travelGreen, fontFamily: 'Montserrat,sans-serif', marginTop: 3 }}>travel</span>
          </div>
          <p style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 400, fontSize: 12, color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, margin: 0 }}>PT Solusiutama Tekno Broker Asuransi, licensed and supervised by OJK.</p>
        </div>
        {[['Homepage', 'Pet insurance', 'Travel insurance'], ['About us', 'Blog', 'Contact us', 'Privacy policy']].map((col, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {col.map(item => <span key={item} style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 500, fontSize: 14, color: 'rgba(255,255,255,0.85)', cursor: 'pointer' }}>{item}</span>)}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 40, borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 24, fontFamily: 'Montserrat,sans-serif', fontWeight: 400, fontSize: 12, color: 'rgba(255,255,255,0.45)', textAlign: 'center' }}>
        © 2026 Igloo Insurance. All rights reserved.
      </div>
    </footer>
  );
}

// ── Main App ──
export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #fff; }
        @keyframes igBounce { 0%,80%,100%{transform:translateY(0);opacity:0.4} 40%{transform:translateY(-5px);opacity:1} }
        @keyframes igFadeUp { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes igPopIn { from{opacity:0;transform:scale(0.88) translateY(16px)} to{opacity:1;transform:scale(1) translateY(0)} }
        @keyframes igPulse { 0%,100%{box-shadow:0 0 0 0 rgba(0,224,139,0.5)} 50%{box-shadow:0 0 0 9px rgba(0,224,139,0)} }
        .igloo-scroll::-webkit-scrollbar { width: 4px; }
        .igloo-scroll::-webkit-scrollbar-thumb { background: #e0e0f0; border-radius: 4px; }
        .igloo-scroll::-webkit-scrollbar-track { background: transparent; }
      `}</style>
      <div style={{ minHeight: '100vh', background: C.white }}>
        <NavBar/>
        <HeroSection/>
        <PartnersBar/>
        <WhySection/>
        <ReviewsSection/>
        <FAQSection/>
        <ContactSection/>
        <Footer/>
      </div>
      <ChatBot/>
    </>
  );
}
