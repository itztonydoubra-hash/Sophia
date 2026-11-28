import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { Phone, AlertCircle, Clock, Zap } from 'lucide-react';
import { practice } from '../../data/practice';

const types = [
  { e:'🦷', t:'Severe Toothache',       d:'Constant or throbbing pain, especially at night.' },
  { e:'🫧', t:'Dental Abscess',          d:'Swelling, fever or spreading infection — seek same-day care.' },
  { e:'💔', t:'Knocked-Out Tooth',       d:'Act within 30 minutes — keep tooth moist, call immediately.' },
  { e:'🔧', t:'Broken Crown or Filling', d:'Sharp edges or sensitivity following a breakage.' },
  { e:'🩸', t:'Mouth Bleeding',          d:'Persistent or uncontrolled bleeding from gums or tissue.' },
  { e:'😬', t:'Cracked or Chipped Tooth',d:'Painful crack affecting eating, biting or temperature.' },
];

export default function EmergencyBanner() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section bg-navy-950 relative overflow-hidden" ref={ref} aria-labelledby="emergency-heading">
      <div className="absolute inset-0 bg-dot-navy pointer-events-none" aria-hidden="true"/>
      {[
        {pos:'top-10 right-10', size:'w-64 h-64', del:'0s'},
        {pos:'bottom-10 left-10',size:'w-48 h-48', del:'2s'},
      ].map((o,i)=>(
        <div key={i} className={`absolute ${o.pos} ${o.size} rounded-full border border-red-500/10 pointer-events-none`}
             style={{animation:`float 7s ease-in-out infinite`,animationDelay:o.del}} aria-hidden="true"/>
      ))}

      <div className="wrap relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-start">

          {/* Left */}
          <div className={inView?'animate-slide-left':'opacity-0'}>
            <div className="pill bg-red-900/40 text-red-300 border border-red-700/40 mb-5">
              <Zap size={13} className="fill-red-400"/> Emergency Dental Care
            </div>
            <h2 id="emergency-heading" className="display-md text-white mb-5 leading-tight">
              Dental Emergency?<br/>
              <span className="text-red-400">We Are Here for You.</span>
            </h2>
            <p className="text-white/65 leading-relaxed mb-6 text-base">
              Dental emergencies do not wait for convenient times. We reserve urgent slots every day — call us as early as possible and we will do everything we can to see you the same day.
            </p>

            {/* Call now */}
            <div className="bg-red-900/30 border border-red-700/40 rounded-2xl p-6 mb-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center animate-pulse-soft">
                  <Phone size={22} className="text-white"/>
                </div>
                <div>
                  <p className="text-white/60 text-xs uppercase tracking-wider mb-0.5">Call now for emergency care</p>
                  <a href={`tel:${practice.contact.phoneRaw}`}
                     className="text-white font-bold text-2xl hover:text-red-300 transition-colors">
                    {practice.contact.emergencyPhone}
                  </a>
                </div>
              </div>
              <p className="text-white/55 text-xs">
                Outside hours? Call <strong className="text-white">NHS 111</strong> (free, 24/7) ·
                Life-threatening: <strong className="text-white">999</strong> or A&amp;E
              </p>
            </div>

            <div className="glass rounded-xl p-4 flex items-start gap-3">
              <Clock size={15} className="text-sky-base mt-0.5 shrink-0"/>
              <p className="text-white/65 text-sm">
                Emergency appointment slots are held every day during opening hours.
                Call as early as possible — urgent cases are always prioritised.
              </p>
            </div>

            <Link to="/emergencies" className="inline-flex items-center gap-2 text-red-300 text-sm font-semibold mt-5 hover:text-red-200 transition-colors group">
              Full emergency guidance →
            </Link>
          </div>

          {/* Right */}
          <div className={inView?'animate-slide-right':'opacity-0'}>
            <p className="text-white/55 text-xs uppercase tracking-widest font-semibold mb-4 flex items-center gap-2">
              <AlertCircle size={13}/> Common emergencies we treat
            </p>
            <div className="grid grid-cols-2 gap-3">
              {types.map((em,i)=>(
                <div key={em.t}
                  className={`glass rounded-xl p-4 hover:bg-white/8 transition-colors ${inView?'animate-fade-up':'opacity-0'}`}
                  style={{animationDelay:`${i*70}ms`}}>
                  <div className="text-2xl mb-2">{em.e}</div>
                  <h3 className="text-white font-semibold text-xs mb-1">{em.t}</h3>
                  <p className="text-white/45 text-xs leading-relaxed">{em.d}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 bg-amber-900/30 border border-amber-700/40 rounded-xl p-4">
              <div className="flex gap-3">
                <AlertCircle size={15} className="text-amber-400 shrink-0 mt-0.5"/>
                <p className="text-amber-200/70 text-xs leading-relaxed">
                  <strong className="text-amber-300">Important:</strong> Facial swelling spreading to the neck, difficulty breathing or swallowing — call <strong className="text-white">999</strong> immediately or attend A&amp;E.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
