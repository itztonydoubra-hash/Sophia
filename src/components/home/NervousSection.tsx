import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { Heart, MessageCircle, Clock, Shield, Users, Smile } from 'lucide-react';

const supports = [
  { icon: MessageCircle, title:'Tell Us Before You Arrive', text:'Let us know you feel anxious when booking — we will ensure the right clinician sees you, with extra time allocated.', c:'text-blue-500',   bg:'bg-blue-50'    },
  { icon: Clock,         title:'Unhurried Appointments',   text:'We never rush. Nervous patient slots are longer — there is always time to pause, breathe and ask questions.',               c:'text-purple-500', bg:'bg-purple-50'  },
  { icon: Smile,         title:'Tell-Show-Do Technique',  text:'We explain every step in plain language before we do it. No surprises, no sudden movements — ever.',                       c:'text-green-500',  bg:'bg-green-50'   },
  { icon: Shield,        title:'Your Stop Signal',        text:'We agree a simple signal at the start of your appointment. Raise your hand and we stop immediately — no questions asked.',  c:'text-sky-base',   bg:'bg-sky-pale'   },
  { icon: Users,         title:'Bring Someone With You',  text:'You are very welcome to bring a friend or family member for support — in the waiting room or in the surgery.',               c:'text-amber-500',  bg:'bg-amber-50'   },
  { icon: Heart,         title:'Sedation Options',        text:'[PLACEHOLDER: Confirm with practice whether conscious sedation is available, and update this card accordingly.]',           c:'text-rose-500',   bg:'bg-rose-50'    },
];

export default function NervousSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section bg-white relative overflow-hidden" ref={ref} aria-labelledby="nervous-heading">
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-sky-pale rounded-full pointer-events-none" aria-hidden="true"/>
      <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-slate-light rounded-full pointer-events-none" aria-hidden="true"/>

      <div className="wrap relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div className={inView?'animate-slide-left':'opacity-0'}>
            <div className="pill bg-blue-50 text-blue-700 mb-5">
              <Heart size={13} className="fill-blue-400"/> Nervous Patients
            </div>
            <h2 id="nervous-heading" className="display-md text-navy-800 mb-5">
              You Are Not Alone —<br/>
              <span className="text-gradient">We Understand.</span>
            </h2>
            <p className="body-lg mb-4">
              Dental anxiety is one of the most common fears — it is estimated that up to 25% of adults in the UK experience some level of dental fear. At Blue Raven Dental and Facial Cosmetics, we have extensive experience in caring for nervous patients of all ages.
            </p>
            <p className="body-lg mb-6">
              Many of our most loyal patients first came to us feeling very anxious. With patience and the right support, they now attend regularly and maintain excellent oral health.
            </p>

            <div className="bg-sky-pale border-l-4 border-sky-base rounded-r-2xl p-5 mb-8">
              <p className="text-navy-700 font-semibold text-sm mb-1">💙 A message for nervous patients:</p>
              <p className="text-slate-dark text-sm italic leading-relaxed">
                "Whatever your previous experience of dentistry, we want to show you it can be gentle, kind and completely within your control. Please reach out — we are here to help."
              </p>
            </div>

            <div className="flex gap-3 flex-wrap">
              <Link to="/new-patients#nervous" className="btn-navy text-sm"><Heart size={14}/> Nervous Patient Info</Link>
              <Link to="/contact" className="btn-outline-navy text-sm">Talk to Us First</Link>
            </div>

            <div className="mt-8 bg-slate-light rounded-2xl p-5 flex items-center gap-6">
              <div className="text-center flex-1">
                <div className="text-2xl font-bold text-navy-800">25%</div>
                <div className="text-slate-dark text-xs">of UK adults have dental anxiety</div>
              </div>
              <div className="w-px h-10 bg-slate-200"/>
              <div className="text-center flex-1">
                <div className="text-2xl font-bold text-sky-base">100%</div>
                <div className="text-slate-dark text-xs">judgement-free care</div>
              </div>
            </div>
          </div>

          {/* Right grid */}
          <div className={`grid sm:grid-cols-2 gap-4 ${inView?'animate-slide-right':'opacity-0'}`}>
            {supports.map((s,i)=>{
              const Icon = s.icon;
              return (
                <div key={s.title} className={`card p-5 ${inView?'animate-fade-up':'opacity-0'}`} style={{animationDelay:`${i*80}ms`}}>
                  <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
                    <Icon size={18} className={s.c}/>
                  </div>
                  <h3 className="font-semibold text-navy-800 text-sm mb-1.5">{s.title}</h3>
                  <p className="text-slate-dark text-xs leading-relaxed">{s.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
