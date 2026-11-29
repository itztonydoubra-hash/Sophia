import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { Shield, Heart, Award, Users, CheckCircle, Star } from 'lucide-react';

const pillars = [
  { icon: Shield, title:'GDC Regulated',    text:'Every dentist and clinical team member holds current GDC registration — the legal requirement for practising dentistry in the UK.',       colour:'text-sky-base',   bg:'bg-sky-pale'   },
  { icon: Heart,  title:'Genuinely Caring', text:'We take time to understand your concerns. Whether you are anxious, in pain or simply due a check-up, our approach is always patient-first.', colour:'text-rose-500', bg:'bg-rose-50'    },
  { icon: Award,  title:'Clinical Excellence',text:'Our team invest in continuous professional development, bringing modern techniques and evidence-based care to every appointment.',          colour:'text-amber-500',  bg:'bg-amber-50'   },
  { icon: Users,  title:'Community Practice', text:'We are proud to be part of the Minster on Sea and Sheerness community — a local practice caring for local families, generation after generation.',   colour:'text-navy-600', bg:'bg-slate-light' },
];

export default function TrustSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section bg-white" ref={ref} aria-labelledby="trust-heading">
      <div className="wrap">

        {/* Top — image + copy */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">

          {/* Image with floating cards */}
          <div className={`relative ${inView ? 'animate-slide-left' : 'opacity-0'}`}>
            <div className="relative rounded-3xl overflow-hidden shadow-navy-lg">
              <img src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&h=600&fit=crop&q=85"
                   alt="Blue Raven Dental and Facial Cosmetics clinical area" className="w-full h-80 object-cover" loading="lazy"/>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/20 to-transparent"/>
            </div>

            {/* Floating rating badge */}
            <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl px-5 py-4 shadow-card-lg border border-slate-100 flex items-center gap-3 animate-float">
              <div className="w-11 h-11 bg-sky-pale rounded-xl flex items-center justify-center">
                <Star size={22} className="fill-sky-base text-sky-base"/>
              </div>
              <div>
                <div className="text-navy-800 font-bold text-xl leading-none">4.9</div>
                <div className="flex gap-0.5 mt-1">
                  {[...Array(5)].map((_,i)=><Star key={i} size={10} className="fill-yellow-400 text-yellow-400"/>)}
                </div>
                <div className="text-slate-dark text-xs mt-0.5">134+ Google Reviews</div>
              </div>
            </div>

            {/* NHS badge */}
            <div className="absolute -top-4 -left-4 glass-white rounded-2xl px-4 py-3 shadow-card-md border border-slate-100 flex items-center gap-2.5">
              <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-white text-xs font-bold">NHS</span>
              </div>
              <div>
                <div className="text-navy-800 text-xs font-bold">NHS Patients</div>
                <div className="text-slate-mid text-xs">Welcome</div>
              </div>
            </div>
          </div>

          {/* Copy */}
          <div className={inView ? 'animate-slide-right' : 'opacity-0'}>
            <div className="pill bg-sky-pale text-sky-deep mb-5">
              <Heart size={13}/> About Our Practice
            </div>
            <h2 id="trust-heading" className="display-md text-navy-800 mb-5">
              Dental Care You Can{' '}
              <span className="text-gradient">Genuinely Trust</span>
            </h2>
            <p className="body-lg mb-4">
              At Blue Raven Dental and Facial Cosmetics at 2-4 Halfway Road, Halfway, Minster on Sea, we believe every patient deserves exceptional, compassionate dental and aesthetic treatment in a welcoming environment — whether you're on the NHS or choosing private care.
            </p>
            <p className="body-lg mb-8">
              Our GDC-registered team delivers everything from routine check-ups to full smile transformations, always at your pace and always with your wellbeing as our first priority.
            </p>

            <div className="space-y-3 mb-8">
              {[
                'NHS Band 1, 2 & 3 treatments available',
                'Full range of private cosmetic treatments',
                'Free NHS dental care for all under-18s',
                'Emergency appointments every day',
                'Specialist support for nervous patients',
                'Fully compliant with GDC and CQC standards',
              ].map(f=>(
                <div key={f} className="flex items-center gap-3">
                  <CheckCircle size={15} className="text-sky-base shrink-0"/>
                  <span className="text-slate-dark text-sm">{f}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3 flex-wrap">
              <Link to="/about" className="btn-navy text-sm">Learn More About Us</Link>
              <Link to="/new-patients" className="btn-outline-navy text-sm">New Patients</Link>
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((p,i)=>{
            const Icon = p.icon;
            return (
              <div key={p.title}
                className={`card p-6 ${inView?'animate-fade-up':'opacity-0'}`}
                style={{animationDelay:`${i*90}ms`}}>
                <div className={`w-12 h-12 ${p.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon size={22} className={p.colour}/>
                </div>
                <h3 className="font-bold text-navy-800 text-base mb-2">{p.title}</h3>
                <p className="text-slate-dark text-sm leading-relaxed">{p.text}</p>
              </div>
            );
          })}
        </div>

        {/* Accreditation bar */}
        <div className="mt-10 bg-slate-light rounded-2xl p-6 flex flex-wrap items-center justify-center gap-5">
          <span className="text-slate-mid text-xs uppercase tracking-widest font-semibold w-full text-center mb-2">Regulated &amp; Compliant</span>
          {[
            { abbr:'GDC', name:'General Dental Council',    bg:'bg-navy-700' },
            { abbr:'CQC', name:'Care Quality Commission',   bg:'bg-blue-600' },
            { abbr:'NHS', name:'NHS England',               bg:'bg-blue-500' },
          ].map(a=>(
            <div key={a.name} className="flex items-center gap-2.5 bg-white rounded-xl px-5 py-3 shadow-card">
              <div className={`w-8 h-8 ${a.bg} rounded-lg flex items-center justify-center`}>
                <span className="text-white text-xs font-bold">{a.abbr}</span>
              </div>
              <span className="text-navy-700 text-sm font-medium">{a.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
