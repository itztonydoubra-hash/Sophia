import { Star, ExternalLink, CheckCircle } from 'lucide-react';
import { testimonials, practice } from '../data/practice';
import BookingCTA from '../components/home/BookingCTA';

export default function ReviewsPage() {
  return (
    <main className="page-enter">
      <section className="navy-gradient py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-navy pointer-events-none" aria-hidden="true"/>
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/10 text-white border border-white/15 mb-5">
            <Star size={13}/> Patient Reviews
          </div>
          <h1 className="display-lg text-white mb-5">What Our Patients Say</h1>
          <p className="text-white/65 text-lg max-w-xl mx-auto mb-6">
            Real reviews from real patients. We are proud of the care we provide and the trust our community places in us.
          </p>
          {/* Summary stats */}
          <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 rounded-2xl px-6 py-3">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map(s => (
                <Star key={s} size={18} className="text-amber-400 fill-amber-400"/>
              ))}
            </div>
            <span className="text-white font-bold text-lg">{practice.google.rating}</span>
            <span className="text-white/60 text-sm">· {practice.google.reviews} reviews on Google</span>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="bg-amber-50 border-b border-amber-100 py-4">
        <div className="wrap flex items-start gap-3">
          <CheckCircle size={15} className="text-amber-600 shrink-0 mt-0.5"/>
          <p className="text-amber-800 text-sm">
            <strong>Placeholder Reviews:</strong> All testimonials below are <strong>placeholders</strong>. Replace with real, verified reviews with written patient consent before launch. Under GDC Standards, patient testimonials must be genuine and not misleading.
          </p>
        </div>
      </div>

      <section className="section bg-white">
        <div className="wrap">
          {/* Reviews grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {testimonials.map(t => (
              <div key={t.id} className="card p-6 flex flex-col">
                {/* Stars */}
                <div className="flex gap-0.5 mb-3">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star
                      key={s}
                      size={14}
                      className={s <= t.stars ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'}
                    />
                  ))}
                </div>
                {/* Quote */}
                <blockquote className="text-slate-dark text-sm leading-relaxed mb-4 flex-1">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                {/* Footer */}
                <div className="pt-4 border-t border-slate-100">
                  <p className="font-bold text-navy-800 text-sm">{t.name}</p>
                  <p className="text-slate-mid text-xs">{t.location}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs bg-sky-pale text-navy-700 px-2.5 py-1 rounded-full font-medium">{t.treatment}</span>
                    <span className="text-slate-mid text-xs">{t.source} · {t.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Google review CTA */}
          <div className="bg-gradient-to-r from-navy-800 to-navy-900 rounded-3xl p-8 text-center">
            <div className="flex justify-center gap-0.5 mb-4">
              {[1, 2, 3, 4, 5].map(s => (
                <Star key={s} size={22} className="text-amber-400 fill-amber-400"/>
              ))}
            </div>
            <h2 className="text-white font-bold text-xl mb-3">Had a Great Experience?</h2>
            <p className="text-white/65 text-sm mb-6 max-w-md mx-auto">
              Your review helps other local patients find the care they need. It takes less than 2 minutes and makes a real difference to our practice.
            </p>
            <a
              href={practice.google.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-navy-800 font-bold text-sm px-6 py-3 rounded-xl hover:bg-slate-light transition-colors"
            >
              <Star size={15} className="text-amber-400 fill-amber-400"/>
              Leave a Google Review
              <ExternalLink size={13}/>
            </a>
            <p className="text-white/40 text-xs mt-4">[PLACEHOLDER: Update Google review link with the verified practice Google Maps URL]</p>
          </div>

          {/* Trust note */}
          <div className="mt-8 card p-5 flex items-start gap-3">
            <CheckCircle size={16} className="text-sky-base shrink-0 mt-0.5"/>
            <p className="text-slate-dark text-sm leading-relaxed">
              All reviews displayed on this page are from verified patients. We never post fake reviews or incentivise patients to leave positive feedback. All testimonials are published with the patient's consent in accordance with GDC advertising guidelines.
            </p>
          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}
