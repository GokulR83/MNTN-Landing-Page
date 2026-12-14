import { clock, hike, mountain } from '../assets/images';

export const navLinks = [
  { href: '#equipment', label: 'Equipment' },
  { href: '#about', label: 'About Us' },
  { href: '#blog', label: 'Blog' },
];

export const guideSections = [
  {
    id: 'section-01',
    anchorId: 'about',
    number: '01',
    stage: 'Basecamp · 1,200m',
    lineTitle: 'Get Started',
    title: 'What level of hiker are you?',
    para: 'Determining what level of hiker you are can be an important tool when planning future hikes. This hiking level guide will help you plan hikes according to different hike ratings set by various websites like All Trails and Modern Hiker. What type of hiker are you – novice, moderate, advanced moderate, expert, or expert backpacker?',
    imgURL: hike,
    imgAlt: 'Hiker walking along a sunlit mountain ridge trail',
    reversed: false,
    details: {
      subtitle: 'Matching your experience to the right trail rating',
      highlights: [
        'Novice (Class 1): Well-maintained, gently graded paths under 5 miles with minimal elevation gain.',
        'Moderate (Class 2): Uneven terrain, steady climbs (1,000–2,500 ft), and 5–10 mile distances requiring sturdy footwear.',
        'Expert & Alpine (Class 3+): Steep scrambles, exposed ridgelines, multi-day navigation, and full weather self-sufficiency.',
      ],
      tip: 'Always plan your turnaround time before you hit the trailhead, and add 25% extra time for elevation.',
    },
  },
  {
    id: 'section-02',
    anchorId: 'equipment',
    number: '02',
    stage: 'Ridge · 2,400m',
    lineTitle: 'Hiking Essentials',
    title: 'Picking the right Hiking Gear!',
    para: 'The nice thing about beginning hiking is that you don’t really need any special gear, you can probably get away with things you already have. Let’s start with clothing. A typical mistake hiking beginners make is wearing jeans and regular clothes, which will get heavy and chafe if they get sweaty or wet.',
    imgURL: mountain,
    imgAlt: 'Hiker overlooking misty alpine mountain peaks with a backpack',
    reversed: true,
    details: {
      subtitle: 'The three-layer system & ten essentials',
      highlights: [
        'Base & Mid Layers: Choose moisture-wicking merino wool or synthetics—never cotton—to regulate body temperature.',
        'Footwear & Traction: Break in trail runners or hiking boots on short walks before attempting steep descents.',
        'Daypack Essentials: Carry 2L+ water, high-energy snacks, a headlamp, first-aid kit, and an insulating rain shell.',
      ],
      tip: 'Test every piece of new gear on a short local loop before trusting it on a remote backcountry route.',
    },
  },
  {
    id: 'section-03',
    anchorId: 'blog',
    number: '03',
    stage: 'Summit · 3,600m',
    lineTitle: 'Where You Go Is The Key',
    title: 'Understand Your Map & Timing',
    para: 'To start, print out the hiking guide and map. If it’s raining, throw them in a Zip-Lock bag. Read over the guide, study the map, and have a good idea of what to expect. I like to know what my next landmark is as I hike. For example, I’ll read the guide and know that say, in a mile, I make a right turn at the junction.',
    imgURL: clock,
    imgAlt: 'Hand holding a field compass against a dramatic mountain backdrop',
    reversed: false,
    details: {
      subtitle: 'Navigation checkpoints & pacing on the trail',
      highlights: [
        'Offline Redundancy: Download offline topographic maps on your phone AND carry a physical paper map and compass.',
        'Landmark Pacing: Track junctions, water crossings, and saddle points every 30–45 minutes to confirm your pace.',
        'Weather Windows: Aim to summit before midday in alpine zones to avoid afternoon thunderstorms and descending in the dark.',
      ],
      tip: 'Share your exact route, trailhead, and expected return time with a trusted contact before losing cell service.',
    },
  },
];

export const footerLinks = [
  {
    title: 'More on The Blog',
    links: [
      { name: 'About MNTN', link: '#about' },
      { name: 'Contributors & Writers', link: '#blog' },
      { name: 'Write For Us', link: '#blog' },
      { name: 'Contact Us', link: '#footer' },
      { name: 'Privacy Policy', link: '#footer' },
    ],
  },
  {
    title: 'More on MNTN',
    links: [
      { name: 'The Team', link: '#about' },
      { name: 'Equipment Guide', link: '#equipment' },
      { name: 'Press', link: '#footer' },
    ],
  },
];
