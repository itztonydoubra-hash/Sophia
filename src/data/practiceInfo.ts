// ============================================================
// PRACTICE INFORMATION - PLACEHOLDER DATA
// All items marked [PLACEHOLDER] must be verified and updated
// by the dental practice before going live.
// ============================================================

export const practiceInfo = {
  name: 'Urchfont Dental Care',
  tagline: 'Exceptional Dental Care in the Heart of Wiltshire',
  shortTagline: 'Your Smile, Our Passion',
  
  // [PLACEHOLDER] - Verify with practice
  address: {
    line1: '[Practice Address Line 1]',
    line2: 'Urchfont',
    town: 'Devizes',
    county: 'Wiltshire',
    postcode: '[SN10 XXX]',
    full: '[Practice Address], Urchfont, Devizes, Wiltshire, [SN10 XXX]',
    mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2484.4!2d-1.9!3d51.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zUXXYXXXX!5e0!3m2!1sen!2suk!4v0000000000',
  },

  // [PLACEHOLDER] - Verify with practice
  contact: {
    phone: '[01380 XXX XXX]',
    phoneDisplay: '[01380 XXX XXX]',
    email: '[info@urchfontdentalcare.co.uk]',
    whatsapp: '+44[number]',
    emergencyPhone: '[01380 XXX XXX]',
  },

  // [PLACEHOLDER] - Verify with practice
  openingHours: [
    { day: 'Monday', hours: '[8:30am – 5:30pm]', isOpen: true },
    { day: 'Tuesday', hours: '[8:30am – 5:30pm]', isOpen: true },
    { day: 'Wednesday', hours: '[8:30am – 5:30pm]', isOpen: true },
    { day: 'Thursday', hours: '[8:30am – 7:00pm]', isOpen: true },
    { day: 'Friday', hours: '[8:30am – 4:30pm]', isOpen: true },
    { day: 'Saturday', hours: '[By appointment]', isOpen: true },
    { day: 'Sunday', hours: 'Closed', isOpen: false },
  ],

  // NHS + Private
  nhsStatus: {
    acceptsNHS: true,
    acceptsPrivate: true,
    nhsMessage: 'We are proud to offer NHS dental treatment alongside our comprehensive private dental services, ensuring quality care is accessible to all our patients.',
    nhsNote: '[PLACEHOLDER: Please confirm current NHS patient availability and waiting lists with the practice]',
  },

  // [PLACEHOLDER] - Verify with GDC
  registration: {
    gdcPractice: '[GDC Practice Registration Number]',
    cqcRegistered: true,
    cqcNumber: '[CQC Registration Number]',
    nhsProviderNumber: '[NHS Provider Number]',
  },

  // Social media [PLACEHOLDER]
  social: {
    facebook: 'https://facebook.com/[urchfontdentalcare]',
    instagram: 'https://instagram.com/[urchfontdentalcare]',
    google: 'https://g.page/[urchfontdentalcare]',
  },

  // Google Reviews [PLACEHOLDER]
  googleRating: {
    score: 4.9,
    totalReviews: 127,
    link: 'https://g.page/[urchfontdentalcare]/review',
  },
};

export const teamMembers = [
  {
    id: 1,
    name: '[Principal Dentist Name]',
    role: 'Principal Dentist & Practice Owner',
    qualifications: '[BDS, MFGDP(UK)] — [PLACEHOLDER: Verify qualifications]',
    gdcNumber: '[GDC No: XXXXXXX] — [PLACEHOLDER: Verify GDC number]',
    bio: '[PLACEHOLDER: Professional biography to be provided by the dentist. Include their experience, areas of special interest, and any postgraduate qualifications or memberships.]',
    specialisms: ['General Dentistry', 'Cosmetic Dentistry', 'Implants'],
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
  },
  {
    id: 2,
    name: '[Associate Dentist Name]',
    role: 'Associate Dentist',
    qualifications: '[BDS] — [PLACEHOLDER: Verify qualifications]',
    gdcNumber: '[GDC No: XXXXXXX] — [PLACEHOLDER: Verify GDC number]',
    bio: '[PLACEHOLDER: Professional biography to be provided by the dentist.]',
    specialisms: ['General Dentistry', 'Orthodontics', 'Preventive Care'],
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
  },
  {
    id: 3,
    name: '[Dental Hygienist Name]',
    role: 'Dental Hygienist',
    qualifications: '[DipDH] — [PLACEHOLDER: Verify qualifications]',
    gdcNumber: '[GDC No: XXXXXXX] — [PLACEHOLDER: Verify GDC number]',
    bio: '[PLACEHOLDER: Professional biography to be provided by the hygienist.]',
    specialisms: ['Hygiene Therapy', 'Periodontal Care', 'Teeth Whitening'],
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face',
  },
  {
    id: 4,
    name: '[Practice Manager Name]',
    role: 'Practice Manager',
    qualifications: '[PLACEHOLDER: Verify qualifications]',
    gdcNumber: 'Non-clinical team member',
    bio: '[PLACEHOLDER: Biography to be provided by the practice manager.]',
    specialisms: ['Patient Care', 'Practice Administration', 'Patient Experience'],
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
  },
];

export const testimonials = [
  {
    id: 1,
    name: '[Patient First Name] [Last Initial].',
    location: 'Devizes, Wiltshire',
    rating: 5,
    text: '[PLACEHOLDER: Genuine patient testimonial to be provided by the practice. Must have written patient consent before publication.]',
    treatment: 'General Check-up',
    date: '[Date]',
    source: 'Google Review',
    verified: true,
  },
  {
    id: 2,
    name: '[Patient First Name] [Last Initial].',
    location: 'Urchfont, Wiltshire',
    rating: 5,
    text: '[PLACEHOLDER: Genuine patient testimonial to be provided by the practice. Must have written patient consent before publication.]',
    treatment: 'Teeth Whitening',
    date: '[Date]',
    source: 'Google Review',
    verified: true,
  },
  {
    id: 3,
    name: '[Patient First Name] [Last Initial].',
    location: 'Upavon, Wiltshire',
    rating: 5,
    text: '[PLACEHOLDER: Genuine patient testimonial to be provided by the practice. Must have written patient consent before publication.]',
    treatment: 'Dental Implant',
    date: '[Date]',
    source: 'Google Review',
    verified: true,
  },
  {
    id: 4,
    name: '[Patient First Name] [Last Initial].',
    location: 'Pewsey, Wiltshire',
    rating: 5,
    text: '[PLACEHOLDER: Genuine patient testimonial to be provided by the practice. Must have written patient consent before publication.]',
    treatment: 'Invisalign',
    date: '[Date]',
    source: 'Google Review',
    verified: true,
  },
  {
    id: 5,
    name: '[Patient First Name] [Last Initial].',
    location: 'Marlborough, Wiltshire',
    rating: 5,
    text: '[PLACEHOLDER: Genuine patient testimonial to be provided by the practice. Must have written patient consent before publication.]',
    treatment: 'Emergency Dental Care',
    date: '[Date]',
    source: 'Google Review',
    verified: true,
  },
  {
    id: 6,
    name: '[Patient First Name] [Last Initial].',
    location: 'Trowbridge, Wiltshire',
    rating: 5,
    text: '[PLACEHOLDER: Genuine patient testimonial to be provided by the practice. Must have written patient consent before publication.]',
    treatment: 'Children\'s Dentistry',
    date: '[Date]',
    source: 'Google Review',
    verified: true,
  },
];
