export const site = {
  name: "Sukara",
  url: "https://sukara.eu",
  email: "info@sukara.eu",
  emails: ["info@sukara.eu", "info@sukara.co.uk"],
  founded: "1985",
  title: "Sukara | Childrenswear and ladieswear manufacturer since 1985",
  description:
    "Sukara is a government recognised star export house, manufacturing and exporting woven and knitted garments since 1985. 200,000 garments a month across 3 factories.",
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
  { href: "#profile", label: "Profile" },
  { href: "#clients", label: "Clients" },
  { href: "#quality", label: "Quality" },
  { href: "#compliance", label: "Compliance" },
  { href: "#ethics", label: "Ethics" },
  { href: "#charities", label: "Charities" },
] as const;

export const contactLink = { href: "#contact", label: "Contact" } as const;

export const photos = {
  fabric: {
    src: "/images/sukara/fabric-folds.jpg",
    alt: "Folded fabrics in green, purple, pale blue, grey, orange, plum, red and pink",
  },
  building: {
    src: "/images/sukara/building.jpg",
    alt: "Red brick Sukara building with white steps leading up to a tall glass entrance",
  },
  embroidery: {
    src: "/images/sukara/embroidery-machines.jpg",
    alt: "Long row of multi-head embroidery machines threaded and ready to run",
  },
  showroomDresses: {
    src: "/images/sukara/showroom-dresses.jpg",
    alt: "Sukara showroom with children's dresses displayed on the wall and garments on rails",
  },
  showroomTable: {
    src: "/images/sukara/showroom-table.jpg",
    alt: "Sukara showroom with a glass meeting table, garment rails and childrenswear on mannequins",
  },
  sewingFloor: {
    src: "/images/sukara/sewing-floor.jpg",
    alt: "Sewing floor with long rows of machines and cones of pink thread",
  },
  fabricStore: {
    src: "/images/sukara/fabric-store.jpg",
    alt: "Fabric store with covered rolls of cloth and shelves of folded fabric",
  },
} as const;

export const profile = {
  heading: "Four decades of keeping pace",
  lead: "Sukara is a government recognised star export house, engaged in the manufacturing and export of woven and knitted garments since 1985.",
  paragraphs: [
    "The group has a production capacity of 200,000 garments a month and growing, spread across 3 factories.",
    "Over the last four decades, the company has kept pace with its customers’ fast-changing requirements and expectations through incorporating the latest technology and equipment, as well as focusing on the development of its production processes and honing a strong work ethic.",
  ],
  stats: [
    { label: "Garments a month", value: "200,000" },
    { label: "Factories", value: "3" },
    { label: "Since", value: "1985" },
  ],
} as const;

export const clients = {
  heading: "Long-lasting relationships",
  copy: "The company credo of quality, efficiency and price is mirrored in its long-lasting relationships with key clients, many of whom have been with the group for over a decade. A few are:",
  names: ["Gemo", "El Corte Inglés", "Topitop", "R&B", "Matalan", "Triple-5"],
} as const;

export const quality = {
  heading: "Quality control",
  lead: "Our concept of production is to assure quality in the product with a view towards preventing rather than curing potential problems.",
  copy: "For this purpose, we have several assembly line inspectors to oversee the quality of the products and machinery.",
  standard: "AQL 2.5",
  standardCopy:
    "Once the production cycle is completed, each garment is checked for measurement and overall quality as per AQL 2.5, before it is sent to the finishing department for finishing and packing.",
} as const;

type ComplianceItem = {
  name: string;
  detail?: string;
  points?: readonly string[];
  status?: string;
};

// BSCI and ICS are audits in progress. Do not present them as certifications.
export const compliance: { heading: string; items: readonly ComplianceItem[] } = {
  heading: "Compliance",
  items: [
    {
      name: "BSCI",
      detail: "Business Social Compliance Initiative",
      status: "Audit in progress",
    },
    {
      name: "ICS",
      detail: "Initiative Clause Sociale",
      status: "Audit in progress",
    },
    {
      name: "Sedex 4 Pillar",
      points: ["Labour standards", "Health and safety", "Environment", "Business ethics"],
    },
    { name: "ZED Gold", detail: "Zero Effect Zero Defect" },
    { name: "Technical audit", detail: "Certified factory" },
    { name: "Star Export House", detail: "Government recognised" },
  ],
};

