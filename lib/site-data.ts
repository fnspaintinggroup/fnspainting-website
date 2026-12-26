import {
  Building2,
  Brush,
  Home,
  Layers,
  Paintbrush,
  Sparkles,
  Star,
  Waves,
} from "lucide-react";

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Before / After" },
  { href: "/painting-gallery", label: "Gallery" },
  { href: "/painting-tips", label: "Painting Tips" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export const services = [
  {
    title: "Residential Painting",
    href: "/services/residential-painting",
    galleryHref:
      "/painting-gallery/chatswood-exterior-house-painting#front-facade-wide-view-1",
    icon: Home,
    summary:
      "Neat, durable finishes for Sydney homes, apartments, units, and renovations.",
  },
  {
    title: "Interior Painting",
    href: "/services/interior-painting",
    galleryHref:
      "/painting-gallery/chatswood-kooringa-interior-room-bathroom-painting#bedroom-wall-and-ceiling-painting-1",
    icon: Paintbrush,
    summary:
      "Walls, trims, doors, ceilings, feature walls, and full interior refreshes.",
  },
  {
    title: "Exterior Painting",
    href: "/services/exterior-painting",
    galleryHref:
      "/painting-gallery/carlingford-exterior-house-painting#front-facade-painting-1",
    icon: Brush,
    summary:
      "Weather-conscious preparation and coating for facades, fences, eaves, and decks.",
  },
  {
    title: "Timber Window Painting",
    href: "/services/timber-window-painting",
    galleryHref: "/painting-gallery#timber-window-painting",
    icon: Paintbrush,
    summary:
      "Interior and exterior timber window and frame painting, with careful preparation for the existing coating and frame condition.",
  },
  {
    title: "Strata Painting",
    href: "/services/strata-painting",
    galleryHref:
      "/painting-gallery/dee-why-strata-common-areas#lift-lobby-repaint-1",
    icon: Layers,
    summary:
      "Common areas, lobbies, stairwells, corridors, and planned maintenance painting.",
  },
  {
    title: "Commercial Painting",
    href: "/services/commercial-painting",
    galleryHref:
      "/painting-gallery/silverwater-commercial-painting#commercial-entry-painting-1",
    icon: Building2,
    summary:
      "Professional painting for offices, retail spaces, hospitality venues, and fit-outs.",
  },
  {
    title: "Ceiling Repainting",
    href: "/services/ceiling-repainting",
    galleryHref: "/painting-gallery#mould-damaged-ceiling-restored",
    icon: Sparkles,
    summary:
      "Clean ceiling repaints, stain blocking, patching, and smooth finish restoration.",
  },
  {
    title: "Mould-Damaged Ceiling Restoration",
    href: "/services/ceiling-repainting#mould-damaged-ceiling-restoration",
    galleryHref: "/painting-gallery#bathroom-ceiling-restoration",
    icon: Waves,
    summary:
      "Careful preparation and repainting for ceilings affected by moisture and mould damage.",
  },
];

/** Keeps the approved specialist card directly after Exterior Painting everywhere it appears. */
export function placeTimberWindowPaintingAfterExterior<T extends { title: string }>(
  items: T[],
): T[] {
  const timberWindowServices = items.filter(
    (item) => item.title === "Timber Window Painting",
  );

  if (timberWindowServices.length === 0) {
    return items;
  }

  const remainingServices = items.filter(
    (item) => item.title !== "Timber Window Painting",
  );
  const exteriorIndex = remainingServices.findIndex(
    (item) => item.title === "Exterior Painting",
  );

  if (exteriorIndex < 0) {
    return [...remainingServices, ...timberWindowServices];
  }

  return [
    ...remainingServices.slice(0, exteriorIndex + 1),
    ...timberWindowServices,
    ...remainingServices.slice(exteriorIndex + 1),
  ];
}

export const projects = [
  {
    title: "Interior Repaint",
    location: "Sydney apartment",
    before: "Tired walls, scuffed trims, uneven ceiling colour.",
    after: "Soft neutral walls, crisp trims, brighter rooms.",
  },
  {
    title: "Exterior Refresh",
    location: "Suburban home",
    before: "Weathered facade and faded timber details.",
    after: "Fresh exterior palette with clean, durable finish.",
  },
  {
    title: "Ceiling Restoration",
    location: "Moisture-affected room",
    before: "Stained ceiling with patchy surface damage.",
    after: "Prepared, sealed, and repainted ceiling finish.",
  },
];

export const reviews = [
{
  "name": "Pia R.",
  "context": "Timber windows · Google review excerpt",
  "rating": 5,
  "quote": "Caleb recently painted our old wooden window frames…"
},
{
  "name": "Holly B.",
  "context": "Exterior painting · Google review excerpt",
  "rating": 5,
  "quote": "Fantastic workmanship and quality job recently, painting the exterior of my home."
},
  {
    name: "Verified Customer",
    rating: 5,
    quote:
      "Caleb and his team did a great job for painting my whole house. His team is efficient, professional and reliable. Caleb is easy to communicate. I am very happy with his service and all the work he has done. I highly recommend F&S Painting, thank you Caleb and team.",
  },
  {
    name: "anne nicholson",
    rating: 5,
    quote:
      "This is the second time we have used F&S Painting Services in the past 2 years. First time was for the unit in which we live and second time, just recently, was for a little investment unit. We couldn't be happier with the results. Caleb was a pleasure to deal with. the painting was exceptional with absolutely no mess. He was prompt and efficient and we have absolutely no hesitation in recommending him. Thanks Caleb for the great job!",
  },
  {
    name: "Joanna Santos",
    rating: 5,
    quote:
      "Caleb was an absolute professional. He's work is of very high quality and I highly recommend his service. Will definitely use services again.",
  },
  {
    name: "Kenneth Tse",
    rating: 5,
    quote:
      "I had Caleb and his team come paint my 2 story brick home over several weeks. They painted both inside and outside and did a fantastic job. They were very thorough and detailed in the job and we were very happy with the results. Would highly recommend them for any painting job. We are even getting them to come back again and paint our kitchen cabinets. Thank you Caleb and his team.",
  },
  {
    name: "Won College",
    rating: 5,
    quote:
      "We would like to extend a huge thank you to Caleb and his team for their exceptional service and professionalism during the entire process of painting the interior and exterior of our property. Amazing team filled with genuine people! Throughout the job, the team was always on time, providing constant updates on the process of the job and giving expert advice derived from their extensive experience in the field! Will definitely be calling them up again for any of our future painting jobs!",
  },
  {
    name: "jan churcher",
    rating: 5,
    quote:
      "Efficient, professional thorough service. They arrived promptly, did a great job and cleaned up very well. Excellent job",
  },
];

export const tips = [
  {
    slug: "apartment-painting-cost-chatswood",
    title: "How Much Does Apartment Painting Cost in Chatswood?",
    excerpt:
      "2026 apartment painting ranges, scope, preparation, access, strata rules and a real Chatswood example.",
    readTime: "7 min read",
  },
  {
    slug: "house-painting-cost-sydney",
    title: "How Much Does House Painting Cost in Sydney? (2026 Guide)",
    excerpt:
      "2026 interior price ranges, a real Willoughby cost example, quote inclusions, timing, and preparation advice.",
    readTime: "11 min read",
  },
  {
    slug: "best-paint-finish-interior-walls-sydney",
    title: "Best Paint Finish for Interior Walls in Sydney Homes",
    excerpt:
      "A practical guide to choosing matte, low sheen, or washable finishes for interior walls.",
    readTime: "3 min read",
  },
  {
    slug: "fix-mould-damaged-ceilings-before-painting",
    title: "How to Fix Mould-Damaged Ceilings Before Painting",
    excerpt:
      "What should happen before repainting a mould-affected ceiling and why moisture must be resolved first.",
    readTime: "5 min read",
  },
];

export const serviceAreas = [
  "Chatswood",
  "Eastern Suburbs",
  "Greater Western Sydney",
  "Hills District",
  "Central West",
  "Inner West",
  "Northern Beaches",
  "North Shore",
  "Southern Sydney",
  "St George",
  "South-eastern Sydney",
  "South-western Sydney",
  "Ashfield",
  "Auburn",
  "Bankstown",
  "Baulkham Hills",
  "Blacktown",
  "Botany Bay",
  "Burwood",
  "Camden",
  "Campbelltown",
  "Canada Bay",
  "Canterbury",
  "Fairfield",
  "Holroyd",
  "Hornsby",
  "Hunter's Hill",
  "Hurstville",
  "Kogarah",
  "Ku-ring-gai",
  "Lane Cove",
  "Leichhardt",
  "Liverpool",
  "Manly",
  "Marrickville",
  "Mona Vale",
  "Mosman",
  "North Sydney",
  "Parramatta",
  "Penrith",
  "Pittwater",
  "Randwick",
  "Rockdale",
  "Ryde",
  "Strathfield",
  "Sutherland",
  "City of Sydney",
  "Warringah",
  "Waverley",
  "Willoughby",
  "Woollahra",
  "Balmain",
  "Beverly Hills",
  "Bondi",
  "Carlingford",
  "Castle Hill",
  "Cronulla",
  "Crows Nest",
  "Dee Why",
  "Double Bay",
  "Drummoyne",
  "Epping",
  "Five Dock",
  "Gladesville",
  "Glebe",
  "Gordon",
  "Granville",
  "Greenacre",
  "Guildford",
  "Homebush",
  "Hornsby Heights",
  "Kellyville",
  "Kingsford",
  "Lane Cove West",
  "Lidcombe",
  "Maroubra",
  "Mascot",
  "Merrylands",
  "Neutral Bay",
  "Newtown",
  "North Ryde",
  "Paddington",
  "Panania",
  "Petersham",
  "Potts Point",
  "Pyrmont",
  "Redfern",
  "Roseville",
  "Rozelle",
  "Silverwater",
  "Stanmore",
  "Summer Hill",
  "Surry Hills",
  "Thornleigh",
  "Ultimo",
  "Waterloo",
  "West Pennant Hills",
  "Zetland",
];

export const starIcon = Star;
