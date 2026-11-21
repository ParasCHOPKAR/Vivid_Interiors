import ServiceDetailPage, { ServiceDetailConfig } from "@/components/ServiceDetailPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Architectural & 3D Visualization in Pune | Vivid Interiors",
  description:
    "Photorealistic 3D interior renders, 3D architectural walkthroughs, 2D working drawings, and comprehensive space planning in Pune.",
};

const serviceData: ServiceDetailConfig = {
  title: "Architectural & 3D Visualization",
  tagline: "Experience your future space with photorealistic accuracy, sunlight simulations, and interactive 3D walkthroughs.",
  url: "https://www.vividinteriorspune.com/architectural-3d-visualization-in-pune/",
  heroImage: "/drive-media/photos/1st-shoot/DSC05218.JPG",
  overview:
    "We eliminate uncertainty before construction starts. Our architectural visualization studio in Pune produces hyper-realistic 4K 3D perspectives matching exact natural lighting angles, true material textures, and millimeter furniture dimensions, allowing you to walk through your future home before spending on execution.",
  subServices: [
    {
      title: "Architectural Planning",
      description:
        "Structural layout analysis, Vastu-compliant room orientations, spatial flow optimization, and building alteration clearances.",
    },
    {
      title: "Interior Space Planning",
      description:
        "Optimal furniture placement, ergonomic circulation pathways, functional zoning, and natural ventilation maximize every square foot.",
    },
    {
      title: "2D Layouts & Drawings",
      description:
        "Dimensioned furniture layouts, partition wall schematics, flooring patterns, and civil demolition/reconstruction plans.",
    },
    {
      title: "3D Interior Rendering",
      description:
        "Photorealistic 4K perspectives for living rooms, bedrooms, kitchens, and bathrooms simulating real stone, veneers, and fabric textures.",
    },
    {
      title: "3D Walkthrough",
      description:
        "Cinematic video animations and interactive 360° virtual tours providing an immersive preview of spatial proportions and transitions.",
    },
    {
      title: "Technical Drawings",
      description:
        "Comprehensive MEP layouts, electrical conduit routing, plumbing elevations, false ceiling sections, and carpenter joinery details.",
    },
  ],
  deliverables: [
    "Hyper-realistic 4K interior perspectives for every space",
    "Day vs. Night architectural lighting simulations",
    "Comprehensive 2D dimensioned civil and carpenter working sheets",
    "Interactive 360° virtual VR walkthrough docket",
    "Full digital blueprint twin before procurement starts",
  ],
  timeline: "10 – 20 Days",
  warranty: "Accuracy Guarantee",
  galleryImages: [
    { src: "/drive-media/photos/1st-shoot/DSC05221.JPG", caption: "Spatial Flow & Daylight Simulation" },
    { src: "/drive-media/photos/2nd-shoot/DSC07384.JPG", caption: "3D to Reality Precision Handover" },
  ],
};

export default function Architectural3DPage() {
  return <ServiceDetailPage service={serviceData} />;
}
