export const company = {
  name: "Maurya Textile Engg. Works",
  tagline: "Manufacturer of Textile and Food Processing Machinery",
  motto: "Engineering Excellence. Trusted Performance.",
  phones: [
    { display: "+91 9213286629", href: "tel:+919213286629" },
    { display: "+91 8796564228", href: "tel:+918796564228" },
  ],
  email: "info@mauryaworks.com",
  emailHref: "mailto:info@mauryaworks.com",
  whatsapp: {
    display: "+91 8796564228",
    href: "https://wa.me/918796564228",
  },
  address: {
    line1: "C-53 Sector-8 Noida, Uttar Pradesh",
    line2: "Pin Code: 201301",
    country: "India",
  },
  services: [
    "Manufacturing",
    "Repair",
    "Service",
    "Maintenance",
    "Spares",
  ],
  social: {
    linkedin: "",
    facebook: "",
    instagram: "",
    googleBusiness: "",
  },
};

export function getSameAsLinks(): string[] {
  return Object.values(company.social).filter(
    (url): url is string => Boolean(url),
  );
}

export function formatPhonesForMessage(): string {
  return company.phones.map((phone) => phone.display).join(" or ");
}

export const products = [
  {
    slug: "jigger",
    title: "Jigger",
    description: "High performance fabric dyeing machines.",
    longDescription:
      "Our jigger machines deliver consistent dyeing results with robust construction, precise tension control, and energy-efficient operation for textile processing units of all sizes.",
    image: "/product/jigger.jpg",
    imageAlt: "Jigger fabric dyeing machine in textile factory",
  },
  {
    slug: "calender",
    title: "Calender",
    description: "Precision calender machines for superior finishing.",
    longDescription:
      "Engineered for smooth fabric finishing, our calender machines offer uniform pressure, temperature control, and long-lasting roller performance for premium textile output.",
    image: "/product/calender.jpg",
    imageAlt: "Calender machine with steel rollers for fabric finishing",
  },
  {
    slug: "hydro",
    title: "Hydro",
    description: "Hydro extraction machines for efficient dewatering.",
    longDescription:
      "High-speed hydro extractors designed to remove excess moisture quickly and uniformly, reducing drying time and improving overall production efficiency.",
    image: "/product/hydro.jpg",
    imageAlt: "Hydro extraction machine for textile dewatering",
  },
  {
    slug: "winch",
    title: "Winch",
    description: "Reliable winch machines for smooth fabric handling.",
    longDescription:
      "Built for dependable fabric movement through dyeing and processing lines, our winch machines ensure gentle handling and consistent batch quality.",
    image: "/product/winch.jpg",
    imageAlt: "Textile winch machine with steel drum",
  },
  {
    slug: "oil-drying",
    title: "Oil Drying Machine",
    subtitle: "for Food Processing",
    description:
      "Efficient drying solutions for oil & food products with consistent quality.",
    longDescription:
      "Specialized oil drying and food processing lines engineered for uniform heat distribution, hygiene compliance, and reliable throughput in food manufacturing environments.",
    image: "/product/oil-drying.jpg",
    imageAlt: "Stainless steel tilting kettle for food and oil processing",
  },
  {
    slug: "repair-service",
    title: "Repair & Service",
    description:
      "Expert repair, servicing & maintenance for all textile machinery.",
    longDescription:
      "Comprehensive repair, preventive maintenance, and on-site support for jiggers, calenders, hydro extractors, winches, and allied textile equipment.",
    image: "/product/repair-service.jpg",
    imageAlt: "Industrial machinery repair and service",
  },
] as const;

export const valueProps = [
  {
    title: "High Quality Engineering",
    description: "Precision-built machinery with rigorous quality standards.",
    icon: "engineering" as const,
  },
  {
    title: "Reliable Performance",
    description: "Durable equipment designed for continuous industrial use.",
    icon: "shield" as const,
  },
  {
    title: "Expert Team & Technical Support",
    description: "Skilled engineers providing guidance from install to service.",
    icon: "handshake" as const,
  },
  {
    title: "Built for Productivity",
    description: "Solutions that maximize output and minimize downtime.",
    icon: "productivity" as const,
  },
];

export const trustBadges = [
  { title: "Quality Assured", icon: "badge" as const },
  { title: "Customized Solutions", icon: "gear" as const },
  { title: "On-Time Service", icon: "clock" as const },
  { title: "After Sales Support", icon: "support" as const },
];

export const quoteInterests = [
  "Jigger",
  "Calender",
  "Hydro",
  "Winch",
  "Oil Drying Machine",
  "Repair & Service",
  "Maintenance",
  "Spares",
  "General Inquiry",
];
