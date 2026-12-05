export const site = {
  name: "Elena Márquez",
  role: "Photographer",
  location: "Lisbon, Portugal",
  email: "hello@elenamarquez.studio",
  intro:
    "I photograph the quiet in between — mountain light, candid portraits, the small human details that tend to go unnoticed.",
} as const

export type Work = {
  src: string
  alt: string
  title: string
  series: string
  span: "wide" | "tall" | "standard"
}

/**
 * A selection of work. Layout sizes are chosen per image so the grid reads
 * like a spread rather than a uniform gallery.
 */
export const works: Work[] = [
  {
    src: "/images/work-mountains.jpg",
    alt: "A lone hiker standing on a rocky outcrop above forested mountains in golden light",
    title: "The Ridge",
    series: "High Country",
    span: "wide",
  },
  {
    src: "/images/work-portrait-woman.jpg",
    alt: "Studio portrait of a woman turning toward the light against a charcoal backdrop",
    title: "Ana",
    series: "Portraits",
    span: "tall",
  },
  {
    src: "/images/work-forest.jpg",
    alt: "A sunlit path winding through a tall, green forest",
    title: "Into the Pines",
    series: "Woodland",
    span: "standard",
  },
  {
    src: "/images/work-coast.jpg",
    alt: "Warm light over a calm turquoise shoreline at low tide",
    title: "Shoreline",
    series: "Coastline",
    span: "standard",
  },
  {
    src: "/images/work-architecture.jpg",
    alt: "Minimal modern facade with strong geometric shadow lines",
    title: "Concrete & Light",
    series: "Built",
    span: "standard",
  },
  {
    src: "/images/work-portrait-man.jpg",
    alt: "Environmental portrait of a man in soft window light",
    title: "Tomás",
    series: "Portraits",
    span: "tall",
  },
  {
    src: "/images/work-desert.jpg",
    alt: "Rolling desert dunes in late afternoon shadow",
    title: "Dunes at Four",
    series: "High Country",
    span: "wide",
  },
  {
    src: "/images/work-lake.jpg",
    alt: "Turquoise alpine lake with wooden rowing boats beneath towering cliffs",
    title: "Alpine Lake",
    series: "High Country",
    span: "standard",
  },
  {
    src: "/images/work-street.jpg",
    alt: "Quiet city street in early morning haze",
    title: "Before the City Wakes",
    series: "Documentary",
    span: "standard",
  },
]

export type Plan = {
  name: string
  price: string
  unit: string
  summary: string
  features: string[]
  featured?: boolean
}

export const plans: Plan[] = [
  {
    name: "Portrait Sitting",
    price: "€450",
    unit: "half day",
    summary: "A relaxed studio or location session for individuals and couples.",
    features: [
      "Up to 3 hours on location or in studio",
      "25 hand-edited images",
      "Private online gallery",
      "Personal-use license",
    ],
  },
  {
    name: "Editorial & Brand",
    price: "€1,200",
    unit: "per day",
    summary: "Story-led photography for magazines, brands and independent publications.",
    features: [
      "Full day of shooting",
      "Location scouting & creative direction",
      "60 hand-edited images",
      "Commercial usage included",
      "Priority delivery in 5 days",
    ],
    featured: true,
  },
  {
    name: "Commission",
    price: "On request",
    unit: "bespoke",
    summary: "Larger campaigns, exhibitions and long-form documentary projects.",
    features: [
      "Custom scope & timeline",
      "Travel and crew arranged",
      "Full commercial licensing",
      "Prints & exhibition files",
    ],
  },
]
