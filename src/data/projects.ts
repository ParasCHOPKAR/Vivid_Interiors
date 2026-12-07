export interface Project {
  id: string;
  projectCode: string;
  title: string;
  location: string;
  category: "Residential" | "Bungalow" | "Commercial" | "Villa";
  spaceFocus: string;
  tag: string;
  area: string;
  compactArea: string;
  year: string;
  img: string;
  gallery: string[];
  tagline: string;
  desc: string;
  materials: string[];
  scope: string[];
  featuredOnHome?: boolean;
  walkthroughVideo?: string;
  walkthroughPoster?: string;
  instaUrl?: string;
}

export const allProjects: Project[] = [
  {
    id: "karve-estate",
    projectCode: "01",
    title: "The Karve Estate",
    location: "Karve Road / Erandwane, Pune",
    category: "Villa",
    spaceFocus: "Master Bedroom & Living",
    tag: "Luxury Residential",
    area: "450 m² (4,850 sq ft)",
    compactArea: "450 m²",
    year: "2025",
    img: "/images/projects/karve-estate/cover.jpg",
    gallery: [
      "/images/projects/karve-estate/cover.jpg",
      "/drive-media/photos/1st-shoot/DSC05231.JPG",
      "/drive-media/photos/1st-shoot/DSC05244.JPG",
    ],
    tagline: "Fluted terracotta bedroom architecture, integrated window bay seating & bespoke joinery.",
    desc: "A bespoke private residence designed for an art collector family in Pune. Floor-to-ceiling wardrobes, upholstered fluted headboards, and warm indirect cove lighting balance residential warmth with quiet architectural clarity.",
    materials: ["Terracotta Velvet", "Smoked Glass Wardrobes", "Warm Ash Laminate", "Brushed Bronze Hardware"],
    scope: ["Complete Architectural Remodel", "Turnkey Interior Fit-out", "Bespoke Millwork & Joinery", "Smart Home Automation"],
    featuredOnHome: true,
    walkthroughVideo: "/instagram-media/videos/instagram_23_October__2026_De12uhtITuv.mp4",
    walkthroughPoster: "/instagram-media/thumbnails/instagram_23_October__2026_De12uhtITuv.jpg",
    instaUrl: "https://www.instagram.com/reel/De12uhtITuv/",
  },
  {
    id: "model-colony-residence",
    projectCode: "02",
    title: "The Model Colony Residence",
    location: "Model Colony, Pune",
    category: "Bungalow",
    spaceFocus: "Contemporary Suite & Wardrobe",
    tag: "Contemporary Suite",
    area: "520 m² (5,600 sq ft)",
    compactArea: "520 m²",
    year: "2025",
    img: "/images/projects/model-colony-residence/cover.jpg",
    gallery: [
      "/images/projects/model-colony-residence/cover.jpg",
      "/drive-media/photos/2nd-shoot/DSC07372.JPG",
      "/drive-media/photos/2nd-shoot/DSC07380.JPG",
    ],
    tagline: "Sprawling private residence featuring dusty-rose fluted panelling, magnetic tracks & custom wardrobes.",
    desc: "Nestled in Model Colony, this residence balances refined comfort with bespoke millwork. Sliding fluted wardrobes, warm oak flooring, and recessed linear lighting create tranquil private suites tailored for everyday living.",
    materials: ["Engineered Oak Flooring", "Muted Rose Fluting", "Matte Black Tracks", "Bespoke Brass Pulls"],
    scope: ["Spatial Re-planning", "3D VR Pre-visualization", "Magnetic Track Illumination", "Custom Sliding Wardrobes"],
    featuredOnHome: true,
    walkthroughVideo: "/instagram-media/videos/instagram_30_June__2026_DaNnOomMvbD.mp4",
    walkthroughPoster: "/instagram-media/thumbnails/instagram_30_June__2026_DaNnOomMvbD.jpg",
    instaUrl: "https://www.instagram.com/reel/DaNnOomMvbD/",
  },
  {
    id: "kothrud-dining-residence",
    projectCode: "03",
    title: "The Kothrud Dining & Residence",
    location: "Kothrud, Pune",
    category: "Residential",
    spaceFocus: "Dining Area & Modular Living",
    tag: "Dining & Residence",
    area: "190 m² (2,050 sq ft)",
    compactArea: "190 m²",
    year: "2025",
    img: "/images/projects/kothrud-dining-residence/dining-area.webp",
    gallery: [
      "/images/projects/kothrud-dining-residence/dining-area.webp",
      "/images/projects/kothrud-dining-residence/living-dining.webp",
      "/images/service_kitchen.jpg",
    ],
    tagline: "Sculpted 6-seater marble dining pavilion with halo chandelier, tinted crockery bar & seamless cabinetry.",
    desc: "Designed as an open-concept social heart in Kothrud, the dining zone pairs a bookmatched stone dining table and gold-trimmed upholstered chairs with full-height handleless storage and tinted glass display cabinetry.",
    materials: ["Statuario Marble Top", "Charcoal Saddle Leather", "Brushed Brass Rings", "Smoked Glass Crockery Unit"],
    scope: ["Dining & Living Zoning", "Crockery & Bar Joinery", "Architectural Pendant Lighting", "Turnkey Execution"],
    featuredOnHome: true,
    walkthroughVideo: "/instagram-media/videos/instagram_16_November__2025_DRHoJSUjPZU.mp4",
    walkthroughPoster: "/instagram-media/thumbnails/instagram_16_November__2025_DRHoJSUjPZU.jpg",
    instaUrl: "https://www.instagram.com/reel/DRHoJSUjPZU/",
  },
  {
    id: "baner-executive-suite",
    projectCode: "04",
    title: "The Baner Executive Suite",
    location: "Baner / Balewadi High Street, Pune",
    category: "Commercial",
    spaceFocus: "Executive Boardroom & Lounge",
    tag: "Commercial Architecture",
    area: "280 m² (3,000 sq ft)",
    compactArea: "280 m²",
    year: "2025",
    img: "/images/projects/baner-executive-suite/cover.jpg",
    gallery: [
      "/images/projects/baner-executive-suite/cover.jpg",
    ],
    tagline: "Ultra-luxury corporate headquarters with acoustic timber fluting & smoked glass partitions.",
    desc: "An executive office and private boardroom designed for a high-growth tech enterprise in Baner. The space reflects quiet authority through precision timber fluting, brass linear illumination, and acoustic sound-dampening glazing.",
    materials: ["Fluted Teak Paneling", "Acoustic Smoked Glass", "Saddle Leather", "Statuary Marble Accents"],
    scope: ["Workplace Interior Architecture", "Executive Boardroom Fit-out", "Turnkey MEP & HVAC", "Architectural Lighting"],
    walkthroughVideo: "/instagram-media/videos/instagram_10_June__2026_DZaSSP-skLz.mp4",
    walkthroughPoster: "/instagram-media/thumbnails/instagram_10_June__2026_DZaSSP-skLz.jpg",
    instaUrl: "https://www.instagram.com/reel/DZaSSP-skLz/",
  },
  {
    id: "koregaon-park-villa",
    projectCode: "05",
    title: "Koregaon Park Expensive Villa",
    location: "North Main Road, Koregaon Park, Pune",
    category: "Villa",
    spaceFocus: "Double-Height Villa Pavilion",
    tag: "Expensive Villa",
    area: "380 m² (4,100 sq ft)",
    compactArea: "380 m²",
    year: "2025",
    img: "/images/projects/koregaon-park-villa/cover.jpg",
    gallery: [
      "/images/projects/koregaon-park-villa/cover.jpg",
    ],
    tagline: "Double-height villa volume with bookmatched marble hearth, floating timber stair & dusk courtyard.",
    desc: "Crafted for expansive estate living in Koregaon Park, this architectural villa unites double-height teak paneling, bookmatched stone fireplace walls, sculpted brass tables, and floor-to-ceiling glazing overlooking landscaped greens.",
    materials: ["Bookmatched Calacatta", "Sculpted Cast Brass", "Warm Walnut Ceiling", "Bouclé Estate Seating"],
    scope: ["Villa Spatial Architecture", "Double-Height Feature Walls", "Courtyard Garden Integration", "Custom Estate Furniture"],
    walkthroughVideo: "/instagram-media/videos/instagram_1_June__2026_DZDEFUxyRPy.mp4",
    walkthroughPoster: "/instagram-media/thumbnails/instagram_1_June__2026_DZDEFUxyRPy.jpg",
    instaUrl: "https://www.instagram.com/reel/DZDEFUxyRPy/",
  },
  {
    id: "kalyani-nagar-suite",
    projectCode: "06",
    title: "The Kalyani Nagar Master Suite",
    location: "Central Avenue, Kalyani Nagar, Pune",
    category: "Residential",
    spaceFocus: "Bedroom Design & Walk-In Dressing",
    tag: "Master Bedroom",
    area: "310 m² (3,350 sq ft)",
    compactArea: "310 m²",
    year: "2025",
    img: "/images/projects/kalyani-nagar-suite/cover.jpg",
    gallery: [
      "/images/projects/kalyani-nagar-suite/cover.jpg",
      "/images/projects/kalyani-nagar-suite/wardrobe.jpg",
    ],
    tagline: "Terracotta fluted headboard sanctuary with walk-in smoked glass dressing suite.",
    desc: "An opulent master bedroom retreat overlooking private landscaped greenery. A full-height upholstered wall acts as both acoustic dampener and architectural anchor, paired with illuminated smoked-glass wardrobe joinery.",
    materials: ["Rust Terracotta Velvet", "Smoked Glass Wardrobe Profiles", "Herringbone Walnut Flooring", "Antiqued Brass Sconces"],
    scope: ["Master Bedroom Architecture", "Walk-in Dressing Room Build", "Custom Bed Architecture", "Motorized Blackout Controls"],
    walkthroughVideo: "/instagram-media/videos/instagram_15_June__2026_DZnDzQ2StA8.mp4",
    walkthroughPoster: "/instagram-media/thumbnails/instagram_15_June__2026_DZnDzQ2StA8.jpg",
    instaUrl: "https://www.instagram.com/reel/DZnDzQ2StA8/",
  },
];

export const featuredHomeProjects: Project[] = allProjects.filter((p) => p.featuredOnHome);
