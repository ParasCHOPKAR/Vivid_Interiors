"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowRight, BookOpen, Clock, X, Check, Phone, Sparkles, Search } from "lucide-react";
import { PageHero, Reveal, MarqueeTicker, ForgeButton, LetterRoll } from "@/components/SharedUI";
import { WhatsAppIcon } from "@/components/SocialIcons";

interface Article {
  id: string;
  title: string;
  category: "Residential Interiors" | "Materiality & Stone" | "Lighting & Mood" | "Modular Kitchens" | "Commercial Spaces" | "Turnkey Solutions";
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  img: string;
  excerpt: string;
  content: string[];
  takeaways: string[];
}

const articles: Article[] = [
  {
    id: "poetry-of-light",
    title: "The Poetry of Circadian Light: How Layered Illumination Shapes Modern Luxury Homes",
    category: "Lighting & Mood",
    readTime: "5 min read",
    date: "November 2026",
    author: "Sarah Al-Mansoor",
    authorRole: "Head of Lighting & Materials",
    img: "/drive-media/photos/1st-shoot/DSC05231.JPG",
    excerpt: "Light is not merely a utility to illuminate darkness; it is an emotional sculptress that defines how you feel inside a room from dawn to dusk.",
    content: [
      "In luxury interior architecture, the single greatest determinant of atmosphere is how light interacts with texture. Glaring 6000K overhead downlights strip surfaces of depth, flattening marble veining and creating visual fatigue.",
      "At Vivid Interiors, we design layered illumination around circadian human biology. As dusk approaches, our smart lighting automation gradually transitions Kelvin temperatures from an invigorating 3500K daytime glow down to a warm, candlelit 2400K-2700K amber hue.",
      "By concealing light sources within fluted timber reveals, coffer ceilings, and joinery kickboards, light emanates indirectly — allowing shadow to provide depth, mystery, and intimate warmth.",
    ],
    takeaways: [
      "Avoid harsh center-ceiling downlights in master bedrooms and lounges.",
      "Utilize warm dimming fixtures that drop to 2200K at lower intensities.",
      "Highlight tactile walls (fluted wood, lime plaster, Italian stone) with grazing wash lights.",
    ],
  },
  {
    id: "noble-stones-guide",
    title: "Noble Stones: Choosing Between Calacatta Viola, Travertine, and Dark Quartzite",
    category: "Materiality & Stone",
    readTime: "6 min read",
    date: "October 2026",
    author: "Ananya Mehta",
    authorRole: "Principal Architect",
    img: "/drive-media/photos/1st-shoot/DSC05217.JPG",
    excerpt: "A connoisseur's guide to selecting statement natural stones that age with dignity rather than fading into fleeting trends.",
    content: [
      "Natural stone is the geological soul of an interior. Each slab was formed over millions of years under tectonic pressure, making it an irreplaceable original piece of art.",
      "When specifying marble for luxury villas in Koregaon Park and Baner, we gravitate toward character stones like Calacatta Viola with its rich cabernet veining against ivory, or honed Roman Travertine with its tactile micropores.",
      "For culinary worktops, we prefer dark Brazilian Quartzite or Belgian granite over marble — offering the dramatic beauty of natural veining with zero risk of lemon, wine, or turmeric etching.",
    ],
    takeaways: [
      "Opt for a honed or leathered finish rather than high-gloss polish for a more tactile, understated feel.",
      "Reserve high-acid zones (kitchen work surfaces) for non-porous quartzites.",
      "Always inspect full stone bundles at the stone yard to ensure bookmatching harmony.",
    ],
  },
  {
    id: "concealed-kitchen-revolution",
    title: "The Concealed Kitchen: Why Pocket Doors & Hidden Pantries Rule Modern Architecture",
    category: "Modular Kitchens",
    readTime: "4 min read",
    date: "October 2026",
    author: "Kabir Sengupta",
    authorRole: "Director of Technical & Fit-outs",
    img: "/drive-media/photos/2nd-shoot/DSC07372.JPG",
    excerpt: "How modern architectural cabinetry lets a high-performance culinary workspace disappear during dinner parties.",
    content: [
      "The modern kitchen has decisively merged into the primary living and entertaining zone. However, nobody wants dirty pots or spice grinders marring the serenity of a dinner party.",
      "The architectural solution is the pocket-door pantry suite. Custom fluted oak or matte anti-fingerprint acrylic panels slide effortlessly into concealed wall cavities during prep, and slide closed with one touch when guests arrive.",
      "Paired with a monolithic quartzite waterfall island, the room seamlessly transforms from a Michelin-grade culinary lab into a seductive cocktail salon.",
    ],
    takeaways: [
      "Incorporate German Blum or Hawa pocket-door sliding hardware for silky, silent gliding action.",
      "Integrate automated door sensors that shut off internal appliances if doors are closed.",
      "Create a separate hidden wet-prep kitchen for heavy frying, aromatic spices, and dishwasher noise.",
    ],
  },
  {
    id: "residential-spatial-planning",
    title: "Designing Seamless Spatial Flow: From Compact 2BHKs to Sprawling Luxury Penthouses",
    category: "Residential Interiors",
    readTime: "7 min read",
    date: "September 2026",
    author: "Tanvi Deshmukh",
    authorRole: "Pune Studio Lead",
    img: "/drive-media/photos/2nd-shoot/DSC07368.JPG",
    excerpt: "Spatial luxury is not merely square footage; it is the deliberate orchestration of sightlines, circulation corridors, and uninterrupted natural light.",
    content: [
      "Whether designing a 1,200 sq.ft luxury apartment in Kothrud or a 6,000 sq.ft penthouse in Kalyani Nagar, spatial luxury begins with erasing dead hallways and redundant partitions.",
      "By replacing solid masonry dividers with ribbed fluted glass screens and ceiling-height sliding panels, light penetrates deep into the heart of the home.",
      "Integrated multi-functional storage walls flush-mounted to drywall create clean monolithic envelopes where storage vanishes completely from the eye.",
    ],
    takeaways: [
      "Align furniture placement with sightlines from main entry doors toward outdoor balconies.",
      "Use continuous flooring materials across living, dining, and open foyers to amplify perceived square footage.",
      "Conceal AC ducted vents inside architectural reveals rather than unsightly surface grills.",
    ],
  },
  {
    id: "commercial-workspaces-pune",
    title: "The Agile Headquarters: Designing Corporate Interiors That Foster Collaboration & Focus",
    category: "Commercial Spaces",
    readTime: "6 min read",
    date: "August 2026",
    author: "Rohan Verghese",
    authorRole: "Director of Commercial Projects",
    img: "/drive-media/photos/1st-shoot/DSC05235.JPG",
    excerpt: "Balancing vibrant collaboration hubs with acoustic deep-work focus pods in modern Pune IT & enterprise headquarters.",
    content: [
      "The modern office is no longer a sea of cubicles; it is a destination designed to foster spontaneous collaboration, brand identity, and mental well-being.",
      "In our corporate interior projects across Hinjawadi, Kharadi, and Viman Nagar, we employ acoustic zoning — separating lively town-hall cafes and breakout bleachers from soundproof phone booths and executive boardrooms.",
      "Ergonomic sit-stand workstations, biophilic green walls, and circadian lighting systems keep teams energetic and focused throughout demanding workdays.",
    ],
    takeaways: [
      "Incorporate NRC 0.85+ acoustic felt baffles and upholstered partitions to neutralize ambient office noise.",
      "Provide multiple spatial postures: high-top collaboration tables, soft-lounge booths, and quiet pods.",
      "Integrate automated conference room AV cables and smart booking displays directly into conference tabletops.",
    ],
  },
  {
    id: "turnkey-execution-blueprint",
    title: "The Turnkey Blueprint: How Meticulous BOQs & Daily Site Audits Eliminate Project Delays",
    category: "Turnkey Solutions",
    readTime: "5 min read",
    date: "July 2026",
    author: "Priya Kashyap",
    authorRole: "Senior Project Architect",
    img: "/drive-media/photos/site-raw/20250910_150707.jpg",
    excerpt: "Why single-window accountability is the cornerstone of stress-free, on-time, and within-budget luxury interior handovers.",
    content: [
      "The conventional interior design journey is often plagued by finger-pointing between independent architects, civil contractors, electricians, and carpenters.",
      "Vivid Interiors' turnkey approach unifies architecture, material procurement, on-site civil works, MEP engineering, and final styling under one disciplined umbrella.",
      "With 3D laser site scans, zero-variance Bill of Quantities (BOQs), and daily digital milestone tracking, our clients enjoy complete clarity without ever having to manage contractors on dusty construction sites.",
    ],
    takeaways: [
      "Insist on comprehensive BOQs with exact brand names, hardware model numbers, and finish specifications.",
      "Conduct MEP (plumbing and electrical) conduit pressure tests before closing false ceilings and wall paneling.",
      "Ensure a dedicated full-time site supervisor is stationed on-site daily for quality enforcement.",
    ],
  },
];

