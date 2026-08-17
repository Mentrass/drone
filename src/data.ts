export const services = [
  { num: '01', icon: 'reel', title: 'Local Reel', desc: 'One 30-45s vertical reel + 5 edited aerial photos. The perfect starting point for cafes, B&Bs, and local shops.', tag: '→ Delivered in 48h' },
  { num: '02', icon: 'tourism', title: 'Tourism Essentials', desc: '60-90s cinematic video + 3 reels + 10 photos at 50MP. Ideal for wineries, tour operators, and destination restaurants.', tag: '→ Delivered in 5 days' },
  { num: '03', icon: 'destination', title: 'Premium Destination', desc: 'Full day, 4-6 locations, narrated 2-3 min video + full social pack + web/ads licence. For resorts, lodges, and DMOs.', tag: '→ Full campaign kit' },
  { num: '04', icon: 'mapping', title: 'Mapping & Real Estate', desc: 'Georeferenced orthophoto (GeoTIFF) + 3D model (OBJ/LAZ) + 90s property video. For realtors and developers.', tag: '→ Fast 48h turnaround' },
  { num: '05', icon: 'event', title: 'Aerial Event', desc: 'Event coverage for weddings, races, and festivals: 3-min highlight + photos + reels.', tag: '→ Multi-angle coverage' },
  { num: '06', icon: 'retainer', title: 'Monthly Retainer', desc: '1 session/month + 4 reels/month + seasonal photo bank. Turn sporadic marketing into a predictable content stream.', tag: '→ Wineries & Resorts' },
];

export const stats = [
  { target: 6, suffix: '', label: 'Services' },
  { target: 48, suffix: 'h', label: 'Express delivery' },
  { target: 50, suffix: 'MP', label: 'Photo resolution' },
  { target: 100, suffix: '%', label: 'Transport Canada' },
];

export const steps = [
  { num: '01', glyph: '💬', title: 'Consult', desc: 'We talk about your idea, the location and the story you want to tell. Clear quote within 24 hours.', meta: '→ 24h response' },
  { num: '02', glyph: '🚁', title: 'Fly', desc: 'Certified pilot, scouted location, perfect light. We know every river, cliff and forest on the island.', meta: '→ On-site, weather-aware' },
  { num: '03', glyph: '🎞️', title: 'Edit', desc: 'Cinematic color grade, sound design and the cut that makes the moment land. Two rounds of revisions included.', meta: '→ Color · sound · cut' },
  { num: '04', glyph: '📦', title: 'Deliver', desc: 'Final files ready to use — MP4, GeoTIFF, OBJ, Reels & Shorts. Express turnaround in as little as 48 hours.', meta: '→ 48h express available' },
];

export type WorkItem = {
  cat: 'event' | 'sport' | 'map' | 'tourism';
  title: string;
  catLabel: string;
  grad: string;
  desc: string;
  specs: { k: string; v: string }[];
  big?: boolean;
  /** YouTube video ID — shows the real thumbnail in the grid and embeds the player in the lightbox */
  youtubeId?: string;
};

