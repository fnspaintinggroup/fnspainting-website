export type GalleryCategory =
  | "Interior Painting"
  | "Exterior Painting"
  | "Ceiling Restoration"
  | "Commercial Painting"
  | "Strata Painting";

export type GalleryImage = {
  title: string;
  category: GalleryCategory;
  image: string;
  alt: string;
  caption: string;
  suburb?: string;
  collectionSlug?: string;
  projectSlug?: string;
  photoCount?: number;
};

export type GalleryCollectionImage = {
  aspectRatio?: string;
  title: string;
  image: string;
  alt: string;
  caption: string;
};

export type GalleryCollectionSection = {
  eyebrow: string;
  title: string;
  summary?: string;
  imageTitles: string[];
};

export type GalleryCollection = {
  slug: string;
  title: string;
  category: GalleryCategory;
  suburb: string;
  summary: string;
  coverImage: string;
  coverAlt: string;
  completionDate?: string;
  // Date of a substantive gallery edit, separate from the job completion date.
  contentUpdatedDate?: string;
  projectSlug?: string;
  galleryCardTitle?: string;
  sections?: GalleryCollectionSection[];
  relatedLinks?: {
    label: string;
    href: string;
  }[];
  // Caleb confirmed these pictured windows are sash windows on 2026-09-14.
  // This supports painting evidence only; it does not imply repair, replacement, or restoration work.
  sashWindowEvidence?: {
    description: string;
    imageTitles: string[];
  };
  images: GalleryCollectionImage[];
};

export const galleryCategories: GalleryCategory[] = [
  "Interior Painting",
  "Exterior Painting",
  "Ceiling Restoration",
  "Commercial Painting",
  "Strata Painting",
];

export const galleryImages: GalleryImage[] = [
{
  "title": "East Lindfield Interior Repaint",
  "category": "Interior Painting",
  "suburb": "East Lindfield, NSW",
  "image": "/images/projects/east-lindfield/interior-finish-1.webp",
  "alt": "Open living area",
  "caption": "Compare the living and dining area, built-in shelving and bedroom before and after repainting. The finished gallery follows the rooms through to the halls and bathrooms.",
  "collectionSlug": "east-lindfield-interior-painting",
  "projectSlug": "east-lindfield-interior-painting",
  "photoCount": 28
},
{
  "title": "East Lindfield Exterior Walls and Gable",
  "category": "Exterior Painting",
  "suburb": "East Lindfield, NSW",
  "image": "/images/projects/east-lindfield/exterior-finish-14.webp",
  "alt": "Rear gable and exterior stairs",
  "caption": "See the brickwork beside the steps and the rear gable before and after painting. The gallery also shows the window surrounds, eaves, downpipes and materials used on site.",
  "collectionSlug": "east-lindfield-exterior-painting",
  "projectSlug": "east-lindfield-exterior-painting",
  "photoCount": 23
},
{
  "title": "East Lindfield Garage Repaint",
  "category": "Exterior Painting",
  "suburb": "East Lindfield, NSW",
  "image": "/images/projects/east-lindfield/garage-finish-1.webp",
  "alt": "Finished walls and glass block window",
  "caption": "The glass block window marks the same wall in both views. We applied Emer-Proof Vapour Control to most of the garage interior and the lower sections of the exterior.",
  "collectionSlug": "east-lindfield-garage-painting",
  "projectSlug": "east-lindfield-garage-painting",
  "photoCount": 4
},
{
  "title": "Cromer Interior Wall Repaint",
  "category": "Interior Painting",
  "image": "/images/projects/cromer-interior-gallery-01.webp",
  "alt": "Repainted living room walls beside the staircase in Cromer",
  "caption": "Ten photographs of an interior wall repaint in Cromer, showing bedrooms, living and dining areas, the upper landing and stairwell.",
  "suburb": "Cromer, NSW",
  "collectionSlug": "cromer-interior-wall-repaint",
  "projectSlug": "cromer-interior-wall-repaint",
  "photoCount": 10
},
  {
    "title": "Chatswood Apartment Interior Painting",
    "category": "Interior Painting",
    "image": "/images/projects/chatswood-apartment-interior-2292.webp",
    "alt": "Chatswood apartment bedroom walls, ceiling and cornices after repainting",
    "caption": "Six selected photographs of interior painting in a Chatswood apartment, showing bedroom, hallway, dining, laundry and living-area walls, ceilings and trim. Furniture and protective coverings remain in place in some views.",
    "suburb": "Chatswood, NSW",
    "collectionSlug": "chatswood-apartment-interior-painting-2026",
    "photoCount": 6
  },
  {
    "title": "Chatswood Exterior Painting – Rendered Walls and Trim",
    "category": "Exterior Painting",
    "image": "/images/projects/chatswood-rendered-2691.jpg",
    "alt": "Front elevation showing the gable, entry and exterior painting work.",
    "caption": "Seven selected photographs of a Chatswood exterior repaint, including window trim preparation, eaves, rendered walls, downpipes and front and side elevation details.",
    "suburb": "Chatswood, NSW",
    "collectionSlug": "chatswood-rendered-exterior-repaint",
    "projectSlug": "chatswood-rendered-exterior-repaint",
    "photoCount": 7
  },
  {
    "title": "Forestville Weatherboard Exterior Painting",
    "category": "Exterior Painting",
    "image": "/images/projects/forestville-weatherboard-2546.jpg",
    "alt": "Overview of the exterior repaint with the F&S work vehicle on site.",
    "caption": "Nine selected photographs from a Forestville exterior repaint, showing coating work in progress, weatherboard detail, trim, the gable and covered outdoor areas.",
    "suburb": "Forestville, NSW",
    "collectionSlug": "forestville-weatherboard-exterior-painting",
    "projectSlug": "forestville-weatherboard-exterior-painting",
    "photoCount": 9
  },
  {
    title: "Fence Painting – North Willoughby, Sydney",
    category: "Exterior Painting",
    image: "/images/projects/north-willoughby-fence-after-1.jpg",
    alt: "Finished timber fence in Monument in North Willoughby",
    caption:
      "A North Willoughby timber fence shown before painting, during the work, and in three finished views.",
    suburb: "North Willoughby, NSW",
    collectionSlug: "north-willoughby-fence-painting",
    projectSlug: "north-willoughby-fence-painting",
    photoCount: 3,
  },
  {
    title: "Blakehurst Front Fence and Retaining Wall Painting",
    category: "Exterior Painting",
    image: "/images/projects/blakehurst-front-fence-after-street-fence-2035.jpg",
    alt: "Blakehurst front concrete fence after repainting",
    caption:
      "Before and after photos of the front concrete fence and selected retaining-wall section at a Blakehurst property.",
    suburb: "Blakehurst, NSW",
    collectionSlug: "blakehurst-front-fence-retaining-wall-painting",
    projectSlug: "blakehurst-front-fence-retaining-wall-painting",
    photoCount: 15,
  },
  {
    title: "Willoughby Ceiling Restoration and Interior Finish",
    category: "Ceiling Restoration",
    image: "/images/projects/willoughby-office-ceiling-finish-3.jpg",
    alt: "Willoughby open-plan interior with restored and freshly painted ceilings",
    caption:
      "A location gallery showing ceiling restoration, careful interior protection, and completed ceiling finishes in a Willoughby home.",
    suburb: "Willoughby, NSW",
    collectionSlug: "willoughby-ceiling-restoration-interior-finish",
    photoCount: 4,
  },
  {
    title: "Mona Vale Heritage Interior Painting",
    category: "Interior Painting",
    image: "/images/projects/mona-vale-heritage-gallery-09.png",
    alt: "Mona Vale heritage rooms after professional interior painting by F&S Painting",
    caption:
      "A location gallery showing careful interior painting across a Mona Vale heritage home's formal rooms, hallway, bedroom, and attic spaces.",
    suburb: "Mona Vale, NSW",
    collectionSlug: "mona-vale-heritage-interior-painting",
    photoCount: 12,
  },
  {
    title: "Parramatta Medical Centre Interior Painting",
    category: "Commercial Painting",
    image: "/images/projects/parramatta-medical-centre-reception.jpg",
    alt: "Parramatta Medical Centre reception area after commercial interior painting by F&S Painting",
    caption:
      "A location gallery showing clean commercial finishes across reception, waiting, treatment, and office areas.",
    suburb: "Parramatta, NSW",
    collectionSlug: "parramatta-medical-centre",
    photoCount: 5,
  },
  {
    title: "Marrickville Salon Interior Painting",
    category: "Commercial Painting",
    image: "/images/projects/marrickville-salon-feature-wall-finish.jpg",
    alt: "Marrickville salon feature wall and ceiling after commercial interior painting",
    caption:
      "A location gallery showing feature wall, ceiling, wash station, reception, counter, and shopfront painting for a Marrickville salon.",
    suburb: "Marrickville, NSW",
    collectionSlug: "marrickville-salon-interior-painting",
    photoCount: 5,
  },
  {
    title: "Balgowlah Heights Interior Painting",
    category: "Interior Painting",
    image: "/images/projects/balgowlah-heights-hallway-stairs.jpg",
    alt: "Balgowlah Heights home hallway and stair area after interior painting by F&S Painting",
    caption:
      "A location gallery showing bright interior wall, stairwell, living room, upper-level, and garage wall finishes.",
    suburb: "Balgowlah Heights, NSW",
    collectionSlug: "balgowlah-heights-interior",
    photoCount: 8,
  },
  {
    title: "North Bridge Interior Painting",
    category: "Interior Painting",
    image: "/images/projects/north-bridge-dining-feature-wall-finish.jpg",
    alt: "North Bridge home dining and living area after professional interior painting by F&S Painting",
    caption:
      "A location gallery showing interior painting finishes across living, kitchen, bedroom, bathroom, stairwell, door, and detail areas.",
    suburb: "North Bridge, NSW",
    collectionSlug: "north-bridge-interior",
    photoCount: 10,
  },
  {
    title: "North Ryde Interior House Repaint",
    category: "Interior Painting",
    image: "/images/projects/north-ryde-corner-wall-finish.jpg",
    alt: "North Ryde corner wall and ceiling line after professional interior repainting by F&S Painting",
    caption:
      "A location gallery showing North Ryde interior painting finishes across walls, ceiling lines, stairwell, hallway, bedrooms, and landing areas.",
    suburb: "North Ryde, NSW",
    collectionSlug: "north-ryde-interior-house-repaint",
    photoCount: 10,
  },
  {
    title: "Willoughby Interior Wall Repaint",
    category: "Interior Painting",
    image: "/images/projects/willoughby-hallway-wall-finish.jpg",
    alt: "Willoughby hallway and interior walls after repainting by F&S Painting",
    caption:
      "A Willoughby interior wall repaint gallery showing preparation and clean painting finishes completed on 15 May 2024.",
    suburb: "Willoughby, NSW",
    collectionSlug: "willoughby-interior-wall-repaint",
    photoCount: 5,
  },
  {
    title: "Carlingford Exterior House Painting",
    category: "Exterior Painting",
    image: "/images/projects/carlingford-front-driveway-finish.jpg",
    alt: "Carlingford house exterior after professional repainting by F&S Painting",
    caption:
      "A location gallery showing exterior painting finishes across the facade, trims, entry, side walls, patio, and driveway areas.",
    suburb: "Carlingford, NSW",
    collectionSlug: "carlingford-exterior-house-painting",
    photoCount: 11,
  },
  {
    title: "Exterior House Front Refresh",
    category: "Exterior Painting",
    image: "/images/projects/exterior-house-main-after.jpg",
    alt: "Front of a Sydney house after exterior repainting with fresh trim and facade finishes",
    caption:
      "A location gallery showing Earlwood exterior painting finishes across the front facade, side walls, verandah, entry, garage, and outbuilding areas.",
    suburb: "Earlwood, NSW",
    collectionSlug: "earlwood-exterior-house-refresh",
    photoCount: 14,
  },
  {
    title: "North Willoughby Exterior House Painting",
    category: "Exterior Painting",
    image: "/images/projects/exterior-facade-after.jpg",
    alt: "North Willoughby exterior house after repainting by F&S Painting",
    caption:
      "North Willoughby exterior house painting across the facade, front entry, walls, eaves, trim, windows, porch, and verandah details.",
    suburb: "North Willoughby, NSW",
    collectionSlug: "north-willoughby-exterior-facade-trim",
    photoCount: 7,
  },
  {
    title: "North Willoughby Exterior House Repaint",
    category: "Exterior Painting",
    image: "/images/projects/north-willoughby-exterior-house-repaint-after.jpg",
    alt: "North Willoughby house exterior after repainting by F&S Painting",
    caption:
      "North Willoughby exterior facade, trim, windows, eaves, verandah, and side-wall finishes.",
    suburb: "North Willoughby, NSW",
    collectionSlug: "north-willoughby-exterior-house-repaint-gallery",
    photoCount: 10,
  },
  {
    title: "Mould-Damaged Ceiling Restored",
    category: "Ceiling Restoration",
    image: "/images/projects/mould-ceiling-case-1-after.jpg",
    alt: "Clean restored ceiling after mould-damaged ceiling repainting in a Sydney property",
    caption:
      "Ceiling sealed, prepared, and repainted for a smooth clean result.",
    suburb: "Chatswood, NSW",
    projectSlug: "mould-damaged-ceiling-restoration-sydney",
  },
  {
    title: "Bathroom Ceiling Restoration",
    category: "Ceiling Restoration",
    image: "/images/projects/mould-ceiling-case-2-after.jpg",
    alt: "Bathroom ceiling restored with a smooth clean repaint after mould damage",
    caption:
      "Moisture-affected bathroom ceiling restored with a fresh coating system.",
    suburb: "Willoughby, NSW",
    projectSlug: "bathroom-ceiling-mould-peeling-paint-restoration",
  },
  {
    title: "Chatswood West Bathroom Ceiling Peeling Restoration",
    category: "Ceiling Restoration",
    image: "/images/projects/chatswood-west-ceiling-restoration-after-card.png",
    alt: "Bathroom ceiling after peeling paint and moisture-damage restoration in Chatswood West",
    caption:
      "Peeling and moisture-affected ceiling areas prepared, sealed, and repainted for a clean finish.",
    suburb: "Chatswood West, NSW",
    projectSlug: "bathroom-ceiling-peeling-restoration-by-painting",
  },
  {
    title: "Roseville Ornate Ceiling Restoration",
    category: "Ceiling Restoration",
    image: "/images/projects/roseville-ornate-ceiling-after.jpg",
    alt: "Roseville ornate ceiling after peeling paint restoration and repainting",
    caption:
      "Decorative ceiling details repaired, prepared, and repainted while preserving the original character.",
    suburb: "Roseville, NSW",
    projectSlug: "roseville-ornate-ceiling-restoration",
  },
  {
    title: "Artarmon Commercial Reception Painting",
    category: "Commercial Painting",
    image: "/images/projects/commercial-reception-after.jpg",
    alt: "Artarmon commercial office reception area after fresh interior repainting",
    caption:
      "Professional reception repaint for a cleaner first impression in an Artarmon office.",
    suburb: "Artarmon, NSW",
    collectionSlug: "chatswood-commercial-reception-finish",
    photoCount: 6,
  },
  {
    title: "Chatswood Exterior House Painting",
    category: "Exterior Painting",
    image: "/images/projects/chatswood-exterior-front-facade-wide.jpg",
    alt: "Chatswood brick house exterior with refreshed trims and facade details after painting",
    caption:
      "A location gallery showing exterior painting finishes across the entry door, verandah posts, gables, rear facade, garage side, roofline details, and surrounding outdoor areas.",
    suburb: "Chatswood, NSW",
    collectionSlug: "chatswood-exterior-house-painting",
    photoCount: 13,
  },
  {
    title: "Chatswood Timber Window Repair & Painting",
    category: "Exterior Painting",
    image: "/images/projects/chatswood-timber-window-1850.jpg",
    alt: "Completed white timber windows after repair preparation and exterior painting in Chatswood",
    caption:
      "A 14-photo Chatswood record covering two localised timber repair sequences and completed window painting across varied window forms.",
    suburb: "Chatswood, NSW",
    collectionSlug: "chatswood-timber-window-repair-painting",
    photoCount: 14,
  },
  {
    title: "Blakehurst Interior House Painting",
    category: "Interior Painting",
    image: "/images/projects/blakehurst-stairwell-chandelier.jpg",
    alt: "Blakehurst stairwell and chandelier after interior painting",
    caption:
      "A location gallery showing dining, stairwell, entry, and living-area interior finishes in a Blakehurst home.",
    suburb: "Blakehurst, NSW",
    collectionSlug: "blakehurst-interior-house-painting",
    photoCount: 4,
  },
  {
    title: "Silverwater Commercial Painting",
    category: "Commercial Painting",
    image: "/images/projects/silverwater-commercial-entry-finish.jpg",
    alt: "Silverwater commercial exterior painting finish with F&S Painting service van",
    caption:
      "A location gallery showing commercial exterior painting finishes across warehouse cladding, brickwork, entry, roller door, and awning areas.",
    suburb: "Silverwater, NSW",
    collectionSlug: "silverwater-commercial-painting",
    photoCount: 6,
  },
  {
    title: "Wetherill Park Commercial Painting",
    category: "Commercial Painting",
    image: "/images/projects/wetherill-park-commercial-front-entry-finish.jpg",
    alt: "Wetherill Park commercial building exterior after professional painting by F&S Painting",
    caption:
      "A location gallery showing Wetherill Park commercial exterior painting finishes across facade, entry, roller door, side wall, and driveway areas completed on 30 November 2018.",
    suburb: "Wetherill Park, NSW",
    collectionSlug: "wetherill-park-commercial-painting",
    photoCount: 5,
  },
  {
    title: "Office Room Refresh",
    category: "Commercial Painting",
    image: "/images/projects/interior-office-room-after.jpg",
    alt: "Office room after clean interior painting refresh",
    caption:
      "A location gallery showing meeting room, waiting area, reception, corridor, and office finishes in a Chatswood commercial space.",
    suburb: "Chatswood, NSW",
    collectionSlug: "chatswood-office-room-refresh",
    photoCount: 7,
  },
  {
    title: "Chatswood Apartment Interior Repaint",
    category: "Interior Painting",
    image: "/images/projects/chatswood-apartment-hallway-wardrobe-finish.webp",
    alt: "Chatswood apartment hallway and wardrobe after interior repainting by F&S Painting",
    caption:
      "A real Chatswood apartment repaint showing careful protection, preparation, and completed wall, ceiling, bedroom, bathroom, hallway, window, and wardrobe finishes.",
    suburb: "Chatswood, NSW",
    collectionSlug: "chatswood-apartment-interior-repaint",
    photoCount: 10,
  },
  {
    title: "Chatswood Exterior Gable and Trim Repaint",
    category: "Exterior Painting",
    image: "/images/projects/chatswood-blakesley-exterior-front-facade.jpg",
    alt: "Chatswood brick home exterior after gable and trim repainting by F&S Painting",
    caption:
      "A location gallery showing Chatswood exterior gable, fascia, roofline, and trim painting completed on 22 July 2025.",
    suburb: "Chatswood, NSW",
    collectionSlug: "chatswood-exterior-gable-trim-repaint",
    photoCount: 3,
  },
  {
    title: "Chatswood Interior Room and Bathroom Painting",
    category: "Interior Painting",
    image: "/images/projects/chatswood-kooringa-bedroom-finish-1.jpg",
    alt: "Chatswood bedroom after interior wall and ceiling painting by F&S Painting",
    caption:
      "A location gallery showing Chatswood bedroom wall, ceiling, and bathroom ceiling painting completed on 25 September 2025.",
    suburb: "Chatswood, NSW",
    collectionSlug: "chatswood-kooringa-interior-room-bathroom-painting",
    photoCount: 3,
  },
  {
    title: "Lindfield Exterior Window and Trim Repaint",
    category: "Exterior Painting",
    image: "/images/projects/lindfield-door-trim-finish.jpg",
    alt: "Lindfield exterior door and trim after repainting by F&S Painting",
    caption:
      "A location gallery showing Lindfield exterior window, door, trim, verandah, and rear wall painting finishes.",
    suburb: "Lindfield, NSW",
    collectionSlug: "lindfield-exterior-window-trim-repaint",
    photoCount: 4,
  },
  {
    title: "East Lindfield Exterior House Repaint",
    category: "Exterior Painting",
    image: "/images/projects/east-lindfield-exterior-front-facade-finish.jpg",
    alt: "East Lindfield house exterior after professional repainting by F&S Painting",
    caption:
      "A location gallery showing East Lindfield exterior house painting finishes across facade, verandah, balcony, side walls, roofline, gutters, trims, and outbuilding areas completed on 5 December 2025.",
    suburb: "East Lindfield, NSW",
    collectionSlug: "east-lindfield-exterior-house-repaint",
    photoCount: 15,
  },
  {
    title: "Newington Exterior House Repaint",
    category: "Exterior Painting",
    image: "/images/projects/newington-front-side-facade-finish.jpg",
    alt: "Newington side facade after exterior repainting by F&S Painting",
    caption:
      "A location gallery showing Newington exterior house painting finishes across rear walls, patio areas, side elevations, boundary walls, and trim details.",
    suburb: "Newington, NSW",
    collectionSlug: "newington-exterior-house-repaint",
    photoCount: 8,
  },
  {
    title: "Newington Interior Repaint",
    category: "Interior Painting",
    image: "/images/projects/newington-interior-window-finish.jpg",
    alt: "Newington window wall and trim after professional interior repainting by F&S Painting",
    caption:
      "A location gallery showing Newington interior painting finishes across living, dining, kitchen, window, and bedroom areas completed on 5 November 2018.",
    suburb: "Newington, NSW",
    collectionSlug: "newington-interior-repaint",
    photoCount: 4,
  },
  {
    title: "Dee Why Strata Common Area Repaint",
    category: "Strata Painting",
    image: "/images/projects/dee-why-strata-lift-lobby-work-1.jpg",
    alt: "Dee Why strata common area and lift lobby during repainting by F&S Painting",
    caption:
      "A location gallery showing Dee Why strata lift lobby, corridor, common area, wall, ceiling, and trim finishes.",
    suburb: "Dee Why, NSW",
    collectionSlug: "dee-why-strata-common-areas",
    photoCount: 5,
  },
  {
    title: "Dee Why Monash Parade Strata Painting",
    category: "Strata Painting",
    image: "/images/projects/dee-why-monash-strata-rear-balcony.jpg",
    alt: "Dee Why Monash Parade strata balcony exterior after painting work by F&S Painting",
    caption:
      "A location gallery showing Dee Why strata exterior balcony, fascia, access, and facade painting details.",
    suburb: "Dee Why, NSW",
    collectionSlug: "dee-why-monash-parade-strata-painting",
    photoCount: 5,
  },
  {
    title: "Narwee Strata Common Area Painting",
    category: "Strata Painting",
    image: "/images/projects/narwee-strata-main-front-view.jpg",
    alt: "Narwee strata building exterior after common area painting refresh",
    caption:
      "A location gallery showing Narwee strata exterior walls, balconies, soffits, garage areas, paths, and shared entry finishes.",
    suburb: "Narwee, NSW",
    collectionSlug: "narwee-strata-common-areas",
    photoCount: 22,
  },
];

