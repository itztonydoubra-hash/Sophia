import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Phone, Mail, MapPin, Clock, MessageCircle, Calendar, CheckCircle2, Send } from 'lucide-react';
import { practice } from '../data/practice';

export default function ContactPage() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const [bSent, setBSent] = useState(false);
  const [eSent, setESent] = useState(false);

  return (
    <main className="page-enter">
      <section className="navy-gradient py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-navy pointer-events-none" aria-hidden="true"/>
        <div className="wrap relative z-10 text-center">
          <h1 className="display-lg text-white mb-5">Contact Us</h1>
          <p className="text-white/65 text-lg max-w-xl mx-auto">We'd love to hear from you — book an appointment, ask a question or simply get in touch.</p>
        </div>
      </section>

      <section className="section bg-white" ref={ref}>
        <div className="wrap">
          {/* Contact cards */}
          <div className="grid sm:grid-cols-3 gap-6 mb-14">
            {[
              { icon: Phone, t: 'Call Us', v: practice.contact.phone, sub: 'Mon–Fri during opening hours', href: `tel:${practice.contact.phoneRaw}`, bg: 'bg-sky-pale', ic: 'text-sky-base' },
              { icon: Mail, t: 'Email Us', v: practice.contact.email, sub: 'Response within 1 business day', href: `mailto:${practice.contact.email}`, bg: 'bg-slate-light', ic: 'text-navy-700' },
              { icon: MessageCircle, t: 'WhatsApp', v: 'Message Us', sub: 'Quick queries and bookings', href: `https://wa.me/${practice.contact.whatsapp}`, bg: 'bg-green-50', ic: 'text-green-600' },
            ].map((c, i) => {
              const Icon = c.icon;
              return (
                <a key={i} href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                   className={`card p-6 group ${inView ? 'animate-fade-up' : 'opacity-0'}`} style={{ animationDelay: `${i * 90}ms` }}>
                  <div className={`w-12 h-12 ${c.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon size={22} className={c.ic}/>
                  </div>
                  <h3 className="font-bold text-navy-800 text-base mb-1">{c.t}</h3>
                  <p className="text-sky-base font-semibold text-sm">{c.v}</p>
                  <p className="text-slate-mid text-xs mt-1">{c.sub}</p>
                </a>
              );
            })}
          </div>

          {/* Hours + Map */}
          <div className="grid lg:grid-cols-2 gap-10 mb-14">
            <div className={`space-y-5 ${inView ? 'animate-slide-left' : 'opacity-0'}`}>
              <div className="card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 bg-navy-800 rounded-lg flex items-center justify-center"><MapPin size={16} className="text-white"/></div>
                  <h3 className="font-bold text-navy-800">Our Address</h3>
                </div>
                <address className="text-slate-dark not-italic text-sm leading-relaxed">
                  High Street<br/>Urchfont<br/>Devizes<br/>Wiltshire<br/>SN10 4QH
                </address>
                <a href={practice.address.mapsLink} target="_blank" rel="noopener noreferrer"
                   className="inline-flex items-center gap-1.5 text-sky-base text-xs font-semibold mt-3 hover:gap-2 transition-all">
                  <MapPin size={11}/> Get Directions
                </a>
              </div>
              <div className="card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 bg-sky-base rounded-lg flex items-center justify-center"><Clock size={16} className="text-white"/></div>
                  <h3 className="font-bold text-navy-800">Opening Hours</h3>
                </div>
                <div className="space-y-2">
                  {practice.hours.map(h => (
                    <div key={h.day} className={`flex justify-between items-center py-1.5 border-b border-slate-100 last:border-0 ${!h.open ? 'opacity-40' : ''}`}>
                      <span className="text-slate-dark text-sm font-medium">{h.day}</span>
                      <span className={`text-sm font-semibold ${h.open ? 'text-navy-800' : 'text-slate-mid'}`}>{h.hours}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-amber-50 rounded-xl">
                  <p className="text-amber-700 text-xs">Outside hours: call <strong>NHS 111</strong> (free, 24/7) for urgent dental advice.</p>
                </div>
              </div>
            </div>

            <div className={`${inView ? 'animate-slide-right' : 'opacity-0'}`}>
              <div className="rounded-3xl overflow-hidden shadow-navy h-full min-h-80 bg-slate-light flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin size={48} className="text-sky-base mx-auto mb-4"/>
                  <p className="text-navy-800 font-semibold mb-2">Google Maps Integration</p>
                  <p className="text-slate-dark text-sm mb-4">[PLACEHOLDER: Embed Google Maps iframe using the verified practice address at High Street, Urchfont, Devizes, Wiltshire, SN10 4QH]</p>
                  <p className="text-slate-mid text-xs">High Street, Urchfont, Devizes, Wiltshire, SN10 4QH</p>
                  <p className="text-slate-mid text-xs">High Street, Urchfont, Devizes, Wiltshire, SN10 4QH</p>
                </div>
              </div>
            </div>
          </div>

          {/* Forms */}
          <div id="book" className="grid lg:grid-cols-2 gap-10">
            {/* Booking form */}
            <div className={inView ? 'animate-fade-up' : 'opacity-0'}>
              <div className="navy-gradient rounded-3xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-sky-base/25 rounded-xl flex items-center justify-center"><Calendar size={18} className="text-white"/></div>
                  <div>
                    <h2 className="text-white font-bold text-xl">Book an Appointment</h2>
                    <p className="text-white/55 text-xs">Confirmed within 2 hours</p>
                  </div>
                </div>
                {bSent ? (
                  <div className="text-center py-8">
                    <CheckCircle2 size={48} className="text-green-400 mx-auto mb-3"/>
                    <h3 className="text-white font-bold text-lg mb-2">Request Received!</h3>
                    <p className="text-white/55 text-sm">We'll be in touch shortly to confirm.</p>
                  </div>
                ) : (
                  <form onSubmit={e => { e.preventDefault(); setBSent(true); }} className="space-y-4" aria-label="Appointment booking form">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-white/70 text-xs mb-1.5">Full Name *</label>
                        <input type="text" required placeholder="Your name" className="field-dark"/>
                      </div>
                      <div>
                        <label className="block text-white/70 text-xs mb-1.5">Phone *</label>
                        <input type="tel" required placeholder="Phone number" className="field-dark"/>
                      </div>
                    </div>
                    <div>
                      <label className="block text-white/70 text-xs mb-1.5">Email Address</label>
                      <input type="email" placeholder="Your email" className="field-dark"/>
                    </div>
                    <div>
                      <label className="block text-white/70 text-xs mb-1.5">Treatment Required</label>
                      <select className="field-dark appearance-none cursor-pointer">
                        <option value="" className="bg-navy-900">Select treatment...</option>
                        {['Check-up & Hygiene', 'Dental Emergency', 'Teeth Whitening', 'Dental Implants', 'Invisalign', 'Composite Bonding', "Children's Dentistry", 'NHS Registration', 'Other'].map(o => (
                          <option key={o} value={o.toLowerCase()} className="bg-navy-900">{o}</option>
                        ))}
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-white/70 text-xs mb-1.5">Preferred Date</label>
                        <input type="date" min={new Date().toISOString().split('T')[0]} className="field-dark"/>
                      </div>
                      <div>
                        <label className="block text-white/70 text-xs mb-1.5">Patient Type</label>
                        <select className="field-dark appearance-none cursor-pointer">
                          <option className="bg-navy-900">NHS Patient</option>
                          <option className="bg-navy-900">Private Patient</option>
                          <option className="bg-navy-900">New Patient</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-white/70 text-xs mb-1.5">Additional Notes</label>
                      <textarea rows={3} placeholder="Any additional information..." className="field-dark resize-none"/>
                    </div>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" required className="mt-1 accent-sky-base"/>
                      <span className="text-white/55 text-xs">I consent to Urchfont Dental Care contacting me. See <a href="/privacy-policy" className="underline hover:text-white">Privacy Policy</a>.</span>
                    </label>
                    <button type="submit" className="w-full btn-sky text-sm py-3.5"><Calendar size={15}/> Request Appointment</button>
                  </form>
                )}
              </div>
            </div>

            {/* Enquiry form */}
            <div className={inView ? 'animate-fade-up delay-100' : 'opacity-0'}>
              <div className="card p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-slate-light rounded-xl flex items-center justify-center"><Send size={18} className="text-navy-800"/></div>
                  <div>
                    <h2 className="text-navy-800 font-bold text-xl">General Enquiry</h2>
                    <p className="text-slate-mid text-xs">Response within 1 business day</p>
                  </div>
                </div>
                {eSent ? (
                  <div className="text-center py-8">
                    <CheckCircle2 size={48} className="text-sky-base mx-auto mb-3"/>
                    <h3 className="text-navy-800 font-bold text-lg mb-2">Message Sent!</h3>
                    <p className="text-slate-dark text-sm">We'll get back to you within 1 business day.</p>
                  </div>
                ) : (
                  <form onSubmit={e => { e.preventDefault(); setESent(true); }} className="space-y-4" aria-label="General enquiry form">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-slate-dark text-xs font-medium mb-1.5">Full Name *</label>
                        <input type="text" required placeholder="Your name" className="field"/>
                      </div>
                      <div>
                        <label className="block text-slate-dark text-xs font-medium mb-1.5">Email *</label>
                        <input type="email" required placeholder="Your email" className="field"/>
                      </div>
                    </div>
                    <div>
                      <label className="block text-slate-dark text-xs font-medium mb-1.5">Phone Number</label>
                      <input type="tel" placeholder="Your phone number" className="field"/>
                    </div>
                    <div>
                      <label className="block text-slate-dark text-xs font-medium mb-1.5">Subject *</label>
                      <select required className="field cursor-pointer">
                        <option value="">Select a topic...</option>
                        <option>Appointment Query</option>
                        <option>Treatment Information</option>
                        <option>NHS Registration</option>
                        <option>Pricing Enquiry</option>
                        <option>Concern / Complaint</option>
                        <option>Medical Records Request</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-dark text-xs font-medium mb-1.5">Message *</label>
                      <textarea required rows={5} placeholder="How can we help?" className="field resize-none"/>
                    </div>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" required className="mt-1 accent-sky-base"/>
                      <span className="text-slate-dark text-xs">I consent to Urchfont Dental Care using my data to respond to this enquiry. See <a href="/privacy-policy" className="text-sky-base hover:underline">Privacy Policy</a>.</span>
                    </label>
                    <button type="submit" className="w-full btn-navy text-sm py-3.5"><Send size={15}/> Send Enquiry</button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
