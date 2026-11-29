import { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User, AlertTriangle } from 'lucide-react';
import { practice } from '../../data/practice';

interface Msg { id: string; role: 'assistant'|'user'; text: string; }

// ─── Local knowledge-base — zero external AI calls ───────────────
function respond(input: string): string {
  const q = input.toLowerCase().trim();

  if (/hello|hi |hey|good (morning|afternoon|evening)/i.test(q))
    return `Hello! 👋 Welcome to Blue Raven Dental and Facial Cosmetics' digital assistant.\n\nI can help with questions about our practice, treatments, opening hours and booking. How can I help today?\n\n*Note: I cannot provide clinical advice or diagnose conditions. For medical concerns, please contact our team directly.*`;

  if (/999|a&e|ambulance|can't breathe|breathing|swallow/i.test(q))
    return `🚨 **This sounds like a medical emergency.**\n\nIf you are having difficulty breathing or swallowing, please **call 999** or go to your nearest A&E **immediately**. Do not wait for a dental appointment.`;

  if (/emergency|urgent|abscess|severe pain|knocked.out|broken tooth/i.test(q))
    return `🚨 **Dental Emergency**\n\nPlease call us immediately on **${practice.contact.phone}** — we reserve emergency slots every day.\n\n**Outside opening hours:** Call **NHS 111** (free, 24/7) for urgent dental advice.\n\n*I cannot assess symptoms — please seek professional care promptly.*`;

  if (/hours?|open|clos|when.*open/i.test(q))
    return `🕐 **Opening Hours**\n\n${practice.hours.map(h=>`**${h.day}:** ${h.hours}`).join('\n')}\n\n*All hours are placeholder — please verify with the practice before launch.*`;

  if (/address|location|where|direct|park|find.*us/i.test(q))
    return `📍 **Our Address**\n\n**Blue Raven Dental and Facial Cosmetics**\n2-4 Halfway Road, Halfway\nMinter on Sea, Sheerness, Kent, ME12 3AU\n\nFind us on [Google Maps](${practice.address.mapsLink}).\n\n[PLACEHOLDER: Add specific directions and parking info before launch.]`;

  if (/book|appoint|schedule|see.*dentist|visit/i.test(q))
    return `📅 **Booking an Appointment**\n\n• **Online:** Use our [booking form](/contact#book)\n• **Phone:** Call us on **${practice.contact.phone}**\n• **WhatsApp:** Message ${practice.contact.whatsapp}\n\nNew patients are very welcome — please mention if you are registering for the first time.`;

  if (/nhs|national health|band 1|band 2|band 3/i.test(q))
    return `🏥 **NHS Dental Treatment**\n\nBlue Raven Dental and Facial Cosmetics is proud to offer NHS dental treatment.\n\n**NHS treatment includes:**\n• Examinations (Band 1)\n• Fillings & extractions (Band 2)\n• Crowns & dentures (Band 3)\n• **Free for all under-18s**\n\n*Current NHS availability: [PLACEHOLDER — confirm with practice]*\n\nCall **${practice.contact.phone}** to enquire about NHS registration.`;

  if (/private|cost|price|fee|how much|payment/i.test(q))
    return `💎 **Private Treatment Pricing**\n\nWe offer a full range of private treatments including:\n\n• Teeth whitening — from [£XXX] PLACEHOLDER\n• Dental implants — from [£X,XXX] PLACEHOLDER\n• Invisalign — from [£X,XXX] PLACEHOLDER\n• Composite bonding — from [£XXX/tooth] PLACEHOLDER\n\n*All prices are placeholder — verify with practice before launch.*\n\nBook a consultation via our [Contact page](/contact) or call **${practice.contact.phone}**.`;

  if (/nervous|anxious|anxiety|scared|afraid|phobia|fear/i.test(q))
    return `💙 **Support for Nervous Patients**\n\nYou are not alone — dental anxiety is very common, and we have extensive experience with nervous patients.\n\n**How we help:**\n• Unhurried, gentle appointments\n• Full explanation before every step\n• Agree a stop signal at the start\n• Bring a friend or family member\n• Sedation options [PLACEHOLDER: confirm with practice]\n\nPlease mention your anxiety when booking so we can prepare. 💙\n\nCall **${practice.contact.phone}** or visit our [New Patients page](/new-patients).`;

  if (/white|whiten/i.test(q))
    return `✨ **Teeth Whitening**\n\nWe offer professionally supervised whitening — both take-home trays and in-surgery options.\n\n• Lightens teeth by up to 8 shades\n• Safe, dentist-supervised treatment\n• Custom-fitted trays\n• Results last 1–3 years\n\n*Not available on the NHS.*\n\nSee our [Teeth Whitening page](/treatments/teeth-whitening) or call **${practice.contact.phone}**.`;

  if (/implant/i.test(q))
    return `🔬 **Dental Implants**\n\nThe gold standard for replacing missing teeth — permanent, natural-looking, and designed to last a lifetime.\n\n• Titanium implant + porcelain crown\n• Preserves jawbone structure\n• No adhesives or removal\n• Treatment: 3–6 months\n\n*Not available on the NHS.*\n\nSee our [Implants page](/treatments/dental-implants) or book a consultation.`;

  if (/invisalign|aligner|brace/i.test(q))
    return `😁 **Invisalign Clear Aligners**\n\nVirtually invisible, removable aligners — no metal braces.\n\n• Nearly invisible during treatment\n• Removable for eating and brushing\n• 6–18 months treatment time\n• 3D digital planning with preview\n\nBook a free consultation via our [Contact page](/contact).`;

  if (/child|children|kid|baby|teen|young/i.test(q))
    return `🌈 **Children's Dentistry**\n\nNHS dental treatment is **FREE for all under-18s**.\n\nWe recommend bringing children when their first tooth appears. Our child-friendly approach makes dental visits a positive experience.\n\nSee our [Children's Dentistry page](/treatments/childrens-dentistry).`;

  if (/register|new patient|join|sign up/i.test(q))
    return `👋 **Registering as a New Patient**\n\nWe welcome NHS and private patients.\n\n1. Call **${practice.contact.phone}** or fill in our [online form](/contact#book)\n2. We book your initial examination\n3. Complete a short health questionnaire\n4. Your first visit — full examination and care plan\n\n[PLACEHOLDER: Confirm current NHS patient availability with the practice.]`;

  if (/gdc|regulation|regulated|dentists act|cqc|compliance/i.test(q))
    return `⚖️ **Regulation & Compliance**\n\nBlue Raven Dental and Facial Cosmetics operates under full UK dental regulation:\n\n• **Dentists Act 1984** — primary UK dental legislation\n• **GDC** — all clinicians hold current GDC registration\n• **CQC** — registered with the Care Quality Commission\n• **NHS England** — provider of NHS dental services\n\nSee our [About page](/about#compliance) or visit [gdc-uk.org](https://www.gdc-uk.org).`;

  if (/complaint|complain|unhappy|dissatisfied/i.test(q))
    return `📋 **Making a Complaint**\n\nWe take all feedback seriously.\n\n1. Speak to our Practice Manager first\n2. Submit a written complaint if unresolved\n3. Escalate to the DCS (private) or NHS England (NHS) after 8 weeks\n\nFull details on our [Complaints page](/complaints) or contact us at **${practice.contact.email}**.`;

  return `I'm here to help with general information about Blue Raven Dental and Facial Cosmetics. Try asking about:\n\n🦷 Specific treatments\n📅 How to book an appointment\n🕐 Opening hours\n📍 Where to find us\n🏥 NHS vs private\n🚨 Dental emergencies\n\nOr reach our team directly:\n📞 **${practice.contact.phone}**\n📧 **${practice.contact.email}**\n\n*I cannot provide clinical advice or diagnose conditions. For medical concerns, please contact our dental team.*`;
}

const QUICK = [
  'How do I book an appointment?',
  'Are you accepting NHS patients?',
  'What are your opening hours?',
  'I have a dental emergency',
  'Support for nervous patients',
];

export default function Assistant() {
  const [open, setOpen]       = useState(false);
  const [msgs, setMsgs]       = useState<Msg[]>([{
    id:'0', role:'assistant',
    text:`Hello! 👋 Welcome to Blue Raven Dental and Facial Cosmetics' digital assistant.\n\nI can answer general questions about our practice, treatments, opening hours and booking.\n\n⚠️ I cannot provide clinical advice. For medical concerns call us on **${practice.contact.phone}** or dial **NHS 111**.`,
  }]);
  const [input, setInput]     = useState('');
  const [typing, setTyping]   = useState(false);
  const bottom                = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = () => setOpen(true);
    window.addEventListener('openAssistant', fn);
    return () => window.removeEventListener('openAssistant', fn);
  }, []);

  useEffect(() => { bottom.current?.scrollIntoView({ behavior:'smooth' }); }, [msgs]);

  const send = (text?: string) => {
    const t = (text ?? input).trim();
    if (!t) return;
    setMsgs(m => [...m, { id: Date.now().toString(), role:'user', text: t }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setMsgs(m => [...m, { id: (Date.now()+1).toString(), role:'assistant', text: respond(t) }]);
      setTyping(false);
    }, 600 + Math.random() * 400);
  };

  const fmt = (text: string) =>
    text.split('\n').map((line, i) => {
      if (!line.trim()) return <div key={i} className="h-1"/>;
      const bold = line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      return <p key={i} className="my-0.5 text-xs leading-relaxed" dangerouslySetInnerHTML={{ __html: bold }}/>;
    });

  return (
    <>
      {/* Trigger */}
      <button onClick={() => setOpen(true)}
        className="chat-trigger group" aria-label="Open dental assistant">
        <span className="text-xl group-hover:scale-110 transition-transform">🦷</span>
        {!open && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-sky-base rounded-full text-white text-xs flex items-center justify-center font-bold animate-pulse-soft">
            ?
          </span>
        )}
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed bottom-24 right-4 z-[70] w-80 md:w-96 bg-white rounded-2xl shadow-navy-lg border border-slate-100 flex flex-col overflow-hidden animate-scale-in max-h-[82vh]">

          {/* Header */}
          <div className="navy-gradient px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-sky-base/30 rounded-full flex items-center justify-center text-lg">🦷</div>
              <div>
                <div className="text-white font-semibold text-sm">Dental Assistant</div>
                <div className="text-white/55 text-xs flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-soft inline-block"/>
                  Blue Raven Dental
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-white/60 hover:text-white transition-colors p-1" aria-label="Close">
              <X size={17}/>
            </button>
          </div>

          {/* Disclaimer */}
          <div className="bg-amber-50 border-b border-amber-100 px-4 py-2 flex gap-2">
            <AlertTriangle size={12} className="text-amber-500 shrink-0 mt-0.5"/>
            <p className="text-amber-700 text-[11px] leading-tight">General info only — not clinical advice. For urgent concerns call us or NHS 111.</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0 max-h-72">
            {msgs.map(m => (
              <div key={m.id} className={`flex gap-2 ${m.role==='user'?'flex-row-reverse':''}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${m.role==='assistant'?'bg-navy-800':'bg-sky-base'}`}>
                  {m.role==='assistant' ? <Bot size={12} className="text-white"/> : <User size={12} className="text-white"/>}
                </div>
                <div className={`max-w-[86%] rounded-2xl px-3.5 py-3 ${m.role==='assistant'?'bg-slate-light text-slate-text rounded-tl-sm':'bg-navy-800 text-white rounded-tr-sm'}`}>
                  {fmt(m.text)}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex gap-2">
                <div className="w-6 h-6 rounded-full bg-navy-800 flex items-center justify-center">
                  <Bot size={12} className="text-white"/>
                </div>
                <div className="bg-slate-light rounded-2xl rounded-tl-sm px-3.5 py-3">
                  <div className="flex gap-1">
                    {[0,1,2].map(i=><div key={i} className="w-1.5 h-1.5 bg-slate-mid rounded-full animate-bounce" style={{animationDelay:`${i*150}ms`}}/>)}
                  </div>
                </div>
              </div>
            )}
            <div ref={bottom}/>
          </div>

          {/* Quick questions (first visit) */}
          {msgs.length <= 1 && (
            <div className="px-4 pb-2">
              <p className="text-slate-mid text-[11px] mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-1.5">
                {QUICK.map(q => (
                  <button key={q} onClick={() => send(q)}
                    className="text-[11px] bg-sky-pale text-navy-700 border border-sky-soft px-2.5 py-1.5 rounded-lg hover:bg-sky-base hover:text-white transition-all duration-200">
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-3 border-t border-slate-100">
            <div className="flex gap-2">
              <input type="text" value={input} onChange={e=>setInput(e.target.value)}
                onKeyDown={e=>e.key==='Enter'&&send()}
                placeholder="Type your question..."
                className="flex-1 text-xs px-3 py-2.5 rounded-xl border border-slate-200 bg-slate-light focus:outline-none focus:ring-2 focus:ring-sky-base"
                aria-label="Type your message"/>
              <button onClick={() => send()} disabled={!input.trim()}
                className="w-9 h-9 bg-navy-800 text-white rounded-xl flex items-center justify-center hover:bg-sky-base transition-colors disabled:opacity-40"
                aria-label="Send">
                <Send size={14}/>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
