export const metadata = {
  title: "Careers | Sellam Associates",
  description: "Explore employment opportunities and the separate Development Partner opportunity with Sellam Associates."
};

export default function CareersPage() {
  return (
    <main className="inner-page">
      <section className="page-hero careers-hero">
        <div className="page-hero-content">
          <p className="eyebrow"><span></span> Careers at Sellam Associates</p>
          <h1>Grow with<br /><em>purpose.</em></h1>
          <p>Explore employment opportunities and a separate professional Development Partner opportunity.</p>
          <a className="button button-primary" href="#employment">View opportunities <span>↓</span></a>
        </div>
      </section>

      <section className="section content-section">
        <div className="section-heading">
          <div><p className="section-kicker">Employment Opportunities</p><h2>Part-time or full-time.</h2></div>
          <p>Vacancies and role requirements may vary. Contact Sellam Associates to check current openings.</p>
        </div>
        <div className="employment-options" id="employment">
          <article className="employment-card"><span className="service-icon" aria-hidden="true">◷</span><h3>Part-Time</h3><p>Ask us about current part-time openings and role-specific schedules.</p></article>
          <article className="employment-card"><span className="service-icon" aria-hidden="true">▣</span><h3>Full-Time</h3><p>Ask us about current full-time openings and role-specific responsibilities.</p></article>
        </div>
        <div className="career-details-grid">
          <article className="info-panel">
            <h3>Eligibility criteria</h3>
            <p>Criteria are specific to each vacancy and will be shared during the application process. Do not assume eligibility until the role requirements are confirmed.</p>
          </article>
          <article className="info-panel">
            <h3>Responsibilities</h3>
            <p>Job responsibilities depend on the position. The role description, reporting arrangements and any applicable qualifications will be explained before an application proceeds.</p>
          </article>
          <article className="info-panel">
            <h3>Training and onboarding</h3>
            <p>Role-specific onboarding and training details will be discussed with candidates for a relevant opening.</p>
          </article>
          <article className="info-panel">
            <h3>How to apply</h3>
            <p>Contact us to ask about current vacancies. We will explain the application steps and any documents required.</p>
            <p><a href="tel:+919585495856">+91 95854 95856</a><br /><a href="mailto:sellamassociatesnkl@gmail.com">sellamassociatesnkl@gmail.com</a></p>
            <a className="text-link" href="https://wa.me/919585495856?text=Hello%2C%20I%20would%20like%20to%20ask%20about%20current%20employment%20opportunities." target="_blank" rel="noopener noreferrer">Enquire about employment <span>↗</span></a>
          </article>
        </div>
        <p className="compliance-note">No employment, fixed salary, guaranteed income or commission is offered or promised by this page. Any offer will be set out in the relevant approved written terms.</p>
      </section>

      <section className="development-career-callout">
        <div>
          <p className="section-kicker light">A separate opportunity</p>
          <h2>Explore the Development Partner path.</h2>
          <p>Learn about the role, training and performance-based earning arrangements. This is not an employee vacancy, an insurance advisor appointment or a Tata AIA employment role.</p>
          <a className="button button-light" href="/services#development-partner">Learn about Development Partner <span>→</span></a>
        </div>
        <img src="/assets/photo-11.png" alt="Professional training session at Sellam Associates" />
      </section>
    </main>
  );
}
