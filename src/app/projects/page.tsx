"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  X,
  MapPin,
  Maximize2,
  Calendar,
  Layers,
  Check,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Film,
  Camera,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { InstagramIcon } from "@/components/SocialIcons";
import {
  PageHero,
  Reveal,
  ParallaxImg,
  AnimatedNumber,
  MarqueeTicker,
  ForgeButton,
  LetterRoll,
} from "@/components/SharedUI";

interface Project {
  id: string;
  title: string;
  location: string;
  category: "Residential" | "Bungalow" | "Commercial" | "Villa";
  area: string;
  year: string;
  img: string;
  tagline: string;
  desc: string;
  materials: string[];
  scope: string[];
  walkthroughVideo?: string;
  walkthroughPoster?: string;
  instaUrl?: string;
}

const allProjects: Project[] = [
  {
    id: "karve-estate",
    title: "The Karve Estate",
    location: "Karve Road / Erandwane, Pune",
    category: "Villa",
    area: "450 m² (4,850 sq ft)",
    year: "2025",
    img: "/drive-media/photos/1st-shoot/DSC05217.JPG",
    tagline: "Statement double-height living sanctuary with bookmatched marble & timber louvers.",
    desc: "A bespoke private residence designed for an art collector family in Pune. The architecture maximizes natural daylight through floor-to-ceiling double-glazed apertures while maintaining complete acoustic serenity.",
    materials: ["Italian Calacatta Viola", "Smoked Walnut Slats", "Patinated Brass", "Hand-cast Terrazzo"],
    scope: ["Complete Architectural Remodel", "Turnkey Interior Fit-out", "Bespoke Millwork & Joinery", "Smart Home Automation"],
    walkthroughVideo: "/instagram-media/videos/instagram_23_October__2026_De12uhtITuv.mp4",
    walkthroughPoster: "/instagram-media/thumbnails/instagram_23_October__2026_De12uhtITuv.jpg",
    instaUrl: "https://www.instagram.com/reel/De12uhtITuv/",
  },
  {
    id: "model-colony-residence",
    title: "The Model Colony Residence",
    location: "Model Colony, Pune",
    category: "Bungalow",
    area: "520 m² (5,600 sq ft)",
    year: "2025",
    img: "/drive-media/photos/2nd-shoot/DSC07368.JPG",
    tagline: "Sprawling private bungalow residence with courtyard living & bespoke timber craftsmanship.",
    desc: "Nestled in Model Colony, this expansive bungalow balances indoor-outdoor living with noble materiality. Custom acoustic walnut paneling conceals home entertainment systems while double-height glass volumes accentuate natural daylight.",
    materials: ["Smoked Oak Flooring", "Nero Marquina Marble", "Hand-brushed Bronze", "Italian Bouclé Upholstery"],
    scope: ["Spatial Re-planning", "3D VR Pre-visualization", "Acoustic Engineering", "Custom Modular Wardrobes"],
    walkthroughVideo: "/instagram-media/videos/instagram_30_June__2026_DaNnOomMvbD.mp4",
    walkthroughPoster: "/instagram-media/thumbnails/instagram_30_June__2026_DaNnOomMvbD.jpg",
    instaUrl: "https://www.instagram.com/reel/DaNnOomMvbD/",
  },
  {
    id: "baner-executive-suite",
    title: "The Baner Executive Suite",
    location: "Baner / Balewadi High Street, Pune",
    category: "Commercial",
    area: "280 m² (3,000 sq ft)",
    year: "2025",
    img: "/drive-media/photos/1st-shoot/DSC05235.JPG",
    tagline: "Ultra-luxury corporate headquarters with acoustic timber fluting & smoked glass.",
    desc: "An executive office and private salon designed for a high-growth tech enterprise in Baner. The space reflects quiet authority through precision timber fluting, brass linear illumination, and acoustic sound-dampening wall systems.",
    materials: ["Fluted Teak Paneling", "Acoustic Smoked Glass", "Saddle Leather", "Statuary Marble Accents"],
    scope: ["Workplace Interior Architecture", "Executive Boardroom Fit-out", "Turnkey MEP & HVAC", "Architectural Lighting"],
    walkthroughVideo: "/instagram-media/videos/instagram_10_June__2026_DZaSSP-skLz.mp4",
    walkthroughPoster: "/instagram-media/thumbnails/instagram_10_June__2026_DZaSSP-skLz.jpg",
    instaUrl: "https://www.instagram.com/reel/DZaSSP-skLz/",
  },
  {
    id: "kothrud-modular-atelier",
    title: "The Kothrud Modular Atelier",
    location: "Kothrud, Pune",
    category: "Residential",
    area: "190 m² (2,050 sq ft)",
    year: "2024",
    img: "/drive-media/photos/2nd-shoot/DSC07372.JPG",
    tagline: "German-engineered matte black kitchen with quartzite cantilever island.",
    desc: "A statement open-concept culinary living suite in Kothrud. Features handleless soft-touch cabinetry, integrated appliances concealed behind pocket doors, and a dramatic waterfall quartzite island that doubles as a dining bar.",
    materials: ["Matte Charcoal Fenix", "Belgian Dark Quartzite", "Solid Fluted Oak", "Integrated Brass Fixtures"],
    scope: ["Kitchen Architecture", "Bespoke Island Engineering", "Concealed Appliance Joinery", "Ambient Cove Lighting"],
    walkthroughVideo: "/instagram-media/videos/instagram_16_November__2025_DRHoJSUjPZU.mp4",
    walkthroughPoster: "/instagram-media/thumbnails/instagram_16_November__2025_DRHoJSUjPZU.jpg",
    instaUrl: "https://www.instagram.com/reel/DRHoJSUjPZU/",
  },
  {
    id: "koregaon-park-villa",
    title: "Koregaon Park Biophilic Villa",
    location: "North Main Road, Koregaon Park, Pune",
    category: "Villa",
    area: "380 m² (4,100 sq ft)",
    year: "2025",
    img: "/drive-media/photos/1st-shoot/DSC05225.JPG",
    tagline: "Tranquil biophilic sanctuary combining Scandinavian warmth with Zen minimalism.",
    desc: "Designed around private courtyard greenery, this Koregaon Park residence uses light oak battens, linen sheer drapery, and low-profile seating to establish a restorative, meditative rhythm.",
    materials: ["White Nordic Oak", "Woven Hemp & Jute", "Micro-cement Flooring", "Hand-thrown Clay Ceramics"],
    scope: ["Biophilic Space Planning", "Courtyard Landscaping Integration", "Custom Low Furniture", "Daylight Optimization"],
    walkthroughVideo: "/instagram-media/videos/instagram_1_June__2026_DZDEFUxyRPy.mp4",
    walkthroughPoster: "/instagram-media/thumbnails/instagram_1_June__2026_DZDEFUxyRPy.jpg",
    instaUrl: "https://www.instagram.com/reel/DZDEFUxyRPy/",
  },
  {
    id: "kalyani-nagar-suite",
    title: "The Kalyani Nagar Master Suite",
    location: "Central Avenue, Kalyani Nagar, Pune",
    category: "Residential",
    area: "310 m² (3,350 sq ft)",
    year: "2025",
    img: "/drive-media/photos/2nd-shoot/DSC07380.JPG",
    tagline: "Terracotta fluted headboard sanctuary with walk-in smoked glass dressing suite.",
    desc: "An opulent master retreat overlooking private landscaped greenery. A full-height upholstered wall acts as both acoustic dampener and architectural anchor, accompanied by custom walk-in wardrobe modules with automated sensor lighting.",
    materials: ["Rust Terracotta Velvet", "Smoked Glass Wardrobe Profiles", "Herringbone Walnut Flooring", "Antiqued Brass Sconces"],
    scope: ["Master Suite Architecture", "Walk-in Dressing Room Build", "Custom Bed Architecture", "Motorized Blackout Controls"],
    walkthroughVideo: "/instagram-media/videos/instagram_15_June__2026_DZnDzQ2StA8.mp4",
    walkthroughPoster: "/instagram-media/thumbnails/instagram_15_June__2026_DZnDzQ2StA8.jpg",
    instaUrl: "https://www.instagram.com/reel/DZnDzQ2StA8/",
  },
];

