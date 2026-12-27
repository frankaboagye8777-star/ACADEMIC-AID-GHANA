export const BUSINESS = {
  name: 'ACADEMIC AID GHANA',
  titleCaseName: 'Academic Aid Ghana',
  tagline: 'Your Partner in Academic Success.',
  phoneDisplay: '0555778319',
  phoneHref: 'tel:+233555778319',
  whatsappNumber: '+233555778319',
  whatsappBaseUrl: 'https://wa.me/233555778319',
  location: 'Dunkwa-on-Offin, Ghana, West Africa',
  shortLocation: 'Dunkwa-on-Offin, Central Region, Ghana',
  mapCoords: { lat: 5.9667, lng: -1.7833 },
  primaryDomainCandidate: 'academicaidghana.com',
  altDomainCandidate: 'academicaidgh.com',
} as const;

export const IMAGES = {
  hero: '/src/assets/images/hero_students_ghana_1798346220258.jpg',
  wassce: '/src/assets/images/service_wassce_exam_1798346221266.jpg',
  bece: '/src/assets/images/service_bece_study_1798346222702.jpg',
  tuition: '/src/assets/images/service_tuition_classroom_1798346222427.jpg',
  guidance: '/src/assets/images/service_guidance_counselling_1798346222983.jpg',
  biometric: '/src/assets/images/service_biometric_support_1798346222617.jpg',
} as const;

export const WHATSAPP_MESSAGES = {
  general: 'Hello Academic Aid Ghana, I would like to enquire about your academic support services.',
  wassce: 'Hello Academic Aid Ghana, I would like assistance and current information regarding Private WASSCE (Nov/Dec) registration and preparation.',
  bece: 'Hello Academic Aid Ghana, I would like to enquire about Private BECE registration guidance and candidate preparation.',
  biometric: 'Hello Academic Aid Ghana, I would like to book an appointment for biometric registration assistance.',
  tuition: 'Hello Academic Aid Ghana, I am interested in enrolling for physical or online tuition services. Please share available schedules.',
  guidance: 'Hello Academic Aid Ghana, I would like to book an educational guidance and academic counselling session.',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${BUSINESS.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildCandidateWhatsAppUrl(rawPhone: string, message: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  let intl = digits;
  if (digits.startsWith('0') && digits.length === 10) {
    intl = `233${digits.slice(1)}`;
  } else if (digits.startsWith('00')) {
    intl = digits.slice(2);
  }
  return `https://wa.me/${intl}?text=${encodeURIComponent(message)}`;
}

export interface ServiceDefinition {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  route: string;
  enquireRoute: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export const DEFAULT_SERVICES: ServiceDefinition[] = [
  {
    id: 'wassce',
    number: '01',
    title: 'Private WASSCE Registration',
    shortDescription:
      'Step-by-step registration guidance, eligibility review, subject selection advice, and examination preparation support for private WASSCE candidates.',
    route: '/wassce-registration',
    enquireRoute: '/apply?type=wassce',
    image: IMAGES.wassce,
    imageAlt: 'Ghanaian senior high school private exam candidates reviewing study guides and graph paper',
    whatsappMessage: WHATSAPP_MESSAGES.wassce,
  },
  {
    id: 'bece',
    number: '02',
    title: 'Private BECE Registration',
    shortDescription:
      'Clear registration assistance, documentation checklists, revision planning, and subject coaching for private BECE candidates across Ghana.',
    route: '/bece-registration',
    enquireRoute: '/apply?type=bece',
    image: IMAGES.bece,
    imageAlt: 'Ghanaian junior high school students studying in a bright classroom with their teacher',
    whatsappMessage: WHATSAPP_MESSAGES.bece,
  },
  {
    id: 'biometric',
    number: '03',
    title: 'Biometric Registration Services',
    shortDescription:
      'Scheduled candidate support and procedural guidance to help private examination applicants prepare accurately for official biometric registration steps.',
    route: '/biometric-services',
    enquireRoute: '/biometric-services#book-biometric',
    image: IMAGES.biometric,
    imageAlt: 'Registration support advisor guiding a student candidate at a neat academic reception desk',
    whatsappMessage: WHATSAPP_MESSAGES.biometric,
  },
  {
    id: 'tuition',
    number: '04',
    title: 'Tuition Services – All Subjects',
    shortDescription:
      'Structured physical classes in Dunkwa-on-Offin and live online tuition nationwide covering core and elective subjects for private and school candidates.',
    route: '/tuition-services',
    enquireRoute: '/tuition-services#tuition-form',
    image: IMAGES.tuition,
    imageAlt: 'Ghanaian mathematics tutor teaching a small engaged class using a whiteboard',
    whatsappMessage: WHATSAPP_MESSAGES.tuition,
  },
  {
    id: 'guidance',
    number: '05',
    title: 'Educational Guidance Services',
    shortDescription:
      'Practical academic counselling, career pathway planning, study timetable design, and post-examination transition advice tailored to each learner.',
    route: '/educational-guidance',
    enquireRoute: '/educational-guidance#book-guidance',
    image: IMAGES.guidance,
    imageAlt: 'Ghanaian educational counsellor discussing a study planner with a student',
    whatsappMessage: WHATSAPP_MESSAGES.guidance,
  },
];

export const DEFAULT_CORE_SUBJECTS = [
  'Mathematics',
  'English Language',
  'Integrated Science',
  'Social Studies',
];

export const DEFAULT_ELECTIVE_SUBJECTS = [
  'Elective Mathematics',
  'Biology',
  'Chemistry',
  'Physics',
  'Economics',
  'Geography',
  'Government',
  'Accounting',
  'Business Management',
  'ICT',
  'Other approved subjects',
];

export const ALL_DEFAULT_SUBJECTS = [
  ...DEFAULT_CORE_SUBJECTS.map((name) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name,
    category: 'Core' as const,
    levels: 'WASSCE & BECE',
    active: true,
  })),
  ...DEFAULT_ELECTIVE_SUBJECTS.map((name) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name,
    category: 'Elective & Other' as const,
    levels: 'WASSCE / Approved Syllabus',
    active: true,
  })),
];

