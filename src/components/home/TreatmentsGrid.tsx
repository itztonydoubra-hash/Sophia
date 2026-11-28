import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Sparkles } from 'lucide-react';
import { treatments } from '../../data/treatments';

const popular = treatments.filter(t => t.popular);

export default function TreatmentsGrid() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section className="section section-gradient-sky bg-dot" ref={ref} aria-labelledby="treatments-heading">
      <div className="wrap">
        {/* Header */}
        <div className={`text-center mb-14 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <div className="pill bg-sky-pale text-sky-deep mb-4">
            <Sparkles size={13}/> Our Treatments
          </div>
          <h2 id="treatments-heading" className="display-md text-navy-800 mb-4">
            Treatments for Every Smile
          </h2>
          <p className="body-lg max-w-2xl mx-auto">
            From routine NHS check-ups to complete smile transformations — we offer comprehensive care for the whole family.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {popular.map((t, i) => (
            <Link key={t.id} to={`/treatments/${t.id}`}
              className={`card-lg group overflow-hidden ${inView ? 'animate-fade-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 70}ms` }}
              aria-label={`Learn more about ${t.name}`}>

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img src={t.img} alt={t.name}
                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"/>
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/65 via-navy-900/15 to-transparent"/>
                {t.nhs && (
                  <span className="absolute top-3 left-3 bg-blue-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                    NHS Available
                  </span>
                )}
                <div className="absolute bottom-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-xl
                                flex items-center justify-center text-xl shadow-sm
                                group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  {t.emoji}
                </div>
              </div>

              {/* Body */}
              <div className="p-5">
                <h3 className="font-bold text-navy-800 text-base leading-tight group-hover:text-sky-base transition-colors mb-2">
                  {t.name}
                </h3>
                <p className="text-slate-dark text-sm leading-relaxed mb-4">{t.summary}</p>
                <div className="flex items-center justify-between pt-3.5 border-t border-slate-100">
                  <div>
                    <div className="text-[11px] text-slate-mid">Starting from</div>
                    <div className="text-sky-base font-semibold text-sm">
                      {t.priceFrom.split('/')[0].split('from')[1]?.trim() ?? 'See pricing'}
                    </div>
                  </div>
                  <span className="flex items-center gap-1 text-sky-base text-sm font-semibold
                                   group-hover:gap-2 transition-all duration-300">
                    Learn More <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform"/>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Footer CTA */}
        <div className={`text-center ${inView ? 'animate-fade-up delay-500' : 'opacity-0'}`}>
          <Link to="/treatments" className="btn-navy text-sm">
            View All 12 Treatments
          </Link>
          <p className="text-slate-mid text-sm mt-3">NHS &amp; Private · Same-day consultations available</p>
        </div>
      </div>
    </section>
  );
}
