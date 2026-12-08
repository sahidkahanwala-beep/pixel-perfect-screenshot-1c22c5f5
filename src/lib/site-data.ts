const CDN = "https://cdn.jsdelivr.net/gh/sahidkahanwala-beep/pixel-perfect-screenshot-1c22c5f5@main/public";

export const LOGO = `${CDN}/LOGO.png`;
export const PHONE = "07391 549562";
export const PHONE_HREF = "tel:+447391549562";
export const EMAIL = "tgmgroundworks96@gmail.com";
export const WHATSAPP = "https://wa.me/447391549562";

export type Img = { src: string; alt: string };

export const IMG = {
  t01: { src: `${CDN}/t-01.jpg`, alt: "Raised porcelain terrace with rendered retaining walls and step lights" },
  t02: { src: `${CDN}/t-02.jpg`, alt: "L-shaped seating wall with slate copings beside a porcelain terrace" },
  t03: { src: `${CDN}/t-03.jpg`, alt: "Outdoor kitchen under a timber gazebo on a porcelain patio" },
  t04: { src: `${CDN}/t-04.jpg`, alt: "Porcelain steps leading down from the terrace to the lawn" },
  tier01: { src: `${CDN}/tier-01.jpg`, alt: "Composite decking terraces built into a sloping garden" },
  tier02: { src: `${CDN}/tier-02.jpg`, alt: "Black timber retaining walls with artificial lawn between levels" },
  tier03: { src: `${CDN}/tier-03.jpg`, alt: "Planted gravel bank beside tiered decking and steps" },
  roomBefore: { src: `${CDN}/room-before.jpg`, alt: "Overgrown garden corner before clearing" },
  room01: { src: `${CDN}/room-01.jpg`, alt: "Timber garden room on a new level base" },
  room02: { src: `${CDN}/room-02.jpg`, alt: "Covered area beside the new timber garden room" },
  fenceBefore: { src: `${CDN}/fence-before.jpg`, alt: "Field boundary before new fencing" },
  fenceAfter: { src: `${CDN}/fence-after.jpg`, alt: "Post-and-rail paddock fencing with stock netting and five-bar gate" },
  path01: { src: `${CDN}/path-01.jpg`, alt: "Light porcelain garden path edged cleanly to the borders" },
} satisfies Record<string, Img>;

export type CaseStudy = {
  tag: string; title: string; story: string; facts: string[]; images: Img[];
  beforeAfter?: { before: Img; after: Img };
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    tag: "[ 01 ] Patios & outdoor living", title: "The Terrace House",
    story: "A raised porcelain terrace now runs across the back of this large family home. Rendered retaining walls carry low-level step lights, and porcelain steps fall away to the lawn. A built-in L-shaped seating wall with slate copings frames the space, with an outdoor kitchen sheltered under a timber gazebo, a stepping-stone path and contemporary slatted screening.",
    facts: ["Raised porcelain terrace", "Rendered retaining walls & step lights", "Seating wall with slate copings", "Outdoor kitchen under timber gazebo", "Slatted screening"],
    images: [IMG.t01, IMG.t02, IMG.t03, IMG.t04],
  },
  {
    tag: "[ 02 ] Decking & retaining", title: "The Tiered Garden",
    story: "A steep, sloping garden that couldn't be used is now a series of usable levels. Composite decking terraces step down the slope with built-in steps, held by black timber retaining walls, with an artificial lawn and a planted gravel bank to soften the edges.",
    facts: ["Composite decking terraces", "Built-in steps", "Black timber retaining walls", "Artificial lawn", "Planted gravel bank"],
    images: [IMG.tier01, IMG.tier02, IMG.tier03],
  },
  {
    tag: "[ 03 ] Garden buildings", title: "The Garden Room",
    story: "An overgrown corner was cleared back and levelled, then a new base laid to take a timber garden room and covered seating area. A forgotten part of the garden became the one everybody uses.",
    facts: ["Site clearance", "Levelling & new base", "Timber garden room", "Covered area"],
    images: [IMG.room01, IMG.room02, IMG.roomBefore],
    beforeAfter: { before: IMG.roomBefore, after: IMG.room01 },
  },
  {
    tag: "[ 04 ] Fencing", title: "Paddock Fencing",
    story: "A long run of post-and-rail fencing with stock netting, finished with a five-bar field gate and a matching pedestrian gate. Straight lines, solid posts and a boundary built for livestock.",
    facts: ["Post-and-rail fencing", "Stock netting", "Five-bar field gate", "Matching pedestrian gate"],
    images: [IMG.fenceAfter, IMG.fenceBefore],
    beforeAfter: { before: IMG.fenceBefore, after: IMG.fenceAfter },
  },
  {
    tag: "[ 05 ] Hard landscaping", title: "Porcelain Garden Path",
    story: "A new light porcelain path laid through an established garden, edged cleanly to the borders so the planting sits right up to it. Simple, precise and built to last.",
    facts: ["Light porcelain paving", "Clean border edging", "Laid through existing garden"],
    images: [IMG.path01],
  },
];

export const SERVICES = [
  { title: "Porcelain & Stone Patios", line: "Precision-laid patios on properly prepared bases.", bullets: ["Porcelain, sandstone & slate", "Sub-base & drainage falls", "Steps, copings & edging"], img: IMG.t04 },
  { title: "Outdoor Living & Pergolas", line: "Spaces built for long evenings outside.", bullets: ["Timber gazebos & pergolas", "Outdoor kitchens", "Seating walls & lighting"], img: IMG.t03 },
  { title: "Decking & Retaining Walls", line: "Turning slopes into usable levels.", bullets: ["Composite & timber decking", "Timber & rendered retaining", "Built-in steps"], img: IMG.tier01 },
  { title: "Fencing & Gates", line: "Boundaries that stay straight.", bullets: ["Slatted & panel fencing", "Post-and-rail & stock netting", "Field & pedestrian gates"], img: IMG.fenceAfter },
  { title: "Garden Buildings & Bases", line: "Solid foundations for rooms and sheds.", bullets: ["Site clearance & levelling", "Concrete & slab bases", "Garden room installs"], img: IMG.room02 },
  { title: "Groundworks & Drainage", line: "The work underneath that makes it last.", bullets: ["Excavation & muck-away", "Drainage & soakaways", "Paths & hard landscaping"], img: IMG.path01 },
];

export const TOWNS: { name: string; lat: number; lng: number; base?: boolean }[] = [
  { name: "St Asaph", lat: 53.2578, lng: -3.4419, base: true },
  { name: "Rhyl", lat: 53.3193, lng: -3.4916 },
  { name: "Prestatyn", lat: 53.3374, lng: -3.4072 },
  { name: "Denbigh", lat: 53.1844, lng: -3.4180 },
  { name: "Abergele", lat: 53.2847, lng: -3.5822 },
  { name: "Colwyn Bay", lat: 53.2944, lng: -3.7268 },
  { name: "Holywell", lat: 53.2747, lng: -3.2236 },
  { name: "Mold", lat: 53.1680, lng: -3.1416 },
];

export const NAV = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Areas", href: "#areas" },
  { label: "Contact", href: "#quote" },
];
