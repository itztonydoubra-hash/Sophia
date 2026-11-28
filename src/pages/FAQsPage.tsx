import { useState } from 'react';
import { ChevronDown, HelpCircle, Search } from 'lucide-react';
import { faqs, faqCategories } from '../data/practice';
import BookingCTA from '../components/home/BookingCTA';

export default function FAQsPage() {
  const [cat, setCat] = useState('all');
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<number | null>(null);

  const filtered = faqs.filter(f => {
    const matchesCat = cat === 'all' || f.cat === cat;
    const q = query.toLowerCase();
    const matchesQuery = !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <main className="page-enter">
      <section className="navy-gradient py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-navy pointer-events-none" aria-hidden="true"/>
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/10 text-white border border-white/15 mb-5">
            <HelpCircle size={13}/> Common Questions
          </div>
          <h1 className="display-lg text-white mb-5">Frequently Asked Questions</h1>
          <p className="text-white/65 text-lg max-w-xl mx-auto mb-8">
            Find answers to the most common questions about our practice, treatments and policies.
          </p>
          {/* Search */}
          <div className="max-w-lg mx-auto relative">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-mid"/>
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/20 bg-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm"
            />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="wrap">
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {faqCategories.map(c => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  cat === c.id
                    ? 'bg-navy-800 text-white shadow-navy'
                    : 'bg-slate-light text-slate-dark hover:bg-sky-pale hover:text-navy-700'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Results count */}
          <p className="text-slate-mid text-sm mb-6">
            {filtered.length} question{filtered.length !== 1 ? 's' : ''} found
            {query && <span> for &ldquo;{query}&rdquo;</span>}
          </p>

          {/* Accordion */}
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <HelpCircle size={48} className="text-slate-200 mx-auto mb-4"/>
              <p className="text-navy-800 font-semibold text-lg mb-2">No questions found</p>
              <p className="text-slate-dark text-sm">Try a different search term or category.</p>
            </div>
          ) : (
            <div className="space-y-3 mb-14">
              {filtered.map(f => (
                <div key={f.id} className="bg-slate-light rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenId(openId === f.id ? null : f.id)}
                    className="w-full text-left px-6 py-5 flex items-start justify-between gap-4"
                    aria-expanded={openId === f.id}
                  >
                    <div className="flex items-start gap-3">
                      <HelpCircle size={15} className="text-sky-base shrink-0 mt-0.5"/>
                      <span className="text-navy-800 font-semibold text-sm">{f.q}</span>
                    </div>
                    <ChevronDown
                      size={16}
                      className={`text-slate-mid shrink-0 mt-0.5 transition-transform duration-300 ${openId === f.id ? 'rotate-180 text-sky-base' : ''}`}
                    />
                  </button>
                  {openId === f.id && (
                    <div className="px-6 pb-5 border-t border-slate-200 pt-4">
                      <p className="text-slate-dark text-sm leading-relaxed">{f.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Still have questions CTA */}
          <div className="navy-gradient rounded-3xl p-8 text-center">
            <h2 className="text-white font-bold text-xl mb-3">Still Have a Question?</h2>
            <p className="text-white/65 text-sm mb-6 max-w-md mx-auto">
              Can't find what you're looking for? Our friendly team is happy to help — just get in touch.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={`tel:${''}`} className="btn-sky text-sm">Call Us</a>
              <a href="/contact" className="btn-outline-white text-sm">Send a Message</a>
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}
