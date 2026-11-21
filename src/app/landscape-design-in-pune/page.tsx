import ServiceDetailPage, { ServiceDetailConfig } from "@/components/ServiceDetailPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Landscape Design in Pune | Vivid Interiors",
  description:
    "Terrace garden design, residential landscape architecture, balcony greenery, vertical living walls, and outdoor space planning in Pune.",
};

const serviceData: ServiceDetailConfig = {
  title: "Landscape Design",
  tagline: "Biophilic outdoor sanctuaries: lush terrace gardens, vertical living walls, and tranquil exterior living spaces.",
  url: "https://www.vividinteriorspune.com/landscape-design-in-pune/",
  heroImage: "/images/vivid_vertical_green_wall.webp",
  overview:
    "Bring the restorative power of nature into your daily living. Vivid Interiors designs bespoke residential landscapes, private terrace retreats, and balcony sanctuaries in Pune with weather-resistant timber decking, automated drip irrigation, vertical living walls, and ambient landscape illumination.",
  subServices: [
    {
      title: "Residential Landscape",
      description:
        "Ground-level private villa gardens, stone pathway pavers, curated tropical foliage, water features, and manicured lawns.",
    },
    {
      title: "Terrace Garden Design",
      description:
        "Pergola lounge seating, composite wood decking, weatherproof outdoor bar counters, planter boxes, and micro-climate shading.",
    },
    {
      title: "Outdoor Space Planning",
      description:
        "Balcony extensions, outdoor dining suites, weather-sealed upholstery, privacy bamboo screening, and windbreak landscaping.",
    },
    {
      title: "Garden & Exterior Design",
      description:
        "Vertical biophilic green walls with automated drip-feed systems, exterior facade claddings, and nocturnal garden uplighting.",
    },
  ],
  deliverables: [
    "Comprehensive drainage, waterproofing, and load-bearing terrace audits",
    "Automated timer-based drip irrigation and misting systems",
    "Weather-resistant composite wood decking with 10-year outdoor warranty",
    "Curated indigenous and air-purifying botanical selection for Pune weather",
    "Low-voltage waterproof garden spotlights and ambient uplighting",
  ],
  timeline: "20 – 35 Days",
  warranty: "3-Year Landscape & Decking Warranty",
  galleryImages: [
    { src: "/images/vivid_vertical_green_wall.webp", caption: "Vertical Biophilic Green Wall Pune" },
    { src: "/drive-media/photos/1st-shoot/DSC05225.JPG", caption: "Indoor-Outdoor Natural Living" },
  ],
};

export default function LandscapePage() {
  return <ServiceDetailPage service={serviceData} />;
}
