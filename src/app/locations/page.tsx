"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, ArrowRight, ArrowUpRight, Compass, Sparkles, Monitor, Coffee, Check, Building2, ShieldCheck } from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { PageHero, Reveal, ParallaxImg, MarqueeTicker, ForgeButton, LetterRoll } from "@/components/SharedUI";
import GoogleMapEmbed from "@/components/GoogleMapEmbed";

interface PuneLocality {
  name: string;
  scope: string;
  landmarks: string;
  highlight: string;
}

const puneLocalities: PuneLocality[] = [
  {
    name: "Kothrud & Erandwane",
    scope: "Flagship Studio · Luxury Apartments & Bungalows",
    landmarks: "Nal Stop Chowk, Karve Road, New Meenal Society, Mayur Colony",
    highlight: "Home to our 3,600 sq ft Experience Center with full material mockups and VR design pod.",
  },
  {
    name: "Koregaon Park & Kalyani Nagar",
    scope: "Luxury Penthouses, Private Villas & Riverfront Estates",
    landmarks: "North Main Road, South Main Road, Central Avenue, Boat Club Road",
    highlight: "Statement Italian marble floors, circadian mood lighting, and bespoke outdoor terrace gardens.",
  },
  {
    name: "Baner, Balewadi & Aundh",
    scope: "Contemporary Duplexes, High-Rises & Tech Executive Residences",
    landmarks: "Pan Card Club Road, Balewadi High Street, IT Park Corridor",
    highlight: "Minimalist Japandi interiors, concealed Blum kitchens, and acoustic work-from-home suites.",
  },
  {
    name: "Shivaji Nagar & Model Colony",
    scope: "Heritage Bungalow Renovations & Stately Residences",
    landmarks: "Prabhat Road, BMCC Road, Fergusson College Road, Model Colony Lake",
    highlight: "Rich natural teak woodwork, heritage-contemporary transitions, and bespoke walk-in dressing suites.",
  },
  {
    name: "Viman Nagar & Kharadi",
    scope: "Executive Apartments & Corporate Headquarters",
    landmarks: "EON Free Zone, World Trade Center, Clover Park, Rohan Mithila",
    highlight: "High-performance office environments, acoustic ceiling baffles, and luxury 3BHK/4BHK homes.",
  },
  {
    name: "Hinjawadi, Wakad & Bavdhan",
    scope: "IT Enterprise Offices & Gated Community Residences",
    landmarks: "Hinjawadi Phase 1-3, Wakad Chowk, Chandani Chowk Hillside Estates",
    highlight: "Modern open-concept spatial planning, durable noble materials, and smart automation integration.",
  },
];

