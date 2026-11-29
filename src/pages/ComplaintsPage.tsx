import { MessageSquare, ExternalLink, Scale, Shield, Phone, Mail } from 'lucide-react';
import { practice } from '../data/practice';

const externalBodies = [
  {
    icon: MessageSquare,
    name: 'Dental Complaints Service (DCS)',
    description: 'The Dental Complaints Service helps patients and dental professionals resolve complaints about private dental treatment fairly and efficiently, free of charge.',
    link: 'https://www.dentalcomplaints.org.uk',
    linkLabel: 'Visit DCS Website',
    note: 'For private dental complaints only',
  },
  {
    icon: Shield,
    name: 'NHS England',
    description: 'If your complaint relates to NHS dental treatment, you can also contact NHS England directly if you are not satisfied with the response from the practice.',
    link: 'https://www.england.nhs.uk/contact-us/complaint/',
    linkLabel: 'NHS England Complaints',
    note: 'For NHS dental complaints',
  },
  {
    icon: Scale,
    name: 'General Dental Council (GDC)',
    description: 'The GDC can investigate concerns about the fitness to practise of a dental professional. They deal with serious concerns about a clinician\'s conduct, health or performance — not day-to-day service issues.',
    link: 'https://www.gdc-uk.org/patients/concerns',
    linkLabel: 'Raise a Concern with the GDC',
    note: 'For concerns about professional conduct',
  },
  {
    icon: Shield,
    name: 'Parliamentary and Health Service Ombudsman (PHSO)',
    description: 'If you are not satisfied with the response from NHS England to your complaint, you can escalate your complaint to the Parliamentary and Health Service Ombudsman.',
    link: 'https://www.ombudsman.org.uk',
    linkLabel: 'Visit PHSO Website',
    note: 'Final escalation for NHS complaints',
  },
];

