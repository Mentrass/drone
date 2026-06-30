export const services = [
  { num: '01', icon: '🎬', title: 'Events & Occasions', desc: 'Weddings, anniversaries and milestone celebrations captured from angles no one else can reach. Cinematic edit included.', tag: '→ Delivered in 5 days' },
  { num: '02', icon: '🎓', title: 'Graduations', desc: 'The cap toss, from above. Ceremony coverage for schools and universities, plus private portfolio sessions for graduates.', tag: '→ Schools & universities' },
  { num: '03', icon: '🏄', title: 'Extreme Sports', desc: 'Surf, MTB, climbing, kayak, rafting. ActiveTrack 360° at 15 m/s — the camera follows you, anywhere.', tag: '→ Athletes & brands' },
  { num: '04', icon: '🏔️', title: 'Tourism & Destination', desc: 'Lodges, campgrounds, ecotourism and municipalities. We do justice to the most incredible landscapes on earth.', tag: '→ Sunrises & panoramas' },
  { num: '05', icon: '🗺️', title: 'Mapping & Scanning', desc: 'High-resolution orthophotos for real estate and subdivision. Georeferenced 3D photogrammetry, structure inspection.', tag: '→ GeoTIFF · OBJ · LAZ' },
  { num: '06', icon: '🎥', title: 'Digital Production', desc: 'Commercials for local businesses, content for Instagram, TikTok and YouTube, construction time-lapses, virtual tours.', tag: '→ Your story, from the air' },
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
};

export const workItems: WorkItem[] = [
  { cat: 'event', title: 'Chesterman Beach Sunset', catLabel: 'Wedding · Tofino', grad: 'linear-gradient(135deg,#1e3a5f,#f59e0b)', desc: 'A barefoot ceremony on Chesterman Beach with the Pacific behind the altar. Six hours of coverage, cut to original music.', specs: [{ k: 'Coverage', v: '6h' }, { k: 'Guests', v: '47' }, { k: 'Edit', v: 'Cinematic' }, { k: 'Delivery', v: '5 days' }], big: true },
  { cat: 'sport', title: 'Descent Reel', catLabel: 'MTB · Hartland', grad: 'linear-gradient(135deg,#0d1f3c,#38bdf8)', desc: 'ActiveTrack chasing a rider through Hartland singletrack, opening to a wide of the forest canopy. 34K views in a week.', specs: [{ k: 'Session', v: '3h' }, { k: 'Locations', v: '2' }, { k: 'Output', v: 'Reels + Shorts' }, { k: 'Reach', v: '34K views' }] },
  { cat: 'map', title: '4 ha Survey 3D', catLabel: 'Mapping · Nanaimo', grad: 'linear-gradient(135deg,#1a3a5c,#0ea5e9)', desc: 'Orthophotos and a georeferenced 3D model of a four-hectare property for investors. Delivered in 48 hours.', specs: [{ k: 'Flights', v: '2 × 45min' }, { k: 'Output', v: 'GeoTIFF + OBJ' }, { k: 'Video', v: '90s' }, { k: 'Delivery', v: '48h' }] },
  { cat: 'tourism', title: 'Cougar Creek', catLabel: 'Lodge · Campbell River', grad: 'linear-gradient(135deg,#b45309,#1e3a5f)', desc: 'A two-minute film for a lodge that had been a 15-year secret. More bookings in three weeks than the prior year of marketing.', specs: [{ k: 'Shoot', v: 'Full day' }, { k: 'Locations', v: '6' }, { k: 'Edit', v: 'Narration' }, { k: 'Use', v: 'Web + social' }] },
  { cat: 'event', title: 'Cap Toss Aerial', catLabel: 'Graduation · UVic', grad: 'linear-gradient(135deg,#1e3a5f,#fcd34d)', desc: 'The cap toss from directly overhead, plus a coordinated family portrait session of 23 people looking up at the lens.', specs: [{ k: 'Ceremony', v: 'UVic' }, { k: 'Session', v: '90min' }, { k: 'People', v: '23' }, { k: 'Output', v: 'Photo + video' }] },
  { cat: 'sport', title: 'CVC Challenge 40K', catLabel: 'Trail Run · Cowichan', grad: 'linear-gradient(135deg,#0d1f3c,#22d3ee)', desc: '250 runners, 40km. We captured the start, the lake crossing and the finish across three flight zones.', specs: [{ k: 'Event', v: '8h' }, { k: 'Zones', v: '3' }, { k: 'Runners', v: '250' }, { k: 'Output', v: '3min reel + press' }], big: true },
];

export const stories = [
  { quote: 'The aerial shot of me walking down the aisle on the beach with the Pacific behind me… my mom cried three times watching it. Worth every cent and more.', name: 'Daniela R.', city: 'Chesterman Beach, Tofino', avatar: 'DR', project: 'PROJECT: 6h coverage · sunset ceremony · edit with original music · 47 guests from Mexico.' },
  { quote: 'A clip where the camera follows my descent and opens to a wide of the forest hit 34K views in a week. Two sponsors reached out that month.', name: 'Jake M.', city: 'Victoria, BC', avatar: 'JM', project: 'PROJECT: 3h session · 2 Hartland locations · Reels + Shorts edit.' },
  { quote: 'I needed orthophotos and a 3D model of a 4-hectare property for investors. Delivered in 48 hours. The project is funded. Done.', name: 'Marcus T.', city: 'Coastal Developments, Nanaimo', avatar: 'MT', project: 'PROJECT: Photogrammetry · 2 flights 45min · GeoTIFF + OBJ + 90s video.' },
  { quote: "We'd been a secret for 15 years. A 2-minute video brought in more bookings in 3 weeks than all our marketing the year before.", name: 'Sandra & Will K.', city: 'Cougar Creek Lodge', avatar: 'SK', project: 'PROJECT: Full day · 6 locations · narrated edit · web + social.' },
  { quote: 'The group photos from above, with the whole family looking up… impossible to do any other way. My son graduated in medicine and it was perfect.', name: 'Patricia L.', city: 'Victoria, BC', avatar: 'PL', project: 'PROJECT: UVic ceremony + 90min family session · 23 people coordinated.' },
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

export const areaPins = [
  { x: 150, y: 305, label: 'Victoria', lx: 162, ly: 308 },
  { x: 120, y: 250, label: 'Duncan', lx: 132, ly: 253 },
  { x: 160, y: 180, label: 'Nanaimo', lx: 172, ly: 183 },
  { x: 110, y: 120, label: 'Campbell R.', lx: 122, ly: 123 },
  { x: 95, y: 60, label: 'Port Hardy', lx: 107, ly: 63 },
];
