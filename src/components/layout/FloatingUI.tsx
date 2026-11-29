import { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { practice } from '../../data/practice';

export default function FloatingUI() {
  const [scrolled, setScrolled]     = useState(false);
  const [progress, setProgress]     = useState(0);

  useEffect(() => {
    const fn = () => {
      const y   = window.scrollY;
      const doc = document.documentElement;
      const pct = (y / (doc.scrollHeight - doc.clientHeight)) * 100;
      setProgress(pct);
      setScrolled(y > 400);
    };
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      {/* Reading progress */}
      <div className="progress-bar" style={{ width: `${progress}%` }} role="progressbar"
           aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}
           aria-label="Page scroll progress" />

      {/* WhatsApp */}
      <a href={`https://wa.me/${practice.contact.whatsapp}?text=Hello%2C%20I%27d%20like%20to%20book%20an%20appointment%20at%20Blue%20Raven%20Dental%20and%20Facial%20Cosmetics.`}
         target="_blank" rel="noopener noreferrer"
         className="wa-btn" aria-label="Chat with us on WhatsApp">
        <MessageCircle size={24} />
      </a>

      {/* Click-to-call (mobile) */}
      <a href={`tel:${practice.contact.phoneRaw}`}
         className="fixed bottom-[90px] left-4 z-50 w-12 h-12 rounded-full bg-sky-base text-white
                    flex items-center justify-center shadow-sky-lg
                    hover:scale-110 transition-transform md:hidden"
         aria-label={`Call ${practice.contact.phone}`}>
        <Phone size={20} />
      </a>

      {/* Back to top */}
      {scrolled && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 left-4 z-50 w-10 h-10 rounded-full bg-white border border-slate-200
                     text-navy-700 flex items-center justify-center
                     shadow-card hover:shadow-card-md hover:-translate-y-0.5
                     transition-all duration-300 hidden md:flex"
          aria-label="Scroll to top">
          <ArrowUp size={16} />
        </button>
      )}
    </>
  );
}
