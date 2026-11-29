// ═══════════════════════════════════════════════════════════════
// BLUE RAVEN DENTAL AND FACIAL COSMETICS — PRACTICE DATA
// Items marked [PLACEHOLDER] must be verified with the practice
// before the site goes live.
// ═══════════════════════════════════════════════════════════════

export const practice = {
  name:        'Blue Raven Dental and Facial Cosmetics',
  tagline:     'Expert Dental & Facial Cosmetic Care in Minster on Sea, Kent',
  shortName:   'Blue Raven Dental',

  address: {
    line1:    '2-4 Halfway Road',
    line2:    'Halfway',
    town:     'Minster on Sea',
    county:   'Sheerness, Kent',
    postcode: 'ME12 3AU',
    country:  'United Kingdom',
    full:     '2-4 Halfway Road, Halfway, Minster on Sea, Sheerness, Kent, ME12 3AU',
    mapsLink: 'https://www.google.com/maps/place/2-4+Halfway+Road,+Minster+on+Sea,+Sheerness,+Kent+ME12+3AU',
    mapsEmbed: `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2484!2d0.8167!3d51.4167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s2-4+Halfway+Road+Minster+on+Sea!5e0!3m2!1sen!2suk!4v1`,
  },

  // [PLACEHOLDER] — replace with verified numbers
  contact: {
    phone:          '[01795 XXX XXX]',
    phoneRaw:       '+441795XXXXXX',
    email:          '[info@blueravendental.co.uk]',
    whatsapp:       '+441795XXXXXX',
    emergencyPhone: '[01795 XXX XXX]',
  },

  // [PLACEHOLDER] — verify opening times with practice
  hours: [
    { day: 'Monday',    open: true,  hours: '08:30 – 17:30' },
    { day: 'Tuesday',   open: true,  hours: '08:30 – 17:30' },
    { day: 'Wednesday', open: true,  hours: '08:30 – 17:30' },
    { day: 'Thursday',  open: true,  hours: '08:30 – 19:00' },
    { day: 'Friday',    open: true,  hours: '08:30 – 16:30' },
    { day: 'Saturday',  open: true,  hours: 'By appointment' },
    { day: 'Sunday',    open: false, hours: 'Closed'         },
  ],

  nhs: {
    accepting: true,
    note: '[PLACEHOLDER: Confirm current NHS patient availability with the practice before launch]',
  },

  // [PLACEHOLDER] — verify all registration numbers with the practice
  registration: {
    gdcPractice:  '[GDC Practice Reg. No. — PLACEHOLDER]',
    cqc:          '[CQC Reg. No. — PLACEHOLDER]',
    nhsProvider:  '[NHS Provider No. — PLACEHOLDER]',
  },

  google: {
    rating:  4.9,
    reviews: 134,
    link:    'https://g.page/[PLACEHOLDER-blueravendental]/review',
  },

  social: {
    facebook:  'https://facebook.com/[PLACEHOLDER-blueravendental]',
    instagram: 'https://instagram.com/[PLACEHOLDER-blueravendental]',
  },
};

