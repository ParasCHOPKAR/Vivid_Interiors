"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Briefcase,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Phone,
  Mail,
  Compass,
  Building2,
  Layers,
  Send,
  X,
  UserCheck,
  FileText,
  Award,
} from "lucide-react";
import { PageHero, Reveal, MarqueeTicker, ForgeButton, LetterRoll } from "@/components/SharedUI";
import { WhatsAppIcon } from "@/components/SocialIcons";

interface JobOpening {
  id: string;
  title: string;
  dept: "Interior Design" | "Architecture & Execution" | "3D & Visualization" | "Project Management";
  location: string;
  experience: string;
  type: string;
  overview: string;
  responsibilities: string[];
  qualifications: string[];
}

const JOB_OPENINGS: JobOpening[] = [
  {
    id: "sr-interior-designer",
    title: "Senior Interior Designer (Luxury Residential & Villas)",
    dept: "Interior Design",
    location: "Erandwane, Pune",
    experience: "4 – 7 Years",
    type: "Full-Time",
    overview:
      "Lead high-end apartment (3BHK, 4BHK) and private villa projects from concept to final styling. You will collaborate directly with clients and guide our draftspersons in creating bespoke spatial living environments.",
    responsibilities: [
      "Translate client lifestyle aspirations into bespoke architectural layouts, moodboards, and material curations.",
      "Spearhead selections of natural veneers, Italian marbles, certified marine ply, German hardware (Blum, Hafele), and ambient lighting.",
      "Present high-fidelity 3D concepts and 2D working drawings to executive clients with articulate design rationale.",
      "Coordinate with on-site project architects and master craftsmen to ensure design intent is executed with millimeter accuracy.",
    ],
    qualifications: [
      "Degree or Diploma in Interior Design or Architecture (B.Arch / B.Des / Diploma Interior).",
      "Proficiency in AutoCAD, SketchUp, Photoshop, and presentation platforms.",
      "Extensive knowledge of residential millwork, modular systems, civil finishes, and false ceiling details.",
      "Exceptional client communication, project presentation, and aesthetic judgment.",
    ],
  },
  {
    id: "turnkey-project-architect",
    title: "Turnkey Project Architect & Site Execution Engineer",
    dept: "Architecture & Execution",
    location: "Pune Project Sites",
    experience: "3 – 6 Years",
    type: "Full-Time",
    overview:
      "Manage turnkey site operations for prime residential and commercial projects. Responsible for civil coordination, MEP execution, contractor management, BOQ compliance, and uncompromising quality control.",
    responsibilities: [
      "Supervise daily on-site site activities: civil alterations, electrical, plumbing, POP ceiling, tiling, and carpentry.",
      "Verify structural drawings, service layouts, and technical clearances before execution commences.",
      "Manage vendors, specialized trade contractors, and master craftsmen according to strict delivery schedules.",
      "Conduct rigorous milestone quality inspections and maintain itemized bill of quantities (BOQ) reconciliation.",
    ],
    qualifications: [
      "B.Arch / B.E. / B.Tech Civil or Construction Management.",
      "Demonstrated experience in turnkey residential or commercial interior site execution in Pune.",
      "Strong capability in reading architectural working drawings, MEP schematics, and tracking timeline milestones.",
      "Firm leadership skills, problem-solving mindset, and dedication to safety and finishing perfection.",
    ],
  },
  {
    id: "3d-visualizer",
    title: "3D Architectural Visualizer & Walkthrough Artist",
    dept: "3D & Visualization",
    location: "Erandwane, Pune",
    experience: "2 – 5 Years",
    type: "Full-Time",
    overview:
      "Craft hyper-realistic 3D interior renders and cinematic architectural walkthroughs that articulate luxury living and bring conceptual blueprints to life.",
    responsibilities: [
      "Model detailed 3D interior architecture from 2D CAD layouts and rough design sketches.",
      "Execute complex lighting setups (daylight, dusk ambient, architectural luminaire) replicating authentic luxury atmospheres.",
      "Apply physically accurate materials, textures, fabrics, reflections, and veneer grains.",
      "Produce cinematic 4K camera animations, 360-degree interactive virtual tours, and post-production in Photoshop/After Effects.",
    ],
    qualifications: [
      "Expert command of 3ds Max, V-Ray / Corona Renderer, Lumion, SketchUp, and Adobe Photoshop.",
      "Keen architectural eye for scale, photographic composition, color temperature, and interior styling.",
      "Strong portfolio demonstrating high-resolution residential and commercial interior visualization.",
    ],
  },
  {
    id: "modular-kitchen-detailer",
    title: "Modular Kitchen & Furniture Detailer (Joinery Engineer)",
    dept: "Interior Design",
    location: "Erandwane Studio, Pune",
    experience: "2 – 4 Years",
    type: "Full-Time",
    overview:
      "Develop precision shop drawings, cutting lists, and hardware configurations for modular kitchens, bespoke wardrobes, vanities, and entertainment units.",
    responsibilities: [
      "Draft comprehensive 2D production drawings for modular cabinetry, Blum/Hafele hardware fittings, and internal organizers.",
      "Verify site measurements and translate space realities into factory manufacturing cut-lists.",
      "Coordinate with OEM manufacturing partners and ensure flawless assembly tolerances during site installation.",
      "Assist design leads with ergonomics, appliance integration, and finish selections (acrylic, PU, veneer, laminate).",
    ],
    qualifications: [
      "Diploma / Degree in Interior Design, Mechanical Drafting, or Woodworking Technology.",
      "Strong technical drawing capability in AutoCAD with in-depth knowledge of modular cabinetry standards.",
      "Familiarity with hardware systems (tandem boxes, lift-ups, corner carousels, profile handles).",
    ],
  },
  {
    id: "jr-interior-designer",
    title: "Junior Interior Designer & Draftsperson",
    dept: "Interior Design",
    location: "Erandwane, Pune",
    experience: "1 – 3 Years",
    type: "Full-Time",
    overview:
      "Support senior designers across all stages of project preparation: working drawings, electrical layouts, material boards, and vendor coordination.",
    responsibilities: [
      "Produce detailed 2D architectural working drawings: furniture plans, electrical circuits, flooring patterns, and ceiling designs.",
      "Curate physical material boards with veneer swatches, tile samples, metal profiles, and fabric textures.",
      "Assist in client meetings by noting minutes, specifications, and updating design iteration packages.",
      "Participate in site visits to observe execution alignment with drawing revisions.",
    ],
    qualifications: [
      "Diploma or Degree in Interior Design or Architecture.",
      "Proficient in AutoCAD, SketchUp, MS Office, and design documentation.",
      "Eager to learn, detail-oriented, with passion for contemporary and classical interior aesthetics.",
    ],
  },
  {
    id: "client-relations-mgr",
    title: "Business Development & Client Relations Manager",
    dept: "Project Management",
    location: "Pune",
    experience: "2 – 6 Years",
    type: "Full-Time",
    overview:
      "Serve as the trusted first impression of Vivid Interiors for luxury homeowners and commercial stakeholders. Nurture client inquiries, facilitate initial consultations, and manage the onboarding pipeline.",
    responsibilities: [
      "Engage with prospective homeowners, real estate developers, and corporate executives reaching out to our studio.",
      "Conduct preliminary discovery calls to understand property scope, timeline, and design expectations.",
      "Collaborate with the principal design team to prepare bespoke engagement proposals and budget frameworks.",
      "Cultivate enduring relationships with premier real estate brokers, architects, and luxury property consultants across Pune.",
    ],
    qualifications: [
      "Graduate / MBA in Marketing, Business, or Interior Architecture.",
      "Prior experience in high-ticket client relationships, luxury interiors, real estate, or architecture consulting.",
      "Polished interpersonal presence, articulate verbal and written communication in English, Marathi, and Hindi.",
    ],
  },
];

