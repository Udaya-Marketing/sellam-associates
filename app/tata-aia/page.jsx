const official = "https://www.tataaia.com";

export const metadata = {
  title: "Tata AIA Life Insurance | Sellam Associates",
  description: "Official Tata AIA company information and links, with local assistance from Sellam Associates in Namakkal."
};

export default function TataAiaPage() {
  return (
    <main className="inner-page">
      <section className="page-hero tata-hero">
        <div className="page-hero-content">
          <p className="eyebrow"><span></span> Company information</p>
          <img className="tata-aia-logo" src="/assets/tata-aia-life-insurance-logo.png" alt="Tata AIA Life Insurance" />
          <h1>Tata AIA<br /><em>Life Insurance</em></h1>
          <p>Explore the company and its life, savings, wealth and retirement solution categories through official Tata AIA resources.</p>
          <a className="button button-primary" href={`${official}/about-us.html`} target="_blank" rel="noopener noreferrer">Visit official website <span>↗</span></a>
        </div>
      </section>

      <section className="section content-section">
        <div className="section-heading">
          <div><p className="section-kicker">About the company</p><h2>A joint venture in life insurance.</h2></div>
          <p>Information on this page is based on Tata AIA Life Insurance's official About Us page. For current details, refer to the insurer directly.</p>
        </div>
        <div className="info-panel">
          <p>Tata AIA Life Insurance Company Limited is a joint venture formed by Tata Sons Pvt. Ltd. and AIA Group Ltd. (AIA). Tata AIA states that the company combines Tata's leadership position in India with AIA's presence across 18 markets in the Asia Pacific region.</p>
          <p>This site belongs to Sellam Associates. It is not Tata AIA Life Insurance's official website, corporate office or customer-service channel.</p>
          <a className="text-link" href={`${official}/about-us.html`} target="_blank" rel="noopener noreferrer">Read Tata AIA's company information <span>↗</span></a>
        </div>
      </section>

      <section className="solutions section">
        <div className="section-heading">
          <div><p className="section-kicker">Solution categories</p><h2>Explore at the source.</h2></div>
          <p>Product features, conditions, eligibility, benefits and charges vary. Always review the insurer's current official documents.</p>
        </div>
        <div className="category-grid">
          {[
            ["Life insurance", "Explore the insurer's current life insurance plans and product information.", "/life-insurance-plans.html"],
            ["Savings", "Review the savings solutions listed on the official website.", "/life-insurance-plans/savings-solutions.html"],
            ["Wealth", "Explore the insurer's wealth solution categories and related disclosures.", "/life-insurance-plans/wealth-solutions.html"],
            ["Retirement", "Review retirement and pension solution information from the insurer.", "/life-insurance-plans/retirement-and-pension-solutions.html"]
          ].map(([title, copy, path]) => (
            <article className="category-card" key={title}>
              <span className="category-mark" aria-hidden="true">✦</span>
              <h3>{title}</h3>
              <p>{copy}</p>
              <a className="text-link" href={`${official}${path}`} target="_blank" rel="noopener noreferrer">View official products <span>↗</span></a>
            </article>
          ))}
        </div>
      </section>

      <section className="section content-section two-column">
        <div>
          <p className="section-kicker">Local assistance</p>
          <h2>Sellam Associates is separate from Tata AIA.</h2>
          <p>Sellam Associates can help local visitors find policy information and navigate official insurer resources. Product terms and policy decisions are determined by Tata AIA's official documents and processes. Any solicitation or recommendation is subject to the applicable appointment and regulatory requirements.</p>
          <a className="button button-primary" href="/#contact">Contact Sellam Associates <span>→</span></a>
        </div>
        <aside className="support-card">
          <p className="section-kicker">Official Tata AIA support</p>
          <h3>For application and policy queries</h3>
          <p>Call: <a href="tel:18602669966">1-860-266-9966</a><br />Monday–Saturday, 10 AM–7 PM IST (call charges apply, as noted by Tata AIA)</p>
          <p>Email: <a href="mailto:customercare@tataaia.com">customercare@tataaia.com</a><br />WhatsApp: <a href="https://api.whatsapp.com/send?phone=7045669966" target="_blank" rel="noopener noreferrer">7045669966</a></p>
          <a className="text-link" href={`${official}/about-us.html`} target="_blank" rel="noopener noreferrer">Verify contact details with Tata AIA <span>↗</span></a>
        </aside>
      </section>
    </main>
  );
}