// ─── Team ───────────────────────────────────────────────────────
// [PLACEHOLDER] All team data below must be replaced with verified,
// GDC-confirmed information from the practice before going live.
export const team = [
  {
    id:            1,
    name:          '[Principal Dentist Name]',
    role:          'Principal Dentist & Practice Owner',
    dept:          'General & Restorative Dentistry',
    qualifications:'[BDS, MFGDP(UK)] — PLACEHOLDER',
    gdc:           '[GDC No: XXXXXXX] — PLACEHOLDER',
    bio:           '[PLACEHOLDER: Biography to be provided by the dentist. Include experience, clinical interests, postgraduate training and any special skills.]',
    interests:     ['Implant Dentistry', 'Cosmetic Dentistry', 'Restorative Care'],
    photo:         'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=480&h=560&fit=crop&crop=face',
    photoAlt:      'Principal Dentist at Blue Raven Dental and Facial Cosmetics',
  },
  {
    id:            2,
    name:          '[Associate Dentist Name]',
    role:          'Associate Dentist',
    dept:          'General & Preventive Dentistry',
    qualifications:'[BDS] — PLACEHOLDER',
    gdc:           '[GDC No: XXXXXXX] — PLACEHOLDER',
    bio:           '[PLACEHOLDER: Biography to be provided by the dentist.]',
    interests:     ['Preventive Dentistry', 'Children\'s Dentistry', 'Orthodontics'],
    photo:         'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=480&h=560&fit=crop&crop=face',
    photoAlt:      'Associate Dentist at Blue Raven Dental and Facial Cosmetics',
  },
  {
    id:            3,
    name:          '[Dental Hygienist Name]',
    role:          'Lead Dental Hygienist',
    dept:          'Hygiene & Periodontal Therapy',
    qualifications:'[DipDH] — PLACEHOLDER',
    gdc:           '[GDC No: XXXXXXX] — PLACEHOLDER',
    bio:           '[PLACEHOLDER: Biography to be provided by the hygienist.]',
    interests:     ['Periodontal Health', 'Hygiene Therapy', 'Teeth Whitening'],
    photo:         'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=480&h=560&fit=crop&crop=face',
    photoAlt:      'Dental Hygienist at Blue Raven Dental and Facial Cosmetics',
  },
  {
    id:            4,
    name:          '[Practice Manager Name]',
    role:          'Practice Manager',
    dept:          'Administration & Patient Experience',
    qualifications:'[PLACEHOLDER]',
    gdc:           'Non-clinical — not GDC registered',
    bio:           '[PLACEHOLDER: Biography to be provided by the practice manager.]',
    interests:     ['Patient Care', 'Team Development', 'Practice Growth'],
    photo:         'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=480&h=560&fit=crop&crop=face',
    photoAlt:      'Practice Manager at Blue Raven Dental and Facial Cosmetics',
  },
];

// ─── Testimonials ────────────────────────────────────────────────
// [PLACEHOLDER] Must be replaced with real, consented patient reviews
export const testimonials = [
  {
    id: 1, name: '[Patient Name]', location: 'Minster on Sea, Kent',
    stars: 5, treatment: 'General Check-up',
    quote: '[PLACEHOLDER — real testimonial with written patient consent required before publication]',
    source: 'Google Review', date: '[Date]',
  },
  {
    id: 2, name: '[Patient Name]', location: 'Sheerness, Kent',
    stars: 5, treatment: 'Teeth Whitening',
    quote: '[PLACEHOLDER — real testimonial with written patient consent required before publication]',
    source: 'Google Review', date: '[Date]',
  },
  {
    id: 3, name: '[Patient Name]', location: 'Halfway, Kent',
    stars: 5, treatment: 'Dental Implant',
    quote: '[PLACEHOLDER — real testimonial with written patient consent required before publication]',
    source: 'Google Review', date: '[Date]',
  },
  {
    id: 4, name: '[Patient Name]', location: 'Sittingbourne, Kent',
    stars: 5, treatment: 'Invisalign',
    quote: '[PLACEHOLDER — real testimonial with written patient consent required before publication]',
    source: 'Google Review', date: '[Date]',
  },
  {
    id: 5, name: '[Patient Name]', location: 'Faversham, Kent',
    stars: 5, treatment: 'Emergency Care',
    quote: '[PLACEHOLDER — real testimonial with written patient consent required before publication]',
    source: 'Google Review', date: '[Date]',
  },
  {
    id: 6, name: '[Patient Name]', location: 'Queenborough, Kent',
    stars: 5, treatment: "Facial Cosmetics",
    quote: '[PLACEHOLDER — real testimonial with written patient consent required before publication]',
    source: 'Google Review', date: '[Date]',
  },
];