export default function LocationsPage() {
  const [activeTab, setActiveTab] = useState<string>("studio");

  return (
    <main style={{ overflowX: "hidden" }}>
      {/* ═══════════════ PAGE HERO ═══════════════ */}
      <PageHero
        tag="[ Pune Flagship Studio & Experience Center ]"
        title={
          <>
            Our Pune Atelier / <span style={{ fontStyle: "italic", color: "#e8651c" }}>Experience</span> In Real Scale
          </>
        }
        subtitle="Visit our architectural design atelier at Nal Stop Chowk, Karve Road, Erandwane, Pune. Touch finishes, inspect joinery mockups, and meet our principal architects."
        bgImage="/images/locations_studio.jpg"
        primaryCta={{ label: "BOOK A STUDIO VISIT", href: "/contact" }}
        secondaryCta={{ label: "VIEW OUR WORK", href: "/projects" }}
      />

      {/* ═══════════════ TICKER ═══════════════ */}
      <MarqueeTicker text="Pune Flagship Atelier ✦ Erandwane Nal Stop Chowk ✦ Office Hours: 10:00 AM – 7:00 PM ✦ Kothrud ✦ Koregaon Park ✦ Baner ✦ Kalyani Nagar ✦ Hinjawadi ✦" />

      {/* ═══════════════ FEATURED PUNE STUDIO SHOWCASE ═══════════════ */}
      <section style={{ padding: "8rem 8%", background: "var(--bg-page)" }}>
        <Reveal>
          <div style={{ textAlign: "center", maxWidth: "720px", margin: "0 auto 4.5rem" }}>
            <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1rem" }}>
              [ Touch, Feel & Experience ]
            </span>
            <h2 className="serif" style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", color: "var(--text-primary)", fontWeight: 400, marginBottom: "1.2rem" }}>
              Our Pune Design Atelier
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.02rem", lineHeight: 1.8 }}>
              Step inside our 3,600 sq ft experiential atelier at Erandwane. Sample imported Italian marble slabs, walk through full-scale modular kitchens with German Blum hardware, test circadian lighting simulations, and visualize your residence in immersive 3D VR.
            </p>
          </div>
        </Reveal>

        {/* Featured Pune Studio Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="responsive-two-col"
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-subtle)",
            padding: "clamp(1.5rem, 4vw, 3.5rem)",
            boxShadow: "var(--card-shadow)",
            borderRadius: "4px",
            alignItems: "center",
            marginBottom: "6rem",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
              <span style={{ background: "#e8651c", color: "#fff", fontSize: "0.65rem", letterSpacing: "2px", textTransform: "uppercase", padding: "0.35rem 0.9rem" }}>
                Flagship 3,600 sq ft Experience Center
              </span>
              <span style={{ fontSize: "0.75rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--text-muted)" }}>
                Erandwane, Karve Road
              </span>
            </div>

            <h3 className="serif" style={{ fontSize: "2.6rem", fontWeight: 400, marginBottom: "0.5rem", color: "var(--text-primary)" }}>
              Pune Studio &amp; Experience Center
            </h3>
            <p style={{ color: "#e8651c", fontSize: "0.85rem", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "2rem" }}>
              Studio Lead: Tanvi Deshmukh (Design Director) &amp; Principal Architects
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.3rem", marginBottom: "2.5rem" }}>
              {/* Address */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                <MapPin size={18} color="#e8651c" style={{ flexShrink: 0, marginTop: "4px" }} />
                <span>
                  <strong style={{ color: "var(--text-primary)" }}>B8, New Meenal Society</strong>, Nal stop chowk, Karve Road, Erandwane, Pune, Maharashtra 411004.
                </span>
              </div>

              {/* Office Hours */}
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                <Clock size={18} color="#e8651c" style={{ flexShrink: 0 }} />
                <span>
                  Office Hours: <strong style={{ color: "var(--text-primary)" }}>Monday – Saturday: 10:00 AM – 7:00 PM</strong> (Sunday by prior appointment)
                </span>
              </div>

              {/* Direct Phones */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem", color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem", width: "100%" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                      <Phone size={16} color="#e8651c" />
                      <WhatsAppIcon size={16} color="#25D366" />
                    </span>
                    <a href="tel:+919970180947" style={{ color: "var(--text-primary)", fontWeight: 600, textDecoration: "none" }}>
                      +91 99701 80947
                    </a>
                    <span style={{ fontSize: "0.7rem", color: "#25D366", background: "rgba(37, 211, 102, 0.12)", padding: "2px 7px", borderRadius: "3px", fontWeight: 500 }}>
                      Call &amp; WhatsApp
                    </span>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
                    <span style={{ display: "inline-flex", alignItems: "center" }}>
                      <Phone size={16} color="#e8651c" />
                    </span>
                    <a href="tel:+918999923438" style={{ color: "var(--text-primary)", fontWeight: 600, textDecoration: "none" }}>
                      +91 89999 23438
                    </a>
                    <span style={{ fontSize: "0.7rem", color: "var(--text-secondary)", background: "var(--bg-surface-elevated)", padding: "2px 7px", borderRadius: "3px", fontWeight: 500 }}>
                      Call Only
                    </span>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                <Mail size={18} color="#e8651c" style={{ flexShrink: 0 }} />
                <a href="mailto:design@vividinteriorspune.com" style={{ color: "var(--text-primary)", textDecoration: "none" }}>
                  design@vividinteriorspune.com
                </a>
              </div>
            </div>

            {/* Atelier Amenities */}
            <div style={{ marginBottom: "2.5rem" }}>
              <span style={{ fontSize: "0.72rem", letterSpacing: "2px", textTransform: "uppercase", color: "var(--text-primary)", fontWeight: 600, display: "block", marginBottom: "1rem" }}>
                Pune Experience Center Highlights:
              </span>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.75rem" }}>
                {[
                  "3,600 sq ft Tactile Material Atelier",
                  "Full VR 3D Walkthrough Pod",
                  "Italian Marble & Quartzite Library",
                  "Modular Kitchen & Blum Systems",
                  "Circadian 2400K–4000K Lighting Lab",
                  "Private Consultation Pod & Coffee Bar",
                ].map((am, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.6rem", color: "var(--text-secondary)", fontSize: "0.86rem" }}>
                    <Check size={14} color="#e8651c" style={{ flexShrink: 0 }} />
                    <span>{am}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: "flex", gap: "1.2rem", flexWrap: "wrap", alignItems: "center" }}>
              <ForgeButton href="/contact" variant="shimmer">
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                  <LetterRoll text="BOOK PUNE STUDIO VISIT" />
                  <ArrowRight size={15} />
                </span>
              </ForgeButton>
              <a
                href="https://www.google.com/maps/dir//Vivid+Interiors+-+Interior+Designers+in+Kothrud+Pune,+Residential,+Commercial,+Industrial+Interior,+B8,+New+Meenal+Society,+Nal+stop+chowk,+Karve+Rd,+Erandwane,+Pune,+Maharashtra+411004/@18.5085376,73.8299881,15z"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-theme"
              >
                <LetterRoll text="GET DIRECTIONS" />
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div style={{ position: "relative", height: "520px", borderRadius: "4px", overflow: "hidden" }}>
            <Image src="/images/locations_studio.jpg" alt="Vivid Interiors Pune Flagship Studio" fill style={{ objectFit: "cover" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)" }} />
            <div style={{ position: "absolute", bottom: "1.8rem", left: "1.8rem", color: "#fff" }}>
              <span style={{ fontSize: "0.72rem", letterSpacing: "2px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "0.3rem" }}>
                Vivid Experience Center
              </span>
              <h4 className="serif" style={{ fontSize: "1.5rem", fontWeight: 400, color: "#fff" }}>
                Erandwane, Karve Road · Pune
              </h4>
            </div>
          </div>
        </motion.div>

        {/* ═══════════════ PUNE NEIGHBORHOODS SERVED ═══════════════ */}
        <div>
          <Reveal>
            <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 3.5rem" }}>
              <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "0.8rem" }}>
                [ Prime Localities We Serve ]
              </span>
              <h3 className="serif" style={{ fontSize: "clamp(2rem, 3.2vw, 2.8rem)", color: "var(--text-primary)", fontWeight: 400, marginBottom: "1rem" }}>
                Luxury Interiors Across Pune
              </h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.96rem", lineHeight: 1.7 }}>
                Our turnkey architecture, interior design, and site supervision teams actively execute luxury residential homes, penthouses, villas, and corporate offices across every major Pune neighborhood.
              </p>
            </div>
          </Reveal>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2rem" }}>
            {puneLocalities.map((loc, idx) => (
              <motion.div
                key={loc.name}
                className="forge-card"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                style={{
                  background: "var(--bg-card)",
                  borderColor: "var(--border-subtle)",
                  padding: "2.2rem",
                  borderRadius: "4px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.6rem" }}>
                    <MapPin size={16} color="#e8651c" />
                    <h4 className="serif" style={{ fontSize: "1.45rem", fontWeight: 400, color: "var(--text-primary)" }}>
                      {loc.name}
                    </h4>
                  </div>

                  <span style={{ fontSize: "0.74rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "0.8rem", fontWeight: 600 }}>
                    {loc.scope}
                  </span>

                  <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.65, marginBottom: "1rem" }}>
                    {loc.highlight}
                  </p>
                </div>

                <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: "1rem" }}>
                  <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px", display: "block", marginBottom: "0.2rem" }}>
                    Key Areas / Landmarks:
                  </span>
                  <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", margin: 0, lineHeight: 1.5 }}>
                    {loc.landmarks}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ NRI & REMOTE DESIGN SECTION ═══════════════ */}
      <section className="responsive-section" style={{ background: "var(--bg-primary, #f7f6f2)", color: "var(--text-primary, #121212)", borderTop: "1px solid var(--border-subtle)" }}>
        <div className="responsive-equal-two-col site-max-width">
          <div>
            <Reveal direction="left">
              <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1.2rem" }}>
                [ Global Architectural Service ]
              </span>
              <h2 className="serif" style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", lineHeight: 1.15, marginBottom: "2rem", fontWeight: 400, color: "var(--text-primary)" }}>
                NRI &amp; International<br /><em>Remote Design for Pune Homes</em>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p style={{ lineHeight: 1.9, color: "var(--text-secondary)", marginBottom: "1.5rem", fontSize: "1.05rem" }}>
                Over 35% of our private residences in Pune are commissioned by clients living in Dubai, London, Singapore, New York, and the Bay Area who are building their dream homes in Koregaon Park, Kalyani Nagar, Baner, and Kothrud.
              </p>
              <p style={{ lineHeight: 1.9, color: "var(--text-muted)", marginBottom: "2.5rem" }}>
                We provide complete remote transparency: live 4K site cameras, weekly high-resolution video walkthroughs, digital milestone sign-offs, and VR headset presentations delivered directly to your overseas residence.
              </p>
              <div className="responsive-pillars-grid" style={{ marginBottom: "3rem" }}>
                {[
                  { title: "Timezone Harmony", desc: "Consultations scheduled to match your local timezone seamlessly." },
                  { title: "Weekly 4K Audits", desc: "Detailed video progress reports every Friday from your Pune site." },
                  { title: "Digital Escrow Security", desc: "Transparent milestone releases tied to verified completion." },
                  { title: "Zero Travel Needed", desc: "From architectural drawings to key handover without stepping on site." },
                ].map((item, idx) => (
                  <div key={idx} style={{ borderLeft: "2px solid #e8651c", paddingLeft: "1rem" }}>
                    <strong style={{ color: "var(--text-primary)", fontSize: "0.9rem", display: "block", marginBottom: "0.3rem" }}>{item.title}</strong>
                    <span style={{ color: "var(--text-muted)", fontSize: "0.82rem", lineHeight: 1.5, display: "block" }}>{item.desc}</span>
                  </div>
                ))}
              </div>
              <ForgeButton href="/contact" variant="shimmer">
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                  <LetterRoll text="SCHEDULE GLOBAL VIDEO CALL" />
                  <ArrowRight size={15} />
                </span>
              </ForgeButton>
            </Reveal>
          </div>

          <Reveal direction="right">
            <div style={{ position: "relative", height: "560px", borderRadius: "4px", overflow: "hidden" }}>
              <ParallaxImg src="/images/project_penthouse.jpg" alt="Remote architectural consultation for Pune properties" speed={0.1} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════ PUNE FLAGSHIP MAP ═══════════════ */}
      <GoogleMapEmbed
        title="Find Our Pune Atelier on the Map"
        subtitle="Visit our Pune Flagship Experience Center at Nal Stop Chowk, Karve Road, Erandwane (10:00 AM – 7:00 PM) — sample real materials, inspect joinery finishes, and meet our senior design architects."
      />
    </main>
  );
}
