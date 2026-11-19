"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight, Phone } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const ConsultationModal = dynamic(() => import("@/components/ConsultationModal"), { ssr: false });

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAcc, setMobileAcc] = useState<string | null>("services");
  const [modalOpen, setModalOpen] = useState(false);
  const pathname = usePathname();
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  // Scroll detection for floating pill navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 25) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Global listener for "Request a Call" / "open-consultation" custom event
  useEffect(() => {
    const handleOpenConsultation = () => setModalOpen(true);
    window.addEventListener("open-consultation", handleOpenConsultation);
    return () => window.removeEventListener("open-consultation", handleOpenConsultation);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileOpen]);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleMouseEnter = (menu: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 140);
  };

  const toggleMobileAcc = (menu: string) => {
    setMobileAcc((prev) => (prev === menu ? null : menu));
  };

  const isProjectsActive = pathname === "/projects";
  const isServicesActive = pathname.startsWith("/services");
  const isAboutActive = pathname === "/about" || pathname === "/how-it-work" || pathname === "/testimonials";
  const isResourcesActive = pathname === "/design-ideas" || pathname === "/locations";

  return (
    <>
      <header
        ref={headerRef}
        className={`site-head ${scrolled ? "scrolled" : ""}`}
      >
        <div className="wrap glass">
          {/* 1. BRAND LOGO */}
          <Link
            className="brand"
            aria-label="Vivid Interiors, home"
            href="/"
            onClick={() => {
              setMobileOpen(false);
              setActiveDropdown(null);
            }}
          >
            <Image
              alt="Vivid Interiors Logo"
              width={140}
              height={40}
              priority
              className="brand-logo-img"
              src="/images/logo.png"
            />
          </Link>

          {/* 2. DESKTOP NAVIGATION MENU */}
          <div className="nav-menu">
            <nav className="nav">
              {/* Projects */}
              <Link style={{ textDecoration: "none" }} href="/projects">
                <span className={`link ${isProjectsActive ? "on" : ""}`}>Projects</span>
              </Link>

              {/* Services Mega Menu */}
              <div
                className="navdd"
                onMouseEnter={() => handleMouseEnter("services")}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href="/services"
                  style={{ textDecoration: "none" }}
                  onClick={(e) => {
                    // On touch or click without hover
                    if (window.innerWidth > 900 && activeDropdown !== "services") {
                      e.preventDefault();
                      setActiveDropdown("services");
                    }
                  }}
                >
                  <span
                    className={`link has-menu ${activeDropdown === "services" ? "open" : ""} ${
                      isServicesActive ? "on" : ""
                    }`}
                  >
                    Services
                    <ChevronDown
                      size={14}
                      className="caret"
                      aria-hidden="true"
                    />
                  </span>
                </Link>

                <div
                  className={`navdd-panel mega ${activeDropdown === "services" ? "is-open" : ""}`}
                  onMouseEnter={() => handleMouseEnter("services")}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="flyout-card mega">
                    <div className="mega-cols">
                      {/* Column 1: Residential */}
                      <div className="mega-col">
                        <div className="mega-group">
                          <div className="mega-h">Residential</div>
                          <Link className="dd-item" href="/services#residential" onClick={() => setActiveDropdown(null)}>
                            Residential Interiors
                          </Link>
                          <Link className="dd-item" href="/services#apartment" onClick={() => setActiveDropdown(null)}>
                            Apartment Interiors (2–4 BHK & Above)
                          </Link>
                          <Link className="dd-item" href="/services#villa" onClick={() => setActiveDropdown(null)}>
                            Villa & Penthouse
                          </Link>
                          <Link className="dd-item" href="/services#bungalow" onClick={() => setActiveDropdown(null)}>
                            Bungalow & Row House
                          </Link>
                          <Link className="dd-item" href="/services#kitchen" onClick={() => setActiveDropdown(null)}>
                            Modular Kitchen & Wardrobe
                          </Link>
                        </div>
                      </div>

                      {/* Column 2: Signature & Commercial */}
                      <div className="mega-col">
                        <div className="mega-group">
                          <div className="mega-h">Signature</div>
                          <Link className="dd-item" href="/services#turnkey" onClick={() => setActiveDropdown(null)}>
                            Turnkey Interiors
                          </Link>
                          <Link className="dd-item" href="/services#renovation" onClick={() => setActiveDropdown(null)}>
                            Luxury Renovation
                          </Link>
                        </div>
                        <div className="mega-group">
                          <div className="mega-h">Commercial & Developer</div>
                          <Link className="dd-item" href="/services#commercial" onClick={() => setActiveDropdown(null)}>
                            Office & Commercial
                          </Link>
                          <Link className="dd-item" href="/services#showhomes" onClick={() => setActiveDropdown(null)}>
                            Sample Flats & Show Homes
                          </Link>
                          <Link className="dd-item" href="/services#experience" onClick={() => setActiveDropdown(null)}>
                            Sales Office & Experience Centre
                          </Link>
                        </div>
                      </div>

                      {/* Column 3: Design-Led · Pune */}
                      <div className="mega-col">
                        <div className="mega-group">
                          <div className="mega-h">Design-Led · India-Wide</div>
                          <Link className="dd-item" href="/services#design" onClick={() => setActiveDropdown(null)}>
                            Design Services
                          </Link>
                          <Link className="dd-item" href="/services#consultancy" onClick={() => setActiveDropdown(null)}>
                            Design & Consultancy
                          </Link>
                          <Link className="dd-item" href="/services#3d" onClick={() => setActiveDropdown(null)}>
                            3D Spatial Walkthroughs
                          </Link>
                          <Link className="dd-item" href="/how-it-work" onClick={() => setActiveDropdown(null)}>
                            Turnkey Execution & PMC
                          </Link>
                        </div>
                        <div className="mega-group">
                          <div className="mega-h">Locations</div>
                          <Link className="dd-item" href="/locations" onClick={() => setActiveDropdown(null)}>
                            Interior Designers in Pune
                          </Link>
                          <Link className="dd-item" href="/locations#areas" onClick={() => setActiveDropdown(null)}>
                            Baner, Wakad, Kothrud & Kharadi
                          </Link>
                        </div>
                      </div>

                      {/* Column 4: Feature Callout */}
                      <div className="mega-col mega-feat">
                        <div className="mega-feat-el">Not sure which fits?</div>
                        <h4 className="mega-feat-h">See what your space might cost</h4>
                        <p className="mega-feat-p">
                          An indicative estimate and tailored space layout in about two minutes.
                        </p>
                        <button
                          type="button"
                          className="mega-feat-cta"
                          onClick={() => {
                            setActiveDropdown(null);
                            setModalOpen(true);
                          }}
                        >
                          <span>Request a Free Estimate</span>
                          <span>→</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* About Dropdown */}
              <div
                className="navdd"
                onMouseEnter={() => handleMouseEnter("about")}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href="/about"
                  style={{ textDecoration: "none" }}
                  onClick={(e) => {
                    if (window.innerWidth > 900 && activeDropdown !== "about") {
                      e.preventDefault();
                      setActiveDropdown("about");
                    }
                  }}
                >
                  <span
                    className={`link has-menu ${activeDropdown === "about" ? "open" : ""} ${
                      isAboutActive ? "on" : ""
                    }`}
                  >
                    About
                    <ChevronDown
                      size={14}
                      className="caret"
                      aria-hidden="true"
                    />
                  </span>
                </Link>

                <div
                  className={`navdd-panel ${activeDropdown === "about" ? "is-open" : ""}`}
                  onMouseEnter={() => handleMouseEnter("about")}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="flyout-card">
                    <Link className="dd-item" href="/about" onClick={() => setActiveDropdown(null)}>
                      Our Story
                    </Link>
                    <Link className="dd-item" href="/about#why-choose-us" onClick={() => setActiveDropdown(null)}>
                      Why Choose Us
                    </Link>
                    <Link className="dd-item" href="/how-it-work" onClick={() => setActiveDropdown(null)}>
                      Our 4-Step Process
                    </Link>
                    <Link className="dd-item" href="/testimonials" onClick={() => setActiveDropdown(null)}>
                      Client Testimonials
                    </Link>
                    <Link className="dd-item" href="/contact" onClick={() => setActiveDropdown(null)}>
                      Contact Us
                    </Link>
                  </div>
                </div>
              </div>

              {/* Resources Dropdown */}
              <div
                className="navdd"
                onMouseEnter={() => handleMouseEnter("resources")}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href="/design-ideas"
                  style={{ textDecoration: "none" }}
                  onClick={(e) => {
                    if (window.innerWidth > 900 && activeDropdown !== "resources") {
                      e.preventDefault();
                      setActiveDropdown("resources");
                    }
                  }}
                >
                  <span
                    className={`link has-menu ${activeDropdown === "resources" ? "open" : ""} ${
                      isResourcesActive ? "on" : ""
                    }`}
                  >
                    Resources
                    <ChevronDown
                      size={14}
                      className="caret"
                      aria-hidden="true"
                    />
                  </span>
                </Link>

                <div
                  className={`navdd-panel ${activeDropdown === "resources" ? "is-open" : ""}`}
                  onMouseEnter={() => handleMouseEnter("resources")}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="flyout-card">
                    <Link className="dd-item" href="/design-ideas" onClick={() => setActiveDropdown(null)}>
                      Design Ideas & Trends
                    </Link>
                    <Link className="dd-item" href="/projects" onClick={() => setActiveDropdown(null)}>
                      Case Studies & Gallery
                    </Link>
                    <Link className="dd-item" href="/locations" onClick={() => setActiveDropdown(null)}>
                      Pune Studios & Areas
                    </Link>
                    <Link className="dd-item" href="/contact#faq" onClick={() => setActiveDropdown(null)}>
                      FAQs
                    </Link>
                  </div>
                </div>
              </div>
            </nav>
          </div>

          {/* 3. RIGHT CTAS (DESKTOP) */}
          <div className="nav-ctas cta-desktop">
            <ThemeToggle variant="icon" />
            <button
              type="button"
              className="btn-cta"
              onClick={() => setModalOpen(true)}
            >
              Book a Consultation
            </button>
            <a
              className="btn-cta solid"
              href="https://wa.me/919970180947?text=Hi%20Vivid%20Interiors%20Team%2C%20I%20would%20like%20to%20get%20an%20interior%20design%20estimate%20for%20my%20property."
              target="_blank"
              rel="noopener noreferrer"
            >
              Get an Estimate
            </a>
          </div>

          {/* 4. MOBILE TOGGLE BUTTON */}
          <button
            type="button"
            className="nav-toggle"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        {/* 5. MOBILE NAVIGATION MODAL / DRAWER */}
        <div
          className={`mobile-nav ${mobileOpen ? "open" : ""}`}
          role="dialog"
          aria-hidden={!mobileOpen}
        >
          <div className="mobile-nav-inner">
            <Link
              className={`mnav-link ${isProjectsActive ? "on" : ""}`}
              href="/projects"
              onClick={() => setMobileOpen(false)}
            >
              Projects
            </Link>

            {/* Mobile Services Accordion */}
            <div className="mnav-acc-wrap">
              <button
                type="button"
                className={`mnav-acc ${mobileAcc === "services" ? "open" : ""}`}
                onClick={() => toggleMobileAcc("services")}
              >
                <span>Services</span>
                <ChevronDown size={16} className="mnav-acc-caret" />
              </button>
              <div className={`mnav-panel ${mobileAcc === "services" ? "open" : ""}`}>
                <div className="mnav-sub">
                  <div className="mnav-sub-h">Residential</div>
                  <Link className="mnav-link sub" href="/services#residential" onClick={() => setMobileOpen(false)}>
                    Residential Interiors
                  </Link>
                  <Link className="mnav-link sub" href="/services#apartment" onClick={() => setMobileOpen(false)}>
                    Apartment Interiors (2–4 BHK & Above)
                  </Link>
                  <Link className="mnav-link sub" href="/services#villa" onClick={() => setMobileOpen(false)}>
                    Villa & Penthouse
                  </Link>
                  <Link className="mnav-link sub" href="/services#bungalow" onClick={() => setMobileOpen(false)}>
                    Bungalow & Row House
                  </Link>
                  <Link className="mnav-link sub" href="/services#kitchen" onClick={() => setMobileOpen(false)}>
                    Modular Kitchen & Wardrobe
                  </Link>

                  <div className="mnav-sub-h">Signature & Commercial</div>
                  <Link className="mnav-link sub" href="/services#turnkey" onClick={() => setMobileOpen(false)}>
                    Turnkey Interiors
                  </Link>
                  <Link className="mnav-link sub" href="/services#renovation" onClick={() => setMobileOpen(false)}>
                    Luxury Renovation
                  </Link>
                  <Link className="mnav-link sub" href="/services#commercial" onClick={() => setMobileOpen(false)}>
                    Office & Commercial
                  </Link>
                  <Link className="mnav-link sub" href="/services#showhomes" onClick={() => setMobileOpen(false)}>
                    Sample Flats & Show Homes
                  </Link>
                  <Link className="mnav-link sub" href="/services#experience" onClick={() => setMobileOpen(false)}>
                    Sales Office & Experience Centre
                  </Link>

                  <div className="mnav-sub-h">Design-Led · India-Wide</div>
                  <Link className="mnav-link sub" href="/services#design" onClick={() => setMobileOpen(false)}>
                    Design Services
                  </Link>
                  <Link className="mnav-link sub" href="/services#consultancy" onClick={() => setMobileOpen(false)}>
                    Design & Consultancy
                  </Link>
                  <Link className="mnav-link sub" href="/services#3d" onClick={() => setMobileOpen(false)}>
                    3D Spatial Walkthroughs
                  </Link>
                  <Link className="mnav-link sub" href="/how-it-work" onClick={() => setMobileOpen(false)}>
                    Turnkey Execution & PMC
                  </Link>

                  <div className="mnav-sub-h">Locations</div>
                  <Link className="mnav-link sub" href="/locations" onClick={() => setMobileOpen(false)}>
                    Interior Designers in Pune
                  </Link>
                  <Link className="mnav-link sub" href="/locations#areas" onClick={() => setMobileOpen(false)}>
                    Baner, Wakad, Kothrud & Kharadi
                  </Link>
                </div>
              </div>
            </div>

            {/* Mobile About Accordion */}
            <div className="mnav-acc-wrap">
              <button
                type="button"
                className={`mnav-acc ${mobileAcc === "about" ? "open" : ""}`}
                onClick={() => toggleMobileAcc("about")}
              >
                <span>About</span>
                <ChevronDown size={16} className="mnav-acc-caret" />
              </button>
              <div className={`mnav-panel ${mobileAcc === "about" ? "open" : ""}`}>
                <div className="mnav-sub">
                  <Link className="mnav-link sub" href="/about" onClick={() => setMobileOpen(false)}>
                    Our Story
                  </Link>
                  <Link className="mnav-link sub" href="/about#why-choose-us" onClick={() => setMobileOpen(false)}>
                    Why Choose Us
                  </Link>
                  <Link className="mnav-link sub" href="/how-it-work" onClick={() => setMobileOpen(false)}>
                    Our 4-Step Process
                  </Link>
                  <Link className="mnav-link sub" href="/testimonials" onClick={() => setMobileOpen(false)}>
                    Client Testimonials
                  </Link>
                  <Link className="mnav-link sub" href="/contact" onClick={() => setMobileOpen(false)}>
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>

            {/* Mobile Resources Accordion */}
            <div className="mnav-acc-wrap">
              <button
                type="button"
                className={`mnav-acc ${mobileAcc === "resources" ? "open" : ""}`}
                onClick={() => toggleMobileAcc("resources")}
              >
                <span>Resources</span>
                <ChevronDown size={16} className="mnav-acc-caret" />
              </button>
              <div className={`mnav-panel ${mobileAcc === "resources" ? "open" : ""}`}>
                <div className="mnav-sub">
                  <Link className="mnav-link sub" href="/design-ideas" onClick={() => setMobileOpen(false)}>
                    Design Ideas & Trends
                  </Link>
                  <Link className="mnav-link sub" href="/projects" onClick={() => setMobileOpen(false)}>
                    Case Studies & Gallery
                  </Link>
                  <Link className="mnav-link sub" href="/locations" onClick={() => setMobileOpen(false)}>
                    Pune Studios & Areas
                  </Link>
                  <Link className="mnav-link sub" href="/contact#faq" onClick={() => setMobileOpen(false)}>
                    FAQs
                  </Link>
                </div>
              </div>
            </div>

            {/* Mobile Actions */}
            <a
              className="btn-cta solid mnav-cta"
              href="https://wa.me/919970180947?text=Hi%20Vivid%20Interiors%20Team%2C%20I%20would%20like%20to%20get%20an%20interior%20design%20estimate%20for%20my%20property."
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
            >
              Get an Estimate
            </a>

            <button
              type="button"
              className="btn-cta mnav-cta mnav-cta-ghost"
              onClick={() => {
                setMobileOpen(false);
                setModalOpen(true);
              }}
            >
              Book a Consultation
            </button>

            {/* Mobile Footer Row */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingTop: "14px",
                marginTop: "10px",
                borderTop: "1px solid var(--nav-line)",
              }}
            >
              <span style={{ fontSize: "12px", color: "var(--nav-ink-3)" }}>
                Erandwane, Pune · +91 99701 80947
              </span>
              <ThemeToggle variant="icon" />
            </div>
          </div>
        </div>
      </header>

      {/* 6. CONSULTATION & REQUEST A CALL MODAL */}
      <ConsultationModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
