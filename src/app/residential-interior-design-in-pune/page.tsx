import ServiceDetailPage, { ServiceDetailConfig } from "@/components/ServiceDetailPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Residential Interior Design in Pune | Vivid Interiors",
  description:
    "Expert residential interior designers in Pune for 1BHK, 2BHK, 3BHK apartments, luxury villas, bungalows, living rooms, and complete home renovations.",
};

const serviceData: ServiceDetailConfig = {
  title: "Residential Interior Design",
  tagline: "Tailored sanctums for modern apartments, luxury penthouses, and private villas across Pune.",
  url: "https://www.vividinteriorspune.com/residential-interior-design-in-pune/",
  heroImage: "/drive-media/photos/1st-shoot/DSC05217.JPG",
  overview:
    "We approach each residence as a singular work of art. By understanding the cadence of your daily life, natural daylight cycles, and entertaining habits, we sculpt harmonious spaces with tailored millwork, noble stones, and timeless furnishings across Pune and Maharashtra.",
  subServices: [
    {
      title: "Apartment Interior Design (1BHK, 2BHK, 3BHK)",
      description:
        "Smart spatial optimization, bespoke storage, false ceiling layouts, and modern aesthetics tailored for urban apartments.",
    },
    {
      title: "Villa & Bungalow Interiors",
      description:
        "Grand double-height living areas, private elevator claddings, sweeping master suites, and seamless indoor-outdoor transitions.",
    },
    {
      title: "Living Room Design",
      description:
        "Signature TV console wall fluting, conversational seating layouts, ambient architectural lighting, and bespoke statement furniture.",
    },
    {
      title: "Bedroom & Wardrobe Design",
      description:
        "Restful sanctuaries featuring walk-in wardrobes with sensor lighting, acoustic headboard paneling, and custom dressers.",
    },
    {
      title: "Dining Room Design",
      description:
        "Sophisticated dining suites with marble table accents, feature bar cabinets, ambient chandeliers, and warm dining acoustics.",
    },
    {
      title: "Home Renovation",
      description:
        "Complete structural remodels, flooring overhaul, electrical reconfiguration, and modern turnkey transformation of older homes.",
    },
  ],
  deliverables: [
    "Comprehensive spatial planning & architectural alterations",
    "Curated material boards (marbles, hardwoods, bespoke textiles)",
    "Detailed 3D photorealistic visualization & virtual walkthroughs",
    "Custom furniture fabrication & designer lighting procurement",
    "Complete soft styling, art curation, and accessory dressing",
  ],
  timeline: "75 – 120 Days",
  warranty: "10-Year Studio Warranty",
  galleryImages: [
    { src: "/drive-media/photos/1st-shoot/DSC05221.JPG", caption: "Bespoke Living & Dining Architecture" },
    { src: "/drive-media/photos/2nd-shoot/DSC07368.JPG", caption: "Contemporary Living Room & TV Wall" },
  ],
};

export default function ResidentialPage() {
  return <ServiceDetailPage service={serviceData} />;
}
