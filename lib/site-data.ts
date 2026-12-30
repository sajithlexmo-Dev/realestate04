import type { StaticImageData } from 'next/image';
import { siteImages } from './assets';

export interface NavItem {
  id: string;
  label: string;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  accentWord: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
}

export interface AboutFeature {
  id: string;
  title: string;
  description: string;
  iconName: 'Building2' | 'Home' | 'ShieldCheck' | 'HardHat';
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  details: string;
  deliverables: string[];
  iconName: 'Building2' | 'Compass' | 'Hammer' | 'Ruler' | 'Layers' | 'Wrench';
  hoverImage: StaticImageData;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experience: string;
  bio: string;
  avatarVariant: 'manager' | 'founder' | 'architect' | 'engineer' | 'structural' | 'director';
  accentTone: string;
}

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  location: string;
  area: string;
  year: string;
  summary: string;
  image: StaticImageData;
  imageFocus: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  iconName: 'ClipboardCheck' | 'Users' | 'Award' | 'Smile';
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  initials: string;
}

export interface BlogPost {
  id: string;
  day: string;
  monthYear: string;
  author: string;
  category: string;
  title: string;
  excerpt: string;
  content: string[];
  image: StaticImageData;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'service', label: 'Service' },
  { id: 'team', label: 'Team' },
  { id: 'project', label: 'Project' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    kicker: 'Creative & Architectural Excellence',
    headline: 'Get Best Dream House',
    accentWord: 'Design!',
    description:
      'Delivering structurally sound commercial towers, bespoke residences, and civil developments engineered for enduring value and architectural clarity.',
    image: siteImages.heroSkylineCranes,
    imageAlt: 'High-rise steel towers and cranes silhouetted against a twilight skyline',
  },
  {
    id: 'slide-2',
    kicker: 'Modern Luxury & Turnkey Living',
    headline: 'Build Contemporary Living',
    accentWord: 'Spaces!',
    description:
      'From initial site feasibility and architectural planning to precision concrete framing and interior finish, our crews bring modern residences to life.',
    image: siteImages.heroLuxuryResidence,
    imageAlt: 'Cantilevered glass and concrete luxury home illuminated at dusk',
  },
  {
    id: 'slide-3',
    kicker: 'Precision Civil Engineering',
    headline: 'Trusted Commercial Build',
    accentWord: 'Partners!',
    description:
      'Integrated general contracting, strict safety compliance, and transparent milestone scheduling across multi-story urban developments.',
    image: siteImages.projectConstructionSunset,
    imageAlt: 'Multi-story commercial tower construction illuminated at golden sunset',
  },
];

