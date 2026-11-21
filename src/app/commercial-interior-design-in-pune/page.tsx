import ServiceDetailPage, { ServiceDetailConfig } from "@/components/ServiceDetailPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Commercial Interior Design in Pune | Vivid Interiors",
  description:
    "Leading commercial interior designers in Pune for corporate offices, retail stores, cafes, clinics, educational institutions, and modern workspaces.",
};

const serviceData: ServiceDetailConfig = {
  title: "Commercial Interior Design",
  tagline: "High-performance office environments, retail boutiques, and commercial venues that elevate brand authority.",
  url: "https://www.vividinteriorspune.com/commercial-interior-design-in-pune/",
  heroImage: "/drive-media/photos/1st-shoot/DSC05235.JPG",
  overview:
    "From corporate headquarters and boutique retail flagships to healthcare clinics and educational academies, Vivid Interiors designs commercial spaces that balance ergonomic productivity, acoustic serenity, compliance, and commanding brand prestige.",
  subServices: [
    {
      title: "Corporate Office Interiors",
      description:
        "Executive boardrooms, private cabins, collaborative open desks, and state-of-the-art video conference acoustics.",
    },
    {
      title: "Retail & Showroom Interiors",
      description:
        "Immersive consumer journey planning, architectural display fixtures, accent spotlighting, and seamless point-of-sale zones.",
    },
    {
      title: "Restaurant & Cafe Interiors",
      description:
        "Experiential dining ambiances, customized bar counters, mood illumination scenes, and heavy-duty kitchen MEP integration.",
    },
    {
      title: "Clinic & Healthcare Interiors",
      description:
        "Sterile, soothing patient waiting lounges, doctor consultation suites, hygienic flooring, and MEP compliant medical layouts.",
    },
    {
      title: "Educational Institution Interiors",
      description:
        "Modern classrooms, multi-purpose auditorium acoustics, interactive seminar halls, and vibrant library architecture.",
    },
    {
      title: "Business Workspace Design",
      description:
        "Flexible co-working hubs, acoustic privacy phone booths, ergonomic seating systems, and branded welcome reception lobbies.",
    },
  ],
  deliverables: [
    "Acoustic engineering & acoustic wall fluting systems",
    "Executive boardroom & private lounge design",
    "Ergonomic workstation procurement & HVAC integration",
    "Smart conference automation & video conferencing acoustics",
    "Compliance with commercial fire, safety, and green building norms",
  ],
  timeline: "45 – 90 Days",
  warranty: "5-Year Commercial Warranty",
  galleryImages: [
    { src: "/drive-media/photos/1st-shoot/DSC05235.JPG", caption: "Corporate Workspace & Fluted Joinery" },
    { src: "/drive-media/photos/2nd-shoot/DSC07372.JPG", caption: "Modular Executive Storage & Acoustics" },
  ],
};

export default function CommercialPage() {
  return <ServiceDetailPage service={serviceData} />;
}
