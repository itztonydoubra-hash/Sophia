import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useInView } from 'react-intersection-observer';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { faqs } from '../../data/practice';

export default function FAQPreview() {
  const [open, setOpen] = useState<number|null>(null);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const preview = faqs.slice(0, 7);

  return (
    <section className="section bg-slate-subtle" ref={ref} aria-labelledby="faq-heading">
      <div className="wrap">
        <div className="grid lg:grid-cols-[380px_1fr] gap-14 items-start">

          {/* Left */}
          <div className={`lg:sticky lg:top-28 ${inView?'animate-slide-left':'opacity-0'}`}>
            <div className="pill bg-navy-900/8 text-navy-700 mb-5">
              <HelpCircle size={13}/> FAQs
            </div>
            <h2 id="faq-heading" className="display-md text-navy-800 mb-5">
              Got Questions?<br/>
              <span className="text-gradient">We've Got Answers.</span>
            </h2>
            <p className="body-md mb-8">
              Here are answers to the questions we hear most often. Can't find what you're looking for? Our team is always happy to help.
            </p>

            <div className="bg-navy-800 rounded-2xl p-6">
              <p className="text-white font-semibold text-sm mb-2">Still have questions?</p>
              <p className="text-white/55 text-xs leading-relaxed mb-4">
                Our friendly team is here to help — give us a call or drop us a message.
              </p>
              <div className="flex gap-2">
                <Link to="/contact" className="btn-sky text-xs py-2.5 flex-1 justify-center">Contact Us</Link>
                <Link to="/faqs" className="btn-outline-white text-xs py-2.5 flex-1 justify-center">All FAQs</Link>
              </div>
            </div>
          </div>

          {/* Right — accordion */}
          <div className={`space-y-3 ${inView?'animate-slide-right':'opacity-0'}`}>
            {preview.map((f,i)=>(
              <div key={f.id} className={`bg-white rounded-2xl overflow-hidden shadow-card ${open===i?'shadow-card-md':''} transition-shadow duration-300`}>
                <button
                  onClick={()=>setOpen(open===i?null:i)}
                  className="w-full text-left px-5 py-4 flex items-start justify-between gap-3 hover:bg-slate-light/50 transition-colors"
                  aria-expanded={open===i}
                >
                  <span className="text-navy-800 font-semibold text-sm leading-snug">{f.q}</span>
                  <ChevronDown size={15} className={`text-slate-mid shrink-0 mt-0.5 transition-transform duration-300 ${open===i?'rotate-180 text-sky-base':''}`}/>
                </button>
                {open===i && (
                  <div className="px-5 pb-5 border-t border-slate-100">
                    <p className="text-slate-dark text-sm leading-relaxed pt-3">{f.a}</p>
                  </div>
                )}
              </div>
            ))}

            <div className="text-center pt-3">
              <Link to="/faqs" className="btn-outline-navy text-sm">View All {faqs.length} Questions</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
