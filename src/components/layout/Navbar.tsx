import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ChevronDown, Calendar } from 'lucide-react';
import { practice } from '../../data/practice';

const NAV = [
  { label: 'About',       href: '/about' },
  {
    label: 'Treatments', href: '/treatments',
    children: [
      { label: 'All Treatments',      href: '/treatments' },
      { label: 'General Check-up',    href: '/treatments/check-up' },
      { label: 'Teeth Whitening',     href: '/treatments/teeth-whitening' },
      { label: 'Dental Implants',     href: '/treatments/dental-implants' },
      { label: 'Invisalign',          href: '/treatments/invisalign' },
      { label: 'Composite Bonding',   href: '/treatments/composite-bonding' },
      { label: "Children's Dentistry",href: '/treatments/childrens-dentistry' },
      { label: 'Dental Hygiene',      href: '/treatments/dental-hygiene' },
    ],
  },
  { label: 'Our Team',    href: '/team' },
  { label: 'New Patients',href: '/new-patients' },
  { label: 'Pricing',     href: '/pricing' },
  { label: 'Emergencies', href: '/emergencies', urgent: true },
  { label: 'Contact',     href: '/contact' },
];

export default function Navbar() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const loc = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setOpen(false); setDropdown(null); }, [loc.pathname]);

  return (
    <>
      {/* Top bar */}
      <div className="hidden md:block bg-navy-900 text-white/80 text-xs py-2 px-4">
        <div className="wrap flex justify-between items-center">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5 text-sky-mid font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-soft inline-block" />
              Accepting NHS &amp; Private Patients
            </span>
            <span className="text-white/30">|</span>
            <span>2-4 Halfway Road, Halfway, Minster on Sea, Sheerness, Kent, ME12 3AU</span>
          </div>
          <div className="flex items-center gap-4">
            <a href={`tel:${practice.contact.phoneRaw}`}
               className="flex items-center gap-1.5 hover:text-sky-base transition-colors">
              <Phone size={11} /> {practice.contact.phone}
            </a>
            <span className="text-white/20">|</span>
            <span className="text-white/50">GDC Registered Practice</span>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-white/96 backdrop-blur-xl shadow-card border-b border-slate-100'
                   : 'bg-white/96 backdrop-blur-xl shadow-sm'
        }`}
        role="navigation" aria-label="Main navigation"
      >
        <div className="wrap">
          <div className="flex items-center justify-between h-[68px]">

            {/* Logo */}
            <Link to="/" aria-label="Blue Raven Dental and Facial Cosmetics — Home" className="flex items-center gap-3 group shrink-0">
              <div className="relative">
                <div className="w-11 h-11 bg-navy-900 rounded-xl flex items-center justify-center shadow-navy group-hover:scale-105 transition-transform duration-300">
                  <svg viewBox="0 0 40 40" className="w-6 h-6 fill-white" aria-hidden="true">
                    <path d="M20 5C12 5 6 11 6 19c0 5 1.8 9 4.5 11.5L13 36h2.5l1.5-7c1.2 1.8 3.5 3 6 3s4.8-1.2 6-3l1.5 7H33l2.5-5.5C38.2 28 40 24 40 19c0-8-6-14-20-14z"/>
                    <circle cx="15" cy="20" r="2.2" fill="#0ea5e9"/>
                    <circle cx="25" cy="20" r="2.2" fill="#0ea5e9"/>
                  </svg>
                </div>
                <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-sky-base border-2 border-white animate-pulse-soft" />
              </div>
              <div className="leading-tight">
                <div className="font-bold text-navy-800 text-[13px] tracking-tight">Blue Raven Dental</div>
                <div className="text-sky-base text-[9px] font-bold tracking-widest uppercase">&amp; Facial Cosmetics</div>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-0.5">
              {NAV.map(link => (
                <div key={link.href} className="relative"
                  onMouseEnter={() => link.children && setDropdown(link.href)}
                  onMouseLeave={() => setDropdown(null)}>

                  {link.children ? (
                    <button
                      className={`flex items-center gap-1 px-3.5 py-2 rounded-lg text-[13px] font-medium transition-all duration-200 ${
                        loc.pathname.startsWith('/treatments')
                          ? 'text-sky-base bg-sky-pale'
                          : 'text-slate-dark hover:text-navy-700 hover:bg-slate-light'
                      }`}
                      aria-expanded={dropdown === link.href}
                    >
                      {link.label}
                      <ChevronDown size={13} className={`transition-transform duration-200 ${dropdown === link.href ? 'rotate-180' : ''}`} />
                    </button>
                  ) : (
                    <Link to={link.href}
                      className={`block px-3.5 py-2 rounded-lg text-[13px] font-medium transition-all duration-200 ${
                        link.urgent
                          ? 'text-red-600 font-semibold hover:bg-red-50'
                          : loc.pathname === link.href
                          ? 'text-sky-base bg-sky-pale'
                          : 'text-slate-dark hover:text-navy-700 hover:bg-slate-light'
                      }`}
                    >
                      {link.label}
                    </Link>
                  )}

                  {/* Dropdown */}
                  {link.children && dropdown === link.href && (
                    <div className="absolute top-full left-0 mt-1.5 w-52 bg-white rounded-2xl shadow-card-lg border border-slate-100 py-2 z-50 animate-fade-up">
                      {link.children.map(child => (
                        <Link key={child.href} to={child.href}
                          className="block px-4 py-2.5 text-[13px] text-slate-dark hover:text-navy-700 hover:bg-slate-light transition-colors duration-150">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a href={`tel:${practice.contact.phoneRaw}`}
                 className="flex items-center gap-1.5 text-[13px] font-medium text-slate-dark hover:text-sky-base transition-colors">
                <Phone size={14} /> {practice.contact.phone}
              </a>
              <Link to="/contact#book" className="btn-sky text-[13px] px-5 py-2.5">
                <Calendar size={14} /> Book Now
              </Link>
            </div>

            {/* Mobile burger */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 rounded-xl text-navy-800 hover:bg-slate-light transition-colors"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {open && (
          <div className="lg:hidden bg-white border-t border-slate-100 animate-fade-up" id="mobile-nav">
            <div className="wrap py-4 space-y-1">
              <div className="flex items-center gap-2 bg-green-50 rounded-xl px-3 py-2.5 mb-3">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-soft" />
                <span className="text-xs font-semibold text-green-800">Accepting NHS &amp; Private Patients</span>
              </div>

              {NAV.map(link => (
                <div key={link.href}>
                  <Link to={link.href}
                    className={`block px-3 py-3 rounded-xl text-sm font-medium transition-colors ${
                      link.urgent ? 'text-red-600 bg-red-50 hover:bg-red-100'
                      : loc.pathname === link.href ? 'text-sky-base bg-sky-pale'
                      : 'text-slate-dark hover:bg-slate-light'
                    }`}>
                    {link.label}
                  </Link>
                  {link.children && (
                    <div className="ml-4 mt-1 space-y-0.5">
                      {link.children.slice(1).map(c => (
                        <Link key={c.href} to={c.href}
                          className="block px-3 py-2 rounded-lg text-xs text-slate-dark hover:text-sky-base transition-colors">
                          → {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <div className="pt-3 space-y-2 border-t border-slate-100">
                <a href={`tel:${practice.contact.phoneRaw}`} className="btn-outline-navy w-full text-xs py-3">
                  <Phone size={13} /> {practice.contact.phone}
                </a>
                <Link to="/contact#book" className="btn-sky w-full text-xs py-3">
                  <Calendar size={13} /> Book Appointment
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
