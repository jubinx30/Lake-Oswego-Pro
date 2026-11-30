export const FILTER_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'carpet', label: 'Carpet Cleaning' },
  { id: 'upholstery', label: 'Upholstery' },
  { id: 'pet-odor', label: 'Pet Odor' },
]

export const SERVICES_DATA = [
  {
    id: 'carpet-cleaning',
    categories: ['all', 'carpet', 'pet-odor'],
    badge: 'PROFESSIONAL SERVICE',
    badgeDotColor: 'bg-eco-bright',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA2YIbUMS09ffaJkCBFBbo2UzR8JqGZV0rX5Wvm-7AUC7HH3kAlrZiwd-1JXMJ9fxXhJWUe7xb0gyV8p3zbp6RIZCX29UkyZkoAB-BmaKieoKPOnOXbKW_5ewyKXPFYltk9aJuhqiNn9wDVm9g2r1U6XOTE0QFG7azmhl8QBc_MFGRPGqCJdC5o8hE35opRgRxKuDMXzPQ1f5okb4qvoBQ6vl1oK1IKkBXs1zQe7fh4',
    imageAlt:
      'Deep steam cleaning wand gliding over plush residential carpet in Lake Oswego',
    startingPrice: '$169',
    duration: '2–4 hrs',
    title: 'Carpet Cleaning',
    description:
      'Professional deep carpet cleaning that removes stains, dirt, allergens, and odors restoring the natural luxury of your flooring.',
    included: [
      'Deep steam cleaning',
      'Spot removal',
      'Deodorization',
      'Fast drying',
      'Eco-friendly solutions',
      'Pet odor elimination',
    ],
    benefits: [
      { label: 'Extends carpet life', icon: 'shield' },
      { label: 'Improves air quality', icon: 'sparkles' },
      { label: 'Removes allergens', icon: 'leaf' },
      { label: 'Pro results', icon: 'check' },
    ],
    primaryCta: {
      label: 'Calculate Cost',
      targetTab: 'calculator',
      icon: 'calculator',
    },
    details: {
      process: [
        'Pre-inspection & fiber type assessment',
        'Pre-treatment of high-traffic lanes and spots',
        'Truck-mounted hot water extraction (steam)',
        'pH-balanced rinse & speed-dry grooming',
      ],
      note: 'Safe for children, pets, and wool or synthetic carpets. Most rooms dry within 3–5 hours.',
    },
  },
  {
    id: 'upholstery-cleaning',
    categories: ['all', 'upholstery'],
    badge: 'EXPERT CARE',
    badgeDotColor: 'bg-brand',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDCWT5_8gmRAg8ZIByZbR19cYq_7lWYSpV57NR9V0o-UBf6umVroFYLFzZNYHeq5VsLTct21wBj_t7DAcMlGZMAUzdI2mgn9md1XTcNRLbGEZCnNs5mOYjfzU26uBpF1N6aA_z-GN2-JXqoA1oqhHcUdt-VOnF3ppMNk0g9a3XmbZpVS4rUFR_COJ27HSH-0ESFe46cG3wqAn1G-Q_yx8mtKjQnOiBNkiEiGD47l-FA',
    imageAlt:
      'Hand-held upholstery cleaning nozzle extracting fabric mist on a beige sectional sofa',
    startingPrice: '$99',
    duration: '2–4 hrs',
    title: 'Upholstery',
    description:
      'Expert deep upholstery cleaning that eliminates stains, dirt, allergens, and odors restoring freshness and comfort to your furniture.',
    included: [
      'Advanced Steam',
      'Stain Removal',
      'Odor Neutralization',
      'Quick-Dry',
      'Safe Cleaning Agents',
      'Allergen Elimination',
    ],
    benefits: [
      { label: 'Longer-Lasting', icon: 'sparkles' },
      { label: 'Fresher Air', icon: 'leaf' },
      { label: 'Sanitized', icon: 'shield' },
      { label: 'Pro Quality', icon: 'check' },
    ],
    primaryCta: {
      label: 'View Packages',
      targetTab: 'packages',
      icon: 'package',
    },
    details: {
      process: [
        'Fabric & colorfastness testing',
        'Gentle low-moisture agitation for delicate weaves',
        'Deep extraction of body oils, dander & dust',
        'Optional fabric protector application',
      ],
      note: 'Ideal for sofas, sectionals, loveseats, armchairs, ottomans, and dining chairs.',
    },
  },
]

