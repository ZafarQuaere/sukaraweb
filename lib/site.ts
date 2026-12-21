export const site = {
  name: "Sukara",
  legalName: "Sukara",
  url: "https://sukara.eu",
  email: "info@sukara.eu",
  emails: ["info@sukara.eu", "info@sukara.co.uk"],
  founded: "1985",
  description:
    "Sukara designs and manufactures babywear, childrenswear, ladieswear, and sportswear for brands that need a dependable production partner.",
  address: {
    street: "Plot No. 29, DLF Industrial Area Phase 1",
    city: "Faridabad",
    region: "Haryana",
    postalCode: "121001",
    country: "India",
  },
  phones: [
    { display: "+91 95129 4113197", href: "tel:+91951294113197" },
    { display: "+91 95129 4113198", href: "tel:+91951294113198" },
    { display: "+91 95129 4113199", href: "tel:+91951294113199" },
  ],
  fax: "+91 129 4113989",
  londonOffice: {
    street: "10 Mentone Mansions, 368 Fulham Road",
    city: "Chelsea, London",
    postalCode: "SW10 9UX",
    country: "United Kingdom",
    phone: { display: "+44 (0)20 7096 0911", href: "tel:+442070960911" },
  },
} as const;

export function formatAddress(address: {
  street: string;
  city: string;
  region?: string;
  postalCode: string;
  country: string;
}) {
  return [address.street, address.city, address.region, address.postalCode, address.country]
    .filter(Boolean)
    .join(", ");
}

export const navItems = [
  { href: "#collections", label: "Collections" },
  { href: "#process", label: "Process" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#heritage", label: "Heritage" },
  { href: "#contact", label: "Contact" },
] as const;

export const collections = [
  {
    id: "babywear",
    title: "Babywear",
    copy: "Soft cotton essentials made for the earliest months, with careful seams and gentle finishes.",
    image: "/images/babywear.jpg",
    alt: "Cream cotton baby onesie, cardigan, and trousers laid on linen",
  },
  {
    id: "childrenswear",
    title: "Childrenswear",
    copy: "Everyday and occasion pieces for growing wardrobes, developed for comfort and repeat wear.",
    image: "/images/childrenswear.jpg",
    alt: "Child's cream dress and knit cardigan hanging above folded trousers",
  },
  {
    id: "ladieswear",
    title: "Ladieswear",
    copy: "Refined fashion garments with considered drape, fabric choice, and construction.",
    image: "/images/ladieswear.jpg",
    alt: "Cream linen blouse and midi skirt hanging on a studio rail",
  },
  {
    id: "sportswear",
    title: "Sportswear",
    copy: "Performance jackets and training pieces built for movement, recovery, and daily use.",
    image: "/images/sportswear.jpg",
    alt: "Charcoal technical jacket and training joggers on a studio bench",
  },
] as const;

export const processSteps = [
  {
    title: "Design",
    copy: "Collection development, pattern work, and technical interpretation for the season ahead.",
    image: "/images/design-studio.jpg",
    alt: "Fashion design studio with a dress form, fabric swatches, and pattern tools",
  },
  {
    title: "Sourcing",
    copy: "Woven and knit fabrics, trims, and finishes selected to match the brief and the garment.",
    image: "/images/sourcing.jpg",
    alt: "Designer selecting fabric swatches among tall rolls of cloth",
  },
  {
    title: "Sampling",
    copy: "Samples that lock fit, fabric, and finish before a collection moves into bulk production.",
    image: "/images/fabric-detail.jpg",
    alt: "Folded cotton, jersey, and denim with a spool of red thread and a needle",
  },
  {
    title: "Production",
    copy: "Cut-and-sew manufacturing that carries approved samples through to finished garments.",
    image: "/images/production.jpg",
    alt: "Garment production floor with sewing stations and fabric rolls",
  },
  {
    title: "Quality",
    copy: "Incoming, in-line, and finished-garment checks that keep construction consistent.",
    image: "/images/quality.jpg",
    alt: "Hands inspecting the seams of a finished cotton garment",
  },
] as const;

export const capabilities = [
  {
    title: "Woven and knit fabrics",
    copy: "Cotton poplins, twills, voile, jersey, interlock, fleece, denim, and performance blends.",
    image: "/images/fabric-detail.jpg",
    alt: "Close view of cotton, rib knit, and denim fabrics with red thread",
  },
  {
    title: "Computerized embroidery",
    copy: "Decorative and branded embroidery applied with precise, repeatable stitch work.",
    image: "/images/embroidery.jpg",
    alt: "Industrial embroidery machine stitching a floral motif onto cream fabric",
  },
  {
    title: "Wash and finish",
    copy: "Dye, print, silicone, and enzyme wash options that give each garment its final hand.",
    image: "/images/wash-finish.jpg",
    alt: "Hands finishing washed denim and softly dyed cotton garments",
  },
  {
    title: "Quality assurance",
    copy: "Inspection through cutting, sewing, and packing so finished goods match the approved sample.",
    image: "/images/quality.jpg",
    alt: "Quality inspection of stitching on a finished garment under task lighting",
  },
] as const;