const PERKS = [
  {
    icon: Award,
    title: "High-Caliber Portfolio",
    desc: "Shape landmark penthouses, luxury villas, and commercial workplaces across Pune that stand the test of time.",
  },
  {
    icon: Compass,
    title: "End-to-End Turnkey Exposure",
    desc: "Gain hands-on experience bridging conceptual 3D renders with real-world material procurement and civil craftsmanship.",
  },
  {
    icon: Sparkles,
    title: "Tech-Forward Studio",
    desc: "Work with cutting-edge 3D modeling, VR walkthrough tech, and streamlined project management software.",
  },
  {
    icon: Building2,
    title: "Prime Erandwane Studio",
    desc: "Collaborate in a modern design atelier on Karve Road, Erandwane with material libraries, coffee bar, and creative vibes.",
  },
  {
    icon: Clock,
    title: "Balanced Studio Hours",
    desc: "We respect creative energy. Our structured 10:00 AM – 7:00 PM hours encourage focused output without burnout.",
  },
  {
    icon: UserCheck,
    title: "Direct Leadership Mentorship",
    desc: "Work side-by-side with experienced principal architects and design directors with accelerated leadership growth.",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Application & Portfolio Review",
    desc: "Submit your resume and design portfolio. Our design directors review your creative work within 48 business hours.",
  },
  {
    num: "02",
    title: "Discovery Interaction",
    desc: "A 30-minute introductory conversation (in-person or video) covering your design philosophy, career goals, and studio culture fit.",
  },
  {
    num: "03",
    title: "Design / Technical Task",
    desc: "A brief, practical assignment to showcase your spatial thinking, CAD detailing, visualization, or site management acumen.",
  },
  {
    num: "04",
    title: "Studio Immersion & Offer",
    desc: "Visit our Erandwane atelier, meet the creative team, discuss compensation, and receive your formal offer to begin crafting spaces.",
  },
];

