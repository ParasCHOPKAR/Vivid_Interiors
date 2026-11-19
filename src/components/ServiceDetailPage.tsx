"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Phone, Calendar, ShieldCheck, Sparkles, Clock, MapPin } from "lucide-react";
import { PageHero, Reveal, MarqueeTicker } from "@/components/SharedUI";
import { WhatsAppIcon } from "@/components/SocialIcons";

export interface ServiceDetailConfig {
  title: string;
  tagline: string;
  url: string;
  heroImage: string;
  overview: string;
  subServices: {
    title: string;
    description: string;
  }[];
  deliverables: string[];
  timeline: string;
  warranty: string;
  galleryImages: { src: string; caption: string }[];
}

export default function ServiceDetailPage({ service }: { service: ServiceDetailConfig }) {
  const handleOpenConsultation = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-consultation"));
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hi Vivid Interiors, I am interested in your ${service.title} in Pune. Please share details and an estimate.`
  );
  const whatsappUrl = `https://wa.me/919970180947?text=${whatsappMessage}`;

  return (
    <main style={{ overflowX: "hidden", background: "var(--bg-page, #faf9f6)", color: "var(--text-primary, #111)" }}>
      {/* 1. HERO SECTION */}
      <PageHero
        tag={`[ Service · Pune ]`}
        title={service.title}
        subtitle={service.tagline}
        bgImage={service.heroImage}
        primaryCta={{ label: "REQUEST A CALL", href: "#book-consultation" }}
        secondaryCta={{ label: "WHATSAPP ESTIMATE", href: whatsappUrl }}
      />

      {/* 2. TICKER */}
      <MarqueeTicker text={`${service.title} ✦ Pune & Maharashtra ✦ Turnkey Execution ✦ 10-Yr Warranty ✦ Since 2018 ✦`} />

      {/* 3. OVERVIEW SECTION */}
      <section className="responsive-section" style={{ background: "var(--bg-page, #faf9f6)" }}>
        <div className="site-max-width">
          <div className="responsive-two-col" style={{ alignItems: "center", gap: "3.5rem" }}>
            <div>
              <span
                style={{
                  fontSize: "0.74rem",
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  color: "#e8651c",
                  display: "block",
                  marginBottom: "1rem",
                  fontWeight: 600,
                }}
              >
                [ Detailed Scope & Expertise ]
              </span>
              <h2
                className="serif"
                style={{
                  fontSize: "clamp(2.2rem, 3.8vw, 3.4rem)",
                  lineHeight: 1.15,
                  fontWeight: 400,
                  marginBottom: "1.8rem",
                  color: "var(--text-primary, #111)",
                }}
              >
                Tailored Spaces Executed With Millimeter Precision
              </h2>
              <p
                style={{
                  fontSize: "1.05rem",
                  lineHeight: 1.85,
                  color: "var(--text-secondary, #444)",
                  marginBottom: "2rem",
                }}
              >
                {service.overview}
              </p>

              {/* Service Badges */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "1rem", marginBottom: "2.5rem" }}>
                <div style={{ padding: "1.2rem", background: "var(--bg-card, #fff)", border: "1px solid var(--border-subtle, rgba(0,0,0,0.08))", borderRadius: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#e8651c", marginBottom: "0.4rem" }}>
                    <Clock size={16} />
                    <span style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600 }}>Typical Timeline</span>
                  </div>
                  <span style={{ fontSize: "1.1rem", fontWeight: 600, color: "var(--text-primary, #111)" }}>{service.timeline}</span>
                </div>

                <div style={{ padding: "1.2rem", background: "var(--bg-card, #fff)", border: "1px solid var(--border-subtle, rgba(0,0,0,0.08))", borderRadius: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#e8651c", marginBottom: "0.4rem" }}>
                    <ShieldCheck size={16} />
                    <span style={{ fontSize: "0.72rem", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600 }}>Studio Warranty</span>
                  </div>
                  <span style={{ fontSize: "1.1rem", fontWeight: 600, color: "var(--text-primary, #111)" }}>{service.warranty}</span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={handleOpenConsultation}
                  className="forge-shimmer-btn"
                  style={{ padding: "0.9rem 1.8rem", fontSize: "0.8rem", cursor: "pointer" }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                    <Phone size={14} />
                    <span>REQUEST A CALL</span>
                  </span>
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cta solid"
                  style={{ padding: "0.9rem 1.8rem", fontSize: "0.8rem" }}
                >
                  CHAT ON WHATSAPP
                </a>
              </div>
            </div>

            {/* Right Image */}
            <div style={{ position: "relative", minHeight: "420px", borderRadius: "12px", overflow: "hidden", boxShadow: "0 20px 45px rgba(0,0,0,0.08)" }}>
              <Image
                src={service.heroImage}
                alt={service.title}
                fill
                style={{ objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: "20px",
                  left: "20px",
                  right: "20px",
                  background: "rgba(12, 12, 12, 0.75)",
                  backdropFilter: "blur(12px)",
                  padding: "1rem 1.4rem",
                  borderRadius: "8px",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                <span style={{ fontSize: "0.68rem", color: "#e8651c", textTransform: "uppercase", letterSpacing: "2px", fontWeight: 600, display: "block" }}>
                  VIVID INTERIORS PUNE
                </span>
                <span className="serif" style={{ fontSize: "1.15rem", display: "block", marginTop: "0.2rem" }}>
                  {service.title}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SUB-SERVICES / CAPABILITIES GRID */}
      <section style={{ padding: "6.5rem 8%", background: "var(--bg-card, #f4f2ee)", borderTop: "1px solid var(--border-subtle, rgba(0,0,0,0.06))", borderBottom: "1px solid var(--border-subtle, rgba(0,0,0,0.06))" }}>
        <div className="site-max-width">
          <div style={{ textAlign: "center", maxWidth: "750px", margin: "0 auto 4rem" }}>
            <span
              style={{
                fontSize: "0.72rem",
                letterSpacing: "3px",
                textTransform: "uppercase",
                color: "#e8651c",
                display: "block",
                marginBottom: "0.8rem",
                fontWeight: 600,
              }}
            >
              [ Core Capabilities ]
            </span>
            <h2
              className="serif"
              style={{
                fontSize: "clamp(2.2rem, 3.6vw, 3.2rem)",
                lineHeight: 1.15,
                fontWeight: 400,
                color: "var(--text-primary, #111)",
                marginBottom: "1rem",
              }}
            >
              What We Cover in {service.title}
            </h2>
            <p style={{ color: "var(--text-muted, #666)", fontSize: "1rem", lineHeight: 1.8 }}>
              Every aspect is designed and supervised by our specialized in-house architects, civil supervisors, and master craftsmen.
            </p>
          </div>

          <div className="responsive-cards-grid">
            {service.subServices.map((sub, idx) => (
              <div
                key={idx}
                style={{
                  background: "var(--bg-page, #ffffff)",
                  padding: "2.2rem 2rem",
                  borderRadius: "10px",
                  border: "1px solid var(--border-subtle, rgba(0,0,0,0.08))",
                  boxShadow: "0 10px 25px rgba(0,0,0,0.03)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: "monospace",
                      fontSize: "0.82rem",
                      color: "#e8651c",
                      fontWeight: 700,
                      display: "block",
                      marginBottom: "0.8rem",
                    }}
                  >
                    0{idx + 1}
                  </span>
                  <h3
                    style={{
                      fontSize: "1.2rem",
                      fontWeight: 600,
                      color: "var(--text-primary, #111)",
                      marginBottom: "0.8rem",
                      lineHeight: 1.35,
                    }}
                  >
                    {sub.title}
                  </h3>
                  <p style={{ color: "var(--text-secondary, #555)", fontSize: "0.92rem", lineHeight: 1.7, margin: 0 }}>
                    {sub.description}
                  </p>
                </div>
                <div style={{ height: "2px", width: "32px", background: "#e8651c", marginTop: "1.8rem", opacity: 0.5 }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DELIVERABLES & QUALITY AUDITS */}
      <section className="responsive-section" style={{ background: "var(--bg-page, #faf9f6)" }}>
        <div className="site-max-width">
          <div className="responsive-two-col" style={{ alignItems: "center", gap: "4rem" }}>
            <div>
              <span
                style={{
                  fontSize: "0.72rem",
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  color: "#e8651c",
                  display: "block",
                  marginBottom: "1rem",
                  fontWeight: 600,
                }}
              >
                [ Key Deliverables ]
              </span>
              <h2
                className="serif"
                style={{
                  fontSize: "clamp(2.2rem, 3.6vw, 3.2rem)",
                  lineHeight: 1.15,
                  fontWeight: 400,
                  marginBottom: "1.8rem",
                  color: "var(--text-primary, #111)",
                }}
              >
                Transparent Standards & Guaranteed Outcomes
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {service.deliverables.map((item, idx) => (
                  <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "0.9rem" }}>
                    <CheckCircle2 size={18} color="#e8651c" style={{ flexShrink: 0, marginTop: "3px" }} />
                    <span style={{ fontSize: "1rem", lineHeight: 1.6, color: "var(--text-secondary, #333)" }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Consultation Callout Box */}
            <div
              id="book-consultation"
              style={{
                background: "linear-gradient(145deg, #161514, #0d0d0c)",
                color: "#fff",
                padding: "3rem 2.5rem",
                borderRadius: "16px",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "0 25px 60px rgba(0,0,0,0.3)",
              }}
            >
              <span style={{ fontSize: "0.72rem", letterSpacing: "2.5px", color: "#e8651c", textTransform: "uppercase", fontWeight: 600, display: "block", marginBottom: "0.8rem" }}>
                CONNECT WITH US
              </span>
              <h3 className="serif" style={{ fontSize: "1.8rem", lineHeight: 1.25, fontWeight: 400, marginBottom: "1rem" }}>
                Ready to Begin Your Project in Pune?
              </h3>
              <p style={{ color: "#aaa", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "2rem" }}>
                Select your preferred slot or connect directly on WhatsApp with our design team. We respond within 24 hours.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                <button
                  type="button"
                  onClick={handleOpenConsultation}
                  className="forge-shimmer-btn"
                  style={{ width: "100%", padding: "1.1rem", fontSize: "0.82rem", textAlign: "center", cursor: "pointer", justifyContent: "center" }}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.6rem" }}>
                    <Calendar size={16} />
                    <span>REQUEST A CALL &amp; TIME SLOT</span>
                  </span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cta solid"
                  style={{ width: "100%", padding: "1.1rem", fontSize: "0.82rem", textAlign: "center", justifyContent: "center" }}
                >
                  CHAT ON WHATSAPP (+91 99701 80947)
                </a>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem", marginTop: "0.8rem", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "3px" }}>
                      <Phone size={13} color="#e8651c" />
                      <WhatsAppIcon size={13} color="#25D366" />
                    </span>
                    <a href="tel:+919970180947" style={{ color: "#fff", textDecoration: "none", fontWeight: 500 }}>
                      +91 99701 80947
                    </a>
                    <span style={{ fontSize: "0.7rem", color: "#25D366" }}>(Call &amp; WhatsApp)</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.85rem" }}>
                    <span style={{ display: "inline-flex", alignItems: "center" }}>
                      <Phone size={13} color="#e8651c" />
                    </span>
                    <a href="tel:+918999923438" style={{ color: "#fff", textDecoration: "none", fontWeight: 500 }}>
                      +91 89999 23438
                    </a>
                    <span style={{ fontSize: "0.7rem", color: "#aaa" }}>(Call Only)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OTHER SERVICES NAVIGATION */}
      <section style={{ padding: "4.5rem 8%", background: "#0a0a0a", color: "#fff", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div className="site-max-width" style={{ textAlign: "center" }}>
          <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "0.8rem", fontWeight: 600 }}>
            [ Explore More ]
          </span>
          <h3 className="serif" style={{ fontSize: "2rem", marginBottom: "1.5rem", fontWeight: 400 }}>
            Comprehensive Turnkey Architecture &amp; Interiors
          </h3>
          <div style={{ display: "flex", justifyContent: "center", gap: "1.2rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
            <Link href="/services" className="btn-cta" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.3)" }}>
              VIEW ALL SERVICES
            </Link>
            <Link href="/projects" className="btn-cta" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.3)" }}>
              EXPLORE OUR PROJECTS
            </Link>
            <Link href="/contact" className="btn-cta solid">
              CONTACT OUR PUNE STUDIO
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
