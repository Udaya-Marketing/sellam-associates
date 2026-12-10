"use client";

import { useState } from "react";

const navigation = [
  ["Home", "/#home-hero"],
  ["About Us", "/#about"],
  ["Tata AIA", "/tata-aia"],
  ["Our Services", "/services"],
  ["Careers", "/careers"],
  ["Gallery", "/#gallery"],
  ["Contact Us", "/#contact"]
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <a className="brand" href="/#home-hero" aria-label="Sellam Associates home" onClick={() => setMenuOpen(false)}>
          <img src="/assets/sellam-associates-logo.png" alt="Sellam Associates" />
        </a>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>
        <nav className={`main-nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a className={label === "Contact Us" ? "nav-contact" : ""} href={href} key={label} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <>
      <footer className="site-footer">
        <div className="footer-main">
          <a className="footer-brand" href="/#home-hero" aria-label="Sellam Associates home">
            <img src="/assets/sellam-associates-logo.png" alt="Sellam Associates" />
          </a>
          <p>Sellam Associates provides local information and assistance. We are not the corporate office or official website of Tata AIA Life Insurance.</p>
          <div className="footer-hours">
            <strong>Office hours</strong>
            <span>10:00 AM – 7:00 PM</span>
            <span>Working days and weekly holidays to be confirmed</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Sellam Associates</span>
          <nav aria-label="Legal">
            <a href="/privacy-policy">Privacy Policy</a>
            <a href="/terms-of-use">Terms of Use</a>
            <a href="/website-disclaimer">Website Disclaimer</a>
          </nav>
          <a href="/#home-hero">Back to top ↑</a>
        </div>
      </footer>
      <a className="whatsapp-float" href="https://wa.me/919585495856" target="_blank" rel="noopener noreferrer" aria-label="Chat with Sellam Associates on WhatsApp">WhatsApp</a>
    </>
  );
}
