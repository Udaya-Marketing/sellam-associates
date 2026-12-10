const whatsapp = (message) => `https://wa.me/919585495856?text=${encodeURIComponent(message)}`;

const developmentSections = [
  ["Role and Responsibilities", [
    "Create financial awareness among individuals.",
    "Educate people about savings, life insurance and financial planning.",
    "Help individuals understand financial solutions based on their financial goals and needs.",
    "Build meaningful and long-term customer relationships.",
    "Develop professional networks.",
    "Participate in business development activities."
  ]],
  ["Training and Professional Support", [
    "Training in insurance and financial awareness.",
    "Introduction to mutual funds and investment concepts.",
    "Financial planning knowledge development.",
    "Customer relationship management.",
    "Business development guidance.",
    "Professional mentoring and continuous learning."
  ]],
  ["Why Become a Development Partner?", [
    "No prior industry experience required, subject to applicable eligibility requirements.",
    "Comprehensive training and professional guidance.",
    "Opportunity to learn about insurance and financial planning.",
    "Opportunity to help individuals make informed financial decisions.",
    "Build your own professional network.",
    "Performance-based earning opportunities.",
    "Opportunities for continuous learning and professional growth."
  ]]
];

const serviceCards = [
  {
    id: "insurance-advisor",
    number: "01",
    icon: "◇",
    title: "Insurance Advisor",
    copy: "An insurance advisor can help customers understand life insurance requirements, available products, policy information, coverage, exclusions and application procedures.",
    note: "Recommendations and policy sales must follow applicable insurer appointment and regulatory requirements.",
    cta: "Enquire About Insurance",
    message: "Hello, I would like to enquire about insurance information."
  },
  {
    id: "customer-support",
    number: "03",
    icon: "♡",
    title: "Customer Support & Life Insurance Guidance",
    copy: "Get assistance understanding life insurance options, financial protection planning, savings and retirement-related insurance solutions, policy information, application guidance and premium payment assistance.",
    note: "Policy features, terms, exclusions and benefits are set out in the relevant insurer's official documents. We can direct customers to official insurer support channels.",
    cta: "Get Assistance",
    message: "Hello, I would like assistance with life insurance information."
  },
  {
    id: "mutual-funds",
    number: "04",
    icon: "◎",
    title: "Mutual Fund Distribution & SIP Guidance",
    copy: "A mutual fund pools money from investors to invest according to its stated objective. A Systematic Investment Plan (SIP) is a way to invest a chosen amount at regular intervals; the value of investments can rise or fall.",
    note: "Mutual fund distribution is not being solicited on this website pending confirmation of valid AMFI ARN, NISM certification, applicable AMC empanelment and required disclosures. This is general information, not personalized investment advice. SIPs do not guarantee returns.",
    cta: "Mutual Fund Enquiry",
    message: "Hello, I would like to ask about mutual fund services and relevant distributor credentials."
  },
  {
    id: "health-insurance",
    number: "05",
    icon: "+",
    title: "Health Insurance Guidance",
    copy: "Understand common health insurance concepts such as individual cover, family floater cover, sum insured, waiting periods, exclusions and hospitalisation-related coverage.",
    note: "Review policy terms carefully. Claims, cashless treatment and coverage of particular expenses are not assured. Product solicitation is only available where the required insurer appointment or authorization is in place; health insurance is separate from Tata AIA life insurance.",
    cta: "Health Insurance Enquiry",
    message: "Hello, I would like to enquire about health insurance guidance."
  }
];

export const metadata = {
  title: "Our Services | Sellam Associates",
  description: "Explore local insurance guidance, customer support and the Development Partner opportunity at Sellam Associates."
};

export default function ServicesPage() {
  return (
    <main className="inner-page">
      <section className="page-hero services-hero">
        <div className="page-hero-content">
          <p className="eyebrow"><span></span> Local guidance and opportunity</p>
          <h1>Services built<br /><em>around people.</em></h1>
          <p>Clear information, customer assistance and a professional development opportunity in Namakkal.</p>
          <a className="button button-primary" href="#service-list">Explore services <span>↓</span></a>
        </div>
      </section>

      <section className="service-list section" id="service-list">
        <div className="section-heading">
          <div><p className="section-kicker">Our services</p><h2>Guidance with clarity.</h2></div>
          <p>Service availability depends on the relevant authorization, insurer requirements and applicable regulations.</p>
        </div>
        <div className="service-grid">
          {serviceCards.slice(0, 1).map((service) => <ServiceCard key={service.id} service={service} />)}
        </div>

        <article className="development-feature" id="development-partner">
          <div className="development-heading">
            <p className="section-kicker light">Career development opportunity</p>
            <span className="service-number">02 / DEVELOPMENT PARTNER</span>
            <h2>Build a career in financial services.</h2>
            <p className="development-approved">Become a Development Partner at Sellam Associates and build a career in financial services. Learn about insurance, mutual funds, savings and financial planning through professional training and guidance. Help individuals understand financial solutions, build meaningful customer relationships and grow your professional network with performance-based earning opportunities. No prior industry experience is required.</p>
            <p className="earning-note">Eligibility remains subject to applicable requirements. Earnings depend on performance and the applicable business arrangements; no fixed salary, guaranteed income or assured earnings are promised.</p>
            <a className="button button-light" href={whatsapp("Hello, I would like to become a Development Partner at Sellam Associates.")} target="_blank" rel="noopener noreferrer">Become a Development Partner <span>↗</span></a>
            <a className="development-secondary" href={whatsapp("Hello, I would like to enquire about the Development Partner opportunity.")} target="_blank" rel="noopener noreferrer">Enquire Now →</a>
          </div>
          <div className="development-lists">
            {developmentSections.map(([title, items]) => (
              <div className="development-list" key={title}>
                <h3>{title}</h3>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
            <div className="development-list">
              <h3>Career Opportunity</h3>
              <p>A professional career development opportunity suitable for freshers and experienced individuals. The Development Partner role is separate from employee vacancies and from any insurance advisor appointment. It does not by itself make a participant a Tata AIA employee, insurance advisor, investment adviser or statutory designee.</p>
            </div>
          </div>
        </article>

        <div className="service-grid">
          {serviceCards.slice(1).map((service) => <ServiceCard key={service.id} service={service} />)}
        </div>
        <p className="compliance-note">All information is general. Before publication or service delivery, role descriptions, authorizations, registration details and disclosures must be verified and approved by the relevant client and compliance stakeholders.</p>
      </section>
    </main>
  );
}

function ServiceCard({ service }) {
  return (
    <article className="service-card" id={service.id}>
      <div className="service-card-top"><span className="service-icon" aria-hidden="true">{service.icon}</span><span className="service-number">{service.number}</span></div>
      <h3>{service.title}</h3>
      <p>{service.copy}</p>
      <p className="service-note">{service.note}</p>
      <a className="button button-primary" href={whatsapp(service.message)} target="_blank" rel="noopener noreferrer">{service.cta} <span>↗</span></a>
    </article>
  );
}