const categories = ["All"];

export default function BlogsPage() {
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const filteredArticles = articles.filter((a) => {
    const matchesCategory = filter === "All" || a.category === filter;
    const matchesSearch =
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main style={{ overflowX: "hidden" }}>
      {/* ═══════════════ PAGE HERO ═══════════════ */}
      <PageHero
        tag="[ Architecture & Design Blogs ]"
        title={
          <>
            The Vivid Atelier / <span style={{ fontStyle: "italic", color: "#e8651c" }}>Blogs & Insights</span>
          </>
        }
        subtitle="Curated editorial essays, materiality guides, lighting philosophies, and architectural case analyses authored by our studio's senior architects."
        bgImage="/drive-media/photos/1st-shoot/DSC05221.JPG"
        primaryCta={{ label: "EXPLORE BLOGS", href: "#blogs-feed" }}
        secondaryCta={{ label: "BOOK A CONSULTATION", href: "/contact" }}
      />

      {/* ═══════════════ TICKER ═══════════════ */}
      <MarqueeTicker text="Architecture & Design Blogs ✦ Noble Materiality Guides ✦ Circadian Lighting ✦ Bespoke Joinery ✦ Turnkey Execution ✦" />

      {/* ═══════════════ BLOGS FEED ═══════════════ */}
      <section id="blogs-feed" style={{ padding: "8rem 8%", background: "var(--bg-page)" }}>
        {/* Header and Filter Controls */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", flexWrap: "wrap", gap: "2rem" }}>
          <div>
            <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "0.5rem" }}>
              [ Editorial & Case Notes ]
            </span>
            <h2 className="serif" style={{ fontSize: "clamp(2.2rem, 3.5vw, 3.2rem)", fontWeight: 400, color: "var(--text-primary)" }}>
              Articles & Guides ({filteredArticles.length})
            </h2>
          </div>

          {/* Search Bar */}
          <div style={{ position: "relative", minWidth: "260px", maxWidth: "340px", width: "100%" }}>
            <Search size={16} style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
            <input
              type="text"
              placeholder="Search blogs & topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: "100%",
                padding: "0.75rem 1rem 0.75rem 2.6rem",
                borderRadius: "30px",
                border: "1px solid var(--border-medium)",
                background: "var(--bg-card)",
                fontSize: "0.88rem",
                color: "var(--text-primary)",
                outline: "none",
                boxShadow: "0 2px 10px rgba(0,0,0,0.03)",
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                style={{ position: "absolute", right: "1rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Filter Tabs */}
        <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap", marginBottom: "3.5rem" }}>
          {categories.map((c) => (
            <button
              key={c}
              className={`filter-pill ${filter === c ? "active" : ""}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div style={{ textAlign: "center", padding: "5rem 2rem", background: "var(--bg-card)", borderRadius: "8px", border: "1px dashed var(--border-medium)" }}>
            <p style={{ color: "var(--text-secondary)", fontSize: "1.1rem", marginBottom: "1rem" }}>No blog articles found matching "{searchQuery}".</p>
            <button
              onClick={() => { setFilter("All"); setSearchQuery(""); }}
              className="forge-shimmer-btn"
              style={{ padding: "0.6rem 1.4rem", fontSize: "0.85rem" }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div layout className="responsive-cards-grid">
            <AnimatePresence>
              {filteredArticles.map((article, idx) => (
                <motion.article
                  layout
                  key={article.id}
                  className="forge-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  onClick={() => setSelectedArticle(article)}
                  style={{
                    background: "var(--bg-card)",
                    borderColor: "var(--border-subtle)",
                    borderRadius: "4px",
                    overflow: "hidden",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ position: "relative", height: "260px", overflow: "hidden" }}>
                      <Image src={article.img} alt={article.title} fill style={{ objectFit: "cover", transition: "transform 0.6s ease" }} />
                      <div style={{ position: "absolute", top: "1.2rem", left: "1.2rem", background: "#e8651c", color: "#fff", fontSize: "0.65rem", letterSpacing: "2px", textTransform: "uppercase", padding: "0.35rem 0.9rem" }}>
                        {article.category}
                      </div>
                    </div>

                    <div style={{ padding: "2rem 2rem 1.5rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "1rem", color: "var(--text-muted)", fontSize: "0.78rem", marginBottom: "0.8rem" }}>
                        <span>{article.date}</span>
                        <span>·</span>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                          <Clock size={13} />
                          <span>{article.readTime}</span>
                        </div>
                      </div>

                      <h3 className="serif" style={{ fontSize: "1.45rem", lineHeight: 1.35, marginBottom: "1rem", fontWeight: 400, color: "var(--text-primary)" }}>
                        {article.title}
                      </h3>

                      <p style={{ color: "var(--text-secondary)", fontSize: "0.92rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div style={{ padding: "0 2rem 2rem", borderTop: "1px solid var(--border-subtle)", paddingTop: "1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-primary)", display: "block" }}>{article.author}</span>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{article.authorRole}</span>
                    </div>
                    <span style={{ color: "#e8651c", fontSize: "0.8rem", letterSpacing: "1px", textTransform: "uppercase", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.3rem" }}>
                      READ &nbsp;→
                    </span>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>

      {/* ═══════════════ GET IN TOUCH & WHATSAPP ═══════════════ */}
      <section style={{ padding: "7rem 8%", background: "var(--bg-primary, #f7f6f2)", color: "var(--text-primary, #121212)", borderTop: "1px solid var(--border-subtle)" }}>
        <div style={{ maxWidth: "740px", margin: "0 auto", textAlign: "center" }}>
          <Reveal>
            <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "rgba(37,211,102,0.12)", border: "1px solid rgba(37,211,102,0.3)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
              <WhatsAppIcon size={24} color="#25D366" />
            </div>
            <span style={{ fontSize: "0.72rem", letterSpacing: "3px", textTransform: "uppercase", color: "#e8651c", display: "block", marginBottom: "1rem", fontWeight: 600 }}>
              [ Get In Touch ]
            </span>
            <h2 className="serif" style={{ fontSize: "clamp(2.2rem, 3.8vw, 3.4rem)", fontWeight: 400, marginBottom: "1.2rem", color: "var(--text-primary)" }}>
              Discuss Your Project With Our Pune Studio
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.98rem", lineHeight: 1.8, marginBottom: "2.5rem" }}>
              Have a residence, villa, or commercial space in mind? Reach out to our architectural team directly via WhatsApp or schedule a private consultation during office hours (10:00 AM – 7:00 PM).
            </p>

            <div style={{ display: "flex", gap: "1.1rem", justifyContent: "center", flexWrap: "wrap", alignItems: "center", marginBottom: "2.4rem" }}>
              <Link
                href="/contact"
                className="forge-shimmer-btn"
                style={{ padding: "1.05rem 2.2rem", display: "inline-flex", alignItems: "center", gap: "0.55rem", textDecoration: "none" }}
              >
                <LetterRoll text="GET IN TOUCH" />
                <ArrowRight size={15} />
              </Link>

              <a
                href="https://wa.me/919970180947?text=Hello%20Vivid%20Interiors%2C%20I%20would%20like%20to%20discuss%20an%20interior%20design%20project."
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  padding: "1.05rem 2.2rem",
                  background: "#25D366",
                  color: "#0b1a10",
                  fontWeight: 600,
                  fontSize: "0.78rem",
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  borderRadius: "4px",
                  textDecoration: "none",
                  transition: "transform 0.25s ease, box-shadow 0.25s ease",
                }}
              >
                <WhatsAppIcon size={17} color="#0b1a10" />
                <LetterRoll text="CHAT ON WHATSAPP" />
              </a>
            </div>

            <div style={{ display: "flex", justifyContent: "center", gap: "2rem", flexWrap: "wrap", paddingTop: "1.6rem", borderTop: "1px solid var(--border-subtle)", fontSize: "0.9rem" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                  <Phone size={14} color="#e8651c" />
                  <WhatsAppIcon size={14} color="#25D366" />
                </span>
                <a href="tel:+919970180947" style={{ color: "var(--text-primary)", textDecoration: "none", fontWeight: 500 }}>
                  +91 99701 80947
                </a>
                <span style={{ fontSize: "0.72rem", color: "#15803d", fontWeight: 600 }}>(Call &amp; WhatsApp)</span>
              </div>

              <div style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem" }}>
                <Phone size={14} color="#e8651c" />
                <a href="tel:+918999923438" style={{ color: "var(--text-primary)", textDecoration: "none", fontWeight: 500 }}>
                  +91 89999 23438
                </a>
                <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>(Call Only)</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════ ARTICLE READER MODAL ═══════════════ */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArticle(null)}
          >
            <motion.div
              className="modal-content"
              style={{ maxWidth: "860px", maxHeight: "90vh", overflowY: "auto", background: "var(--bg-modal-surface, #ffffff)", color: "var(--text-primary, #121212)" }}
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="close-modal"
                style={{ color: "#fff", background: "rgba(0,0,0,0.6)", width: "36px", height: "36px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10 }}
                onClick={() => setSelectedArticle(null)}
              >
                <X size={20} />
              </button>

              <div style={{ position: "relative", height: "360px", width: "100%" }}>
                <Image src={selectedArticle.img} alt={selectedArticle.title} fill style={{ objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(13,13,13,0.9) 0%, transparent 60%)" }} />
                <div style={{ position: "absolute", bottom: "2rem", left: "2.5rem", right: "2.5rem" }}>
                  <span style={{ background: "#e8651c", color: "#fff", fontSize: "0.68rem", letterSpacing: "2px", textTransform: "uppercase", padding: "0.35rem 0.9rem", display: "inline-block", marginBottom: "0.8rem" }}>
                    {selectedArticle.category}
                  </span>
                  <h2 className="serif" style={{ fontSize: "2.2rem", fontWeight: 400, lineHeight: 1.2, color: "#fff" }}>
                    {selectedArticle.title}
                  </h2>
                </div>
              </div>

              <div style={{ padding: "2.5rem 3rem" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--border-subtle)", paddingBottom: "1.2rem", marginBottom: "2rem", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                  <div>
                    <strong style={{ color: "var(--text-primary)" }}>{selectedArticle.author}</strong> ({selectedArticle.authorRole})
                  </div>
                  <div>{selectedArticle.readTime} · {selectedArticle.date}</div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", fontSize: "1.08rem", lineHeight: 1.85, color: "var(--text-secondary)", marginBottom: "2.5rem" }}>
                  {selectedArticle.content.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div style={{ background: "var(--bg-modal-card, #f5f4ef)", borderLeft: "3px solid #e8651c", padding: "2rem", marginBottom: "2.5rem" }}>
                  <h4 style={{ fontSize: "0.78rem", letterSpacing: "2px", textTransform: "uppercase", color: "#e8651c", marginBottom: "1rem" }}>
                    Key Architectural Takeaways:
                  </h4>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
                    {selectedArticle.takeaways.map((t, idx) => (
                      <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "0.75rem", color: "var(--text-primary)", fontSize: "0.95rem" }}>
                        <Check size={16} color="#e8651c" style={{ flexShrink: 0, marginTop: "4px" }} />
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-subtle)", paddingTop: "2rem", flexWrap: "wrap", gap: "1rem" }}>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>Inspired by this aesthetic for your home or commercial space?</p>
                  <ForgeButton href="/contact" variant="shimmer" onClick={() => setSelectedArticle(null)}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
                      <LetterRoll text="CONSULT OUR ARCHITECTS" />
                      <ArrowRight size={15} />
                    </span>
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