export const workItems: WorkItem[] = [
  { cat: 'event', title: 'Woodstock Special — Live Band', catLabel: 'Festival · Live Music', grad: 'linear-gradient(135deg,#4c0519,#f59e0b)', desc: 'Aerial coverage of a live band performance at the Woodstock Special festival — crowd, stage and atmosphere captured from the air.', youtubeId: 'RP9WdAmcDQs', specs: [{ k: 'Event', v: 'Live festival' }, { k: 'Focus', v: 'Band + Crowd' }, { k: 'Output', v: 'Showcase film' }, { k: 'Platform', v: 'YouTube' }], big: true },
  { cat: 'tourism', title: 'Duncan — City & Architecture', catLabel: 'City Special · Duncan', grad: 'linear-gradient(135deg,#0d1f3c,#f59e0b)', desc: 'A city special over Duncan: heritage architecture, streets and rooftops from the air, cut as a showcase of the Cowichan Valley\'s hub.', youtubeId: 'wV_iVH8d0Qk', specs: [{ k: 'Location', v: 'Duncan, BC' }, { k: 'Focus', v: 'City + Architecture' }, { k: 'Output', v: 'Showcase film' }, { k: 'Platform', v: 'YouTube' }], big: true },
  { cat: 'tourism', title: 'Cowichan Bay Golden Hour', catLabel: 'Tourism · Cowichan', grad: 'linear-gradient(135deg,#1e3a5f,#f59e0b)', desc: 'A stunning sunset aerial showcasing the maritime village and floating homes. 20-second reel that drove 10x more reach.', specs: [{ k: 'Location', v: 'Cowichan Bay' }, { k: 'Output', v: 'Reels + Photos' }, { k: 'Edit', v: 'Cinematic' }, { k: 'Delivery', v: '48 hours' }], big: true },
  { cat: 'tourism', title: 'Estate Vineyard Tour', catLabel: 'Winery · Cobble Hill', grad: 'linear-gradient(135deg,#4c0519,#9f1239)', desc: 'Sweeping drone shots over rolling vines, highlighting the tasting room and landscape. Used for their spring marketing campaign.', specs: [{ k: 'Session', v: 'Half Day' }, { k: 'Locations', v: 'Vineyard + Tasting' }, { k: 'Output', v: '90s Video' }, { k: 'Reach', v: 'Targeted Ads' }] },
  { cat: 'map', title: '4 ha Survey 3D', catLabel: 'Mapping · Nanaimo', grad: 'linear-gradient(135deg,#1a3a5c,#0ea5e9)', desc: 'Orthophotos and a georeferenced 3D model of a four-hectare property for investors. Delivered in 48 hours.', specs: [{ k: 'Flights', v: '2 × 45min' }, { k: 'Output', v: 'GeoTIFF + OBJ' }, { k: 'Video', v: '90s' }, { k: 'Delivery', v: '48h' }] },
  { cat: 'tourism', title: 'Cougar Creek', catLabel: 'Lodge · Campbell River', grad: 'linear-gradient(135deg,#b45309,#1e3a5f)', desc: 'A two-minute film for a lodge that had been a 15-year secret. More bookings in three weeks than the prior year of marketing.', specs: [{ k: 'Shoot', v: 'Full day' }, { k: 'Locations', v: '6' }, { k: 'Edit', v: 'Narration' }, { k: 'Use', v: 'Web + social' }] },
  { cat: 'event', title: 'Chesterman Beach Sunset', catLabel: 'Wedding · Tofino', grad: 'linear-gradient(135deg,#1e3a5f,#fcd34d)', desc: 'A barefoot ceremony on Chesterman Beach with the Pacific behind the altar. Six hours of coverage, cut to original music.', specs: [{ k: 'Coverage', v: '6h' }, { k: 'Guests', v: '47' }, { k: 'Edit', v: 'Cinematic' }, { k: 'Delivery', v: '5 days' }] },
  { cat: 'event', title: 'CVC Challenge 40K', catLabel: 'Trail Run · Cowichan', grad: 'linear-gradient(135deg,#0d1f3c,#22d3ee)', desc: '250 runners, 40km. We captured the start, the lake crossing and the finish across three flight zones.', specs: [{ k: 'Event', v: '8h' }, { k: 'Zones', v: '3' }, { k: 'Runners', v: '250' }, { k: 'Output', v: '3min reel + press' }], big: true },
  { cat: 'sport', title: 'Hartland MTB Line', catLabel: 'Sport · Victoria', grad: 'linear-gradient(135deg,#14532d,#0d1f3c)', desc: 'ActiveTrack 360° chasing a rider through the Hartland trail network at full speed. 34K views and two sponsor inquiries within a week.', specs: [{ k: 'Tracking', v: 'ActiveTrack 360°' }, { k: 'Speed', v: '15 m/s' }, { k: 'Views', v: '34K' }, { k: 'Result', v: '2 sponsors' }] },
];

export const stories = [
  { quote: 'The aerial shot of our vineyard at golden hour absolutely transformed our spring campaign. It showed the scale of our estate perfectly.', name: 'Estate Manager', city: 'Cobble Hill, BC', avatar: 'EM', project: 'PROJECT: Tourism Essentials · 90s video · web + social.' },
  { quote: 'A 20-second reel of the dock at sunset got us more engagement than our last 3 months of posts combined.', name: 'Maritime Cafe Owner', city: 'Cowichan Bay, BC', avatar: 'MC', project: 'PROJECT: Local Reel · 30s vertical reel + 5 photos.' },
  { quote: 'I needed orthophotos and a 3D model of a 4-hectare property for investors. Delivered in 48 hours. The project is funded. Done.', name: 'Marcus T.', city: 'Coastal Developments, Nanaimo', avatar: 'MT', project: 'PROJECT: Photogrammetry · 2 flights 45min · GeoTIFF + OBJ + 90s video.' },
  { quote: "We'd been a secret for 15 years. A 2-minute video brought in more bookings in 3 weeks than all our marketing the year before.", name: 'Sandra & Will K.', city: 'Cougar Creek Lodge', avatar: 'SK', project: 'PROJECT: Full day · 6 locations · narrated edit · web + social.' },
  { quote: 'The aerial shot of me walking down the aisle on the beach with the Pacific behind me… my mom cried three times watching it.', name: 'Daniela R.', city: 'Chesterman Beach, Tofino', avatar: 'DR', project: 'PROJECT: 6h coverage · sunset ceremony · edit with original music.' },
  { quote: '250 runners, 40km. They captured the start, the lake crossing and the finish. The footage is already being used for next year\'s registration. Game changer.', name: 'CVC Trail Challenge', city: 'Duncan, BC', avatar: 'CV', project: 'PROJECT: 8h event · 3 flight zones · 3min highlight reel + press photos.' },
];

export const techSpecs = [
  { k: 'Model', v: 'DJI Mini 5 Pro' },
  { k: 'Sensor', v: '1" · 50 MP' },
  { k: 'Video', v: '4K / 120 fps' },
  { k: 'Stabilization', v: '3-axis gimbal' },
  { k: 'Tracking', v: 'ActiveTrack 360°' },
  { k: 'Certification', v: 'Transport Canada' },
];

