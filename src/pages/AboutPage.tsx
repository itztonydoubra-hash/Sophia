import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { Shield, Heart, Award, CheckCircle, ExternalLink, Scale } from 'lucide-react';
import BookingCTA from '../components/home/BookingCTA';

const compliance = [
  {
    icon: Scale,
    title: 'Dentists Act 1984',
    body: `The Dentists Act 1984 is the primary legislation governing the practice of dentistry in the United Kingdom. It establishes the General Dental Council (GDC) as the statutory regulatory body for the dental profession, requires that only GDC-registered individuals may carry out dental work in the UK, and sets out the legal framework within which all dental professionals must operate. Blue Raven Dental and Facial Cosmetics operates in full compliance with the provisions of this Act.`,
    link: 'https://www.legislation.gov.uk/ukpga/1984/24',
    linkLabel: 'Dentists Act 1984',
  },
  {
    icon: Shield,
    title: 'General Dental Council (GDC)',
    body: `The General Dental Council is the statutory regulator for all dental professionals in the UK. All dentists, dental nurses, hygienists and therapists at Blue Raven Dental and Facial Cosmetics hold current GDC registration. The GDC publishes Standards for the Dental Team — a code of professional conduct covering patient care, communication, working with colleagues, maintaining knowledge and raising concerns. We are committed to meeting these standards at every appointment.`,
    link: 'https://www.gdc-uk.org',
    linkLabel: 'Visit GDC Website',
  },
  {
    icon: Award,
    title: 'Care Quality Commission (CQC)',
    body: `Blue Raven Dental and Facial Cosmetics is registered with the Care Quality Commission — the independent regulator of health and social care in England. The CQC inspects dental practices against the Fundamental Standards of quality and safety. Our registration confirms we meet these standards. Our latest inspection report is available on request.`,
    link: 'https://www.cqc.org.uk',
    linkLabel: 'Visit CQC Website',
  },
  {
    icon: Heart,
    title: 'NHS England',
    body: `As a provider of NHS dental services, we operate under an NHS contract with NHS England. We are committed to treating patients fairly, providing treatments based on clinical need, and complying with all NHS contractual requirements. NHS treatment charges are set by NHS England and are not at the discretion of the practice.`,
    link: 'https://www.england.nhs.uk',
    linkLabel: 'NHS England',
  },
  {
    icon: CheckCircle,
    title: 'Health, Safety & Cross-Infection Control',
    body: `We comply with all relevant health and safety legislation including the Health and Safety at Work Act 1974, COSHH regulations, Ionising Radiations Regulations (dental X-rays), medical device regulations and cross-infection control guidelines issued by the BDA and NHS England. We maintain all required risk assessments, decontamination protocols and clinical governance records.`,
    link: 'https://www.hse.gov.uk',
    linkLabel: 'Health & Safety Executive',
  },
];

export default function AboutPage() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <main className="page-enter">
      {/* Hero */}
      <section className="navy-gradient py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-navy pointer-events-none" aria-hidden="true"/>
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/10 text-white border border-white/15 mb-5">
            <Heart size={13}/> Our Story
          </div>
          <h1 className="display-lg text-white mb-5">About Blue Raven Dental and Facial Cosmetics</h1>
          <p className="text-white/65 text-lg max-w-2xl mx-auto">
            A trusted dental and facial cosmetics practice at 2-4 Halfway Road, Halfway, Minster on Sea, serving patients across Sheerness and Kent with compassionate NHS and private care.
          </p>
        </div>
      </section>

      {/* Practice story */}
      <section className="section bg-white" ref={ref}>
        <div className="wrap">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div className={inView ? 'animate-slide-left' : 'opacity-0'}>
              <div className="pill bg-sky-pale text-sky-deep mb-5">
                <Heart size={13}/> About the Practice
              </div>
              <h2 className="display-md text-navy-800 mb-5">
                Your Local Dental <span className="text-gradient">Practice</span>
              </h2>
              <div className="space-y-4 body-lg">
                <p>[PLACEHOLDER: Practice history to be provided by the dental practice — when it was founded, by whom, and how it has grown.]</p>
                <p>[PLACEHOLDER: Describe the practice ethos, what makes it unique, and what patients can expect from their visits.]</p>
                <p>[PLACEHOLDER: Community connection — local area served, charitable activities, notable achievements or awards.]</p>
              </div>
              <div className="flex gap-3 mt-8 flex-wrap">
                <Link to="/team" className="btn-navy text-sm">Meet Our Team</Link>
                <Link to="/contact" className="btn-outline-navy text-sm">Contact Us</Link>
              </div>
            </div>
            <div className={`relative ${inView ? 'animate-slide-right' : 'opacity-0'}`}>
              <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&h=600&fit=crop&q=85"
                   alt="Blue Raven Dental and Facial Cosmetics practice" className="rounded-3xl shadow-navy-lg w-full h-80 object-cover" loading="lazy"/>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section id="compliance" className="section bg-slate-subtle">
        <div className="wrap">
          <div className="text-center mb-14">
            <div className="pill bg-navy-900/8 text-navy-700 mb-4">
              <Scale size={13}/> Regulation &amp; Compliance
            </div>
            <h2 className="display-md text-navy-800 mb-4">
              Regulated. Trusted. <span className="text-gradient">Accountable.</span>
            </h2>
            <p className="body-lg max-w-2xl mx-auto">
              Blue Raven Dental and Facial Cosmetics operates under a robust framework of UK healthcare law and professional regulation. Here is what that means for you as our patient.
            </p>
          </div>

          <div className="space-y-5">
            {compliance.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="card p-7 flex gap-5">
                  <div className="w-12 h-12 bg-navy-800 rounded-xl flex items-center justify-center shrink-0">
                    <Icon size={22} className="text-white"/>
                  </div>
                  <div>
                    <h3 className="font-bold text-navy-800 text-lg mb-2">{item.title}</h3>
                    <p className="text-slate-dark text-sm leading-relaxed mb-3">{item.body}</p>
                    <a href={item.link} target="_blank" rel="noopener noreferrer"
                       className="text-sky-base text-xs font-semibold flex items-center gap-1 hover:gap-2 transition-all w-fit">
                      {item.linkLabel} <ExternalLink size={11}/>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 card p-6 border border-sky-soft">
            <p className="text-navy-800 font-semibold mb-2">🛡️ Your Rights as a Patient</p>
            <p className="text-slate-dark text-sm leading-relaxed">
              You have the right to see our CQC registration, verify GDC registrations, access our complaints procedure, request copies of your dental records (subject to UK GDPR) and withdraw consent at any time. Full details are on our{' '}
              <Link to="/privacy-policy" className="text-sky-base hover:underline">Privacy Policy</Link> and{' '}
              <Link to="/complaints" className="text-sky-base hover:underline">Complaints</Link> pages.
            </p>
          </div>
        </div>
      </section>

      <BookingCTA />
    </main>
  );
}