export const ABOUT_FEATURES: AboutFeature[] = [
  {
    id: 'commercial',
    title: 'Commercial Service',
    description: 'Turnkey offices, retail plazas, and mixed-use towers built to code.',
    iconName: 'Building2',
  },
  {
    id: 'residential',
    title: 'Residential Services',
    description: 'Custom single-family villas, multi-unit housing, and estates.',
    iconName: 'Home',
  },
  {
    id: 'trusted',
    title: 'Trusted Company',
    description: 'Over 26 years of bonded, insured, and transparent delivery.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'dedicated',
    title: 'Dedicated Team',
    description: 'Licensed civil engineers and site superintendents on every job.',
    iconName: 'HardHat',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'building-construction',
    number: '01',
    title: 'Building Construction',
    description:
      'Full structural execution ensuring strict compliance with building codes, safety regulations, and material quality standards.',
    details:
      'Our Building Construction division coordinates deep foundations, structural steel erection, reinforced concrete pours, and building envelope sealing for commercial and multi-family assets.',
    deliverables: ['Structural Steel & Concrete', 'Envelope & Glazing Systems', 'OSHA-Compliant Site Safety'],
    iconName: 'Building2',
    hoverImage: siteImages.projectGlassTower,
  },
  {
    id: 'interior-designing',
    number: '02',
    title: 'Interior Designing',
    description:
      'Architectural interior planning, structural remodeling, and bespoke lighting layouts that maximize space and comfort.',
    details:
      'We reimagine interior floorplans, acoustic zoning, custom millwork, and daylight integration so residential and commercial interiors perform seamlessly.',
    deliverables: ['3D Spatial Visualization', 'Custom Millwork & Finishes', 'Lighting & Acoustic Design'],
    iconName: 'Compass',
    hoverImage: siteImages.heroLuxuryResidence,
  },
  {
    id: 'general-contracting',
    number: '03',
    title: 'General Contracting',
    description:
      'End-to-end trade coordination, procurement, and schedule management for custom homes, apartments, and commercial hubs.',
    details:
      'From subcontractor bidding and value engineering to weekly owner progress reporting, our general contracting team protects both timeline and budget.',
    deliverables: ['Trade & Vendor Procurement', 'Cost & Schedule Control', 'Turnkey Commissioning'],
    iconName: 'Hammer',
    hoverImage: siteImages.aboutSiteEngineers,
  },
  {
    id: 'architectural-planning',
    number: '04',
    title: 'Architectural Planning',
    description:
      'Site feasibility studies, zoning permitting, and BIM modeling tailored to high-growth urban and suburban parcels.',
    details:
      'Before breaking ground, our planners evaluate soil conditions, solar orientation, traffic flow, and municipal codes to eliminate costly mid-build revisions.',
    deliverables: ['BIM 3D Clash Detection', 'Zoning & Permit Submittals', 'Site Feasibility Reports'],
    iconName: 'Ruler',
    hoverImage: siteImages.heroSkylineCranes,
  },
  {
    id: 'structural-engineering',
    number: '05',
    title: 'Structural Engineering',
    description:
      'Seismic-ready framing, load-bearing diagnostics, and post-tension concrete systems engineered for multi-decade durability.',
    details:
      'Our licensed structural engineers design resilient foundations, long-span trusses, and lateral bracing systems built to exceed regional wind and seismic standards.',
    deliverables: ['Load & Seismic Analysis', 'Foundation Engineering', 'Steel Truss Fabrication'],
    iconName: 'Layers',
    hoverImage: siteImages.projectConstructionSunset,
  },
  {
    id: 'renovation-remodeling',
    number: '06',
    title: 'Smart Renovation',
    description:
      'Modernizing legacy properties with energy-efficient facades, MEP upgrades, and high-yield adaptive reuse layouts.',
    details:
      'We revitalize older commercial and residential structures by upgrading mechanical systems, glazing performance, and structural cores with minimal downtime.',
    deliverables: ['Adaptive Reuse Upgrades', 'MEP & HVAC Retrofits', 'Facade Modernization'],
    iconName: 'Wrench',
    hoverImage: siteImages.aboutSiteEngineers,
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'alex-anfantino',
    name: 'Alex Anfantino',
    role: 'Site Manager',
    experience: '14 Years Field Operations',
    bio: 'Leads daily site logistics, crane scheduling, and multi-trade safety audits across commercial builds.',
    avatarVariant: 'manager',
    accentTone: '#1e293b',
  },
  {
    id: 'mishel-marsh',
    name: 'Mishel Marsh',
    role: 'Founder & Principal',
    experience: '26 Years Real Estate',
    bio: 'Founded Krona in 1998 with a focus on transparent contracting and enduring urban architecture.',
    avatarVariant: 'founder',
    accentTone: '#ff5e14',
  },
  {
    id: 'michel-richard',
    name: 'Michel Richard',
    role: 'Lead Architect',
    experience: '16 Years Design & BIM',
    bio: 'Directs architectural concepting, passive daylighting strategies, and facade material detailing.',
    avatarVariant: 'architect',
    accentTone: '#0f172a',
  },
  {
    id: 'famhida-ruko',
    name: 'Famhida Ruko',
    role: 'Civil Engineer',
    experience: '11 Years Structural',
    bio: 'Specializes in deep foundation systems, reinforced concrete cores, and municipal compliance.',
    avatarVariant: 'engineer',
    accentTone: '#334155',
  },
  {
    id: 'daniel-keller',
    name: 'Daniel Keller',
    role: 'Structural Director',
    experience: '18 Years High-Rise',
    bio: 'Oversees seismic engineering and structural steel assembly for mixed-use commercial towers.',
    avatarVariant: 'structural',
    accentTone: '#1f2937',
  },
  {
    id: 'claire-vance',
    name: 'Claire Vance',
    role: 'Project Director',
    experience: '13 Years Turnkey Builds',
    bio: 'Coordinates owner relations, procurement budgets, and milestone handovers on flagship estates.',
    avatarVariant: 'director',
    accentTone: '#475569',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'contemporary-villa',
    category: 'Real Estate',
    title: 'Contemporary Villa',
    location: 'Pacific Palisades, CA',
    area: '6,800 sq ft',
    year: '2025',
    summary:
      'Cantilevered board-formed concrete residence with floor-to-ceiling low-iron glazing, infinity edge lap pool, and integrated solar roofing.',
    image: siteImages.heroLuxuryResidence,
    imageFocus: 'object-center',
  },
  {
    id: 'vertex-glass-tower',
    category: 'Commercial',
    title: 'Vertex Glass Tower',
    location: 'Downtown Austin, TX',
    area: '185,000 sq ft',
    year: '2025',
    summary:
      'Twenty-two story Class-A office tower combining warm terracotta rainscreen panels with unitized double-glazed curtain walls.',
    image: siteImages.projectGlassTower,
    imageFocus: 'object-center',
  },
  {
    id: 'harbor-crest-towers',
    category: 'Mixed-Use',
    title: 'Harbor Crest Residences',
    location: 'Seattle Waterfront, WA',
    area: '310,000 sq ft',
    year: '2026',
    summary:
      'Three-tower urban residential development built over a shared retail podium with post-tensioned concrete slabs and rooftop gardens.',
    image: siteImages.projectConstructionSunset,
    imageFocus: 'object-center',
  },
  {
    id: 'meridian-skyline-hub',
    category: 'Infrastructure',
    title: 'Meridian Skyline Hub',
    location: 'Chicago Loop, IL',
    area: '240,000 sq ft',
    year: '2024',
    summary:
      'Transit-oriented commercial complex featuring structural steel diagrid framing and automated climate-controlled atrium.',
    image: siteImages.heroSkylineCranes,
    imageFocus: 'object-center',
  },
  {
    id: 'kestrel-steel-plant',
    category: 'Industrial',
    title: 'Kestrel Logistics Center',
    location: 'Denver Tech Corridor, CO',
    area: '142,000 sq ft',
    year: '2024',
    summary:
      'Clear-span steel-framed engineering facility with precision laser-screed slab flooring and high-bay daylight clerestories.',
    image: siteImages.aboutSiteEngineers,
    imageFocus: 'object-top',
  },
];

