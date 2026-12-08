export const site = {
  name: 'PEPEYA',
  legalName: 'PEPEYA Events Limited',
  tagline: 'Inspire · Create · Experience',
  description:
    'PEPEYA Events Limited creates considered experiences across tourism, lifestyle, events and creative enterprise in Uganda and beyond.',
  url: 'https://pepeyaevents.com',
  email: 'info@pepeyaevents.com',
  bookingsEmail: 'bookings@pepeyaevents.com',
  phones: [
    { display: '+256 704 196 300', tel: '+256704196300' },
    { display: '+256 731 613 194', tel: '+256731613194' },
  ],
  whatsapp: {
    display: '+256 704 196 300',
    url: 'https://wa.me/256704196300',
  },
  founder: {
    name: 'Kimuli Ryan Treasure',
    role: 'Founder / Managing Director',
  },
  country: 'Uganda',
  web3forms: {
    endpoint: 'https://api.web3forms.com/submit',
    // The access key is public by design (it ships in the page). Override with an env var if rotated.
    key: import.meta.env.PUBLIC_WEB3FORMS_KEY || 'fab61ce7-858f-46fb-8361-c649a0999f61',
    // Optional second key so booking enquiries can go to a separate inbox.
    bookingsKey: import.meta.env.PUBLIC_WEB3FORMS_KEY_BOOKINGS || '',
  },
} as const;

export const nav = [
  { label: 'Who we are', href: '/#who' },
  { label: 'What we explore', href: '/#focus' },
  { label: 'Structure', href: '/#structure' },
  { label: 'Approach', href: '/#approach' },
  { label: 'Contact', href: '/#contact' },
];
