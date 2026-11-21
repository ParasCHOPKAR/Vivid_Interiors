import ServiceDetailPage, { ServiceDetailConfig } from "@/components/ServiceDetailPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Turnkey Interior Solutions in Pune | Vivid Interiors",
  description:
    "Complete turnkey interior design and execution in Pune. Single-point studio accountability from 3D design and civil work to final white-glove handover.",
};

const serviceData: ServiceDetailConfig = {
  title: "Turnkey Interior Solutions",
  tagline: "Single-point studio accountability from concept, procurement, and civil work to white-glove key handover.",
  url: "https://www.vividinteriorspune.com/turnkey-interior-solutions-in-pune/",
  heroImage: "/drive-media/photos/2nd-shoot/DSC07368.JPG",
  overview:
    "Never juggle multiple independent contractors again. Vivid Interiors provides complete end-to-end turnkey contracting in Pune. Our in-house site engineers, architects, and master craftsmen coordinate civil alterations, plumbing, electrical, carpentry, and finishing under unified accountability with fixed timelines and transparent budgets.",
  subServices: [
    {
      title: "Complete Design & Execution",
      description:
        "Seamless translation of approved 3D blueprints into reality with zero deviation in millimeter measurements or material quality.",
    },
    {
      title: "Material Procurement",
      description:
        "Direct factory sourcing of certified marine ply, Italian marble, German hardware (Blum, Hettich), and authentic architectural veneers.",
    },
    {
      title: "Civil & Interior Work",
      description:
        "Wall modifications, structural adjustments, waterproofing, premium Italian marble tiling, and precision POP plastering.",
    },
    {
      title: "Electrical & Plumbing Coordination",
      description:
        "Full conduit schematics, multi-layered circuit breakers, designer bathroom plumbing fixtures, and smart home automation routing.",
    },
    {
      title: "Site Supervision",
      description:
        "Daily on-site supervision by licensed project managers, weekly digital photographic progress reporting, and milestone audits.",
    },
    {
      title: "Final Installation & Handover",
      description:
        "Deep site cleaning, fine touch-up dressing, appliance testing, digital handover docket, and 10-Year Studio Warranty certification.",
    },
  ],
  deliverables: [
    "Fixed-fee price guarantee with zero surprise escalations",
    "Real-time digital project tracker with weekly photo updates",
    "Comprehensive MEP (Mechanical, Electrical, Plumbing) drawings",
    "Millimetric quality audits before every stage sign-off",
    "10-Year Studio Warranty on structural and custom millwork",
  ],
  timeline: "60 – 120 Days",
  warranty: "10-Year Studio Warranty",
  galleryImages: [
    { src: "/drive-media/photos/1st-shoot/DSC05217.JPG", caption: "Completed Turnkey Living Sanctuary" },
    { src: "/drive-media/photos/site-raw/20250910_150707.jpg", caption: "Millimetric Site Execution & Structural Framing" },
  ],
};

export default function TurnkeyPage() {
  return <ServiceDetailPage service={serviceData} />;
}
