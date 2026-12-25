export interface StallType {
  slug: string;
  name: string;
  size: string;
  openSides: string;
  sidesCount: number;
  summary: string;
  description: string;
  image: string;
  priceRange: string;
  idealFor: string[];
  features: string[];
}

export interface Testimonial {
  name: string;
  initials: string;
  role: string;
  company: string;
  city: string;
  quoteBefore: string;
  quoteHighlight: string;
  quoteAfter: string;
}

export interface FaqItem {
  q: string;
  a: string;
  category: string;
}

export interface DesignShowcaseItem {
  id: string;
  title: string;
  industry: string;
  type: 'Inline' | 'Corner' | 'Peninsula' | 'Island' | 'Kiosk';
  size: string;
  openSides: number;
  estBuildCost: string;
  style: string;
  image: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  tint: string;
  image: string;
  content: string[];
}

export interface PricingPack {
  id: string;
  name: string;
  price: string;
  credits: number;
  perCredit: string;
  badge?: string;
  description: string;
  features: string[];
}

export const STALL_TYPES: StallType[] = [
  {
    slug: 'inline-booth',
    name: 'Inline Booth',
    size: '3×3 m – 6×3 m',
    openSides: '1 open side',
    sidesCount: 1,
    summary: 'Classic row stall with high-impact back wall branding and efficient storage.',
    description:
      'Inline booths sit between neighboring stalls along a single aisle. With smart backlit wall architecture, recessed product niches, and a clean reception bar, AMKP Exhibition maximizes every square meter of your footprint.',
    image: '/images/stall-inline.jpg',
    priceRange: '₹1.8L – ₹4.2L est. build',
    idealFor: ['First-time exhibitors', 'Product catalogs & demos', 'B2B regional expos'],
    features: ['Backlit feature wall', 'Hidden storage cupboard', 'Front reception bar', 'Recessed display shelves'],
  },
  {
    slug: 'corner-booth',
    name: 'Corner Booth',
    size: '6×3 m – 6×4 m',
    openSides: '2 open sides',
    sidesCount: 2,
    summary: 'Open to two intersecting aisles for double the sightlines and visitor walk-ins.',
    description:
      'Positioned at the end of a row, corner booths capture cross-aisle traffic effortlessly. Open L-shaped sightlines let visitors spot your LED screen and product displays from both walkways.',
    image: '/images/stall-corner.jpg',
    priceRange: '₹3.2L – ₹6.8L est. build',
    idealFor: ['Growing SaaS & tech brands', 'Live product demos', 'High-footfall trade fairs'],
    features: ['L-shaped cantilevered canopy', 'Dual-aisle fascia visibility', 'Widescreen LED wall', 'Low lounge seating'],
  },
  {
    slug: 'peninsula-booth',
    name: 'Peninsula Booth',
    size: '6×6 m – 8×6 m',
    openSides: '3 open sides',
    sidesCount: 3,
    summary: 'Commanding three-sided stand with architectural arches and semi-private lounges.',
    description:
      'Peninsula stalls project into the main hall aisle with only one shared back wall. Use the tall rear wall for dramatic brand storytelling while dedicating all three open faces to demos, counters, and conversation.',
    image: '/images/stall-peninsula.jpg',
    priceRange: '₹5.5L – ₹11.5L est. build',
    idealFor: ['Enterprise exhibitors', 'Multi-product showcases', 'Launch events'],
    features: ['Arched feature canopy', 'Dual interactive demo pods', 'Semi-private meeting nook', 'Suspended truss lighting'],
  },
  {
    slug: 'island-booth',
    name: 'Island Booth',
    size: '8×8 m – 12×10 m',
    openSides: '4 open sides',
    sidesCount: 4,
    summary: 'Flagship 360° pavilion visible from every corridor with overhead hanging signage.',
    description:
      'Island stalls stand completely free on all four sides, creating a flagship destination inside the hall. Add a hanging halo fascia, central monolith core, VIP meeting lounge, and curated product plinths.',
    image: '/images/stall-island.jpg',
    priceRange: '₹9.5L – ₹24L est. build',
    idealFor: ['Headline sponsors', 'Automotive & industrial brands', 'Global flagship expos'],
    features: ['Suspended 360° halo banner', 'Central LED monolith core', 'VIP lounge & hospitality bar', '4-side visitor flow'],
  },
  {
    slug: 'kiosks-and-pop-ups',
    name: 'Kiosks and Pop-ups',
    size: '2×2 m – 3×3 m',
    openSides: 'Freestanding',
    sidesCount: 4,
    summary: 'Compact, modular activation pods engineered for malls, airports, and conferences.',
    description:
      'Designed for fast assembly and high dwell time in retail atriums and conference foyers. Combine slatted warm-oak counters, pendant lighting, glass display vitrines, and tablet demo stations in a tiny footprint.',
    image: '/images/stall-kiosk.jpg',
    priceRange: '₹1.1L – ₹2.8L est. build',
    idealFor: ['Mall activations', 'Startup demo pods', 'Airport & lobby pop-ups'],
    features: ['Tool-free modular framing', 'Glass showcase vitrine', 'Dual tablet demo stands', 'Warm pendant canopy'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Rajan Sharma',
    initials: 'RS',
    role: 'Head of Brand Marketing',
    company: 'Kinetix Industrial',
    city: 'Mumbai',
    quoteBefore: 'We used to wait six days for a single agency render. With AMKP Exhibition we generated ',
    quoteHighlight: 'three realistic 3D island concepts in under a minute',
    quoteAfter: ' and locked our final layout before lunch.',
  },
  {
    name: 'Arun Kulkarni',
    initials: 'AK',
    role: 'Creative Director',
    company: 'Stagecraft Exhibits',
    city: 'Delhi',
    quoteBefore: 'Client pitches completely changed. I upload their old stall photo, run Image to 3D, and ',
    quoteHighlight: 'walk them through an editable 3D stall live on the call',
    quoteAfter: '. Revisions now take minutes instead of nights.',
  },
  {
    name: 'Priya Menon',
    initials: 'PM',
    role: 'Events Lead',
    company: 'NovaHealth Systems',
    city: 'Bangalore',
    quoteBefore: 'Even with zero CAD experience, our marketing team designed a ',
    quoteHighlight: '6×4 m corner booth that matched our floor plan exactly',
    quoteAfter: ' and handed clean dimensions straight to the fabricator.',
  },
  {
    name: 'Sameer Patil',
    initials: 'SP',
    role: 'Managing Partner',
    company: 'Prism Fabrication Works',
    city: 'Pune',
    quoteBefore: 'Having real-size zones, fascia heights, and lighting refs ready up front ',
    quoteHighlight: 'cut our pre-production back-and-forth by 70%',
    quoteAfter: '. Every client now signs off faster with zero surprises on site.',
  },
  {
    name: 'Neha Deshmukh',
    initials: 'ND',
    role: 'Independent Stall Designer',
    company: 'Freelance Spatial Studio',
    city: 'Hyderabad',
    quoteBefore: 'Prompt to 3D gives me an immediate creative jumpstart. I pick the strongest massing, ',
    quoteHighlight: 'tweak parts and materials in the browser, and export 4K stills',
    quoteAfter: ' without firing up a heavy workstation.',
  },
  {
    name: 'Karthik Balakrishnan',
    initials: 'KB',
    role: 'Exhibition Director',
    company: 'SouthTech Summit',
    city: 'Chennai',
    quoteBefore: 'The Events layout planner let us arrange ',
    quoteHighlight: '48 booths, main stage, and networking aisles in one view',
    quoteAfter: ' so sponsors saw their exact visibility before booking.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'Basics',
    q: 'What is exhibition stall design?',
    a: 'Exhibition stall design is the architectural, branding, and spatial planning of a trade show booth—including wall structure, fascia, hanging signage, LED screens, lighting, counters, storage rooms, meeting lounges, and product displays. Great stall design draws visitors from down the aisle and converts foot traffic into qualified conversations.',
  },
  {
    category: 'Workflow',
    q: 'How to design a trade show booth online?',
    a: 'Start inside AMKP Exhibition by entering your stall dimensions and open sides. Then either upload a reference booth photo (Image to 3D) or describe what you want in plain words (Prompt to 3D). Pick your favorite AI concept, customize walls, screens, furniture, and colors in real time, and export 4K renders, walkthrough links, and fabrication-ready files.',
  },
  {
    category: 'Pricing',
    q: 'Is AMKP Exhibition free?',
    a: 'Yes. Every new account receives free starter credits to generate concepts, edit your 3D exhibition stall in real size, and preview lighting in the browser. When you need additional AI generations or high-resolution 4K export bundles, you can buy pay-as-you-go credit packs—credits never expire and there are no mandatory monthly lock-ins.',
  },
  {
    category: 'Workflow',
    q: 'Do I need 3D design skills?',
    a: 'Not at all. AMKP Exhibition is built so exhibitors, brand marketers, sales leaders, and founders can create agency-grade stall concepts with zero CAD, Blender, or 3ds Max experience. At the same time, professional designers and fabricators get full manual control over dimensions, placement, lighting, and exports.',
  },
  {
    category: 'Exports',
    q: 'Can I export files to 3ds Max?',
    a: 'Yes. AMKP Exhibition exports structured 3D geometry specs (JSON scene blueprints, OBJ/GLTF-compatible packages), exact floor-plan dimensions, elevation views, and 4K reference renders that plug smoothly into 3ds Max, SketchUp, Blender, and AutoCAD production pipelines.',
  },
  {
    category: 'Specifications',
    q: 'What stall sizes are supported?',
    a: 'You can design any real-world exhibition footprint—from compact 2×2 m mall kiosks and standard 3×3 m or 6×3 m inline stalls to 6×4 m corner booths, 8×6 m peninsula stands, 10×8 m+ island pavilions, and complete multi-stall exhibition halls up to 110×70 ft and beyond.',
  },
  {
    category: 'Platform',
    q: 'Does it work on mobile?',
    a: 'Yes. AMKP Exhibition runs entirely in your web browser on desktop, laptop, tablet, and mobile devices—with no heavy software downloads or expensive GPU hardware required. You can even review and approve 3D stall options directly on the show floor from your phone.',
  },
  {
    category: 'Fabrication',
    q: 'Can I take my design directly to a stall fabricator?',
    a: 'Absolutely. Because every booth is generated at real-world scale with clearly parsed zones (reception, demo plinths, LED wall, lounge, storage), your fabrication partner receives accurate dimensions, material cues, lighting layouts, and multi-angle 4K views to quote and build accurately.',
  },
];

export const PRICING_PACKS: PricingPack[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '₹249',
    credits: 5,
    perCredit: '₹49.8 / credit',
    description: 'Ideal for testing a single inline booth or kiosk concept.',
    features: ['5 AI stall generations', 'Full 3D browser editor', 'HD preview renders', 'Credits never expire'],
  },
  {
    id: 'basic',
    name: 'Basic',
    price: '₹499',
    credits: 11,
    perCredit: '₹45.4 / credit',
    description: 'Great for exhibitors comparing multiple corner or inline concepts.',
    features: ['11 AI stall generations', 'Image to 3D & Prompt to 3D', '4K still renders', 'Shareable 3D preview link'],
  },
  {
    id: 'standard',
    name: 'Standard',
    price: '₹999',
    credits: 24,
    perCredit: '₹41.6 / credit',
    badge: 'Most popular',
    description: 'Built for brand teams preparing an upcoming trade show launch.',
    features: ['24 AI stall generations', '4K stills + walkthrough link', 'Fabrication spec sheet', 'Priority AI rendering queue'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '₹1,999',
    credits: 52,
    perCredit: '₹38.4 / credit',
    badge: 'Best value',
    description: 'Perfect for freelance stall designers pitching multiple clients weekly.',
    features: ['52 AI stall generations', '3ds Max / Blender export pack', 'Multi-angle lighting presets', 'Client comment links'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '₹4,999',
    credits: 140,
    perCredit: '₹35.7 / credit',
    description: 'For exhibition agencies managing concurrent expo calendars.',
    features: ['140 AI stall generations', 'Full Events multi-stall planner', 'White-label client exports', 'Dedicated onboarding call'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: '₹9,999',
    credits: 300,
    perCredit: '₹33.3 / credit',
    description: 'High-volume studio capacity for large organizers and fabricators.',
    features: ['300 AI stall generations', 'Custom hall & booth libraries', 'Team workspace access', 'Priority SLA support'],
  },
];

export const DESIGN_SHOWCASE: DesignShowcaseItem[] = [
  {
    id: 'ds-1',
    title: 'Warm Oak Flagship Island',
    industry: 'Industrial & Tech',
    type: 'Island',
    size: '10×8 m',
    openSides: 4,
    estBuildCost: '₹14.5L',
    style: 'Warm oak, emerald LED, halo fascia',
    image: '/images/hero-expo-hall.jpg',
  },
  {
    id: 'ds-2',
    title: 'Monolith Halo Pavilion',
    industry: 'Automotive & Mobility',
    type: 'Island',
    size: '10×8 m',
    openSides: 4,
    estBuildCost: '₹16.0L',
    style: 'Walnut louvers, curved monolith',
    image: '/images/stall-island.jpg',
  },
  {
    id: 'ds-3',
    title: 'Clean Alcove Inline Stand',
    industry: 'Consumer & Lifestyle',
    type: 'Inline',
    size: '6×3 m',
    openSides: 1,
    estBuildCost: '₹2.9L',
    style: 'Backlit feature wall, oak shelves',
    image: '/images/stall-inline.jpg',
  },
  {
    id: 'ds-4',
    title: 'Open L-Shape Corner Booth',
    industry: 'SaaS & Electronics',
    type: 'Corner',
    size: '6×4 m',
    openSides: 2,
    estBuildCost: '₹4.8L',
    style: 'Vertical slats, widescreen LED',
    image: '/images/stall-corner.jpg',
  },
  {
    id: 'ds-5',
    title: 'Arched Peninsula Showcase',
    industry: 'Healthcare & Pharma',
    type: 'Peninsula',
    size: '8×6 m',
    openSides: 3,
    estBuildCost: '₹8.4L',
    style: 'Sculpted arch canopy, meeting nook',
    image: '/images/stall-peninsula.jpg',
  },
  {
    id: 'ds-6',
    title: 'Atrium Activation Kiosk',
    industry: 'Retail & Fintech',
    type: 'Kiosk',
    size: '3×3 m',
    openSides: 4,
    estBuildCost: '₹2.2L',
    style: 'Glass vitrine, pendant canopy',
    image: '/images/stall-kiosk.jpg',
  },
  {
    id: 'ds-7',
    title: 'Conference Expo Hall Masterplan',
    industry: 'Summits & Trade Fairs',
    type: 'Island',
    size: '100×70 ft',
    openSides: 4,
    estBuildCost: 'Custom Quote',
    style: '12+ coordinated stalls + keynote stage',
    image: '/images/event-hall-layout.jpg',
  },
  {
    id: 'ds-8',
    title: 'Timber Slatted Reference Conversion',
    industry: 'Manufacturing',
    type: 'Corner',
    size: '6×4 m',
    openSides: 2,
    estBuildCost: '₹5.2L',
    style: 'Charcoal fascia, warm timber',
    image: '/images/booth-ref-photo.jpg',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'ai-exhibition-stall-design-guide-2026',
    title: 'The Complete Guide to AI Exhibition Stall Design in 2026',
    category: 'Design Guide',
    readTime: '6 min read',
    date: 'Dec 2026',
    tint: '#ebf7f1',
    image: '/images/hero-expo-hall.jpg',
    excerpt: 'How marketing teams and stall agencies cut concept turnaround from six days to under a minute using Photo to 3D and Prompt to 3D.',
    content: [
      'Traditional exhibition stall design often stalls out in email threads: you send a brief, wait four to six business days for a first 3D render, and then spend two more weeks negotiating small edits to fascia height, LED screen size, or lounge placement.',
      'With AMKP Exhibition, spatial planning starts directly at real-world scale. Upload an inspiration photo from a past trade show or enter a two-sentence brief describing your booth dimensions, open sides, and brand tone.',
      'Within seconds, you can compare multiple architectural directions side by side, swap wood finishes or emerald accent lighting, inspect sightlines from every aisle, and export fabrication-ready specifications so builders quote accurately on day one.',
    ],
  },
  {
    slug: 'inline-vs-corner-vs-peninsula-vs-island',
    title: 'Inline vs Corner vs Peninsula vs Island: Choosing the Right Stall',
    category: 'Strategy',
    readTime: '5 min read',
    date: 'Nov 2026',
    tint: '#f2f1ec',
    image: '/images/stall-island.jpg',
    excerpt: 'Match your booth footprint, open sides, and budget to your exhibition goals before signing your hall floor plan.',
    content: [
      'Choosing your stall position on the hall floor shapes 80% of your organic foot traffic. Inline booths (1 open side) offer the lowest cost per square meter and shine when paired with a high-contrast backlit wall and open welcome counter.',
      'Corner booths (2 open sides) unlock cross-aisle visibility and natural walk-in paths. Peninsula stands (3 open sides) command major aisle intersections, while Island booths (4 open sides) give flagship brands 360° storytelling with suspended halo signage.',
      'Use AMKP Exhibition to preview your exact hall dimensions across all four types before committing to a space contract.',
    ],
  },
  {
    slug: 'exhibition-stall-budget-planning',
    title: 'How to Estimate Exhibition Stall Fabrication Costs Accurately',
    category: 'Budgeting',
    readTime: '7 min read',
    date: 'Nov 2026',
    tint: '#eef2ff',
    image: '/images/stall-corner.jpg',
    excerpt: 'Understand what drives build cost—from double-height canopies and curved joinery to LED walls, rigging, and storage rooms.',
    content: [
      'Most budget overruns happen when a conceptual render hides complex structural rigging or custom curved carpentry without noting real-world dimensions.',
      'Key cost drivers include floor area (sq. m), open sides requiring finished facades, overhead hanging structures, LED video walls, raised wooden flooring, and hidden storage cabinetry.',
      'Locking your design inside a real-size 3D editor before going to tender gives every fabricator the exact same scope—producing apples-to-apples quotes you can trust.',
    ],
  },
  {
    slug: 'turn-reference-photo-into-3d-booth',
    title: 'From Inspiration Photo to Editable 3D Booth in 30 Seconds',
    category: 'Product',
    readTime: '4 min read',
    date: 'Oct 2026',
    tint: '#ebf7f1',
    image: '/images/booth-ref-photo.jpg',
    excerpt: 'How AMKP Exhibition Image to 3D extracts layout proportions, slatted walls, counters, and lighting cues from any booth snapshot.',
    content: [
      'Have a folder of exhibition screenshots from LinkedIn or past shows? Instead of writing a long creative brief, drop your favorite reference image right into Image to 3D.',
      'AMKP Exhibition detects structural planes, timber louvers, illuminated logo walls, counter positions, and seating zones—rebuilding them into a clean, editable 3D scene adapted to your exact stall size.',
      'Change colors, swap out the LED screen aspect ratio, reposition the reception desk, and share an interactive 3D walkthrough link with stakeholders immediately.',
    ],
  },
  {
    slug: 'designing-full-event-floor-plans',
    title: 'Planning Entire Exhibition Halls and Multi-Stall Events',
    category: 'Events',
    readTime: '5 min read',
    date: 'Oct 2026',
    tint: '#f3f1ed',
    image: '/images/event-hall-layout.jpg',
    excerpt: 'Coordinate sponsor booths, keynote stages, networking lounges, and wide aisles before venue setup begins.',
    content: [
      'Organizers and conference producers face a harder spatial puzzle than single exhibitors: balancing sightlines, fire-aisle clearances, sponsor visibility tiers, and keynote acoustics inside one hall.',
      'Using AMKP Exhibition Events mode, drag and scale dozens of stalls together, preview Hall / Day / Night lighting moods, and verify how every sponsor booth looks from the main entrance.',
    ],
  },
  {
    slug: 'trade-show-lighting-checklist',
    title: 'The Trade Show Lighting Checklist for Stand-Out 3D Renders',
    category: 'Tips',
    readTime: '4 min read',
    date: 'Sep 2026',
    tint: '#fff8ec',
    image: '/images/stall-inline.jpg',
    excerpt: 'Combine warm 3000K wash spots, crisp emerald edge strips, and backlit fabric graphics so your stall pops under harsh hall lights.',
    content: [
      'Convention center halls are flooded with overhead cool industrial lighting that can make flat painted booths look washed out.',
      'Layer three lighting types in your 3D stall plan: directional spotlights aimed at product plinths, warm indirect LED strips beneath counters and timber slats, and evenly diffused backlit graphics on the main wall.',
    ],
  },
];

export const CLIENT_LOGOS = [
  'KINETIX',
  'STAGECRAFT',
  'NOVAHEALTH',
  'PRISM WORKS',
  'SOUTHTECH',
  'VERIDIAN EXPO',
  'AXIS PAVILIONS',
  'MODULAB',
  'ORBIT EVENTS',
  'SOLARIX',
];
