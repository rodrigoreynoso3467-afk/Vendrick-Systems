import {ContactForm} from '@/components/contact-form';
import type {Metadata} from 'next';
import Image from 'next/image';
import {steps} from '@/lib/content';
import {ServicePackages} from '@/components/service-packages';
export const metadata:Metadata={alternates:{canonical:'/'}};
export default function Home(){return <>
      <section className="hero cinematic-hero" data-motion-scene>
        <Image src="/images/vendrick-earth.webp" alt="" fill priority sizes="100vw" className="hero-image" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="dot" /> WEBSITES · BUSINESS PROFILES · AUTOMATION
          </p>
          <h1>
            Built for the standard
            <br />
            your business <em>sets.</em>
          </h1>
          <p className="lead">
            Considered websites and focused business systems for firms that value their reputation. Present your expertise clearly, make inquiries straightforward, and bring consistency to the work behind the scenes.
          </p>
          <div className="actions">
            <a className="button light" href="#contact">
              Discuss your project <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="/services">
              Explore our services <span aria-hidden="true">→</span>
            </a>
          </div>
          <p className="hero-note">
            Founder-led communication. Written scope. A considered handover.
          </p>
        </div>
      </section>

<section className="section landing-services" aria-labelledby="landing-services-title">
 <div className="landing-section-heading"><div><p className="eyebrow">01 / WHAT WE DO</p><h2 id="landing-services-title">Make the everyday<br/>work better.</h2></div><p>For established service businesses, specialist firms and owner-led companies that care how their work is presented and delivered.</p></div>
 <div className="landing-service-list">{[
 {n:'01',title:'Business websites',text:'Explain your services, show your work, and give customers a clear way to inquire.',slug:'websites'},
 {n:'02',title:'Google Business Profile',text:'Keep eligible business information accurate, with owner-approved updates and optional care.',slug:'google-business-profile'},
 {n:'03',title:'Business automation',text:'Clean spreadsheets, generate reports and PDFs, and connect repeatable steps.',slug:'process-automation'}
 ].map(s=><a href={'/services#'+s.slug} key={s.slug}><span className="landing-number">{s.n}</span><h3>{s.title}</h3><p>{s.text}</p><span className="landing-arrow" aria-hidden="true">↗</span></a>)}</div>
 <div className="landing-services-foot"><p>Combining recurring spreadsheets or rebuilding reports?</p><a className="text-link" href="/excel-csv-automation">Explore Excel & CSV automation →</a></div>
</section>
<ServicePackages primaryOnly/>
<section className="section landing-process" aria-labelledby="landing-process-title"><div className="landing-section-heading"><div><p className="eyebrow">02 / HOW WE WORK</p><h2 id="landing-process-title">Clear scope.<br/>Direct communication.</h2></div><p>A direct working relationship, an agreed standard for delivery, and clear responsibilities from the first conversation through handover.</p></div><ol>{steps.map((s,i)=><li key={s.title}><span className="landing-number">0{i+1}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol><a className="text-link" href="/about">Meet Vendrick Systems →</a></section>
<section id="contact" className="section landing-contact landing-contact-form" aria-labelledby="landing-contact-title"><div className="landing-contact-intro"><p className="eyebrow">03 / GET IN TOUCH</p><h2 id="landing-contact-title">Let’s talk about<br/>your project.</h2><p>Tell us about your company, the result you need, and your preferred timing. We’ll review the fit and define a useful next step.</p><a className="acquisition-phone" href="tel:+17863443865">Call Maximilian: 786-344-3865</a><a className="text-link" href="mailto:vendricksystems@gmail.com">vendricksystems@gmail.com →</a><small>You can call, email or use the inquiry form.</small><a className="text-link landing-example-link" href="/demo">Explore an example →</a></div><ContactForm compact/></section>
</>}
