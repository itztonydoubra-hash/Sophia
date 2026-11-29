// ═══════════════════════════════════════════════════════════════
// URCHFONT DENTAL CARE — PRACTICE DATA
// Items marked [PLACEHOLDER] must be verified with the practice
// before the site goes live.
// ═══════════════════════════════════════════════════════════════

export const practice = {
  name:        'Urchfont Dental Care',
  tagline:     'Exceptional Dental Care in the Heart of Wiltshire',
  shortName:   'Urchfont Dental',

  address: {
    line1:     'High Street',
    line2:     'Urchfont',
    town:      'Devizes',
    county:    'Wiltshire',
    postcode:  'SN10 4QH',
    country:   'United Kingdom',
    full:      'High Street, Urchfont, Devizes, Wiltshire, SN10 4QH',
    mapsLink:  'https://www.google.com/maps/place/Urchfont,+Devizes+SN10+4QH',
    mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2484!2d-1.9333!3d51.3167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sUrchfont%2C+Devizes!5e0!3m2!1sen!2suk!4v1',
  },

  // [PLACEHOLDER] — replace with verified numbers
  contact: {
    phone:          '[01380 XXX XXX]',
    phoneRaw:       '+441380XXXXXX',
    email:          '[info@urchfontdentalcare.co.uk]',
    whatsapp:       '+441380XXXXXX',
    emergencyPhone: '[01380 XXX XXX]',
  },

  // [PLACEHOLDER] — verify opening times with practice
  hours: [
    { day: 'Monday',    open: true,  hours: '[8:30am – 5:30pm]' },
    { day: 'Tuesday',   open: true,  hours: '[8:30am – 5:30pm]' },
    { day: 'Wednesday', open: true,  hours: '[8:30am – 5:30pm]' },
    { day: 'Thursday',  open: true,  hours: '[8:30am – 7:00pm]' },
    { day: 'Friday',    open: true,  hours: '[8:30am – 4:30pm]' },
    { day: 'Saturday',  open: true,  hours: '[By appointment]'  },
    { day: 'Sunday',    open: false, hours: 'Closed'            },
  ],

  nhs: {
    accepting: true,
    note: '[PLACEHOLDER: Confirm current NHS patient availability with the practice before launch]',
  },

  // [PLACEHOLDER] — verify all registration numbers with the practice
  registration: {
    gdcPractice: '[GDC Practice Reg. No. — PLACEHOLDER]',
    cqc:         '[CQC Reg. No. — PLACEHOLDER]',
    nhsProvider: '[NHS Provider No. — PLACEHOLDER]',
  },

  google: {
    rating:  4.9,
    reviews: 127,
    link:    'https://g.page/[urchfontdentalcare]/review',
  },

  social: {
    facebook:  'https://facebook.com/[urchfontdentalcare]',
    instagram: 'https://instagram.com/[urchfontdentalcare]',
  },
};