export default function CareersPage() {
  const [selectedDept, setSelectedDept] = useState<string>("All");
  const [activeJob, setActiveJob] = useState<JobOpening | null>(null);
  const [applicationModalOpen, setApplicationModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Application form fields
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [applicantPhone, setApplicantPhone] = useState("");
  const [applicantRole, setApplicantRole] = useState(JOB_OPENINGS[0].title);
  const [applicantExperience, setApplicantExperience] = useState("3-5 Years");
  const [applicantPortfolio, setApplicantPortfolio] = useState("");
  const [applicantNotes, setApplicantNotes] = useState("");

  const filteredJobs =
    selectedDept === "All"
      ? JOB_OPENINGS
      : JOB_OPENINGS.filter((j) => j.dept === selectedDept);

  const handleApplyClick = (job: JobOpening) => {
    setActiveJob(job);
    setApplicantRole(job.title);
    setApplicationModalOpen(true);
    setSubmitted(false);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const generateWhatsAppApplication = () => {
    const text = encodeURIComponent(
      `Hello Vivid Interiors Team,\n\nI would like to apply for the position: *${applicantRole}*.\n\n*Name:* ${applicantName || "Candidate"}\n*Phone:* ${applicantPhone}\n*Email:* ${applicantEmail}\n*Experience:* ${applicantExperience}\n*Portfolio Link:* ${applicantPortfolio || "Will share on request"}\n\n*Message:* ${applicantNotes || "Looking forward to speaking with you."}`
    );
    return `https://wa.me/919970180947?text=${text}`;
  };

  const generateMailtoApplication = () => {
    const subject = encodeURIComponent(`Application: ${applicantRole} - ${applicantName || "Candidate"}`);
    const body = encodeURIComponent(
      `Dear Vivid Interiors Hiring Team,\n\nI am applying for the role of ${applicantRole}.\n\nName: ${applicantName}\nPhone: ${applicantPhone}\nEmail: ${applicantEmail}\nExperience: ${applicantExperience}\nPortfolio / Work Link: ${applicantPortfolio}\n\nAbout My Background:\n${applicantNotes}\n\nBest regards,\n${applicantName}`
    );
    return `mailto:design@vividinteriorspune.com?subject=${subject}&body=${body}`;
  };

  return (
    <div style={{ background: "var(--bg-page, #faf9f6)", color: "var(--text-primary, #111)", minHeight: "100vh" }}>
      {/* ─────────────────────────────────────────────────────────────
          1. HERO SECTION
          ───────────────────────────────────────────────────────────── */}
      <PageHero
        tag="CAREERS AT VIVID INTERIORS"
        title="Shape Spaces. Build Legacy."
        subtitle="We are Pune's foremost architectural, interior design, and turnkey execution studio. We are searching for visionary creators, detail architects, and master site coordinators to engineer extraordinary environments."
        bgImage="/images/locations_studio.jpg"
        primaryCta={{ label: "EXPLORE OPENINGS", href: "#openings" }}
        secondaryCta={{ label: "CONNECT ON WHATSAPP", href: "https://wa.me/919970180947" }}
      />

      {/* ─────────────────────────────────────────────────────────────
          2. STUDIO CULTURE & HIGHLIGHTS
          ───────────────────────────────────────────────────────────── */}
      <section style={{ padding: "6.5rem 8%", background: "var(--bg-page, #faf9f6)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2.5rem", alignItems: "center", marginBottom: "5rem" }}>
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
                [ The Vivid Atelier Experience ]
              </span>
              <h2
                className="serif"
                style={{
                  fontSize: "clamp(2.2rem, 3.8vw, 3.2rem)",
                  lineHeight: 1.15,
                  fontWeight: 400,
                  color: "var(--text-primary, #111)",
                  marginBottom: "1.4rem",
                }}
              >
                Where Passionate Craftsmen & Visionary Designers Meet
              </h2>
              <p style={{ color: "var(--text-secondary, #555)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "1.5rem" }}>
                Founded in 2018 in Erandwane, Pune, Vivid Interiors operates with one uncompromising motto: <em>Where Imagination Meets Interiors</em>. We don't just draw plans—we construct them with our own vetted civil craftsmen, joinery units, and on-site engineering supervision.
              </p>
              <p style={{ color: "var(--text-secondary, #555)", fontSize: "0.95rem", lineHeight: 1.8 }}>
                Whether designing a bespoke penthouse on Karve Road, an ultra-luxury bungalow in Baner, or a commanding corporate headquarters in Hinjawadi, every member of our team has a voice and the creative autonomy to innovate.
              </p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
              <div
                style={{
                  background: "var(--bg-card, #f2efe9)",
                  padding: "2rem 1.8rem",
                  borderRadius: "8px",
                  border: "1px solid var(--border-subtle, rgba(0,0,0,0.06))",
                }}
              >
                <span className="serif" style={{ fontSize: "2.8rem", color: "#e8651c", display: "block", lineHeight: 1 }}>
                  250+
                </span>
                <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-primary, #111)", marginTop: "0.6rem", display: "block" }}>
                  Completed Handed-Overs
                </span>
                <p style={{ fontSize: "0.78rem", color: "var(--text-muted, #777)", margin: "0.4rem 0 0", lineHeight: 1.5 }}>
                  Residential villas, apartments, and corporate venues across Pune.
                </p>
              </div>

              <div
                style={{
                  background: "var(--bg-card, #f2efe9)",
                  padding: "2rem 1.8rem",
                  borderRadius: "8px",
                  border: "1px solid var(--border-subtle, rgba(0,0,0,0.06))",
                }}
              >
                <span className="serif" style={{ fontSize: "2.8rem", color: "#e8651c", display: "block", lineHeight: 1 }}>
                  2018
                </span>
                <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-primary, #111)", marginTop: "0.6rem", display: "block" }}>
                  Established Atelier
                </span>
                <p style={{ fontSize: "0.78rem", color: "var(--text-muted, #777)", margin: "0.4rem 0 0", lineHeight: 1.5 }}>
                  7+ years of consistent execution excellence in Maharashtra.
                </p>
              </div>

              <div
                style={{
                  background: "var(--bg-card, #f2efe9)",
                  padding: "2rem 1.8rem",
                  borderRadius: "8px",
                  border: "1px solid var(--border-subtle, rgba(0,0,0,0.06))",
                }}
              >
                <span className="serif" style={{ fontSize: "2.8rem", color: "#e8651c", display: "block", lineHeight: 1 }}>
                  100%
                </span>
                <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-primary, #111)", marginTop: "0.6rem", display: "block" }}>
                  In-House Execution
                </span>
                <p style={{ fontSize: "0.78rem", color: "var(--text-muted, #777)", margin: "0.4rem 0 0", lineHeight: 1.5 }}>
                  End-to-end turnkey civil, carpentry, and MEP management.
                </p>
              </div>

              <div
                style={{
                  background: "var(--bg-card, #f2efe9)",
                  padding: "2rem 1.8rem",
                  borderRadius: "8px",
                  border: "1px solid var(--border-subtle, rgba(0,0,0,0.06))",
                }}
              >
                <span className="serif" style={{ fontSize: "2.8rem", color: "#e8651c", display: "block", lineHeight: 1 }}>
                  10-Yr
                </span>
                <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-primary, #111)", marginTop: "0.6rem", display: "block" }}>
                  Warranty Standard
                </span>
                <p style={{ fontSize: "0.78rem", color: "var(--text-muted, #777)", margin: "0.4rem 0 0", lineHeight: 1.5 }}>
                  Uncompromising structural, hardware, and woodwork integrity.
                </p>
              </div>
            </div>
          </div>

          {/* Perks Grid */}
          <div style={{ marginBottom: "2rem" }}>
            <span
              style={{
                fontSize: "0.72rem",
                letterSpacing: "3px",
                textTransform: "uppercase",
                color: "#e8651c",
                display: "block",
                marginBottom: "0.8rem",
                fontWeight: 600,
                textAlign: "center",
              }}
            >
              [ Life At Vivid ]
            </span>
            <h3
              className="serif"
              style={{
                fontSize: "clamp(2rem, 3.2vw, 2.8rem)",
                textAlign: "center",
                fontWeight: 400,
                color: "var(--text-primary, #111)",
                marginBottom: "3.5rem",
              }}
            >
              What It Means to Build with Us
            </h3>

            <div className="responsive-cards-grid">
              {PERKS.map((perk, idx) => {
                const IconComponent = perk.icon;
                return (
                  <div
                    key={idx}
                    style={{
                      background: "var(--bg-card, #ffffff)",
                      padding: "2.2rem 2rem",
                      borderRadius: "8px",
                      border: "1px solid var(--border-subtle, rgba(0,0,0,0.08))",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      transition: "all 0.3s ease",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          width: "44px",
                          height: "44px",
                          borderRadius: "8px",
                          background: "rgba(232, 101, 28, 0.12)",
                          color: "#e8651c",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          marginBottom: "1.2rem",
                        }}
                      >
                        <IconComponent size={22} />
                      </div>
                      <h4 style={{ fontSize: "1.15rem", fontWeight: 600, color: "var(--text-primary, #111)", marginBottom: "0.6rem" }}>
                        {perk.title}
                      </h4>
                      <p style={{ fontSize: "0.9rem", color: "var(--text-secondary, #666)", lineHeight: 1.65, margin: 0 }}>
                        {perk.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. CURRENT JOB OPENINGS SECTION
          ───────────────────────────────────────────────────────────── */}
      <section id="openings" style={{ padding: "6.5rem 8%", background: "var(--bg-card, #f4f1eb)", borderTop: "1px solid var(--border-subtle, rgba(0,0,0,0.06))", borderBottom: "1px solid var(--border-subtle, rgba(0,0,0,0.06))" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "2rem", marginBottom: "3rem" }}>
            <div>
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
                [ Open Opportunities ]
              </span>
              <h2
                className="serif"
                style={{
                  fontSize: "clamp(2.2rem, 3.8vw, 3.2rem)",
                  lineHeight: 1.15,
                  fontWeight: 400,
                  color: "var(--text-primary, #111)",
                  margin: 0,
                }}
              >
                Join Our Pune Atelier
              </h2>
            </div>

            {/* Department Filter Pills */}
            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
              {["All", "Interior Design", "Architecture & Execution", "3D & Visualization", "Project Management"].map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  style={{
                    padding: "0.55rem 1.1rem",
                    borderRadius: "999px",
                    fontSize: "0.75rem",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    border: selectedDept === dept ? "1px solid #e8651c" : "1px solid var(--border-subtle, rgba(0,0,0,0.12))",
                    background: selectedDept === dept ? "#e8651c" : "var(--bg-page, #fff)",
                    color: selectedDept === dept ? "#fff" : "var(--text-secondary, #555)",
                    fontWeight: 600,
                    transition: "all 0.25s ease",
                  }}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          {/* Job Openings List */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                style={{
                  background: "var(--bg-page, #ffffff)",
                  borderRadius: "10px",
                  border: "1px solid var(--border-subtle, rgba(0,0,0,0.08))",
                  padding: "2.4rem 2.2rem",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
                  transition: "all 0.3s ease",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1.5rem", marginBottom: "1.2rem" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.8rem", marginBottom: "0.6rem", flexWrap: "wrap" }}>
                      <span
                        style={{
                          fontSize: "0.68rem",
                          letterSpacing: "1.5px",
                          textTransform: "uppercase",
                          color: "#e8651c",
                          background: "rgba(232, 101, 28, 0.1)",
                          padding: "3px 10px",
                          borderRadius: "4px",
                          fontWeight: 600,
                        }}
                      >
                        {job.dept}
                      </span>
                      <span
                        style={{
                          fontSize: "0.68rem",
                          letterSpacing: "1px",
                          textTransform: "uppercase",
                          color: "#666",
                          background: "var(--bg-card, #f0eee9)",
                          padding: "3px 10px",
                          borderRadius: "4px",
                        }}
                      >
                        {job.type}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontSize: "1.45rem",
                        fontWeight: 600,
                        color: "var(--text-primary, #111)",
                        lineHeight: 1.3,
                        margin: 0,
                      }}
                    >
                      {job.title}
                    </h3>
                  </div>

                  <div style={{ display: "flex", gap: "0.8rem", alignItems: "center" }}>
                    <button
                      type="button"
                      onClick={() => handleApplyClick(job)}
                      className="btn-orange"
                      style={{
                        padding: "0.75rem 1.6rem",
                        fontSize: "0.8rem",
                        letterSpacing: "1.2px",
                        textTransform: "uppercase",
                        fontWeight: 600,
                        borderRadius: "4px",
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      Apply Now
                    </button>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "1.8rem", flexWrap: "wrap", color: "var(--text-muted, #777)", fontSize: "0.85rem", marginBottom: "1.4rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    <MapPin size={15} color="#e8651c" />
                    <span>{job.location}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                    <Briefcase size={15} color="#e8651c" />
                    <span>Experience: {job.experience}</span>
                  </div>
                </div>

                <p style={{ color: "var(--text-secondary, #555)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "1.8rem" }}>
                  {job.overview}
                </p>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.8rem", borderTop: "1px solid var(--border-subtle, rgba(0,0,0,0.06))", paddingTop: "1.5rem" }}>
                  <div>
                    <h4 style={{ fontSize: "0.75rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--text-primary, #111)", marginBottom: "0.8rem", fontWeight: 700 }}>
                      Key Responsibilities:
                    </h4>
                    <ul style={{ margin: 0, paddingLeft: "1.2rem", color: "var(--text-secondary, #666)", fontSize: "0.88rem", lineHeight: 1.7 }}>
                      {job.responsibilities.map((r, i) => (
                        <li key={i} style={{ marginBottom: "0.4rem" }}>
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 style={{ fontSize: "0.75rem", letterSpacing: "1.5px", textTransform: "uppercase", color: "var(--text-primary, #111)", marginBottom: "0.8rem", fontWeight: 700 }}>
                      Desired Profile:
                    </h4>
                    <ul style={{ margin: 0, paddingLeft: "1.2rem", color: "var(--text-secondary, #666)", fontSize: "0.88rem", lineHeight: 1.7 }}>
                      {job.qualifications.map((q, i) => (
                        <li key={i} style={{ marginBottom: "0.4rem" }}>
                          {q}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. INTERVIEW ROADMAP (WHAT TO EXPECT)
          ───────────────────────────────────────────────────────────── */}
      <section style={{ padding: "6.5rem 8%", background: "var(--bg-page, #faf9f6)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 4rem" }}>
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
              [ Hiring Roadmap ]
            </span>
            <h2
              className="serif"
              style={{
                fontSize: "clamp(2.2rem, 3.6vw, 3rem)",
                lineHeight: 1.15,
                fontWeight: 400,
                color: "var(--text-primary, #111)",
                marginBottom: "1rem",
              }}
            >
              Our 4-Stage Selection Process
            </h2>
            <p style={{ color: "var(--text-muted, #666)", fontSize: "0.95rem", lineHeight: 1.7 }}>
              We value your creative time. Our selection process is fast, transparent, and focused on design sensibility and engineering craftsmanship.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
            {PROCESS_STEPS.map((step, idx) => (
              <div
                key={idx}
                style={{
                  background: "var(--bg-card, #f4f1eb)",
                  padding: "2.4rem 2rem",
                  borderRadius: "8px",
                  border: "1px solid var(--border-subtle, rgba(0,0,0,0.06))",
                  position: "relative",
                }}
              >
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: "0.9rem",
                    fontWeight: 700,
                    color: "#e8651c",
                    display: "block",
                    marginBottom: "1rem",
                  }}
                >
                  {step.num}
                </span>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 600, color: "var(--text-primary, #111)", marginBottom: "0.8rem" }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: "0.88rem", color: "var(--text-secondary, #666)", lineHeight: 1.65, margin: 0 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. SPONTANEOUS APPLICATION / DIRECT HR TOUCHPOINT
          ───────────────────────────────────────────────────────────── */}
      <section style={{ padding: "6.5rem 8%", background: "#0a0a0a", color: "#fff" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", textAlign: "center" }}>
          <span
            style={{
              fontSize: "0.72rem",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#e8651c",
              display: "block",
              marginBottom: "1.2rem",
              fontWeight: 600,
            }}
          >
            [ General Inquiries ]
          </span>
          <h2 className="serif" style={{ fontSize: "clamp(2.4rem, 4.2vw, 3.6rem)", fontWeight: 400, color: "#fff", marginBottom: "1.2rem" }}>
            Don&apos;t See Your Exact Role?
          </h2>
          <p style={{ color: "#aaa", fontSize: "1.02rem", maxWidth: "620px", margin: "0 auto 2.8rem", lineHeight: 1.8 }}>
            We are always eager to welcome outstanding architects, site supervisors, BIM visualizers, and spatial artists. Send your portfolio directly to our senior directors.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "1.5rem", flexWrap: "wrap", alignItems: "center" }}>
            <a
              href="mailto:design@vividinteriorspune.com?subject=Spontaneous%20Application%20-%20Vivid%20Interiors%20Pune"
              className="btn-orange"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "1rem 2.2rem",
                borderRadius: "4px",
                textDecoration: "none",
                fontSize: "0.85rem",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                fontWeight: 600,
              }}
            >
              <Mail size={16} />
              <span>Email Your Portfolio</span>
            </a>

            <a
              href="https://wa.me/919970180947?text=Hi%20Vivid%20Interiors%20Team%2C%20I%20am%20interested%20in%20career%20opportunities%20at%20your%20Pune%20studio.%20Here%20is%20my%20brief%20profile."
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "1rem 2.2rem",
                borderRadius: "4px",
                textDecoration: "none",
                fontSize: "0.85rem",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                fontWeight: 600,
                background: "rgba(37, 211, 102, 0.15)",
                color: "#25D366",
                border: "1px solid rgba(37, 211, 102, 0.4)",
              }}
            >
              <WhatsAppIcon size={16} color="#25D366" />
              <span>Connect on WhatsApp</span>
            </a>
          </div>

          <div style={{ marginTop: "3.5rem", paddingTop: "2.5rem", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "center", gap: "2.5rem", flexWrap: "wrap", fontSize: "0.85rem", color: "#888" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <MapPin size={15} color="#e8651c" />
              <span>B8, New Meenal Society, Nal Stop Chowk, Karve Road, Erandwane, Pune 411004</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Clock size={15} color="#e8651c" />
              <span>Studio Hours: Mon – Sat, 10:00 AM – 7:00 PM</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          6. APPLICATION MODAL
          ───────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {applicationModalOpen && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 9999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "1.5rem",
              background: "rgba(0, 0, 0, 0.75)",
              backdropFilter: "blur(8px)",
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              style={{
                background: "var(--bg-page, #ffffff)",
                color: "var(--text-primary, #111)",
                borderRadius: "12px",
                maxWidth: "600px",
                width: "100%",
                maxHeight: "90vh",
                overflowY: "auto",
                boxShadow: "0 25px 60px rgba(0,0,0,0.3)",
                border: "1px solid var(--border-subtle, rgba(0,0,0,0.1))",
                position: "relative",
                padding: "2.5rem",
              }}
            >
              <button
                type="button"
                onClick={() => setApplicationModalOpen(false)}
                style={{
                  position: "absolute",
                  top: "1.5rem",
                  right: "1.5rem",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  color: "var(--text-muted, #888)",
                  padding: "4px",
                }}
              >
                <X size={22} />
              </button>

              {!submitted ? (
                <>
                  <span style={{ fontSize: "0.7rem", letterSpacing: "2px", textTransform: "uppercase", color: "#e8651c", fontWeight: 600, display: "block", marginBottom: "0.4rem" }}>
                    [ Apply For Role ]
                  </span>
                  <h3 className="serif" style={{ fontSize: "1.7rem", marginBottom: "0.5rem", color: "var(--text-primary, #111)" }}>
                    {applicantRole}
                  </h3>
                  <p style={{ color: "var(--text-secondary, #666)", fontSize: "0.88rem", marginBottom: "1.8rem" }}>
                    Erandwane, Pune · Full-Time · Working Hours: 10:00 AM – 7:00 PM
                  </p>

                  <form onSubmit={handleFormSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                    <div>
                      <label style={{ fontSize: "0.72rem", letterSpacing: "1px", textTransform: "uppercase", color: "var(--text-muted, #777)", display: "block", marginBottom: "0.4rem", fontWeight: 600 }}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Deshpande"
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        style={{
                          width: "100%",
                          padding: "0.85rem 1rem",
                          borderRadius: "4px",
                          border: "1px solid var(--border-subtle, rgba(0,0,0,0.15))",
                          background: "var(--bg-card, #fbf9f5)",
                          color: "var(--text-primary, #111)",
                          fontSize: "0.92rem",
                        }}
                      />
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                      <div>
                        <label style={{ fontSize: "0.72rem", letterSpacing: "1px", textTransform: "uppercase", color: "var(--text-muted, #777)", display: "block", marginBottom: "0.4rem", fontWeight: 600 }}>
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="name@gmail.com"
                          value={applicantEmail}
                          onChange={(e) => setApplicantEmail(e.target.value)}
                          style={{
                            width: "100%",
                            padding: "0.85rem 1rem",
                            borderRadius: "4px",
                            border: "1px solid var(--border-subtle, rgba(0,0,0,0.15))",
                            background: "var(--bg-card, #fbf9f5)",
                            color: "var(--text-primary, #111)",
                            fontSize: "0.92rem",
                          }}
                        />
                      </div>

                      <div>
                        <label style={{ fontSize: "0.72rem", letterSpacing: "1px", textTransform: "uppercase", color: "var(--text-muted, #777)", display: "block", marginBottom: "0.4rem", fontWeight: 600 }}>
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 00000"
                          value={applicantPhone}
                          onChange={(e) => setApplicantPhone(e.target.value)}
                          style={{
                            width: "100%",
                            padding: "0.85rem 1rem",
                            borderRadius: "4px",
                            border: "1px solid var(--border-subtle, rgba(0,0,0,0.15))",
                            background: "var(--bg-card, #fbf9f5)",
                            color: "var(--text-primary, #111)",
                            fontSize: "0.92rem",
                          }}
                        />
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                      <div>
                        <label style={{ fontSize: "0.72rem", letterSpacing: "1px", textTransform: "uppercase", color: "var(--text-muted, #777)", display: "block", marginBottom: "0.4rem", fontWeight: 600 }}>
                          Experience
                        </label>
                        <select
                          value={applicantExperience}
                          onChange={(e) => setApplicantExperience(e.target.value)}
                          style={{
                            width: "100%",
                            padding: "0.85rem 1rem",
                            borderRadius: "4px",
                            border: "1px solid var(--border-subtle, rgba(0,0,0,0.15))",
                            background: "var(--bg-card, #fbf9f5)",
                            color: "var(--text-primary, #111)",
                            fontSize: "0.92rem",
                          }}
                        >
                          <option value="1-2 Years">1 – 2 Years</option>
                          <option value="3-5 Years">3 – 5 Years</option>
                          <option value="6-8 Years">6 – 8 Years</option>
                          <option value="8+ Years">8+ Years (Lead / Senior)</option>
                        </select>
                      </div>

                      <div>
                        <label style={{ fontSize: "0.72rem", letterSpacing: "1px", textTransform: "uppercase", color: "var(--text-muted, #777)", display: "block", marginBottom: "0.4rem", fontWeight: 600 }}>
                          Portfolio / Drive / Behance Link *
                        </label>
                        <input
                          type="url"
                          required
                          placeholder="https://drive.google.com/..."
                          value={applicantPortfolio}
                          onChange={(e) => setApplicantPortfolio(e.target.value)}
                          style={{
                            width: "100%",
                            padding: "0.85rem 1rem",
                            borderRadius: "4px",
                            border: "1px solid var(--border-subtle, rgba(0,0,0,0.15))",
                            background: "var(--bg-card, #fbf9f5)",
                            color: "var(--text-primary, #111)",
                            fontSize: "0.92rem",
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ fontSize: "0.72rem", letterSpacing: "1px", textTransform: "uppercase", color: "var(--text-muted, #777)", display: "block", marginBottom: "0.4rem", fontWeight: 600 }}>
                        Brief Introduction &amp; Design Software Skills
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Tell us about your key software (AutoCAD, SketchUp, 3ds Max, Lumion), recent projects in Pune, and notice period..."
                        value={applicantNotes}
                        onChange={(e) => setApplicantNotes(e.target.value)}
                        style={{
                          width: "100%",
                          padding: "0.85rem 1rem",
                          borderRadius: "4px",
                          border: "1px solid var(--border-subtle, rgba(0,0,0,0.15))",
                          background: "var(--bg-card, #fbf9f5)",
                          color: "var(--text-primary, #111)",
                          fontSize: "0.92rem",
                          resize: "vertical",
                        }}
                      />
                    </div>

                    <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem", flexWrap: "wrap" }}>
                      <button
                        type="submit"
                        className="btn-orange"
                        style={{
                          flex: 1,
                          padding: "0.95rem",
                          borderRadius: "4px",
                          border: "none",
                          fontSize: "0.85rem",
                          letterSpacing: "1px",
                          textTransform: "uppercase",
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        Submit Application
                      </button>

                      <a
                        href={generateWhatsAppApplication()}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "8px",
                          padding: "0.95rem 1.4rem",
                          borderRadius: "4px",
                          background: "rgba(37, 211, 102, 0.15)",
                          color: "#25D366",
                          border: "1px solid rgba(37, 211, 102, 0.3)",
                          textDecoration: "none",
                          fontSize: "0.85rem",
                          fontWeight: 600,
                        }}
                      >
                        <WhatsAppIcon size={16} color="#25D366" />
                        <span>Apply via WhatsApp</span>
                      </a>
                    </div>
                  </form>
                </>
              ) : (
                <div style={{ textAlign: "center", padding: "2rem 1rem" }}>
                  <div
                    style={{
                      width: "60px",
                      height: "60px",
                      borderRadius: "50%",
                      background: "rgba(37, 211, 102, 0.15)",
                      color: "#25D366",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 1.5rem",
                    }}
                  >
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="serif" style={{ fontSize: "1.8rem", marginBottom: "0.8rem", color: "var(--text-primary, #111)" }}>
                    Application Dispatched!
                  </h3>
                  <p style={{ color: "var(--text-secondary, #555)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "2rem" }}>
                    Thank you, {applicantName || "Candidate"}. Our studio directors at Erandwane, Pune will review your portfolio and reach out within 48 business hours.
                  </p>
                  <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
                    <a
                      href={generateWhatsAppApplication()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-orange"
                      style={{
                        padding: "0.85rem 1.6rem",
                        textDecoration: "none",
                        fontSize: "0.82rem",
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                        fontWeight: 600,
                        borderRadius: "4px",
                      }}
                    >
                      Instant WhatsApp Confirmation
                    </a>
                    <button
                      type="button"
                      onClick={() => setApplicationModalOpen(false)}
                      className="btn-ghost"
                      style={{
                        padding: "0.85rem 1.6rem",
                        fontSize: "0.82rem",
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                        fontWeight: 600,
                        borderRadius: "4px",
                        cursor: "pointer",
                      }}
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
