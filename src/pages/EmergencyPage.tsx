import { Phone, AlertCircle, Clock } from 'lucide-react';
import { practice } from '../data/practice';
import BookingCTA from '../components/home/BookingCTA';

const emergencies = [
  {
    emoji: '🦷',
    title: 'Severe Toothache',
    symptoms: ['Throbbing or constant pain', 'Pain that wakes you at night', 'Sensitivity to hot, cold or pressure', 'Swelling around the tooth'],
    action: 'Call us immediately — same-day emergency slots are available. Take over-the-counter pain relief (ibuprofen or paracetamol) while you wait.',
  },
  {
    emoji: '🤕',
    title: 'Dental Abscess',
    symptoms: ['Persistent throbbing pain', 'Swelling of the face, cheek or jaw', 'Fever or feeling unwell', 'Swollen or tender lymph nodes'],
    action: 'Call us urgently. A dental abscess is an infection requiring prompt treatment. If you have difficulty swallowing or breathing, call 999 immediately.',
  },
  {
    emoji: '😬',
    title: 'Knocked-Out Tooth',
    symptoms: ['Adult tooth completely knocked out', 'Tooth socket bleeding', 'Pain and swelling in the area'],
    action: 'Act within 30 minutes for the best chance of saving the tooth. Handle by the crown only — do not touch the root. Place in milk or hold in your cheek. Call us immediately.',
  },
  {
    emoji: '👑',
    title: 'Broken or Lost Crown / Bridge',
    symptoms: ['Crown or bridge fallen out', 'Exposed tooth causing sensitivity or pain', 'Sharp edges cutting gum or tongue'],
    action: 'Keep the crown safe if possible. Call us for an emergency appointment. Dental cement from a pharmacy can be used as a temporary fix.',
  },
  {
    emoji: '🩸',
    title: 'Mouth Bleeding',
    symptoms: ['Persistent bleeding after extraction', 'Spontaneous mouth or gum bleeding', 'Bleeding that will not stop with pressure'],
    action: 'Apply firm pressure with a clean cloth or gauze for 20 minutes. If bleeding is severe or does not stop, attend A&E or call 999.',
  },
  {
    emoji: '😣',
    title: 'Cracked or Broken Tooth',
    symptoms: ['Visible crack or fracture', 'Sharp pain when biting', 'Sensitivity to temperature', 'Jagged edges catching the tongue'],
    action: 'Rinse with warm water. Call us for a same-day or next-day emergency appointment. Avoid biting on the affected tooth.',
  },
  {
    emoji: '😟',
    title: 'Broken or Ill-Fitting Denture',
    symptoms: ['Cracked or broken denture plate', 'Denture causing pain or sores', 'Difficulty eating or speaking'],
    action: 'Do not attempt to repair a denture with superglue. Call us — we can often arrange emergency repairs or adjustments quickly.',
  },
  {
    emoji: '🌈',
    title: 'Child Dental Emergency',
    symptoms: ['Knocked-out baby or adult tooth', 'Severe toothache in a child', 'Broken tooth or facial swelling'],
    action: 'Call us immediately — we always prioritise children in pain. For a knocked-out baby tooth, do not replant it. For a knocked-out adult tooth, follow the same urgent procedure as adults.',
  },
];

