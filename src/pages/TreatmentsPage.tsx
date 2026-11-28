import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Sparkles, Filter } from 'lucide-react';
import { treatments, categories } from '../data/treatments';
import BookingCTA from '../components/home/BookingCTA';

export default function TreatmentsPage() {
  const [cat, setCat] = useState('all');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const list = cat === 'all' ? treatments : treatments.filter(t => t.category === cat);

  return (
    <main className="page-enter">
      <section className="navy-gradient py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-navy pointer-events-none" aria-hidden="true"/>
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/10 text-white border border-white/15 mb-5">
            <Sparkles size={13}/> NHS &amp; Private
          </div>
          <h1 className="display-lg text-white mb-5">Our Dental Treatments</h1>
          <p className="text-white/65 text-lg max-w-2xl mx-auto">
            Comprehensive NHS and private dental care for every member of your family, from routine check-ups to full smile transformations.
          </p>
        </div>
      </section>

      <section className="section bg-white" ref={ref}>
        <div className="wrap">
          <div className="flex flex-wrap gap-2 mb-10 items-center">
            <Filter size={15} className="text-slate-mid"/>
            {categories.map(c => (
              <button key={c.id} onClick={() => setCat(c.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  cat === c.id ? 'bg-navy-800 text-white shadow-navy' : 'bg-slate-light text-slate-dark hover:bg-sky-pale hover:text-navy-700'
                }`}>
                {c.label}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {list.map((t, i) => (
              <Link key={t.id} to={`/treatments/${t.id}`}
                className={`card-lg overflow-hidden group ${inView ? 'animate-fade-up' : 'opacity-0'}`}
                style={{ animationDelay: `${(i % 6) * 70}ms` }}>
                <div className="relative h-48 overflow-hidden">
                  <img src={t.img} alt={t.name}
                       className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/65 via-transparent to-transparent"/>
                  {t.nhs && (
                    <span className="absolute top-3 left-3 bg-blue-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">NHS Available</span>
                  )}
                  <div className="absolute bottom-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center text-xl shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                    {t.emoji}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-navy-800 text-base group-hover:text-sky-base transition-colors mb-2">{t.name}</h3>
                  <p className="text-slate-dark text-sm leading-relaxed mb-4">{t.summary}</p>
                  <div className="flex items-center justify-between pt-3.5 border-t border-slate-100">
                    <span className="text-xs text-slate-mid">{t.duration}</span>
                    <span className="flex items-center gap-1 text-sky-base text-sm font-semibold group-hover:gap-2 transition-all">
                      Learn More <ArrowRight size={13}/>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-blue-600 py-12">
        <div className="wrap flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4 text-white">
            <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center font-bold text-lg">NHS</div>
            <div>
              <p className="font-bold text-base">NHS Dental Treatment Available</p>
              <p className="text-blue-100 text-sm">[PLACEHOLDER: Confirm current NHS availability with the practice]</p>
            </div>
          </div>
          <Link to="/new-patients" className="btn-white text-sm shrink-0">New NHS Patient?</Link>
        </div>
      </div>

      <BookingCTA />
    </main>
  );
}
