import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { CheckCircle, AlertCircle, ExternalLink, PoundSterling } from 'lucide-react';
import { treatments } from '../data/treatments';
import BookingCTA from '../components/home/BookingCTA';

export default function PricingPage() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <main className="page-enter">
      <section className="navy-gradient py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-navy pointer-events-none" aria-hidden="true"/>
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/10 text-white border border-white/15 mb-5"><PoundSterling size={13}/> Transparent Pricing</div>
          <h1 className="display-lg text-white mb-5">Dental Treatment Pricing</h1>
          <p className="text-white/65 text-lg max-w-xl mx-auto">Clear, transparent pricing for NHS and private treatments. No hidden charges — ever.</p>
        </div>
      </section>

      <div className="bg-amber-50 border-b border-amber-100 py-4">
        <div className="wrap flex items-start gap-3">
          <AlertCircle size={15} className="text-amber-600 shrink-0 mt-0.5"/>
          <p className="text-amber-800 text-sm"><strong>Placeholder Pricing:</strong> All prices below are <strong>placeholders</strong> and must be replaced with actual prices verified by the practice before launch. Under GDC Standards, written cost estimates must be provided before treatment begins.</p>
        </div>
      </div>

      <section className="section bg-white" ref={ref}>
        <div className="wrap">
          <div className={`mb-14 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center"><span className="text-white font-bold">NHS</span></div>
              <div>
                <h2 className="text-2xl font-bold text-navy-800">NHS Dental Charges</h2>
                <p className="text-slate-dark text-sm">Set by NHS England — not at the discretion of the practice</p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-5 mb-6">
              {[
                { band: 'Band 1', price: '[£XX.XX]', items: ['Examination', 'Diagnosis & X-rays', 'Scale and polish (if clinically needed)', 'Preventive advice'] },
                { band: 'Band 2', price: '[£XX.XX]', items: ['All Band 1 treatments', 'Fillings (white composite)', 'Root canal treatment', 'Tooth extractions'] },
                { band: 'Band 3', price: '[£XX.XX]', items: ['All Band 1 & 2 treatments', 'Crowns', 'Dentures', 'Bridges'] },
              ].map(b => (
                <div key={b.band} className="card p-6 border-t-4 border-t-blue-500">
                  <div className="text-blue-600 font-bold text-sm mb-1">{b.band}</div>
                  <div className="text-navy-800 font-bold text-3xl mb-4">{b.price}</div>
                  <ul className="space-y-2">
                    {b.items.map(i => <li key={i} className="flex items-start gap-2 text-slate-dark text-xs"><CheckCircle size={11} className="text-blue-500 shrink-0 mt-0.5"/>{i}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">
              <p className="text-blue-900 font-semibold text-sm mb-2">NHS Charge Exemptions</p>
              <div className="grid sm:grid-cols-2 gap-1.5">
                {[
                  'Children under 18 (or under 19 in full-time education)',
                  'Pregnant women and those who gave birth in the last 12 months',
                  'Patients receiving Income Support, Universal Credit or qualifying benefits',
                  'NHS Low Income Scheme (HC2) certificate holders',
                ].map(e => (
                  <div key={e} className="flex items-start gap-2 text-blue-700 text-xs"><CheckCircle size={11} className="text-blue-500 shrink-0 mt-0.5"/>{e}</div>
                ))}
              </div>
              <p className="text-blue-600 text-xs mt-3">Full exemption details at <a href="https://www.nhs.uk/nhs-services/dentists/dental-costs/" target="_blank" rel="noopener noreferrer" className="underline inline-flex items-center gap-1">nhs.uk/dental-costs <ExternalLink size={10}/></a></p>
            </div>
          </div>

          <div className={inView ? 'animate-fade-up delay-200' : 'opacity-0'}>
            <h2 className="text-2xl font-bold text-navy-800 mb-6">Private Treatment Fees</h2>
            <div className="overflow-hidden rounded-2xl border border-slate-100 shadow-card">
              <table className="w-full" aria-label="Private treatment prices">
                <thead>
                  <tr className="bg-navy-800 text-white">
                    <th className="text-left px-5 py-4 text-sm font-semibold">Treatment</th>
                    <th className="text-left px-5 py-4 text-sm font-semibold">From</th>
                    <th className="text-left px-5 py-4 text-sm font-semibold hidden md:table-cell">Duration</th>
                    <th className="text-left px-5 py-4 text-sm font-semibold hidden lg:table-cell">NHS</th>
                  </tr>
                </thead>
                <tbody>
                  {treatments.map((t, i) => (
                    <tr key={t.id} className={`border-b border-slate-50 hover:bg-slate-light/50 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-slate-subtle'}`}>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{t.emoji}</span>
                          <Link to={`/treatments/${t.id}`} className="text-navy-800 text-sm font-medium hover:text-sky-base transition-colors">{t.name}</Link>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sky-base font-semibold text-sm">{t.priceFrom}</td>
                      <td className="px-5 py-4 text-slate-dark text-xs hidden md:table-cell">{t.duration}</td>
                      <td className="px-5 py-4 hidden lg:table-cell">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${t.nhs ? 'bg-blue-100 text-blue-700' : 'bg-slate-light text-slate-mid'}`}>
                          {t.nhs ? '✓ Yes' : 'Private only'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-10 card p-6">
            <h3 className="font-bold text-navy-800 text-base mb-3">Important Pricing Information</h3>
            <ul className="space-y-2.5 text-slate-dark text-sm">
              {[
                'All private prices are starting "from" figures. Final costs are confirmed at consultation after clinical assessment.',
                'A written treatment plan and cost estimate is always provided before private treatment commences.',
                'NHS charges are set by NHS England and are subject to change — verify current charges with our reception team.',
                '[PLACEHOLDER: Confirm payment plan / finance options with practice and add here.]',
                'We accept all major debit and credit cards. [PLACEHOLDER: Confirm accepted methods with practice.]',
              ].map((n, i) => (
                <li key={i} className="flex items-start gap-2"><AlertCircle size={13} className="text-sky-base shrink-0 mt-0.5"/>{n}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}
