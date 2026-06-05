export const services = [
  {
    group: 'Preventative',
    blurb: 'Routine care that catches issues early and keeps your smile yours.',
    items: [
      'Comprehensive dental exams',
      'Hygienist teeth cleanings',
      'Fluoride treatments',
      'Sealants',
      'Oral cancer screening',
      'Curodont treatment',
    ],
  },
  {
    group: 'Restorative',
    blurb: 'Tooth-saving work that looks like the original and lasts.',
    items: [
      'Tooth-colored fillings',
      'Dental bridges',
      'Dental crowns',
      'Complete dentures',
      'Partial dentures',
      'Dental implants',
    ],
  },
  {
    group: 'Cosmetic',
    blurb: 'Subtle, professional whitening — no over-bright, no sensitivity.',
    items: ['Professional in-office whitening', 'Custom take-home trays'],
  },
  {
    group: 'Endodontics',
    blurb: 'Modern root canals — quieter, faster, gentler than you remember.',
    items: ['Anterior root canals', 'Premolar root canals', 'Molar root canals'],
  },
  {
    group: 'Oral surgery',
    blurb: 'Same-day extractions when you need them. Comfort first.',
    items: [
      'Simple extractions',
      'Surgical extractions',
      'Wisdom tooth removal',
      'Dental emergencies',
    ],
  },
  {
    group: 'Periodontics & TMJ',
    blurb: 'Care for the foundations: gums, bite, and jaw comfort.',
    items: [
      'Scaling and root planing',
      'Bite problem diagnosis',
      'Nonsurgical bite splint therapy',
    ],
  },
  {
    group: 'Pediatric',
    blurb: 'A first visit your child will actually look forward to.',
    items: ['Preventative pediatric care', 'Fluoride treatment', 'Restorative care'],
  },
] as const;

export const team = [
  {
    name: 'Dr. Sunny Patel',
    role: 'DDS · Owner',
    credentials: 'Ohio State College of Dentistry · Cleveland Clinic Mercy residency',
    bio:
      'A Canton native who took the keys in 2024 and mentors new dentists in his spare time. Member of the Ohio Dental Association, ADA, and Stark County Dental Society.',
    initials: 'SP',
  },
  {
    name: 'Jessica Berg',
    role: 'RDH · Dental Hygienist',
    credentials: 'Stark State College, 2010 · ADHA member',
    bio:
      '8+ years with the practice and an instrumental part of patient care. Pursues continuing education every year.',
    initials: 'JB',
  },
  {
    name: 'Tera Myers',
    role: 'RDH · Dental Hygienist',
    credentials: 'West Liberty University, 1999',
    bio:
      '25+ years of hygiene experience. Off the clock, she\'s traveling, on a boat, or with her daughter Sophie.',
    initials: 'TM',
  },
  {
    name: 'Elizabeth "Liz" Moore',
    role: 'Office Coordinator',
    credentials: '30+ years in dentistry · 10+ years at Canton Family',
    bio:
      'Liz is the first voice most patients hear. She makes scheduling, insurance and questions feel easy.',
    initials: 'LM',
  },
  {
    name: 'Jessica "Jesse" Shipley',
    role: 'Lead Dental Assistant',
    credentials: 'In dentistry since 1996 · 17 years at Canton Family',
    bio:
      'Energetic, enthusiastic, and the reason chairside feels calmer than it should.',
    initials: 'JS',
  },
  {
    name: 'Kyli Justice',
    role: 'Clinical & Front Desk Assistant',
    credentials: 'Stark State College student · Radiology · OSHA · CPR/AED',
    bio:
      'Studying dental hygiene at Stark State; from Orrville, Ohio.',
    initials: 'KJ',
  },
] as const;

export const testimonials = [
  {
    quote:
      'On behalf of myself and my family, we would like to thank you for everything you have done for us.',
    name: 'Tamia',
    detail: 'Patient since 2019',
  },
  {
    quote:
      'It is rare in this fast-paced world to go to a place of business and feel genuinely cared for and appreciated.',
    name: 'Jennifer & Tim',
    detail: 'Verified Google review',
  },
  {
    quote:
      'They listened to me and only recommended what I really needed — and the work was the best!',
    name: 'Larry M.',
    detail: 'Verified Google review',
  },
  {
    quote:
      'We are very fortunate to have found such a wonderful dentist and staff!',
    name: 'Mark, Sue, Monika, Richard, Kristina & Joseph',
    detail: 'Family of patients',
  },
] as const;

export const faqs = [
  {
    q: 'Do you accept my insurance?',
    a: 'We accept most major dental insurances. The fastest way to confirm coverage is a quick call to Liz at (330) 453-8787 — she can verify benefits while you wait or before your first visit.',
  },
  {
    q: 'I have a dental emergency. What should I do?',
    a: 'Call (330) 453-8787 during office hours and tell us it\'s an emergency. We hold same-day slots for active patients and do our best to see new patients with urgent pain the same day.',
  },
  {
    q: 'Are you accepting new patients?',
    a: 'Yes — new patients are welcome. Most first visits include a comprehensive exam, X-rays as needed, a hygienist cleaning, and a conversation about anything you\'d like to address.',
  },
  {
    q: 'Where do I park?',
    a: 'Free patient parking is available directly at 603 13th Street NW, just off Cleveland Avenue. The entrance is on the ground level.',
  },
  {
    q: 'How long has the practice been here?',
    a: 'Canton Family Dentistry has served this community for over 50 years. Dr. Sunny Patel took ownership in 2024 and is preserving the heritage while modernizing the care.',
  },
  {
    q: 'Can I fill out forms before my visit?',
    a: 'Yes. New patient paperwork can be completed online in advance so your first visit starts on time and in the chair, not at the front desk.',
  },
] as const;

export const heroImage = {
  src: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=2000&q=85',
  credit: 'Unsplash · Caroline LM',
  alt: 'Bright, natural-light dental office interior with mid-century chair and warm wood accents',
};

export const teamImage = {
  src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1800&q=85',
  alt: 'Smiling dental professional in clean modern office',
};

export const storyImage = {
  src: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1800&q=85',
  alt: 'Warm dental treatment room with natural light',
};