// ─── FAQs ────────────────────────────────────────────────────────
export const faqs = [
  { id: 1,  cat: 'general',      q: 'Are you currently accepting new NHS patients?',                    a: '[PLACEHOLDER: Confirm current NHS availability with the practice. Update this answer with accurate information before launch.]' },
  { id: 2,  cat: 'general',      q: 'How do I register as a new patient?',                              a: 'Registering is straightforward — call us, fill in our online form, or send a WhatsApp message. We will book your initial examination and send a short health questionnaire to complete beforehand.' },
  { id: 3,  cat: 'appointments', q: 'How do I book an appointment?',                                    a: 'You can book online via our booking form, by telephone during opening hours, or by WhatsApp. Existing patients receive recall reminders when their review is due.' },
  { id: 4,  cat: 'appointments', q: 'What happens at my first appointment?',                            a: 'Your first visit includes a comprehensive examination of your teeth, gums and soft tissues, digital X-rays where clinically needed, and a discussion of any concerns. We will create a personalised care plan together.' },
  { id: 5,  cat: 'nervous',      q: 'I am very anxious about dental visits. Can you help?',             a: 'Absolutely. Many of our patients share this concern. We use a gentle, unhurried approach and you can always signal a pause. Please tell us when booking so we can allow extra time and pair you with the right clinician.' },
  { id: 6,  cat: 'nervous',      q: 'Do you offer sedation for anxious patients?',                      a: '[PLACEHOLDER: Confirm sedation options (inhalation / IV) with the practice and update this answer.]' },
  { id: 7,  cat: 'emergency',    q: 'I have a dental emergency — what should I do?',                    a: 'Call us as early as possible — we keep emergency slots each day. If you are in pain outside our hours, call NHS 111 (free, 24 hours) for urgent dental advice.' },
  { id: 8,  cat: 'emergency',    q: 'What counts as a dental emergency?',                               a: 'Severe toothache, dental abscess, knocked-out or badly broken tooth, lost crown causing pain, or significant mouth bleeding all qualify as emergencies. For difficulty breathing or swallowing, call 999 immediately.' },
  { id: 9,  cat: 'treatments',   q: 'Is teeth whitening available on the NHS?',                         a: 'No. Teeth whitening is a cosmetic procedure and is not available on the NHS. We offer professionally supervised private whitening — both take-home and in-surgery options.' },
  { id: 10, cat: 'treatments',   q: 'How long do dental implants last?',                                a: 'With good oral hygiene and regular reviews, implants can last a lifetime. The porcelain crown may need replacing after 15–20 years. We guide you on proper care throughout.' },
  { id: 11, cat: 'children',     q: 'Is dental treatment free for children?',                           a: 'Yes. NHS dental treatment is completely free for everyone under 18 (or under 19 in full-time education). We encourage parents to bring children from the moment their first tooth appears.' },
  { id: 12, cat: 'pricing',      q: 'How much does private dental treatment cost?',                     a: '[PLACEHOLDER: Refer to our Pricing page, or confirm with the practice. We always provide a written treatment plan and cost estimate before commencing any treatment.]' },
  { id: 13, cat: 'pricing',      q: 'Do you offer payment plans?',                                      a: '[PLACEHOLDER: Confirm whether finance options are available with the practice, and update with accurate details.]' },
  { id: 14, cat: 'general',      q: 'Is there parking near the practice?',                              a: '[PLACEHOLDER: Confirm parking details near 2-4 Halfway Road, Minster on Sea, and update with accurate information.]' },
  { id: 15, cat: 'general',      q: 'Is the practice accessible for patients with disabilities?',       a: '[PLACEHOLDER: Confirm and describe wheelchair access, hearing loops and other accessibility provisions at the practice.]' },
  { id: 16, cat: 'general',      q: 'How is Blue Raven Dental and Facial Cosmetics regulated?',         a: 'We are registered with the Care Quality Commission (CQC) and all clinical team members hold current GDC registration. We operate in full compliance with the Dentists Act 1984, GDC Standards for the Dental Team and all applicable NHS and health regulations.' },
];

export const faqCategories = [
  { id: 'all',          label: 'All Questions'   },
  { id: 'general',      label: 'General'         },
  { id: 'appointments', label: 'Appointments'    },
  { id: 'nervous',      label: 'Nervous Patients'},
  { id: 'emergency',    label: 'Emergencies'     },
  { id: 'treatments',   label: 'Treatments'      },
  { id: 'children',     label: 'Children'        },
  { id: 'pricing',      label: 'Pricing'         },
];