export default function EmergencyPage() {
  return (
    <main className="page-enter">
      {/* Red hero */}
      <section className="bg-red-700 py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" aria-hidden="true"
             style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '24px 24px' }}/>
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/15 text-white border border-white/20 mb-5">
            <AlertCircle size={13}/> Same-Day Emergency Care
          </div>
          <h1 className="display-lg text-white mb-5">Dental Emergency?</h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto mb-8">
            We keep emergency slots every day. If you are in dental pain, do not wait — call us now and we will see you as soon as possible.
          </p>
          <a href={`tel:${practice.contact.phoneRaw}`}
             className="inline-flex items-center gap-3 bg-white text-red-700 font-bold text-lg px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200">
            <Phone size={22}/> {practice.contact.emergencyPhone}
          </a>
        </div>
      </section>

      {/* Call-now box */}
      <div className="bg-red-600 py-5">
        <div className="wrap flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-white">
            <Clock size={20}/>
            <div>
              <p className="font-bold text-sm">Emergency slots available every day</p>
              <p className="text-red-100 text-xs">Call as early as possible — slots fill quickly. Outside hours, call NHS 111.</p>
            </div>
          </div>
          <a href={`tel:${practice.contact.phoneRaw}`}
             className="shrink-0 bg-white text-red-700 font-bold text-sm px-6 py-3 rounded-xl hover:bg-red-50 transition-colors inline-flex items-center gap-2">
            <Phone size={15}/> Call Now
          </a>
        </div>
      </div>

      {/* Emergency types */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="text-center mb-12">
            <h2 className="display-md text-navy-800 mb-4">Common Dental Emergencies</h2>
            <p className="body-lg max-w-2xl mx-auto">
              Not sure if your situation is an emergency? Read the guide below — when in doubt, always call us.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6 mb-12">
            {emergencies.map((e) => (
              <div key={e.title} className="card p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-3xl shrink-0">{e.emoji}</div>
                  <h3 className="font-bold text-navy-800 text-lg">{e.title}</h3>
                </div>
                <div className="mb-4">
                  <p className="text-slate-mid text-xs font-semibold uppercase tracking-wide mb-2">Symptoms</p>
                  <ul className="space-y-1">
                    {e.symptoms.map(s => (
                      <li key={s} className="flex items-start gap-2 text-slate-dark text-sm">
                        <span className="text-red-500 shrink-0 mt-1">•</span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-red-50 rounded-xl p-3 border border-red-100">
                  <p className="text-red-800 text-xs font-semibold mb-1">What to do</p>
                  <p className="text-red-700 text-xs leading-relaxed">{e.action}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 4-step process */}
          <div className="bg-slate-light rounded-3xl p-8 mb-12">
            <h2 className="display-md text-navy-800 mb-6 text-center">What Happens When You Call</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { n: '1', icon: '📞', t: 'You Call Us', d: 'Call our emergency line as early as possible. Describe your pain and symptoms so we can prioritise appropriately.' },
                { n: '2', icon: '📅', t: 'We Book You In', d: 'We find the earliest available emergency slot — often the same day, sometimes within hours.' },
                { n: '3', icon: '🏥', t: 'You Are Seen', d: 'On arrival, you are seen promptly. We assess your situation, relieve pain and explain all options.' },
                { n: '4', icon: '📋', t: 'Treatment Plan', d: 'We provide immediate relief and agree a clear plan for any follow-up treatment required.' },
              ].map(step => (
                <div key={step.n} className="text-center">
                  <div className="relative mx-auto w-14 h-14 mb-4">
                    <div className="w-14 h-14 bg-navy-800 rounded-2xl flex items-center justify-center text-2xl">{step.icon}</div>
                    <div className="absolute -top-1.5 -right-1.5 w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-white text-xs font-bold">{step.n}</div>
                  </div>
                  <h3 className="font-bold text-navy-800 text-sm mb-2">{step.t}</h3>
                  <p className="text-slate-dark text-xs leading-relaxed">{step.d}</p>
                </div>
              ))}
            </div>
          </div>

          {/* NHS 111 and 999 guidance */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-sm">111</span>
                </div>
                <div>
                  <h3 className="font-bold text-navy-800">NHS 111 — Out of Hours</h3>
                  <p className="text-blue-700 text-xs font-semibold">Free · 24 hours · 7 days</p>
                </div>
              </div>
              <p className="text-slate-dark text-sm leading-relaxed mb-3">
                If you need urgent dental advice outside our opening hours, call <strong>NHS 111</strong> (free, available 24 hours a day). They can direct you to an out-of-hours dental service or give advice on managing pain until we reopen.
              </p>
              <a href="tel:111" className="inline-flex items-center gap-2 bg-blue-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-colors">
                <Phone size={14}/> Call 111
              </a>
            </div>

            <div className="bg-red-50 border border-red-100 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-sm">999</span>
                </div>
                <div>
                  <h3 className="font-bold text-navy-800">Emergency Services — 999</h3>
                  <p className="text-red-600 text-xs font-semibold">Life-threatening emergencies only</p>
                </div>
              </div>
              <p className="text-slate-dark text-sm leading-relaxed mb-3">
                Call <strong>999</strong> immediately if you experience: difficulty breathing or swallowing, severe swelling spreading to the neck or airway, or any signs of anaphylaxis. These are medical emergencies requiring immediate hospital treatment.
              </p>
              <a href="tel:999" className="inline-flex items-center gap-2 bg-red-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-red-700 transition-colors">
                <Phone size={14}/> Call 999
              </a>
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}
