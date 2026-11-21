import ServiceDetailPage, { ServiceDetailConfig } from "@/components/ServiceDetailPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lighting & Ceiling Design in Pune | Vivid Interiors",
  description:
    "Architectural false ceiling design, POP & gypsum ceiling execution, magnetic track lighting, and acoustic ceilings in Pune by Vivid Interiors.",
};

const serviceData: ServiceDetailConfig = {
  title: "Lighting & Ceiling Design",
  tagline: "Sculpting the atmosphere: multi-layered architectural illumination, minimalist false ceilings, and acoustic serenity.",
  url: "https://www.vividinteriorspune.com/lighting-ceiling-design-in-pune/",
  heroImage: "/drive-media/photos/1st-shoot/DSC05231.JPG",
  overview:
    "Ceiling and illumination design defines how a room feels throughout the day. Vivid Interiors engineers multi-tiered lighting systems combining concealed cove uplighting, anti-glare magnetic track spotlights, and warm decorative chandeliers with seamless gypsum and POP false ceiling contours.",
  subServices: [
    {
      title: "False Ceiling Design",
      description:
        "Minimalist perimeter drops, floating islands with concealed light troughs, wooden rafter insets, and seamless AC vent integration.",
    },
    {
      title: "POP & Gypsum Ceiling",
      description:
        "Saint-Gobain certified gypsum framing, moisture-resistant ceiling boards for wet areas, curved organic coves, and CNC grooving.",
    },
    {
      title: "Decorative Lighting",
      description:
        "Statement dining chandeliers, bedside designer pendants, handcrafted brass sconces, and ambient floor accent luminaires.",
    },
    {
      title: "Architectural Lighting",
      description:
        "Deep-recessed low-glare downlights, linear magnetic profile tracks, beam-angle focusing for artwork, and step risers.",
    },
    {
      title: "Acoustic Ceiling Solutions",
      description:
        "Acoustic perforated gypsum boards, fabric-wrapped acoustic baffles, and ceiling insulation for home theaters and conference rooms.",
    },
  ],
  deliverables: [
    "Circadian rhythm Kelvin-temperature tuning (2700K – 4000K warm to neutral)",
    "Concealed architectural cove profiles with zero visible LEDs",
    "Smart home automated lighting scene presets (Morning, Entertaining, Cinema)",
    "Saint-Gobain gypsum channel framing with anti-sag guarantee",
    "Comprehensive electrical load calculations and circuit diagrams",
  ],
  timeline: "15 – 30 Days",
  warranty: "5-Year Ceiling Guarantee",
  galleryImages: [
    { src: "/drive-media/photos/2nd-shoot/DSC07375.JPG", caption: "Linear Track & Cove Lighting Flow" },
    { src: "/drive-media/photos/2nd-shoot/DSC07380.JPG", caption: "Warm Circadian Bedroom Backlighting" },
  ],
};

export default function LightingCeilingPage() {
  return <ServiceDetailPage service={serviceData} />;
}
