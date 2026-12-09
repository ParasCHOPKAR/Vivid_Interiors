"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { InstagramIcon, FacebookIcon, YoutubeIcon, WhatsAppIcon } from "@/components/SocialIcons";
import { ForgeButton, LetterRoll } from "@/components/SharedUI";
import ThemeToggle from "@/components/ThemeToggle";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number | string>("2026");

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* ═══════════════ ANIMATED FOOTER CTA ═══════════════ */}
      <section style={{ background: "var(--bg-footer-cta, #f5f4ef)", borderTop: "1px solid var(--border-subtle)", padding: "7rem 8%", textAlign: "center", overflow: "hidden", position: "relative" }}>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "500px", height: "500px", background: "radial-gradient(circle, rgba(232,101,28,0.1) 0%, transparent 70%)", pointerEvents: "none" }} />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1.5rem", fontWeight: 600 }}>
            [ Let&apos;s Create Together ]
          </span>
          <h2
            className="serif"
            style={{ fontSize: "clamp(2.8rem, 6vw, 6.5rem)", color: "var(--text-primary)", fontStyle: "italic", fontWeight: 400, lineHeight: 1.08, marginBottom: "2.5rem" }}
          >
            Ready to Transform<br />Your Living Space?
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "1.05rem", maxWidth: "540px", margin: "0 auto 2.5rem", lineHeight: 1.8 }}>
            From functional 2BHK and 3BHK homes to signature villas and commercial spaces — we transform every square foot with architectural precision.
          </p>
          <div style={{ display: "flex", gap: "1.2rem", justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
            <ForgeButton href="/contact" variant="shimmer" style={{ padding: "1.1rem 2.8rem" }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                <LetterRoll text="START A CONVERSATION" />
                <ArrowRight size={16} />
              </span>
            </ForgeButton>
            <ForgeButton href="/projects" variant="ghost-theme" style={{ padding: "1.1rem 2.8rem" }}>
              <LetterRoll text="EXPLORE OUR PORTFOLIO" />
            </ForgeButton>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════ MAIN FOOTER ═══════════════ */}
      <footer style={{ background: "var(--bg-footer, #ffffff)", color: "var(--text-primary)", borderTop: "1px solid var(--border-subtle)", padding: "5rem 8% 3rem" }}>
        {/* Top row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "3.5rem", marginBottom: "4.5rem" }}>
          {/* Brand col */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Link href="/" style={{ display: "inline-block", width: "170px", marginBottom: "1.8rem" }}>
              <Image src="/images/logo.png" alt="Vivid Interiors" width={180} height={106} className="footer-logo-img logo-dark-theme" style={{ objectFit: "contain", filter: "none" }} />
              <Image src="/images/logo-dark-text.png" alt="Vivid Interiors" width={180} height={106} className="footer-logo-img logo-light-theme" style={{ objectFit: "contain", filter: "none" }} />
            </Link>
            <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: 1.9, maxWidth: "300px", marginBottom: "2rem" }}>
              Architectural, interior, and contracting company located in Pune since 2018. Driven by design excellence, service efficiency, and end-to-end turnkey execution.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
              <motion.a
                href="https://www.instagram.com/vivid_interiors_developers/"
                target="_blank"
                rel="noopener noreferrer"
                title="Follow Vivid Interiors on Instagram"
                aria-label="Instagram"
                whileHover={{ y: -3, borderColor: "#e8651c", color: "#e8651c" }}
                transition={{ duration: 0.2 }}
                style={{ width: "38px", height: "38px", borderRadius: "4px", border: "1px solid var(--border-medium)", color: "var(--text-secondary)", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s" }}
              >
                <InstagramIcon size={17} />
              </motion.a>
              <motion.a
                href="https://www.facebook.com/vividinteriorspune/"
                target="_blank"
                rel="noopener noreferrer"
                title="Follow Vivid Interiors on Facebook"
                aria-label="Facebook"
                whileHover={{ y: -3, borderColor: "#e8651c", color: "#e8651c" }}
                transition={{ duration: 0.2 }}
                style={{ width: "38px", height: "38px", borderRadius: "4px", border: "1px solid var(--border-medium)", color: "var(--text-secondary)", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s" }}
              >
                <FacebookIcon size={17} />
              </motion.a>
              <motion.a
                href="https://www.youtube.com/channel/UCeGNUunmmJuyLsbioeN31-g"
                target="_blank"
                rel="noopener noreferrer"
                title="Subscribe to Vivid Interiors on YouTube"
                aria-label="YouTube"
                whileHover={{ y: -3, borderColor: "#e8651c", color: "#e8651c" }}
                transition={{ duration: 0.2 }}
                style={{ width: "38px", height: "38px", borderRadius: "4px", border: "1px solid var(--border-medium)", color: "var(--text-secondary)", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s" }}
              >
                <YoutubeIcon size={17} />
              </motion.a>
              <motion.a
                href="https://wa.me/919970180947"
                target="_blank"
                rel="noopener noreferrer"
                title="Chat with Vivid Interiors on WhatsApp"
                aria-label="WhatsApp"
                whileHover={{ y: -3, borderColor: "#25D366", color: "#25D366" }}
                transition={{ duration: 0.2 }}
                style={{ width: "38px", height: "38px", borderRadius: "4px", border: "1px solid var(--border-medium)", color: "var(--text-secondary)", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s" }}
              >
                <WhatsAppIcon size={17} />
              </motion.a>
            </div>
          </motion.div>

          {/* Navigation Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h4 style={{ fontSize: "0.75rem", letterSpacing: "2.5px", textTransform: "uppercase", color: "var(--text-primary)", marginBottom: "1.8rem" }}>
              Navigation
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {[
                { label: "Home", href: "/" },
                { label: "About Studio", href: "/about" },
                { label: "Selected Projects", href: "/projects" },
                { label: "Design Services", href: "/services" },
                { label: "How It Works (26 Steps)", href: "/how-it-work" },
                { label: "Our Studios & Locations", href: "/locations" },
                { label: "Client Testimonials", href: "/testimonials" },
                { label: "Careers & Openings", href: "/careers" },
                { label: "Blogs & Architecture Insights", href: "/blogs" },
                { label: "Reach Us / Consultation", href: "/contact" },
              ].map((item, idx) => (
                <Link
                  key={idx}
                  href={item.href}
                  style={{ color: "var(--text-muted)", fontSize: "0.88rem", transition: "color 0.2s, transform 0.2s", display: "inline-block" }}
                  className="footer-nav-link"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Services Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h4 style={{ fontSize: "0.75rem", letterSpacing: "2.5px", textTransform: "uppercase", color: "var(--text-primary)", marginBottom: "1.8rem" }}>
              Our Services
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {[
                "Bespoke Residential Interiors",
                "Corporate & Executive Offices",
                "Turnkey Design & Build",
                "3D VR Architectural Walkthroughs",
                "Modular Kitchens & Wardrobes",
                "Lighting & Acoustic Design",
              ].map((s, idx) => (
                <Link
                  key={idx}
                  href="/services"
                  style={{ color: "var(--text-muted)", fontSize: "0.88rem", transition: "color 0.2s" }}
                  className="footer-nav-link"
                >
                  {s}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Contact Col */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <h4 style={{ fontSize: "0.75rem", letterSpacing: "2.5px", textTransform: "uppercase", color: "var(--text-primary)", marginBottom: "1.8rem" }}>
              Studio Headquarters
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.85rem", color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.6 }}>
                <MapPin size={16} color="#e8651c" style={{ flexShrink: 0, marginTop: "3px" }} />
                <span>B8, New Meenal Society, Nal stop chowk, Karve Road, Erandwane, Pune, Maharashtra 411004.</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem", color: "var(--text-secondary)", fontSize: "0.88rem" }}>
                {/* 1st Number: Call & WhatsApp */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", flexWrap: "wrap" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    <Phone size={14} color="#e8651c" />
                    <WhatsAppIcon size={14} color="#25D366" />
                  </span>
                  <a
                    href="tel:+919970180947"
                    style={{ color: "var(--text-primary)", transition: "color 0.2s", textDecoration: "none", fontWeight: 500 }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#e8651c")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
                  >
                    +91 99701 80947
                  </a>
                  <span style={{ fontSize: "0.68rem", color: "#15803d", background: "rgba(37, 211, 102, 0.14)", padding: "2px 6px", borderRadius: "3px", letterSpacing: "0.5px", fontWeight: 600 }}>
                    Call &amp; WhatsApp
                  </span>
                </div>

                {/* 2nd Number: Call Only */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", flexWrap: "wrap" }}>
                  <span style={{ display: "inline-flex", alignItems: "center" }}>
                    <Phone size={14} color="#e8651c" />
                  </span>
                  <a
                    href="tel:+918999923438"
                    style={{ color: "var(--text-primary)", transition: "color 0.2s", textDecoration: "none", fontWeight: 500 }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#e8651c")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
                  >
                    +91 89999 23438
                  </a>
                  <span style={{ fontSize: "0.68rem", color: "var(--text-muted)", background: "var(--bg-surface-elevated)", padding: "2px 6px", borderRadius: "3px", letterSpacing: "0.5px" }}>
                    Call Only
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", color: "var(--text-secondary)", fontSize: "0.88rem" }}>
                <Mail size={16} color="#e8651c" style={{ flexShrink: 0 }} />
                <a href="mailto:design@vividinteriorspune.com" style={{ color: "var(--text-primary)", transition: "color 0.2s" }} onMouseEnter={(e) => (e.currentTarget.style.color = "#e8651c")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-primary)")}>
                  design@vividinteriorspune.com
                </a>
              </div>
              <div style={{ marginTop: "1rem" }}>
                <span style={{ fontSize: "0.7rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--text-muted)", display: "block", marginBottom: "0.5rem" }}>
                  Studio Working Hours
                </span>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.82rem" }}>Mon – Sat: 10:00 AM – 7:00 PM</p>
                <p style={{ color: "var(--text-muted)", fontSize: "0.82rem" }}>Sunday: By Appointment</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated marquee divider with Forge edge fade */}
        <div style={{ overflow: "hidden", margin: "0 -8% 3rem", borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)", padding: "1.1rem 0" }}>
          <div className="forge-marquee-mask">
            <motion.div
              style={{ display: "flex", gap: "3rem", whiteSpace: "nowrap" }}
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 28, ease: "linear", repeat: Infinity }}
            >
              {[...Array(12)].map((_, i) => (
                <span key={i} style={{ fontSize: "0.72rem", letterSpacing: "2.5px", textTransform: "uppercase", color: "var(--text-faint)", flexShrink: 0 }}>
                  Vivid Interiors &nbsp;✦&nbsp; Architecture &nbsp;✦&nbsp; Design &nbsp;✦&nbsp; Execution &nbsp;✦&nbsp; Bespoke Living &nbsp;✦&nbsp;
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1.2rem" }}
        >
          <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", letterSpacing: "0.5px" }}>
            © {currentYear} Vivid Interiors Studio LLP. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "2rem" }}>
            {["Privacy Policy", "Terms of Service", "Design Guidelines", "Cookie Preferences"].map((l, i) => (
              <a
                key={i}
                href="#"
                style={{ color: "var(--text-muted)", fontSize: "0.78rem", letterSpacing: "0.5px", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#e8651c")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
              >
                {l}
              </a>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <ThemeToggle variant="pill" />
            <button
              onClick={scrollToTop}
              style={{
                background: "none",
                border: "1px solid var(--border-medium)",
                color: "var(--text-secondary)",
                padding: "0.55rem 1.3rem",
                fontSize: "0.7rem",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#e8651c";
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.background = "#e8651c";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border-medium)";
                e.currentTarget.style.color = "var(--text-secondary)";
                e.currentTarget.style.background = "none";
              }}
            >
              <LetterRoll text="BACK TO TOP ↑" />
            </button>
          </div>
        </motion.div>
      </footer>
    </>
  );
}
