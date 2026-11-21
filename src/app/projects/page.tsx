"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight, X, MapPin, Maximize2, Calendar, Layers, Check, Play, Film, Camera } from "lucide-react";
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
  },
];

const categories = ["All", "Residential", "Bungalow", "Commercial", "Villa"];

// Live media gallery items
interface MediaItem {
  id: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  title: string;
  category: "shoot1" | "shoot2" | "videos" | "site";
  aspect?: string;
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
  { id: "v-1", type: "video", src: "/drive-media/videos/20250910_120741.mp4", poster: "/drive-media/photos/1st-shoot/DSC05217.JPG", title: "Residence Walkthrough Reel 1", category: "videos" },
  { id: "v-2", type: "video", src: "/drive-media/videos/20250910_120910.mp4", poster: "/drive-media/photos/1st-shoot/DSC05221.JPG", title: "Joinery & Lighting Walkthrough", category: "videos" },
  { id: "v-3", type: "video", src: "/drive-media/videos/20250910_132452.mp4", poster: "/drive-media/photos/2nd-shoot/DSC07368.JPG", title: "Living & Kitchen Flow Tour", category: "videos" },
  { id: "v-4", type: "video", src: "/drive-media/videos/20250910_132427.mp4", poster: "/drive-media/photos/2nd-shoot/DSC07372.JPG", title: "Modular Architecture Tour", category: "videos" },
  { id: "v-5", type: "video", src: "/drive-media/videos/20250910_145950.mp4", poster: "/drive-media/photos/1st-shoot/DSC05235.JPG", title: "Dining & Fluted Paneling Tour", category: "videos" },
  { id: "v-6", type: "video", src: "/drive-media/videos/20250910_150824.mp4", poster: "/drive-media/photos/site-raw/20250910_150707.jpg", title: "Site Handover & Inspection Walk", category: "videos" },

  // Site Raw Photos
  { id: "st-1", type: "image", src: "/drive-media/photos/site-raw/20250910_150707.jpg", title: "Structural Framing & Conduits", category: "site" },
  { id: "st-2", type: "image", src: "/drive-media/photos/site-raw/20250910_150040.jpg", title: "Precision Modular Joinery Fitting", category: "site" },
  { id: "st-3", type: "image", src: "/drive-media/photos/site-raw/20250910_150228.jpg", title: "Acoustic Wall Substrate Assembly", category: "site" },
  { id: "st-4", type: "image", src: "/drive-media/photos/site-raw/20250910_150448.jpg", title: "False Ceiling Channel Alignment", category: "site" },
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Media gallery tab & lightbox
  const [mediaTab, setMediaTab] = useState<"all" | "shoot1" | "shoot2" | "videos" | "site">("all");
  const [lightboxItem, setLightboxItem] = useState<MediaItem | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? allProjects
      : allProjects.filter((p) => p.category === activeCategory);

  const filteredMedia =
    mediaTab === "all"
      ? liveMediaItems
      : liveMediaItems.filter((m) => m.category === mediaTab);