export const SERVICE_OPTIONS = [
  'Private WASSCE Registration Guidance',
  'Private BECE Registration Guidance',
  'Biometric Registration Assistance',
  'Physical Tuition (Dunkwa-on-Offin)',
  'Online Tuition',
  'Private One-on-One Tuition',
  'Group Tuition & Revision',
  'Educational Guidance & Counselling',
];

export const APPLICATION_STATUSES = [
  'New',
  'Contacted',
  'Pending',
  'In Progress',
  'Completed',
  'Cancelled',
] as const;

export const WHY_CHOOSE_US = [
  {
    title: 'Professional Candidate Support',
    description: 'Clear, step-by-step guidance so candidates and parents understand every stage before making commitments.',
  },
  {
    title: 'Accessible Educational Guidance',
    description: 'Approachable advisors in Dunkwa-on-Offin and online to answer questions on subject choices and academic pathways.',
  },
  {
    title: 'Flexible Physical & Online Tuition',
    description: 'Attend classroom lessons in Dunkwa-on-Offin or join structured online sessions from anywhere in Ghana or abroad.',
  },
  {
    title: 'Examination-Focused Teaching',
    description: 'Lessons align with official syllabus objectives, worked past questions, and practical answering techniques.',
  },
  {
    title: 'Individual Academic Attention',
    description: 'Small groups and one-on-one coaching options that address each learner’s specific strengths and gaps.',
  },
  {
    title: 'Convenient Communication',
    description: 'Direct telephone, WhatsApp, and online application follow-ups for timely candidate and guardian updates.',
  },
  {
    title: 'Supportive Learning Environment',
    description: 'Respectful, focused spaces designed to help school leavers and young learners build steady study habits.',
  },
];

export const HOME_FAQS = [
  {
    q: 'Are you WAEC, or do you issue official examination registrations?',
    a: 'No. Academic Aid Ghana is an independent educational support organisation. We provide registration guidance, candidate preparation, and procedural assistance. All official examination registration, eligibility rules, fees, dates, and index numbers are governed solely by the West African Examinations Council (WAEC).',
  },
  {
    q: 'Where are your physical classes held, and can students outside Dunkwa-on-Offin enrol?',
    a: 'Physical classroom tuition and in-person support are based in Dunkwa-on-Offin, Ghana. Students in other regions across Ghana and international candidates can enrol for live online tuition and remote educational guidance.',
  },
  {
    q: 'Do you collect fingerprint images or identity documents through this website?',
    a: 'No. Our online forms never request fingerprint images, biometric templates, passwords, or scans of sensitive identity documents. You only submit basic contact details so our team can schedule guidance and share the official checklist to bring to authorized registration sessions.',
  },
  {
    q: 'How do I confirm current registration dates, fees, and eligibility?',
    a: 'Registration timelines, approved fees, and eligibility requirements change by examination series. Contact our team on 0555778319 or via WhatsApp and verify all final dates and requirements against current official WAEC notices before payment or publication.',
  },
  {
    q: 'How soon will someone respond after I submit an application?',
    a: 'After you submit an application or enquiry form, you receive a unique reference number immediately. Our team reviews incoming records and follows up via telephone or WhatsApp to confirm the next step.',
  },
];

export const TESTIMONIAL_PLACEHOLDERS = [
  {
    slot: 'Candidate Feedback Slot 01',
    quote: '[Replace with verified student or candidate feedback describing their registration guidance or tuition experience.]',
    attribution: 'Candidate Name — Programme / Year (Pending Verification)',
  },
  {
    slot: 'Parent / Guardian Slot 02',
    quote: '[Replace with verified parent or guardian feedback regarding communication, supervision, and academic progress.]',
    attribution: 'Parent or Guardian Name — Location (Pending Verification)',
  },
  {
    slot: 'Alumni Feedback Slot 03',
    quote: '[Replace with verified former candidate feedback about examination preparation and post-exam educational guidance.]',
    attribution: 'Former Candidate Name — Study Mode (Pending Verification)',
  },
];
