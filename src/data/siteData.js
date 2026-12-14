export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Screenshots', href: '#screenshots' },
  { label: 'Contact', href: '#contact' },
];

export const SCREENSHOTS = [
  {
    id: 'profile',
    caption: 'Your Profile',
    src: '/assets/screenshot-profile.jpg',
    alt: 'UP Chunav Poster app user profile screen showing profile details, Edit profile, Add photo, and Sign out options',
  },
  {
    id: 'parties',
    caption: 'Choose Your Party',
    src: '/assets/screenshot-parties.jpg',
    alt: 'UP Chunav Poster app party selection screen listing BJP, SP, BSP, INC, RLD, and AD(S)',
  },
  {
    id: 'posters',
    caption: 'Create & Share Posters',
    src: '/assets/screenshot-posters.jpg',
    alt: 'UP Chunav Poster app posters screen showing a personalised Uttar Pradesh heritage poster with sharing actions',
  },
];

export const FEATURES = [
  {
    id: 'parties',
    title: 'Multiple Political Parties',
    description: 'Choose from major Uttar Pradesh parties.',
    icon: 'flag',
  },
  {
    id: 'personalised',
    title: 'Personalised Posters',
    description: 'Add your own name and details.',
    icon: 'edit',
  },
  {
    id: 'photo',
    title: 'Add Your Photo',
    description: 'Feature your photo on any poster.',
    icon: 'camera',
  },
  {
    id: 'templates',
    title: 'Beautiful Templates',
    description: 'Clean Uttar Pradesh-themed poster designs.',
    icon: 'layers',
  },
  {
    id: 'share',
    title: 'Easy Sharing',
    description: 'Share created posters in one tap.',
    icon: 'share',
  },
];

export const PARTIES = [
  { code: 'BJP', name: 'Bharatiya Janata Party', accent: '#C95B16', tint: '#F7E5DA' },
  { code: 'SP', name: 'Samajwadi Party', accent: '#C63A3A', tint: '#F6E0DF' },
  { code: 'BSP', name: 'Bahujan Samaj Party', accent: '#2758B8', tint: '#DFE7F6' },
  { code: 'INC', name: 'Indian National Congress', accent: '#187A5B', tint: '#DCEFE8' },
  { code: 'RLD', name: 'Rashtriya Lok Dal', accent: '#3F7634', tint: '#E2EDE0' },
  { code: 'AD(S)', name: 'Apna Dal (Soneylal)', accent: '#5C3D99', tint: '#EAE3F5' },
];
