import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

const description = "Excel and CSV automation for recurring business reports. Consolidate exports, validate records and flag exceptions with a tool scoped to your workflow. Miami-based, serving businesses remotely.";
export const metadata: Metadata = {
  title: "Excel & CSV Automation for Business Reporting",
  description,
  alternates: { canonical: "/excel-csv-automation" },
  openGraph: { title: "Excel & CSV Automation | Vendrick Systems", description, url: "/excel-csv-automation", images: ["/social.png"] },
};

export default function SpreadsheetAutomation() {
  return <>
    <section className="page-intro acquisition-intro">
      <p className="eyebrow">EXCEL & CSV AUTOMATION / VENDRICK SYSTEMS</p>
      <h1>Your recurring report.<br />Without rebuilding it.</h1>
      <p className="lead">Bring your exports, reporting rules and an example of the result you need. We build a focused tool to combine the files, check the records and produce a consistent report.</p>
      <div className="actions">
        <a className="button light" href="#assessment">Discuss your reporting task <span aria-hidden="true">↗</span></a>
        <a className="text-link" href="/demo?example=cleanup">Try the spreadsheet demonstration →</a>
      </div>
      <p className="acquisition-caption">Miami-based. Remote delivery. A written scope and quote before development.</p>
    </section>
    <section className="section acquisition-section" aria-labelledby="deliverables-title">
      <div className="landing-section-heading"><div><p className="eyebrow">ONE WORKFLOW / A CLEAR DELIVERABLE</p><h2 id="deliverables-title">From recurring exports<br />to a report you can review.</h2></div><p>Useful for owners, bookkeepers and operations teams who already know what their finished report should contain.</p></div>
      <div className="acquisition-grid">
        {[
          ["Consolidate", "Read the agreed Excel or CSV layouts and combine the records into a structured workbook."],
          ["Check", "Apply your rules for required fields, dates, duplicates and totals. Separate exceptions for human review."],
          ["Report", "Produce the agreed summary and detail sheets, with source references where needed."],
          ["Hand over", "Receive the agreed tool, setup instructions, representative acceptance checks and an operating walkthrough."],
        ].map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
      </div>
    </section>
    <section className="section acquisition-proof" aria-labelledby="example-title">
      <div><p className="eyebrow">EXPLORE THE WORK</p><h2 id="example-title">See the input.<br />Inspect the result.</h2><p>Our interactive examples demonstrate spreadsheet cleanup and report generation using fictional data. Run the examples and inspect the records flagged for review.</p><div className="actions"><a className="button light" href="/demo?example=cleanup">Explore spreadsheet cleanup →</a><a className="text-link" href="/demo?example=reporting">Explore reporting →</a></div><small>Concept demonstrations, not customer projects or measured customer results.</small></div>
      <aside><h3>What makes a useful first project?</h3><p>One recurring report. Known file layouts. Agreed calculation rules. A named person to review exceptions.</p><p>We assess the files and operating environment before promising a price or delivery date. Existing Excel features may already be sufficient for simpler tasks.</p><a className="text-link" href="/guides/recurring-spreadsheet-reports">Read the reporting preparation guide →</a></aside>
    </section>
    <section className="section acquisition-scope" aria-labelledby="scope-title"><p className="eyebrow">SCOPE / INVESTMENT</p><h2 id="scope-title">Start with one useful result.</h2><p>Pricing depends on file variation, reporting rules, validation, deployment and handover. We confirm deliverables, acceptance criteria, price and payment milestones in writing before work begins.</p><p>Live accounting-system integrations, automated email delivery, complex forecasting, historical data repair and ongoing maintenance are separate scopes. We do not replace your accountant’s judgment or approve financial records on your behalf.</p></section>
    <section id="assessment" className="section acquisition-contact" aria-labelledby="assessment-title">
      <div><p className="eyebrow">DISCUSS YOUR TASK</p><h2 id="assessment-title">Tell us what arrives.<br />Show us what you need.</h2><p>Describe the files, how often the task repeats and the report you want. Start with a description; we will agree on a safe way to review anonymized samples if needed.</p><a className="acquisition-phone" href="tel:+17863443865">Call Maximilian: 786-344-3865</a><a className="text-link" href="mailto:vendricksystems@gmail.com">vendricksystems@gmail.com →</a><small>An inquiry starts a fit assessment. It does not commit you to a project.</small></div>
      <ContactForm compact selectedService="excel-csv" source="spreadsheet-service" />
    </section>
  </>;
}