export const CARPET_PACKAGES = [
  {
    id: 'pkg-1-2',
    name: '1–2 Areas + Hall',
    price: 150,
    popular: false,
    description: 'Perfect for apartments, condos, or refreshing main living spaces.',
    features: ['Up to 2 rooms + 1 hallway', 'Deep steam extraction', 'Eco-friendly pre-spray'],
  },
  {
    id: 'pkg-3',
    name: '3 Areas + Hall',
    price: 175,
    popular: true,
    description: 'Our most popular residential refresh for standard homes.',
    features: ['3 rooms + 1 hallway', 'Spot & stain treatment', 'Deodorizing rinse'],
  },
  {
    id: 'pkg-4',
    name: '4 Areas + Hall',
    price: 200,
    popular: false,
    description: 'Ideal for multi-bedroom homes needing a thorough seasonal clean.',
    features: ['4 rooms + 1 hallway', 'High-traffic lane boost', 'Fast-dry grooming'],
  },
  {
    id: 'pkg-5',
    name: '5 Areas + Hall',
    price: 225,
    popular: false,
    description: 'Full-floor coverage with complimentary hallway sanitization.',
    features: ['5 rooms + 1 hallway', 'Pet odor neutralization', 'Allergen removal'],
  },
  {
    id: 'pkg-6-plus',
    name: '6–10 Areas + Hall',
    price: 250,
    priceSuffix: '–$350',
    popular: false,
    description: 'Whole-home packages ($25 per additional area up to 10 areas).',
    features: ['6 to 10 rooms + hallway', 'Full-home deep steam', '100% satisfaction guarantee'],
  },
]

export const UPHOLSTERY_PACKAGES = [
  { name: 'Sofa (3-Cushion)', price: '$129', duration: '1–1.5 hrs' },
  { name: 'Sectional Sofa', price: '$189+', duration: '2–3 hrs' },
  { name: 'Loveseat', price: '$99', duration: '1 hr' },
  { name: 'Armchair / Recliner', price: '$65', duration: '45 min' },
]

export const STAIN_FIRST_AID = [
  {
    id: 'pet',
    label: 'Pet Accident',
    urgency: 'Act within 15 min',
    dos: ['Blot moisture firmly with a white microfiber towel', 'Rinse lightly with cool water and blot again'],
    donts: ['Do not use ammonia-based cleaners (attracts pets back)', 'Do not scrub or use hot water'],
  },
  {
    id: 'wine-coffee',
    label: 'Coffee / Red Wine',
    urgency: 'Blot immediately',
    dos: ['Blot from outside edge inward to prevent spreading', 'Apply a tiny mist of club soda or cool water and blot'],
    donts: ['Do not rub the carpet fibers', 'Avoid colored paper towels that can transfer dye'],
  },
  {
    id: 'mud-dirt',
    label: 'Mud / Tracked Dirt',
    urgency: 'Wait until dry',
    dos: ['Let mud dry completely before touching it', 'Vacuum thoroughly with a crevice tool, then call for steam'],
    donts: ['Do not wipe wet mud—it pushes soil deeper into backing'],
  },
  {
    id: 'grease-ink',
    label: 'Grease / Makeup / Ink',
    urgency: 'Pre-treat gently',
    dos: ['Scrape off any excess solids with a dull spoon edge', 'Keep area dry until our technician applies solvent pre-spray'],
    donts: ['Do not apply dish soap—residue attracts rapid re-soiling'],
  },
]

export const TIME_WINDOWS = [
  { id: 'morning', label: 'Morning', time: '8:00 – 11:00 AM' },
  { id: 'midday', label: 'Midday', time: '11:00 AM – 2:00 PM' },
  { id: 'afternoon', label: 'Afternoon', time: '2:00 – 5:00 PM' },
]

export const SERVICE_AREAS = [
  'Lake Oswego (97034)',
  'Lake Oswego (97035)',
  'West Linn / Mountain Park',
  'Tigard / Tualatin',
]

export const COMPANY_INFO = {
  name: 'Lake Oswego Pro Clean',
  shortName: 'LakeOswegoPro',
  phoneDisplay: '+503-635-3181',
  phoneHref: 'tel:+5036353181',
  email: 'rolandgibstewart@gmail.com',
  address: 'P.O. Box 1644 Lake Oswego OR 97035',
  whatsappHref: 'https://wa.me/15036353181',
  heritageTitle: 'Proud Lake Oswego Heritage',
  heritageBadge: 'TRUSTED SINCE 1985',
  heritageStory:
    'Founded in 1985 by Steve Morris, Lake Oswego Carpet Cleaning Pros is known for quality work at fair prices. In 2025, Gib Stewart took ownership, with Steve remaining as a consultant.',
}