export const ethics = {
  heading: "Ethics and social responsibility",
  lead: "All our factories are currently being audited by BSCI and ICS to become officially certified in regulations to international trade standards and ethical formats of working.",
  background: [
    "The BSCI is the European monitoring system for ethical procurement initiated by the FTA.",
    "To create consistency and harmonisation, the Brussels-based Foreign Trade Association (FTA) began in 2002 to establish a common platform for the various European companies’ codes of conduct and monitoring systems, and to lay the groundwork for a common European monitoring system for social compliance.",
  ],
  commitments: [
    {
      title: "A secure, hygienic workplace",
      copy: "Sukara follows an ethical format of working, where we provide a secure and hygienic environment to all our workers.",
    },
    {
      title: "Strict employment standards",
      copy: "We enforce strict employment standards. All our employees are over 14 years old in accordance with current Indian employment laws.",
    },
    {
      title: "Our workers are our assets",
      copy: "Our workers are our assets, hence are paid fairly, abiding by the national minimum wage structure by the Indian Government.",
    },
    {
      title: "Organic cotton",
      copy: "We have the resources to supply organic cotton.",
    },
    {
      title: "Giving every year",
      copy: "Every year Sukara makes donations towards enriching the lives of many children and schools, and providing support to elderly citizens with medical assistance.",
      link: { href: "#charities", label: "See the charities we support" },
    },
  ],
} as const;

type Charity = {
  name: string;
  paragraphs: readonly string[];
  link?: { href: string; label: string };
};

export const charities: { heading: string; note: string; items: readonly Charity[] } = {
  heading: "Charities we support",
  note: "Each description is written in the organisation’s own voice.",
  items: [
    {
      // No link: servantspeople.org, the address supplied, no longer resolves.
      name: "Servants of the People Society",
      paragraphs: [
        "Servants of the People Society was founded by Lala Lajpat Rai in 1921 at Lahore, and was inaugurated by Mahatma Gandhi. After partition, the Society was shifted to Delhi and has been operating since then at Lajpat Bhawan, Lajpat Nagar-IV, New Delhi-110024.",
        "The object of the Society is to enlist and train national missionaries for the service of the motherland. It is their duty to work for the educational, cultural, social, economic and political advancement of the country under the supervision of the Society.",
      ],
    },
    {
      name: "Child Rights and You",
      link: { href: "https://www.cry.org/", label: "cry.org" },
      paragraphs: [
        "CRY’s role is that of an enabler, a catalyst between two groups of people: development organisations and individuals working at grassroots level with marginalised children, their families and communities; and people like you, coming together from all walks of life who believe in the rights of children.",
        "We harness the support, money, time and skills of millions of Indians worldwide who could provide resources, and thousands of dedicated fieldworkers across India struggling to function for lack of them. As such, we are an ‘enabling’ organisation, as opposed to an ‘implementing’ one.",
      ],
    },
    {
      name: "HelpAge India",
      link: { href: "https://www.helpageindia.org/", label: "helpageindia.org" },
      paragraphs: [
        "HelpAge India is a secular, not-for-profit organisation registered under the Societies’ Registration Act of 1860. We were set up in 1978, and since then have been raising resources to protect the rights of India’s elderly and provide relief to them through various interventions.",
        "We voice the needs of India’s 90 million (current estimate) “grey” population, and directly impact the lives of lakhs of elders through our services every year.",
        "We advocate with national and local government to bring about policy that is beneficial to the elderly. We make society aware of the concerns of the aged and promote better understanding of ageing issues.",
      ],
    },
    {
      // The supplied hfindia.org is now an empty placeholder; HFI publishes at hemophilia.in.
      name: "Hemophilia India",
      link: { href: "https://hemophilia.in/", label: "hemophilia.in" },
      paragraphs: [
        "HFI was established in 1983. We are a self-help NGO run by persons with hemophilia themselves, with help from the medical fraternity. We represent India as National Member Organization at the World Federation of Hemophilia based in Canada. We also work in close collaboration with the World Health Organization and NACO.",
      ],
    },
    {
      name: "World Vision",
      link: { href: "https://www.worldvision.org.uk/", label: "worldvision.org.uk" },
      paragraphs: [
        "World Vision is a Christian relief, development and advocacy organisation dedicated to working with children, families and communities to overcome poverty and injustice.",
        "Motivated by our faith in Jesus Christ, World Vision serves alongside the poor and oppressed as a demonstration of God’s unconditional love for all people. World Vision serves all people regardless of religion, race, ethnicity or gender.",
      ],
    },
    {
      name: "St. Stephen’s Hospital",
      link: { href: "https://ststephenshospital.org/", label: "ststephenshospital.org" },
      paragraphs: [
        "St. Stephen’s Hospital is the oldest and one of the largest private hospitals in Delhi. Established in 1885, it has a capacity of about 600 beds, and is a superspeciality tertiary care hospital offering care in all specialities.",
        "Apart from treating patients, the hospital is running training programmes in various speciality and superspeciality courses affiliated to the National Board of Examinations and recognised by the Medical Council of India.",
        "In addition, many young aspirants are trained each year in general nursing and midwifery and in allied health professional courses. B.Sc. Nursing has been recently introduced. The hospital is equipped with modern imaging modalities, operation theatres, ICUs and laboratories providing 24-hour emergency services.",
      ],
    },
  ],
};