export default function ComplaintsPage() {
  return (
    <main className="page-enter">
      <section className="navy-gradient py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-navy pointer-events-none" aria-hidden="true"/>
        <div className="wrap relative z-10 text-center">
          <div className="pill bg-white/10 text-white border border-white/15 mb-5">
            <MessageSquare size={13}/> Complaints Procedure
          </div>
          <h1 className="display-lg text-white mb-5">Complaints &amp; Concerns</h1>
          <p className="text-white/65 text-lg max-w-2xl mx-auto">
            We take every complaint seriously and use feedback to improve our care. Here is how we handle concerns raised by patients.
          </p>
        </div>
      </section>

      {/* Our commitment */}
      <section className="section bg-white">
        <div className="wrap">
          <div className="max-w-3xl mx-auto mb-16">
            <h2 className="display-md text-navy-800 mb-5">Our Commitment to You</h2>
            <div className="space-y-4 text-slate-dark text-sm leading-relaxed">
              <p>Blue Raven Dental and Facial Cosmetics is committed to providing the highest standard of dental care. We recognise that occasionally things may not go as expected, and we welcome feedback as an opportunity to learn and improve.</p>
              <p>Our complaints procedure is designed to be fair, transparent and straightforward. All complaints are treated with respect, confidentiality and without prejudice to your ongoing care.</p>
              <p>Our in-practice complaints manager is <strong>[PLACEHOLDER: Name and role of complaints manager]</strong>. You can contact them directly at any time.</p>
            </div>
          </div>

          {/* 5-step procedure */}
          <div className="mb-16">
            <h2 className="display-md text-navy-800 mb-8 text-center">Our 5-Step Complaints Procedure</h2>
            <div className="space-y-4 max-w-3xl mx-auto">
              {[
                {
                  n: '1',
                  title: 'Raise Your Concern',
                  body: 'Please tell us about your concern as soon as possible — ideally at the time it occurs. You can speak directly with your clinician, ask to speak with the practice manager, or put your complaint in writing addressed to our complaints manager.',
                  contact: `Speak to us in person, call ${practice.contact.phone}, or email ${practice.contact.email}.`,
                },
                {
                  n: '2',
                  title: 'Acknowledgement',
                  body: 'We will acknowledge your complaint within 3 working days of receiving it. The acknowledgement will confirm we have received your complaint and explain how we intend to investigate it.',
                  contact: null,
                },
                {
                  n: '3',
                  title: 'Investigation',
                  body: 'We will investigate your complaint thoroughly and impartially. This may involve reviewing your dental records, speaking with the clinician and other team members involved, and seeking advice where appropriate.',
                  contact: null,
                },
                {
                  n: '4',
                  title: 'Response',
                  body: 'We will provide you with a full written response within 10 working days of acknowledging your complaint. If more time is required, we will keep you informed of progress. Our response will explain what we found, what action we are taking and what you can do if you are not satisfied.',
                  contact: null,
                },
                {
                  n: '5',
                  title: 'Resolution',
                  body: 'If you are satisfied with our response, the matter is closed. If you remain dissatisfied, we will refer you to the relevant external body (see below). We hope to resolve all concerns before escalation is needed.',
                  contact: null,
                },
              ].map(step => (
                <div key={step.n} className="card p-6 flex gap-5">
                  <div className="w-10 h-10 bg-navy-800 rounded-full flex items-center justify-center text-white font-bold shrink-0">{step.n}</div>
                  <div>
                    <h3 className="font-bold text-navy-800 text-base mb-2">{step.title}</h3>
                    <p className="text-slate-dark text-sm leading-relaxed">{step.body}</p>
                    {step.contact && (
                      <p className="text-sky-base text-xs font-semibold mt-2">{step.contact}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact box */}
          <div className="max-w-3xl mx-auto mb-16">
            <div className="navy-gradient rounded-2xl p-7">
              <h3 className="text-white font-bold text-lg mb-4">Contact Our Complaints Manager</h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <a href={`tel:${practice.contact.phoneRaw}`}
                   className="flex items-center gap-3 bg-white/10 hover:bg-white/20 transition-colors rounded-xl p-4">
                  <Phone size={18} className="text-white shrink-0"/>
                  <div>
                    <p className="text-white/60 text-xs">Telephone</p>
                    <p className="text-white font-semibold text-sm">{practice.contact.phone}</p>
                  </div>
                </a>
                <a href={`mailto:${practice.contact.email}`}
                   className="flex items-center gap-3 bg-white/10 hover:bg-white/20 transition-colors rounded-xl p-4">
                  <Mail size={18} className="text-white shrink-0"/>
                  <div>
                    <p className="text-white/60 text-xs">Email</p>
                    <p className="text-white font-semibold text-sm">{practice.contact.email}</p>
                  </div>
                </a>
                <div className="flex items-start gap-3 bg-white/10 rounded-xl p-4">
                  <MessageSquare size={18} className="text-white shrink-0 mt-0.5"/>
                  <div>
                    <p className="text-white/60 text-xs">By Post</p>
                    <p className="text-white font-semibold text-sm">{practice.address.full}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* External bodies */}
          <div className="max-w-3xl mx-auto">
            <h2 className="display-md text-navy-800 mb-6">External Bodies</h2>
            <p className="text-slate-dark text-sm leading-relaxed mb-8">
              If you are not satisfied with our response to your complaint, or if you prefer to raise your concern with an independent body, the following organisations can help:
            </p>
            <div className="space-y-5">
              {externalBodies.map((b) => {
                const Icon = b.icon;
                return (
                  <div key={b.name} className="card p-6 flex gap-5">
                    <div className="w-10 h-10 bg-navy-800 rounded-xl flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-white"/>
                    </div>
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-1 flex-wrap">
                        <h3 className="font-bold text-navy-800 text-base">{b.name}</h3>
                        <span className="text-xs bg-slate-light text-slate-mid px-2.5 py-1 rounded-full font-medium shrink-0">{b.note}</span>
                      </div>
                      <p className="text-slate-dark text-sm leading-relaxed mb-3">{b.description}</p>
                      <a href={b.link} target="_blank" rel="noopener noreferrer"
                         className="text-sky-base text-xs font-semibold flex items-center gap-1 hover:gap-2 transition-all w-fit">
                        {b.linkLabel} <ExternalLink size={11}/>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 bg-slate-light rounded-2xl p-5">
              <p className="text-navy-800 font-semibold text-sm mb-2">Timeframes for Escalation</p>
              <p className="text-slate-dark text-sm leading-relaxed">
                If you wish to escalate your complaint to the Dental Complaints Service or NHS England, it is recommended to do so within 12 months of the incident or within 12 months of becoming aware of a problem. The PHSO must normally be contacted within 12 months of the NHS response.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
