"use client";

import { useEffect } from "react";
import { featuredGalleryNumbers, galleryImages } from "./galleryImages";

export default function Home() {
  useEffect(() => {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
    return () => revealObserver.disconnect();
  }, []);

  return (
    <>
      <main>
        <section className="hero" id="home-hero">
          <div className="hero-bg"></div>
          <div className="hero-content reveal">
            <p className="eyebrow"><span></span> Local Financial Services Guidance</p>
            <h1>Protect today.<br /><em>Secure tomorrow.</em></h1>
            <p className="hero-copy">Thoughtful local guidance for important financial and career decisions.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="/tata-aia">Explore Tata AIA <span>→</span></a>
              <a className="button button-ghost" href="/#contact">Contact our team</a>
            </div>
          </div>
          <div className="hero-card reveal">
            <span className="card-icon">SA</span>
            <div><strong>Your family. Your future.</strong><p>Plans designed around your life goals.</p></div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Business highlights">
          <div><strong>Local</strong><span>Namakkal Assistance</span></div>
          <div><strong>Clear</strong><span>Policy Information</span></div>
          <div><strong>Personal</strong><span>Customer Support</span></div>
        </section>

        <section className="about section" id="about">
          <div className="about-media reveal">
            <img src="/assets/photo-3.png" alt="Sellam Associates office in Namakkal" />
            <div className="experience-badge"><strong>Local</strong><span>Office in Namakkal</span></div>
          </div>
          <div className="about-content reveal">
            <p className="section-kicker">About Sellam Associates</p>
            <h2>Insurance that keeps life moving forward.</h2>
            <p>Sellam Associates provides life insurance guidance and financial planning solutions through Tata AIA Life Insurance, helping individuals with policy information, savings, retirement planning and financial protection. We also support aspiring insurance advisors with career opportunities, onboarding and professional development.</p>
            <p>Sellam Associates provides local information and assistance. We are separate from Tata AIA Life Insurance and are not its corporate office or official website. Any product solicitation or recommendation is subject to applicable insurer appointment and regulatory requirements.</p>
            <p>Insurer appointments, product terms and policy decisions are governed by the relevant insurer and its official documents.</p>
            <div className="about-actions">
              <a className="text-link" href="/services">Explore our services <span>→</span></a>
              <a className="phone-link" href="tel:+919585495856">+91 95854 95856</a>
            </div>
          </div>
        </section>

        <section className="solutions section" id="solutions">
          <div className="section-heading reveal">
            <div><p className="section-kicker">Life Insurance Solutions</p><h2>Plan for every chapter.</h2></div>
            <p>Browse life insurance, savings, wealth and retirement categories using official insurer product information.</p>
          </div>
          <div className="solution-grid">
            {[
              ["01", "◇", "Life Insurance", "Explore current life insurance product information directly from Tata AIA."],
              ["02", "◎", "Savings", "Review the insurer's current savings solution categories and product documents."],
              ["03", "◈", "Wealth", "Explore official information about wealth solution categories."],
              ["04", "⌂", "Retirement", "Review current retirement solution information from the insurer."]
            ].map(([number, icon, title, copy]) => (
              <article className="solution-card reveal" key={number}>
                <span className="solution-number">{number}</span>
                <div className="solution-icon">{icon}</div>
                <h3>{title}</h3><p>{copy}</p>
                <a href="/tata-aia" aria-label={`Explore official information about ${title}`}>Explore official information <span>→</span></a>
              </article>
            ))}
          </div>
        </section>

        <section className="careers section" id="careers">
          <div className="career-content reveal">
            <p className="section-kicker light">Employment & Development Opportunities</p>
            <h2>Find your next step.</h2>
            <p>Explore part-time and full-time employment opportunities, or learn about the separate Development Partner opportunity.</p>
            <ul>
              <li><strong>Options</strong><span>Part-time and full-time</span></li>
              <li><strong>Process</strong><span>Role-specific criteria and onboarding</span></li>
              <li><strong>Apply</strong><span>Contact our local team</span></li>
            </ul>
            <a className="button button-light" href="/careers">Explore Careers <span>→</span></a>
          </div>
          <div className="career-image reveal">
            <img src="/assets/photo-11.png" alt="Sellam Associates advisor training session" />
            <div className="image-caption">Training. Guidance. Growth.</div>
          </div>
        </section>

        <section className="gallery section" id="gallery">
          <div className="gallery-preview-heading reveal">
            <div><p className="section-kicker">Inside Sellam Associates</p><h2>A team committed to trust.</h2></div>
            <p>Our people, office and advisor training sessions in Namakkal.</p>
            <a className="button button-primary gallery-view-more" href="/gallery">View more <span>→</span></a>
          </div>
          <div className="gallery-preview-grid">
            {galleryImages.filter(({ number }) => featuredGalleryNumbers.includes(number)).map(({ number, alt }, index) => (
              <figure className={`gallery-preview-card gallery-preview-card-${index + 1} reveal`} key={number}>
                <img src={`/assets/whatsapp-${number}.jpeg`} alt={alt} />
                <figcaption>{alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-content reveal">
            <p className="section-kicker light">Start a Conversation</p>
            <h2>How can we help you?</h2>
            <p>Speak with our local team about life insurance information, career opportunities or a suitable appointment.</p>
            <div className="contact-details">
              <a href="tel:+919585495856"><span>Call</span><strong>+91 95854 95856</strong></a>
              <a href="mailto:sellamassociatesnkl@gmail.com"><span>Email</span><strong>sellamassociatesnkl@gmail.com</strong></a>
            </div>
            <div className="contact-hours">
              <strong>Office hours</strong>
              <span>10:00 AM – 7:00 PM</span>
              <span>Working days and weekly holidays to be confirmed</span>
            </div>
          </div>
          <div className="contact-card reveal">
            <p className="card-label">Visit our office</p>
            <h3>Sellam Associates</h3>
            <address>654J+MXX, 381B, National Highway,<br />Andavarnagar East, Trichy Main Road,<br />Namakkal, Tamil Nadu 637002</address>
            <a className="button button-primary" href="https://www.google.com/maps/search/?api=1&query=Sellam%20Associates%20Namakkal%20Tamil%20Nadu%20637002" target="_blank" rel="noopener noreferrer">Get Directions <span>→</span></a>
          </div>
        </section>
      </main>

    </>
  );
}
