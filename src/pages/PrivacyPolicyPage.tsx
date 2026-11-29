import { practice } from '../data/practice';

const sections = [
  {
    n: '1',
    title: 'Who We Are',
    content: `Blue Raven Dental and Facial Cosmetics ("we", "us", "our") is a dental and facial cosmetics practice located at ${practice.address.full}. We are a data controller under the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.

[PLACEHOLDER: Insert ICO Registration Number and date of registration.]

If you have any questions about how we handle your personal data, please contact us at ${practice.contact.email} or ${practice.contact.phone}.`,
  },
  {
    n: '2',
    title: 'What Data We Collect',
    content: `We may collect the following categories of personal data:

• Identity data: name, date of birth, gender
• Contact data: address, telephone number, email address
• Medical and dental health data (special category data): medical history, dental records, X-rays, treatment plans, clinical notes
• Financial data: payment information and NHS entitlement information
• Technical data: IP address, browser type and usage data when you visit our website
• Communications data: records of correspondence and enquiries

We collect data you provide directly (e.g. registration forms, enquiries), data generated during your clinical care, and data from third parties such as referring clinicians or NHS systems.`,
  },
  {
    n: '3',
    title: 'How We Use Your Data',
    content: `We use your personal data to:

• Provide dental treatment and clinical care
• Communicate with you about appointments, treatment and recalls
• Process payments and manage NHS treatment entitlement
• Comply with our legal and regulatory obligations (GDC, CQC, NHS, HSE)
• Maintain clinical records as required by law
• Respond to complaints and enquiries
• Improve the safety and quality of our services
• Send appointment reminders and practice news (where you have consented)`,
  },
  {
    n: '4',
    title: 'Legal Basis for Processing',
    content: `We process your personal data under the following legal bases:

• Contract performance: to deliver the dental services you have requested
• Legal obligation: to comply with health and safety law, GDC standards, NHS contractual requirements and CQC registration
• Vital interests: in emergency situations
• Legitimate interests: to run and improve our practice, subject to your rights
• Consent: for marketing communications and optional uses of your data

Medical and dental data is special category data processed under Article 9(2)(h) UK GDPR (health care purposes) and Schedule 1(2) of the Data Protection Act 2018.`,
  },
  {
    n: '5',
    title: 'Data Sharing',
    content: `We may share your personal data with:

• Other dental and healthcare professionals involved in your care (e.g. specialists, hospitals, NHS systems)
• NHS England and NHS BSA in connection with NHS treatment
• Dental laboratories and clinical suppliers (under data processing agreements)
• Regulatory bodies as required (GDC, CQC, HSE, ICO)
• Our IT systems and software providers (under GDPR-compliant contracts)
• Our indemnity and insurance providers where necessary

We do not sell your personal data to third parties. We do not transfer your data outside the UK without appropriate safeguards.`,
  },
  {
    n: '6',
    title: 'Data Retention',
    content: `We retain dental records in line with NHS and professional guidance. Adult dental records are generally kept for a minimum of 10 years from the date of last treatment. Children's records are kept until the patient reaches the age of 25, or for 10 years from the date of last treatment, whichever is longer.

[PLACEHOLDER: Review and update retention periods in line with current NHS guidance and confirm with practice's indemnifier.]

Financial and administrative records are retained for 7 years as required by HMRC.`,
  },
  {
    n: '7',
    title: 'Your Rights',
    content: `Under UK GDPR, you have the following rights regarding your personal data:

• Right of access: request a copy of data we hold about you
• Right to rectification: request correction of inaccurate data
• Right to erasure: request deletion (subject to legal retention requirements)
• Right to restrict processing: request we limit how we use your data
• Right to data portability: receive your data in a structured format
• Right to object: object to processing based on legitimate interests
• Rights related to automated decision-making: we do not use automated decision-making

To exercise any of these rights, contact us at ${practice.contact.email}. We will respond within one month. You have the right to complain to the Information Commissioner's Office (ICO) at ico.org.uk or 0303 123 1113.`,
  },
  {
    n: '8',
    title: 'Cookies',
    content: `Our website uses cookies to improve your experience. See our Cookie Policy for full details. You can manage cookie preferences at any time via your browser settings.`,
  },
  {
    n: '9',
    title: 'Security',
    content: `We take the security of your personal data seriously. We implement appropriate technical and organisational measures to protect your data against unauthorised access, loss or disclosure. These include encrypted communications, access controls, secure clinical software and staff training.

[PLACEHOLDER: Review and confirm security measures with IT provider before launch.]`,
  },
  {
    n: '10',
    title: 'Complaints',
    content: `If you believe we have not handled your personal data correctly, please contact us in the first instance at ${practice.contact.email}. If you remain unsatisfied, you have the right to lodge a complaint with the Information Commissioner's Office (ICO):

Information Commissioner's Office
Wycliffe House, Water Lane, Wilmslow, Cheshire, SK9 5AF
Tel: 0303 123 1113
Website: ico.org.uk`,
  },
  {
    n: '11',
    title: 'Changes to This Policy',
    content: `We may update this Privacy Policy from time to time to reflect changes in law, regulation or our practices. The current version will always be available on our website. We will notify you of significant changes by email or in-practice notice where appropriate.

This policy was last reviewed: [PLACEHOLDER: Insert date before launch]`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="page-enter">
      <section className="navy-gradient py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-navy pointer-events-none" aria-hidden="true"/>
        <div className="wrap relative z-10 text-center">
          <h1 className="display-lg text-white mb-5">Privacy Policy</h1>
          <p className="text-white/65 text-lg max-w-xl mx-auto">
            How Blue Raven Dental and Facial Cosmetics collects, uses and protects your personal data under UK GDPR.
          </p>
        </div>
      </section>

      {/* Legal disclaimer */}
      <div className="bg-amber-50 border-b border-amber-100 py-4">
        <div className="wrap">
          <p className="text-amber-800 text-sm">
            <strong>⚠️ Legal Review Required:</strong> This Privacy Policy is a template and <strong>must be reviewed and approved by a qualified UK data protection lawyer</strong> before this website is published. Dental practices handle special category health data and must comply fully with UK GDPR and the Data Protection Act 2018.
          </p>
        </div>
      </div>

      <section className="section bg-white">
        <div className="wrap">
          <div className="max-w-3xl mx-auto">
            <p className="text-slate-dark text-sm leading-relaxed mb-10">
              This Privacy Policy explains how Blue Raven Dental and Facial Cosmetics collects, uses, stores and shares your personal information. It applies to patients, website visitors and anyone who contacts us. Please read it carefully.
            </p>

            <div className="space-y-10">
              {sections.map(s => (
                <div key={s.n} id={`section-${s.n}`}>
                  <h2 className="font-bold text-navy-800 text-xl mb-4">
                    {s.n}. {s.title}
                  </h2>
                  <div className="text-slate-dark text-sm leading-relaxed whitespace-pre-line">
                    {s.content}
                  </div>
                  <div className="mt-6 border-b border-slate-100"/>
                </div>
              ))}
            </div>

            <div className="mt-10 bg-slate-light rounded-2xl p-6">
              <p className="text-navy-800 font-semibold mb-2">Contact Our Data Protection Lead</p>
              <p className="text-slate-dark text-sm leading-relaxed">
                For any data protection enquiries, please contact us at{' '}
                <a href={`mailto:${practice.contact.email}`} className="text-sky-base hover:underline">{practice.contact.email}</a>{' '}
                or by post at {practice.address.full}.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
