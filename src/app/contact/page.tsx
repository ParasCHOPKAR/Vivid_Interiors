"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2, ChevronDown, ArrowRight } from "lucide-react";
import { PageHero, Reveal, MarqueeTicker, LetterRoll } from "@/components/SharedUI";
import GoogleMapEmbed from "@/components/GoogleMapEmbed";
import { InstagramIcon, FacebookIcon, YoutubeIcon, WhatsAppIcon } from "@/components/SocialIcons";

const contactFaqs = [
  {
    q: "How does the initial discovery consultation work?",
    a: "The initial 45-minute discovery consultation is held either at one of our design ateliers or over a high-definition video call. We discuss your floor plan, lifestyle preferences, timeline, and preliminary budget to outline spatial feasibility and conceptual direction.",
  },
  {
    q: "Is there a fee for the preliminary design consultation?",
    a: "Our initial discovery session is complimentary. Should you decide to proceed with our studio, we prepare a formal engagement contract with 3D visualization, detailed space plans, and a guaranteed itemized BOQ.",
  },
  {
    q: "Do you design projects outside Pune?",
    a: "Our flagship atelier and core execution teams are based in Pune (serving Kothrud, Erandwane, Koregaon Park, Baner, Kalyani Nagar, Viman Nagar, Hinjawadi, and surrounding areas). We also deliver turnkey luxury villas in nearby destinations such as Lonavala and Khandala, as well as comprehensive remote design management for NRI homeowners building in Pune.",
  },
  {
    q: "How early should we engage Vivid Interiors before receiving possession?",
    a: "We recommend engaging us 60 to 90 days before possession. This allows our architects to finalize spatial modifications, structural approvals, 3D renders, and material selections so civil work begins on day one of possession.",
  },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "Pune - Kothrud / Erandwane / Karve Road",
    propertyType: "Luxury Apartment",
    budget: "₹60L – ₹1.2 Cr",
    meetingType: "In-Person Studio Visit",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main style={{ overflowX: "hidden" }}>
      {/* ═══════════════ PAGE HERO ═══════════════ */}
      <PageHero
        tag="[ Start Your Project ]"
        title={
          <>
            Let's Build Something <span style={{ fontStyle: "italic", color: "#e8651c" }}>Extraordinary</span>
          </>
        }
        subtitle="Schedule a private consultation with our Principal Architects. Experience the fabrics, natural stones, and lighting in person at our studios."
        bgImage="/images/locations_studio.jpg"
        primaryCta={{ label: "FILL INQUIRY FORM", href: "#inquiry-form" }}
        secondaryCta={{ label: "OUR STUDIOS", href: "/locations" }}
      />

      {/* ═══════════════ TICKER ═══════════════ */}
      <MarqueeTicker text="Direct Senior Architect Consultation ✦ Guaranteed Fixed Pricing ✦ In-Studio Material Review ✦ Nationwide Presence ✦" />

      {/* ═══════════════ INQUIRY FORM & STUDIO CONTACT ═══════════════ */}
      <section id="inquiry-form" className="responsive-section" style={{ background: "#0d0d0d", color: "#fff" }}>
        <div className="responsive-two-col site-max-width" style={{ alignItems: "start" }}>
          {/* Form Side */}
          <div>
            <Reveal direction="left">
              <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1rem" }}>
                [ Private Consultation ]
              </span>
              <h2 className="serif" style={{ fontSize: "clamp(2.4rem, 4vw, 3.8rem)", fontWeight: 400, lineHeight: 1.15, marginBottom: "1.5rem" }}>
                Tell Us About<br /><em>Your Space</em>
              </h2>
              <p style={{ color: "#aaa", fontSize: "0.98rem", lineHeight: 1.8, marginBottom: "3rem" }}>
                Complete the brief form below and our Senior Architect will review your requirements and reach out within 24 business hours.
              </p>
            </Reveal>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  background: "#161616",
                  border: "1px solid #e8651c",
                  padding: "4rem 3rem",
                  textAlign: "center",
                  borderRadius: "4px",
                }}
              >
                <div style={{ width: "70px", height: "70px", borderRadius: "50%", background: "#e8651c", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", color: "#fff" }}>
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="serif" style={{ fontSize: "2.2rem", marginBottom: "1rem" }}>
                  Inquiry Received
                </h3>
                <p style={{ color: "#ccc", fontSize: "1.05rem", maxWidth: "450px", margin: "0 auto 2rem", lineHeight: 1.7 }}>
                  Thank you, <strong>{formData.name}</strong>. Our Senior Architect for <strong>{formData.city}</strong> will contact you at <strong>{formData.phone}</strong> to confirm your <strong>{formData.meetingType}</strong>.
                </p>
                <button
                  className="btn-ghost"
                  onClick={() => setSubmitted(false)}
                >
                  SEND ANOTHER MESSAGE
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.8rem" }}>
                <div className="responsive-form-grid">
                  <div>
                    <label style={{ fontSize: "0.72rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "#888", display: "block", marginBottom: "0.6rem" }}>
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikram Malhotra"
                      className="luxury-input"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: "0.72rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "#888", display: "block", marginBottom: "0.6rem" }}>
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. vikram@example.com"
                      className="luxury-input"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="responsive-form-grid">
                  <div>
                    <label style={{ fontSize: "0.72rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "#888", display: "block", marginBottom: "0.6rem" }}>
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 00000"
                      className="luxury-input"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: "0.72rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "#888", display: "block", marginBottom: "0.6rem" }}>
                      City / Property Location *
                    </label>
                    <select
                      className="luxury-select"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    >
                      <option value="Pune - Kothrud / Erandwane / Karve Road">Pune (Kothrud / Erandwane / Karve Rd)</option>
                      <option value="Pune - Koregaon Park / Kalyani Nagar">Pune (Koregaon Park / Kalyani Nagar / Boat Club)</option>
                      <option value="Pune - Baner / Balewadi / Aundh">Pune (Baner / Balewadi / Aundh)</option>
                      <option value="Pune - Shivaji Nagar / Model Colony / Prabhat Rd">Pune (Shivaji Nagar / Model Colony / Prabhat Rd)</option>
                      <option value="Pune - Viman Nagar / Kharadi / Magarpatta">Pune (Viman Nagar / Kharadi / Magarpatta)</option>
                      <option value="Pune - Hinjawadi / Wakad / Bavdhan">Pune (Hinjawadi / Wakad / Bavdhan)</option>
                      <option value="Pune Surrounds / Lonavala / Khandala">Pune Surrounds (Lonavala / Khandala Villa)</option>
                      <option value="Overseas / NRI (Building in Pune)">International / NRI Client (Building in Pune)</option>
                    </select>
                  </div>
                </div>

                <div className="responsive-form-grid">
                  <div>
                    <label style={{ fontSize: "0.72rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "#888", display: "block", marginBottom: "0.6rem" }}>
                      Property Scope *
                    </label>
                    <select
                      className="luxury-select"
                      value={formData.propertyType}
                      onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    >
                      <option value="Luxury Apartment">Luxury Apartment (3BHK / 4BHK)</option>
                      <option value="Sky Penthouse">Sky Penthouse / Duplex</option>
                      <option value="Independent Villa">Independent Villa / Bungalow</option>
                      <option value="Commercial Office">Executive Corporate Office</option>
                      <option value="Complete Renovation">Complete Architectural Renovation</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: "0.72rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "#888", display: "block", marginBottom: "0.6rem" }}>
                      Estimated Interior Budget
                    </label>
                    <select
                      className="luxury-select"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    >
                      <option value="₹35L – ₹60L">₹35 Lakhs – ₹60 Lakhs</option>
                      <option value="₹60L – ₹1.2 Cr">₹60 Lakhs – ₹1.2 Crore</option>
                      <option value="₹1.2 Cr – ₹2.5 Cr">₹1.2 Crore – ₹2.5 Crore</option>
                      <option value="₹2.5 Cr+">₹2.5 Crore+ (Ultra Luxury)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: "0.72rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "#888", display: "block", marginBottom: "0.6rem" }}>
                    Preferred Consultation Mode
                  </label>
                  <div className="responsive-grid-3">
                    {["In-Person Studio Visit", "Virtual 4K Video Call", "On-Site Assessment"].map((m) => (
                      <button
                        type="button"
                        key={m}
                        onClick={() => setFormData({ ...formData, meetingType: m })}
                        style={{
                          padding: "0.9rem",
                          border: formData.meetingType === m ? "1px solid #e8651c" : "1px solid rgba(255,255,255,0.12)",
                          background: formData.meetingType === m ? "rgba(232, 101, 28, 0.15)" : "transparent",
                          color: formData.meetingType === m ? "#fff" : "#aaa",
                          cursor: "pointer",
                          fontSize: "0.78rem",
                          letterSpacing: "0.5px",
                          transition: "all 0.2s ease",
                        }}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: "0.72rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "#888", display: "block", marginBottom: "0.6rem" }}>
                    Project Notes & Timeline Preferences
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your possession date, square footage, design aesthetic, and any specific requirements..."
                    className="luxury-textarea"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  className="forge-shimmer-btn"
                  style={{ width: "100%", justifyContent: "center", padding: "1.2rem", fontSize: "0.85rem" }}
                >
                  <LetterRoll text="SUBMIT INQUIRY FOR SENIOR ARCHITECT REVIEW" />
                  <span style={{ fontSize: "1rem", marginLeft: "4px" }}>→</span>
                </button>
              </form>
            )}
          </div>

          {/* Contact Details Side */}
          <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
            <Reveal direction="right">
              <div style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.08)", padding: "3rem", borderRadius: "4px" }}>
                <span style={{ fontSize: "0.72rem", letterSpacing: "2.5px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1.2rem" }}>
                  Direct Atelier Contact
                </span>
                <h3 className="serif" style={{ fontSize: "2rem", marginBottom: "2rem", fontWeight: 400 }}>
                  We Are At Your Service
                </h3>

                <div style={{ display: "flex", flexDirection: "column", gap: "1.8rem" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2rem" }}>
                    <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: "rgba(232,101,28,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Phone size={18} color="#e8651c" />
                    </div>
                    <div>
                      <span style={{ fontSize: "0.72rem", color: "#777", letterSpacing: "1.5px", textTransform: "uppercase", display: "block", marginBottom: "0.5rem" }}>Direct Phone Lines</span>
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
                          <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                            <Phone size={15} color="#e8651c" />
                            <WhatsAppIcon size={15} color="#25D366" />
                          </span>
                          <a href="tel:+919970180947" style={{ color: "#fff", fontSize: "1.05rem", fontWeight: 500, display: "block", textDecoration: "none" }}>+91 99701 80947</a>
                          <span style={{ fontSize: "0.7rem", color: "#25D366", background: "rgba(37, 211, 102, 0.14)", padding: "2px 7px", borderRadius: "3px", fontWeight: 500 }}>
                            Call &amp; WhatsApp
                          </span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", flexWrap: "wrap" }}>
                          <span style={{ display: "inline-flex", alignItems: "center" }}>
                            <Phone size={15} color="#e8651c" />
                          </span>
                          <a href="tel:+918999923438" style={{ color: "#fff", fontSize: "1.05rem", fontWeight: 500, display: "block", textDecoration: "none" }}>+91 89999 23438</a>
                          <span style={{ fontSize: "0.7rem", color: "#aaa", background: "rgba(255, 255, 255, 0.08)", padding: "2px 7px", borderRadius: "3px", fontWeight: 500 }}>
                            Call Only
                          </span>
                        </div>
                      </div>
                      <p style={{ color: "#777", fontSize: "0.8rem", marginTop: "0.5rem" }}>Available Mon – Sat, 10:00 AM – 7:00 PM</p>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2rem" }}>
                    <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: "rgba(232,101,28,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <MessageCircle size={18} color="#e8651c" />
                    </div>
                    <div>
                      <span style={{ fontSize: "0.72rem", color: "#777", letterSpacing: "1.5px", textTransform: "uppercase", display: "block", marginBottom: "0.3rem" }}>Instant WhatsApp Concierge</span>
                      <a href="https://wa.me/919970180947" target="_blank" rel="noopener noreferrer" style={{ color: "#25D366", fontSize: "1.05rem", fontWeight: 500 }}>
                        Chat with Design Concierge &nbsp;↗
                      </a>
                      <p style={{ color: "#777", fontSize: "0.8rem", marginTop: "0.2rem" }}>Average response within 15 minutes</p>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2rem" }}>
                    <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: "rgba(232,101,28,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Mail size={18} color="#e8651c" />
                    </div>
                    <div>
                      <span style={{ fontSize: "0.72rem", color: "#777", letterSpacing: "1.5px", textTransform: "uppercase", display: "block", marginBottom: "0.3rem" }}>Architectural Proposals</span>
                      <a href="mailto:design@vividinteriorspune.com" style={{ color: "#fff", fontSize: "1.05rem" }}>design@vividinteriorspune.com</a>
                      <p style={{ color: "#777", fontSize: "0.8rem", marginTop: "0.2rem" }}>Send architectural plans / drawings directly</p>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-start", gap: "1.2rem" }}>
                    <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: "rgba(232,101,28,0.12)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <MapPin size={18} color="#e8651c" />
                    </div>
                    <div>
                      <span style={{ fontSize: "0.72rem", color: "#777", letterSpacing: "1.5px", textTransform: "uppercase", display: "block", marginBottom: "0.3rem" }}>Flagship Headquarters</span>
                      <p style={{ color: "#ddd", fontSize: "0.92rem", lineHeight: 1.6 }}>B8, New Meenal Society, Nal stop chowk, Karve Road, Erandwane, Pune, Maharashtra 411004.</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Studio Hours Card */}
            <Reveal direction="right" delay={0.15}>
              <div style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.08)", padding: "2.5rem", borderRadius: "4px" }}>
                <span style={{ fontSize: "0.72rem", letterSpacing: "2.5px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1rem" }}>
                  Visiting Hours
                </span>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: "1rem", marginBottom: "1rem" }}>
                  <span style={{ color: "#aaa" }}>Monday – Saturday</span>
                  <strong style={{ color: "#fff" }}>10:00 AM – 7:00 PM</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "#aaa" }}>Sunday</span>
                  <span style={{ color: "#e8651c" }}>By Advance Appointment</span>
                </div>
              </div>
            </Reveal>

            {/* Official Social Media Card */}
            <Reveal direction="right" delay={0.25}>
              <div style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.08)", padding: "2.5rem", borderRadius: "4px" }}>
                <span style={{ fontSize: "0.72rem", letterSpacing: "2.5px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1rem" }}>
                  Connect on Social Media
                </span>
                <p style={{ color: "#888", fontSize: "0.85rem", lineHeight: 1.6, marginBottom: "1.5rem" }}>
                  Explore daily on-site carpentry, design ideation, and completed homes across Pune.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem" }}>
                  <a
                    href="https://www.instagram.com/vivid_interiors_developers/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.6rem",
                      padding: "0.85rem 1rem",
                      borderRadius: "4px",
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "#fff",
                      textDecoration: "none",
                      fontSize: "0.78rem",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#e8651c";
                      e.currentTarget.style.color = "#e8651c";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                      e.currentTarget.style.color = "#fff";
                    }}
                  >
                    <InstagramIcon size={16} color="#e8651c" />
                    <span>Instagram</span>
                  </a>

                  <a
                    href="https://www.facebook.com/vividinteriorspune/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.6rem",
                      padding: "0.85rem 1rem",
                      borderRadius: "4px",
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "#fff",
                      textDecoration: "none",
                      fontSize: "0.78rem",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#1877F2";
                      e.currentTarget.style.color = "#1877F2";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                      e.currentTarget.style.color = "#fff";
                    }}
                  >
                    <FacebookIcon size={16} color="#1877F2" />
                    <span>Facebook</span>
                  </a>

                  <a
                    href="https://www.youtube.com/channel/UCeGNUunmmJuyLsbioeN31-g"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.6rem",
                      padding: "0.85rem 1rem",
                      borderRadius: "4px",
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "#fff",
                      textDecoration: "none",
                      fontSize: "0.78rem",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#FF0000";
                      e.currentTarget.style.color = "#FF0000";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                      e.currentTarget.style.color = "#fff";
                    }}
                  >
                    <YoutubeIcon size={16} color="#FF0000" />
                    <span>YouTube</span>
                  </a>

                  <a
                    href="https://wa.me/919970180947"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.6rem",
                      padding: "0.85rem 1rem",
                      borderRadius: "4px",
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "#fff",
                      textDecoration: "none",
                      fontSize: "0.78rem",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#25D366";
                      e.currentTarget.style.color = "#25D366";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                      e.currentTarget.style.color = "#fff";
                    }}
                  >
                    <WhatsAppIcon size={16} color="#25D366" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════ GOOGLE MAP EMBED SECTION ═══════════════ */}
      <GoogleMapEmbed
        title="Find Our Pune Studio on the Map"
        subtitle="Located at Nal Stop Chowk, Karve Road, Erandwane — welcoming clients for architecture, interior, and turnkey contracting consultations."
      />

      {/* ═══════════════ FREQUENTLY ASKED QUESTIONS ═══════════════ */}
      <section style={{ padding: "8rem 8%", background: "var(--bg-page)" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          <Reveal>
            <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1rem", textAlign: "center" }}>
              [ Frequently Asked Questions ]
            </span>
            <h2 className="serif" style={{ fontSize: "clamp(2.2rem, 3.5vw, 3.4rem)", textAlign: "center", marginBottom: "4rem", fontWeight: 400, color: "var(--text-primary)" }}>
              Before Your Consultation
            </h2>
          </Reveal>

          <div>
            {contactFaqs.map((faq, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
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
                    padding: "1.6rem 0",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    color: "var(--text-primary)",
                  }}
                >
                  <span className="serif" style={{ fontSize: "1.25rem", fontWeight: 400, color: "var(--text-primary)" }}>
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
