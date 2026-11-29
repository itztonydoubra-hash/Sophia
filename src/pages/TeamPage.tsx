import { useInView } from 'react-intersection-observer';
import { Shield, GraduationCap, ExternalLink } from 'lucide-react';
import { team } from '../data/practice';
import BookingCTA from '../components/home/BookingCTA';

export default function TeamPage() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <main className="page-enter">
      <section className="navy-gradient py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-navy pointer-events-none" aria-hidden="true"/>
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/10 text-white border border-white/15 mb-5">
            <GraduationCap size={13}/> GDC Registered Professionals
          </div>
          <h1 className="display-lg text-white mb-5">Our Dental Team</h1>
          <p className="text-white/65 text-lg max-w-xl mx-auto">
            Meet the dedicated, GDC-registered professionals who make Blue Raven Dental and Facial Cosmetics exceptional.
          </p>
        </div>
      </section>

      <section className="section bg-white" ref={ref}>
        <div className="wrap">
          <div className="bg-sky-pale border border-sky-soft rounded-2xl p-5 mb-10 flex gap-3">
            <Shield size={18} className="text-sky-base shrink-0 mt-0.5"/>
            <p className="text-navy-700 text-sm leading-relaxed">
              <strong>All dental professionals at Blue Raven Dental and Facial Cosmetics are registered with the General Dental Council (GDC).</strong>{' '}
              Under the Dentists Act 1984, only GDC-registered individuals may carry out dental work in the UK. Verify any registration at{' '}
              <a href="https://www.gdc-uk.org" target="_blank" rel="noopener noreferrer" className="text-sky-base hover:underline inline-flex items-center gap-1">
                gdc-uk.org <ExternalLink size={11}/>
              </a>.
            </p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-10 text-sm text-amber-800">
            <strong>⚠️ Placeholder Notice:</strong> All team names, qualifications, GDC numbers, photos and bios below are <strong>placeholders</strong>. Replace with verified, GDC-confirmed information before launch.
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-14">
            {team.map((m, i) => (
              <div key={m.id} className={`card overflow-hidden group ${inView ? 'animate-fade-up' : 'opacity-0'}`}
                   style={{ animationDelay: `${i * 100}ms` }}>
                <div className="flex flex-col sm:flex-row">
                  <div className="sm:w-48 h-56 sm:h-auto relative overflow-hidden shrink-0">
                    <img src={m.photo} alt={m.photoAlt}
                         className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/30 to-transparent"/>
                  </div>
                  <div className="p-6 flex-1">
                    <h2 className="font-bold text-navy-800 text-xl">{m.name}</h2>
                    <p className="text-sky-base font-semibold text-sm mt-0.5 mb-1">{m.role}</p>
                    <p className="text-slate-mid text-xs font-medium mb-2">{m.dept}</p>
                    <div className="space-y-1.5 mb-4">
                      <div className="flex items-start gap-2 text-slate-dark text-xs">
                        <GraduationCap size={13} className="text-slate-mid shrink-0 mt-0.5"/>
                        {m.qualifications}
                      </div>
                      <div className="flex items-start gap-2 text-slate-dark text-xs">
                        <Shield size={13} className="text-sky-base shrink-0 mt-0.5"/>
                        {m.gdc}
                      </div>
                    </div>
                    <p className="text-slate-dark text-sm leading-relaxed mb-4">{m.bio}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {m.interests.map(s => (
                        <span key={s} className="text-xs bg-sky-pale text-navy-700 px-2.5 py-1 rounded-full font-medium">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-light rounded-3xl p-8">
            <h3 className="text-navy-800 font-bold text-xl mb-3">Our Support Team</h3>
            <p className="text-slate-dark text-sm leading-relaxed mb-3">
              [PLACEHOLDER: Introduce dental nurses, receptionists and administrative staff. Include GDC registration numbers for all registered dental care professionals.]
            </p>
            <p className="text-slate-mid text-xs">All registered dental care professionals hold current GDC registration. Non-clinical team members are not GDC-registered but are fully trained in customer service and practice administration.</p>
          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}

