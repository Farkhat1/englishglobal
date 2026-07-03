export type Language = 'RU' | 'EN';

export interface VideoStory {
  id: string;
  slug: string;
  title: string;
  titleEn?: string;
  studentName: string;
  studentNameEn?: string;
  university: string;
  universityEn?: string;
  program: string;
  programEn?: string;
  visaType: string;
  result: string;
  resultEn?: string;
  duration: string;
  orientation: 'horizontal' | 'vertical';
  views: number;
  date: string;
  thumbnail: string;
  excerpt: string;
  excerptEn?: string;
  description: string;
  descriptionEn?: string;
  videoUrl: string; // Embed or mock play url
  timeline?: { time: string; text: string; textEn?: string }[];
  featured?: boolean;
  status: 'Draft' | 'Published' | 'Pending' | 'Hidden'; // 'Черновик' | 'Опубликовано' | 'На модерации' | 'Скрыто'
  tags: string[];
}

export interface University {
  id: string;
  slug: string;
  name: string;
  logo: string;
  image: string;
  city: string;
  state: string;
  tuition: string; // e.g. "$25,000 / год"
  tuitionEn?: string;
  description: string;
  descriptionEn?: string;
  keyFacts: { label: string; value: string; labelEn?: string; valueEn?: string }[];
  programs: string[]; // List of program slugs or names
  scholarship: string; // e.g. "До $15,000 в год"
  scholarshipEn?: string;
  requirements: string[];
  requirementsEn?: string[];
  deadlines: string;
  deadlinesEn?: string;
  campusImages: string[];
}

export interface Program {
  id: string;
  slug: string;
  name: string;
  nameEn?: string;
  duration: string;
  durationEn?: string;
  description: string;
  descriptionEn?: string;
  targetAudience: string;
  targetAudienceEn?: string;
  estimatedCost: string;
  estimatedCostEn?: string;
  requirements: string[];
  requirementsEn?: string[];
  timeline: string[];
  timelineEn?: string[];
  documents: string[];
  documentsEn?: string[];
  profile: string;
  profileEn?: string;
  image: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  titleEn?: string;
  author: string;
  authorEn?: string;
  date: string;
  readingTime: string;
  readingTimeEn?: string;
  excerpt: string;
  excerptEn?: string;
  content: string[]; // split by paragraphs for easy rendering
  contentEn?: string[];
  category: string;
  categoryEn?: string;
  image: string;
}

export interface TeamMember {
  id: string;
  name: string;
  nameEn?: string;
  position: string;
  positionEn?: string;
  experience: string;
  experienceEn?: string;
  languages: string[];
  description: string;
  descriptionEn?: string;
  photo: string;
  office: 'Astana' | 'Almaty' | 'Aktau' | 'All';
  email?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  nameEn?: string;
  university: string;
  universityEn?: string;
  program: string;
  programEn?: string;
  result: string;
  resultEn?: string;
  quote: string;
  quoteEn?: string;
  image: string;
  videoSlug?: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  nameEn?: string;
  price: string; // e.g. "от 250,000 ₸"
  priceEn?: string;
  description: string;
  descriptionEn?: string;
  services: string[];
  servicesEn?: string[];
  recommended?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  questionEn?: string;
  answer: string;
  answerEn?: string;
  category: string;
  categoryEn?: string;
}

export interface ConsultationRequest {
  id: string;
  name: string;
  phone: string;
  city: string;
  communicationMethod: 'WhatsApp' | 'Telegram' | 'Phone';
  status: 'New' | 'Processed' | 'Archived';
  date: string;
}
