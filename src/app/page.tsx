"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, ChevronDown, ArrowUpRight, Compass, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";
import {
  ForgeButton,
  ForgeTextReveal,
  LetterRoll,
  MarqueeTicker,
  Reveal,
  ParallaxImg,
  AnimatedNumber,
} from "@/components/SharedUI";
import HeroVideoPlayer from "@/components/HeroVideoPlayer";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import LiveSiteTestimonials from "@/components/LiveSiteTestimonials";
import InstagramFeed from "@/components/InstagramFeed";
import GoogleMapEmbed from "@/components/GoogleMapEmbed";
import { featuredHomeProjects } from "@/data/projects";

const liveServices = [
  {
    num: "01",
    title: "Residential Interior Design",
    desc: "Bespoke apartment interiors (2BHK, 3BHK & Duplexes), luxury villas, bungalows, terrace gardens & landscape design, dining suites, and complete home renovations across Pune.",
    href: "/residential-interior-design-in-pune",
  },
  {
    num: "02",
    title: "Commercial Interior Design",
    desc: "Corporate office spaces, retail & showroom interiors, restaurants, cafes, healthcare clinics, and modern business workspaces.",
    href: "/commercial-interior-design-in-pune",
  },
  {
    num: "03",
    title: "Turnkey Interior Solutions",
    desc: "End-to-end design & execution, curated material procurement, civil alterations, Electrical & Plumbing Coordination (MEP), and white-glove handover.",
    href: "/turnkey-interior-solutions-in-pune",
  },
  {
    num: "04",
    title: "Modular Kitchen & Furniture Design",
    desc: "Precision German hardware modular kitchens, floor-to-ceiling wardrobes, custom modular furniture, TV consoles, and bespoke cabinets.",
    href: "/modular-kitchen-furniture-in-pune",
  },
  {
    num: "05",
    title: "Architectural & 3D Visualization",
    desc: "Comprehensive architectural space planning, 2D working drawings, 4K photorealistic 3D interior renders, and virtual walkthroughs.",
    href: "/architectural-3d-visualization-in-pune",
  },
  {
    num: "06",
    title: "Lighting & Ceiling Design",
    desc: "Minimalist false ceiling designs, POP & gypsum ceilings, architectural cove illumination, magnetic tracks, and acoustic solutions.",
    href: "/lighting-ceiling-design-in-pune",
  },
];

const liveProcessSteps = [
  {
    step: "01",
    title: "Initial Consultation",
    desc: "We begin by conducting an initial consultation to understand your requirements, vision, preferences, lifestyle cadence, and budget.",
  },
  {
    step: "02",
    title: "Project Assessment & Space Analysis",
    desc: "The design team conducts a thorough on-site assessment, taking milimetric measurements, photographs, and analyzing structural drawings.",
  },
  {
    step: "03",
    title: "Design Concept Development",
    desc: "Based on your preferences, we develop customized concept schemes, color palettes, materials selection, and cohesive design layouts.",
  },
  {
    step: "04",
    title: "Design Presentation & Approval",
    desc: "We present photorealistic 3D renderings, sketches, theme layouts, and physical material samples with transparent BOQ approvals.",
  },
  {
    step: "05",
    title: "Project Timeline & Execution",
    desc: "We manage turnkey procurement and factory-precision joinery, coordinating vendors and contractors to ensure seamless on-schedule delivery.",
  },
];

