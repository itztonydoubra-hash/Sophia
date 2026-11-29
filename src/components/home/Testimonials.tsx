import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { Star, Quote, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { testimonials, practice } from '../../data/practice';

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const prev = () => setIdx(i => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIdx(i => (i + 1) % testimonials.length);

  return (
    <section className="section navy-gradient relative overflow-hidden" ref={ref} aria-labelledby="reviews-heading">
      {/* Decoration */}
      <div className="absolute inset-0 bg-dot-navy pointer-events-none" aria-hidden="true"/>
      <div className="absolute top-0 left-0 w-96 h-96 bg-sky-base/5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"/>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-sky-base/5 rounded-full translate-x-1/3 translate-y-1/3 pointer-events-none"/>
      <div className="absolute top-16 right-16 text-white/4 text-[160px] font-serif leading-none select-none animate-float pointer-events-none">"</div>

      <div className="wrap relative z-10">

        {/* Header */}
        <div className={`text-center mb-12 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <div className="pill bg-white/10 text-white border border-white/15 mb-4">
            <Star size={13} className="fill-yellow-400 text-yellow-400"/> Patient Reviews
          </div>
          <h2 id="reviews-heading" className="display-md text-white mb-4">
            What Our Patients Say
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Real experiences from patients across Minster on Sea, Sheerness and Kent.
          </p>

          {/* Disclaimer */}
          <div className="inline-block mt-3 bg-amber-900/30 border border-amber-700/40 rounded-xl px-4 py-2 text-amber-300 text-xs">
            ⚠️ All testimonials below are placeholders — real consented reviews must replace them before launch.
          </div>
        </div>

        {/* Rating bar */}
        <div className={`flex flex-wrap justify-center gap-5 mb-12 ${inView ? 'animate-fade-up delay-100' : 'opacity-0'}`}>
          <div className="glass rounded-2xl px-6 py-4 flex items-center gap-4">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <span className="text-blue-500 font-bold text-lg">G</span>
            </div>
            <div>
              <div className="text-white font-bold text-2xl leading-none">{practice.google.rating}</div>
              <div className="flex gap-0.5 mt-1">
                {[...Array(5)].map((_,i)=><Star key={i} size={11} className="fill-yellow-400 text-yellow-400"/>)}
              </div>
            </div>
            <div className="border-l border-white/20 pl-4">
              <div className="text-white/80 text-sm">{practice.google.reviews}+ Reviews</div>
              <div className="text-white/45 text-xs">on Google</div>
            </div>
          </div>
        </div>

        {/* Featured review */}
        <div className={`relative mb-10 ${inView ? 'animate-scale-in delay-200' : 'opacity-0'}`}>
          <div className="glass rounded-3xl p-8 md:p-12 max-w-4xl mx-auto">
            <Quote size={44} className="text-sky-base/20 mb-5"/>
            <div className="flex gap-0.5 mb-5">
              {[...Array(testimonials[idx].stars)].map((_,i)=><Star key={i} size={18} className="fill-yellow-400 text-yellow-400"/>)}
            </div>
            <blockquote className="text-white text-lg md:text-xl leading-relaxed mb-6 font-light italic">
              "{testimonials[idx].quote}"
            </blockquote>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-sky-base/30 rounded-full flex items-center justify-center text-white font-bold">
                  {testimonials[idx].name.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{testimonials[idx].name}</div>
                  <div className="text-white/50 text-xs">{testimonials[idx].location}</div>
                </div>
              </div>
              <span className="bg-sky-base/20 text-sky-mid text-xs px-3 py-1 rounded-full">
                {testimonials[idx].treatment}
              </span>
            </div>
          </div>

          {/* Nav */}
          <div className="flex justify-center gap-3 mt-6 items-center">
            <button onClick={prev} className="w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:bg-sky-base transition-colors" aria-label="Previous">
              <ChevronLeft size={15}/>
            </button>
            <div className="flex gap-2">
              {testimonials.map((_,i)=>(
                <button key={i} onClick={()=>setIdx(i)}
                  className={`rounded-full transition-all duration-300 ${i===idx?'w-6 h-2 bg-sky-base':'w-2 h-2 bg-white/30 hover:bg-white/60'}`}
                  aria-label={`Go to review ${i+1}`}/>
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 glass rounded-full flex items-center justify-center text-white hover:bg-sky-base transition-colors" aria-label="Next">
              <ChevronRight size={15}/>
            </button>
          </div>
        </div>

        {/* Grid of 3 */}
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          {testimonials.slice(0,3).map((t,i)=>(
            <div key={t.id} className={`glass rounded-2xl p-5 ${inView?'animate-fade-up':'opacity-0'}`} style={{animationDelay:`${(i+3)*80}ms`}}>
              <div className="flex gap-0.5 mb-3">
                {[...Array(t.stars)].map((_,j)=><Star key={j} size={11} className="fill-yellow-400 text-yellow-400"/>)}
              </div>
              <p className="text-white/65 text-sm leading-relaxed mb-3">"{t.quote}"</p>
              <div className="flex justify-between items-center">
                <span className="text-white text-xs font-medium">{t.name}</span>
                <span className="text-white/40 text-xs">{t.treatment}</span>
              </div>
            </div>
          ))}
        </div>

        <div className={`text-center ${inView?'animate-fade-up delay-600':'opacity-0'}`}>
          <a href={practice.google.link} target="_blank" rel="noopener noreferrer" className="btn-outline-white text-sm">
            <ExternalLink size={14}/> Read All Google Reviews
          </a>
        </div>
      </div>
    </section>
  );
}
