import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { CheckCircle, Clock, PoundSterling, ChevronDown, ArrowLeft, Calendar, Phone } from 'lucide-react';
import { treatments } from '../data/treatments';
import BookingCTA from '../components/home/BookingCTA';
import { practice } from '../data/practice';

export default function TreatmentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const t = treatments.find(x => x.id === id);

  if (!t) return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-navy-800 mb-4">Treatment Not Found</h1>
        <Link to="/treatments" className="btn-navy text-sm">Back to Treatments</Link>
      </div>
    </main>
  );

  const related = treatments.filter(x => x.id !== t.id && x.category === t.category).slice(0, 3);

  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img src={t.heroImg} alt={t.name} className="w-full h-full object-cover" loading="eager"/>
        <div className="hero-gradient absolute inset-0"/>
        <div className="absolute inset-0 flex items-end">
          <div className="wrap pb-10">
            <Link to="/treatments" className="inline-flex items-center gap-2 text-white/65 text-sm mb-4 hover:text-white transition-colors">
              <ArrowLeft size={13}/> Back to All Treatments
            </Link>
            {t.nhs && <div className="mb-3"><span className="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">NHS Available</span></div>}
            <h1 className="display-lg text-white mb-2">{t.name}</h1>
            <p className="text-white/65 text-lg max-w-2xl">{t.tagline}</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main */}
            <div className="lg:col-span-2 space-y-10">
              <div>
                <h2 className="display-md text-navy-800 mb-4">About This Treatment</h2>
                <p className="body-lg">{t.about}</p>
              </div>
              <div>
                <h2 className="display-md text-navy-800 mb-5">Key Benefits</h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {t.benefits.map(b => (
                    <div key={b} className="flex items-start gap-3 p-4 bg-slate-light rounded-xl">
                      <CheckCircle size={15} className="text-sky-base shrink-0 mt-0.5"/>
                      <span className="text-slate-dark text-sm">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="display-md text-navy-800 mb-5">What to Expect</h2>
                <div className="space-y-3">
                  {t.steps.map((s, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 card">
                      <div className="w-8 h-8 bg-navy-800 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0">{i + 1}</div>
                      <span className="text-slate-dark text-sm leading-relaxed pt-1">{s}</span>
                    </div>
                  ))}
                </div>
              </div>
              {t.faqs.length > 0 && (
                <div>
                  <h2 className="display-md text-navy-800 mb-5">Frequently Asked Questions</h2>
                  <div className="space-y-3">
                    {t.faqs.map((f, i) => (
                      <div key={i} className="bg-slate-light rounded-2xl overflow-hidden">
                        <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                          className="w-full text-left px-5 py-4 flex items-start justify-between gap-3"
                          aria-expanded={openFaq === i}>
                          <span className="text-navy-800 font-semibold text-sm">{f.q}</span>
                          <ChevronDown size={15} className={`text-slate-mid shrink-0 mt-0.5 transition-transform duration-300 ${openFaq === i ? 'rotate-180 text-sky-base' : ''}`}/>
                        </button>
                        {openFaq === i && (
                          <div className="px-5 pb-4 text-slate-dark text-sm leading-relaxed border-t border-slate-200 pt-3">{f.a}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <div className="card p-6">
                <h3 className="font-bold text-navy-800 text-lg mb-4">At a Glance</h3>
                <div className="space-y-4 mb-5">
                  {[
                    { icon: Clock, label: 'Duration', value: t.duration },
                    { icon: PoundSterling, label: 'Price', value: t.priceFrom },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-sky-pale rounded-lg flex items-center justify-center shrink-0">
                        <Icon size={14} className="text-sky-base"/>
                      </div>
                      <div>
                        <div className="text-slate-mid text-xs font-medium">{label}</div>
                        <div className="text-navy-800 text-sm font-semibold mt-0.5">{value}</div>
                      </div>
                    </div>
                  ))}
                  <div className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${t.nhs ? 'bg-blue-50' : 'bg-slate-light'}`}>
                      <span className={`text-xs font-bold ${t.nhs ? 'text-blue-600' : 'text-slate-mid'}`}>NHS</span>
                    </div>
                    <div>
                      <div className="text-slate-mid text-xs font-medium">NHS Available</div>
                      <div className={`text-sm font-semibold mt-0.5 ${t.nhs ? 'text-blue-600' : 'text-slate-mid'}`}>
                        {t.nhs ? 'Yes — subject to clinical need' : 'Private treatment only'}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-2.5">
                  <Link to="/contact#book" className="btn-sky w-full text-xs py-3"><Calendar size={13}/> Book This Treatment</Link>
                  <a href={`tel:${practice.contact.phoneRaw}`} className="btn-outline-navy w-full text-xs py-3"><Phone size={13}/> Call to Enquire</a>
                </div>
              </div>
              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
                <p className="text-amber-800 text-xs leading-relaxed"><strong>Important:</strong> This information is for guidance only. Treatment suitability is determined at a clinical consultation. A written treatment plan and cost will be provided before any treatment commences.</p>
              </div>
              <div className="navy-gradient rounded-2xl p-5">
                <p className="text-white font-semibold text-sm mb-2">Ready to get started?</p>
                <p className="text-white/55 text-xs mb-4">Book a consultation to discuss whether this treatment is right for you.</p>
                <Link to="/contact" className="btn-sky text-xs w-full justify-center py-2.5">Book Free Consultation</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-slate-subtle">
          <div className="wrap">
            <h2 className="display-md text-navy-800 mb-7">Related Treatments</h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {related.map(r => (
                <Link key={r.id} to={`/treatments/${r.id}`} className="card overflow-hidden group">
                  <div className="relative h-40 overflow-hidden">
                    <img src={r.img} alt={r.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy"/>
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/55 to-transparent"/>
                    <div className="absolute bottom-3 right-3 w-9 h-9 bg-white/90 rounded-xl flex items-center justify-center text-lg">{r.emoji}</div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-navy-800 text-sm group-hover:text-sky-base transition-colors">{r.name}</h3>
                    <p className="text-slate-dark text-xs mt-1 leading-relaxed line-clamp-2">{r.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <BookingCTA />
    </main>
  );
}