const categories = ["All", "Residential", "Bungalow", "Commercial", "Villa"];

// Curated Instagram Project Reels
interface ProjectReel {
  id: string;
  title: string;
  roomCategory: "living" | "bedroom" | "kitchen" | "kids" | "site";
  categoryLabel: string;
  location: string;
  videoSrc: string;
  poster: string;
  duration: string;
  likes: string;
  views: string;
  shareUrl: string;
  description: string;
}

const projectReels: ProjectReel[] = [
  {
    id: "pr-1",
    title: "How We Designed This 2BHK Hall in Pune",
    roomCategory: "living",
    categoryLabel: "2BHK Living Hall",
    location: "Model Colony, Pune",
    videoSrc: "/instagram-media/videos/instagram_30_June__2026_DaNnOomMvbD.mp4",
    poster: "/instagram-media/thumbnails/instagram_30_June__2026_DaNnOomMvbD.jpg",
    duration: "0:45",
    likes: "2.1k",
    views: "36.4k",
    shareUrl: "https://www.instagram.com/reel/DaNnOomMvbD/",
    description: "Every home has a story, and this 2BHK hall was all about maximizing space without compromising on elegance. Custom TV unit, ambient lighting, and sleek modern touches.",
  },
  {
    id: "pr-2",
    title: "Bedrooms Designed to Inspire",
    roomCategory: "bedroom",
    categoryLabel: "Luxury Bedroom",
    location: "Karve Road, Pune",
    videoSrc: "/instagram-media/videos/instagram_23_October__2026_De12uhtITuv.mp4",
    poster: "/instagram-media/thumbnails/instagram_23_October__2026_De12uhtITuv.jpg",
    duration: "0:29",
    likes: "1.4k",
    views: "28.5k",
    shareUrl: "https://www.instagram.com/reel/De12uhtITuv/",
    description: "Step inside this beautifully crafted bedroom by Vivid Interiors, where comfort meets elegance. From warm textures to thoughtful detailing, every element creates a calming retreat.",
  },
  {
    id: "pr-3",
    title: "Luxury Hall & Modular Kitchen Integration",
    roomCategory: "living",
    categoryLabel: "Open-Plan Hall & Kitchen",
    location: "Erandwane, Pune",
    videoSrc: "/instagram-media/videos/instagram_16_May__2026_DYZr75BMR5_.mp4",
    poster: "/instagram-media/thumbnails/instagram_16_May__2026_DYZr75BMR5_.jpg",
    duration: "0:49",
    likes: "2.4k",
    views: "41.6k",
    shareUrl: "https://www.instagram.com/reel/DYZr75BMR5_/",
    description: "At Vivid Interiors, we transformed our client's hall and kitchen into a perfect blend of luxury interior design, modern functionality, and timeless elegance.",
  },
  {
    id: "pr-4",
    title: "Designing a Master Bedroom Retreat",
    roomCategory: "bedroom",
    categoryLabel: "Master Suite",
    location: "Kalyani Nagar, Pune",
    videoSrc: "/instagram-media/videos/instagram_15_June__2026_DZnDzQ2StA8.mp4",
    poster: "/instagram-media/thumbnails/instagram_15_June__2026_DZnDzQ2StA8.jpg",
    duration: "0:34",
    likes: "1.8k",
    views: "31.2k",
    shareUrl: "https://www.instagram.com/reel/DZnDzQ2StA8/",
    description: "At Vivid Interiors, we designed this master bedroom with textured headboard wall, warm indirect cove lighting, and seamless wardrobe joinery.",
  },
  {
    id: "pr-5",
    title: "Modern Modular Kitchen Transformation",
    roomCategory: "kitchen",
    categoryLabel: "Modular Kitchen",
    location: "Kothrud, Pune",
    videoSrc: "/instagram-media/videos/instagram_16_November__2025_DRHoJSUjPZU.mp4",
    poster: "/instagram-media/thumbnails/instagram_16_November__2025_DRHoJSUjPZU.jpg",
    duration: "0:42",
    likes: "1.6k",
    views: "29.7k",
    shareUrl: "https://www.instagram.com/reel/DRHoJSUjPZU/",
    description: "Here’s how Vivid Interiors transformed our client's kitchen into a perfect blend of elegance and efficiency with soft-close German hardware and quartzite finishes.",
  },
  {
    id: "pr-6",
    title: "Behind the Making of a Dream Kids' Bedroom",
    roomCategory: "kids",
    categoryLabel: "Kids Bedroom",
    location: "Wakad, Pune",
    videoSrc: "/instagram-media/videos/instagram_27_November__2025_DRj-WMnEiUq.mp4",
    poster: "/instagram-media/thumbnails/instagram_27_November__2025_DRj-WMnEiUq.jpg",
    duration: "0:56",
    likes: "1.3k",
    views: "24.1k",
    shareUrl: "https://www.instagram.com/reel/DRj-WMnEiUq/",
    description: "Watch how Vivid Interiors brought this playful and cozy sanctuary to life with integrated homework desks, safe rounded corners, and bespoke pastel joinery.",
  },
  {
    id: "pr-7",
    title: "Multipurpose Bedroom Design for Urban Living",
    roomCategory: "bedroom",
    categoryLabel: "Smart Space Design",
    location: "Baner, Pune",
    videoSrc: "/instagram-media/videos/instagram_10_June__2026_DZaSSP-skLz.mp4",
    poster: "/instagram-media/thumbnails/instagram_10_June__2026_DZaSSP-skLz.jpg",
    duration: "0:38",
    likes: "1.1k",
    views: "22.8k",
    shareUrl: "https://www.instagram.com/reel/DZaSSP-skLz/",
    description: "Smart space optimization for modern urban living in Pune. Folding study station, concealed joinery, and dual-zone circadian illumination.",
  },
  {
    id: "pr-8",
    title: "Luxury Bedroom Interior with Fluted Joinery",
    roomCategory: "bedroom",
    categoryLabel: "Fluted Joinery",
    location: "Koregaon Park, Pune",
    videoSrc: "/instagram-media/videos/instagram_1_June__2026_DZDEFUxyRPy.mp4",
    poster: "/instagram-media/thumbnails/instagram_1_June__2026_DZDEFUxyRPy.jpg",
    duration: "0:36",
    likes: "1.9k",
    views: "34.1k",
    shareUrl: "https://www.instagram.com/reel/DZDEFUxyRPy/",
    description: "Fluted timber wall panelling, custom bedframe, and refined matte metallic accents creating an elevated luxury ambiance in Pune.",
  },
  {
    id: "pr-9",
    title: "Transformed Client's Hall into a Statement",
    roomCategory: "living",
    categoryLabel: "Contemporary Hall",
    location: "Aundh, Pune",
    videoSrc: "/instagram-media/videos/instagram_4_November__2025_DQowRu9DCmM.mp4",
    poster: "/instagram-media/thumbnails/instagram_4_November__2025_DQowRu9DCmM.jpg",
    duration: "0:52",
    likes: "2.3k",
    views: "39.5k",
    shareUrl: "https://www.instagram.com/reel/DQowRu9DCmM/",
    description: "Here’s how Vivid Interiors transformed our client's hall into a stunning statement of understated luxury with recessed illumination and bespoke furniture.",
  },
  {
    id: "pr-10",
    title: "Kitchen Designed Around Clean Lines & Storage",
    roomCategory: "kitchen",
    categoryLabel: "Modular Kitchen",
    location: "Model Colony, Pune",
    videoSrc: "/instagram-media/videos/instagram_10_October__2025_DPn2L35EiGg.mp4",
    poster: "/instagram-media/thumbnails/instagram_10_October__2025_DPn2L35EiGg.jpg",
    duration: "0:30",
    likes: "1.5k",
    views: "27.3k",
    shareUrl: "https://www.instagram.com/reel/DPn2L35EiGg/",
    description: "A kitchen designed around clean lines, smart storage and everyday functionality. Seamless drawers, anti-fingerprint surfaces, and under-cabinet LED runs.",
  },
  {
    id: "pr-11",
    title: "Designed for Joy & Imagination - Kids Suite",
    roomCategory: "kids",
    categoryLabel: "Kids Architecture",
    location: "Kalyani Nagar, Pune",
    videoSrc: "/instagram-media/videos/instagram_13_November__2025_DQ_24HhEqQR.mp4",
    poster: "/instagram-media/thumbnails/instagram_13_November__2025_DQ_24HhEqQR.jpg",
    duration: "0:40",
    likes: "1.2k",
    views: "23.6k",
    shareUrl: "https://www.instagram.com/reel/DQ_24HhEqQR/",
    description: "Designed for joy and imagination: Here’s how Vivid Interiors created a playful, cozy, and functional bedroom tailored for young minds.",
  },
  {
    id: "pr-12",
    title: "Two Unique Bedrooms Crafted with Personality",
    roomCategory: "bedroom",
    categoryLabel: "Dual Bedroom Tour",
    location: "Erandwane, Pune",
    videoSrc: "/instagram-media/videos/instagram_30_November__2025_DRq73DMkhTZ.mp4",
    poster: "/instagram-media/thumbnails/instagram_30_November__2025_DRq73DMkhTZ.jpg",
    duration: "1:17",
    likes: "2.7k",
    views: "44.8k",
    shareUrl: "https://www.instagram.com/reel/DRq73DMkhTZ/",
    description: "Here’s how Vivid Interiors transformed two unique bedrooms — each crafted with its own distinct personality, palette, and joinery language.",
  },
  {
    id: "pr-13",
    title: "Step Into Master Bedroom in Serene Neutrals",
    roomCategory: "bedroom",
    categoryLabel: "Neutral Sanctuary",
    location: "Model Colony, Pune",
    videoSrc: "/instagram-media/videos/instagram_19_April__2024_C58DiE_rzfM.mp4",
    poster: "/instagram-media/thumbnails/instagram_19_April__2024_C58DiE_rzfM.jpg",
    duration: "0:35",
    likes: "1.7k",
    views: "30.4k",
    shareUrl: "https://www.instagram.com/reel/C58DiE_rzfM/",
    description: "Step into master bedroom, where elegant design is adorned in serene neutral tones with custom fluted timber accents and warm ambient coves.",
  },
  {
    id: "pr-14",
    title: "Deco Paint WIP & Precision Joinery Execution",
    roomCategory: "site",
    categoryLabel: "Carpentry & Finishing",
    location: "Site Execution, Pune",
    videoSrc: "/instagram-media/videos/instagram_9_February__2024_C3H2V9gLW40.mp4",
    poster: "/instagram-media/thumbnails/instagram_9_February__2024_C3H2V9gLW40.jpg",
    duration: "0:32",
    likes: "980",
    views: "18.2k",
    shareUrl: "https://www.instagram.com/reel/C3H2V9gLW40/",
    description: "Deco paint application and precision timber joinery fitting on-site in Pune. Direct architect supervision ensuring zero compromise on finish quality.",
  },
  {
    id: "pr-15",
    title: "Office Interior Work in Progress",
    roomCategory: "site",
    categoryLabel: "Commercial Workplace",
    location: "Baner, Pune",
    videoSrc: "/instagram-media/videos/instagram_3_February__2024_C24A-QiCD_L.mp4",
    poster: "/instagram-media/thumbnails/instagram_3_February__2024_C24A-QiCD_L.jpg",
    duration: "0:28",
    likes: "1.1k",
    views: "21.9k",
    shareUrl: "https://www.instagram.com/reel/C24A-QiCD_L/",
    description: "From incomplete to incredible! Behind-the-scenes progress of executive office partitions, glass modules, and acoustic ceiling baffles in Baner.",
  },
  {
    id: "pr-16",
    title: "Structural Carpentry & Making Out of Raw",
    roomCategory: "site",
    categoryLabel: "Raw Civil Execution",
    location: "Nal Stop / Erandwane, Pune",
    videoSrc: "/instagram-media/videos/instagram_15_September__2023_CxNT_GDtVgE.mp4",
    poster: "/instagram-media/thumbnails/instagram_15_September__2023_CxNT_GDtVgE.jpg",
    duration: "0:42",
    likes: "1.4k",
    views: "26.3k",
    shareUrl: "https://www.instagram.com/reel/CxNT_GDtVgE/",
    description: "Making out of raw: Watch raw plywood framing and civil alterations transform into millimeter-precise luxury interior architecture.",
  },
];

