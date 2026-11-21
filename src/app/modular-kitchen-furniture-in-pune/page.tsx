import ServiceDetailPage, { ServiceDetailConfig } from "@/components/ServiceDetailPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Modular Kitchen & Furniture Design in Pune | Vivid Interiors",
  description:
    "Factory-crafted modular kitchens, custom wardrobes, TV units, modular furniture, and custom cabinets in Pune with German hardware and waterproof materials.",
};

const serviceData: ServiceDetailConfig = {
  title: "Modular Kitchen & Furniture Design",
  tagline: "Factory-precision modular kitchens, walk-in wardrobe suites, and handcrafted furniture built for longevity.",
  url: "https://www.vividinteriorspune.com/modular-kitchen-furniture-in-pune/",
  heroImage: "/drive-media/photos/2nd-shoot/DSC07372.JPG",
  overview:
    "The kitchen and modular cabinetry form the practical core of every luxury home. Vivid Interiors builds modular systems in state-of-the-art facilities utilizing BWP 710 marine ply, anti-scratch acrylic/PU finishes, and motorized German hardware (Blum, Hettich, Hafele) for quiet, effortless operation.",
  subServices: [
    {
      title: "Modular Kitchen Design",
      description:
        "Island kitchens, L-shaped & parallel layouts, quartz waterfall countertops, concealed appliance garages, and corner carousel organizers.",
    },
    {
      title: "Custom Wardrobes",
      description:
        "Floor-to-ceiling sliding systems, smoked fluted glass walk-ins, integrated sensor LED hanging rails, and customized jewelry organizers.",
    },
    {
      title: "Modular Furniture",
      description:
        "Bespoke upholstered beds with hydraulic storage, ergonomic work desks, breakfast stools, and modular sectional couches.",
    },
    {
      title: "TV Units",
      description:
        "Contemporary floating consoles, fluted acoustic paneling, concealed wire raceways, and backlit stone or marble veneer backdrops.",
    },
    {
      title: "Storage Solutions",
      description:
        "Concealed foyer shoe libraries, laundry utility cabinets, overhead attic access, and multifunctional space-saving foldaways.",
    },
    {
      title: "Custom Cabinets",
      description:
        "Designer bar credentials, display credenzas with bronze profile framing, crockery showcases, and vanity cabinetry.",
    },
  ],
  deliverables: [
    "Factory-crafted precision edge-banding with zero peeling",
    "BWP marine grade boiling waterproof ply with anti-termite guarantee",
    "Top-tier Blum & Hettich soft-close hinges and drawer runners",
    "Complete appliance integration (hob, chimney, dishwasher, microwave)",
    "12-Year Material & Hardware Warranty",
  ],
  timeline: "25 – 40 Days",
  warranty: "12-Year Warranty",
  galleryImages: [
    { src: "/drive-media/photos/2nd-shoot/DSC07369.JPG", caption: "Bespoke TV Unit & Modular Console" },
    { src: "/drive-media/photos/1st-shoot/DSC05225.JPG", caption: "Precision Fluted Joinery & Wardrobes" },
  ],
};

export default function ModularKitchenPage() {
  return <ServiceDetailPage service={serviceData} />;
}