export const deliverables = ['MP4 4K', 'GeoTIFF', 'OBJ 3D', 'LAZ cloud', 'JPG 50MP', 'Reels / Shorts'];

export type Package = {
  id: string;
  name: string;
  contents: string[];
  delivery: string;
  price: string;
  priceNote?: string;
  client: string;
  popular?: boolean;
  /** Booking deposit in CAD — must match the server-side catalog in api/create-checkout-session.ts */
  deposit: number;
};

export const packages: Package[] = [
  {
    id: 'local-reel',
    name: 'Local Reel',
    contents: ['One 30–45s vertical reel', '5 edited aerial photos', 'Single 30-min flight'],
    delivery: '48H DELIVERY',
    price: '$450–650',
    client: 'Café, B&B, shop — first trial',
    deposit: 100,
  },
  {
    id: 'tourism-essentials',
    name: 'Tourism Essentials',
    contents: ['60–90s video with colour grade', '3 vertical reels', '10 photos at 50MP'],
    delivery: '5-DAY DELIVERY',
    price: '$1,200–1,800',
    client: 'Winery, tour operator, destination restaurant',
    popular: true,
    deposit: 200,
  },
  {
    id: 'premium-destination',
    name: 'Premium Destination',
    contents: ['Full day · 4–6 locations', 'Narrated 2–3 min video', 'Full social pack + web/ads licence'],
    delivery: '7-DAY DELIVERY',
    price: '$2,800–4,500',
    client: 'Resort, lodge, hotel, DMO, developer',
    deposit: 500,
  },
  {
    id: 'mapping-real-estate',
    name: 'Mapping & Real Estate',
    contents: ['Georeferenced orthophoto (GeoTIFF)', '3D model (OBJ/LAZ)', '90s property video'],
    delivery: '48–72H DELIVERY',
    price: '$900–2,500',
    priceNote: 'by acreage',
    client: 'Realtors, developers, landowners',
    deposit: 200,
  },
  {
    id: 'aerial-event',
    name: 'Aerial Event Coverage',
    contents: ['Wedding, race or festival', '3-min highlight + photos', 'Social reels included'],
    delivery: '5-DAY DELIVERY',
    price: '$1,500–3,500',
    client: 'Weddings, races, festivals, municipalities',
    deposit: 300,
  },
  {
    id: 'monthly-retainer',
    name: 'Monthly Retainer',
    contents: ['1 flight session / month', '4 reels / month', 'Seasonal photo bank · 6–12 mo contract'],
    delivery: 'MONTHLY',
    price: '$800–1,500',
    priceNote: '/mo',
    client: 'Anchor clients: wineries, resorts, DMOs',
    deposit: 800,
  },
];

export type MarketStat = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix: string;
  label: string;
};

export const marketStats: MarketStat[] = [
  { value: 4.9, decimals: 1, suffix: 'M', label: 'Annual visitors · Greater Victoria' },
  { value: 1.9, decimals: 1, prefix: '$', suffix: 'B', label: 'Visitor spending · Greater Victoria' },
  { value: 800, suffix: 'K+', label: 'Annual visitors · Pacific Rim / Tofino' },
  { value: 23, prefix: '$', suffix: 'B', label: 'BC tourism revenue · 2024' },
  { value: 2700, suffix: '', label: 'Tourism businesses · Vancouver Island' },
  { value: 48, suffix: 'h', label: 'Fastest delivery · Local Reel' },
];

export type FlightZone = {
  tier: string;
  range: string;
  places: string[];
  tagline: string;
  rings: number;
};

export const flightZones: FlightZone[] = [
  {
    tier: 'Home Zone',
    range: '0–25 km',
    places: ['Cowichan Bay — whale watching departures', 'Cowichan wine route · 13+ wineries', 'Kinsol Trestle', 'Chemainus murals', 'Salt Spring Island (ferry)'],
    tagline: 'Same-day site visits. We know every launch point.',
    rings: 1,
  },
  {
    tier: 'Expansion Zone',
    range: '~1 hour',
    places: ['Nanaimo harbour', 'Victoria Inner Harbour', 'Parksville & Qualicum beaches', 'Malahat SkyWalk', 'Sooke'],
    tagline: 'One-hour radius, no travel fees.',
    rings: 2,
  },
  {
    tier: 'Premium Commissions',
    range: '200 km+',
    places: ['Tofino & Pacific Rim', 'Campbell River', 'Telegraph Cove', 'Comox Valley', 'Port Hardy'],
    tagline: 'Multi-day productions for resorts, DMOs and documentaries.',
    rings: 3,
  },
];

export const areaPins = [
  { x: 150, y: 305, label: 'Victoria', lx: 162, ly: 308 },
  { x: 120, y: 250, label: 'Duncan', lx: 132, ly: 253 },
  { x: 160, y: 180, label: 'Nanaimo', lx: 172, ly: 183 },
  { x: 110, y: 120, label: 'Campbell R.', lx: 122, ly: 123 },
  { x: 95, y: 60, label: 'Port Hardy', lx: 107, ly: 63 },
];
