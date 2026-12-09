"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight, CheckCircle2, ChevronDown, Calculator, ShieldCheck, Clock, Sparkles } from "lucide-react";
import { PageHero, Reveal, ParallaxImg, MarqueeTicker, ForgeButton, LetterRoll } from "@/components/SharedUI";

interface ServiceItem {
  num: string;
  title: string;
  tagline: string;
  img: string;
  desc: string;
  deliverables: string[];
  duration: string;
  href: string;
}

const servicesList: ServiceItem[] = [
  {
    num: "01",
    title: "Residential Interior Design",
    tagline: "Tailored 2BHK & 3BHK apartments, private villas, bespoke dining spaces, and complete home renovations.",
    img: "/drive-media/photos/1st-shoot/DSC05217.JPG",
    desc: "We approach each residence as a singular work of art. By understanding the cadence of your daily life, natural daylight cycles, and entertaining habits, we sculpt harmonious spaces with tailored millwork, noble stones, and timeless furnishings.",
    deliverables: [
      "Curated Apartment Interiors (2BHK, 3BHK & Duplexes)",
      "Luxury Villa & Private Bungalow Architecture",
      "Bespoke Dining & Family Lounge Styling",
      "Master Bedroom Suites & Walk-in Wardrobes",
      "Terrace Garden, Residential Landscape & Outdoor Spaces",
      "Structural Remodeling & Complete Home Upgrades",
    ],
    duration: "75 – 120 Days",
    href: "/residential-interior-design-in-pune",
  },
  {
    num: "02",
    title: "Commercial Interior Design",
    tagline: "High-performance office environments, retail boutiques, clinics, and educational academies.",
    img: "/drive-media/photos/1st-shoot/DSC05235.JPG",
    desc: "From private equity offices and boutique law chambers to luxury retail flagships, we craft spaces that balance productivity, acoustic privacy, compliance, and commanding brand presence.",
    deliverables: [
      "Corporate Office Interiors & Executive Boardrooms",
      "Retail & Luxury Showroom Interiors",
      "Restaurant & Cafe Experiential Design",
      "Clinic & Healthcare Infrastructure",
      "Educational Institution & Business Workspace Design",
    ],
    duration: "45 – 90 Days",
    href: "/commercial-interior-design-in-pune",
  },
  {
    num: "03",
    title: "Turnkey Interior Solutions",
    tagline: "Single-point studio accountability from demolition to final handover.",
    img: "/drive-media/photos/2nd-shoot/DSC07368.JPG",
    desc: "Never juggle multiple independent contractors again. Our site engineers, architects, and quality supervisors manage civil work, plumbing, HVAC, electrical, and carpentry under unified studio oversight.",
    deliverables: [
      "Complete Design & Turnkey Execution",
      "Curated Material Procurement (Marine Ply, Marble, Hardware)",
      "Civil & Interior Alterations Work",
      "Electrical & Plumbing Coordination (MEP)",
      "Rigorous Site Supervision & Final White-Glove Handover",
    ],
    duration: "60 – 120 Days",
    href: "/turnkey-interior-solutions-in-pune",
  },
  {
    num: "04",
    title: "Modular Kitchen & Furniture Design",
    tagline: "Precision German hardware married to handcrafted Italian aesthetics.",
    img: "/drive-media/photos/2nd-shoot/DSC07372.JPG",
    desc: "The kitchen is the culinary heart of the home. We build bespoke modular systems featuring quartzite waterfall islands, anti-fingerprint surfaces, concealed pantries, and walk-in wardrobe suites.",
    deliverables: [
      "Modular Kitchen Design & Waterfall Islands",
      "Custom Floor-to-Ceiling Wardrobes & Walk-ins",
      "Modular Furniture & Floating TV Units",
      "Concealed Foyer Storage & Custom Cabinets",
    ],
    duration: "25 – 40 Days",
    href: "/modular-kitchen-furniture-in-pune",
  },
  {
    num: "05",
    title: "Architectural & 3D Visualization",
    tagline: "Step inside your home with hyper-realistic realism before construction starts.",
    img: "/drive-media/photos/1st-shoot/DSC05218.JPG",
    desc: "We eliminate guesswork. Our state-of-the-art 3D studio generates photorealistic renders matching exact sunlight angles, custom furniture proportions, and real stone slabs.",
    deliverables: [
      "Architectural Planning & Vastu Orientations",
      "Interior Space Planning & Ergonomic Circulation",
      "2D Dimensioned Civil & Carpenter Layouts",
      "Photorealistic 4K 3D Interior Rendering",
      "3D Virtual Walkthroughs & Technical Schematics",
    ],
    duration: "10 – 20 Days",
    href: "/architectural-3d-visualization-in-pune",
  },
  {
    num: "06",
    title: "Lighting & Ceiling Design",
    tagline: "Sculpting the invisible: mood lighting scenes and acoustic serenity.",
    img: "/drive-media/photos/1st-shoot/DSC05231.JPG",
    desc: "Lighting can transform a room from cold to sublime. We design multi-layered illumination plans combining architectural cove uplights, magnetic track spotlights, and warm decorative pendants.",
    deliverables: [
      "False Ceiling Design (Perimeter drops, Floating islands)",
      "POP & Saint-Gobain Certified Gypsum Ceilings",
      "Decorative Chandeliers & Bedside Pendants",
      "Architectural Low-Glare Magnetic Track Lighting",
      "Acoustic Ceiling Solutions for Cinema & Boardrooms",
    ],
    duration: "15 – 30 Days",
    href: "/lighting-ceiling-design-in-pune",
  },
];

