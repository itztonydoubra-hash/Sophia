import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Calendar, ChevronDown, Shield, Star, CheckCircle2, MapPin } from 'lucide-react';
import { practice } from '../../data/practice';

export default function Hero() {
  const [form, setForm] = useState({ name:'', phone:'', service:'', date:'', type:'nhs' });
  const [sent, setSent]  = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="main-content" className="relative min-h-screen flex items-center overflow-hidden" aria-label="Welcome hero">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&h=1080&fit=crop&q=85"
             alt="Modern dental practice interior" className="w-full h-full object-cover" loading="eager" />
        <div className="hero-gradient absolute inset-0" />
      </div>

      {/* Floating decorations */}
      <div className="absolute inset-0 z-[1] pointer-events-none" aria-hidden="true">
        {[
          { size:'w-80 h-80', pos:'top-16 right-16',  delay:'0s',   dur:'8s'  },
          { size:'w-56 h-56', pos:'bottom-32 left-8', delay:'2.5s', dur:'10s' },
          { size:'w-36 h-36', pos:'top-1/3 left-1/4', delay:'1s',   dur:'6s'  },
        ].map((o,i)=>(
          <div key={i} className={`absolute ${o.size} ${o.pos} rounded-full border border-white/8`}
               style={{animation:`float ${o.dur} ease-in-out infinite`,animationDelay:o.delay}}/>
        ))}
        {/* Tooth cross marks */}
        {['top-1/4 right-1/3','bottom-1/3 right-1/4','top-2/3 left-1/5'].map((pos,i)=>(
          <div key={`x${i}`} className={`absolute ${pos} text-white/8 text-5xl font-thin`}
               style={{animation:`float 9s ease-in-out infinite`,animationDelay:`${i*1.4}s`}}>+</div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 wrap w-full py-24 pt-32">
        <div className="grid lg:grid-cols-[1fr_420px] gap-12 items-center">

          {/* Left — copy */}
          <div className="text-white">
            {/* Badges */}
            <div className="flex flex-wrap gap-2.5 mb-8 animate-fade-up">
              <span className="glass rounded-full px-3.5 py-1.5 text-xs font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-soft"/>
                Accepting NHS Patients
              </span>
              <span className="glass rounded-full px-3.5 py-1.5 text-xs font-semibold flex items-center gap-1.5">
                <Shield size={11}/> GDC Registered
              </span>
              <span className="glass rounded-full px-3.5 py-1.5 text-xs font-semibold flex items-center gap-1.5">
                <Star size={11} className="fill-yellow-400 text-yellow-400"/> 4.9★ Google
              </span>
            </div>

            {/* Headline */}
            <h1 className="display-xl text-white mb-6 animate-fade-up delay-100">
              Dental Care You<br/>
              Can <span className="text-gradient-gold">Truly Trust</span>
            </h1>

            <p className="text-white/75 text-lg leading-relaxed max-w-lg mb-8 animate-fade-up delay-200">
              NHS and private dentistry and facial cosmetics for the whole family — delivered with skill, compassion and genuine care.
              Serving Minster on Sea, Sheerness and Kent.
            </p>

            {/* Address */}
            <div className="flex items-center gap-2 text-white/60 text-sm mb-8 animate-fade-up delay-300">
              <MapPin size={15} className="text-sky-mid shrink-0"/>
              <span>2-4 Halfway Road, Halfway, Minster on Sea, Sheerness, Kent, ME12 3AU</span>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-2.5 mb-10 animate-fade-up delay-300">
              {['NHS & Private Patients','Emergency Appointments','Family Friendly','Nervous Patient Care','Free Under-18s','GDC Registered Team'].map(f=>(
                <div key={f} className="flex items-center gap-2 text-white/80 text-sm">
                  <CheckCircle2 size={14} className="text-sky-mid shrink-0"/> {f}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 animate-fade-up delay-400">
              <a href="#hero-form"
                onClick={e=>{e.preventDefault();document.getElementById('hero-form')?.scrollIntoView({behavior:'smooth'})}}
                className="btn-sky text-sm py-4">
                <Calendar size={16}/> Book Appointment
              </a>
              <a href={`tel:${practice.contact.phoneRaw}`} className="btn-outline-white text-sm py-4">
                <Phone size={16}/> {practice.contact.phone}
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-5 mt-10 pt-8 border-t border-white/15 animate-fade-up delay-500">
              {[['20+','Years Serving Kent'],['4.9★','Google Rating'],['5,000+','Happy Patients']].map(([v,l])=>(
                <div key={l} className="text-center">
                  <div className="text-2xl font-bold text-white">{v}</div>
                  <div className="text-white/50 text-xs mt-0.5">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — booking form */}
          <div id="hero-form" className="animate-fade-up delay-300">
            <div className="glass rounded-3xl p-6 shadow-navy-lg">
              <div className="mb-5">
                <h2 className="text-white font-bold text-lg">Book an Appointment</h2>
                <p className="text-white/55 text-xs mt-1">We confirm within 2 working hours</p>
              </div>

              {sent ? (
                <div className="text-center py-10">
                  <div className="w-14 h-14 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={30} className="text-green-400"/>
                  </div>
                  <h3 className="text-white font-semibold text-base mb-2">Request Received!</h3>
                  <p className="text-white/55 text-sm">Thank you — we'll be in touch shortly.</p>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-3.5" aria-label="Appointment booking form">
                  <div>
                    <label htmlFor="h-name" className="block text-white/70 text-xs font-medium mb-1.5">Full Name *</label>
                    <input id="h-name" type="text" required placeholder="Your full name"
                      value={form.name} onChange={e=>setForm({...form,name:e.target.value})}
                      className="field-dark"/>
                  </div>
                  <div>
                    <label htmlFor="h-phone" className="block text-white/70 text-xs font-medium mb-1.5">Phone Number *</label>
                    <input id="h-phone" type="tel" required placeholder="Your phone number"
                      value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}
                      className="field-dark"/>
                  </div>
                  <div>
                    <label htmlFor="h-service" className="block text-white/70 text-xs font-medium mb-1.5">Treatment / Reason</label>
                    <select id="h-service" value={form.service} onChange={e=>setForm({...form,service:e.target.value})}
                      className="field-dark appearance-none cursor-pointer">
                      <option value="" className="bg-navy-900">Select treatment...</option>
                      {['Check-up & Hygiene','Dental Emergency','Teeth Whitening','Dental Implants','Invisalign','Composite Bonding','Children\'s Dentistry','NHS Registration','Other'].map(o=>(
                        <option key={o} value={o.toLowerCase()} className="bg-navy-900">{o}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="h-date" className="block text-white/70 text-xs font-medium mb-1.5">Preferred Date</label>
                    <input id="h-date" type="date" min={new Date().toISOString().split('T')[0]}
                      value={form.date} onChange={e=>setForm({...form,date:e.target.value})}
                      className="field-dark"/>
                  </div>
                  <div>
                    <p className="text-white/70 text-xs font-medium mb-2">Patient Type</p>
                    <div className="grid grid-cols-2 gap-2">
                      {[['nhs','NHS Patient'],['private','Private Patient']].map(([val,label])=>(
                        <label key={val} className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="ptype" value={val}
                            checked={form.type===val} onChange={()=>setForm({...form,type:val})}
                            className="accent-sky-base w-3.5 h-3.5"/>
                          <span className="text-white/75 text-xs">{label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button type="submit" className="w-full btn-sky text-sm py-3.5 mt-1">
                    <Calendar size={15}/> Request Appointment
                  </button>

                  <p className="text-white/35 text-[11px] text-center">
                    By submitting you agree to our{' '}
                    <Link to="/privacy-policy" className="underline hover:text-white transition-colors">Privacy Policy</Link>.
                    Your data is never sold.
                  </p>
                </form>
              )}

              <div className="mt-5 pt-4 border-t border-white/15 flex items-center gap-3">
                <div className="w-8 h-8 bg-sky-base/25 rounded-full flex items-center justify-center shrink-0">
                  <Phone size={13} className="text-white"/>
                </div>
                <div>
                  <p className="text-white/50 text-[11px]">Prefer to call?</p>
                  <a href={`tel:${practice.contact.phoneRaw}`}
                     className="text-white font-semibold text-sm hover:text-sky-base transition-colors">
                    {practice.contact.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce-soft" aria-hidden="true">
        <ChevronDown className="text-white/50" size={28}/>
      </div>
    </section>
  );
}
