import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { Calendar, Phone, MessageCircle, CheckCircle2, ArrowRight } from 'lucide-react';
import { practice } from '../../data/practice';

export default function BookingCTA() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const steps = [
    { n:'1', t:'Request Your Appointment', d:'Online, by phone or WhatsApp — whichever suits you best.' },
    { n:'2', t:'We Confirm Your Slot',     d:'We confirm within 2 hours during opening hours.' },
    { n:'3', t:'Complete Health Form',     d:'A short digital questionnaire sent to you before your visit.' },
    { n:'4', t:'Your First Visit',         d:'Arrive, relax and let our friendly team take care of the rest.' },
  ];

  return (
    <section className="section navy-gradient relative overflow-hidden" ref={ref} aria-labelledby="cta-heading">
      <div className="absolute inset-0 bg-dot-navy pointer-events-none" aria-hidden="true"/>
      {[{pos:'top-8 right-8',s:'w-72 h-72',d:'0s'},{pos:'bottom-8 left-8',s:'w-52 h-52',d:'2s'}].map((o,i)=>(
        <div key={i} className={`absolute ${o.pos} ${o.s} rounded-full border border-white/8 pointer-events-none`}
             style={{animation:`float 9s ease-in-out infinite`,animationDelay:o.d}} aria-hidden="true"/>
      ))}

      <div className="wrap relative z-10">
        <div className={`text-center mb-14 ${inView?'animate-fade-up':'opacity-0'}`}>
          <div className="pill bg-white/10 text-white border border-white/15 mb-4">
            <Calendar size={13}/> Ready to Book?
          </div>
          <h2 id="cta-heading" className="display-md text-white mb-5">
            Take the First Step<br/>Towards Your Best Smile
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            NHS and private appointments available. No hidden charges. Friendly, gentle care.
          </p>
        </div>

        {/* Steps */}
        <div className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12 ${inView?'animate-fade-up delay-100':'opacity-0'}`}>
          {steps.map((s,i)=>(
            <div key={s.n} className="relative">
              <div className="glass rounded-2xl p-5">
                <div className="w-8 h-8 bg-sky-base rounded-full flex items-center justify-center text-white font-bold text-sm mb-3">{s.n}</div>
                <h3 className="text-white font-semibold text-sm mb-1.5">{s.t}</h3>
                <p className="text-white/55 text-xs leading-relaxed">{s.d}</p>
              </div>
              {i < steps.length-1 && (
                <div className="hidden lg:flex absolute top-7 -right-2 w-4 items-center justify-center z-10">
                  <ArrowRight size={12} className="text-white/30"/>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA row */}
        <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-10 ${inView?'animate-fade-up delay-200':'opacity-0'}`}>
          <Link to="/contact#book" className="btn-white text-sm">
            <Calendar size={15}/> Book Online Now
          </Link>
          <a href={`tel:${practice.contact.phoneRaw}`} className="btn-outline-white text-sm">
            <Phone size={15}/> Call {practice.contact.phone}
          </a>
          <a href={`https://wa.me/${practice.contact.whatsapp}?text=Hello%2C+I%27d+like+to+book+an+appointment.`}
             target="_blank" rel="noopener noreferrer"
             className="btn-outline-white text-sm border-green-400 text-green-300 hover:bg-green-500 hover:text-white hover:border-green-500">
            <MessageCircle size={15}/> WhatsApp Us
          </a>
        </div>

        {/* Reassurance */}
        <div className={`flex flex-wrap justify-center gap-5 ${inView?'animate-fade-up delay-300':'opacity-0'}`}>
          {['NHS & Private welcome','No hidden charges','Gentle, friendly team','Emergency slots available','GDC registered practice'].map(p=>(
            <div key={p} className="flex items-center gap-2 text-white/60 text-sm">
              <CheckCircle2 size={13} className="text-sky-base"/> {p}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