export const STATS: StatItem[] = [
  {
    id: 'projects-completed',
    value: '120+',
    label: 'Real Estate Projects Completed',
    iconName: 'ClipboardCheck',
  },
  {
    id: 'expert-team',
    value: '85+',
    label: 'Professional Expert Team Members',
    iconName: 'Users',
  },
  {
    id: 'happy-clients',
    value: '450+',
    label: 'Clients Are Happy In Our Work',
    iconName: 'Smile',
  },
  {
    id: 'awards-won',
    value: '35+',
    label: 'Best Real Estate Company Award Win',
    iconName: 'Award',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    name: 'Anjelina Rose',
    role: 'Managing Partner',
    company: 'Crestline Properties',
    quote:
      'Krona delivered our 42,000 sq ft commercial headquarters three weeks ahead of schedule while maintaining zero safety incidents and exact budget transparency.',
    rating: 5,
    initials: 'AR',
  },
  {
    id: 't2',
    name: 'Alex Jordan',
    role: 'Director of Design',
    company: 'Harborview Studio',
    quote:
      'Their pre-construction BIM modeling caught major MEP conflicts before excavation began, saving our development group over $180,000 in field change orders.',
    rating: 5,
    initials: 'AJ',
  },
  {
    id: 't3',
    name: 'Michel Carlos',
    role: 'Principal Architect',
    company: 'Northstar Urban',
    quote:
      'Few general contractors execute architectural concrete and custom curtain-wall tolerances with this level of craftsmanship and weekly site communication.',
    rating: 5,
    initials: 'MC',
  },
  {
    id: 't4',
    name: 'Priya Nair',
    role: 'VP of Development',
    company: 'Solis Residential',
    quote:
      'From zoning approvals to turnkey interior finishes on our hillside villa portfolio, Krona handled every inspection and subcontractor milestone effortlessly.',
    rating: 5,
    initials: 'PN',
  },
  {
    id: 't5',
    name: 'Marcus Thorne',
    role: 'Operations Lead',
    company: 'Beacon Logistics',
    quote:
      'Their structural engineers designed a clear-span warehouse solution that cut our steel lead time by 22% without sacrificing roof load capacity.',
    rating: 5,
    initials: 'MT',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'well-designed-construction',
    day: '11',
    monthYear: 'Sep, 2026',
    author: 'Krona Editorial',
    category: 'Buildings',
    title: 'How Pre-Construction BIM Planning Cuts Structural Delays by 30%',
    excerpt:
      'Coordinating steel, MEP routing, and concrete pours inside a unified digital twin before breaking ground.',
    content: [
      'Modern commercial and residential builds involve dozens of specialized trades intersecting inside tight structural envelopes. When mechanical ductwork, fire suppression lines, and post-tension cables are coordinated only on 2D sheets, field crews inevitably lose weeks resolving clashes on site.',
      'At Krona Construction, every project enters a 3D Building Information Modeling (BIM) federation phase prior to permit issuance. Our civil engineers and trade superintendents walk through virtual ceiling plenums and structural cores to resolve clearances to the millimeter.',
      'Across our last twelve commercial deliveries, this pre-construction discipline reduced RFIs by 48% and kept steel erection milestones tightly synchronized with exterior glazing delivery.',
    ],
    image: siteImages.aboutSiteEngineers,
  },
  {
    id: 'construction-site-safety',
    day: '18',
    monthYear: 'Sep, 2026',
    author: 'Alex Anfantino',
    category: 'Site Safety',
    title: 'Construction Site Security & Daily Safety Protocol Guidelines',
    excerpt:
      'Practical perimeter governance, crane radius monitoring, and morning toolbox briefings that keep crews safe.',
    content: [
      'Zero-incident job sites do not happen by luck—they are engineered through daily habits. Every Krona build begins at 7:00 AM with a focused 10-minute task hazard review covering crane swing zones, fall protection tie-offs, and weather thresholds.',
      'Perimeter access control, digital badge logs, and high-visibility zoning separate heavy equipment corridors from pedestrian walkways, protecting both field personnel and neighboring urban sidewalks.',
    ],
    image: siteImages.projectConstructionSunset,
  },
  {
    id: 'sustainable-curtain-walls',
    day: '25',
    monthYear: 'Sep, 2026',
    author: 'Michel Richard',
    category: 'Architecture',
    title: 'Choosing High-Performance Terracotta & Glass Curtain Walls',
    excerpt:
      'Balancing thermal efficiency, acoustic insulation, and timeless architectural warmth on urban facades.',
    content: [
      'Exterior envelopes account for up to 35% of a commercial building’s lifecycle energy performance. Pairing thermally broken aluminum mullions with ventilated terracotta rainscreens delivers superior solar shading while aging gracefully over decades.',
      'Our facade engineering team tests mock-up panels for air infiltration and structural wind deflection before full production begins.',
    ],
    image: siteImages.projectGlassTower,
  },
];

export const PARTNER_NAMES = [
  { id: 'p1', name: 'Apex Steel', tagline: 'Structural Metals' },
  { id: 'p2', name: 'Vertex Glass', tagline: 'Facade Systems' },
  { id: 'p3', name: 'Nordic Timber', tagline: 'Engineered Wood' },
  { id: 'p4', name: 'Terra Concrete', tagline: 'Foundation Mix' },
  { id: 'p5', name: 'Urban Grid', tagline: 'MEP Solutions' },
  { id: 'p6', name: 'Crest Crane', tagline: 'Heavy Logistics' },
];
