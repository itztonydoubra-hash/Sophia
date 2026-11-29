import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Shield, ArrowRight } from 'lucide-react';
import { team } from '../../data/practice';

export default function TeamPreview() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section bg-white" ref={ref} aria-labelledby="team-heading">
      <div className="wrap">

        {/* Header */}
        <div className={`text-center mb-14 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <div className="pill bg-navy-900/8 text-navy-700 mb-4">
            <GraduationCap size={13}/> Our Clinical Team
          </div>
          <h2 id="team-heading" className="display-md text-navy-800 mb-4">
            Meet the Professionals<br/>Behind Your Smile
          </h2>
          <p className="body-lg max-w-2xl mx-auto">
            GDC-registered dentists and hygienists who combine clinical skill with genuine care for every patient.
          </p>
        </div>

        {/* Team grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {team.map((m, i) => (
            <div key={m.id}
              className={`card overflow-hidden group ${inView ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 90}ms` }}>

              {/* Photo */}
              <div className="relative h-60 overflow-hidden">
                <img src={m.photo} alt={m.photoAlt}
                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent
                                opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
                {/* Dept badge on hover */}
                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-[11px] font-semibold bg-navy-900/60 backdrop-blur-sm
                                   rounded-lg px-2 py-1 inline-block">
                    {m.dept}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-bold text-navy-800 text-base">{m.name}</h3>
                <p className="text-sky-base text-xs font-semibold mt-0.5 mb-2">{m.role}</p>
                <p className="text-slate-mid text-xs mb-3 font-medium">{m.qualifications}</p>

                <div className="flex items-center gap-1.5 text-slate-mid text-[11px] mb-3">
                  <Shield size={11} className="text-sky-base shrink-0"/>
                  <span className="truncate">{m.gdc}</span>
                </div>

                {/* Interests */}
                <div className="flex flex-wrap gap-1.5">
                  {m.interests.map(s => (
                    <span key={s} className="text-[11px] bg-slate-light text-slate-dark px-2 py-0.5 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GDC notice */}
        <div className={`bg-sky-pale border border-sky-soft rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center gap-4 mb-8 ${inView ? 'animate-fade-up delay-400' : 'opacity-0'}`}>
          <Shield size={20} className="text-sky-base shrink-0"/>
          <p className="text-navy-700 text-sm leading-relaxed flex-1">
            <strong>All dental professionals at Blue Raven Dental and Facial Cosmetics hold current GDC registration.</strong>{' '}
            Under the Dentists Act 1984, only GDC-registered individuals may practise dentistry in the UK.
            Verify any registration at{' '}
            <a href="https://www.gdc-uk.org" target="_blank" rel="noopener noreferrer"
               className="text-sky-base hover:underline font-semibold">gdc-uk.org</a>.
          </p>
          <a href="https://www.gdc-uk.org" target="_blank" rel="noopener noreferrer"
             className="text-sky-base text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all shrink-0">
            Verify on GDC <ArrowRight size={13}/>
          </a>
        </div>

        <div className={`text-center ${inView ? 'animate-fade-up delay-500' : 'opacity-0'}`}>
          <Link to="/team" className="btn-navy text-sm">Meet the Full Team</Link>
        </div>
      </div>
    </section>
  );
}