const serviceFaqs = [
  {
    q: "How does your Turnkey Execution differ from hiring contractors directly?",
    a: "When you hire separate contractors, you face finger-pointing between carpenters, electricians, and painters when issues arise. With Vivid Turnkey, we take 100% legal, financial, and craftsmanship accountability. We provide a guaranteed handover date and transparent fixed pricing.",
  },
  {
    q: "Can I customize the material finishes after 3D approvals?",
    a: "Yes. Before procurement begins, you visit our material atelier to physically touch the physical stone slabs, wood veneer flutes, and fabric swatches that appeared in your 3D renders.",
  },
];

export default function ServicesPage() {
  const [activeService, setActiveService] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  // Estimator state
  const [propType, setPropType] = useState("3bhk");
  const [tier, setTier] = useState("signature");

  const estimateMap: Record<string, Record<string, { time: string; scope: string }>> = {
    "2bhk": {
      essential: { time: "75–90 Days", scope: "Complete interior overhaul, modular kitchen, 2 wardrobes, false ceiling & ambient lighting." },
      signature: { time: "90–110 Days", scope: "Full architectural renovation, Italian marble accents, bespoke millwork, smart home lighting." },
      bespoke: { time: "110–130 Days", scope: "High-end bespoke finishes, imported quartzite island, walk-in glass wardrobes, custom furniture." },
    },
    "3bhk": {
      essential: { time: "90–110 Days", scope: "Turnkey interiors, modular kitchen with appliances, 3 wardrobe suites, complete electrical redesign." },
      signature: { time: "110–135 Days", scope: "Comprehensive architectural remodel, Calacatta marble, fluted walnut walls, customized designer furniture." },
      bespoke: { time: "135–160 Days", scope: "Ultra-luxury bespoke fit-out, VR design twin, imported European stone, acoustic master suite." },
    },
    "4bhk": {
      essential: { time: "110–130 Days", scope: "Extensive space planning, full turnkey execution, 4 bedroom suites, living dining architecture." },
      signature: { time: "130–160 Days", scope: "Double-height features, designer bar counter, smart lighting scenes, acoustic home theater." },
      bespoke: { time: "160–190 Days", scope: "High-end penthouse standard, German modular kitchen, custom walk-in suites, bespoke brass detailing." },
    },
    villa: {
      essential: { time: "140–170 Days", scope: "Ground + 1 turnkey architectural fit-out, internal staircase redesign, courtyard integration." },
      signature: { time: "170–210 Days", scope: "Sprawling luxury estate, indoor-outdoor flow, luxury pavilion lounge, master wing design." },
      bespoke: { time: "210–260 Days", scope: "Haute couture villa architecture, private elevator claddings, spa bathroom suites, custom landscape lighting." },
    },
  };

  const currentEstimate = estimateMap[propType]?.[tier] || estimateMap["3bhk"]["signature"];

  return (
    <main style={{ overflowX: "hidden" }}>
      {/* ═══════════════ PAGE HERO ═══════════════ */}
      <PageHero
        tag="[ Comprehensive Design Services ]"
        title={
          <>
            Architectural Rigor / <span style={{ fontStyle: "italic", color: "#e8651c" }}>Turnkey</span> Execution
          </>
        }
        subtitle="From spatial discovery and 3D VR simulation to custom millwork fabrication and white-glove handover — experience unmatched perfection."
        bgImage="/drive-media/photos/1st-shoot/DSC05217.JPG"
        primaryCta={{ label: "EXPLORE SERVICES", href: "#services-list" }}
        secondaryCta={{ label: "REQUEST A CALL", href: "/contact" }}
      />

      {/* ═══════════════ TICKER ═══════════════ */}
      <MarqueeTicker text="Residential Architecture ✦ Commercial Workplaces ✦ Turnkey Contracting ✦ Custom Millwork ✦ 3D VR Walkthroughs ✦" />

      {/* ═══════════════ SERVICES SHOWCASE ═══════════════ */}
      <section id="services-list" className="responsive-section" style={{ background: "var(--bg-page)" }}>
        <Reveal>
          <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1rem", textAlign: "center" }}>
            [ What We Deliver ]
          </span>
          <h2 className="serif" style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", color: "var(--text-primary)", textAlign: "center", marginBottom: "5rem", fontWeight: 400 }}>
            Our Service Offerings
          </h2>
        </Reveal>

        <div style={{ display: "flex", flexDirection: "column", gap: "6rem" }}>
          {servicesList.map((service, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div
                key={service.num}
                className={isEven ? "responsive-two-col-reverse site-max-width" : "responsive-two-col site-max-width"}
              >
                {/* Text column */}
                <div style={{ order: isEven ? 2 : 1 }}>
                  <Reveal direction={isEven ? "right" : "left"}>
                    <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.2rem" }}>
                      <span className="serif" style={{ fontSize: "2.5rem", color: "#e8651c", fontWeight: 400 }}>
                        {service.num}
                      </span>
                      <div style={{ width: "30px", height: "1px", background: "var(--border-medium)" }} />
                      <span style={{ fontSize: "0.75rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--text-muted)" }}>
                        Timeline: {service.duration}
                      </span>
                    </div>

                    <h3 className="serif" style={{ fontSize: "clamp(2rem, 3vw, 2.8rem)", lineHeight: 1.15, marginBottom: "1rem", fontWeight: 400, color: "var(--text-primary)" }}>
                      {service.title}
                    </h3>
                    <p style={{ color: "#e8651c", fontSize: "0.95rem", marginBottom: "1.5rem", fontWeight: 500 }}>
                      {service.tagline}
                    </p>
                    <p style={{ color: "var(--text-secondary)", lineHeight: 1.85, fontSize: "1.02rem", marginBottom: "2rem" }}>
                      {service.desc}
                    </p>

                    <div style={{ marginBottom: "2.5rem" }}>
                      <span style={{ fontSize: "0.72rem", letterSpacing: "2px", textTransform: "uppercase", color: "var(--text-primary)", fontWeight: 600, display: "block", marginBottom: "1rem" }}>
                        Key Deliverables:
                      </span>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                        {service.deliverables.map((del, dIdx) => (
                          <div key={dIdx} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.6 }}>
                            <CheckCircle2 size={16} color="#e8651c" style={{ flexShrink: 0, marginTop: "3px" }} />
                            <span>{del}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
                      <ForgeButton href={service.href} variant="dark">
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                          <LetterRoll text={`EXPLORE ${service.title.toUpperCase()}`} />
                          <ArrowUpRight size={14} />
                        </span>
                      </ForgeButton>
                      <Link
                        href="/contact"
                        style={{
                          fontSize: "0.78rem",
                          letterSpacing: "1.5px",
                          textTransform: "uppercase",
                          color: "#e8651c",
                          textDecoration: "none",
                          fontWeight: 600,
                          padding: "0.6rem 1rem",
                        }}
                      >
                        BOOK CONSULTATION →
                      </Link>
                    </div>
                  </Reveal>
                </div>

                {/* Image column */}
                <div style={{ order: isEven ? 1 : 2 }}>
                  <Reveal direction={isEven ? "left" : "right"}>
                    <div style={{ position: "relative", height: "520px", borderRadius: "4px", overflow: "hidden", boxShadow: "0 25px 50px -15px rgba(0,0,0,0.12)" }}>
                      <ParallaxImg src={service.img} alt={service.title} speed={0.1} />
                    </div>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ═══════════════ ESTIMATOR TOOL ═══════════════ */}
      <section id="estimator" style={{ padding: "8rem 8%", background: "var(--bg-primary, #f7f6f2)", color: "var(--text-primary, #121212)", borderTop: "1px solid var(--border-subtle)" }}>
        <Reveal>
          <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 4rem" }}>
            <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1rem" }}>
              [ Interactive Planning ]
            </span>
            <h2 className="serif" style={{ fontSize: "clamp(2.4rem, 4vw, 3.6rem)", fontWeight: 400, marginBottom: "1.2rem", color: "var(--text-primary, #121212)" }}>
              Scope & Timeline Estimator
            </h2>
            <p style={{ color: "var(--text-secondary, #555)", fontSize: "0.98rem", lineHeight: 1.8 }}>
              Select your property configuration and desired craftsmanship level to preview expected turnaround time and comprehensive deliverables.
            </p>
          </div>
        </Reveal>

        <div style={{ maxWidth: "860px", margin: "0 auto", background: "var(--bg-card, #ffffff)", border: "1px solid var(--border-subtle, rgba(0,0,0,0.08))", padding: "3rem", borderRadius: "4px" }}>
          {/* Step 1: Property Type */}
          <div style={{ marginBottom: "2.5rem" }}>
            <label style={{ fontSize: "0.75rem", letterSpacing: "2px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1rem" }}>
              1. Select Property Type
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem" }}>
              {[
                { id: "2bhk", label: "2BHK Residence" },
                { id: "3bhk", label: "3BHK Residence" },
                { id: "4bhk", label: "4BHK / Penthouse" },
                { id: "villa", label: "Independent Villa" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setPropType(item.id)}
                  style={{
                    padding: "1rem",
                    border: propType === item.id ? "1px solid #e8651c" : "1px solid var(--border-medium)",
                    background: propType === item.id ? "rgba(232, 101, 28, 0.12)" : "transparent",
                    color: propType === item.id ? "var(--text-primary)" : "var(--text-secondary)",
                    cursor: "pointer",
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.85rem",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    transition: "all 0.2s ease",
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Craftsmanship Tier */}
          <div style={{ marginBottom: "3rem" }}>
            <label style={{ fontSize: "0.75rem", letterSpacing: "2px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1rem" }}>
              2. Craftsmanship Tier
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1rem" }}>
              {[
                { id: "essential", label: "Essential Luxury", desc: "Premium finishes, sleek modular cabinetry, warm lighting" },
                { id: "signature", label: "Signature Vivid", desc: "Italian marble accents, custom millwork, smart home scenes" },
                { id: "bespoke", label: "Haute Bespoke", desc: "Imported rare stones, VR twin, acoustic engineering, master suites" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setTier(item.id)}
                  style={{
                    padding: "1.2rem",
                    textAlign: "left",
                    border: tier === item.id ? "1px solid #e8651c" : "1px solid var(--border-medium)",
                    background: tier === item.id ? "rgba(232, 101, 28, 0.12)" : "transparent",
                    color: tier === item.id ? "var(--text-primary)" : "var(--text-secondary)",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  <strong style={{ display: "block", color: tier === item.id ? "#e8651c" : "var(--text-primary)", fontSize: "0.9rem", marginBottom: "0.4rem" }}>
                    {item.label}
                  </strong>
                  <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", lineHeight: 1.5, display: "block" }}>
                    {item.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Result Output Card */}
          <div style={{ background: "var(--bg-surface-elevated, #f0eee6)", border: "1px solid var(--border-subtle)", padding: "2rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "2rem" }}>
            <div>
              <span style={{ fontSize: "0.7rem", letterSpacing: "2px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "0.4rem" }}>
                Estimated Execution Turnaround
              </span>
              <div className="serif" style={{ fontSize: "2.5rem", color: "var(--text-primary)" }}>
                {currentEstimate.time}
              </div>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", maxWidth: "460px", marginTop: "0.5rem", lineHeight: 1.6 }}>
                {currentEstimate.scope}
              </p>
            </div>

            <ForgeButton href="/contact" variant="shimmer">
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                <LetterRoll text="REQUEST DETAILED BOQ" />
                <ArrowRight size={15} />
              </span>
            </ForgeButton>
          </div>
        </div>
      </section>

      {/* ═══════════════ PROCESS WORKFLOW ═══════════════ */}
      <section style={{ padding: "8rem 8%", background: "var(--bg-page-alt)" }}>
        <Reveal>
          <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1rem", textAlign: "center" }}>
            [ How We Work ]
          </span>
          <h2 className="serif" style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", color: "var(--text-primary)", textAlign: "center", marginBottom: "5rem", fontWeight: 400 }}>
            Four Phases of Turnkey Delivery
          </h2>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "2.5rem" }}>
          {[
            { step: "Phase 01", title: "Discovery & Spatial Study", desc: "Detailed on-site laser measurements, lifestyle interview, mood imagery, and preliminary 2D spatial layouts." },
            { step: "Phase 02", title: "3D Visualization & Finishes", desc: "Photorealistic 4K renders, VR walk, physical material sample box review, and itemized transparent BOQ." },
            { step: "Phase 03", title: "Off-Site Joinery & On-Site Civil", desc: "Precision factory millwork cutting while on-site civil, plumbing, electrical, and HVAC progresses seamlessly." },
            { step: "Phase 04", title: "Assembly, Styling & Handover", desc: "White-glove installation of cabinetry, lighting, custom furnishings, deep cleaning, and final handover." },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              style={{ padding: "2.5rem 2rem", background: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "4px" }}
            >
              <span style={{ fontSize: "0.72rem", letterSpacing: "2px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1rem" }}>
                {item.step}
              </span>
              <h3 className="serif" style={{ fontSize: "1.45rem", marginBottom: "1rem", color: "var(--text-primary)", fontWeight: 400 }}>
                {item.title}
              </h3>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "0.92rem" }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══════════════ SERVICE FAQ ═══════════════ */}
      <section className="responsive-section" style={{ background: "var(--bg-page)" }}>
        <div className="responsive-equal-two-col site-max-width">
          <Reveal direction="left">
            <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1rem" }}>
              [ Clarifications ]
            </span>
            <h2 className="serif" style={{ fontSize: "clamp(2rem, 3.2vw, 3.4rem)", fontWeight: 400, lineHeight: 1.15, marginBottom: "1.8rem", color: "var(--text-primary)" }}>
              Questions About<br />Our Process & Build
            </h2>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "2.5rem" }}>
              Have questions about contracts, execution, or project timelines? Connect directly with our Senior Architect.
            </p>
            <ForgeButton href="/contact" variant="dark">
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                <LetterRoll text="TALK TO OUR TEAM" />
                <ArrowUpRight size={14} />
              </span>
            </ForgeButton>
          </Reveal>

          <div>
            {serviceFaqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                style={{ borderBottom: "1px solid var(--border-subtle)" }}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "1.5rem 0",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    color: "var(--text-primary)",
                  }}
                >
                  <span className="serif" style={{ fontSize: "1.2rem", fontWeight: 400, color: "var(--text-primary)" }}>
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
                      transition={{ duration: 0.35 }}
                      style={{ overflow: "hidden", color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: 1.8, paddingBottom: "1.5rem" }}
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