  return (
    <main style={{ overflowX: "hidden" }}>
      {/* ═══════════════ PAGE HERO ═══════════════ */}
      <PageHero
        tag="[ Selected Works & Portfolio ]"
        title={
          <>
            Curated Spaces of <span style={{ fontStyle: "italic", color: "#e8651c" }}>Distinction</span>
          </>
        }
        subtitle="Explore our portfolio of bespoke private residences, luxury bungalows, and refined commercial architecture across Pune's premier addresses."
        bgImage="/drive-media/photos/1st-shoot/DSC05217.JPG"
        primaryCta={{ label: "BOOK A CONSULTATION", href: "/contact" }}
        secondaryCta={{ label: "EXPLORE SERVICES", href: "/services" }}
      />

      {/* ═══════════════ MARQUEE ═══════════════ */}
      <MarqueeTicker text="Bespoke Architecture ✦ Luxury Residences ✦ Executive Suites ✦ Private Bungalows ✦ Turnkey Quality ✦ Erandwane Flagship ✦" />

      {/* ═══════════════ FILTER TABS & PROJECTS ═══════════════ */}
      <section style={{ padding: "7rem 8%", background: "#faf9f6" }}>
        {/* Header and Filter Pills */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4rem", flexWrap: "wrap", gap: "2rem" }}>
          <div>
            <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "0.5rem" }}>
              [ Architectural Catalog ]
            </span>
            <h2 className="serif" style={{ fontSize: "clamp(2.2rem, 3.5vw, 3.2rem)", fontWeight: 400, color: "#111" }}>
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
                style={{ cursor: "pointer", background: "#fff", borderColor: "rgba(0,0,0,0.08)", padding: "1.2rem", borderRadius: "4px" }}
              >
                <div style={{ position: "relative", height: "420px", overflow: "hidden", marginBottom: "1.5rem", borderRadius: "3px" }}>
                  <div className="forge-card-img" style={{ width: "100%", height: "100%", position: "relative" }}>
                    <ParallaxImg src={p.img} alt={p.title} speed={0.06} />
                  </div>
                  <span style={{ position: "absolute", top: "1.2rem", left: "1.2rem", background: "#e8651c", color: "#fff", fontSize: "0.65rem", letterSpacing: "2px", textTransform: "uppercase", padding: "0.4rem 1rem", zIndex: 3, fontWeight: 600 }}>
                    {p.category}
                  </span>
                  <div style={{ position: "absolute", bottom: "1.2rem", right: "1.2rem", background: "rgba(13,13,13,0.85)", color: "#fff", padding: "0.5rem 1rem", fontSize: "0.72rem", letterSpacing: "1px", textTransform: "uppercase", zIndex: 3, display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span>VIEW DETAILS</span> <Maximize2 size={13} />
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <h3 className="serif" style={{ fontSize: "1.6rem", fontWeight: 400, marginBottom: "0.3rem", color: "#111" }}>
                      {p.title}
                    </h3>
                    <p style={{ fontSize: "0.82rem", color: "#888", letterSpacing: "0.8px" }}>
                      {p.location} &nbsp;·&nbsp; {p.area}
                    </p>
                    <p style={{ color: "#666", fontSize: "0.9rem", marginTop: "0.75rem", lineHeight: 1.6, maxWidth: "380px" }}>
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

      {/* ═══════════════ REAL PHOTOSHOOT & WALKTHROUGH MEDIA GALLERY ═══════════════ */}
      <section style={{ padding: "8rem 8%", background: "#111", color: "#fff" }}>
        <div className="site-max-width">
          <Reveal>
            <div style={{ textAlign: "center", maxWidth: "750px", margin: "0 auto 3.5rem" }}>
              <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "0.8rem", fontWeight: 600 }}>
                [ Direct Site Archives ]
              </span>
              <h2 className="serif" style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", fontWeight: 400, marginBottom: "1rem" }}>
                Real Shoot Archives &amp; Walkthroughs
              </h2>
              <p style={{ color: "#aaa", fontSize: "1rem", lineHeight: 1.8 }}>
                Authentic camera captures and raw on-site video walkthroughs from our latest luxury residential handovers across Pune. Touch to view full-scale.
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
                    background: "#181818",
                    borderColor: "rgba(255,255,255,0.08)",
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

      {/* ═══════════════ LIGHTBOX MODAL ═══════════════ */}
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
      <section style={{ padding: "8rem 8%", background: "#fff", textAlign: "center" }}>
        <Reveal>
          <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1.5rem", fontWeight: 600 }}>
            [ Client Spotlight ]
          </span>
          <p className="serif" style={{ fontSize: "clamp(1.8rem, 3.2vw, 2.8rem)", maxWidth: "860px", margin: "0 auto 2.5rem", lineHeight: 1.4, color: "#111" }}>
            "Vivid Interiors transformed our Model Colony duplex into an architectural masterpiece. The level of joinery detail and the lighting composition exceeds the finest luxury hotels we have visited."
          </p>
          <span style={{ fontSize: "0.85rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "#555", fontWeight: 600 }}>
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
                  <span style={{ background: "#e8651c", color: "#fff", fontSize: "0.68rem", letterSpacing: "2px", textTransform: "uppercase", padding: "0.4rem 1rem", display: "inline-block", marginBottom: "0.8rem", fontWeight: 600 }}>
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
