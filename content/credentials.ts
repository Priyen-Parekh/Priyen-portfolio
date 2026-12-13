export type Certificate = {
  id: string
  title: string
  issuer: string
  date: string
  category: string
  through?: string
  verify?: string
  notes?: string
}
export const certificates: Certificate[] = [
  {
    id: 'supervised-ml',
    title: 'Supervised Machine Learning: Regression and Classification',
    issuer: 'DeepLearning.AI and Stanford Online',
    date: 'December 12, 2026',
    category: 'Coursera course',
    notes: 'Taught by Andrew Ng',
    verify: 'https://coursera.org/verify/9ZQIDQJ1VZHL',
  },
  {
    id: 'databases',
    title: 'Information Technology Specialist — Databases',
    issuer: 'Pearson / Certiport',
    date: 'December 8, 2026',
    category: 'Technical certification',
    through: 'December 8, 2031',
    verify: 'https://verify.certiport.com/',
  },
  {
    id: 'ai',
    title: 'Information Technology Specialist — Artificial Intelligence',
    issuer: 'Pearson / Certiport',
    date: 'November 30, 2026',
    category: 'Technical certification',
    through: 'November 30, 2031',
    verify: 'https://verify.certiport.com/',
  },
  {
    id: 'aws',
    title: 'AWS Databases for Agentic AI Demonstrated',
    issuer: 'AWS Training & Certification',
    date: 'November 12, 2026',
    category: 'Training completion',
  },
]
export const presentation: Certificate = {
  id: 'icecet',
  title: 'Certificate of Participation for Oral Presentation',
  issuer: 'ICECET 2026',
  date: 'July 6–9, 2026',
  category: 'Conference presentation',
  notes: 'Rome, Italy · Paper 1523',
}
