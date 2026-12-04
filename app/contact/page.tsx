import type { Metadata } from "next";
import { Intro } from "@/components/ui";
import { inquiryServices } from "@/lib/content";
import { ContactForm } from "@/components/contact-form";
export const metadata: Metadata = {
  title: "Contact",
  alternates: { canonical: "/contact" },
};
export default async function Contact({searchParams}:{searchParams:Promise<{service?:string;source?:string}>}) {
 const query=await searchParams;
 const requested=query.service;
 const selectedService=inquiryServices.some(s=>s.slug===requested)?requested:undefined;
  return (
    <>
      <Intro
        label="Start a conversation"
        title="Tell us about your project."
      >
        You don’t need a technical specification. Describe what happens today and what you’d like to improve.
      </Intro>
      <section className="section contact-layout">
        <aside>
          <h2>A useful first step.</h2>
          <p><a className="acquisition-phone" href="tel:+17863443865">Call Maximilian: 786-344-3865</a></p>
          <p>
            You don’t need a technical specification. Describe what happens
            today and what you would like to change.
          </p>
          <ol className="contact-steps">
            <li>Share the website, profile or workflow and your goals.</li>
            <li>We review the fit and technical requirements.</li>
            <li>We discuss scope and an estimate if appropriate. No commitment to proceed.</li>
          </ol>
          <div className="contact-note">
            Please don’t include passwords, payment information, or confidential
            customer records.
          </div>
        </aside>
        <ContactForm selectedService={selectedService} source={query.source} />
      </section>
    </>
  );
}
