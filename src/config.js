// ✏️  Edit everything about the invitation here.
export const invite = {
  groom: 'Aditya',
  bride: 'Megha',
  monogram: { first: 'A', second: 'M' },

  ceremony: 'Wedding Ceremony',
  blessing: '॥ श्री गणेशाय नमः ॥',

  groomParents: 'Mr & Mrs Pingale',
  brideParents: 'Mr & Mrs Gore',

  // Revealed by the scratch cards
  date: { day: '14', month: 'December', year: '2026' },
  // Used for the countdown (local time)
  dateISO: '2026-12-14T14:00:00+05:30',

  message:
    'Join us for an afternoon of love, laughter, blessings, and unforgettable memories as we begin our forever.',

    timeline: [
      { time: '11:30 am', title: 'Guest Arrival & Welcome Drinks', icon: 'gate' },
      { time: '12:15 pm', title: 'Bride Entrance & Varmala', icon: 'garland' },
      // { time: '12:30 pm', title: 'Baraat Arrival', icon: 'horse' },      
      { time: '12:45 pm', title: 'Pheras', icon: 'fire' },
      { time: '01:30 pm', title: 'Lunch & Celebrations', icon: 'dinner' },
    ],

  venue: {
    name: 'Naigaon Police Sankul hall',
    address: 'Dadar, Mumbai - 14',
    mapUrl: 'https://maps.google.com/?q=Naigaon+Police+Sankul+Hall+Dadar+Mumbai',
  },

  // Optional: put a photo in /public (e.g. /public/couple.jpg) and set it here
  // to replace the illustrated scene in the hero arch.
  heroImage: null,

  // Optional: put an mp3 in /public (e.g. /public/music.mp3). If missing, a soft
  // generated music-box melody plays instead.
  musicUrl: '/music.mp3',
}
