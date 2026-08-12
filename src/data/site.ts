export const site = {
  name: 'Prize Energy',
  legalName: 'Prize Petroleum Ltd.',
  tagline: 'Reliable fuel delivery, no matter the distance.',
  /** The same line, split where it turns from promise to qualifier. */
  taglineParts: ['Reliable fuel delivery,', 'no matter the distance.'],
  email: 'info@prizepetroleum.co.ke',
  salesEmail: 'sales@prizepetroleum.co.ke',
  address: {
    line1: '4th Floor, International House',
    line2: 'Mama Ngina Street, Nairobi',
    box: 'P.O. Box 105867–00101',
    country: 'Kenya',
  },
  hours: [
    { days: 'Monday – Friday', time: '9:00 a.m. – 5:00 p.m.' },
    { days: 'Saturday', time: '10:00 a.m. – 2:00 p.m.' },
    { days: 'Sunday & public holidays', time: 'Closed' },
  ],
} as const

export const navigation = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact Us', to: '/contact' },
] as const

export const grades = [
  { code: 'PMS', name: 'Premium Motor Spirit', common: 'Petrol' },
  { code: 'AGO', name: 'Automotive Gas Oil', common: 'Diesel' },
  { code: 'BIK', name: 'Bulk Industrial Kerosene' },
  { code: 'LPG', name: 'Liquefied Petroleum Gas' },
] as const

export type Grade = (typeof grades)[number]