// Live media gallery items (Photoshoot + Walkthroughs)
interface MediaItem {
  id: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  title: string;
  category: "shoot1" | "shoot2" | "videos" | "site";
}

const liveMediaItems: MediaItem[] = [
  // Shoot 1 Photos
  { id: "s1-1", type: "image", src: "/drive-media/photos/1st-shoot/DSC05217.JPG", title: "Living Room Architecture & Fluting", category: "shoot1" },
  { id: "s1-2", type: "image", src: "/drive-media/photos/1st-shoot/DSC05218.JPG", title: "Bespoke TV Unit & Lighting", category: "shoot1" },
  { id: "s1-3", type: "image", src: "/drive-media/photos/1st-shoot/DSC05221.JPG", title: "Dining Suite & Natural Daylight", category: "shoot1" },
  { id: "s1-4", type: "image", src: "/drive-media/photos/1st-shoot/DSC05225.JPG", title: "Sculptural Joinery Details", category: "shoot1" },
  { id: "s1-5", type: "image", src: "/drive-media/photos/1st-shoot/DSC05231.JPG", title: "False Ceiling & Ambient Coves", category: "shoot1" },
  { id: "s1-6", type: "image", src: "/drive-media/photos/1st-shoot/DSC05235.JPG", title: "Executive Dining & Fluting", category: "shoot1" },
  { id: "s1-7", type: "image", src: "/drive-media/photos/1st-shoot/DSC05244.JPG", title: "Bedroom Wardrobe Perspective", category: "shoot1" },
  { id: "s1-8", type: "image", src: "/drive-media/photos/1st-shoot/DSC05256.JPG", title: "Warm Material Transitions", category: "shoot1" },

  // Shoot 2 Photos
  { id: "s2-1", type: "image", src: "/drive-media/photos/2nd-shoot/DSC07368.JPG", title: "Contemporary Living Hall", category: "shoot2" },
  { id: "s2-2", type: "image", src: "/drive-media/photos/2nd-shoot/DSC07369.JPG", title: "Modular Entertainment Wall", category: "shoot2" },
  { id: "s2-3", type: "image", src: "/drive-media/photos/2nd-shoot/DSC07372.JPG", title: "Minimalist Kitchen Cabinetry", category: "shoot2" },
  { id: "s2-4", type: "image", src: "/drive-media/photos/2nd-shoot/DSC07375.JPG", title: "Linear Lighting & Ceiling Flow", category: "shoot2" },
  { id: "s2-5", type: "image", src: "/drive-media/photos/2nd-shoot/DSC07380.JPG", title: "Master Bed & Backlit Flutes", category: "shoot2" },
  { id: "s2-6", type: "image", src: "/drive-media/photos/2nd-shoot/DSC07384.JPG", title: "Wardrobe Dressing Area", category: "shoot2" },
  { id: "s2-7", type: "image", src: "/drive-media/photos/2nd-shoot/DSC07393.JPG", title: "Vanity & Mirror Illumination", category: "shoot2" },
  { id: "s2-8", type: "image", src: "/drive-media/photos/2nd-shoot/DSC07410.JPG", title: "Spatial Perspective & Finishes", category: "shoot2" },

  // Real Walkthrough Videos
  { id: "v-1", type: "video", src: "/instagram-media/videos/instagram_30_June__2026_DaNnOomMvbD.mp4", poster: "/instagram-media/thumbnails/instagram_30_June__2026_DaNnOomMvbD.jpg", title: "2BHK Living Hall Walkthrough", category: "videos" },
  { id: "v-2", type: "video", src: "/instagram-media/videos/instagram_23_October__2026_De12uhtITuv.mp4", poster: "/instagram-media/thumbnails/instagram_23_October__2026_De12uhtITuv.jpg", title: "Bedrooms Designed to Inspire Tour", category: "videos" },
  { id: "v-3", type: "video", src: "/instagram-media/videos/instagram_15_June__2026_DZnDzQ2StA8.mp4", poster: "/instagram-media/thumbnails/instagram_15_June__2026_DZnDzQ2StA8.jpg", title: "Master Suite Sanctuary Reel", category: "videos" },
  { id: "v-4", type: "video", src: "/instagram-media/videos/instagram_16_May__2026_DYZr75BMR5_.mp4", poster: "/instagram-media/thumbnails/instagram_16_May__2026_DYZr75BMR5_.jpg", title: "Modular Kitchen & Dining Tour", category: "videos" },
  { id: "v-5", type: "video", src: "/instagram-media/videos/instagram_27_November__2025_DRj-WMnEiUq.mp4", poster: "/instagram-media/thumbnails/instagram_27_November__2025_DRj-WMnEiUq.jpg", title: "Dream Kids Bedroom Walkthrough", category: "videos" },
  { id: "v-6", type: "video", src: "/instagram-media/videos/instagram_10_June__2026_DZaSSP-skLz.mp4", poster: "/instagram-media/thumbnails/instagram_10_June__2026_DZaSSP-skLz.jpg", title: "Multipurpose Bedroom & Study Tour", category: "videos" },

  // Site Raw Photos
  { id: "st-1", type: "image", src: "/drive-media/photos/site-raw/20250910_150707.jpg", title: "Structural Framing & Conduits", category: "site" },
  { id: "st-2", type: "image", src: "/drive-media/photos/site-raw/20250910_150040.jpg", title: "Precision Modular Joinery Fitting", category: "site" },
  { id: "st-3", type: "image", src: "/drive-media/photos/site-raw/20250910_150228.jpg", title: "Acoustic Wall Substrate Assembly", category: "site" },
  { id: "st-4", type: "image", src: "/drive-media/photos/site-raw/20250910_150448.jpg", title: "False Ceiling Channel Alignment", category: "site" },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Project Reels category filter and modal
  const [activeReelCategory, setActiveReelCategory] = useState<"all" | "living" | "bedroom" | "kitchen" | "kids" | "site">("all");
  const [activeReelModal, setActiveReelModal] = useState<ProjectReel | null>(null);
  const [isReelPlaying, setIsReelPlaying] = useState(true);
  const [isReelMuted, setIsReelMuted] = useState(false);
  const reelModalVideoRef = useRef<HTMLVideoElement>(null);

  // Media gallery tab & lightbox
  const [mediaTab, setMediaTab] = useState<"all" | "shoot1" | "shoot2" | "videos" | "site">("all");
  const [lightboxItem, setLightboxItem] = useState<MediaItem | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === activeCategory);

  const filteredReels =
    activeReelCategory === "all"
      ? projectReels
      : projectReels.filter((r) => r.roomCategory === activeReelCategory);

  const filteredMedia =
    mediaTab === "all"
      ? liveMediaItems
      : liveMediaItems.filter((m) => m.category === mediaTab);

  const handleOpenReelModal = (reel: ProjectReel) => {
    setActiveReelModal(reel);
    setIsReelPlaying(true);
    setIsReelMuted(false);
  };

  const toggleModalPlay = () => {
    if (reelModalVideoRef.current) {
      if (isReelPlaying) {
        reelModalVideoRef.current.pause();
        setIsReelPlaying(false);
      } else {
        reelModalVideoRef.current.play().catch(() => {});
        setIsReelPlaying(true);
      }
    }
  };

  const toggleModalMute = () => {
    if (reelModalVideoRef.current) {
      reelModalVideoRef.current.muted = !isReelMuted;
      setIsReelMuted(!isReelMuted);
    }
  };

  return (
    <main style={{ background: "var(--bg-primary)", color: "var(--text-primary)", minHeight: "100vh" }}>
      {/* ═══════════════ PAGE HERO ═══════════════ */}
      <PageHero
        tag="[ The Portfolio Archive ]"
        title={
          <>
            Architectural Precision / <span style={{ fontStyle: "italic", color: "#e8651c" }}>Turnkey</span> Mastery
          </>
        }
        subtitle="From bespoke private estates in Erandwane and Model Colony to corporate executive headquarters in Baner — explore our curated spatial portfolio."
        bgImage="/drive-media/photos/1st-shoot/DSC05217.JPG"
        primaryCta={{ label: "EXPLORE WORKS", href: "#projects-catalog" }}
        secondaryCta={{ label: "WATCH PROJECT REELS", href: "#project-reels" }}
      />

      {/* ═══════════════ TICKER ═══════════════ */}
      <MarqueeTicker text="Curated Architectural Projects ✦ Bespoke Millwork ✦ On-Site Video Walkthroughs ✦ Turnkey Handover ✦ 100% Pune Studio Execution ✦" />

      {/* ═══════════════ STATS BAR ═══════════════ */}
      <section style={{ borderBottom: "1px solid var(--border-subtle)", padding: "4rem 8%", background: "var(--bg-card)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2.5rem", textAlign: "center" }}>
          <div>
            <span style={{ fontSize: "clamp(2.5rem, 4vw, 3.8rem)", fontWeight: 300, color: "#e8651c", display: "block" }}>
              <AnimatedNumber target={150} suffix="+" />
            </span>
            <span style={{ fontSize: "0.78rem", letterSpacing: "2px", textTransform: "uppercase", color: "var(--text-muted)" }}>
              Pune Residences &amp; Workspaces
            </span>
          </div>

          <div>
            <span style={{ fontSize: "clamp(2.5rem, 4vw, 3.8rem)", fontWeight: 300, color: "#e8651c", display: "block" }}>
              <AnimatedNumber target={43} suffix="+" />
            </span>
            <span style={{ fontSize: "0.78rem", letterSpacing: "2px", textTransform: "uppercase", color: "var(--text-muted)" }}>
              Recorded Site Walkthrough Reels
            </span>
          </div>

          <div>
            <span style={{ fontSize: "clamp(2.5rem, 4vw, 3.8rem)", fontWeight: 300, color: "#e8651c", display: "block" }}>
              <AnimatedNumber target={100} suffix="%" />
            </span>
            <span style={{ fontSize: "0.78rem", letterSpacing: "2px", textTransform: "uppercase", color: "var(--text-muted)" }}>
              Turnkey In-House Execution
            </span>
          </div>

          <div>
            <span style={{ fontSize: "clamp(2.5rem, 4vw, 3.8rem)", fontWeight: 300, color: "#e8651c", display: "block" }}>
              <AnimatedNumber target={8} suffix=" Years" />
            </span>
            <span style={{ fontSize: "0.78rem", letterSpacing: "2px", textTransform: "uppercase", color: "var(--text-muted)" }}>
              Serving Pune Since 2018
            </span>
          </div>
        </div>
      </section>

      {/* ═══════════════ FEATURED PROJECTS CATALOG ═══════════════ */}
      <section id="projects-catalog" style={{ padding: "6rem 8% 4rem" }}>
        {/* Header and Filter Pills */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4rem", flexWrap: "wrap", gap: "2rem" }}>
          <div>
            <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "0.5rem", fontWeight: 600 }}>
              [ Architectural Catalog ]
            </span>
            <h2 className="serif" style={{ fontSize: "clamp(2.2rem, 3.5vw, 3.2rem)", fontWeight: 400 }}>
              Featured Works ({filteredProjects.length})
            </h2>
          </div>

          <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-pill ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="responsive-cards-grid">
          <AnimatePresence>
            {filteredProjects.map((p, idx) => (
              <motion.div
                layout
                key={p.id}
                className="forge-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onClick={() => setSelectedProject(p)}
                style={{ cursor: "pointer", background: "var(--bg-card)", borderColor: "var(--border-subtle)", padding: "1.2rem", borderRadius: "6px" }}
              >
                <div style={{ position: "relative", height: "420px", overflow: "hidden", marginBottom: "1.5rem", borderRadius: "4px" }}>
                  <div className="forge-card-img" style={{ width: "100%", height: "100%", position: "relative" }}>
                    <ParallaxImg src={p.img} alt={p.title} speed={0.06} />
                  </div>
                  <span style={{ position: "absolute", top: "1.2rem", left: "1.2rem", background: "#e8651c", color: "#fff", fontSize: "0.65rem", letterSpacing: "2px", textTransform: "uppercase", padding: "0.4rem 1rem", zIndex: 3, fontWeight: 600, borderRadius: "2px" }}>
                    {p.category}
                  </span>
                  
                  {p.walkthroughVideo && (
                    <span style={{ position: "absolute", top: "1.2rem", right: "1.2rem", background: "rgba(10,10,10,0.85)", backdropFilter: "blur(8px)", color: "#fff", fontSize: "0.62rem", letterSpacing: "1px", textTransform: "uppercase", padding: "0.35rem 0.75rem", zIndex: 3, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "5px", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "999px" }}>
                      <Play size={10} fill="#e8651c" color="#e8651c" /> REEL AVAILABLE
                    </span>
                  )}

                  <div style={{ position: "absolute", bottom: "1.2rem", right: "1.2rem", background: "rgba(13,13,13,0.88)", backdropFilter: "blur(8px)", color: "#fff", padding: "0.5rem 1rem", fontSize: "0.72rem", letterSpacing: "1px", textTransform: "uppercase", zIndex: 3, display: "flex", alignItems: "center", gap: "0.5rem", borderRadius: "2px" }}>
                    <span>VIEW DETAILS</span> <Maximize2 size={13} />
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <h3 className="serif" style={{ fontSize: "1.6rem", fontWeight: 400, marginBottom: "0.3rem" }}>
                      {p.title}
                    </h3>
                    <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", letterSpacing: "0.8px" }}>
                      {p.location} &nbsp;·&nbsp; {p.area}
                    </p>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginTop: "0.75rem", lineHeight: 1.6, maxWidth: "380px" }}>
                      {p.tagline}
                    </p>
                  </div>
                  <ArrowUpRight size={22} color="#e8651c" style={{ flexShrink: 0, marginTop: "0.4rem" }} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ═══════════════ CINEMATIC PROJECT REELS & WALKTHROUGHS ═══════════════ */}
      <section id="project-reels" style={{ padding: "7rem 8%", background: "var(--bg-dark-section)", color: "#fff", position: "relative", overflow: "hidden" }}>
        {/* Subtle ambient backdrop glow */}
        <div style={{ position: "absolute", top: "-10%", left: "50%", transform: "translateX(-50%)", width: "800px", height: "400px", background: "radial-gradient(circle, rgba(232,101,28,0.12) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

        <div className="site-max-width" style={{ position: "relative", zIndex: 1 }}>
          <Reveal>
            <div style={{ textAlign: "center", maxWidth: "820px", margin: "0 auto 3.5rem" }}>
              <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "0.8rem", fontWeight: 600 }}>
                <Sparkles size={14} color="#e8651c" /> [ Authentic Social Reels &amp; Video Tours ]
              </span>
              <h2 className="serif" style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", fontWeight: 400, marginBottom: "1rem", color: "#fff" }}>
                Real Project Reels &amp; Site Walkthroughs
              </h2>
              <p style={{ color: "#aaa", fontSize: "1.05rem", lineHeight: 1.8 }}>
                Experience our completed spaces through authentic video walkthroughs, behind-the-scenes carpentry craftsmanship, and real client handovers across Pune. Hover over any reel to preview; touch to view cinema full-screen.
              </p>
            </div>
          </Reveal>

          {/* Reel Category Filter Pills */}
          <div style={{ display: "flex", justifyContent: "center", gap: "0.6rem", flexWrap: "wrap", marginBottom: "3.5rem" }}>
            {[
              { id: "all", label: `All Reels (${projectReels.length})` },
              { id: "living", label: "Living & Halls" },
              { id: "bedroom", label: "Master Bedrooms" },
              { id: "kitchen", label: "Modular Kitchens" },
              { id: "kids", label: "Kids & Family" },
              { id: "site", label: "On-Site Execution" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveReelCategory(tab.id as any)}
                className={`filter-pill-dark ${activeReelCategory === tab.id ? "active" : ""}`}
                style={{
                  padding: "0.7rem 1.4rem",
                  fontSize: "0.76rem",
                  borderRadius: "2px",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Modern 9:15 Aspect Ratio Reels Grid */}
          <motion.div layout className="project-reels-grid">
            <AnimatePresence>
              {filteredReels.map((reel, idx) => (
                <motion.div
                  layout
                  key={reel.id}
                  className="project-reel-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  onClick={() => handleOpenReelModal(reel)}
                >
                  {/* Video Background with hover autoplay */}
                  <video
                    src={reel.videoSrc}
                    poster={reel.poster}
                    muted
                    loop
                    playsInline
                    className="project-reel-video"
                    onMouseEnter={(e) => (e.currentTarget as HTMLVideoElement).play().catch(() => {})}
                    onMouseLeave={(e) => {
                      const v = e.currentTarget as HTMLVideoElement;
                      v.pause();
                      v.currentTime = 0;
                    }}
                  />

                  {/* Gradient Overlays */}
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.3) 45%, rgba(0,0,0,0.4) 100%)", pointerEvents: "none" }} />

                  {/* Top Badges */}
                  <div style={{ position: "absolute", top: "1rem", left: "1rem", right: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 2 }}>
                    <span className="project-reel-badge-live">
                      <span className="pulse-dot" /> REEL
                    </span>
                    <span style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.85)", background: "rgba(0,0,0,0.55)", backdropFilter: "blur(6px)", padding: "3px 8px", borderRadius: "999px", letterSpacing: "0.5px" }}>
                      {reel.duration}
                    </span>
                  </div>

                  {/* Center Play Indicator on hover */}
                  <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
                    <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "rgba(232, 101, 28, 0.85)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 25px rgba(232, 101, 28, 0.5)", transition: "transform 0.3s ease" }}>
                      <Play size={20} fill="#fff" color="#fff" style={{ marginLeft: "3px" }} />
                    </div>
                  </div>

                  {/* Bottom Info Card */}
                  <div style={{ position: "absolute", bottom: "1.2rem", left: "1.2rem", right: "1.2rem", zIndex: 2 }}>
                    <span style={{ fontSize: "0.66rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "#e8651c", fontWeight: 700, display: "block", marginBottom: "0.3rem" }}>
                      {reel.categoryLabel}
                    </span>
                    <h3 className="serif" style={{ fontSize: "1.2rem", fontWeight: 400, color: "#fff", lineHeight: 1.35, marginBottom: "0.5rem" }}>
                      {reel.title}
                    </h3>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.75rem", color: "#aaa" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                        <MapPin size={12} color="#e8651c" /> {reel.location}
                      </span>
                      <a
                        href={reel.shareUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        title="View on Instagram"
                        style={{ color: "#fff", opacity: 0.8, display: "inline-flex", alignItems: "center", gap: "4px", textDecoration: "none", transition: "opacity 0.2s" }}
                        onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
                        onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.8")}
                      >
                        <InstagramIcon size={14} color="#e8651c" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Social Proof Footer */}
          <div style={{ marginTop: "4.5rem", textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "3rem" }}>
            <p style={{ color: "#888", fontSize: "0.88rem", marginBottom: "1.5rem" }}>
              Explore our full digital archive of 43+ verified project reels, live construction stories, and Pune client testimonials.
            </p>
            <a
              href="https://www.instagram.com/vivid_interiors_developers/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark"
              style={{ background: "#e8651c", borderColor: "#e8651c", color: "#fff", display: "inline-flex", alignItems: "center", gap: "8px" }}
            >
              <InstagramIcon size={16} color="#fff" /> FOLLOW @VIVID_INTERIORS_DEVELOPERS <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════════ REAL PHOTOSHOOT ARCHIVES GALLERY ═══════════════ */}
      <section style={{ padding: "7rem 8%", background: "var(--bg-primary)" }}>
        <div className="site-max-width">
          <Reveal>
            <div style={{ textAlign: "center", maxWidth: "750px", margin: "0 auto 3.5rem" }}>
              <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "0.8rem", fontWeight: 600 }}>
                [ Direct Site Archives ]
              </span>
              <h2 className="serif" style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", fontWeight: 400, marginBottom: "1rem" }}>
                Real Shoot Archives &amp; Walkthroughs
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "1rem", lineHeight: 1.8 }}>
                Authentic high-resolution camera captures and on-site video walkthroughs from our latest luxury residential handovers across Pune.
              </p>
            </div>
          </Reveal>

          {/* Media Filter Tabs */}
          <div style={{ display: "flex", justifyContent: "center", gap: "0.8rem", flexWrap: "wrap", marginBottom: "3.5rem" }}>
            {[
              { id: "all", label: "All Media", icon: Layers },
              { id: "shoot1", label: "Shoot 1: Architectural Living", icon: Camera },
              { id: "shoot2", label: "Shoot 2: Contemporary Modern", icon: Camera },
              { id: "videos", label: "Walkthrough Videos", icon: Film },
              { id: "site", label: "On-Site Execution", icon: Layers },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setMediaTab(tab.id as any)}
                  className={`filter-pill ${mediaTab === tab.id ? "active" : ""}`}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.75rem 1.4rem",
                    fontSize: "0.78rem",
                  }}
                >
                  <Icon size={14} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Media Items Grid */}
          <motion.div layout className="responsive-cards-grid">
            <AnimatePresence>
              {filteredMedia.map((m, idx) => (
                <motion.div
                  layout
                  key={m.id}
                  className="forge-card"
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  onClick={() => setLightboxItem(m)}
                  style={{
                    cursor: "pointer",
                    borderRadius: "6px",
                    overflow: "hidden",
                    background: "var(--bg-card)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <div style={{ position: "relative", height: "300px", width: "100%", overflow: "hidden" }}>
                    {m.type === "video" ? (
                      <>
                        <video
                          src={m.src}
                          muted
                          loop
                          playsInline
                          onMouseEnter={(e) => (e.currentTarget as HTMLVideoElement).play().catch(() => {})}
                          onMouseLeave={(e) => (e.currentTarget as HTMLVideoElement).pause()}
                          poster={m.poster}
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                        <div style={{ position: "absolute", top: "1rem", right: "1rem", background: "#e8651c", color: "#fff", width: "36px", height: "36px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Play size={16} fill="#fff" />
                        </div>
                      </>
                    ) : (
                      <Image
                        src={m.src}
                        alt={m.title}
                        fill
                        style={{ objectFit: "cover", transition: "transform 0.5s ease" }}
                      />
                    )}
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)" }} />
                    <div style={{ position: "absolute", bottom: "1.2rem", left: "1.4rem", right: "1.4rem" }}>
                      <span style={{ fontSize: "0.65rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "#e8651c", fontWeight: 600, display: "block", marginBottom: "0.2rem" }}>
                        {m.type === "video" ? "WALKTHROUGH REEL" : "ARCHITECTURAL CAPTURE"}
                      </span>
                      <h4 className="serif" style={{ fontSize: "1.15rem", fontWeight: 400, color: "#fff", margin: 0 }}>
                        {m.title}
                      </h4>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════ CINEMATIC REEL LIGHTBOX MODAL ═══════════════ */}
      <AnimatePresence>
        {activeReelModal && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveReelModal(null)}
            style={{ zIndex: 9999 }}
          >
            <motion.div
              className="modal-content"
              style={{
                maxWidth: "920px",
                maxHeight: "92vh",
                background: "#0d0d0d",
                color: "#fff",
                padding: "0",
                borderRadius: "10px",
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "0 25px 60px rgba(0,0,0,0.8)",
              }}
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="close-modal"
                style={{
                  color: "#fff",
                  background: "rgba(0,0,0,0.6)",
                  backdropFilter: "blur(8px)",
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 20,
                  top: "1rem",
                  right: "1rem",
                }}
                onClick={() => setActiveReelModal(null)}
              >
                <X size={20} />
              </button>

              <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", minHeight: "560px" }}>
                {/* Left: Video Player */}
                <div style={{ position: "relative", background: "#050505", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                  <video
                    ref={reelModalVideoRef}
                    src={activeReelModal.videoSrc}
                    poster={activeReelModal.poster}
                    controls
                    autoPlay
                    playsInline
                    style={{ width: "100%", maxHeight: "85vh", objectFit: "contain" }}
                  />
                </div>

                {/* Right: Reel Information & Actions */}
                <div style={{ padding: "2.5rem 2.2rem", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#111", borderLeft: "1px solid rgba(255,255,255,0.08)" }}>
                  <div>
                    {/* Header meta */}
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1rem" }}>
                      <span className="project-reel-badge-live">
                        <span className="pulse-dot" /> {activeReelModal.categoryLabel}
                      </span>
                      <span style={{ fontSize: "0.75rem", color: "#888" }}>{activeReelModal.location}</span>
                    </div>

                    <h3 className="serif" style={{ fontSize: "1.8rem", fontWeight: 400, color: "#fff", lineHeight: 1.3, marginBottom: "1.2rem" }}>
                      {activeReelModal.title}
                    </h3>

                    <p style={{ color: "#bbb", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "1.8rem" }}>
                      {activeReelModal.description}
                    </p>

                    {/* Architectural Highlights */}
                    <div style={{ background: "rgba(255,255,255,0.03)", padding: "1.2rem", borderRadius: "6px", border: "1px solid rgba(255,255,255,0.06)", marginBottom: "1.8rem" }}>
                      <span style={{ fontSize: "0.68rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "0.5rem", fontWeight: 700 }}>
                        Spatial Scope
                      </span>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", fontSize: "0.86rem", color: "#ccc" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <Check size={13} color="#e8651c" /> 100% In-House Factory Joinery
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <Check size={13} color="#e8651c" /> Architectural Lighting Automation
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <Check size={13} color="#e8651c" /> Pune Turnkey Supervision &amp; Handover
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bottom */}
                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "1.5rem" }}>
                    <div style={{ display: "flex", gap: "0.8rem", marginBottom: "1rem" }}>
                      <ForgeButton href="/contact" variant="shimmer" style={{ flex: 1, textAlign: "center" }} onClick={() => setActiveReelModal(null)}>
                        <span>COMMISSION THIS DESIGN →</span>
                      </ForgeButton>
                    </div>

                    <a
                      href={activeReelModal.shareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        fontSize: "0.82rem",
                        color: "#aaa",
                        textDecoration: "none",
                        padding: "0.6rem",
                        borderRadius: "4px",
                        border: "1px solid rgba(255,255,255,0.1)",
                        transition: "all 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#fff";
                        e.currentTarget.style.borderColor = "#e8651c";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "#aaa";
                        e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
                      }}
                    >
                      <InstagramIcon size={16} color="#e8651c" />
                      <span>View Original Post on Instagram</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════════════ MEDIA LIGHTBOX MODAL ═══════════════ */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              className="modal-content"
              style={{ maxWidth: "980px", maxHeight: "90vh", background: "#0a0a0a", color: "#fff", padding: "1.5rem" }}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="close-modal"
                style={{ color: "#fff", background: "rgba(0,0,0,0.7)", width: "38px", height: "38px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10 }}
                onClick={() => setLightboxItem(null)}
              >
                <X size={20} />
              </button>

              <div style={{ position: "relative", minHeight: "480px", maxHeight: "70vh", width: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {lightboxItem.type === "video" ? (
                  <video
                    src={lightboxItem.src}
                    controls
                    autoPlay
                    playsInline
                    style={{ maxWidth: "100%", maxHeight: "65vh", borderRadius: "4px" }}
                  />
                ) : (
                  <div style={{ position: "relative", width: "100%", height: "65vh" }}>
                    <Image
                      src={lightboxItem.src}
                      alt={lightboxItem.title}
                      fill
                      style={{ objectFit: "contain" }}
                    />
                  </div>
                )}
              </div>

              <div style={{ marginTop: "1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "1rem" }}>
                <div>
                  <h3 className="serif" style={{ fontSize: "1.4rem", margin: 0, fontWeight: 400 }}>{lightboxItem.title}</h3>
                  <span style={{ fontSize: "0.78rem", color: "#888" }}>Vivid Interiors Pune Project Archives</span>
                </div>
                <ForgeButton href="/contact" variant="shimmer" onClick={() => setLightboxItem(null)}>
                  <span>INQUIRE FOR YOUR PROPERTY →</span>
                </ForgeButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════════════ CLIENT SPOTLIGHT ═══════════════ */}
      <section style={{ padding: "8rem 8%", background: "var(--bg-card)", textAlign: "center", borderTop: "1px solid var(--border-subtle)" }}>
        <Reveal>
          <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1.5rem", fontWeight: 600 }}>
            [ Client Spotlight ]
          </span>
          <p className="serif" style={{ fontSize: "clamp(1.8rem, 3.2vw, 2.8rem)", maxWidth: "860px", margin: "0 auto 2.5rem", lineHeight: 1.4, color: "var(--text-primary)" }}>
            &ldquo;Vivid Interiors transformed our Model Colony duplex into an architectural masterpiece. The level of joinery detail and the lighting composition exceeds the finest luxury hotels we have visited.&rdquo;
          </p>
          <span style={{ fontSize: "0.85rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--text-muted)", fontWeight: 600 }}>
            Rajesh &amp; Malini Singhania &nbsp;·&nbsp; Model Colony, Pune
          </span>
          <div style={{ marginTop: "3rem" }}>
            <Link href="/testimonials" className="btn-dark">
              READ MORE CLIENT STORIES <ArrowRight size={14} />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ═══════════════ PROJECT DETAILS MODAL ═══════════════ */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="modal-content"
              style={{ maxWidth: "900px", maxHeight: "90vh", overflowY: "auto", background: "#0d0d0d", color: "#fff" }}
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="close-modal"
                style={{ color: "#fff", background: "rgba(0,0,0,0.5)", width: "36px", height: "36px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10 }}
                onClick={() => setSelectedProject(null)}
              >
                <X size={20} />
              </button>

              <div style={{ position: "relative", height: "400px", width: "100%" }}>
                <Image src={selectedProject.img} alt={selectedProject.title} fill style={{ objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, #0d0d0d 0%, transparent 60%)" }} />
                <div style={{ position: "absolute", bottom: "2rem", left: "2.5rem" }}>
                  <span style={{ background: "#e8651c", color: "#fff", fontSize: "0.68rem", letterSpacing: "2px", textTransform: "uppercase", padding: "0.4rem 1rem", display: "inline-block", marginBottom: "0.8rem", fontWeight: 600, borderRadius: "2px" }}>
                    {selectedProject.category}
                  </span>
                  <h2 className="serif" style={{ fontSize: "2.5rem", fontWeight: 400 }}>{selectedProject.title}</h2>
                  <p style={{ color: "#aaa", fontSize: "0.9rem" }}>{selectedProject.location} · Completed {selectedProject.year}</p>
                </div>
              </div>

              <div style={{ padding: "2.5rem 3rem" }}>
                <p style={{ fontSize: "1.08rem", lineHeight: 1.8, color: "#ccc", marginBottom: "2.5rem" }}>
                  {selectedProject.desc}
                </p>

                {/* Walkthrough Video Preview inside Project Modal if available */}
                {selectedProject.walkthroughVideo && (
                  <div style={{ marginBottom: "2.5rem", background: "#161616", padding: "1.5rem", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.08)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                      <span style={{ fontSize: "0.72rem", letterSpacing: "2px", textTransform: "uppercase", color: "#e8651c", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <Play size={12} fill="#e8651c" /> PROJECT WALKTHROUGH REEL
                      </span>
                      {selectedProject.instaUrl && (
                        <a
                          href={selectedProject.instaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "#aaa", fontSize: "0.78rem", display: "inline-flex", alignItems: "center", gap: "5px", textDecoration: "none" }}
                        >
                          <InstagramIcon size={13} color="#e8651c" /> Watch on Instagram
                        </a>
                      )}
                    </div>
                    <div style={{ position: "relative", width: "100%", maxHeight: "380px", borderRadius: "6px", overflow: "hidden", background: "#000" }}>
                      <video
                        src={selectedProject.walkthroughVideo}
                        poster={selectedProject.walkthroughPoster}
                        controls
                        playsInline
                        style={{ width: "100%", maxHeight: "380px", objectFit: "contain" }}
                      />
                    </div>
                  </div>
                )}

                <div className="responsive-form-grid" style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "2rem", marginBottom: "2.5rem" }}>
                  <div>
                    <h4 style={{ fontSize: "0.75rem", letterSpacing: "2px", textTransform: "uppercase", color: "#e8651c", marginBottom: "1rem" }}>
                      Curated Material Palette
                    </h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                      {selectedProject.materials.map((m, idx) => (
                        <div key={idx} style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: "#bbb", fontSize: "0.9rem" }}>
                          <Check size={14} color="#e8651c" /> {m}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 style={{ fontSize: "0.75rem", letterSpacing: "2px", textTransform: "uppercase", color: "#e8651c", marginBottom: "1rem" }}>
                      Scope of Works
                    </h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
                      {selectedProject.scope.map((s, idx) => (
                        <div key={idx} style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: "#bbb", fontSize: "0.9rem" }}>
                          <Check size={14} color="#e8651c" /> {s}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "2rem", flexWrap: "wrap", gap: "1rem" }}>
                  <div>
                    <span style={{ fontSize: "0.72rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "#888", display: "block" }}>
                      Location &amp; Scale
                    </span>
                    <strong style={{ color: "#fff", fontSize: "1.1rem" }}>{selectedProject.location}</strong>
                  </div>
                  <ForgeButton href="/contact" variant="shimmer" onClick={() => setSelectedProject(null)}>
                    <span>COMMISSION A RESIDENCE →</span>
                  </ForgeButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
