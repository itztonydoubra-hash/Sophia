import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { CheckCircle, Heart, Calendar, Phone, FileText, Users, Baby } from 'lucide-react';
import { practice } from '../data/practice';
import BookingCTA from '../components/home/BookingCTA';

export default function NewPatientsPage() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <main className="page-enter">
      <section className="navy-gradient py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-navy pointer-events-none" aria-hidden="true"/>
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/10 text-white border border-white/15 mb-5"><Users size={13}/> New Patients Welcome</div>
          <h1 className="display-lg text-white mb-5">Joining Blue Raven Dental and Facial Cosmetics</h1>
          <p className="text-white/65 text-lg max-w-xl mx-auto mb-7">NHS and private patients welcome. Registering with us is simple and your first visit will put you at complete ease.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/contact#book" className="btn-sky text-sm"><Calendar size={15}/> Book New Patient Appointment</Link>
            <a href={`tel:${practice.contact.phoneRaw}`} className="btn-outline-white text-sm"><Phone size={15}/> Call to Register</a>
          </div>
        </div>
      </section>

      <div className="bg-blue-600 py-5">
        <div className="wrap flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-white">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center font-bold">NHS</div>
            <div>
              <p className="font-semibold text-sm">NHS Dental Patients Welcome</p>
              <p className="text-blue-100 text-xs">[PLACEHOLDER: Confirm current NHS availability before launch]</p>
            </div>
          </div>
          <Link to="/contact" className="btn-white text-xs shrink-0">Enquire About NHS</Link>
        </div>
      </div>

      <section className="section bg-white" ref={ref}>
        <div className="wrap">
          <div className="text-center mb-14">
            <h2 className="display-md text-navy-800 mb-4">How to Register as a <span className="text-gradient">New Patient</span></h2>
            <p className="body-lg max-w-2xl mx-auto">Registering with us takes minutes. Here is how it works from first contact to your first appointment.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {[
              { n: '1', Icon: Phone, t: 'Get in Touch', d: 'Call us, fill in our online form or send a WhatsApp message.', note: practice.contact.phone },
              { n: '2', Icon: Calendar, t: 'Book Your Appointment', d: 'We find a convenient time — mention if you need a nervous patient slot.', note: 'NHS & private available' },
              { n: '3', Icon: FileText, t: 'Complete Health Form', d: 'We send a short digital medical history form to complete before your visit.', note: 'Takes about 5 minutes' },
              { n: '4', Icon: Heart, t: 'Your First Visit', d: 'Arrive, relax and meet our team. We examine your teeth and create your personalised care plan.', note: 'Allow 30–60 minutes' },
            ].map((s, i) => {
              const Icon = s.Icon;
              return (
                <div key={i} className={`card p-6 text-center ${inView ? 'animate-fade-up' : 'opacity-0'}`} style={{ animationDelay: `${i * 90}ms` }}>
                  <div className="relative mx-auto w-12 h-12 mb-4">
                    <div className="w-12 h-12 bg-navy-800 rounded-full flex items-center justify-center"><Icon size={20} className="text-white"/></div>
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-sky-base rounded-full flex items-center justify-center text-white text-xs font-bold">{s.n}</div>
                  </div>
                  <h3 className="font-bold text-navy-800 text-sm mb-2">{s.t}</h3>
                  <p className="text-slate-dark text-xs leading-relaxed mb-2">{s.d}</p>
                  <p className="text-sky-base text-xs font-semibold">{s.note}</p>
                </div>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-2 gap-10 mb-16">
            <div className={`card p-7 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
              <h3 className="font-bold text-navy-800 text-lg mb-4">What to Bring to Your First Visit</h3>
              <ul className="space-y-3">
                {[
                  'Your completed health questionnaire (sent before your visit)',
                  'Details of any current medications',
                  'NHS exemption certificate if applicable (e.g. HC2 card)',
                  'Any previous dental records or X-rays if available',
                  'A list of any dental concerns you would like to discuss',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle size={14} className="text-sky-base shrink-0 mt-0.5"/>
                    <span className="text-slate-dark text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`space-y-4 ${inView ? 'animate-fade-up delay-100' : 'opacity-0'}`}>
              <div className="card p-6 border-l-4 border-l-blue-500">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 bg-blue-500 rounded-lg flex items-center justify-center"><span className="text-white text-xs font-bold">NHS</span></div>
                  <h3 className="font-bold text-navy-800">NHS Patients</h3>
                </div>
                <p className="text-slate-dark text-sm leading-relaxed">NHS treatment covers clinically necessary care at fixed Band 1, 2 and 3 charges. All children under 18 receive free NHS treatment. Some patients qualify for free treatment (see exemptions). Enquire about current NHS availability.</p>
              </div>
              <div className="card p-6 border-l-4 border-l-sky-base">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 bg-sky-base rounded-lg flex items-center justify-center"><span className="text-white text-xs font-bold">£</span></div>
                  <h3 className="font-bold text-navy-800">Private Patients</h3>
                </div>
                <p className="text-slate-dark text-sm leading-relaxed">Private dental care offers a wider range of treatments, more flexible appointment times and access to cosmetic procedures not covered by the NHS. All private costs are confirmed in writing before treatment begins.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="nervous" className="section bg-slate-subtle">
        <div className="wrap">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="pill bg-blue-50 text-blue-700 mb-5"><Heart size={13}/> For Nervous Patients</div>
              <h2 className="display-md text-navy-800 mb-5">We Understand <span className="text-gradient">Your Anxiety</span></h2>
              <p className="body-lg mb-4">Dental anxiety is incredibly common. Many of our most loyal patients initially came to us feeling very anxious — with patience and the right approach, they now attend regularly and maintain excellent oral health.</p>
              <p className="body-lg mb-6">Simply mention you feel anxious when booking and we will ensure you are seen by the right clinician with ample time and absolutely no pressure.</p>
              <Link to="/contact" className="btn-navy text-sm"><Heart size={14}/> Book a Nervous Patient Appointment</Link>
            </div>
            <div className="space-y-3">
              {[
                { e: '💬', t: 'Tell Us Before You Arrive', d: 'Call or message us first. We will prepare our team and allocate extra time.' },
                { e: '🛑', t: 'Agree a Stop Signal', d: 'At the start of your appointment we agree a simple signal — raise your hand and we stop immediately.' },
                { e: '📖', t: 'Full Explanation First', d: 'We explain everything before we do it. No surprises, no sudden movements.' },
                { e: '👨‍👩‍👧', t: 'Bring Someone With You', d: 'You are welcome to bring a friend or family member for support.' },
              ].map(item => (
                <div key={item.t} className="card p-4 flex items-start gap-4">
                  <div className="text-2xl">{item.e}</div>
                  <div>
                    <h3 className="font-semibold text-navy-800 text-sm mb-0.5">{item.t}</h3>
                    <p className="text-slate-dark text-xs leading-relaxed">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          <div className="bg-gradient-to-r from-sky-pale to-slate-light rounded-3xl p-10">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <div className="pill bg-sky-base text-white mb-5"><Baby size={13}/> Children's Dentistry</div>
                <h2 className="text-2xl font-bold text-navy-800 mb-4">Free NHS Dental Care for All Under-18s</h2>
                <p className="text-slate-dark text-sm leading-relaxed mb-4">NHS dental treatment is completely free for everyone under 18. We encourage parents to bring children from the moment their first tooth appears to build positive associations with dental care from the very start.</p>
                <ul className="space-y-2 mb-5">
                  {[
                    'Child-friendly, relaxed environment',
                    'Tell-Show-Do technique for anxious children',
                    'Fissure sealants to protect back teeth',
                    'Fluoride treatments and hygiene coaching',
                  ].map(i => (
                    <li key={i} className="flex items-center gap-2 text-slate-dark text-sm"><CheckCircle size={13} className="text-sky-base"/>{i}</li>
                  ))}
                </ul>
                <Link to="/treatments/childrens-dentistry" className="btn-navy text-sm">Children's Dentistry</Link>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-sky-lg">
                <img src="https://images.unsplash.com/photo-1619897583490-af8e28eed3b8?w=600&h=400&fit=crop&q=85" alt="Children's dentistry" className="w-full h-64 object-cover" loading="lazy"/>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}