// ─── Team ───────────────────────────────────────────────────────
// [PLACEHOLDER] All team data must be replaced with verified,
// GDC-confirmed information from the practice before going live.
export const team = [
  {
    id:            1,
    name:          '[Principal Dentist Name]',
    role:          'Principal Dentist & Practice Owner',
    dept:          'General & Restorative Dentistry',
    qualifications:'[BDS, MFGDP(UK)] — PLACEHOLDER: Verify qualifications',
    gdc:           '[GDC No: XXXXXXX] — PLACEHOLDER: Verify GDC number',
    bio:           '[PLACEHOLDER: Professional biography to be provided by the dentist. Include experience, areas of special interest, postgraduate qualifications and memberships.]',
    interests:     ['General Dentistry', 'Cosmetic Dentistry', 'Implants'],
    photo:         'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=480&h=560&fit=crop&crop=face',
    photoAlt:      'Principal Dentist at Urchfont Dental Care',
  },
  {
    id:            2,
    name:          '[Associate Dentist Name]',
    role:          'Associate Dentist',
    dept:          'General & Preventive Dentistry',
    qualifications:'[BDS] — PLACEHOLDER: Verify qualifications',
    gdc:           '[GDC No: XXXXXXX] — PLACEHOLDER: Verify GDC number',
    bio:           '[PLACEHOLDER: Professional biography to be provided by the dentist.]',
    interests:     ['General Dentistry', 'Orthodontics', 'Preventive Care'],
    photo:         'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=480&h=560&fit=crop&crop=face',
    photoAlt:      'Associate Dentist at Urchfont Dental Care',
  },
  {
    id:            3,
    name:          '[Dental Hygienist Name]',
    role:          'Lead Dental Hygienist',
    dept:          'Hygiene & Periodontal Therapy',
    qualifications:'[DipDH] — PLACEHOLDER: Verify qualifications',
    gdc:           '[GDC No: XXXXXXX] — PLACEHOLDER: Verify GDC number',
    bio:           '[PLACEHOLDER: Professional biography to be provided by the hygienist.]',
    interests:     ['Hygiene Therapy', 'Periodontal Care', 'Teeth Whitening'],
    photo:         'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=480&h=560&fit=crop&crop=face',
    photoAlt:      'Dental Hygienist at Urchfont Dental Care',
  },
  {
    id:            4,
    name:          '[Practice Manager Name]',
    role:          'Practice Manager',
    dept:          'Administration & Patient Experience',
    qualifications:'[PLACEHOLDER: Verify qualifications]',
    gdc:           'Non-clinical — not GDC registered',
    bio:           '[PLACEHOLDER: Biography to be provided by the practice manager.]',
    interests:     ['Patient Care', 'Practice Administration', 'Patient Experience'],
    photo:         'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=480&h=560&fit=crop&crop=face',
    photoAlt:      'Practice Manager at Urchfont Dental Care',
  },
];

// ─── Testimonials ────────────────────────────────────────────────
// [PLACEHOLDER] Must be replaced with real, consented patient reviews
export const testimonials = [
  {
    id: 1, name: '[Patient First Name] [Last Initial].', location: 'Devizes, Wiltshire',
    stars: 5, treatment: 'General Check-up',
    quote: '[PLACEHOLDER — real testimonial with written patient consent required before publication]',
    source: 'Google Review', date: '[Date]',
  },
  {
    id: 2, name: '[Patient First Name] [Last Initial].', location: 'Urchfont, Wiltshire',
    stars: 5, treatment: 'Teeth Whitening',
    quote: '[PLACEHOLDER — real testimonial with written patient consent required before publication]',
    source: 'Google Review', date: '[Date]',
  },
  {
    id: 3, name: '[Patient First Name] [Last Initial].', location: 'Upavon, Wiltshire',
    stars: 5, treatment: 'Dental Implant',
    quote: '[PLACEHOLDER — real testimonial with written patient consent required before publication]',
    source: 'Google Review', date: '[Date]',
  },
  {
    id: 4, name: '[Patient First Name] [Last Initial].', location: 'Pewsey, Wiltshire',
    stars: 5, treatment: 'Invisalign',
    quote: '[PLACEHOLDER — real testimonial with written patient consent required before publication]',
    source: 'Google Review', date: '[Date]',
  },
  {
    id: 5, name: '[Patient First Name] [Last Initial].', location: 'Marlborough, Wiltshire',
    stars: 5, treatment: 'Emergency Care',
    quote: '[PLACEHOLDER — real testimonial with written patient consent required before publication]',
    source: 'Google Review', date: '[Date]',
  },
  {
    id: 6, name: '[Patient First Name] [Last Initial].', location: 'Trowbridge, Wiltshire',
    stars: 5, treatment: "Children's Dentistry",
    quote: '[PLACEHOLDER — real testimonial with written patient consent required before publication]',
    source: 'Google Review', date: '[Date]',
  },
];

