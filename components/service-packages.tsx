import { offers } from "@/lib/offers";

export function ServicePackages({ primaryOnly = false }: { primaryOnly?: boolean }) {
  const displayedOffers = primaryOnly ? [...offers.filter(offer => offer.featured), ...offers.filter(offer => offer.service === "process-automation")] : offers;
  return <section className="section service-packages" id="packages" aria-labelledby="packages-title">
    <div className="landing-section-heading"><div><p className="eyebrow">Selected engagements</p><h2 id="packages-title">A defined engagement.<br/>A clear investment.</h2></div><p>Choose a starting scope, then agree the details in writing. Each engagement includes defined deliverables, review points and handover.</p></div>
    <div className={primaryOnly ? "package-grid primary-package-grid" : "package-grid"}>{displayedOffers.map(offer => <article key={offer.title} className={offer.featured ? "package-card featured-package" : "package-card"}>
      {offer.featured && <p className="package-label">Business website engagement</p>}<h3>{offer.title}</h3><p className="package-price">{offer.price}<span>{offer.cadence}</span></p><p>{offer.scope}</p><a className="button light" href={"/contact?service=" + offer.service}>Discuss this engagement</a>
    </article>)}</div>
    {primaryOnly && <p className="package-terms">Have a smaller, clearly defined requirement? <a href="/services#packages">View all services and starting scopes →</a></p>}
    <p className="package-terms">Prices in USD for the stated scope. Domain, hosting, business email, paid tools and applicable taxes are separate. Client-supplied content and authorized access are required. No ongoing plan is required for a one-time project.</p>
    <p className="package-terms">Google Business Profile is provided by Google at no charge. Our fee covers our agreed services. Owners retain control; verification, rankings, leads and sales are not guaranteed. <a href="https://support.google.com/business/answer/7163406?hl=en">Read Google’s guide to working with a third party.</a></p>
  </section>;
}
