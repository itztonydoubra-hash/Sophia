import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Shield } from 'lucide-react';
import { practice } from '../../data/practice';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-white" role="contentinfo">
      <div className="wrap py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-5 group">
              <div className="w-11 h-11 bg-sky-base rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
                <svg viewBox="0 0 40 40" className="w-6 h-6 fill-white" aria-hidden="true">
                  <path d="M20 5C12 5 6 11 6 19c0 5 1.8 9 4.5 11.5L13 36h2.5l1.5-7c1.2 1.8 3.5 3 6 3s4.8-1.2 6-3l1.5 7H33l2.5-5.5C38.2 28 40 24 40 19c0-8-6-14-20-14z"/>
                </svg>
              </div>
              <div className="leading-tight">
                <div className="font-bold text-white text-[13px]">Blue Raven Dental</div>
                <div className="text-sky-base text-[9px] font-bold tracking-widest uppercase">&amp; Facial Cosmetics</div>
              </div>
            </Link>

            <p className="text-white/55 text-sm leading-relaxed mb-5">
              Providing exceptional NHS and private dental and facial cosmetic care to patients across Minster on Sea, Sheerness and the wider Kent community.
            </p>

            <div className="space-y-2">
              {[
                'GDC Registered Practice',
                'CQC Registered Provider',
                'NHS & Private Patients Welcome',
                'Dentists Act 1984 Compliant',
              ].map(b => (
                <div key={b} className="flex items-center gap-2 text-xs text-white/50">
                  <Shield size={11} className="text-sky-base shrink-0" /> {b}
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-2.5 mt-5">
              {[
                { label: 'Facebook',  href: practice.social.facebook,  char: 'f'  },
                { label: 'Instagram', href: practice.social.instagram, char: 'ig' },
                { label: 'Google',    href: practice.google.link,       char: 'G'  },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                   aria-label={s.label}
                   className="w-9 h-9 rounded-lg bg-white/10 hover:bg-sky-base flex items-center justify-center text-xs font-bold transition-colors duration-200">
                  {s.char}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold text-xs uppercase tracking-widest mb-5">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                ['/', 'Home'],
                ['/about', 'About Us'],
                ['/team', 'Our Team'],
                ['/treatments', 'Treatments'],
                ['/new-patients', 'New Patients'],
                ['/pricing', 'Pricing'],
                ['/reviews', 'Patient Reviews'],
                ['/faqs', 'FAQs'],
                ['/emergencies', 'Dental Emergencies'],
                ['/contact', 'Contact Us'],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link to={href} className="text-white/55 hover:text-sky-base text-sm transition-colors duration-150">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h3 className="text-white font-semibold text-xs uppercase tracking-widest mb-5">Treatments</h3>
            <ul className="space-y-2.5">
              {[
                ['/treatments/check-up',         'Check-ups & Hygiene'],
                ['/treatments/teeth-whitening',  'Teeth Whitening'],
                ['/treatments/dental-implants',  'Dental Implants'],
                ['/treatments/invisalign',       'Invisalign'],
                ['/treatments/composite-bonding','Composite Bonding'],
                ['/treatments/porcelain-veneers','Porcelain Veneers'],
                ['/treatments/dental-crowns',    'Dental Crowns'],
                ['/treatments/childrens-dentistry',"Children's Dentistry"],
                ['/treatments/dental-hygiene',   'Dental Hygiene'],
                ['/treatments/root-canal',       'Root Canal'],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link to={href} className="text-white/55 hover:text-sky-base text-sm transition-colors duration-150">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-xs uppercase tracking-widest mb-5">Get In Touch</h3>
            <ul className="space-y-4">
              <li>
                <a href={`tel:${practice.contact.phoneRaw}`}
                   className="flex items-start gap-3 text-white/55 hover:text-sky-base transition-colors group">
                  <div className="w-7 h-7 rounded-lg bg-sky-base/20 flex items-center justify-center shrink-0 group-hover:bg-sky-base transition-colors mt-0.5">
                    <Phone size={13} />
                  </div>
                  <div>
                    <div className="text-white text-xs font-semibold">Call Us</div>
                    <div className="text-xs mt-0.5">{practice.contact.phone}</div>
                  </div>
                </a>
              </li>
              <li>
                <a href={`mailto:${practice.contact.email}`}
                   className="flex items-start gap-3 text-white/55 hover:text-sky-base transition-colors group">
                  <div className="w-7 h-7 rounded-lg bg-sky-base/20 flex items-center justify-center shrink-0 group-hover:bg-sky-base transition-colors mt-0.5">
                    <Mail size={13} />
                  </div>
                  <div>
                    <div className="text-white text-xs font-semibold">Email Us</div>
                    <div className="text-xs mt-0.5 break-all">{practice.contact.email}</div>
                  </div>
                </a>
              </li>
              <li>
                <a href={practice.address.mapsLink} target="_blank" rel="noopener noreferrer"
                   className="flex items-start gap-3 text-white/55 hover:text-sky-base transition-colors group">
                  <div className="w-7 h-7 rounded-lg bg-sky-base/20 flex items-center justify-center shrink-0 group-hover:bg-sky-base transition-colors mt-0.5">
                    <MapPin size={13} />
                  </div>
                  <div>
                    <div className="text-white text-xs font-semibold">Find Us</div>
                    <div className="text-xs mt-0.5 leading-relaxed">{practice.address.full}</div>
                  </div>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/55">
                  <div className="w-7 h-7 rounded-lg bg-sky-base/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Clock size={13} />
                  </div>
                  <div>
                    <div className="text-white text-xs font-semibold">Opening Hours</div>
                    <div className="text-xs mt-1 space-y-0.5">
                      {practice.hours.slice(0,5).map(h => (
                        <div key={h.day} className="flex justify-between gap-4">
                          <span>{h.day.slice(0,3)}</span>
                          <span className={h.open ? 'text-white/70' : 'text-white/30'}>{h.hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            </ul>

            {/* Emergency box */}
            <Link to="/emergencies"
              className="mt-5 block bg-red-900/40 border border-red-700/40 rounded-xl p-3 hover:bg-red-900/60 transition-colors">
              <div className="text-red-300 font-semibold text-xs mb-1">🚨 Dental Emergency?</div>
              <div className="text-white/60 text-xs">Call us immediately — same-day appointments available.</div>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="wrap py-5 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-white/35 text-xs text-center md:text-left space-y-0.5">
            <p>© {year} Blue Raven Dental and Facial Cosmetics. All rights reserved.</p>
            <p>Registered with the GDC · Regulated by the CQC · Compliant with the Dentists Act 1984</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              ['/privacy-policy', 'Privacy Policy'],
              ['/cookie-policy',  'Cookie Policy'],
              ['/complaints',     'Complaints'],
            ].map(([href, label]) => (
              <Link key={href} to={href} className="text-white/35 hover:text-sky-base text-xs transition-colors">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
