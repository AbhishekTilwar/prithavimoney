export const LINKS = {
  consult: '/consultation',
  email: 'mailto:prithavitrivedi223@gmail.com',
  whatsapp: 'https://wa.me/919028339548',
  whatsappOffice: 'https://wa.me/919373733529',
  call: 'tel:+919028339548',
  callOffice: 'tel:+919373733529',
  instagram: 'https://www.instagram.com/prithavi_money?knvt=MWhvenZmdHZ2NGt0dQ%3D%3D&utm_source=qr',
  linkedin: 'https://www.linkedin.com/in/prithavi-trivedi-212373152/',
  maps: 'https://maps.app.goo.gl/r854WFHVejhoK7vRA?g_st=iwb',
  googleReviews: 'https://www.google.com/search?q=prithvi+money+ulhasnagar&oq=prithvi+mon&gs_lcrp=EgZjaHJvbWUqBggBECMYJzIGCAAQRRg5MgYIARAjGCcyDQgCEC4YrwEYxwEYgAQyBwgDEAAYgAQyBwgEEAAYgAQyBwgFEAAYgAQyBwgGEAAYgAQyEAgHEC4YrwEYxwEYgAQYjgUyBwgIEAAYgATSAQg1ODQ2ajBqN6gCALACAA&sourceid=chrome&source=chrome&ie=UTF-8#lrd=0x3be7959ad3caec37:0xa93af9834f77d160,1,,,,',
  writeReview: 'https://www.google.com/search?q=prithvi+money+ulhasnagar&oq=prithvi+mon&gs_lcrp=EgZjaHJvbWUqBggBECMYJzIGCAAQRRg5MgYIARAjGCcyDQgCEC4YrwEYxwEYgAQyBwgDEAAYgAQyBwgEEAAYgAQyBwgFEAAYgAQyBwgGEAAYgAQyEAgHEC4YrwEYxwEYgAQYjgUyBwgIEAAYgATSAQg1ODQ2ajBqN6gCALACAA&sourceid=chrome&source=chrome&ie=UTF-8#lrd=0x3be7959ad3caec37:0xa93af9834f77d160,1,,,,',
  incometax: 'https://www.incometax.gov.in/',
  gst: 'https://www.gst.gov.in/',
  fundbazaarMutualFunds: import.meta.env.VITE_FUNDBAZAAR_URL || '',
  fundbazaarBroking: import.meta.env.VITE_FUNDBAZAAR_BROKING_URL || '',
  policybazaar: import.meta.env.VITE_POLICYBAZAAR_URL || '',
} as const

export const CONTACT = {
  name: 'Prithavi Money',
  advisor: 'Prithvi Trivedi',
  phoneDisplay: '+91 90283 39548',
  officePhoneDisplay: '+91 93737 33529',
  instagramHandle: '@prithavi_money',
  hours: 'Mon–Sun: 9:00 AM – 10:00 PM',
  email: 'prithavitrivedi223@gmail.com',
  addressLines: [
    'Subhash Tekdi, behind Takshisila Vidyalay,',
    'Bharatnagar, Kailash Colony,',
    'Ulhasnagar, Maharashtra 421004',
  ],
} as const

export const NAV = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/#services' },
  { label: 'Learn', href: '/learn' },
  { label: 'Contact', href: '/#contact' },
] as const

export const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