const featuredGalleryTitles = [
  "Carlingford Exterior House Painting",
  "North Bridge Interior Painting",
  "Silverwater Commercial Painting",
  "Dee Why Strata Common Area Repaint",
  "Dee Why Monash Parade Strata Painting",
  "Narwee Strata Common Area Painting",
  "Chatswood Exterior House Painting",
  "East Lindfield Exterior House Repaint",
];

export const featuredGalleryImages = featuredGalleryTitles
  .map((title) => galleryImages.find((item) => item.title === title))
  .filter((item): item is GalleryImage => Boolean(item));

export const galleryCollections: GalleryCollection[] = [
{
  "slug": "east-lindfield-interior-painting",
  "title": "East Lindfield Interior Repaint",
  "category": "Interior Painting",
  "suburb": "East Lindfield, NSW",
  "summary": "Compare the living and dining area, built-in shelving and bedroom before and after repainting. The finished gallery follows the rooms through to the halls and bathrooms.",
  "coverImage": "/images/projects/east-lindfield/interior-finish-1.webp",
  "coverAlt": "Open living area",
  "projectSlug": "east-lindfield-interior-painting",
  "relatedLinks": [
    {
      "label": "Painting services in Lindfield",
      "href": "/painters-lindfield"
    },
    {
      "label": "East Lindfield Exterior Walls and Gable",
      "href": "/projects/east-lindfield-exterior-painting"
    },
    {
      "label": "East Lindfield Garage Repaint",
      "href": "/projects/east-lindfield-garage-painting"
    }
  ],
  "images": [
    {
      "image": "/images/projects/east-lindfield/interior-finish-1.webp",
      "alt": "Open living area",
      "aspectRatio": "1280 / 960",
      "title": "Open living area",
      "caption": "East Lindfield • Interior • 1 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-2.webp",
      "alt": "Kitchen island and windows",
      "aspectRatio": "1280 / 960",
      "title": "Kitchen island and windows",
      "caption": "East Lindfield • Interior • 2 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-3.webp",
      "alt": "Pendant lights above the kitchen bench",
      "aspectRatio": "1280 / 960",
      "title": "Pendant lights above the kitchen bench",
      "caption": "East Lindfield • Interior • 3 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-4.webp",
      "alt": "Bedroom with white shutters",
      "aspectRatio": "1280 / 960",
      "title": "Bedroom with white shutters",
      "caption": "East Lindfield • Interior • 4 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-5.webp",
      "alt": "Shelves and media unit below a skylight",
      "aspectRatio": "1280 / 960",
      "title": "Shelves and media unit below a skylight",
      "caption": "East Lindfield • Interior • 5 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-6.webp",
      "alt": "Bedroom beside a curtained window",
      "aspectRatio": "1280 / 960",
      "title": "Bedroom beside a curtained window",
      "caption": "East Lindfield • Interior • 6 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-7.webp",
      "alt": "Living room and dining table",
      "aspectRatio": "1280 / 960",
      "title": "Living room and dining table",
      "caption": "East Lindfield • Interior • 7 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-8.webp",
      "alt": "Sitting area and doorway",
      "aspectRatio": "1280 / 960",
      "title": "Sitting area and doorway",
      "caption": "East Lindfield • Interior • 8 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-9.webp",
      "alt": "Ceiling and cornice detail",
      "aspectRatio": "1280 / 960",
      "title": "Ceiling and cornice detail",
      "caption": "East Lindfield • Interior • 9 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-10.webp",
      "alt": "Bedroom ceiling and fan",
      "aspectRatio": "1280 / 960",
      "title": "Bedroom ceiling and fan",
      "caption": "East Lindfield • Interior • 10 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-11.webp",
      "alt": "Skylit living room",
      "aspectRatio": "1280 / 960",
      "title": "Skylit living room",
      "caption": "East Lindfield • Interior • 11 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-12.webp",
      "alt": "Study with ceiling fan",
      "aspectRatio": "1280 / 960",
      "title": "Study with ceiling fan",
      "caption": "East Lindfield • Interior • 12 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-13.webp",
      "alt": "Study wall and shelves",
      "aspectRatio": "1280 / 960",
      "title": "Study wall and shelves",
      "caption": "East Lindfield • Interior • 13 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-14.webp",
      "alt": "Bathroom ceiling and shower",
      "aspectRatio": "960 / 1280",
      "title": "Bathroom ceiling and shower",
      "caption": "East Lindfield • Interior • 14 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-15.webp",
      "alt": "Bedroom and adjoining room",
      "aspectRatio": "1280 / 960",
      "title": "Bedroom and adjoining room",
      "caption": "East Lindfield • Interior • 15 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-16.webp",
      "alt": "Sofa and shuttered window",
      "aspectRatio": "1280 / 960",
      "title": "Sofa and shuttered window",
      "caption": "East Lindfield • Interior • 16 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-17.webp",
      "alt": "Glazed doors and curtains",
      "aspectRatio": "1280 / 960",
      "title": "Glazed doors and curtains",
      "caption": "East Lindfield • Interior • 17 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-18.webp",
      "alt": "Door beside bookshelves",
      "aspectRatio": "1280 / 960",
      "title": "Door beside bookshelves",
      "caption": "East Lindfield • Interior • 18 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-19.webp",
      "alt": "Bedroom walls and ceiling",
      "aspectRatio": "1280 / 960",
      "title": "Bedroom walls and ceiling",
      "caption": "East Lindfield • Interior • 19 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-20.webp",
      "alt": "Built-in bedroom cupboards",
      "aspectRatio": "1280 / 960",
      "title": "Built-in bedroom cupboards",
      "caption": "East Lindfield • Interior • 20 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-21.webp",
      "alt": "Hallway with timber steps",
      "aspectRatio": "960 / 1280",
      "title": "Hallway with timber steps",
      "caption": "East Lindfield • Interior • 21 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-22.webp",
      "alt": "Door and hallway trim",
      "aspectRatio": "960 / 1280",
      "title": "Door and hallway trim",
      "caption": "East Lindfield • Interior • 22 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-23.webp",
      "alt": "Skylight above the shower",
      "aspectRatio": "1280 / 960",
      "title": "Skylight above the shower",
      "caption": "East Lindfield • Interior • 23 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-24.webp",
      "alt": "Bathroom window and wall",
      "aspectRatio": "1280 / 960",
      "title": "Bathroom window and wall",
      "caption": "East Lindfield • Interior • 24 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-25.webp",
      "alt": "Small washroom",
      "aspectRatio": "960 / 1280",
      "title": "Small washroom",
      "caption": "East Lindfield • Interior • 25 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-26.webp",
      "alt": "Bedroom and window trim",
      "aspectRatio": "1280 / 960",
      "title": "Bedroom and window trim",
      "caption": "East Lindfield • Interior • 26 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-27.webp",
      "alt": "Long hallway and door frame",
      "aspectRatio": "960 / 1280",
      "title": "Long hallway and door frame",
      "caption": "East Lindfield • Interior • 27 of 28"
    },
    {
      "image": "/images/projects/east-lindfield/interior-finish-28.webp",
      "alt": "Hallway under skylight",
      "aspectRatio": "960 / 1280",
      "title": "Hallway under skylight",
      "caption": "East Lindfield • Interior • 28 of 28"
    }
  ]
},
{
  "slug": "east-lindfield-exterior-painting",
  "title": "East Lindfield Exterior Walls and Gable",
  "category": "Exterior Painting",
  "suburb": "East Lindfield, NSW",
  "summary": "See the brickwork beside the steps and the rear gable before and after painting. The gallery also shows the window surrounds, eaves, downpipes and materials used on site.",
  "coverImage": "/images/projects/east-lindfield/exterior-finish-14.webp",
  "coverAlt": "Rear gable and exterior stairs",
  "projectSlug": "east-lindfield-exterior-painting",
  "relatedLinks": [
    {
      "label": "Painting services in Lindfield",
      "href": "/painters-lindfield"
    },
    {
      "label": "East Lindfield Interior Repaint",
      "href": "/projects/east-lindfield-interior-painting"
    },
    {
      "label": "East Lindfield Garage Repaint",
      "href": "/projects/east-lindfield-garage-painting"
    }
  ],
  "images": [
    {
      "image": "/images/projects/east-lindfield/exterior-finish-1.webp",
      "alt": "Finished side stairway and painted brickwork",
      "aspectRatio": "960 / 1280",
      "title": "Finished side stairway and painted brickwork",
      "caption": "East Lindfield • Exterior • 1 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-2.webp",
      "alt": "Tiled roof and painted gable above the path",
      "aspectRatio": "1280 / 960",
      "title": "Tiled roof and painted gable above the path",
      "caption": "East Lindfield • Exterior • 2 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-3.webp",
      "alt": "Finished gable and window wall from the garden",
      "aspectRatio": "1280 / 960",
      "title": "Finished gable and window wall from the garden",
      "caption": "East Lindfield • Exterior • 3 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-4.webp",
      "alt": "Painted walls facing the courtyard",
      "aspectRatio": "1280 / 960",
      "title": "Painted walls facing the courtyard",
      "caption": "East Lindfield • Exterior • 4 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-5.webp",
      "alt": "Garden view of the finished corner and windows",
      "aspectRatio": "1280 / 960",
      "title": "Garden view of the finished corner and windows",
      "caption": "East Lindfield • Exterior • 5 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-6.webp",
      "alt": "Painted cladding and trim beside the gate",
      "aspectRatio": "1280 / 960",
      "title": "Painted cladding and trim beside the gate",
      "caption": "East Lindfield • Exterior • 6 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-7.webp",
      "alt": "Rear elevation with timber steps",
      "aspectRatio": "1280 / 960",
      "title": "Rear elevation with timber steps",
      "caption": "East Lindfield • Exterior • 7 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-8.webp",
      "alt": "Side wall and window above the path",
      "aspectRatio": "1280 / 960",
      "title": "Side wall and window above the path",
      "caption": "East Lindfield • Exterior • 8 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-9.webp",
      "alt": "Eaves and downpipe at the covered patio",
      "aspectRatio": "1280 / 960",
      "title": "Eaves and downpipe at the covered patio",
      "caption": "East Lindfield • Exterior • 9 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-10.webp",
      "alt": "Courtyard view beneath the painted eaves",
      "aspectRatio": "1280 / 960",
      "title": "Courtyard view beneath the painted eaves",
      "caption": "East Lindfield • Exterior • 10 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-11.webp",
      "alt": "Window trim and adjacent brickwork",
      "aspectRatio": "1280 / 960",
      "title": "Window trim and adjacent brickwork",
      "caption": "East Lindfield • Exterior • 11 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-12.webp",
      "alt": "Painted soffit above the side passage",
      "aspectRatio": "960 / 1280",
      "title": "Painted soffit above the side passage",
      "caption": "East Lindfield • Exterior • 12 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-13.webp",
      "alt": "Rear walls viewed from the lawn",
      "aspectRatio": "1280 / 960",
      "title": "Rear walls viewed from the lawn",
      "caption": "East Lindfield • Exterior • 13 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-14.webp",
      "alt": "Rear gable and exterior stairs",
      "aspectRatio": "1280 / 960",
      "title": "Rear gable and exterior stairs",
      "caption": "East Lindfield • Exterior • 14 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-15.webp",
      "alt": "Upper balcony and lower terrace",
      "aspectRatio": "1280 / 960",
      "title": "Upper balcony and lower terrace",
      "caption": "East Lindfield • Exterior • 15 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-16.webp",
      "alt": "Garden entrance and paved approach",
      "aspectRatio": "1280 / 960",
      "title": "Garden entrance and paved approach",
      "caption": "East Lindfield • Exterior • 16 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-17.webp",
      "alt": "Garden elevation beside the path",
      "aspectRatio": "1280 / 960",
      "title": "Garden elevation beside the path",
      "caption": "East Lindfield • Exterior • 17 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-18.webp",
      "alt": "Painted planter walls and garden elevation",
      "aspectRatio": "1280 / 960",
      "title": "Painted planter walls and garden elevation",
      "caption": "East Lindfield • Exterior • 18 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-19.webp",
      "alt": "Brickwork along the upper steps",
      "aspectRatio": "960 / 1280",
      "title": "Brickwork along the upper steps",
      "caption": "East Lindfield • Exterior • 19 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-20.webp",
      "alt": "Door trim and painted soffit",
      "aspectRatio": "960 / 1280",
      "title": "Door trim and painted soffit",
      "caption": "East Lindfield • Exterior • 20 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-21.webp",
      "alt": "Covered terrace and glazed doors",
      "aspectRatio": "1280 / 960",
      "title": "Covered terrace and glazed doors",
      "caption": "East Lindfield • Exterior • 21 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-22.webp",
      "alt": "Garage door and painted gable from the driveway",
      "aspectRatio": "864 / 864",
      "title": "Garage door and painted gable from the driveway",
      "caption": "East Lindfield • Exterior • 22 of 23"
    },
    {
      "image": "/images/projects/east-lindfield/exterior-finish-23.webp",
      "alt": "Paint containers on a drop sheet",
      "aspectRatio": "1280 / 960",
      "title": "Paint containers on a drop sheet",
      "caption": "Paint containers collected at the end of the job."
    }
  ]
},
{
  "slug": "east-lindfield-garage-painting",
  "title": "East Lindfield Garage Repaint",
  "category": "Exterior Painting",
  "suburb": "East Lindfield, NSW",
  "summary": "The glass block window marks the same wall in both views. We applied Emer-Proof Vapour Control to most of the garage interior and the lower sections of the exterior.",
  "coverImage": "/images/projects/east-lindfield/garage-finish-1.webp",
  "coverAlt": "Finished walls and glass block window",
  "projectSlug": "east-lindfield-garage-painting",
  "relatedLinks": [
    {
      "label": "Painting services in Lindfield",
      "href": "/painters-lindfield"
    },
    {
      "label": "East Lindfield Interior Repaint",
      "href": "/projects/east-lindfield-interior-painting"
    },
    {
      "label": "East Lindfield Exterior Walls and Gable",
      "href": "/projects/east-lindfield-exterior-painting"
    }
  ],
  "images": [
    {
      "image": "/images/projects/east-lindfield/garage-finish-1.webp",
      "alt": "Finished walls and glass block window",
      "aspectRatio": "1280 / 960",
      "title": "Finished walls and glass block window",
      "caption": "East Lindfield • Garage • 1 of 4"
    },
    {
      "image": "/images/projects/east-lindfield/garage-finish-2.webp",
      "alt": "Finished side wall and storage area",
      "aspectRatio": "1280 / 960",
      "title": "Finished side wall and storage area",
      "caption": "East Lindfield • Garage • 2 of 4"
    },
    {
      "image": "/images/projects/east-lindfield/garage-finish-3.webp",
      "alt": "Finished garage viewed from the entrance",
      "aspectRatio": "1280 / 960",
      "title": "Finished garage viewed from the entrance",
      "caption": "East Lindfield • Garage • 3 of 4"
    },
    {
      "image": "/images/projects/east-lindfield/garage-finish-4.webp",
      "alt": "Finished wall beside the garage door",
      "aspectRatio": "1280 / 960",
      "title": "Finished wall beside the garage door",
      "caption": "East Lindfield • Garage • 4 of 4"
    }
  ]
},
{
  "slug": "cromer-interior-wall-repaint",
  "title": "Cromer Interior Wall Repaint",
  "category": "Interior Painting",
  "suburb": "Cromer, NSW",
  "summary": "Ten photographs of an interior wall repaint in Cromer, showing bedrooms, living and dining areas, the upper landing and stairwell.",
  "coverImage": "/images/projects/cromer-interior-gallery-01.webp",
  "coverAlt": "Repainted living room walls beside the staircase in Cromer",
  "completionDate": "2026-11-26",
  "contentUpdatedDate": "2026-11-27",
  "projectSlug": "cromer-interior-wall-repaint",
  "images": [
    {
      "title": "Living room and staircase",
      "image": "/images/projects/cromer-interior-gallery-01.webp",
      "alt": "Repainted living room walls beside the staircase in Cromer",
      "caption": "Repainted living room walls beside the staircase in Cromer.",
      "aspectRatio": "1920 / 1440"
    },
    {
      "title": "Garden-facing living room",
      "image": "/images/projects/cromer-interior-gallery-02.webp",
      "alt": "Completed wall painting around the garden-facing living room windows",
      "caption": "Completed wall painting around the garden-facing living room windows.",
      "aspectRatio": "1920 / 1440"
    },
    {
      "title": "Dining room",
      "image": "/images/projects/cromer-interior-gallery-03.webp",
      "alt": "Freshly painted dining room walls beside the kitchen",
      "caption": "Freshly painted dining room walls beside the kitchen.",
      "aspectRatio": "1920 / 1440"
    },
    {
      "title": "Bedroom with wide window",
      "image": "/images/projects/cromer-interior-gallery-04.webp",
      "alt": "Bedroom wall repaint around the wide window and air conditioner",
      "caption": "Bedroom wall repaint around the wide window and air conditioner.",
      "aspectRatio": "1920 / 1440"
    },
    {
      "title": "Bedroom with long window",
      "image": "/images/projects/cromer-interior-gallery-05.webp",
      "alt": "Completed bedroom wall painting beside the long window",
      "caption": "Completed bedroom wall painting beside the long window.",
      "aspectRatio": "1920 / 1440"
    },
    {
      "title": "Stairwell walls",
      "image": "/images/projects/cromer-interior-gallery-06.webp",
      "alt": "Painted stairwell walls around the upper window",
      "caption": "Painted stairwell walls around the upper window.",
      "aspectRatio": "1440 / 1920"
    },
    {
      "title": "Bedroom and wardrobe",
      "image": "/images/projects/cromer-interior-gallery-07.webp",
      "alt": "Completed wall repaint in another bedroom beside the mirrored wardrobe",
      "caption": "Completed wall repaint in another bedroom beside the mirrored wardrobe.",
      "aspectRatio": "1920 / 1440"
    },
    {
      "title": "Upper landing",
      "image": "/images/projects/cromer-interior-gallery-08.webp",
      "alt": "Repainted upper landing walls between the staircase and bedrooms",
      "caption": "Repainted upper landing walls between the staircase and bedrooms.",
      "aspectRatio": "1920 / 1440"
    },
    {
      "title": "Wall beside the staircase",
      "image": "/images/projects/cromer-interior-gallery-09.webp",
      "alt": "A closer view of the completed living room wall beside the stairs",
      "caption": "A closer view of the completed living room wall beside the stairs.",
      "aspectRatio": "1920 / 1440"
    },
    {
      "title": "Kitchen and dining connection",
      "image": "/images/projects/cromer-interior-gallery-10.webp",
      "alt": "Painted walls seen from the kitchen towards the dining area",
      "caption": "Painted walls seen from the kitchen towards the dining area.",
      "aspectRatio": "1920 / 1440"
    }
  ],
  "relatedLinks": [
    {
      "label": "See the before and after photographs",
      "href": "/projects/cromer-interior-wall-repaint"
    }
  ]
},
  {
    "slug": "chatswood-apartment-interior-painting-2026",
    "title": "Chatswood Apartment Interior Painting",
    "category": "Interior Painting",
    "suburb": "Chatswood, NSW",
    "summary": "Six selected photographs of interior painting in a Chatswood apartment, showing bedroom, hallway, dining, laundry and living-area walls, ceilings and trim. Furniture and protective coverings remain in place in some views.",
    "coverImage": "/images/projects/chatswood-apartment-interior-2292.webp",
    "coverAlt": "Chatswood apartment bedroom walls, ceiling and cornices after repainting",
    "sections": [
      {
        "eyebrow": "Interior painting",
        "title": "Walls, ceilings and trim",
        "summary": "Selected views taken with furniture moved and protective coverings still in place in some rooms.",
        "imageTitles": [
          "Bedroom Walls and Ceiling",
          "Hallway Walls and Door Frames",
          "Dining Area Walls and Cornices",
          "Bedroom Wall and Ceiling Detail",
          "Laundry Walls and Ceiling",
          "Living Area Walls and Ceiling"
        ]
      }
    ],
    "images": [
      {
        "title": "Bedroom Walls and Ceiling",
        "image": "/images/projects/chatswood-apartment-interior-2292.webp",
        "alt": "Chatswood apartment bedroom walls, ceiling and cornices after repainting",
        "caption": "Bedroom walls, ceiling and cornices after repainting, with furniture moved for access.",
        "aspectRatio": "1920/1440"
      },
      {
        "title": "Hallway Walls and Door Frames",
        "image": "/images/projects/chatswood-apartment-interior-2294.webp",
        "alt": "Repainted hallway walls and door frames in a Chatswood apartment",
        "caption": "Hallway walls and door frames after painting, with floor protection still in place.",
        "aspectRatio": "1440/1920"
      },
      {
        "title": "Dining Area Walls and Cornices",
        "image": "/images/projects/chatswood-apartment-interior-2290.webp",
        "alt": "Dining area walls and ceiling edges after interior painting in Chatswood",
        "caption": "Dining area wall surfaces and ceiling edges, with furniture moved clear of the walls.",
        "aspectRatio": "1920/1440"
      },
      {
        "title": "Bedroom Wall and Ceiling Detail",
        "image": "/images/projects/chatswood-apartment-interior-2297.webp",
        "alt": "Bedroom wall, cornice and ceiling junction after repainting",
        "caption": "A closer view of the bedroom wall, cornice and ceiling junction after painting.",
        "aspectRatio": "1440/1920"
      },
      {
        "title": "Laundry Walls and Ceiling",
        "image": "/images/projects/chatswood-apartment-interior-2283.webp",
        "alt": "Laundry wall and ceiling painting in a Chatswood apartment",
        "caption": "Laundry walls and ceiling around the existing appliances and fittings.",
        "aspectRatio": "1440/1920"
      },
      {
        "title": "Living Area Walls and Ceiling",
        "image": "/images/projects/chatswood-apartment-interior-2288.webp",
        "alt": "Living area walls and ceiling after painting with furnishings still covered",
        "caption": "Living area walls and ceiling after painting, with furnishings still covered.",
        "aspectRatio": "1920/1440"
      }
    ]
  },
  {
    "slug": "chatswood-rendered-exterior-repaint",
    "title": "Chatswood Exterior Painting – Rendered Walls and Trim",
    "category": "Exterior Painting",
    "suburb": "Chatswood, NSW",
    "projectSlug": "chatswood-rendered-exterior-repaint",
    "summary": "Seven selected photographs of a Chatswood exterior repaint, including window trim preparation, eaves, rendered walls, downpipes and front and side elevation details.",
    "coverImage": "/images/projects/chatswood-rendered-2691.jpg",
    "coverAlt": "Front elevation showing the gable, entry and exterior painting work.",
    "images": [
      {
        "title": "Window Trim Preparation",
        "image": "/images/projects/chatswood-rendered-2639.jpg",
        "alt": "Window trim preparation in progress, with masking and ladders still in place.",
        "caption": "Window trim preparation in progress, with masking and ladders still in place.",
        "aspectRatio": "1600/1200"
      },
      {
        "title": "Eaves and Entry Detail",
        "image": "/images/projects/chatswood-rendered-2681.jpg",
        "alt": "A close view of the eaves and trim at the covered entry.",
        "caption": "A close view of the eaves and trim at the covered entry.",
        "aspectRatio": "1600/1200"
      },
      {
        "title": "Side Wall and Downpipes",
        "image": "/images/projects/chatswood-rendered-2684.jpg",
        "alt": "Repainted side wall, downpipe and trim beside the existing access steps.",
        "caption": "Repainted side wall, downpipe and trim beside the existing access steps.",
        "aspectRatio": "1200/1600"
      },
      {
        "title": "Side Door and Window Trim",
        "image": "/images/projects/chatswood-rendered-2683.jpg",
        "alt": "Exterior wall and window trim around the existing side door and outdoor equipment.",
        "caption": "Exterior wall and window trim around the existing side door and outdoor equipment.",
        "aspectRatio": "1200/1600"
      },
      {
        "title": "Rendered Wall and Eaves",
        "image": "/images/projects/chatswood-rendered-2689.jpg",
        "alt": "Rendered wall, window surround and eaves along the side elevation.",
        "caption": "Rendered wall, window surround and eaves along the side elevation.",
        "aspectRatio": "1200/1600"
      },
      {
        "title": "Front Elevation",
        "image": "/images/projects/chatswood-rendered-2691.jpg",
        "alt": "Front elevation showing the gable, entry and exterior painting work.",
        "caption": "Front elevation showing the gable, entry and exterior painting work.",
        "aspectRatio": "1600/1200"
      },
      {
        "title": "Balcony and Side Elevation",
        "image": "/images/projects/chatswood-rendered-2753.jpg",
        "alt": "Side elevation beneath the existing balcony, with wall, window trim and pipework details.",
        "caption": "Side elevation beneath the existing balcony, with wall, window trim and pipework details.",
        "aspectRatio": "1200/1600"
      }
    ],
    "sections": [
      {
        "eyebrow": "Project photos",
        "title": "Chatswood exterior painting: work and detail",
        "summary": "Preparation and exterior views in the selected photo order.",
        "imageTitles": [
          "Window Trim Preparation",
          "Eaves and Entry Detail",
          "Side Wall and Downpipes",
          "Side Door and Window Trim",
          "Rendered Wall and Eaves",
          "Front Elevation",
          "Balcony and Side Elevation"
        ]
      }
    ]
  },
  {
    "slug": "forestville-weatherboard-exterior-painting",
    "title": "Forestville Weatherboard Exterior Painting",
    "category": "Exterior Painting",
    "suburb": "Forestville, NSW",
    "projectSlug": "forestville-weatherboard-exterior-painting",
    "summary": "Nine selected photographs from a Forestville exterior repaint, showing coating work in progress, weatherboard detail, trim, the gable and covered outdoor areas.",
    "sections": [{"eyebrow":"Project photos","title":"Forestville exterior painting: work and finish","summary":"Painting in progress and exterior details, in the selected photo order.","imageTitles":["Coating Work in Progress","Weatherboard Finish Detail","Gable Painting in Progress","Carport Ceiling and Weatherboards","Side Elevation and Trim","Exterior Overview","Window and Weatherboard Detail","Side Elevation and Covered Patio","Gable and Side Detail"]}],
    "coverImage": "/images/projects/forestville-weatherboard-2546.jpg",
    "coverAlt": "Overview of the exterior repaint with the F&S work vehicle on site.",
    "images": [
      {
        "title": "Coating Work in Progress",
        "image": "/images/projects/forestville-weatherboard-2537.jpg",
        "alt": "Exterior coating work in progress beneath the eaves.",
        "caption": "Exterior coating work in progress beneath the eaves."
      },
      {
        "title": "Weatherboard Finish Detail",
        "image": "/images/projects/forestville-weatherboard-2538.jpg",
        "alt": "Close-up of the painted weatherboards beneath the eaves.",
        "caption": "Close-up of the painted weatherboards beneath the eaves."
      },
      {
        "title": "Gable Painting in Progress",
        "image": "/images/projects/forestville-weatherboard-3793.jpg",
        "alt": "F&S painter applying coating to the gable weatherboards.",
        "caption": "F&S painter applying coating to the gable weatherboards."
      },
      {
        "title": "Carport Ceiling and Weatherboards",
        "image": "/images/projects/forestville-weatherboard-2552.jpg",
        "alt": "Painted weatherboards, window trim and carport ceiling.",
        "caption": "Painted weatherboards, window trim and carport ceiling."
      },
      {
        "title": "Side Elevation and Trim",
        "image": "/images/projects/forestville-weatherboard-2550.jpg",
        "alt": "Exterior weatherboard finish and trim along the side elevation.",
        "caption": "Exterior weatherboard finish and trim along the side elevation."
      },
      {
        "title": "Exterior Overview",
        "image": "/images/projects/forestville-weatherboard-2546.jpg",
        "alt": "Overview of the exterior repaint with the F&S work vehicle on site.",
        "caption": "Overview of the exterior repaint with the F&S work vehicle on site."
      },
      {
        "title": "Window and Weatherboard Detail",
        "image": "/images/projects/forestville-weatherboard-2545.jpg",
        "alt": "Repainted weatherboard wall and trim around an existing window.",
        "caption": "Repainted weatherboard wall and trim around an existing window."
      },
      {
        "title": "Side Elevation and Covered Patio",
        "image": "/images/projects/forestville-weatherboard-2544.jpg",
        "alt": "Side elevation and covered patio after exterior painting.",
        "caption": "Side elevation and covered patio after exterior painting."
      },
      {
        "title": "Gable and Side Detail",
        "image": "/images/projects/forestville-weatherboard-2539.jpg",
        "alt": "Gable and side weatherboard detail on the Forestville painting project.",
        "caption": "Gable and side weatherboard detail on the Forestville painting project."
      }
    ]
  },
  {
    slug: "north-willoughby-fence-painting",
    title: "North Willoughby Timber Fence — Finished Views",
    galleryCardTitle: "Fence Painting – North Willoughby, Sydney",
    category: "Exterior Painting",
    suburb: "North Willoughby, NSW",
    projectSlug: "north-willoughby-fence-painting",
    contentUpdatedDate: "2026-11-18",
    summary:
      "A three-photo finish gallery of a North Willoughby timber fence painted in Monument. Compare the yard, side and garden views; the linked Before / After record shows the earlier condition and work in progress.",
    coverImage: "/images/projects/north-willoughby-fence-after-1.jpg",
    coverAlt: "North Willoughby timber fence after painting in Monument",
    sections: [
      {
        eyebrow: "Finished fence photos",
        title: "The Monument finish from three viewpoints",
        summary:
          "These photos show the same completed timber fence from different positions around the yard. The project record documents priming and Dulux Weathershield in Monument; use the matching Before / After link below for the earlier condition and progress photo.",
        imageTitles: ["Fence Finish – Wide View", "Fence Finish – Side View", "Fence Finish – Garden View"],
      },
    ],
    images: [
      {
        title: "Fence Finish – Wide View",
        image: "/images/projects/north-willoughby-fence-after-1.jpg",
        alt: "Finished timber fence in North Willoughby, shown across the yard",
        caption: "Wide view of the timber fence after priming and painting in Monument.",
      },
      {
        title: "Fence Finish – Side View",
        image: "/images/projects/north-willoughby-fence-after-2.jpg",
        alt: "Timber fence after painting in North Willoughby, with a ladder nearby",
        caption: "A second view of the finished fence.",
      },
      {
        title: "Fence Finish – Garden View",
        image: "/images/projects/north-willoughby-fence-after-3.jpg",
        alt: "Finished Monument timber fence seen beside the garden in North Willoughby",
        caption: "A third view of the finished fence.",
      },
    ],
  },
  {
    slug: "blakehurst-front-fence-retaining-wall-painting",
    title: "Blakehurst Front Fence and Retaining Wall Painting",
    category: "Exterior Painting",
    suburb: "Blakehurst, NSW",
    projectSlug: "blakehurst-front-fence-retaining-wall-painting",
    summary:
      "A front concrete fence and selected retaining-wall section in Blakehurst, shown before exterior repainting and after the finished work.",
    coverImage: "/images/projects/blakehurst-front-fence-after-street-fence-2035.jpg",
    coverAlt: "Blakehurst front concrete fence after exterior repainting",
    completionDate: "2026-09-18",
    sections: [
      {
        eyebrow: "Same location",
        title: "Representative Before and After",
        imageTitles: ["Gate Pillar Before and After"],
      },
      {
        eyebrow: "Before painting",
        title: "Fence and wall before the repaint",
        imageTitles: [
          "Gate Pillar Before Painting",
          "Street-Side Fence Before Painting",
          "Fence Base Before Painting",
          "Mailbox Pillar Before Painting",
          "Inner Fence Before Painting",
          "Retaining Wall Before Painting",
        ],
      },
      {
        eyebrow: "After painting",
        title: "Finished fence and wall views",
        imageTitles: [
          "Retaining Wall After Painting",
          "Gate Base After Painting",
          "Inner Fence Wide View After Painting",
          "Street-Side Fence After Painting",
          "Gate Pillar After Painting",
          "Gate Detail After Painting",
          "Mailbox Pillar After Painting",
          "Inner Fence After Painting",
        ],
      },
    ],
    images: [
      {
        title: "Gate Pillar Before and After",
        image: "/images/projects/blakehurst-front-fence-before-after-gate-pillar.jpg",
        alt: "Side-by-side views of the same Blakehurst gate pillar before and after repainting",
        caption: "The same gate pillar shown before and after surface preparation and repainting.",
      },
      {
        title: "Gate Pillar Before Painting",
        image: "/images/projects/blakehurst-front-fence-before-gate-pillar-2013.jpg",
        alt: "Blakehurst front fence gate pillar with damaged existing coating before painting",
        caption: "Existing coating damage on the gate pillar before the exterior repaint.",
      },
      {
        title: "Street-Side Fence Before Painting",
        image: "/images/projects/blakehurst-front-fence-before-street-fence-2015.jpg",
        alt: "Street-side view of the Blakehurst concrete fence before painting",
        caption: "Wider street-side view of the fence before the work.",
      },
      {
        title: "Fence Base Before Painting",
        image: "/images/projects/blakehurst-front-fence-before-wall-detail-2017.jpg",
        alt: "Blakehurst concrete fence base with failing paint before preparation",
        caption: "Close view of coating damage along the lower fence surface.",
      },
      {
        title: "Mailbox Pillar Before Painting",
        image: "/images/projects/blakehurst-front-fence-before-mailbox-pillar-2019.jpg",
        alt: "Blakehurst front fence mailbox pillar with worn coating before painting",
        caption: "The street-facing mailbox pillar and adjacent fence before preparation.",
      },
      {
        title: "Inner Fence Before Painting",
        image: "/images/projects/blakehurst-front-fence-before-inner-fence-2020.jpg",
        alt: "Blakehurst inner side of the concrete front fence before painting",
        caption: "A separate angle of the inner fence surface before repainting.",
      },
      {
        title: "Retaining Wall Before Painting",
        image: "/images/projects/blakehurst-front-fence-before-courtyard-wall-2021.jpg",
        alt: "Blakehurst low retaining-wall section before repainting",
        caption: "The selected low retaining-wall section before the repaint.",
      },
      {
        title: "Retaining Wall After Painting",
        image: "/images/projects/blakehurst-front-fence-after-courtyard-wall-2027.jpg",
        alt: "Blakehurst low retaining-wall section after exterior painting",
        caption: "A separate view of the low retaining-wall section after painting.",
      },
      {
        title: "Gate Base After Painting",
        image: "/images/projects/blakehurst-front-fence-after-gate-base-2032.jpg",
        alt: "Blakehurst gate base and adjacent concrete fence after repainting",
        caption: "Fresh finish around the gate base and adjoining wall.",
      },
      {
        title: "Inner Fence Wide View After Painting",
        image: "/images/projects/blakehurst-front-fence-after-inner-fence-wide-2033.jpg",
        alt: "Blakehurst inner concrete fence after repainting from a wide angle",
        caption: "A wide inner view of the freshly painted fence and pillars.",
      },
      {
        title: "Street-Side Fence After Painting",
        image: "/images/projects/blakehurst-front-fence-after-street-fence-2035.jpg",
        alt: "Full street-side view of the Blakehurst front concrete fence after painting",
        caption: "The completed front concrete fence seen from the street side.",
      },
      {
        title: "Gate Pillar After Painting",
        image: "/images/projects/blakehurst-front-fence-after-gate-pillar-2036.jpg",
        alt: "Blakehurst front concrete fence gate pillar after repainting",
        caption: "The completed gate pillar from the representative matching view.",
      },
      {
        title: "Gate Detail After Painting",
        image: "/images/projects/blakehurst-front-fence-after-gate-detail-2037.jpg",
        alt: "Blakehurst gate pillar and adjoining concrete fence after painting",
        caption: "A different angle showing the finished concrete around the gate.",
      },
      {
        title: "Mailbox Pillar After Painting",
        image: "/images/projects/blakehurst-front-fence-after-mailbox-pillar-2040.jpg",
        alt: "Blakehurst street-facing mailbox pillar after exterior repainting",
        caption: "The mailbox pillar and adjoining fence with a clean finished surface.",
      },
      {
        title: "Inner Fence After Painting",
        image: "/images/projects/blakehurst-front-fence-after-inner-fence-2041.jpg",
        alt: "Blakehurst inner side of the front concrete fence after repainting",
        caption: "A further inner-side angle of the completed front fence.",
      },
    ],
  },
  {
    slug: "willoughby-ceiling-restoration-interior-finish",
    title: "Willoughby Ceiling Restoration and Interior Finish",
    category: "Ceiling Restoration",
    suburb: "Willoughby, NSW",
    projectSlug: "willoughby-ceiling-restoration-interior-repaint",
    summary:
      "Ceiling restoration and repainting across living and bedroom areas, with careful protection and clean finished surfaces.",
    coverImage: "/images/projects/willoughby-office-ceiling-finish-3.jpg",
    coverAlt:
      "Willoughby open-plan interior with restored and freshly painted ceilings",
    completionDate: "2026-07-22",
    images: [
      {
        title: "Restored Ceiling Finish",
        image: "/images/projects/willoughby-office-ceiling-finish-1.jpg",
        alt: "Willoughby ceiling detail after restoration and repainting",
        caption:
          "Close view of the restored ceiling surface with a clean, consistent finish.",
      },
      {
        title: "Interior Protection During Ceiling Work",
        image: "/images/projects/willoughby-office-ceiling-finish-2.jpg",
        alt: "Willoughby interior protected during ceiling restoration work",
        caption:
          "Furniture, floors, and fittings protected while ceiling preparation and repainting were completed.",
      },
      {
        title: "Completed Open-Plan Ceiling",
        image: "/images/projects/willoughby-office-ceiling-finish-3.jpg",
        alt: "Willoughby open-plan living area after ceiling restoration and repainting",
        caption:
          "Open-plan living, dining, and kitchen ceilings completed with a fresh, even finish.",
      },
      {
        title: "Bedroom Ceiling Finish",
        image: "/images/projects/willoughby-office-ceiling-finish-4.jpg",
        alt: "Willoughby bedroom ceiling after restoration and repainting",
        caption:
          "Bedroom ceiling and cornice finish showing clean lines around lights, vents, and wall junctions.",
      },
    ],
  },
  {
    slug: "mona-vale-heritage-interior-painting",
    title: "Mona Vale Heritage Interior Painting",
    category: "Interior Painting",
    suburb: "Mona Vale, NSW",
    summary:
      "Careful interior repainting across a Mona Vale heritage home's formal rooms, hallway, bedroom, and attic spaces, preserving ornate ceilings, arches, timber floors, and detailed joinery.",
    coverImage: "/images/projects/mona-vale-heritage-gallery-09.png",
    coverAlt:
      "Mona Vale heritage rooms with ornate archway after professional interior painting",
    completionDate: "2026-03-18",
    sashWindowEvidence: {
      description:
        "The finished bay-window joinery is a sash-window painting example from this completed Mona Vale interior project.",
      imageTitles: ["Formal Room and Bay Window"],
    },
    images: [
      {
        title: "Formal Living Room and Archway",
        image: "/images/projects/mona-vale-heritage-gallery-01.png",
        alt: "Mona Vale heritage living room and archway after interior painting",
        caption:
          "Formal living room walls, trims, and heritage archway presented after interior painting.",
      },
      {
        title: "Interior Room and Door Detail",
        image: "/images/projects/mona-vale-heritage-gallery-02.png",
        alt: "Mona Vale interior room after wall and trim painting",
        caption:
          "Interior wall, trim, and door finishes shown in the Mona Vale home.",
      },
      {
        title: "Attic Room Painting",
        image: "/images/projects/mona-vale-heritage-gallery-03.png",
        alt: "Mona Vale attic room after interior painting",
        caption:
          "Attic room walls, ceilings, and trim completed with a clean, even finish.",
      },
      {
        title: "Attic Landing Painting",
        image: "/images/projects/mona-vale-heritage-gallery-04.png",
        alt: "Mona Vale attic landing after interior painting",
        caption:
          "Upper landing and attic details refreshed while preserving the original layout.",
      },
      {
        title: "Living Room Window Detail",
        image: "/images/projects/mona-vale-heritage-gallery-05.png",
        alt: "Mona Vale heritage living room after interior repainting",
        caption:
          "Living room walls, window joinery, and detailed ceiling features after repainting.",
      },
      {
        title: "Heritage Hallway",
        image: "/images/projects/mona-vale-heritage-gallery-06.png",
        alt: "Mona Vale heritage hallway after interior painting",
        caption:
          "Hallway walls, trim, and arched opening presented after interior painting.",
      },
      {
        title: "Formal Room and Bay Window",
        image: "/images/projects/mona-vale-heritage-gallery-07.png",
        alt: "Mona Vale formal room after interior repainting",
        caption:
          "Formal room walls, bay-window joinery, and decorative ceiling detail after repainting.",
      },
      {
        title: "Formal Room Archway",
        image: "/images/projects/mona-vale-heritage-gallery-08.png",
        alt: "Mona Vale formal room after interior painting",
        caption:
          "Formal room walls and heritage archway with the finished interior presentation.",
      },
      {
        title: "Heritage Room Overview",
        image: "/images/projects/mona-vale-heritage-gallery-09.png",
        alt: "Mona Vale heritage rooms and ornate archway after interior painting",
        caption:
          "Wide view of the connected formal rooms, ornate archway, and timber flooring.",
      },
      {
        title: "Bedroom Painting",
        image: "/images/projects/mona-vale-heritage-gallery-10.png",
        alt: "Mona Vale bedroom after interior painting",
        caption:
          "Bedroom wall, ceiling, and trim surfaces finished around the original joinery.",
      },
      {
        title: "Front Hallway Painting",
        image: "/images/projects/mona-vale-heritage-gallery-11.png",
        alt: "Mona Vale hallway after interior painting",
        caption:
          "Long hallway walls, trim, and feature doorway presented after repainting.",
      },
      {
        title: "Ceiling Preparation and Protection",
        image: "/images/projects/mona-vale-heritage-gallery-12.png",
        alt: "Mona Vale heritage room during ceiling preparation and furniture protection",
        caption:
          "Careful ceiling preparation and furniture protection before final interior finishing.",
      },
    ],
  },
  {
    slug: "dee-why-strata-common-areas",
    title: "Dee Why Strata Common Area Painting",
    category: "Strata Painting",
    suburb: "Dee Why, NSW",
    summary:
      "Finished strata common area painting across Dee Why lift lobbies, corridors, high wall and ceiling areas, trims, and shared-space details.",
    coverImage: "/images/projects/dee-why-strata-lift-lobby-work-1.jpg",
    coverAlt:
      "Dee Why strata lift lobby and common area during repainting with protected floors",
    images: [
      {
        title: "Lift Lobby Repaint",
        image: "/images/projects/dee-why-strata-lift-lobby-work-1.jpg",
        alt: "Dee Why strata lift lobby during repainting with protected floors and fresh wall finish",
        caption:
          "Lift lobby walls and common area surfaces protected, prepared, and repainted.",
      },
      {
        title: "Common Area Painting",
        image: "/images/projects/dee-why-strata-lift-lobby-work-2.jpg",
        alt: "Dee Why strata common area repaint near lift doors",
        caption:
          "Shared corridor and lift area repainted with a clean, consistent finish.",
      },
      {
        title: "Corridor Detail Painting",
        image: "/images/projects/dee-why-strata-corridor-finish.jpg",
        alt: "Dee Why strata corridor after repainting with clean walls, trims, and ceiling",
        caption:
          "Finished corridor detail showing fresh walls, trims, ceiling, and shared-space presentation.",
      },
      {
        title: "High Ceiling and Wall Painting",
        image: "/images/projects/dee-why-strata-ceiling-after.jpg",
        alt: "Dee Why strata high ceiling and wall area after repainting",
        caption:
          "High wall and ceiling surfaces finished for a brighter shared-space result.",
      },
      {
        title: "Hallway Painting",
        image: "/images/projects/dee-why-strata-hallway-after.jpg",
        alt: "Dee Why strata hallway after fresh wall, ceiling, and trim repainting",
        caption:
          "Hallway walls, ceilings, and trims repainted for a clean common area finish.",
      },
    ],
  },
  {
    slug: "dee-why-monash-parade-strata-painting",
    title: "Dee Why Monash Parade Strata Painting",
    category: "Strata Painting",
    suburb: "Dee Why, NSW",
    summary:
      "Strata painting in Dee Why across exterior balcony faces, fascia areas, access points, and shared building elevations.",
    coverImage: "/images/projects/dee-why-monash-strata-rear-balcony.jpg",
    coverAlt:
      "Dee Why strata rear balcony and exterior facade after painting work",
    images: [
      {
        title: "Rear Balcony Exterior",
        image: "/images/projects/dee-why-monash-strata-rear-balcony.jpg",
        alt: "Dee Why strata rear balcony exterior after painting work",
        caption:
          "Rear balcony face and shared exterior areas refreshed for a cleaner strata presentation.",
      },
      {
        title: "Fascia Preparation",
        image: "/images/projects/dee-why-monash-strata-fascia-prep.jpg",
        alt: "Dee Why strata fascia preparation with ladder access",
        caption:
          "Upper fascia area prepared and coated as part of the strata exterior painting work.",
      },
      {
        title: "Upper Fascia Access",
        image: "/images/projects/dee-why-monash-strata-upper-fascia-prep.jpg",
        alt: "Dee Why strata upper fascia painting access from balcony",
        caption:
          "Balcony-level access used for careful preparation and painting of higher exterior details.",
      },
      {
        title: "Front Access View",
        image: "/images/projects/dee-why-monash-strata-front-access.jpg",
        alt: "Dee Why strata front access with F&S Painting van during exterior work",
        caption:
          "Front access area showing strata exterior work across the shared building frontage.",
      },
      {
        title: "Balcony Painting",
        image: "/images/projects/dee-why-monash-strata-balcony-finish.jpg",
        alt: "Dee Why strata balcony and soffit after exterior painting finish",
        caption:
          "Balcony face, soffit, and surrounding exterior areas finished for a neater shared-space look.",
      },
    ],
  },
  {
    slug: "narwee-strata-common-areas",
    title: "Narwee Strata Common Area Painting",
    category: "Strata Painting",
    suburb: "Narwee, NSW",
    summary:
      "Finished strata painting across Narwee common exterior walls, balconies, soffits, garage surrounds, entry stairs, side paths, and shared outdoor areas.",
    coverImage: "/images/projects/narwee-strata-main-front-view.jpg",
    coverAlt:
      "Narwee strata building exterior after common area painting refresh",
    images: [
      {
        title: "Entry Stair Painting",
        image: "/images/projects/narwee-strata-entry-stair-finish.jpg",
        alt: "Narwee strata entry stair and balcony area after painting refresh",
        caption:
          "Entry stair and balcony-facing common area finished for a tidier shared approach.",
      },
      {
        title: "Courtyard View",
        image: "/images/projects/narwee-strata-courtyard-view.jpg",
        alt: "Narwee strata courtyard and parking-side building view after painting refresh",
        caption:
          "Shared courtyard and parking-side walls refreshed for a cleaner strata presentation.",
      },
      {
        title: "Soffit Detail",
        image: "/images/projects/narwee-strata-soffit-detail.jpg",
        alt: "Narwee strata soffit and wall detail after repainting",
        caption:
          "Common soffit and adjoining wall detail finished with a neat, durable coating.",
      },
      {
        title: "Balcony Corner",
        image: "/images/projects/narwee-strata-balcony-corner.jpg",
        alt: "Narwee strata balcony corner and wall finish after painting refresh",
        caption:
          "Balcony corner and surrounding brickwork presented with a cleaner common area look.",
      },
      {
        title: "Rear Lawn View",
        image: "/images/projects/narwee-strata-rear-lawn-view.jpg",
        alt: "Narwee strata rear lawn side building view after painting refresh",
        caption:
          "Rear lawn side and shared exterior walls refreshed to lift the overall building appearance.",
      },
      {
        title: "Front Elevation",
        image: "/images/projects/narwee-strata-front-elevation.jpg",
        alt: "Narwee strata front elevation after common area painting refresh",
        caption:
          "Front elevation finished for a brighter and better-kept strata street presence.",
      },
      {
        title: "Garage Doors Detail",
        image: "/images/projects/narwee-strata-garage-doors-detail.jpg",
        alt: "Narwee strata garage doors and surrounding common area after painting refresh",
        caption:
          "Garage surrounds and common access zone tidied up for a more consistent finish.",
      },
      {
        title: "Undercover Garage",
        image: "/images/projects/narwee-strata-undercover-garage.jpg",
        alt: "Narwee strata undercover garage area after painting refresh",
        caption:
          "Undercover garage common area presented with a cleaner, more maintained appearance.",
      },
      {
        title: "Upper Balconies",
        image: "/images/projects/narwee-strata-upper-balconies.jpg",
        alt: "Narwee strata upper balconies after exterior painting refresh",
        caption:
          "Upper balconies and surrounding walls refreshed for a tidy shared exterior finish.",
      },
      {
        title: "Wall Upward Detail",
        image: "/images/projects/narwee-strata-wall-upward-detail.jpg",
        alt: "Narwee strata exterior wall and upper facade detail after painting refresh",
        caption:
          "Vertical wall detail shows the cleaner finish across higher common exterior surfaces.",
      },
      {
        title: "Street Front View",
        image: "/images/projects/narwee-strata-street-front-view.jpg",
        alt: "Narwee strata building viewed from the street after painting refresh",
        caption:
          "Street-front presentation improved with a neater overall strata exterior appearance.",
      },
      {
        title: "Entry Door Detail",
        image: "/images/projects/narwee-strata-entry-door-detail.jpg",
        alt: "Narwee strata lower entry door and stair area after painting refresh",
        caption:
          "Shared lower entry area finished for a cleaner and more welcoming arrival point.",
      },
      {
        title: "Main Front View",
        image: "/images/projects/narwee-strata-main-front-view.jpg",
        alt: "Narwee strata main front exterior after common area painting refresh",
        caption:
          "Main front view showing the overall refreshed look across the strata facade.",
      },
      {
        title: "Balcony Upward View",
        image: "/images/projects/narwee-strata-balcony-upward-view.jpg",
        alt: "Narwee strata balcony and soffit viewed upward after painting refresh",
        caption:
          "Balcony underside and upper details finished for a more complete common area result.",
      },
      {
        title: "Side Path View",
        image: "/images/projects/narwee-strata-side-path-view.jpg",
        alt: "Narwee strata side path and exterior wall after painting refresh",
        caption:
          "Side path walls and building edge refreshed to keep shared access areas looking neat.",
      },
      {
        title: "Courtyard Wide View",
        image: "/images/projects/narwee-strata-courtyard-wide-view.jpg",
        alt: "Narwee strata courtyard wide view after painting refresh",
        caption:
          "Wide courtyard view showing cleaner presentation across shared outdoor building faces.",
      },
      {
        title: "Tree Side Elevation",
        image: "/images/projects/narwee-strata-tree-side-elevation.jpg",
        alt: "Narwee strata elevation beside tree line after painting refresh",
        caption:
          "Tree-side elevation finished to keep the exterior looking even from every angle.",
      },
      {
        title: "Rear Building View",
        image: "/images/projects/narwee-strata-rear-building-view.jpg",
        alt: "Narwee strata rear building and courtyard side after painting refresh",
        caption:
          "Rear building face and shared yard side refreshed for a cleaner strata finish.",
      },
      {
        title: "Side Entry Door",
        image: "/images/projects/narwee-strata-side-entry-door.jpg",
        alt: "Narwee strata side entry door area after painting refresh",
        caption:
          "Side entry nook cleaned up to keep smaller shared access points looking maintained.",
      },
      {
        title: "Balustrade Upward Detail",
        image: "/images/projects/narwee-strata-balustrade-upward-detail.jpg",
        alt: "Narwee strata balustrade and upper wall detail after painting refresh",
        caption:
          "Balustrade and upper wall detail presented with a sharper, more cared-for finish.",
      },
      {
        title: "Mailbox Front View",
        image: "/images/projects/narwee-strata-mailbox-front-view.jpg",
        alt: "Narwee strata front garden and mailbox area after painting refresh",
        caption:
          "Front garden edge and mailbox-side view show the improved overall building presentation.",
      },
      {
        title: "Front Building Angle",
        image: "/images/projects/narwee-strata-building-after.jpg",
        alt: "Narwee strata building front angle after exterior painting refresh",
        caption:
          "Front angle view highlights the freshened finish across shared exterior areas.",
      },
    ],
  },
  {
    slug: "silverwater-commercial-painting",
    title: "Commercial Painting Silverwater",
    category: "Commercial Painting",
    suburb: "Silverwater, NSW",
    summary:
      "Finished commercial exterior painting across warehouse metal cladding, brickwork, roller doors, awning areas, entry details, and street-facing elevations in Silverwater.",
    coverImage: "/images/projects/silverwater-commercial-entry-finish.jpg",
    coverAlt:
      "Silverwater commercial exterior painting finish with updated entry, awning, and facade colours",
    images: [
      {
        title: "Commercial Entry Painting",
        image: "/images/projects/silverwater-commercial-entry-finish.jpg",
        alt: "Silverwater commercial entry after exterior painting with F&S Painting van",
        caption:
          "Entry, planter edges, awning, and adjacent exterior surfaces finished cleanly.",
      },
      {
        title: "Street Facade Painting",
        image: "/images/projects/silverwater-commercial-street-facade.jpg",
        alt: "Silverwater commercial warehouse street facade after exterior repainting",
        caption:
          "Street-facing cladding and masonry refreshed with a strong commercial colour scheme.",
      },
      {
        title: "Roller Door Painting",
        image: "/images/projects/silverwater-commercial-roller-door-finish.jpg",
        alt: "Silverwater commercial roller door and facade after painting",
        caption:
          "Roller door, surrounding cladding, and masonry finished in a consistent exterior coating.",
      },
      {
        title: "Under Awning Painting",
        image: "/images/projects/silverwater-commercial-under-awning.jpg",
        alt: "Silverwater commercial under awning and brick wall after repainting",
        caption:
          "Under-awning areas and brickwork repainted for a cleaner visitor-facing finish.",
      },
      {
        title: "Side Wall Detail",
        image: "/images/projects/silverwater-commercial-side-detail.jpg",
        alt: "Silverwater commercial side wall detail after exterior painting",
        caption:
          "Side wall detail showing the transition between painted cladding and brickwork.",
      },
      {
        title: "Rear Facade Painting",
        image: "/images/projects/silverwater-commercial-rear-facade.jpg",
        alt: "Silverwater commercial rear facade after yellow exterior painting",
        caption:
          "Rear facade and roller door surrounds repainted with a clean, durable exterior finish.",
      },
    ],
  },
  {
    slug: "wetherill-park-commercial-painting",
    title: "Wetherill Park Commercial Painting",
    category: "Commercial Painting",
    suburb: "Wetherill Park, NSW",
    summary:
      "Commercial exterior painting across Wetherill Park facade, entry, roller door, side wall, driveway, and street-facing areas, completed on 30 November 2018.",
    coverImage:
      "/images/projects/wetherill-park-commercial-front-entry-finish.jpg",
    coverAlt:
      "Wetherill Park commercial building exterior after fresh commercial repainting",
    images: [
      {
        title: "Front Entry Painting",
        image:
          "/images/projects/wetherill-park-commercial-front-entry-finish.jpg",
        alt: "Wetherill Park commercial front entry and facade after exterior repainting",
        caption:
          "Front entry, glazing surrounds, and facade areas refreshed for a cleaner commercial presentation.",
      },
      {
        title: "Front Awning Painting",
        image:
          "/images/projects/wetherill-park-commercial-front-awning-finish.jpg",
        alt: "Wetherill Park commercial front awning and facade after repainting",
        caption:
          "Awning, posts, upper cladding, and entry-side exterior areas completed with a consistent finish.",
      },
      {
        title: "Side Driveway Painting",
        image:
          "/images/projects/wetherill-park-commercial-side-driveway-finish.jpg",
        alt: "Wetherill Park commercial side driveway wall and roller doors after painting",
        caption:
          "Side driveway walls, roller doors, and access areas repainted for a neat warehouse finish.",
      },
      {
        title: "Side Wall Painting",
        image:
          "/images/projects/wetherill-park-commercial-side-wall-finish.jpg",
        alt: "Wetherill Park commercial side wall and service door after repainting",
        caption:
          "Side wall, service door, and nearby roller door surrounds finished in a durable exterior coating.",
      },
      {
        title: "Street Facade Painting",
        image:
          "/images/projects/wetherill-park-commercial-street-facade-finish.jpg",
        alt: "Wetherill Park commercial street-facing facade after exterior repainting",
        caption:
          "Street-facing facade and wall panels refreshed for a cleaner view from the road.",
      },
    ],
  },
  {
    slug: "north-willoughby-exterior-facade-trim",
    title: "North Willoughby Facade, Entry and Trim",
    category: "Exterior Painting",
    suburb: "North Willoughby, NSW",
    projectSlug: "exterior-facade-trim-repaint",
    galleryCardTitle: "North Willoughby Exterior House Painting",
    contentUpdatedDate: "2026-11-18",
    summary:
      "Seven site photos of a North Willoughby exterior repaint: six finished facade, entry and trim views, plus a separate side-wall preparation photo. See the linked project record for the before-and-after comparison.",
    coverImage: "/images/projects/exterior-facade-after.jpg",
    coverAlt:
      "North Willoughby exterior house after professional repainting by F&S Painting",
    sections: [
      {
        eyebrow: "Finished exterior details",
        title: "Facade, entry, windows and verandah",
        summary:
          "Six finished views show the front entry, upper gable, street-facing facade, window surrounds, porch and verandah. This photo gallery focuses on those details; the matching Before / After page provides the comparison with the earlier condition.",
        imageTitles: ["Front Entry Painting", "Upper Gable Painting", "Street View Painting", "Window and Trim Painting", "Front Porch Painting", "Verandah Detail Painting"],
      },
      {
        eyebrow: "Preparation record",
        title: "Side wall during preparation",
        summary:
          "This is a work-in-progress view of the protected side-wall area, rather than a completed finish photo.",
        imageTitles: ["Side Wall Preparation"],
      },
    ],
    images: [
      {
        title: "Front Entry Painting",
        image:
          "/images/projects/north-willoughby-exterior-front-entry-finish.jpg",
        alt: "North Willoughby front entry facade after exterior painting",
        caption:
          "Front entry facade, gable trim, and surrounding surfaces finished with crisp exterior lines.",
      },
      {
        title: "Upper Gable Painting",
        image:
          "/images/projects/north-willoughby-exterior-upper-gable-finish.jpg",
        alt: "North Willoughby upper gable wall and trim after exterior painting",
        caption:
          "Upper gable wall, trim lines, and eaves finished cleanly with a bright exterior coating.",
      },
      {
        title: "Side Wall Preparation",
        image: "/images/projects/north-willoughby-exterior-side-wall-prep.jpg",
        alt: "North Willoughby side wall protected and prepared during exterior painting",
        caption:
          "Side wall and covered outdoor area protected and prepared before the final exterior finish.",
      },
      {
        title: "Street View Painting",
        image:
          "/images/projects/north-willoughby-exterior-street-view-finish.jpg",
        alt: "North Willoughby street view after exterior house painting",
        caption:
          "Street-facing view showing the refreshed facade, trim, and front garden presentation.",
      },
      {
        title: "Window and Trim Painting",
        image:
          "/images/projects/north-willoughby-exterior-window-trim-finish.jpg",
        alt: "North Willoughby exterior windows and trim after repainting",
        caption:
          "Window surrounds, exterior wall surfaces, and trim finished with a tidy, even coating.",
      },
      {
        title: "Front Porch Painting",
        image:
          "/images/projects/north-willoughby-exterior-front-porch-finish.jpg",
        alt: "North Willoughby front porch and entry doors after exterior painting",
        caption:
          "Front porch, entry doors, masonry, and trim refreshed for a polished entry detail.",
      },
      {
        title: "Verandah Detail Painting",
        image: "/images/projects/north-willoughby-exterior-verandah-finish.jpg",
        alt: "North Willoughby verandah and side entry after exterior painting",
        caption:
          "Verandah walls, ceiling lines, and surrounding trim finished with clean detail work.",
      },
    ],
  },
  {
    slug: "north-willoughby-exterior-house-repaint-gallery",
    title: "North Willoughby Exterior House Repaint",
    category: "Exterior Painting",
    suburb: "North Willoughby, NSW",
    projectSlug: "north-willoughby-exterior-house-repaint",
    summary:
      "Finished exterior painting across the North Willoughby facade, trim, windows, eaves, verandah, side walls, and covered areas.",
    coverImage:
      "/images/projects/north-willoughby-exterior-house-repaint-after.jpg",
    coverAlt:
      "North Willoughby house exterior after professional repainting by F&S Painting",
    sashWindowEvidence: {
      description:
        "The finished front sash window is shown within this completed North Willoughby exterior repaint.",
      imageTitles: ["Front Window Detail"],
    },
    images: [
      {
        title: "Front Facade Painting",
        image:
          "/images/projects/north-willoughby-exterior-house-repaint-front-facade-finish.jpg",
        alt: "North Willoughby front facade after exterior painting",
        caption:
          "Freshly finished facade, front fence, and exterior trim in natural daylight.",
      },
      {
        title: "Front Entry and Trim",
        image:
          "/images/projects/north-willoughby-exterior-house-repaint-front-entry-finish.jpg",
        alt: "North Willoughby front entry and trim after exterior painting",
        caption:
          "Entry presentation and trim details completed with a clean exterior finish.",
      },
      {
        title: "Window and Eaves Detail",
        image:
          "/images/projects/north-willoughby-exterior-house-repaint-window-eaves-finish.jpg",
        alt: "North Willoughby painted window trim and eaves detail",
        caption: "Window trims and eaves shown with even, crisp paint lines.",
      },
      {
        title: "Front Window Detail",
        image:
          "/images/projects/north-willoughby-exterior-house-repaint-front-window-finish.jpg",
        alt: "North Willoughby front window surrounds after exterior painting",
        caption:
          "Front window surrounds and adjacent exterior wall finished neatly.",
      },
      {
        title: "Side Wall Painting",
        image:
          "/images/projects/north-willoughby-exterior-house-repaint-side-wall-finish.jpg",
        alt: "North Willoughby side exterior wall after repainting",
        caption:
          "Side wall surfaces, trim, and boundary details completed in a durable finish.",
      },
      {
        title: "Side Eaves and Windows",
        image:
          "/images/projects/north-willoughby-exterior-house-repaint-side-eaves-finish.jpg",
        alt: "North Willoughby side eaves and windows after exterior painting",
        caption:
          "Side elevation detailing finished around the eaves and window trims.",
      },
      {
        title: "Rear Patio Painting",
        image:
          "/images/projects/north-willoughby-exterior-house-repaint-rear-patio-finish.jpg",
        alt: "North Willoughby rear patio after exterior painting",
        caption:
          "Rear patio walls, ceiling, and doors completed with an even exterior coating.",
      },
      {
        title: "Verandah Detail Painting",
        image:
          "/images/projects/north-willoughby-exterior-house-repaint-verandah-finish.jpg",
        alt: "North Willoughby verandah ceiling and wall finishes",
        caption:
          "Verandah ceiling, wall, and exterior details finished cleanly.",
      },
      {
        title: "Side Wall Detail",
        image:
          "/images/projects/north-willoughby-exterior-house-repaint-side-detail-finish.jpg",
        alt: "North Willoughby side wall and trim detail after repainting",
        caption:
          "Side wall and trim detail showing a consistent painted finish.",
      },
      {
        title: "Covered Walkway Painting",
        image:
          "/images/projects/north-willoughby-exterior-house-repaint-covered-walkway-finish.jpg",
        alt: "North Willoughby covered side walkway after exterior painting",
        caption:
          "Covered walkway walls, ceiling, and trim completed with a tidy finish.",
      },
    ],
  },
  {
    slug: "carlingford-exterior-house-painting",
    title: "Carlingford Exterior House Painting",
    category: "Exterior Painting",
    suburb: "Carlingford, NSW",
    summary:
      "Finished exterior house painting across the Carlingford facade, Tudor-style trim, garage area, entry corners, patio walls, side walls, gutters, and exterior details.",
    coverImage: "/images/projects/carlingford-front-driveway-finish.jpg",
    coverAlt:
      "Carlingford house exterior with freshly painted white walls, black trim, and garage facade",
    images: [
      {
        title: "Front Facade Painting",
        image: "/images/projects/carlingford-front-driveway-finish.jpg",
        alt: "Carlingford front house facade after exterior repainting",
        caption:
          "Front facade, garage area, and Tudor-style trim finished in a clean exterior colour scheme.",
      },
      {
        title: "Driveway and Trim Painting",
        image: "/images/projects/carlingford-front-van-finish.jpg",
        alt: "Carlingford driveway and front facade after exterior painting with F&S Painting van",
        caption:
          "Driveway-facing walls and trims refreshed with crisp black and white detailing.",
      },
      {
        title: "Entry Corner Painting",
        image: "/images/projects/carlingford-entry-corner-finish.jpg",
        alt: "Carlingford entry corner after repainting with black doors and white exterior walls",
        caption:
          "Entry doors, gutters, trims, and surrounding masonry finished for a tidy exterior detail.",
      },
      {
        title: "Rear Patio Painting",
        image: "/images/projects/carlingford-rear-patio-finish.jpg",
        alt: "Carlingford rear patio exterior wall after repainting",
        caption:
          "Rear patio walls, eaves, and black trim repainted for a consistent outdoor finish.",
      },
      {
        title: "Brick Patio Painting",
        image: "/images/projects/carlingford-brick-patio-finish.jpg",
        alt: "Carlingford enclosed patio brick wall after grey exterior painting",
        caption:
          "Brick patio walls coated in a durable grey finish with clean trim lines.",
      },
      {
        title: "Side Wall Painting",
        image: "/images/projects/carlingford-side-wall-finish.jpg",
        alt: "Carlingford side wall after exterior repainting beside utility area",
        caption:
          "Side wall and eaves repainted for a clean, even finish around service areas.",
      },
      {
        title: "Side Gate Painting",
        image: "/images/projects/carlingford-side-gate-finish.jpg",
        alt: "Carlingford side passage after exterior repainting with black gate and white downpipes",
        caption:
          "Side passage details finished with sharp black trim and clean white downpipes.",
      },
      {
        title: "Wide Front Painting",
        image: "/images/projects/carlingford-front-wide-finish.jpg",
        alt: "Carlingford wide front facade after exterior house repainting",
        caption:
          "Wide front view showing the refreshed masonry, roofline trim, and facade presentation.",
      },
      {
        title: "Side Lawn Painting",
        image: "/images/projects/carlingford-side-lawn-finish.jpg",
        alt: "Carlingford side lawn elevation after exterior repainting",
        caption:
          "Side elevation finished with a fresh exterior coating and tidy trim contrast.",
      },
      {
        title: "Driveway Van Painting",
        image: "/images/projects/carlingford-driveway-van-finish.jpg",
        alt: "Carlingford driveway facade after repainting with F&S Painting van",
        caption:
          "Finished driveway facade with bright walls, black trim, and clean entry presentation.",
      },
      {
        title: "Front Work Progress",
        image: "/images/projects/carlingford-work-progress-front.jpg",
        alt: "Carlingford exterior repainting in progress with painters preparing front facade",
        caption:
          "Front facade work in progress during preparation and exterior repainting.",
      },
    ],
  },
  {
    slug: "earlwood-exterior-house-refresh",
    title: "Earlwood Exterior House Refresh",
    category: "Exterior Painting",
    suburb: "Earlwood, NSW",
    summary:
      "Finished exterior house painting across an Earlwood front facade, side elevations, verandah, entry door, garage, outbuilding, trim, gutters, and painted detail areas.",
    coverImage: "/images/projects/earlwood-exterior-front-facade.jpg",
    coverAlt: "Earlwood house front facade after exterior painting refresh",
    images: [
      {
        title: "Side Wall Painting",
        image: "/images/projects/earlwood-exterior-side-wall-finish.jpg",
        alt: "Earlwood side wall after exterior painting refresh",
        caption:
          "Side wall, trims, gutters, and service-area details finished with a clean exterior coating.",
      },
      {
        title: "Side Wall Detail",
        image: "/images/projects/earlwood-exterior-side-wall-detail.jpg",
        alt: "Earlwood side wall detail after exterior repainting",
        caption:
          "Close side-wall view showing neat trim, sill, pipe, and wall finish work.",
      },
      {
        title: "Front Angle Painting",
        image: "/images/projects/earlwood-exterior-front-angle.jpg",
        alt: "Earlwood front house angle after exterior painting",
        caption:
          "Front angle showing refreshed brickwork details, gables, gutters, and painted trim.",
      },
      {
        title: "Front Site View",
        image: "/images/projects/earlwood-exterior-front-with-van.jpg",
        alt: "Earlwood exterior painting site with F&S Painting van",
        caption:
          "Front site view showing the completed exterior palette and protected work area.",
      },
      {
        title: "Front Facade Painting",
        image: "/images/projects/earlwood-exterior-front-facade.jpg",
        alt: "Earlwood house front facade after exterior painting refresh",
        caption:
          "Front facade, porch, gables, and trim finished for a sharper street presentation.",
      },
      {
        title: "Side Window Painting",
        image: "/images/projects/earlwood-exterior-side-window.jpg",
        alt: "Earlwood side window and exterior wall after repainting",
        caption:
          "Side window surrounds, brick column detail, wall finish, and eaves repainted cleanly.",
      },
      {
        title: "Verandah Soffit Painting",
        image: "/images/projects/earlwood-exterior-verandah-soffit.jpg",
        alt: "Earlwood verandah soffit after exterior painting",
        caption:
          "Verandah ceiling, moulding, entry surrounds, and brick details refreshed.",
      },
      {
        title: "Entry Door Painting",
        image: "/images/projects/earlwood-exterior-entry-door.jpg",
        alt: "Earlwood entry door and trim after exterior painting",
        caption:
          "Entry door, frame, trim, and sheltered porch details finished with clean lines.",
      },
      {
        title: "F&S Painting Site View",
        image: "/images/projects/earlwood-exterior-site-van.jpg",
        alt: "F&S Painting van outside Earlwood exterior house painting project",
        caption:
          "Site view with F&S Painting van and exterior work completed around the house frontage.",
      },
      {
        title: "Side Elevation Painting",
        image: "/images/projects/earlwood-exterior-side-elevation.jpg",
        alt: "Earlwood side elevation and window trims after exterior painting",
        caption:
          "Side elevation, windows, downpipes, and garage-facing details refreshed.",
      },
      {
        title: "Garage Painting",
        image: "/images/projects/earlwood-exterior-garage-finish.jpg",
        alt: "Earlwood garage doors after exterior painting refresh",
        caption:
          "Garage doors, trim, and surrounding painted surfaces finished in a neat dark contrast.",
      },
      {
        title: "Rear Sunroom Painting",
        image: "/images/projects/earlwood-exterior-rear-sunroom.jpg",
        alt: "Earlwood rear sunroom exterior after repainting",
        caption:
          "Rear sunroom wall, window frames, fascia, and adjoining exterior surfaces refreshed.",
      },
      {
        title: "Outbuilding Front Painting",
        image: "/images/projects/earlwood-exterior-outbuilding-front.jpg",
        alt: "Earlwood outbuilding front after exterior painting",
        caption:
          "Outbuilding front wall, roofline, gutter, and painted cladding completed.",
      },
      {
        title: "Outbuilding Side Painting",
        image: "/images/projects/earlwood-exterior-outbuilding-side.jpg",
        alt: "Earlwood outbuilding side after exterior painting",
        caption:
          "Outbuilding side elevation finished to match the refreshed exterior colour scheme.",
      },
    ],
  },
  {
    slug: "balgowlah-heights-interior",
    title: "Balgowlah Heights Interior Painting",
    category: "Interior Painting",
    suburb: "Balgowlah Heights, NSW",
    summary:
      "Finished residential interior painting across the hallway, living area, stairwell, upper landing, and feature rooms in a Balgowlah Heights home.",
    coverImage: "/images/projects/balgowlah-heights-hallway-stairs.jpg",
    coverAlt:
      "Balgowlah Heights hallway and stairs with freshly finished white interior walls",
    images: [
      {
        title: "Hallway and Stair Painting",
        image: "/images/projects/balgowlah-heights-hallway-stairs.jpg",
        alt: "Balgowlah Heights hallway and stair area after fresh interior painting",
        caption:
          "Hallway and stair walls finished cleanly around timber floors and stair details.",
      },
      {
        title: "Living Room Painting",
        image: "/images/projects/balgowlah-heights-living-room.jpg",
        alt: "Balgowlah Heights living room after interior repainting with balcony doors",
        caption:
          "Living area repainted for a bright, open finish with clean wall and ceiling lines.",
      },
      {
        title: "Upper Stairwell Painting",
        image: "/images/projects/balgowlah-heights-upper-stairwell.jpg",
        alt: "Upper stairwell and landing after interior painting in Balgowlah Heights",
        caption:
          "Tall stairwell and upper landing areas finished with a consistent white coating.",
      },
      {
        title: "Stair Void Wall Painting",
        image: "/images/projects/balgowlah-heights-stair-void.jpg",
        alt: "Balgowlah Heights stair void wall and railing area after interior repainting",
        caption:
          "Stair void walls repainted carefully around timber stairs and stainless railing.",
      },
      {
        title: "Upper Room Painting",
        image: "/images/projects/balgowlah-heights-view-room.jpg",
        alt: "Upper room in Balgowlah Heights home after interior painting with harbour view",
        caption:
          "Upper-level room finished with clean walls beside large windows and built-in storage.",
      },
      {
        title: "Stair Detail Painting",
        image: "/images/projects/balgowlah-heights-stair-detail.jpg",
        alt: "Balgowlah Heights stair detail after repainting beside timber stairs",
        caption:
          "Detailed stair wall finish with crisp lines beside timber steps and metal balustrade.",
      },
      {
        title: "Interior Stairwell Painting",
        image: "/images/projects/interior-stair-after.jpg",
        alt: "Freshly repainted interior stairwell walls by F&S Painting",
        caption:
          "Clean neutral stairwell repaint with sharp wall and trim presentation.",
      },
      {
        title: "Garage Wall Repaint",
        image: "/images/projects/interior-garage-after.jpg",
        alt: "Freshly repainted garage interior walls after preparation in Sydney",
        caption:
          "Prepared and repainted garage walls for a brighter, cleaner finish.",
      },
    ],
  },
  {
    slug: "north-ryde-interior-house-repaint",
    title: "North Ryde Interior House Repaint",
    category: "Interior Painting",
    suburb: "North Ryde, NSW",
    summary:
      "Finished residential interior painting across stairwell, hallway, bedroom, landing, ceiling, and wall areas in a North Ryde home.",
    coverImage: "/images/projects/north-ryde-corner-wall-finish.jpg",
    coverAlt:
      "North Ryde corner wall and ceiling line after repainting with a clean neutral finish",
    images: [
      {
        title: "Corner Wall Painting",
        image: "/images/projects/north-ryde-corner-wall-finish.jpg",
        alt: "North Ryde corner wall and ceiling line after interior repainting",
        caption:
          "Corner wall, ceiling line, and neutral interior finish completed with clean edges.",
      },
      {
        title: "Stairwell Before Preparation",
        image: "/images/projects/north-ryde-stairwell-before.jpg",
        alt: "North Ryde stairwell before repainting with timber wall lining",
        caption:
          "Stairwell area before the final repaint, showing existing timber lining and wall surfaces.",
      },
      {
        title: "Room Wall Painting",
        image: "/images/projects/north-ryde-room-wall-finish.jpg",
        alt: "North Ryde room wall after interior repainting",
        caption:
          "Room wall refreshed with a clean, even neutral paint finish around timber trim.",
      },
      {
        title: "Feature Wall Painting",
        image: "/images/projects/north-ryde-feature-wall-finish.jpg",
        alt: "North Ryde feature wall after interior repainting",
        caption:
          "Feature wall and adjacent ceiling line finished neatly beside timber door trim.",
      },
      {
        title: "Hallway Wall Painting",
        image: "/images/projects/north-ryde-hallway-finish.jpg",
        alt: "North Ryde hallway wall after interior repainting",
        caption:
          "Hallway wall and doorway surrounds repainted for a cleaner, brighter passage finish.",
      },
      {
        title: "Stairwell Painting",
        image: "/images/projects/north-ryde-stairwell-finish.jpg",
        alt: "North Ryde stairwell wall after interior painting",
        caption:
          "Stairwell wall and landing area finished carefully around timber balustrade details.",
      },
      {
        title: "Bedroom Wall Painting",
        image: "/images/projects/north-ryde-bedroom-wall-finish.jpg",
        alt: "North Ryde bedroom wall after repainting",
        caption:
          "Bedroom wall repainted with a soft neutral tone and clean ceiling line.",
      },
      {
        title: "Bedroom Window Painting",
        image: "/images/projects/north-ryde-bedroom-window-finish.jpg",
        alt: "North Ryde bedroom interior after wall repainting beside window",
        caption:
          "Bedroom wall and window-side area refreshed with a consistent interior finish.",
      },
      {
        title: "Ceiling Corner Painting",
        image: "/images/projects/north-ryde-ceiling-corner-finish.jpg",
        alt: "North Ryde ceiling corner and wall after repainting",
        caption:
          "Ceiling corner and surrounding wall areas finished with smooth, tidy paintwork.",
      },
      {
        title: "Landing Wall Painting",
        image: "/images/projects/north-ryde-landing-wall-finish.jpg",
        alt: "North Ryde landing wall after interior repainting",
        caption:
          "Landing wall and stair opening refreshed with a clean neutral interior coating.",
      },
    ],
  },
  {
    slug: "willoughby-interior-wall-repaint",
    title: "Willoughby Interior Wall Repaint",
    category: "Interior Painting",
    suburb: "Willoughby, NSW",
    summary:
      "Interior wall preparation and repainting across hallway and bedroom areas in a Willoughby home, completed on 15 May 2024.",
    coverImage: "/images/projects/willoughby-hallway-wall-finish.jpg",
    coverAlt:
      "Willoughby hallway and interior walls after repainting by F&S Painting",
    images: [
      {
        title: "Wall Preparation",
        image: "/images/projects/willoughby-interior-wall-preparation.jpg",
        alt: "Willoughby interior wall during patching and surface preparation",
        caption:
          "Wall surfaces patched, sanded, and protected before the final repaint.",
      },
      {
        title: "Hallway Wall Painting",
        image: "/images/projects/willoughby-hallway-wall-finish.jpg",
        alt: "Willoughby hallway walls after interior repainting",
        caption:
          "Hallway walls refreshed with a clean neutral finish around the upper void and trim.",
      },
      {
        title: "Bedroom Wall Painting",
        image: "/images/projects/willoughby-bedroom-wall-finish.jpg",
        alt: "Willoughby bedroom walls after interior repainting",
        caption:
          "Bedroom wall and ceiling lines completed neatly around window and trim details.",
      },
      {
        title: "Bedroom Wide Painting",
        image: "/images/projects/willoughby-bedroom-finish-wide.jpg",
        alt: "Willoughby bedroom after fresh interior wall painting",
        caption:
          "Bedroom walls refreshed with a clean, consistent finish around furniture and window areas.",
      },
      {
        title: "Bedroom Side Wall Painting",
        image: "/images/projects/willoughby-bedroom-finish-bed.jpg",
        alt: "Willoughby bedroom side wall after repainting",
        caption:
          "Bedroom side wall and skirting areas finished with a soft, even interior coating.",
      },
    ],
  },
  {
    slug: "north-bridge-interior",
    title: "North Bridge Interior Painting",
    category: "Interior Painting",
    suburb: "North Bridge, NSW",
    summary:
      "Finished residential interior painting across living, kitchen, bedroom, bathroom, stairwell, door, wardrobe, laundry, and detailed interior surfaces in a North Bridge home.",
    coverImage: "/images/projects/north-bridge-dining-feature-wall-finish.jpg",
    coverAlt:
      "North Bridge dining and living interior after fresh wall and feature wall painting",
    images: [
      {
        title: "Dining Feature Wall Painting",
        image: "/images/projects/north-bridge-dining-feature-wall-finish.jpg",
        alt: "North Bridge dining area after interior painting with dark feature wall and timber floors",
        caption:
          "Dining and feature wall surfaces repainted for a clean, polished interior finish.",
      },
      {
        title: "Kitchen Painting",
        image: "/images/projects/north-bridge-kitchen-finish.jpg",
        alt: "North Bridge kitchen area after interior painting with fresh ceiling and wall finishes",
        caption:
          "Kitchen walls and high ceiling areas finished around cabinetry and natural light.",
      },
      {
        title: "High Ceiling Kitchen Painting",
        image: "/images/projects/north-bridge-high-ceiling-kitchen-finish.jpg",
        alt: "North Bridge high ceiling kitchen area after repainting",
        caption:
          "High ceiling and upper wall surfaces repainted for a brighter kitchen and dining space.",
      },
      {
        title: "Laundry Painting",
        image: "/images/projects/north-bridge-laundry-finish.jpg",
        alt: "North Bridge laundry after interior repainting with clean white walls and trim",
        caption:
          "Laundry walls and trims refreshed around cabinets, appliances, and wet area details.",
      },
      {
        title: "Bedroom Wardrobe Painting",
        image: "/images/projects/north-bridge-bedroom-wardrobe-finish.jpg",
        alt: "North Bridge bedroom wardrobe wall after fresh interior repainting",
        caption:
          "Bedroom walls and wardrobe surrounds finished with a clean neutral coating.",
      },
      {
        title: "Bedroom Window Painting",
        image: "/images/projects/north-bridge-bedroom-window-finish.jpg",
        alt: "North Bridge bedroom window and wall after interior painting",
        caption:
          "Bedroom wall, trim, and window surrounds repainted for a tidy finish.",
      },
      {
        title: "Bedroom Fireplace Detail",
        image: "/images/projects/north-bridge-bedroom-fireplace-before.jpg",
        alt: "North Bridge bedroom fireplace and ceiling detail before interior repainting",
        caption:
          "Bedroom fireplace, ceiling edge, and surrounding wall detail documented as part of the interior work.",
      },
      {
        title: "Bathroom Painting",
        image: "/images/projects/north-bridge-bathroom-finish.jpg",
        alt: "North Bridge bathroom after interior painting with clean ceiling and trim",
        caption:
          "Bathroom ceiling, door trim, and surrounding surfaces refreshed with a clean finish.",
      },
      {
        title: "Stairwell Painting",
        image: "/images/projects/north-bridge-stairwell-finish.jpg",
        alt: "North Bridge stairwell after repainting with clean walls and timber stair details",
        caption:
          "Stairwell walls and surrounding details repainted around timber rail and stairs.",
      },
      {
        title: "Entry Door Painting",
        image: "/images/projects/north-bridge-entry-door-finish.jpg",
        alt: "North Bridge entry door and trim after painting",
        caption:
          "Entry door, trim, and surrounding detail finished with a clean interior coating.",
      },
    ],
  },
  {
    slug: "parramatta-medical-centre",
    title: "Parramatta Medical Centre Interior Painting",
    category: "Commercial Painting",
    suburb: "Parramatta, NSW",
    summary:
      "Finished commercial interior painting across the reception, waiting area, treatment rooms, consultation rooms, and office spaces at Parramatta Medical Centre.",
    coverImage: "/images/projects/parramatta-medical-centre-reception.jpg",
    coverAlt:
      "Parramatta Medical Centre reception area with freshly finished commercial interior walls",
    images: [
      {
        title: "Reception Area Painting",
        image: "/images/projects/parramatta-medical-centre-reception.jpg",
        alt: "Parramatta Medical Centre reception area after professional commercial interior painting",
        caption:
          "Reception walls and customer-facing areas finished for a clean first impression.",
      },
      {
        title: "Treatment Room Painting",
        image: "/images/projects/parramatta-medical-centre-treatment-room.jpg",
        alt: "Medical centre treatment room with freshly painted neutral walls in Parramatta",
        caption:
          "Treatment room walls repainted with a practical, clean commercial finish.",
      },
      {
        title: "Office Wall Painting",
        image: "/images/projects/parramatta-medical-centre-office.jpg",
        alt: "Parramatta medical office room after interior wall repainting",
        caption:
          "Office wall finish refreshed while keeping the workspace professional and tidy.",
      },
      {
        title: "Consultation Room Painting",
        image: "/images/projects/parramatta-medical-centre-consult-room.jpg",
        alt: "Medical consultation room after commercial repainting in Parramatta",
        caption: "Consultation room repaint with a smooth neutral wall finish.",
      },
      {
        title: "Waiting Area Painting",
        image: "/images/projects/parramatta-medical-centre-waiting-area.jpg",
        alt: "Parramatta Medical Centre waiting area after commercial interior painting",
        caption:
          "Waiting area and shared patient space finished with a clean commercial look.",
      },
    ],
  },
  {
    slug: "chatswood-commercial-reception-finish",
    title: "Artarmon Commercial Reception Painting",
    category: "Commercial Painting",
    suburb: "Artarmon, NSW",
    summary:
      "Commercial interior painting across the reception counter, office corridor, hallway, storage room, and client-facing entry areas in an Artarmon office.",
    coverImage: "/images/projects/commercial-reception-after.jpg",
    coverAlt:
      "Artarmon commercial office reception area after fresh interior repainting by F&S Painting",
    images: [
      {
        title: "Reception Painting",
        image: "/images/projects/commercial-reception-after.jpg",
        alt: "Artarmon commercial office reception area after fresh interior repainting",
        caption:
          "Reception area repainted for a cleaner and more professional first impression.",
      },
      {
        title: "Reception Counter Detail",
        image: "/images/projects/chatswood-commercial-reception-counter.jpg",
        alt: "Artarmon office reception counter and work surface after interior painting",
        caption:
          "Reception counter, work surface, and surrounding walls finished with a clean commercial look.",
      },
      {
        title: "Office Corridor Painting",
        image: "/images/projects/chatswood-commercial-office-corridor.jpg",
        alt: "Artarmon office corridor and room entries after commercial interior painting",
        caption:
          "Corridor walls, door frames, and room entries repainted for a brighter office finish.",
      },
      {
        title: "Hallway Door Painting",
        image: "/images/projects/chatswood-commercial-hallway-doors.jpg",
        alt: "Artarmon office hallway with white doors and painted walls after repainting",
        caption:
          "Hallway, column, doors, and wall surfaces refreshed with a neat neutral finish.",
      },
      {
        title: "Storage Room Detail",
        image: "/images/projects/chatswood-commercial-storage-room.jpg",
        alt: "Artarmon office storage room and shelving area after painting",
        caption:
          "Storage room walls, shelves, and trims repainted to keep the back-of-house area tidy.",
      },
      {
        title: "Wide Reception View",
        image: "/images/projects/chatswood-commercial-reception-wide.jpg",
        alt: "Wide view of Artarmon office reception and glass entry after commercial painting",
        caption:
          "Wide reception view showing the refreshed counter, entry glazing, and office presentation.",
      },
    ],
  },
  {
    slug: "chatswood-office-room-refresh",
    title: "Office Room Refresh",
    category: "Commercial Painting",
    suburb: "Chatswood, NSW",
    summary:
      "Commercial interior painting across a private office, boardroom, waiting area, reception zone, corridor, and meeting room spaces in a Chatswood office.",
    coverImage: "/images/projects/interior-office-room-after.jpg",
    coverAlt:
      "Chatswood office room with fresh neutral commercial interior painting",
    images: [
      {
        title: "Private Office Painting",
        image: "/images/projects/interior-office-room-after.jpg",
        alt: "Chatswood private office room after neutral commercial interior painting",
        caption:
          "Private office walls and work area refreshed with a clean neutral finish for everyday use.",
      },
      {
        title: "Waiting Area Painting",
        image: "/images/projects/chatswood-office-waiting-area-finish.jpg",
        alt: "Chatswood office waiting area and corridor after commercial repainting",
        caption:
          "Waiting area, hallway, and glass-partition entry finished for a brighter client-facing presentation.",
      },
      {
        title: "Boardroom Painting",
        image: "/images/projects/chatswood-office-boardroom-finish.jpg",
        alt: "Chatswood office boardroom after commercial interior painting",
        caption:
          "Boardroom walls and window-side meeting space repainted for a clean professional look.",
      },
      {
        title: "Reception Hallway Painting",
        image: "/images/projects/chatswood-office-reception-hallway-finish.jpg",
        alt: "Chatswood office reception hallway after commercial repainting",
        caption:
          "Reception-side hallway and shared entry path refreshed with a neat commercial finish.",
      },
      {
        title: "Meeting Room Painting",
        image: "/images/projects/chatswood-office-meeting-room-finish.jpg",
        alt: "Chatswood office meeting room after commercial interior painting",
        caption:
          "Meeting room walls, cabinetry surrounds, and work surfaces presented with a tidy neutral repaint.",
      },
      {
        title: "Glass Corridor Painting",
        image: "/images/projects/chatswood-office-glass-corridor-finish.jpg",
        alt: "Chatswood office glass corridor and boardroom entry after repainting",
        caption:
          "Glass-partition corridor and room entries repainted to keep the office feeling bright and consistent.",
      },
      {
        title: "Lobby Painting",
        image: "/images/projects/chatswood-office-lobby-finish.jpg",
        alt: "Chatswood office lobby and lift-side seating area after commercial painting",
        caption:
          "Lobby seating area and lift-side walls finished for a cleaner first impression.",
      },
    ],
  },
  {
    slug: "chatswood-apartment-interior-repaint",
    title: "Chatswood Apartment Interior Repaint",
    category: "Interior Painting",
    suburb: "Chatswood, NSW",
    summary:
      "F&S Painting completed a full interior refresh for this Chatswood apartment, including careful protection, patching, sanding, priming where required, and repainting across ceilings, walls, selected doors, windows, and frames.",
    relatedLinks: [
      {
        label: "Explore painting services in Chatswood",
        href: "/painters-chatswood",
      },
    ],
    coverImage:
      "/images/projects/chatswood-apartment-hallway-wardrobe-finish.webp",
    coverAlt:
      "Chatswood apartment hallway and wardrobe after a clean interior repaint",
    completionDate: "2026-07-31",
    images: [
      {
        title: "Wall and Ceiling Preparation",
        image: "/images/projects/chatswood-apartment-preparation-painter.webp",
        alt: "Painter completing detailed wall and ceiling preparation in a Chatswood apartment",
        caption:
          "Careful preparation around the wall and ceiling edges before the finish was completed.",
      },
      {
        title: "Living Room Protection",
        image:
          "/images/projects/chatswood-apartment-living-room-protection.webp",
        alt: "Chatswood apartment living room furniture protected during interior repainting",
        caption:
          "Furniture and room contents covered before the surrounding walls and ceiling were painted.",
      },
      {
        title: "Bedroom Protection",
        image: "/images/projects/chatswood-apartment-bedroom-protection.webp",
        alt: "Chatswood apartment bedroom protected during wall and ceiling repainting",
        caption:
          "Bedroom furniture protected while the walls, ceiling, and surrounding details were prepared.",
      },
      {
        title: "Open-Plan Area Protection",
        image: "/images/projects/chatswood-apartment-open-plan-protection.webp",
        alt: "Chatswood apartment open-plan living area protected during interior painting",
        caption:
          "Protective coverings used across the open-plan area before the final painting stages.",
      },
      {
        title: "Bedroom Wall and Ceiling Finish",
        image: "/images/projects/chatswood-apartment-bedroom-finish-1.webp",
        alt: "Chatswood apartment bedroom after wall and ceiling repainting",
        caption:
          "Light walls and ceiling completed for a cleaner and brighter bedroom finish.",
      },
      {
        title: "Bathroom and Hallway Finish",
        image: "/images/projects/chatswood-apartment-after.webp",
        alt: "Chatswood apartment bathroom and hallway after interior repainting",
        caption:
          "Completed bathroom-side and hallway surfaces after preparation and repainting.",
      },
      {
        title: "Bathroom Ceiling Detail",
        image:
          "/images/projects/chatswood-apartment-bathroom-ceiling-finish-2.webp",
        alt: "Chatswood apartment bathroom ceiling and upper wall detail after repainting",
        caption:
          "Bathroom ceiling and upper wall details finished with clean edges around the existing fittings.",
      },
      {
        title: "Bedroom Repaint Finish",
        image: "/images/projects/chatswood-apartment-bedroom-finish-2.webp",
        alt: "Chatswood apartment bedroom walls and ceiling after repainting",
        caption:
          "Completed bedroom repaint showing the refreshed light wall and ceiling surfaces.",
      },
      {
        title: "Bedroom Window Wall Finish",
        image:
          "/images/projects/chatswood-apartment-bedroom-window-finish.webp",
        alt: "Chatswood apartment bedroom window wall and ceiling after repainting",
        caption:
          "Freshly finished bedroom walls and ceiling around the existing windows and built-in storage.",
      },
      {
        title: "Hallway and Wardrobe Finish",
        image:
          "/images/projects/chatswood-apartment-hallway-wardrobe-finish.webp",
        alt: "Chatswood apartment hallway and wardrobe after interior repainting",
        caption:
          "The finished hallway and wardrobe area combines brighter painted surfaces with retained timber character.",
      },
    ],
  },
  {
    slug: "chatswood-exterior-gable-trim-repaint",
    title: "Chatswood Exterior Gable and Trim Repaint",
    category: "Exterior Painting",
    suburb: "Chatswood, NSW",
    summary:
      "Finished Chatswood exterior painting across front gables, fascia, roofline, and decorative trim areas.",
    coverImage:
      "/images/projects/chatswood-blakesley-exterior-front-facade.jpg",
    coverAlt:
      "Chatswood brick home exterior after gable and trim repainting by F&S Painting",
    completionDate: "2025-07-22",
    images: [
      {
        title: "Front Facade Painting",
        image: "/images/projects/chatswood-blakesley-exterior-front-facade.jpg",
        alt: "Chatswood brick home front facade after exterior gable and trim repainting",
        caption:
          "Front facade, gables, fascia, and decorative trim refreshed for a cleaner street presentation.",
      },
      {
        title: "Roofline Trim Painting",
        image:
          "/images/projects/chatswood-blakesley-exterior-roofline-detail-1.jpg",
        alt: "Chatswood roofline trim after exterior repainting near tiled roof",
        caption:
          "Roofline timber, fascia, and gable trim finished neatly after preparation.",
      },
      {
        title: "Gable Detail Painting",
        image:
          "/images/projects/chatswood-blakesley-exterior-roofline-detail-2.jpg",
        alt: "Chatswood exterior gable detail after green trim and cream panel repainting",
        caption:
          "Decorative gable panels and green trim repainted for a sharper exterior detail.",
      },
    ],
  },
  {
    slug: "chatswood-kooringa-interior-room-bathroom-painting",
    title: "Chatswood Interior Room and Bathroom Painting",
    category: "Interior Painting",
    suburb: "Chatswood, NSW",
    summary:
      "Finished Chatswood interior painting across bedroom wall, ceiling, and bathroom ceiling areas.",
    coverImage: "/images/projects/chatswood-kooringa-bedroom-finish-1.jpg",
    coverAlt:
      "Chatswood bedroom after interior wall and ceiling painting by F&S Painting",
    completionDate: "2025-09-25",
    images: [
      {
        title: "Bedroom Wall and Ceiling Painting",
        image: "/images/projects/chatswood-kooringa-bedroom-finish-1.jpg",
        alt: "Chatswood bedroom wall and ceiling after interior repainting",
        caption:
          "Bedroom walls and ceiling refreshed with a clean, consistent finish.",
      },
      {
        title: "Second Bedroom Wall Painting",
        image: "/images/projects/chatswood-kooringa-bedroom-finish-2.jpg",
        alt: "Chatswood bedroom wall near window after interior repainting",
        caption:
          "Window-side wall and ceiling area repainted for a brighter room finish.",
      },
      {
        title: "Bathroom Ceiling Painting",
        image:
          "/images/projects/chatswood-kooringa-bathroom-ceiling-finish.jpg",
        alt: "Chatswood bathroom ceiling after repainting by F&S Painting",
        caption:
          "Bathroom ceiling repainted with a neat, clean finish around existing fixtures.",
      },
    ],
  },
  {
    slug: "lindfield-exterior-window-trim-repaint",
    title: "Lindfield Exterior Window and Trim Repaint",
    category: "Exterior Painting",
    suburb: "Lindfield, NSW",
    summary:
      "Finished Lindfield exterior repainting across timber windows, door trim, verandah details, and rear exterior wall areas.",
    coverImage: "/images/projects/lindfield-door-trim-finish.jpg",
    coverAlt: "Lindfield exterior door and trim after fresh repainting",
    images: [
      {
        title: "Door Trim Painting",
        image: "/images/projects/lindfield-door-trim-finish.jpg",
        alt: "Lindfield exterior door and surrounding trim after repainting",
        caption:
          "Exterior door and surrounding trim refreshed with a clean painted finish.",
      },
      {
        title: "Verandah Window Painting",
        image: "/images/projects/lindfield-verandah-window-finish.jpg",
        alt: "Lindfield verandah window and frame after exterior repainting",
        caption:
          "Verandah window frames and trim repainted for a brighter exterior presentation.",
      },
      {
        title: "French Door and Window Painting",
        image: "/images/projects/lindfield-french-door-window-finish.jpg",
        alt: "Lindfield French door and side windows after exterior trim repainting",
        caption:
          "French door, side windows, and surrounding trim finished neatly after preparation.",
      },
      {
        title: "Rear Exterior Wall Painting",
        image: "/images/projects/lindfield-rear-exterior-wall-finish.jpg",
        alt: "Lindfield rear exterior wall and window trim after repainting",
        caption:
          "Rear exterior wall, window frames, and trim repainted as part of the Lindfield refresh.",
      },
    ],
  },
  {
    slug: "east-lindfield-exterior-house-repaint",
    relatedLinks: [
  {
    "label": "East Lindfield Interior Repaint",
    "href": "/projects/east-lindfield-interior-painting"
  },
  {
    "label": "East Lindfield Exterior Walls and Gable",
    "href": "/projects/east-lindfield-exterior-painting"
  },
  {
    "label": "East Lindfield Garage Repaint",
    "href": "/projects/east-lindfield-garage-painting"
  }
],
    title: "East Lindfield Exterior House Repaint",
    category: "Exterior Painting",
    suburb: "East Lindfield, NSW",
    summary:
      "Finished East Lindfield exterior house painting across facade walls, verandah areas, balcony details, side elevations, gutters, eaves, trims, roofline details, and outbuilding surfaces.",
    coverImage:
      "/images/projects/east-lindfield-exterior-front-facade-finish.jpg",
    coverAlt:
      "East Lindfield front facade after exterior house painting by F&S Painting",
    completionDate: "2025-12-05",
    images: [
      {
        title: "Outbuilding Exterior Finish",
        image:
          "/images/projects/east-lindfield-exterior-outbuilding-finish.jpg",
        alt: "East Lindfield outbuilding exterior after fresh wall and trim repainting",
        caption:
          "Outbuilding cladding, trim, and roller door surrounds finished with a clean exterior repaint.",
      },
      {
        title: "Rear Facade Painting",
        image:
          "/images/projects/east-lindfield-exterior-rear-facade-finish.jpg",
        alt: "East Lindfield rear facade after exterior repainting near pool and deck",
        caption:
          "Rear facade walls, trim, posts, and outdoor living surrounds refreshed for a cleaner finish.",
      },
      {
        title: "Deck and Door Surrounds",
        image: "/images/projects/east-lindfield-exterior-deck-finish.jpg",
        alt: "East Lindfield deck and French door surrounds after exterior painting",
        caption:
          "Deck-facing walls, door surrounds, posts, gutters, and trims repainted for a sharper outdoor area.",
      },
      {
        title: "Side Wall and Chimney Finish",
        image:
          "/images/projects/east-lindfield-exterior-side-wall-chimney-finish.jpg",
        alt: "East Lindfield side wall, chimney, windows, gutters, and eaves after repainting",
        caption:
          "Side wall, chimney, eaves, gutters, and window trim finished with a clean exterior coating.",
      },
      {
        title: "Verandah Ceiling Painting",
        image:
          "/images/projects/east-lindfield-exterior-verandah-ceiling-finish.jpg",
        alt: "East Lindfield verandah ceiling, brickwork, railing, and trim after repainting",
        caption:
          "Verandah ceiling, posts, brickwork, railing, and entry details refreshed with a consistent finish.",
      },
      {
        title: "Carport Ceiling and Entry Finish",
        image:
          "/images/projects/east-lindfield-exterior-carport-ceiling-finish.jpg",
        alt: "East Lindfield carport ceiling and front entry exterior after painting",
        caption:
          "Carport ceiling, entry walls, posts, and surrounding exterior details repainted neatly.",
      },
      {
        title: "Side Elevation Painting",
        image:
          "/images/projects/east-lindfield-exterior-side-elevation-finish.jpg",
        alt: "East Lindfield side elevation after exterior painting with white walls and dark gutters",
        caption:
          "Side elevation walls, windows, gutters, and trim details completed with a tidy exterior finish.",
      },
      {
        title: "Balcony Exterior Painting",
        image: "/images/projects/east-lindfield-exterior-balcony-finish.jpg",
        alt: "East Lindfield balcony and exterior door area after repainting",
        caption:
          "Balcony walls, doors, railings, and overhead trim areas refreshed for a cleaner presentation.",
      },
      {
        title: "Side Wall Painting",
        image: "/images/projects/east-lindfield-exterior-side-wall-finish.jpg",
        alt: "East Lindfield side wall and window trim after exterior repainting",
        caption:
          "Long side wall, window frames, and exterior pipe areas finished with a fresh painted surface.",
      },
      {
        title: "Roofline Detail Painting",
        image:
          "/images/projects/east-lindfield-exterior-roofline-detail-finish.jpg",
        alt: "East Lindfield upper roofline, gutters, and gable trim after exterior painting",
        caption:
          "High roofline, gutter, gable, and trim details finished as part of the exterior repaint.",
      },
      {
        title: "Front Driveway Facade",
        image:
          "/images/projects/east-lindfield-exterior-front-driveway-finish.jpg",
        alt: "East Lindfield front driveway facade after exterior painting",
        caption:
          "Driveway-facing facade, balcony, carport, posts, and trim details completed for a neat street view.",
      },
      {
        title: "Front Entry Painting",
        image:
          "/images/projects/east-lindfield-exterior-front-entry-finish.jpg",
        alt: "East Lindfield front entry, balcony, stairs, railings, and facade after repainting",
        caption:
          "Front entry facade, stairs, balcony cladding, railings, and trims refreshed with a clean finish.",
      },
      {
        title: "Awning and Trim Detail",
        image:
          "/images/projects/east-lindfield-exterior-awning-trim-finish.jpg",
        alt: "East Lindfield awning roof, gutter, fascia, and wall trim after repainting",
        caption:
          "Awning, fascia, gutter, wall trim, and detailed exterior surfaces finished after preparation.",
      },
      {
        title: "Front Facade Finish",
        image:
          "/images/projects/east-lindfield-exterior-front-facade-finish.jpg",
        alt: "East Lindfield front facade after full exterior house repainting",
        caption:
          "Front facade, balcony cladding, window trims, entry areas, and fence-facing details completed.",
      },
      {
        title: "Street View With F&S Painting Van",
        image: "/images/projects/east-lindfield-exterior-street-view-van.jpg",
        alt: "East Lindfield exterior repaint project viewed from street with F&S Painting van",
        caption:
          "Street view showing the completed exterior repaint and F&S Painting service van on site.",
      },
    ],
  },
  {
    slug: "newington-exterior-house-repaint",
    title: "Newington Exterior House Repaint",
    category: "Exterior Painting",
    suburb: "Newington, NSW",
    summary:
      "Finished exterior house painting across rear facade walls, patio surrounds, side elevations, boundary walls, and detailed exterior surfaces in Newington.",
    coverImage: "/images/projects/newington-front-side-facade-finish.jpg",
    coverAlt: "Newington side facade after exterior repainting by F&S Painting",
    images: [
      {
        title: "Side Facade Contrast Painting",
        image: "/images/projects/newington-front-side-facade-finish.jpg",
        alt: "Newington side facade after exterior repainting",
        caption:
          "Side facade and upper exterior wall areas repainted with a consistent contrast finish.",
      },
      {
        title: "Grey Side Wall Painting",
        image: "/images/projects/newington-side-wall-grey-finish.jpg",
        alt: "Newington grey side wall after exterior repainting",
        caption:
          "Side wall and gutter line refreshed with a durable grey exterior coating.",
      },
      {
        title: "Upper Pergola Detail",
        image: "/images/projects/newington-upper-pergola-finish.jpg",
        alt: "Newington upper pergola and exterior wall after repainting",
        caption:
          "Upper pergola beams, nearby wall areas, and high exterior details finished neatly after preparation.",
      },
      {
        title: "Patio Wall Painting",
        image: "/images/projects/newington-patio-wall-finish.jpg",
        alt: "Newington patio wall and rear door area after exterior repainting",
        caption:
          "Patio wall, rear door surrounds, and covered outdoor details refreshed with a clean exterior finish.",
      },
      {
        title: "Rear Facade Painting",
        image: "/images/projects/newington-rear-facade-finish.jpg",
        alt: "Newington rear facade and upper wall after exterior repainting",
        caption:
          "Rear facade walls, upper cladding, gutters, and patio roofline finished with a consistent exterior coating.",
      },
      {
        title: "Courtyard Wall Painting",
        image: "/images/projects/newington-courtyard-wall-finish.jpg",
        alt: "Newington courtyard boundary walls after exterior repainting",
        caption:
          "Courtyard and boundary wall areas repainted for a cleaner garden-side presentation.",
      },
      {
        title: "Side Wall Painting",
        image: "/images/projects/newington-side-wall-finish.jpg",
        alt: "Newington side wall and service area after exterior repainting",
        caption:
          "Side wall, service area, garden edge, and exterior details finished neatly after preparation.",
      },
      {
        title: "Side Elevation Painting",
        image: "/images/projects/newington-side-elevation-finish.jpg",
        alt: "Newington side elevation after exterior house repainting",
        caption:
          "Side elevation, upper wall, lower masonry, and trim lines repainted for a tidy exterior result.",
      },
    ],
  },
  {
    slug: "newington-interior-repaint",
    title: "Newington Interior Repaint",
    category: "Interior Painting",
    suburb: "Newington, NSW",
    summary:
      "Interior painting across Newington living, dining, kitchen, window, and bedroom areas, completed on 5 November 2018.",
    coverImage: "/images/projects/newington-interior-window-finish.jpg",
    coverAlt:
      "Newington window wall and trim after fresh interior repainting by F&S Painting",
    images: [
      {
        title: "Window Trim Painting",
        image: "/images/projects/newington-interior-window-finish.jpg",
        alt: "Newington interior window wall and trim after repainting",
        caption:
          "Window wall, trim, and surrounding interior surfaces finished with a clean neutral coating.",
      },
      {
        title: "Dining Area Painting",
        image: "/images/projects/newington-interior-dining-finish.jpg",
        alt: "Newington dining area after interior wall and ceiling repainting",
        caption:
          "Dining wall, ceiling line, and surrounding open-plan surfaces refreshed for a brighter finish.",
      },
      {
        title: "Kitchen Area Painting",
        image: "/images/projects/newington-interior-kitchen-finish.jpg",
        alt: "Newington kitchen and dining area after interior repainting",
        caption:
          "Kitchen-side walls and open-plan dining surfaces completed with a clean, even finish.",
      },
      {
        title: "Bedroom Wall Painting",
        image: "/images/projects/newington-interior-bedroom-finish.jpg",
        alt: "Newington bedroom wall and window area after interior repainting",
        caption:
          "Bedroom wall and window-side surfaces repainted for a tidy, refreshed interior result.",
      },
    ],
  },
  {
    slug: "chatswood-exterior-house-painting",
    title: "Chatswood Exterior House Painting",
    category: "Exterior Painting",
    suburb: "Chatswood, NSW",
    summary:
      "Finished exterior painting across the front entry, verandah posts, decorative trim, gables, garage-facing elevation, rear facade, and detached outdoor structure of a Chatswood home.",
    coverImage: "/images/projects/chatswood-exterior-front-facade-wide.jpg",
    coverAlt:
      "Chatswood brick house exterior with refreshed trims, gables, and garage frontage after painting",
    sashWindowEvidence: {
      description:
        "The finished upper sash windows are shown within this completed Chatswood exterior painting project.",
      imageTitles: ["Upper Roofline Detail"],
    },
    images: [
      {
        title: "Front Facade Wide View",
        image: "/images/projects/chatswood-exterior-front-facade-wide.jpg",
        alt: "Chatswood front facade and garage elevation after exterior painting",
        caption:
          "Wide front view showing the refreshed brick facade, trims, gables, and garage frontage.",
      },
      {
        title: "Entry Door Painting",
        image: "/images/projects/chatswood-exterior-entry-door-finish.jpg",
        alt: "Chatswood front entry door and stained glass surround after exterior painting",
        caption:
          "Front entry door, sidelight trims, and surrounding details finished with a clean exterior presentation.",
      },
      {
        title: "Front Verandah Detail",
        image: "/images/projects/chatswood-exterior-front-verandah-finish.jpg",
        alt: "Chatswood verandah posts, soffit, and brick entry porch after exterior painting",
        caption:
          "Verandah posts, soffit lines, and entry porch details repainted neatly along the front elevation.",
      },
      {
        title: "Site Preparation View",
        image: "/images/projects/chatswood-exterior-site-preparation.jpg",
        alt: "Chatswood house exterior during preparation with F&S Painting van on site",
        caption:
          "On-site preparation view showing access setup and protection before final exterior finishing.",
      },
      {
        title: "Front Yard Painting",
        image: "/images/projects/chatswood-exterior-front-yard-view.jpg",
        alt: "Chatswood front yard and brick house exterior after painting work",
        caption:
          "Front yard perspective showing the completed exterior trim work across the facade and gables.",
      },
      {
        title: "Side Elevation Painting",
        image: "/images/projects/chatswood-exterior-side-elevation.jpg",
        alt: "Chatswood side elevation with refreshed trims and brick exterior after painting",
        caption:
          "Side elevation and upper trim lines finished cleanly for a consistent exterior result.",
      },
      {
        title: "Street Garage View",
        image: "/images/projects/chatswood-exterior-street-garage-view.jpg",
        alt: "Chatswood street view with garage frontage and painted exterior details",
        caption:
          "Street-facing view showing the garage frontage, gable detail, and completed trim presentation.",
      },
      {
        title: "Side Gate and Porch View",
        image: "/images/projects/chatswood-exterior-side-gate-finish.jpg",
        alt: "Chatswood side gate, side wall, and porch entry after exterior painting",
        caption:
          "Side gate, wall surfaces, and porch connection finished with sharp trim contrast and tidy lines.",
      },
      {
        title: "Rear Yard View",
        image: "/images/projects/chatswood-exterior-rear-yard-view.jpg",
        alt: "Chatswood rear yard and back exterior walls after painting",
        caption:
          "Rear yard view showing the painted exterior surfaces around the back of the home.",
      },
      {
        title: "Outbuilding Painting",
        image: "/images/projects/chatswood-exterior-outbuilding-finish.jpg",
        alt: "Chatswood detached outdoor structure with repainted walls and trims",
        caption:
          "Detached outdoor structure refreshed with clean wall, trim, and eave finishes.",
      },
      {
        title: "Rear Facade Wide View",
        image: "/images/projects/chatswood-exterior-rear-facade-wide.jpg",
        alt: "Chatswood rear facade and garden side exterior after painting",
        caption:
          "Wide rear facade view showing the completed trim work across upper and lower exterior sections.",
      },
      {
        title: "Rear Entry Painting",
        image: "/images/projects/chatswood-exterior-rear-entry-finish.jpg",
        alt: "Chatswood rear entry and window surrounds after exterior painting",
        caption:
          "Rear entry, window surrounds, and adjacent trim finished for a neat and durable outdoor result.",
      },
      {
        title: "Upper Roofline Detail",
        image: "/images/projects/chatswood-exterior-upper-roofline-detail.jpg",
        alt: "Chatswood upper roofline and window trim detail after exterior painting",
        caption:
          "Upper roofline, window trims, and eave details finished cleanly along the second-storey elevation.",
      },
    ],
  },
  {
    slug: "chatswood-timber-window-repair-painting",
    title: "Chatswood Timber Window Repair & Painting",
    category: "Exterior Painting",
    suburb: "Chatswood, NSW",
    summary:
      "Timber window maintenance and repainting at a Chatswood home, including localised timber decay repairs, putty filling, sanding, oil-based undercoating, and painting.",
    coverImage: "/images/projects/chatswood-timber-window-1850.jpg",
    coverAlt:
      "Completed white timber windows after repair preparation and exterior painting in Chatswood",
    completionDate: "2026-09-15",
    sections: [
      {
        eyebrow: "Repair process A",
        title: "Localised timber repair sequence",
        summary:
          "The exposed repair area was cleaned, filled, and shaped before later sanding, undercoating, and painting.",
        imageTitles: [
          "Localised Timber Decay Exposed",
          "Filled Timber Repair Area",
        ],
      },
      {
        eyebrow: "Repair process B",
        title: "Decay repair, putty filling and repainting",
        summary:
          "This second sequence shows the damaged corner, the putty-filling stage, and the completed painted finish in order.",
        imageTitles: [
          "Window Corner Before Repair",
          "Putty Filling in Progress",
          "Repaired Corner After Painting",
        ],
      },
      {
        eyebrow: "Completed work",
        title: "Finished timber windows and frames",
        imageTitles: [
          "Completed Timber Window Bank",
          "Completed Bay Window Painting",
          "Entry Window Frames and Door Surround",
          "Entry Window Joinery Finish",
          "Tall Bay Window Finish",
          "Upper-Level Window Finish",
          "Window Sill and Frame Detail",
          "Gable Window Painting",
          "Bay Window Exterior Finish",
        ],
      },
    ],
    relatedLinks: [
      {
        label: "Timber window painting service",
        href: "/services/timber-window-painting",
      },
      { label: "Painters Chatswood", href: "/painters-chatswood" },
    ],
    images: [
      {
        title: "Localised Timber Decay Exposed",
        image: "/images/projects/chatswood-timber-window-1806.jpg",
        alt: "Chatswood timber window corner with localised decay exposed during preparation",
        caption:
          "Loose and deteriorated material was removed to expose the localised repair area before filling.",
      },
      {
        title: "Filled Timber Repair Area",
        image: "/images/projects/chatswood-timber-window-1816.jpg",
        alt: "Chatswood timber window repair area filled and shaped before sanding and undercoating",
        caption:
          "Repair filler was applied and shaped, ready for later sanding, oil-based undercoating, and painting.",
      },
      {
        title: "Window Corner Before Repair",
        image: "/images/projects/chatswood-timber-window-1808.jpg",
        alt: "Chatswood timber window corner with localised deterioration before repair",
        caption:
          "The second repair sequence begins with the deteriorated timber corner exposed for preparation.",
      },
      {
        title: "Putty Filling in Progress",
        image: "/images/projects/chatswood-timber-window-1810.jpg",
        alt: "Chatswood timber window corner during the putty-filling stage",
        caption:
          "Putty filling rebuilt the prepared corner before sanding, undercoating, and final painting.",
      },
      {
        title: "Repaired Corner After Painting",
        image: "/images/projects/chatswood-timber-window-1852.jpg",
        alt: "Chatswood timber window corner after localised repair preparation and white painting",
        caption:
          "The repaired corner after preparation, oil-based undercoating, and the completed white paint finish.",
      },
      {
        title: "Completed Timber Window Bank",
        image: "/images/projects/chatswood-timber-window-1850.jpg",
        alt: "Wide bank of white timber windows after painting in Chatswood",
        caption:
          "A wide completed view showing consistent white finishes across the timber frames and opening windows.",
      },
      {
        title: "Completed Bay Window Painting",
        image: "/images/projects/chatswood-timber-window-1855.jpg",
        alt: "Chatswood bay window with freshly painted white timber frames",
        caption:
          "The completed bay-window area with clean, even finishes across frames, trims, and sills.",
      },
      {
        title: "Entry Window Frames and Door Surround",
        image: "/images/projects/chatswood-timber-window-1983.jpg",
        alt: "White timber window frames and joinery surrounding a Chatswood entry",
        caption:
          "Finished white window frames and surrounding joinery provide a crisp contrast at the entry.",
      },
      {
        title: "Entry Window Joinery Finish",
        image: "/images/projects/chatswood-timber-window-1984.jpg",
        alt: "Completed white timber window joinery beside a Chatswood entry",
        caption:
          "A second entry-side view showing the consistent finish across the timber window joinery.",
      },
      {
        title: "Tall Bay Window Finish",
        image: "/images/projects/chatswood-timber-window-1985.jpg",
        alt: "Tall Chatswood bay window after white timber frame painting",
        caption:
          "Tall bay-window frames and trims completed with a neat white exterior finish.",
      },
      {
        title: "Upper-Level Window Finish",
        image: "/images/projects/chatswood-timber-window-1990.jpg",
        alt: "Upper-level outward-opening timber windows after painting in Chatswood",
        caption:
          "Upper-level outward-opening windows show an even finish across frames, sashes, and surrounding trim.",
      },
      {
        title: "Window Sill and Frame Detail",
        image: "/images/projects/chatswood-timber-window-1994.jpg",
        alt: "Close detail of a painted white timber window sill and frame in Chatswood",
        caption:
          "Close view of the completed sill, frame edges, and junctions after preparation and painting.",
      },
      {
        title: "Gable Window Painting",
        image: "/images/projects/chatswood-timber-window-2004.jpg",
        alt: "Two Chatswood gable windows with completed white timber painting",
        caption:
          "Two gable windows completed with consistent white finishes across their timber frames and trims.",
      },
      {
        title: "Bay Window Exterior Finish",
        image: "/images/projects/chatswood-timber-window-2007.jpg",
        alt: "Chatswood bay window exterior with completed white timber frame painting",
        caption:
          "Exterior view of the completed bay-window frames, sills, and adjacent trim work.",
      },
    ],
  },
  {
    slug: "blakehurst-interior-house-painting",
    title: "Blakehurst Interior House Painting",
    category: "Interior Painting",
    suburb: "Blakehurst, NSW",
    summary:
      "Interior painting finishes across the dining area, stairwell, entry, and living spaces of a Blakehurst home.",
    coverImage: "/images/projects/blakehurst-stairwell-chandelier.jpg",
    coverAlt:
      "Blakehurst stairwell and chandelier after interior painting by F&S Painting",
    images: [
      {
        title: "Stairwell Chandelier View",
        image: "/images/projects/blakehurst-stairwell-chandelier.jpg",
        alt: "Blakehurst stairwell and chandelier after interior painting",
        caption:
          "Tall stairwell walls and upper landing finished cleanly around chandelier and trim details.",
      },
      {
        title: "Entry Staircase Painting",
        image: "/images/projects/blakehurst-entry-staircase.jpg",
        alt: "Blakehurst entry staircase and skylight area after interior painting",
        caption:
          "Entry staircase, skylight surround, and upper-level walls refreshed with a neat neutral finish.",
      },
      {
        title: "Dining Room Painting",
        image: "/images/projects/blakehurst-dining-room-finish.jpg",
        alt: "Blakehurst dining room after interior repainting",
        caption:
          "Dining room walls and trim repainted to brighten the main living area.",
      },
      {
        title: "Living Room Painting",
        image: "/images/projects/blakehurst-living-room-finish.jpg",
        alt: "Blakehurst living room and high wall area after interior painting",
        caption:
          "Living room walls and high feature surfaces repainted for a cleaner open-plan presentation.",
      },
    ],
  },
  {
    slug: "marrickville-salon-interior-painting",
    title: "Marrickville Salon Interior Painting",
    category: "Commercial Painting",
    suburb: "Marrickville, NSW",
    summary:
      "Commercial interior painting across the feature wall, ceiling, wash station, reception, counter, and shopfront areas of a Marrickville salon.",
    coverImage: "/images/projects/marrickville-salon-feature-wall-finish.jpg",
    coverAlt:
      "Marrickville salon feature wall and ceiling after commercial interior painting",
    images: [
      {
        title: "Feature Wall and Ceiling Painting",
        image: "/images/projects/marrickville-salon-feature-wall-finish.jpg",
        alt: "Marrickville salon feature wall, mirrors, and dark ceiling after repainting",
        caption:
          "Feature wall, ceiling, and styling station surfaces finished with a clean commercial repaint.",
      },
      {
        title: "Wash Station Painting",
        image: "/images/projects/marrickville-salon-wash-station-finish.jpg",
        alt: "Marrickville salon wash station area after interior painting",
        caption:
          "Wash station wall, shelving area, and ceiling detail refreshed for a neat salon finish.",
      },
      {
        title: "Reception Wall Painting",
        image: "/images/projects/marrickville-salon-reception-finish.jpg",
        alt: "Marrickville salon reception wall and ceiling after interior painting",
        caption:
          "Reception wall and ceiling repainted to brighten the front customer area.",
      },
      {
        title: "Counter Detail",
        image: "/images/projects/marrickville-salon-counter-detail.jpg",
        alt: "Marrickville salon counter and feature wall detail after painting",
        caption:
          "Counter area and wall colour detail showing the finished salon palette.",
      },
      {
        title: "Shopfront View",
        image: "/images/projects/marrickville-salon-shopfront.jpg",
        alt: "Marrickville salon shopfront and window display after painting work",
        caption:
          "Street-facing salon view showing the refreshed interior and customer-facing presentation.",
      },
    ],
  },
];

export function getGalleryCollection(slug: string) {
  return galleryCollections.find((collection) => collection.slug === slug);
}
