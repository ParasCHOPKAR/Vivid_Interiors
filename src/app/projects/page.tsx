"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  X,
  MapPin,
  Maximize2,
  Calendar,
  Check,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Film,
  Camera,
  Sparkles,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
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
import { allProjects, featuredHomeProjects, proposedProjects, Project } from "@/data/projects";

const categories = ["All"];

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

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeModalImgIdx, setActiveModalImgIdx] = useState(0);
  const [modalSlideDir, setModalSlideDir] = useState<1 | -1>(1);
  const [isModalHovered, setIsModalHovered] = useState(false);
  const modalGalleryStripRef = useRef<HTMLDivElement>(null);

  const openProjectModal = (proj: Project) => {
    setSelectedProject(proj);
    setActiveModalImgIdx(0);
    setModalSlideDir(1);
    setIsModalHovered(false);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const projectId = new URLSearchParams(window.location.search).get("project");
      if (projectId) {
        const match =
          allProjects.find((item) => item.id === projectId) ??
          featuredHomeProjects.find((item) => item.id === projectId) ??
          proposedProjects.find((item) => item.id === projectId);
        if (match) {
          openProjectModal(match);
        }
      }
    }
  }, []);

  const modalGallery = selectedProject
    ? selectedProject.gallery && selectedProject.gallery.length > 0
      ? selectedProject.gallery
      : [selectedProject.img]
    : [];
  const safeModalImgIdx = modalGallery.length > 0 ? activeModalImgIdx % modalGallery.length : 0;

  const selectModalImage = (nextIdx: number) => {
    if (modalGallery.length === 0) return;
    const normalized = (nextIdx + modalGallery.length) % modalGallery.length;
    setModalSlideDir(nextIdx >= safeModalImgIdx ? 1 : -1);
    setActiveModalImgIdx(normalized);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setModalSlideDir(1);
        setActiveModalImgIdx((prev) => (modalGallery.length > 0 ? (prev + 1) % modalGallery.length : 0));
      } else if (e.key === "ArrowLeft") {
        setModalSlideDir(-1);
        setActiveModalImgIdx((prev) => (modalGallery.length > 0 ? (prev - 1 + modalGallery.length) % modalGallery.length : 0));
      } else if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject, modalGallery.length]);

  useEffect(() => {
    if (!modalGalleryStripRef.current) return;
    const activeThumb = modalGalleryStripRef.current.children[safeModalImgIdx] as HTMLElement | undefined;
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [safeModalImgIdx, selectedProject]);

  useEffect(() => {
    if (!selectedProject || modalGallery.length <= 1 || isModalHovered) return;
    const timer = setInterval(() => {
      setModalSlideDir(1);
      setActiveModalImgIdx((prev) => (prev + 1) % modalGallery.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [selectedProject, modalGallery.length, isModalHovered]);

  // Project Reels category filter and modal
  const [activeReelCategory, setActiveReelCategory] = useState<"all" | "living" | "bedroom" | "kitchen" | "kids" | "site">("all");
  const [activeReelModal, setActiveReelModal] = useState<ProjectReel | null>(null);
  const [isReelPlaying, setIsReelPlaying] = useState(true);
  const [isReelMuted, setIsReelMuted] = useState(false);
  const reelModalVideoRef = useRef<HTMLVideoElement>(null);

  const filteredProjects =
    activeCategory === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === activeCategory);

  const filteredReels =
    activeReelCategory === "all"
      ? projectReels
      : projectReels.filter((r) => r.roomCategory === activeReelCategory);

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
        reelModalVideoRef.current.play().catch(() => { });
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
              <AnimatedNumber target={195} suffix="+" />
            </span>
            <span style={{ fontSize: "0.78rem", letterSpacing: "2px", textTransform: "uppercase", color: "var(--text-muted)" }}>
              Trusted by Clients
            </span>
          </div>

          <div>
            <span style={{ fontSize: "clamp(2.5rem, 4vw, 3.8rem)", fontWeight: 300, color: "#e8651c", display: "block" }}>
              <AnimatedNumber target={480} suffix="k+" />
            </span>
            <span style={{ fontSize: "0.78rem", letterSpacing: "2px", textTransform: "uppercase", color: "var(--text-muted)" }}>
              Square Feet Delivered
            </span>
          </div>

          <div>
            <span style={{ fontSize: "clamp(2.5rem, 4vw, 3.8rem)", fontWeight: 300, color: "#e8651c", display: "block" }}>
              <AnimatedNumber target={98} suffix="%" />
            </span>
            <span style={{ fontSize: "0.78rem", letterSpacing: "2px", textTransform: "uppercase", color: "var(--text-muted)" }}>
              On-Time Handover Precision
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
                onClick={() => openProjectModal(p)}
                style={{ cursor: "pointer", background: "var(--bg-card)", borderColor: "var(--border-subtle)", padding: "1.2rem", borderRadius: "6px" }}
              >
                <div style={{ position: "relative", height: "420px", overflow: "hidden", marginBottom: "1.5rem", borderRadius: "4px" }}>
                  <div className="forge-card-img" style={{ width: "100%", height: "100%", position: "relative" }}>
                    <ParallaxImg src={p.img} alt={p.title} speed={0.06} />
                  </div>

                  {(p.walkthroughVideo || (p.videos && p.videos.length > 0)) && (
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
                    <span style={{ fontSize: "0.68rem", letterSpacing: "1.8px", textTransform: "uppercase", color: "#e8651c", fontWeight: 600, display: "block", marginBottom: "0.3rem" }}>
                      Project {p.projectCode} · {p.spaceFocus}
                    </span>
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
      <section id="project-reels" style={{ padding: "7rem 8%", background: "var(--bg-dark-section)", color: "var(--text-primary)", position: "relative", overflow: "hidden" }}>
        {/* Subtle ambient backdrop glow */}
        <div style={{ position: "absolute", top: "-10%", left: "50%", transform: "translateX(-50%)", width: "800px", height: "400px", background: "radial-gradient(circle, rgba(232,101,28,0.12) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

        <div className="site-max-width" style={{ position: "relative", zIndex: 1 }}>
          <Reveal>
            <div style={{ textAlign: "center", maxWidth: "820px", margin: "0 auto 3.5rem" }}>
              <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "0.8rem", fontWeight: 600 }}>
                <Sparkles size={14} color="#e8651c" /> [ Authentic Social Reels &amp; Video Tours ]
              </span>
              <h2 className="serif" style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", fontWeight: 400, marginBottom: "1rem", color: "var(--text-primary)" }}>
                Real Project Reels &amp; Site Walkthroughs
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: 1.8 }}>
                Experience our completed spaces through authentic video walkthroughs, behind-the-scenes carpentry craftsmanship, and real client handovers across Pune. Hover over any reel to preview; touch to view cinema full-screen.
              </p>
            </div>
          </Reveal>

          {/* Reel Category Filter Pills */}
          <div style={{ display: "flex", justifyContent: "center", gap: "0.6rem", flexWrap: "wrap", marginBottom: "3.5rem" }}>
            {[
              { id: "all", label: `All Reels (${projectReels.length})` },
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
                    onMouseEnter={(e) => (e.currentTarget as HTMLVideoElement).play().catch(() => { })}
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
          <div style={{ marginTop: "4.5rem", textAlign: "center", borderTop: "1px solid var(--border-subtle)", paddingTop: "3rem" }}>
            <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", marginBottom: "1.5rem" }}>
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

      {/* ═══════════════ OUR UPCOMING & PROPOSED WORK ═══════════════ */}
      <section id="upcoming-proposed-work" style={{ padding: "7rem 8%", background: "var(--bg-primary)", color: "var(--text-primary)", borderTop: "1px solid var(--border-subtle)" }}>
        <div className="site-max-width">
          <Reveal>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "4rem", flexWrap: "wrap", gap: "1.5rem" }}>
              <div>
                <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "0.8rem", fontWeight: 600 }}>
                  [ Upcoming &amp; Proposed Work ]
                </span>
                <h2 className="serif" style={{ fontSize: "clamp(2.2rem, 3.8vw, 3.4rem)", fontWeight: 400, color: "var(--text-primary)" }}>
                  Our Upcoming &amp; Proposed Work ({proposedProjects.length})
                </h2>
              </div>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.96rem", maxWidth: "460px", lineHeight: 1.7, margin: 0 }}>
                Explore 3D interior concepts and architectural proposals currently in execution planning across Pune &amp; PCMC. Click any concept to view all room renders.
              </p>
            </div>
          </Reveal>

          <motion.div layout className="responsive-cards-grid">
            {proposedProjects.map((item, idx) => (
              <motion.div
                key={item.id}
                className="forge-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
                onClick={() => openProjectModal(item)}
                style={{ cursor: "pointer", background: "var(--bg-card)", borderColor: "var(--border-subtle)", padding: "1.2rem", borderRadius: "6px" }}
              >
                <div style={{ position: "relative", height: "340px", overflow: "hidden", marginBottom: "1.3rem", borderRadius: "4px" }}>
                  <div className="forge-card-img" style={{ width: "100%", height: "100%", position: "relative" }}>
                    <ParallaxImg src={item.img} alt={item.title} speed={0.05} />
                  </div>
                  <span style={{ position: "absolute", top: "1rem", left: "1rem", background: "#e8651c", color: "#fff", fontSize: "0.64rem", letterSpacing: "2px", textTransform: "uppercase", padding: "0.35rem 0.9rem", zIndex: 3, fontWeight: 600, borderRadius: "2px" }}>
                    PROPOSED
                  </span>
                  <span style={{ position: "absolute", top: "1rem", right: "1rem", background: "rgba(10,10,10,0.82)", backdropFilter: "blur(8px)", color: "#fff", fontSize: "0.62rem", letterSpacing: "1px", textTransform: "uppercase", padding: "0.35rem 0.75rem", zIndex: 3, fontWeight: 600, border: "1px solid rgba(255,255,255,0.15)", borderRadius: "999px" }}>
                    {item.gallery.length} VIEWS
                  </span>
                  <div style={{ position: "absolute", bottom: "1rem", right: "1rem", background: "rgba(13,13,13,0.88)", backdropFilter: "blur(8px)", color: "#fff", padding: "0.45rem 0.9rem", fontSize: "0.7rem", letterSpacing: "1px", textTransform: "uppercase", zIndex: 3, display: "flex", alignItems: "center", gap: "0.45rem", borderRadius: "2px" }}>
                    <span>PREVIEW CONCEPT</span> <Maximize2 size={12} />
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <span style={{ fontSize: "0.68rem", letterSpacing: "1.8px", textTransform: "uppercase", color: "#e8651c", fontWeight: 600, display: "block", marginBottom: "0.3rem" }}>
                      Proposed {item.projectCode} · {item.spaceFocus}
                    </span>
                    <h3 className="serif" style={{ fontSize: "1.45rem", fontWeight: 400, marginBottom: "0.3rem", color: "var(--text-primary)" }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", letterSpacing: "0.8px" }}>
                      {item.location} &nbsp;·&nbsp; {item.area}
                    </p>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", marginTop: "0.7rem", lineHeight: 1.6, maxWidth: "380px" }}>
                      {item.tagline}
                    </p>
                  </div>
                  <ArrowUpRight size={20} color="#e8651c" style={{ flexShrink: 0, marginTop: "0.4rem" }} />
                </div>
              </motion.div>
            ))}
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
                background: "var(--bg-modal-surface)",
                color: "var(--text-primary)",
                padding: "0",
                borderRadius: "10px",
                overflow: "hidden",
                border: "1px solid var(--border-medium)",
                boxShadow: "0 25px 60px rgba(0,0,0,0.45)",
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
                <div style={{ padding: "2.5rem 2.2rem", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "var(--bg-modal-card)", borderLeft: "1px solid var(--border-subtle)" }}>
                  <div>
                    {/* Header meta */}
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1rem" }}>
                      <span className="project-reel-badge-live">
                        <span className="pulse-dot" /> {activeReelModal.categoryLabel}
                      </span>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{activeReelModal.location}</span>
                    </div>

                    <h3 className="serif" style={{ fontSize: "1.8rem", fontWeight: 400, color: "var(--text-primary)", lineHeight: 1.3, marginBottom: "1.2rem" }}>
                      {activeReelModal.title}
                    </h3>

                    <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "1.8rem" }}>
                      {activeReelModal.description}
                    </p>

                    {/* Architectural Highlights */}
                    <div style={{ background: "var(--bg-surface-elevated)", padding: "1.2rem", borderRadius: "6px", border: "1px solid var(--border-subtle)", marginBottom: "1.8rem" }}>
                      <span style={{ fontSize: "0.68rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "0.5rem", fontWeight: 700 }}>
                        Spatial Scope
                      </span>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", fontSize: "0.86rem", color: "var(--text-secondary)" }}>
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
                  <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: "1.5rem" }}>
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
                        color: "var(--text-secondary)",
                        textDecoration: "none",
                        padding: "0.6rem",
                        borderRadius: "4px",
                        border: "1px solid var(--border-medium)",
                        transition: "all 0.2s",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "var(--text-primary)";
                        e.currentTarget.style.borderColor = "#e8651c";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "var(--text-secondary)";
                        e.currentTarget.style.borderColor = "var(--border-medium)";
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

      {/* ═══════════════ CLIENT SPOTLIGHT ═══════════════ */}
      <section style={{ padding: "8rem 8%", background: "var(--bg-card)", textAlign: "center", borderTop: "1px solid var(--border-subtle)" }}>
        <Reveal>
          <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1.5rem", fontWeight: 600 }}>
            [ Client Spotlight ]
          </span>
          <p className="serif" style={{ fontSize: "clamp(1.8rem, 3.2vw, 2.8rem)", maxWidth: "860px", margin: "0 auto 2.5rem", lineHeight: 1.4, color: "var(--text-primary)" }}>
            &ldquo;Vivid Interiors transformed our Model Colony duplex into an architectural masterpiece. The level of joinery detail and the lighting composition exceeds the finest luxury.&rdquo;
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
              style={{ maxWidth: "900px", maxHeight: "90vh", overflowY: "auto", background: "var(--bg-modal-surface)", color: "var(--text-primary)", border: "1px solid var(--border-medium)" }}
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

              {/* Main Sliding Hero Showcase */}
              <div
                onMouseEnter={() => setIsModalHovered(true)}
                onMouseLeave={() => setIsModalHovered(false)}
                style={{ position: "relative", height: "440px", width: "100%", overflow: "hidden", background: "#080808" }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={modalGallery[safeModalImgIdx] ?? selectedProject.img}
                    initial={{ opacity: 0, x: modalSlideDir * 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -modalSlideDir * 40 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    style={{ position: "absolute", inset: 0 }}
                  >
                    <Image
                      src={modalGallery[safeModalImgIdx] ?? selectedProject.img}
                      alt={`${selectedProject.title} — View ${safeModalImgIdx + 1}`}
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </motion.div>
                </AnimatePresence>

                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(10,10,10,0.86) 0%, transparent 62%)", pointerEvents: "none" }} />

                {modalGallery.length > 1 && (
                  <>
                    <div
                      style={{
                        position: "absolute",
                        top: "1.2rem",
                        left: "1.5rem",
                        background: "rgba(10,10,10,0.72)",
                        backdropFilter: "blur(8px)",
                        color: "#fff",
                        fontSize: "0.7rem",
                        letterSpacing: "1.5px",
                        padding: "0.35rem 0.85rem",
                        borderRadius: "999px",
                        border: "1px solid rgba(255,255,255,0.16)",
                        zIndex: 8,
                        fontWeight: 600,
                      }}
                    >
                      {safeModalImgIdx + 1} / {modalGallery.length}
                    </div>

                    <button
                      type="button"
                      aria-label="Previous image"
                      onClick={() => selectModalImage(safeModalImgIdx - 1)}
                      style={{
                        position: "absolute",
                        left: "1rem",
                        top: "50%",
                        transform: "translateY(-50%)",
                        width: "42px",
                        height: "42px",
                        borderRadius: "50%",
                        background: "rgba(10,10,10,0.68)",
                        backdropFilter: "blur(8px)",
                        color: "#fff",
                        border: "1px solid rgba(255,255,255,0.22)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        zIndex: 8,
                      }}
                    >
                      <ChevronLeft size={20} />
                    </button>

                    <button
                      type="button"
                      aria-label="Next image"
                      onClick={() => selectModalImage(safeModalImgIdx + 1)}
                      style={{
                        position: "absolute",
                        right: "1rem",
                        top: "50%",
                        transform: "translateY(-50%)",
                        width: "42px",
                        height: "42px",
                        borderRadius: "50%",
                        background: "rgba(10,10,10,0.68)",
                        backdropFilter: "blur(8px)",
                        color: "#fff",
                        border: "1px solid rgba(255,255,255,0.22)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        zIndex: 8,
                      }}
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}

                <div style={{ position: "absolute", bottom: "1.8rem", left: "2.5rem", right: "2.5rem", pointerEvents: "none" }}>
                  <h2 className="serif" style={{ fontSize: "2.5rem", fontWeight: 400, color: "#fff" }}>{selectedProject.title}</h2>
                  <p style={{ color: "#ddd", fontSize: "0.9rem" }}>{selectedProject.location} · {selectedProject.area}</p>
                </div>
              </div>

              <div style={{ padding: "2.5rem 3rem" }}>
                <p style={{ fontSize: "1.08rem", lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: "2.5rem" }}>
                  {selectedProject.desc}
                </p>

                {/* Interactive Sliding Gallery Strip */}
                {modalGallery.length > 0 && (
                  <div style={{ marginBottom: "2.5rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", gap: "1rem" }}>
                      <h4 style={{ fontSize: "0.75rem", letterSpacing: "2px", textTransform: "uppercase", color: "#e8651c", margin: 0 }}>
                        Project Photography Gallery ({modalGallery.length})
                      </h4>
                      {modalGallery.length > 1 && (
                        <div style={{ display: "flex", gap: "0.45rem" }}>
                          <button
                            type="button"
                            aria-label="Slide gallery left"
                            onClick={() => selectModalImage(safeModalImgIdx - 1)}
                            style={{
                              width: "32px",
                              height: "32px",
                              borderRadius: "50%",
                              background: "var(--bg-surface-elevated)",
                              border: "1px solid var(--border-medium)",
                              color: "var(--text-primary)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer",
                            }}
                          >
                            <ChevronLeft size={16} />
                          </button>
                          <button
                            type="button"
                            aria-label="Slide gallery right"
                            onClick={() => selectModalImage(safeModalImgIdx + 1)}
                            style={{
                              width: "32px",
                              height: "32px",
                              borderRadius: "50%",
                              background: "var(--bg-surface-elevated)",
                              border: "1px solid var(--border-medium)",
                              color: "var(--text-primary)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer",
                            }}
                          >
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      )}
                    </div>

                    <div
                      ref={modalGalleryStripRef}
                      style={{
                        display: "flex",
                        gap: "0.75rem",
                        overflowX: "auto",
                        paddingBottom: "0.5rem",
                        scrollSnapType: "x proximity",
                      }}
                    >
                      {modalGallery.map((imgSrc, gIdx) => {
                        const isActive = gIdx === safeModalImgIdx;
                        return (
                          <button
                            key={`${imgSrc}-${gIdx}`}
                            type="button"
                            onClick={() => selectModalImage(gIdx)}
                            aria-label={`View image ${gIdx + 1} in main display`}
                            style={{
                              position: "relative",
                              flexShrink: 0,
                              width: "148px",
                              height: "102px",
                              borderRadius: "6px",
                              overflow: "hidden",
                              border: isActive ? "2px solid #e8651c" : "1px solid var(--border-subtle)",
                              padding: 0,
                              cursor: "pointer",
                              opacity: isActive ? 1 : 0.72,
                              transition: "all 0.2s ease",
                              scrollSnapAlign: "start",
                              background: "#111",
                            }}
                          >
                            <Image
                              src={imgSrc}
                              alt={`${selectedProject.title} photo ${gIdx + 1}`}
                              fill
                              style={{ objectFit: "cover" }}
                            />
                            <span
                              style={{
                                position: "absolute",
                                bottom: "4px",
                                right: "6px",
                                background: isActive ? "#e8651c" : "rgba(0,0,0,0.65)",
                                color: "#fff",
                                fontSize: "0.62rem",
                                padding: "1px 6px",
                                borderRadius: "999px",
                                fontWeight: 600,
                              }}
                            >
                              {gIdx + 1}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Project Walkthrough Videos (from Drive folder) */}
                {selectedProject.videos && selectedProject.videos.length > 0 ? (
                  <div style={{ marginBottom: "2.5rem" }}>
                    <h4 style={{ fontSize: "0.75rem", letterSpacing: "2px", textTransform: "uppercase", color: "#e8651c", marginBottom: "1rem", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <Play size={12} fill="#e8651c" /> Project Walkthrough Videos ({selectedProject.videos.length})
                    </h4>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
                      {selectedProject.videos.map((vid, vIdx) => (
                        <div
                          key={`${vid.src}-${vIdx}`}
                          style={{
                            background: "var(--bg-modal-card)",
                            border: "1px solid var(--border-subtle)",
                            borderRadius: "8px",
                            padding: "0.9rem",
                          }}
                        >
                          <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--text-primary)", display: "block", marginBottom: "0.6rem" }}>
                            {vid.title}
                          </span>
                          <video
                            controls
                            playsInline
                            preload="metadata"
                            style={{ width: "100%", maxHeight: "260px", borderRadius: "6px", background: "#000" }}
                          >
                            <source src={vid.src} type="video/mp4" />
                            Your browser does not support MP4 video playback.
                          </video>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : selectedProject.walkthroughVideo && (
                  <div style={{ marginBottom: "2.5rem", background: "var(--bg-modal-card)", padding: "1.5rem", borderRadius: "8px", border: "1px solid var(--border-subtle)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
                      <span style={{ fontSize: "0.72rem", letterSpacing: "2px", textTransform: "uppercase", color: "#e8651c", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <Play size={12} fill="#e8651c" /> PROJECT WALKTHROUGH REEL
                      </span>
                      {selectedProject.instaUrl && (
                        <a
                          href={selectedProject.instaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "var(--text-muted)", fontSize: "0.78rem", display: "inline-flex", alignItems: "center", gap: "5px", textDecoration: "none" }}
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

                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", borderTop: "1px solid var(--border-subtle)", paddingTop: "2rem" }}>
                  <ForgeButton href="/contact" variant="shimmer" onClick={() => setSelectedProject(null)}>
                    <span>ENQUIRE NOW →</span>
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