const homeFaqs = [
  {
    q: "Do you manage the entire renovation turnkey under one roof?",
    a: "Yes. VIVID INTERIORS is an Architectural, Interior, and Contracting company. We handle everything from concept design, working drawings, and 3D visualization through civil demolition, masonry, electrical, plumbing, factory joinery, procurement, and final styling.",
  },
  {
    q: "What is your pricing policy and billing transparency?",
    a: "We believe in absolute transparency. Unlike conventional market practices, our studio operates on a zero-kickback policy with vendors, and provides itemized BOQs (Bill of Quantities) with clearly outlined milestones so there are zero surprise escalations.",
  },
  {
    q: "Where is your studio located and can we visit completed sites?",
    a: "Our studio is located at Nal Stop Chowk, Karve Road, Erandwane, Pune. Before signing, we welcome prospective clients to visit our completed site handovers across Pune to inspect our carpentry, veneer polishing, and marble bookmatching firsthand.",
  },
  {
    q: "How long does a typical residential project take?",
    a: "Depending on scope, a typical 3BHK or luxury bungalow renovation spans 90 to 140 working days from drawing sign-off to handover.",
  },
];

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroBgY = useTransform(heroScroll, [0, 1], ["0%", "25%"]);
  const heroScale = useTransform(heroScroll, [0, 1], [1, 1.15]);
  const heroTextY = useTransform(heroScroll, [0, 1], ["0%", "75%"]);
  const heroOpacity = useTransform(heroScroll, [0, 0.75], [1, 0]);

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main style={{ overflowX: "hidden" }}>
      {/* ═══════════════ HERO (DUAL VIDEO PLAYER) ═══════════════ */}
      <section ref={heroRef} className="hero" style={{ justifyContent: "flex-start", alignItems: "center", paddingLeft: "8%" }}>
        <motion.div className="hero-bg" style={{ y: heroBgY, scale: heroScale }}>
          <HeroVideoPlayer poster="/drive-media/photos/1st-shoot/DSC05217.JPG" />
        </motion.div>

        <motion.div
          style={{
            y: heroTextY,
            opacity: heroOpacity,
            position: "relative",
            zIndex: 5,
            maxWidth: "760px",
            paddingTop: "5rem",
            filter: "drop-shadow(0 2px 14px rgba(0,0,0,0.7))",
          }}
        >
          <ForgeTextReveal delay={0.15}>
            <h1 className="serif" style={{ fontSize: "clamp(3rem, 6.5vw, 6.2rem)", lineHeight: 1.05, marginBottom: "1.6rem", fontWeight: 400, color: "#fff" }}>
              Your Space,<br /><span style={{ fontStyle: "italic", color: "#e8651c" }}>Your Signature</span> Style
            </h1>
          </ForgeTextReveal>

          <ForgeTextReveal delay={0.35}>
            <p style={{ fontSize: "1.08rem", lineHeight: 1.85, marginBottom: "3rem", color: "#eee", maxWidth: "560px" }}>
              Located in Pune since 2018. We curate spatial ideas driven by design excellence, service efficiency, responsiveness, and turnkey execution.
            </p>
          </ForgeTextReveal>

          <ForgeTextReveal delay={0.5}>
            <div style={{ display: "flex", gap: "1.2rem", flexWrap: "wrap", alignItems: "center" }}>
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.dispatchEvent(new CustomEvent("open-consultation"));
                  }
                }}
                className="forge-shimmer-btn"
                style={{ padding: "1rem 2rem", fontSize: "0.8rem", cursor: "pointer" }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                  <LetterRoll text="REQUEST A CALL" />
                  <ArrowRight size={15} />
                </span>
              </button>
              <ForgeButton href="/projects" variant="dark">
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                  <LetterRoll text="EXPLORE OUR WORK" />
                  <ArrowUpRight size={14} />
                </span>
              </ForgeButton>
              <ForgeButton href="/contact" variant="ghost">
                <LetterRoll text="GET QUOTATION" />
              </ForgeButton>
            </div>
          </ForgeTextReveal>
        </motion.div>
      </section>

      {/* ═══════════════ MARQUEE TICKER ═══════════════ */}
      <MarqueeTicker text="Architectural Services ✦ Turnkey Contracting ✦ Residential Interiors ✦ Commercial Workplaces ✦ 3D Visualization ✦ Pune Since 2018 ✦" />

      {/* ═══════════════ PHILOSOPHY SECTION (LIVE SITE CONTENT) ═══════════════ */}
      <section className="responsive-section" style={{ background: "var(--bg-page, #faf9f6)" }}>
        <div className="responsive-two-col site-max-width">
          <div>
            <Reveal direction="left">
              <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1.2rem", fontWeight: 600 }}>
                [ About Our Design Philosophy ]
              </span>
              <h2 className="serif" style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", lineHeight: 1.1, marginBottom: "2rem", fontWeight: 400, color: "var(--text-primary, #111)" }}>
                Your Dream, Our Vision<br /><em>&amp; Expertise</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p style={{ lineHeight: 1.9, color: "var(--text-secondary, #444)", marginBottom: "1.4rem", fontSize: "1.05rem" }}>
                <strong>VIVID INTERIORS</strong> is an Architectural, Interior, and Contracting company located in <strong>Pune since 2018</strong>. We are committed to steadily curating spatial ideas that meet the demands of the ever-evolving AEC industry with design deliverables that are not only aesthetically pleasing, but also satisfy client requirements.
              </p>
              <p style={{ lineHeight: 1.9, color: "var(--text-muted, #666)", marginBottom: "1.4rem", fontSize: "0.98rem" }}>
                We at Vivid Interiors are driven by the ethos of <em>Design Excellence, Service Efficiency, Responsiveness,</em> and a strong commitment towards all projects and scales undertaken by us. Our goal is always to create designs tailored to our clients&apos; unique personal styles and practical needs.
              </p>
              <p style={{ lineHeight: 1.9, color: "var(--text-muted, #666)", marginBottom: "2.8rem", fontSize: "0.95rem" }}>
                We optimize available resources to design buildings and interiors that are driven not only by beauty of form but value in function — specializing in residential, commercial, and industrial turnkey execution across Pune and Maharashtra.
              </p>
              <div style={{ display: "flex", gap: "1.2rem", flexWrap: "wrap", alignItems: "center" }}>
                <ForgeButton href="/about" variant="dark">
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                    <LetterRoll text="DISCOVER OUR STORY" />
                    <ArrowUpRight size={15} />
                  </span>
                </ForgeButton>
                <ForgeButton href="/contact" variant="dark" style={{ background: "transparent", color: "var(--text-primary)", border: "1px solid var(--border-medium)" }}>
                  <LetterRoll text="GET QUOTATION" />
                </ForgeButton>
              </div>
            </Reveal>
          </div>
          <Reveal direction="right">
            <div style={{ position: "relative", height: "620px", borderRadius: "8px", overflow: "hidden", boxShadow: "0 25px 50px -15px rgba(0,0,0,0.15)" }}>
              <ParallaxImg src="/images/home/bedroom-design.jpg" alt="Luxury Bedroom Design by Vivid Interiors" speed={0.12} />
              <div
                style={{
                  position: "absolute",
                  bottom: "24px",
                  left: "24px",
                  right: "24px",
                  padding: "1.4rem 1.8rem",
                  background: "rgba(15,15,15,0.88)",
                  backdropFilter: "blur(12px)",
                  borderRadius: "6px",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "#fff",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
                  <Sparkles size={14} color="#e8651c" />
                  <span style={{ fontSize: "0.68rem", letterSpacing: "2px", textTransform: "uppercase", color: "#e8651c", fontWeight: 600 }}>
                    Pune Flagship Studio
                  </span>
                </div>
                <p style={{ fontSize: "0.85rem", margin: 0, color: "#ccc", lineHeight: 1.6 }}>
                  Serving Kothrud, Erandwane, Model Colony, Baner, Wakad, and Greater Pune with direct architect oversight and zero vendor commissions.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════ ELEVATE YOUR INTERIORS (SERVICES) ═══════════════ */}
      <section className="responsive-section" style={{ background: "#0d0d0d" }} id="services">
        <Reveal>
          <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1rem", textAlign: "center", fontWeight: 600 }}>
            [ Elevate Your Interiors ]
          </span>
          <h2 className="serif" style={{ fontSize: "clamp(2.5rem, 4vw, 4rem)", color: "#fff", textAlign: "center", marginBottom: "1.2rem", fontWeight: 400 }}>
            Designing Interiors That Leave a Lasting Impression
          </h2>
          <p style={{ color: "#888", textAlign: "center", maxWidth: "620px", margin: "0 auto 5rem", fontSize: "1rem", lineHeight: 1.7 }}>
            Comprehensive architectural and interior capabilities delivered with uncompromising precision and high-spec materials.
          </p>
        </Reveal>
        <div className="responsive-cards-grid">
          {liveServices.map((s, i) => (
            <Link
              key={i}
              href={s.href}
              style={{ textDecoration: "none", color: "inherit", display: "block" }}
            >
              <motion.div
                className="forge-card"
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.43, 0.195, 0.02, 1] as any }}
                style={{ padding: "2.8rem 2.2rem", borderRadius: "8px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
              >
                <div>
                  <span style={{ fontSize: "0.72rem", letterSpacing: "2.5px", color: "#e8651c", display: "block", marginBottom: "1.5rem", fontWeight: 600 }}>
                    {s.num}
                  </span>
                  <h3 className="serif" style={{ fontSize: "1.5rem", color: "#fff", marginBottom: "0.9rem", fontWeight: 400, lineHeight: 1.25 }}>
                    {s.title}
                  </h3>
                  <p style={{ color: "#aaa", lineHeight: 1.8, fontSize: "0.92rem", margin: 0 }}>
                    {s.desc}
                  </p>
                </div>
                <div style={{ marginTop: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ width: "32px", height: "1px", background: "#e8651c" }} />
                  <span style={{ color: "#e8651c", fontSize: "0.75rem", letterSpacing: "1.5px", textTransform: "uppercase", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    <span>EXPLORE</span>
                    <span>→</span>
                  </span>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "4.5rem" }}>
          <ForgeButton href="/services" variant="shimmer">
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
              <LetterRoll text="EXPLORE ALL SERVICES" />
              <ArrowRight size={15} />
            </span>
          </ForgeButton>
        </div>
      </section>

      {/* ═══════════════ BEFORE & AFTER TRANSFORMATIONS (B&W TO COLOUR HOVER) ═══════════════ */}
      <BeforeAfterSection />

      {/* ═══════════════ FEATURED PROJECTS ═══════════════ */}
      <section className="responsive-section" style={{ background: "var(--bg-primary, #f5f4ef)" }} id="portfolio">
        <Reveal>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "4rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "0.8rem", fontWeight: 600 }}>
                [ Selected Portfolio ]
              </span>
              <h2 className="serif" style={{ fontSize: "clamp(2.5rem, 4vw, 4rem)", fontWeight: 400, lineHeight: 1.1, color: "var(--text-primary, #111)" }}>
                Designing the Extraordinary, Project by Project
              </h2>
            </div>
            <ForgeButton href="/projects" variant="dark" style={{ alignSelf: "flex-end" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                <LetterRoll text="VIEW ALL PROJECTS" />
                <ArrowUpRight size={14} />
              </span>
            </ForgeButton>
          </div>
        </Reveal>
        <div className="responsive-cards-grid">
          {featuredHomeProjects.map((p, i) => (
            <motion.div
              key={p.id}
              className="forge-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, delay: i * 0.12, ease: [0.43, 0.195, 0.02, 1] as any }}
              style={{ borderRadius: "6px", padding: "1.2rem", background: "var(--bg-card, #fff)", borderColor: "var(--border-subtle, rgba(0,0,0,0.08))" }}
            >
              <Link href={`/projects?project=${p.id}`} style={{ textDecoration: "none", color: "inherit", display: "block" }}>
                <div style={{ position: "relative", height: i === 1 ? "460px" : "400px", overflow: "hidden", marginBottom: "1.4rem", borderRadius: "4px" }}>
                  <div className="forge-card-img" style={{ width: "100%", height: "100%", position: "relative" }}>
                    <ParallaxImg src={p.img} alt={`${p.title} — ${p.spaceFocus}`} speed={0.08} />
                  </div>
                  <span style={{ position: "absolute", top: "1.2rem", left: "1.2rem", background: "#e8651c", color: "#fff", fontSize: "0.65rem", letterSpacing: "2px", textTransform: "uppercase", padding: "0.4rem 0.95rem", zIndex: 3, fontWeight: 600 }}>
                    {p.tag}
                  </span>
                  <span style={{ position: "absolute", top: "1.2rem", right: "1.2rem", background: "rgba(15,15,15,0.82)", backdropFilter: "blur(8px)", color: "#fff", fontSize: "0.65rem", letterSpacing: "2px", textTransform: "uppercase", padding: "0.4rem 0.8rem", zIndex: 3, fontWeight: 600, border: "1px solid rgba(255,255,255,0.18)" }}>
                    Project {p.projectCode}
                  </span>
                </div>
                <div style={{ padding: "0 0.5rem 0.5rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem" }}>
                    <div>
                      <span style={{ fontSize: "0.68rem", letterSpacing: "1.8px", textTransform: "uppercase", color: "#e8651c", fontWeight: 600, display: "block", marginBottom: "0.3rem" }}>
                        {p.spaceFocus} · {p.year}
                      </span>
                      <h3 className="serif" style={{ fontSize: "1.5rem", fontWeight: 400, marginBottom: "0.3rem", color: "var(--text-primary, inherit)" }}>{p.title}</h3>
                      <p style={{ fontSize: "0.82rem", color: "var(--text-muted, #888)", letterSpacing: "0.6px", marginBottom: "0.6rem" }}>{p.location} · {p.compactArea}</p>
                    </div>
                    <ArrowUpRight size={20} style={{ color: "#e8651c", marginTop: "0.3rem", flexShrink: 0 }} />
                  </div>
                  <p style={{ fontSize: "0.84rem", color: "var(--text-secondary, #555)", lineHeight: 1.55, marginBottom: "0.8rem" }}>
                    {p.tagline}
                  </p>
                  <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}>
                    {p.materials.slice(0, 2).map((mat) => (
                      <span
                        key={mat}
                        style={{
                          fontSize: "0.68rem",
                          padding: "0.24rem 0.65rem",
                          borderRadius: "999px",
                          background: "var(--bg-surface, rgba(0,0,0,0.03))",
                          border: "1px solid var(--border-subtle, rgba(0,0,0,0.08))",
                          color: "var(--text-secondary, #555)",
                        }}
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════ LIVE SITE COUNTERS & STATS ═══════════════ */}
      <section className="responsive-section" style={{ background: "var(--bg-page, #faf9f6)", borderTop: "1px solid var(--border-subtle, rgba(0,0,0,0.06))", borderBottom: "1px solid var(--border-subtle, rgba(0,0,0,0.06))" }}>
        <div className="responsive-compact-grid" style={{ textAlign: "center" }}>
          {[
            { num: 195, suffix: "+", label: "Trusted by Clients" },
            { num: 195, suffix: "+", label: "Projects Completed" },
            { num: 480, suffix: "k+", label: "Square Feet Delivered" },
            { num: 2018, suffix: "", label: "Founded in Pune" },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <div className="serif" style={{ fontSize: "4.5rem", fontWeight: 400, lineHeight: 1, color: "#e8651c" }}>
                <AnimatedNumber target={s.num} />{s.suffix}
              </div>
              <p style={{ fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "2.5px", color: "var(--text-muted, #888)", marginTop: "1rem", fontWeight: 600 }}>
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════ FULL-WIDTH PARALLAX BANNER (EXPENSIVE VILLA) ═══════════════ */}
      <section style={{ position: "relative", height: "72vh", overflow: "hidden" }}>
        <ParallaxImg src="/images/home/expensive-villa-banner.jpg" alt="Expensive Villa Architecture by Vivid Interiors" speed={0.2} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(10,10,10,0.68), rgba(10,10,10,0.78))", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", textAlign: "center", padding: "2rem" }}>
          <Reveal>
            <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1rem", fontWeight: 600 }}>
              [ Expensive Villa Architecture ]
            </span>
            <p className="serif" style={{ fontSize: "clamp(2rem, 4vw, 3.6rem)", color: "#fff", fontStyle: "italic", maxWidth: "820px", lineHeight: 1.22, marginBottom: "1.1rem", fontWeight: 400 }}>
              &ldquo;Expensive Villa Living — Double-Height Volumes, Bookmatched Marble &amp; Bespoke Estate Craftsmanship.&rdquo;
            </p>
            <p style={{ fontSize: "0.95rem", color: "rgba(255,255,255,0.82)", maxWidth: "640px", margin: "0 auto 2.1rem", lineHeight: 1.65 }}>
              Architectural turnkey execution for luxury villas, bungalows, and private estates across Koregaon Park, Model Colony, Baner, and Kothrud.
            </p>
            <ForgeButton href="/contact" variant="shimmer">
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                <LetterRoll text="COMMISSION YOUR VILLA IN PUNE" />
                <ArrowRight size={15} />
              </span>
            </ForgeButton>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════ OUR 5-STEP PROCESS (FROM LIVE SITE) ═══════════════ */}
      <section className="responsive-section" style={{ background: "var(--bg-page-alt, #fff)" }}>
        <Reveal>
          <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1rem", textAlign: "center", fontWeight: 600 }}>
            [ How We Work ]
          </span>
          <h2 className="serif" style={{ fontSize: "clamp(2.5rem, 4vw, 4rem)", color: "var(--text-primary, #111)", textAlign: "center", marginBottom: "1.2rem", fontWeight: 400 }}>
            Our 5-Step Execution Process
          </h2>
          <p style={{ color: "var(--text-secondary, #666)", textAlign: "center", maxWidth: "660px", margin: "0 auto 5rem", fontSize: "1rem", lineHeight: 1.8 }}>
            In a typical project timeline, we start with understanding your lifestyle requirements and manage every milestone through procurement, precision fabrication, and final handover.
          </p>
        </Reveal>
        <div className="responsive-compact-grid">
          {liveProcessSteps.map((item, idx) => (
            <motion.div
              key={idx}
              className="forge-card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              style={{ padding: "2.5rem 1.8rem", background: "var(--bg-surface, #faf9f6)", borderRadius: "6px", borderColor: "var(--border-subtle, rgba(0,0,0,0.06))" }}
            >
              <span className="serif" style={{ fontSize: "2.8rem", color: "#e8651c", opacity: 0.45, display: "block", marginBottom: "1rem", lineHeight: 1, fontWeight: 300 }}>
                {item.step}
              </span>
              <h3 className="serif" style={{ fontSize: "1.35rem", marginBottom: "0.85rem", color: "var(--text-primary, #111)", fontWeight: 400, lineHeight: 1.3 }}>
                {item.title}
              </h3>
              <p style={{ color: "var(--text-secondary, #666)", lineHeight: 1.7, fontSize: "0.9rem" }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: "4.5rem", display: "flex", justifyContent: "center", gap: "1.2rem", flexWrap: "wrap" }}>
          <ForgeButton href="/how-it-work" variant="shimmer">
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
              <LetterRoll text="EXPLORE 26-STEP EXECUTION SCHEDULE" />
              <ArrowRight size={15} />
            </span>
          </ForgeButton>
          <ForgeButton href="/contact" variant="dark" style={{ background: "transparent", color: "var(--text-primary)", border: "1px solid var(--border-medium)" }}>
            <LetterRoll text="REGISTER YOUR PROJECT" />
          </ForgeButton>
        </div>
      </section>

      {/* ═══════════════ VERIFIED GOOGLE CLIENT REVIEWS (FROM LIVE SITE) ═══════════════ */}
      <LiveSiteTestimonials />

      {/* ═══════════════ FOLLOW US ON INSTAGRAM (FROM LIVE SITE) ═══════════════ */}
      <InstagramFeed />

      {/* ═══════════════ GOOGLE MAP EMBED (FROM LIVE SITE) ═══════════════ */}
      <GoogleMapEmbed
        title="Visit Vivid Interiors Pune Atelier"
        subtitle="Conveniently situated at Nal Stop Chowk, Karve Road, Erandwane — experience our full-scale living mockups, stone slabs, and veneer libraries in person."
      />

      {/* ═══════════════ FAQ ═══════════════ */}
      <section className="responsive-section" style={{ background: "var(--bg-page, #faf9f6)" }}>
        <div className="responsive-equal-two-col site-max-width">
          <Reveal direction="left">
            <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1rem", fontWeight: 600 }}>
              [ Frequently Asked Questions ]
            </span>
            <h2 className="serif" style={{ fontSize: "clamp(2rem, 3vw, 3.5rem)", fontWeight: 400, lineHeight: 1.1, marginBottom: "2rem", color: "var(--text-primary, #111)" }}>
              Have Questions?<br />We Are Here to Guide You.
            </h2>
            <p style={{ color: "var(--text-muted, #777)", lineHeight: 1.8, marginBottom: "2.5rem" }}>
              Every successful interior journey begins with clarity and confidence. Read through our common inquiries or talk directly to our senior architect.
            </p>
            <ForgeButton href="/contact" variant="dark">
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                <LetterRoll text="TALK TO SENIOR ARCHITECT" />
                <ArrowUpRight size={14} />
              </span>
            </ForgeButton>
          </Reveal>
          <div>
            {homeFaqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                style={{ borderBottom: "1px solid var(--border-subtle, rgba(0,0,0,0.1))" }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5rem 0", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
                >
                  <span className="serif" style={{ fontSize: "1.2rem", fontWeight: 400, color: "var(--text-primary, #111)" }}>
                    {faq.q}
                  </span>
                  <motion.div animate={{ rotate: openFaq === idx ? 180 : 0 }} transition={{ duration: 0.3 }}>
                    <ChevronDown size={20} color="#e8651c" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      style={{ overflow: "hidden", color: "var(--text-secondary, #666)", fontSize: "0.95rem", lineHeight: 1.8, paddingBottom: "1.5rem" }}
                    >
                      {faq.a}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
