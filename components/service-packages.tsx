import { offers } from "@/lib/offers";

export function ServicePackages() {
  return <section className="section service-packages" id="packages" aria-labelledby="packages-title">
    <div className="landing-section-heading"><div><p className="eyebrow">A practical starting point</p><h2 id="packages-title">A clear scope.<br/>An agreed price.</h2></div><p>Starting packages for service businesses. We confirm fit, eligibility and a written quote before work begins.</p></div>
    <div className="package-grid">{offers.map(offer => <article key={offer.title} className={offer.featured ? "package-card featured-package" : "package-card"}>
      <h3>{offer.title}</h3><p className="package-price">{offer.price}<span>{offer.cadence}</span></p><p>{offer.scope}</p><a className="button light" href={"/contact?service=" + offer.service}>Discuss this package</a>
    </article>)}</div>
    <p className="package-terms">Prices in USD for the stated scope. Domain, hosting, business email, paid tools and applicable taxes are separate. Client-supplied content and authorized access are required. No ongoing plan is required for a one-time project.</p>
    <p className="package-terms">Google Business Profile is provided by Google at no charge. Our fee covers our agreed services. Owners retain control; verification, rankings, leads and sales are not guaranteed. <a href="https://support.google.com/business/answer/7163406?hl=en">Read Google’s guide to working with a third party.</a></p>
  </section>;
}