// ─── FAQs ────────────────────────────────────────────────────────
export const faqs = [
  { id: 1,  cat: 'general',      q: 'Are you currently accepting new NHS patients?',                   a: '[PLACEHOLDER: Confirm current NHS availability with the practice before launch.]' },
  { id: 2,  cat: 'general',      q: 'How do I register as a new patient?',                             a: 'Registering is straightforward — call us, fill in our online form, or send a WhatsApp message. We will book your initial examination and send a short health questionnaire to complete beforehand.' },
  { id: 3,  cat: 'appointments', q: 'How do I book an appointment?',                                   a: 'You can book online via our booking form, by telephone during opening hours, or by WhatsApp. Existing patients receive recall reminders when their review is due.' },
  { id: 4,  cat: 'appointments', q: 'What happens at my first appointment?',                           a: 'Your first visit includes a comprehensive examination of your teeth, gums and soft tissues, digital X-rays where clinically needed, and a discussion of any concerns. We will create a personalised care plan together.' },
  { id: 5,  cat: 'nervous',      q: 'I am very anxious about dental visits. Can you help?',            a: 'Absolutely. Many of our patients share this concern. We use a gentle, unhurried approach and you can always signal a pause. Please tell us when booking so we can allow extra time and pair you with the right clinician.' },
  { id: 6,  cat: 'nervous',      q: 'Do you offer sedation for anxious patients?',                     a: '[PLACEHOLDER: Confirm sedation options with the practice and update this answer.]' },
  { id: 7,  cat: 'emergency',    q: 'I have a dental emergency — what should I do?',                   a: 'Call us as early as possible — we keep emergency slots each day. If you are in pain outside our hours, call NHS 111 (free, 24 hours) for urgent dental advice.' },
  { id: 8,  cat: 'emergency',    q: 'What counts as a dental emergency?',                              a: 'Severe toothache, dental abscess, knocked-out or badly broken tooth, lost crown causing pain, or significant mouth bleeding all qualify as emergencies. For difficulty breathing or swallowing, call 999 immediately.' },
  { id: 9,  cat: 'treatments',   q: 'Is teeth whitening available on the NHS?',                        a: 'No. Teeth whitening is a cosmetic procedure and is not available on the NHS. We offer professionally supervised private whitening — both take-home and in-surgery options.' },
  { id: 10, cat: 'treatments',   q: 'How long do dental implants last?',                               a: 'With good oral hygiene and regular reviews, implants can last a lifetime. The porcelain crown may need replacing after 15–20 years. We guide you on proper care throughout.' },
  { id: 11, cat: 'children',     q: 'Is dental treatment free for children?',                          a: 'Yes. NHS dental treatment is completely free for everyone under 18 (or under 19 in full-time education). We encourage parents to bring children from the moment their first tooth appears.' },
  { id: 12, cat: 'pricing',      q: 'How much does private dental treatment cost?',                    a: '[PLACEHOLDER: Refer to our Pricing page, or confirm with the practice. We always provide a written treatment plan and cost estimate before commencing any treatment.]' },
  { id: 13, cat: 'pricing',      q: 'Do you offer payment plans?',                                     a: '[PLACEHOLDER: Confirm whether finance options are available with the practice, and update with accurate details.]' },
  { id: 14, cat: 'general',      q: 'Is there parking near the practice?',                             a: '[PLACEHOLDER: Confirm parking details near High Street, Urchfont, and update with accurate information.]' },
  { id: 15, cat: 'general',      q: 'Is the practice accessible for patients with disabilities?',      a: '[PLACEHOLDER: Confirm and describe wheelchair access, hearing loops and other accessibility provisions at the practice.]' },
  { id: 16, cat: 'general',      q: 'How is Urchfont Dental Care regulated?',                          a: 'We are registered with the Care Quality Commission (CQC) and all clinical team members hold current GDC registration. We operate in full compliance with the Dentists Act 1984, GDC Standards for the Dental Team and all applicable NHS and health regulations.' },
];

export const faqCategories = [
  { id: 'all',          label: 'All Questions'    },
  { id: 'general',      label: 'General'          },
  { id: 'appointments', label: 'Appointments'     },
  { id: 'nervous',      label: 'Nervous Patients' },
  { id: 'emergency',    label: 'Emergencies'      },
  { id: 'treatments',   label: 'Treatments'       },
  { id: 'children',     label: 'Children'         },
  { id: 'pricing',      label: 'Pricing'          },
];
