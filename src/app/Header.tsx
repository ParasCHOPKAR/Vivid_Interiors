"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowRight, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/SocialIcons";
import ThemeToggle from "@/components/ThemeToggle";
import { useTheme } from "@/context/ThemeContext";

const ConsultationModal = dynamic(() => import("@/components/ConsultationModal"), { ssr: false });

export default function Header() {
  const { resolvedTheme } = useTheme();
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
  const isServicesActive =
    pathname.startsWith("/services") ||
    pathname.includes("residential-interior-design") ||
    pathname.includes("commercial-interior-design") ||
    pathname.includes("turnkey-interior-solutions") ||
    pathname.includes("modular-kitchen-furniture") ||
    pathname.includes("architectural-3d-visualization") ||
    pathname.includes("lighting-ceiling-design") ||
    pathname.includes("landscape-design");
  const isAboutActive = pathname === "/about" || pathname === "/how-it-work" || pathname === "/testimonials";
  const isResourcesActive = pathname === "/blogs" || pathname === "/blog" || pathname === "/design-ideas" || pathname === "/locations";
  const isContactActive = pathname === "/contact";

  return (
    <>
      <header
        ref={headerRef}
        className={`site-head ${scrolled ? "scrolled" : ""} ${resolvedTheme === "light" ? "theme-light" : "theme-dark"}`}
      >
        <div className="wrap glass">
          {/* 1. BRAND LOGO */}
          <Link
            className={`brand ${resolvedTheme === "light" ? "is-light" : "is-dark"}`}
            aria-label="Vivid Interiors, home"
            href="/"
            onClick={() => {
              setMobileOpen(false);
              setActiveDropdown(null);
            }}
          >
            {/* White text logo for dark theme */}
            <Image
              alt="Vivid Interiors Logo"
              width={140}
              height={40}
              priority
              className="brand-logo-img logo-dark-theme"
              src="/images/logo.png"
              style={{ filter: "none" }}
            />
            {/* Dark text logo for white/light background */}
            <Image
              alt="Vivid Interiors Logo"
              width={140}
              height={40}
              priority
              className="brand-logo-img logo-light-theme"
              src="/images/logo-dark-text.png"
              style={{ filter: "none" }}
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
                      {/* Column 1: Services 1 & 2 */}
                      <div className="mega-col">
                        <div className="mega-group">
                          <Link
                            href="/residential-interior-design-in-pune"
                            className="mega-h"
                            style={{ textDecoration: "none", display: "block" }}
                            onClick={() => setActiveDropdown(null)}
                          >
                            1. Residential Interior Design
                          </Link>
                          <Link className="dd-item" href="/residential-interior-design-in-pune" onClick={() => setActiveDropdown(null)}>
                            Apartment Design (1BHK, 2BHK, 3BHK)
                          </Link>
                          <Link className="dd-item" href="/residential-interior-design-in-pune" onClick={() => setActiveDropdown(null)}>
                            Villa & Bungalow Interiors
                          </Link>
                          <Link className="dd-item" href="/residential-interior-design-in-pune" onClick={() => setActiveDropdown(null)}>
                            Living Room & Dining Design
                          </Link>
                          <Link className="dd-item" href="/residential-interior-design-in-pune" onClick={() => setActiveDropdown(null)}>
                            Bedroom & Wardrobe Design
                          </Link>
                          <Link className="dd-item" href="/residential-interior-design-in-pune" onClick={() => setActiveDropdown(null)}>
                            Home Renovation
                          </Link>
                        </div>

                        <div className="mega-group">
                          <Link
                            href="/commercial-interior-design-in-pune"
                            className="mega-h"
                            style={{ textDecoration: "none", display: "block" }}
                            onClick={() => setActiveDropdown(null)}
                          >
                            2. Commercial Interior Design
                          </Link>
                          <Link className="dd-item" href="/commercial-interior-design-in-pune" onClick={() => setActiveDropdown(null)}>
                            Corporate Office Interiors
                          </Link>
                          <Link className="dd-item" href="/commercial-interior-design-in-pune" onClick={() => setActiveDropdown(null)}>
                            Retail & Showroom Interiors
                          </Link>
                          <Link className="dd-item" href="/commercial-interior-design-in-pune" onClick={() => setActiveDropdown(null)}>
                            Restaurant & Cafe Interiors
                          </Link>
                          <Link className="dd-item" href="/commercial-interior-design-in-pune" onClick={() => setActiveDropdown(null)}>
                            Clinic, Healthcare & Workspaces
                          </Link>
                        </div>
                      </div>

                      {/* Column 2: Services 3 & 4 */}
                      <div className="mega-col">
                        <div className="mega-group">
                          <Link
                            href="/turnkey-interior-solutions-in-pune"
                            className="mega-h"
                            style={{ textDecoration: "none", display: "block" }}
                            onClick={() => setActiveDropdown(null)}
                          >
                            3. Turnkey Interior Solutions
                          </Link>
                          <Link className="dd-item" href="/turnkey-interior-solutions-in-pune" onClick={() => setActiveDropdown(null)}>
                            Complete Design & Execution
                          </Link>
                          <Link className="dd-item" href="/turnkey-interior-solutions-in-pune" onClick={() => setActiveDropdown(null)}>
                            Material Procurement & PMC
                          </Link>
                          <Link className="dd-item" href="/turnkey-interior-solutions-in-pune" onClick={() => setActiveDropdown(null)}>
                            Civil & Interior Work
                          </Link>
                          <Link className="dd-item" href="/turnkey-interior-solutions-in-pune" onClick={() => setActiveDropdown(null)}>
                            Electrical & Plumbing Coordination
                          </Link>
                          <Link className="dd-item" href="/turnkey-interior-solutions-in-pune" onClick={() => setActiveDropdown(null)}>
                            Site Supervision & Handover
                          </Link>
                        </div>

                        <div className="mega-group">
                          <Link
                            href="/modular-kitchen-furniture-in-pune"
                            className="mega-h"
                            style={{ textDecoration: "none", display: "block" }}
                            onClick={() => setActiveDropdown(null)}
                          >
                            4. Modular Kitchen & Furniture
                          </Link>
                          <Link className="dd-item" href="/modular-kitchen-furniture-in-pune" onClick={() => setActiveDropdown(null)}>
                            Modular Kitchen Design
                          </Link>
                          <Link className="dd-item" href="/modular-kitchen-furniture-in-pune" onClick={() => setActiveDropdown(null)}>
                            Custom Wardrobes & Walk-ins
                          </Link>
                          <Link className="dd-item" href="/modular-kitchen-furniture-in-pune" onClick={() => setActiveDropdown(null)}>
                            Modular Furniture & TV Units
                          </Link>
                          <Link className="dd-item" href="/modular-kitchen-furniture-in-pune" onClick={() => setActiveDropdown(null)}>
                            Storage Solutions & Cabinets
                          </Link>
                        </div>
                      </div>

                      {/* Column 3: Services 5, 6 & 7 */}
                      <div className="mega-col">
                        <div className="mega-group">
                          <Link
                            href="/architectural-3d-visualization-in-pune"
                            className="mega-h"
                            style={{ textDecoration: "none", display: "block" }}
                            onClick={() => setActiveDropdown(null)}
                          >
                            5. Architectural & 3D Visualization
                          </Link>
                          <Link className="dd-item" href="/architectural-3d-visualization-in-pune" onClick={() => setActiveDropdown(null)}>
                            Architectural & Space Planning
                          </Link>
                          <Link className="dd-item" href="/architectural-3d-visualization-in-pune" onClick={() => setActiveDropdown(null)}>
                            2D Layouts & Technical Drawings
                          </Link>
                          <Link className="dd-item" href="/architectural-3d-visualization-in-pune" onClick={() => setActiveDropdown(null)}>
                            3D Interior Rendering & Walkthrough
                          </Link>
                        </div>

                        <div className="mega-group">
                          <Link
                            href="/lighting-ceiling-design-in-pune"
                            className="mega-h"
                            style={{ textDecoration: "none", display: "block" }}
                            onClick={() => setActiveDropdown(null)}
                          >
                            6. Lighting & Ceiling Design
                          </Link>
                          <Link className="dd-item" href="/lighting-ceiling-design-in-pune" onClick={() => setActiveDropdown(null)}>
                            False Ceiling (POP & Gypsum)
                          </Link>
                          <Link className="dd-item" href="/lighting-ceiling-design-in-pune" onClick={() => setActiveDropdown(null)}>
                            Architectural & Decorative Lighting
                          </Link>
                          <Link className="dd-item" href="/lighting-ceiling-design-in-pune" onClick={() => setActiveDropdown(null)}>
                            Acoustic Ceiling Solutions
                          </Link>
                        </div>

                        <div className="mega-group">
                          <Link
                            href="/landscape-design-in-pune"
                            className="mega-h"
                            style={{ textDecoration: "none", display: "block" }}
                            onClick={() => setActiveDropdown(null)}
                          >
                            7. Landscape Design
                          </Link>
                          <Link className="dd-item" href="/landscape-design-in-pune" onClick={() => setActiveDropdown(null)}>
                            Residential Landscape & Greenery
                          </Link>
                          <Link className="dd-item" href="/landscape-design-in-pune" onClick={() => setActiveDropdown(null)}>
                            Terrace Garden & Outdoor Spaces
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

                        <div style={{ marginTop: "1.5rem", paddingTop: "1.2rem", borderTop: "1px solid var(--nav-line)" }}>
                          <Link
                            href="/services"
                            style={{
                              fontSize: "12px",
                              color: "var(--nav-ink-2)",
                              textDecoration: "none",
                              fontWeight: 500,
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "4px",
                            }}
                            onClick={() => setActiveDropdown(null)}
                          >
                            <span>View All Services Overview</span>
                            <span>→</span>
                          </Link>
                        </div>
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
                    <Link className="dd-item" href="/careers" onClick={() => setActiveDropdown(null)}>
                      Careers &amp; Opportunities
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
                  href="/blogs"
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
                    <Link className="dd-item" href="/blogs" onClick={() => setActiveDropdown(null)}>
                      Blogs & Architecture Insights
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

              {/* Contact Us */}
              <Link style={{ textDecoration: "none" }} href="/contact">
                <span className={`link ${isContactActive ? "on" : ""}`}>Contact Us</span>
              </Link>
            </nav>
          </div>

          {/* 3. RIGHT CTAS (DESKTOP) */}
          <div className="nav-ctas cta-desktop">
            <ThemeToggle variant="icon" />
            <a
              href="tel:+919970180947"
              className="btn-cta"
              title="Call Vivid Interiors: +91 99701 80947"
              style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
            >
              <Phone size={13} color="#e8651c" />
              <span>Call Us</span>
            </a>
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
                  <div className="mnav-sub-h">Our Services</div>
                  <Link className="mnav-link sub" href="/residential-interior-design-in-pune" onClick={() => setMobileOpen(false)}>
                    1. Residential Interior Design
                  </Link>
                  <Link className="mnav-link sub" href="/commercial-interior-design-in-pune" onClick={() => setMobileOpen(false)}>
                    2. Commercial Interior Design
                  </Link>
                  <Link className="mnav-link sub" href="/turnkey-interior-solutions-in-pune" onClick={() => setMobileOpen(false)}>
                    3. Turnkey Interior Solutions
                  </Link>
                  <Link className="mnav-link sub" href="/modular-kitchen-furniture-in-pune" onClick={() => setMobileOpen(false)}>
                    4. Modular Kitchen &amp; Furniture
                  </Link>
                  <Link className="mnav-link sub" href="/architectural-3d-visualization-in-pune" onClick={() => setMobileOpen(false)}>
                    5. Architectural &amp; 3D Visualization
                  </Link>
                  <Link className="mnav-link sub" href="/lighting-ceiling-design-in-pune" onClick={() => setMobileOpen(false)}>
                    6. Lighting &amp; Ceiling Design
                  </Link>
                  <Link className="mnav-link sub" href="/landscape-design-in-pune" onClick={() => setMobileOpen(false)}>
                    7. Landscape Design
                  </Link>
                  <Link
                    className="mnav-link sub"
                    href="/services"
                    style={{ color: "#e8651c", fontWeight: 600, marginTop: "4px" }}
                    onClick={() => setMobileOpen(false)}
                  >
                    View All Services Overview →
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
                  <Link className="mnav-link sub" href="/careers" onClick={() => setMobileOpen(false)}>
                    Careers &amp; Opportunities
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
                  <Link className="mnav-link sub" href="/blogs" onClick={() => setMobileOpen(false)}>
                    Blogs & Architecture Insights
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

            {/* Mobile Contact Link */}
            <Link
              className={`mnav-link ${isContactActive ? "on" : ""}`}
              href="/contact"
              onClick={() => setMobileOpen(false)}
            >
              Contact Us
            </Link>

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

            {/* 1st Number: Call & WhatsApp */}
            <a
              href="tel:+919970180947"
              className="btn-cta mnav-cta mnav-cta-ghost"
              style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
              onClick={() => setMobileOpen(false)}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "3px" }}>
                <Phone size={14} color="#e8651c" />
                <WhatsAppIcon size={14} color="#25D366" />
              </span>
              <span>+91 99701 80947</span>
              <span style={{ fontSize: "11px", color: "#25D366", opacity: 0.9 }}>(Call &amp; WhatsApp)</span>
            </a>

            {/* 2nd Number: Call Only */}
            <a
              href="tel:+918999923438"
              className="btn-cta mnav-cta mnav-cta-ghost"
              style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}
              onClick={() => setMobileOpen(false)}
            >
              <Phone size={14} color="#e8651c" />
              <span>+91 89999 23438</span>
              <span style={{ fontSize: "11px", color: "var(--nav-ink-3)" }}>(Call Only)</span>
            </a>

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
                Erandwane, Pune · 10:00 AM – 7:00 PM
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
