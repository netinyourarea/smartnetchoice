import {
  Activity, Check, Cable, Headphones, House, MonitorPlay, Phone, ShieldCheck, Tv, Wifi, X, Zap,
} from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { COMPANY } from "@/components/site/site-data";
import { ArrowLink, CallButton, Disclaimer, LiveBadge, SectionEyebrow } from "@/components/site/site-shared";

function DispatchBanner({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <section className="dispatch-banner">
      <div className="dispatch-inner site-container">
        <div>
          <SectionEyebrow>{eyebrow}</SectionEyebrow>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
        <div className="dispatch-actions">
          <LiveBadge />
          <a className="dispatch-number" href={COMPANY.phoneHref}><Phone aria-hidden="true" /> {COMPANY.phone}</a>
          <CallButton className="button-contrast" />
        </div>
      </div>
      <div className="dispatch-inner site-container dispatch-disclaimer-row"><Disclaimer className="on-dark" /></div>
    </section>
  );
}

const comparison = [
  ["Role", "Independent technical assistance", "Delivers the service itself"],
  ["Sells internet or cable subscriptions", "No", "Yes"],
  ["Official customer support for a brand", "No", "Yes"],
  ["Affiliated with any provider", "No", "Depends on the company"],
  ["Guaranteed technical fixes", "No", "Per the provider’s terms"],
  ["Help understanding your connection issue", "Yes", "Varies"],
];

function ScopeSection() {
  return (
    <section className="scope-section site-container">
      <div className="scope-grid">
        <article className="scope-card">
          <SectionEyebrow>WHAT WE DO</SectionEyebrow>
          <p>At {COMPANY.name}, we help users:</p>
          <ul className="check-list">
            <li><Check aria-hidden="true" /> Talk through slow internet, connection drops and Wi-Fi problems</li>
            <li><Check aria-hidden="true" /> Understand troubleshooting options for your router and modem</li>
            <li><Check aria-hidden="true" /> Get help with cable TV signal and interruption issues</li>
            <li><Check aria-hidden="true" /> Learn how to navigate service provider processes</li>
          </ul>
          <p>Our role is limited to independent guidance and assistance only.</p>
        </article>
        <article className="scope-card scope-card--not">
          <SectionEyebrow>WHAT WE DO NOT DO</SectionEyebrow>
          <p>To avoid confusion, please note:</p>
          <ul className="check-list">
            <li><X aria-hidden="true" /> We are not an Internet Service Provider (ISP)</li>
            <li><X aria-hidden="true" /> We do not provide official customer support for any brand</li>
            <li><X aria-hidden="true" /> We are not affiliated, authorized, or endorsed by any telecom or cable company</li>
            <li><X aria-hidden="true" /> We do not sell internet or cable subscriptions</li>
            <li><X aria-hidden="true" /> We do not provide guaranteed technical fixes</li>
          </ul>
          <p>All mentions of providers, if any, are strictly for informational purposes only.</p>
        </article>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-inner site-container">
          <div className="home-hero-copy">
            <LiveBadge>Support Specialists Available</LiveBadge>
            <h1 className="display-heading">Having Internet or <span>Wi-Fi Problems?</span></h1>
            <p className="hero-subhead">Get assistance with your internet, router &amp; cable connection.</p>
            <div className="hero-actions">
              <CallButton className="button-amber" label="Call Now for Assistance" />
            </div>
            <p className="hero-independent"><ShieldCheck aria-hidden="true" /> Independent technical assistance. Not affiliated with any provider.</p>
          </div>
          <div className="hero-visual">
            <div className="hero-arch">
              <img src="/images/smartnet-home.webp" alt="A couple relaxing at home with a steady internet connection and TV" fetchPriority="high" />
            </div>
            <span className="hero-ring" aria-hidden="true" />
            <span className="hero-chip hero-chip--wifi"><Wifi aria-hidden="true" /> Slow Wi-Fi</span>
            <span className="hero-chip hero-chip--router"><Activity aria-hidden="true" /> Router issues</span>
            <span className="hero-chip hero-chip--tv"><MonitorPlay aria-hidden="true" /> Cable TV</span>
            <a className="hero-callcard" href={COMPANY.phoneHref}>
              <span className="hero-callcard-icon"><Headphones aria-hidden="true" /></span>
              <span><small>Speak to a specialist</small><strong>{COMPANY.phone}</strong></span>
            </a>
          </div>
        </div>
      </section>

      <section className="signal-strip" aria-label="Highlights">
        <div className="signal-strip-inner site-container">
          <span className="signal-strip-label">INDEPENDENT TECHNICAL ASSISTANCE</span>
          <span><Wifi aria-hidden="true" /> INTERNET &amp; WI-FI ISSUES</span>
          <span><Cable aria-hidden="true" /> ROUTER &amp; CABLE TV ISSUES</span>
          <span><Headphones aria-hidden="true" /> SUPPORT SPECIALISTS BY PHONE</span>
        </div>
      </section>

      <section className="feature-section site-container">
        <div className="feature-copy">
          <SectionEyebrow>INTERNET &amp; WI-FI TROUBLESHOOTING</SectionEyebrow>
          <h2 className="section-heading">Slow internet? Let&rsquo;s work out why.</h2>
          <p>Experiencing slow internet? Contact us to discuss available troubleshooting options for slow speeds, dropped connections and weak Wi-Fi.</p>
          <div className="mini-grid">
            <div><Zap aria-hidden="true" /><strong>Slow internet and connection drops</strong></div>
            <div><Wifi aria-hidden="true" /><strong>Wi-Fi not connecting or dropping</strong></div>
            <div><Activity aria-hidden="true" /><strong>Router and modem not working</strong></div>
          </div>
          <p className="fine-print">Troubleshooting guidance only. Service details and account access remain with your own service provider.</p>
        </div>
        <figure className="feature-photo"><img src="/images/smartnet-internet.webp" alt="A fiber router in a bright living room" loading="lazy" /></figure>
      </section>

      <section className="feature-section feature-section--dark">
        <div className="feature-inner site-container is-reversed">
          <figure className="feature-photo"><img src="/images/smartnet-family-tv.webp" alt="A family choosing a show on a 4K TV" loading="lazy" /></figure>
          <div className="feature-copy">
            <SectionEyebrow>CABLE TV ISSUES</SectionEyebrow>
            <h2 className="section-heading">Cable TV not working? Start with a call.</h2>
            <p>Get assistance understanding cable TV interruptions, signal problems and how your TV and equipment work together.</p>
            <ul className="check-list">
              <li><Check aria-hidden="true" /> Cable TV not working or losing signal</li>
              <li><Check aria-hidden="true" /> How TVs and cable equipment connect</li>
              <li><Check aria-hidden="true" /> Questions to ask your TV provider</li>
            </ul>
            <ArrowLink to="/cable-tv">See Cable TV</ArrowLink>
          </div>
        </div>
      </section>

      <section className="feature-section site-container">
        <div className="feature-copy">
          <SectionEyebrow>WORK, CALLS &amp; STREAMING</SectionEyebrow>
          <h2 className="section-heading">Connection dropping during work or streaming?</h2>
          <p>Talk through video-call freezes, buffering and Wi-Fi that struggles when several devices are online.</p>
          <div className="mini-grid">
            <div><Tv aria-hidden="true" /><strong>Buffering and freezing</strong></div>
            <div><House aria-hidden="true" /><strong>Dropped video calls</strong></div>
            <div><Activity aria-hidden="true" /><strong>Slow with many devices</strong></div>
          </div>
        </div>
        <figure className="feature-photo"><img src="/images/smartnet-home-work.webp" alt="A woman working from home on a laptop" loading="lazy" /></figure>
      </section>

      <section className="feature-section feature-section--tint">
        <div className="feature-inner site-container is-reversed">
          <figure className="feature-photo"><img src="/images/smartnet-installation.webp" alt="A technician connecting a home's fiber line" loading="lazy" /></figure>
          <div className="feature-copy">
            <SectionEyebrow>ROUTER &amp; EQUIPMENT</SectionEyebrow>
            <h2 className="section-heading">Router or modem acting up?</h2>
            <p>Get help understanding router and modem troubleshooting, so you know what to try and what to ask your service provider.</p>
            <ul className="check-list">
              <li><Check aria-hidden="true" /> Modem or router not working</li>
              <li><Check aria-hidden="true" /> Restart and reset steps explained</li>
              <li><Check aria-hidden="true" /> How to navigate provider processes</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="compare-section site-container">
        <div className="section-intro">
          <SectionEyebrow>INDEPENDENT TECHNICAL ASSISTANCE VS. A SERVICE PROVIDER</SectionEyebrow>
          <h2 className="section-heading">See the difference.</h2>
        </div>
        <div className="compare-wrap">
          <table className="compare-table">
            <thead><tr><th scope="col">Feature</th><th scope="col" className="is-us">{COMPANY.name}</th><th scope="col">A service provider</th></tr></thead>
            <tbody>
              {comparison.map(([feature, us, them]) => (
                <tr key={feature}>
                  <th scope="row">{feature}</th>
                  <td className="is-us">{us}</td>
                  <td>{them}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ScopeSection />

      <FaqSection />

      <DispatchBanner eyebrow="NEED HELP?" title="Call now. Speak to a Support Specialist." body="Are you looking for help with your existing internet or cable connection? Call us and speak to someone who can assist you." />
    </>
  );
}

export function AboutPage() {
  const principles = [
    { number: "01", heading: "Listen first", body: "We learn what is going wrong with your internet, Wi-Fi or cable TV before suggesting anything." },
    { number: "02", heading: "Explain clearly", body: "Plain answers about your issue and the troubleshooting options available, by phone." },
    { number: "03", heading: "Stay independent", body: "We are not tied to any provider, so our assistance stays independent and transparent." },
  ];

  return (
    <>
      <section className="about-hero site-container">
        <figure className="about-hero-image photo-frame">
          <img src="/images/smartnet-fiber-network.webp" alt="A technician tracing fiber connections inside a network cabinet" fetchPriority="high" />
          <figcaption><span>01 / BEHIND THE CONNECTION</span><span>Networks meet real homes</span></figcaption>
        </figure>
        <div className="about-hero-copy">
          <SectionEyebrow>ABOUT SMARTNET CHOICE</SectionEyebrow>
          <h1 className="display-heading">Better connected. Better understood.</h1>
          <p>{COMPANY.name} is an independent third-party service assistance provider offering technical assistance for internet, Wi-Fi, router and cable TV problems.</p>
          <div className="hero-actions"><CallButton /></div>
        </div>
      </section>

      <section className="about-manifesto">
        <div className="about-manifesto-inner site-container">
          <span className="manifesto-index">02<br />/ OUR APPROACH</span>
          <div><h2>Good support starts with a person, not a script.</h2><p>Every home setup is different. We listen to what is happening with your connection, then walk you through the troubleshooting options available.</p></div>
        </div>
      </section>

      <section className="about-principles site-container">
        <div className="section-intro">
          <SectionEyebrow>HOW WE HELP</SectionEyebrow>
          <h2 className="section-heading">Clear by design.</h2>
          <p>Clear answers matter as much as a reliable connection. Here is what guides every call.</p>
        </div>
        <div className="principle-list">
          {principles.map((item) => (
            <article className="principle-row" key={item.number}>
              <span>{item.number}</span><h3>{item.heading}</h3><p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-network">
        <div className="about-network-inner site-container">
          <div className="network-copy">
            <SectionEyebrow>THE NETWORK, MADE HUMAN</SectionEyebrow>
            <h2 className="section-heading">Technical problems, explained in plain language.</h2>
            <p>Connection types, equipment and fixes vary by provider and location. We help you understand your issue and ask the right questions.</p>
            <ArrowLink to="/internet">Explore home internet</ArrowLink>
          </div>
          <figure className="network-photo photo-frame">
            <img src="/images/smartnet-fiber.webp" alt="A technician arranging fiber-optic cables in a service cabinet" loading="lazy" />
            <figcaption><span>03 / THE DETAILS</span><span>Clear answers, one home at a time</span></figcaption>
          </figure>
        </div>
      </section>

      <DispatchBanner eyebrow="HAVE A QUESTION?" title="Let’s talk about your connection." body="Call and a support specialist will help you understand your issue." />
    </>
  );
}

export function InternetPage() {
  return (
    <>
      <section className="internet-hero site-container">
        <div className="internet-hero-copy">
          <SectionEyebrow>INTERNET &amp; WI-FI ASSISTANCE</SectionEyebrow>
          <h1 className="display-heading">Slow internet or Wi-Fi that keeps dropping?</h1>
          <p>Experiencing slow internet? Contact us to discuss available troubleshooting options for your connection, router and Wi-Fi.</p>
          <div className="hero-actions"><CallButton label="Call Now for Assistance" /></div>
          <p className="availability-note">Independent technical assistance. Service details and account access come from your own provider.</p>
        </div>
        <figure className="internet-hero-image photo-frame">
          <img src="/images/smartnet-install-visit.webp" alt="A technician fitting a broadband terminal inside a family home" fetchPriority="high" />
          <figcaption><span>01 / SETUP AT HOME</span><span>General setup information</span></figcaption>
        </figure>
      </section>

      <section className="internet-use-cases">
        <div className="internet-use-inner site-container">
          <div className="section-intro">
            <SectionEyebrow>COMMON INTERNET PROBLEMS</SectionEyebrow>
            <h2 className="section-heading">What we can help you with.</h2>
          </div>
          <div className="card-grid">
            <article><House aria-hidden="true" /><h3>Slow internet</h3><p>Internet running slow, or slow Wi-Fi during work, classes and calls.</p></article>
            <article><MonitorPlay aria-hidden="true" /><h3>Connection drops</h3><p>Internet not working or keeps disconnecting.</p></article>
            <article><Wifi aria-hidden="true" /><h3>Wi-Fi and router</h3><p>Wi-Fi not connecting, router troubleshooting, modem not working.</p></article>
          </div>
        </div>
      </section>

      <section className="internet-flow site-container">
        <div className="internet-flow-heading"><SectionEyebrow>HOW IT WORKS</SectionEyebrow><h2 className="section-heading">Know what to expect.</h2><p>Here is how a call with our assistance team works.</p></div>
        <div className="internet-flow-list">
          <article><span>01</span><h3>Call us</h3><p>Tell a support specialist what is going wrong.</p></article>
          <article><span>02</span><h3>Understand the issue</h3><p>Talk through your connection and the available troubleshooting options.</p></article>
          <article><span>03</span><h3>Know your next step</h3><p>Use what you learned, including when you speak with your own provider.</p></article>
        </div>
      </section>

      <DispatchBanner eyebrow="GENERAL GUIDANCE" title="Internet not working? Call us." body="Speak with a support specialist to understand your issue and available troubleshooting options." />
    </>
  );
}

export function CableTvPage() {
  return (
    <>
      <section className="tv-hero">
        <div className="tv-hero-inner site-container">
          <div className="tv-hero-copy">
            <SectionEyebrow>CABLE TV ASSISTANCE</SectionEyebrow>
            <h1 className="display-heading">Cable TV not working or signal problems?</h1>
            <p>Speak with our assistance team about cable TV interruptions, signal problems and available troubleshooting options.</p>
            <div className="hero-actions"><CallButton className="button-amber" label="Call Now for Assistance" /></div>
          </div>
          <figure className="tv-hero-image photo-frame">
            <img src="/images/smartnet-movie-night.webp" alt="Friends and family enjoying a movie together" fetchPriority="high" />
            <figcaption><span>01 / MOVIE NIGHT</span><span>Room for shared stories</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="channel-guide">
        <div className="channel-guide-inner site-container">
          <div className="section-intro">
            <SectionEyebrow>COMMON CABLE TV PROBLEMS</SectionEyebrow>
            <h2 className="section-heading">What we can help you with.</h2>
            <p>Cable equipment and service vary by provider and area. We offer troubleshooting assistance only.</p>
          </div>
          <div className="card-grid card-grid--four">
            <article><Tv aria-hidden="true" /><h3>No signal</h3><p>Cable TV not working or showing no picture.</p></article>
            <article><MonitorPlay aria-hidden="true" /><h3>Picture problems</h3><p>Pixelation, freezing and TV signal problems.</p></article>
            <article><House aria-hidden="true" /><h3>Equipment</h3><p>Cable box, remote and TV connection issues.</p></article>
            <article><Zap aria-hidden="true" /><h3>Interruptions</h3><p>Channels cutting out or service outages.</p></article>
          </div>
        </div>
      </section>

      <section className="tv-details site-container">
        <figure className="tv-details-photo photo-frame">
          <img src="/images/smartnet-tv.webp" alt="A family watching a nature program together" loading="lazy" />
          <figcaption><span>02 / THE VIEWING EXPERIENCE</span><span>Details vary by location</span></figcaption>
        </figure>
        <div className="tv-details-copy">
          <SectionEyebrow>WHAT TO EXPECT</SectionEyebrow>
          <h2 className="section-heading">Tell us what you are seeing.</h2>
          <div className="tv-detail-list">
            <article><span>01</span><div><h3>Describe the problem</h3><p>Tell us what your TV or cable box is doing.</p></div></article>
            <article><span>02</span><div><h3>Check your setup</h3><p>Understand how your equipment connects to your TVs.</p></div></article>
            <article><span>03</span><div><h3>Know your options</h3><p>Learn the troubleshooting options and when to contact your provider.</p></div></article>
          </div>
        </div>
      </section>

      <DispatchBanner eyebrow="CABLE TV NOT WORKING?" title="Call for assistance." body="Speak with a support specialist about your cable TV issue and available troubleshooting options." />
    </>
  );
}

const faqItems = [
  { question: "What services does SmartNet Choice offer?", answer: `${COMPANY.name} is an independent third-party service assistance provider. We offer technical assistance for slow internet, connection drops, router and Wi-Fi problems and cable TV interruptions.` },
  { question: "Are you an internet service provider?", answer: "No. We are not an ISP, we do not sell internet or cable subscriptions, and we are not affiliated with, authorized by, or endorsed by any service provider." },
  { question: "Is this official customer support for a provider?", answer: "No. We do not provide official customer support for any brand. For account or billing matters, contact your own provider." },
  { question: "What kind of help can I get?", answer: "A support specialist will help you understand your issue and the available troubleshooting options. We do not provide guaranteed technical fixes or access to your provider account." },
  { question: "My cable TV is not working. Can you help?", answer: "Call us to talk through signal problems and interruptions and the troubleshooting options available. Service outages and account matters are handled by your own provider." },
  { question: "How do I reach you?", answer: `Call ${COMPANY.phone} or email ${COMPANY.email}.` },
];

function FaqSection() {
  return (
    <section className="faq-section">
      <div className="faq-section-inner site-container">
        <div className="faq-intro">
          <SectionEyebrow>GOOD TO KNOW</SectionEyebrow>
          <h2 className="section-heading">A few common questions.</h2>
          <p>Find answers about internet, Wi-Fi, cable TV problems and independent assistance.</p>
          <ArrowLink to="/contact">Contact us</ArrowLink>
        </div>
        <Accordion className="faq-list" collapsible type="single">
          {faqItems.map((item, index) => (
            <AccordionItem key={item.question} value={`question-${index + 1}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent className="faq-answer">{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export function ContactPage() {
  return (
    <>
      <section className="contact-page">
        <div className="contact-page-inner site-container">
          <div className="contact-copy">
            <SectionEyebrow>CONTACT SMARTNET CHOICE</SectionEyebrow>
            <h1 className="display-heading">Skip the forms. Just call.</h1>
            <p>Are you looking for help with your existing internet or cable connection? Call us and speak to a support specialist about slow internet, Wi-Fi, router or cable TV problems.</p>
            <div className="contact-call-card">
              <LiveBadge>Support Specialists Available</LiveBadge>
              <a className="contact-number" href={COMPANY.phoneHref}>{COMPANY.phone}</a>
              <CallButton />
              <dl className="contact-info">
                <div><dt>Business</dt><dd>{COMPANY.legalName}</dd></div>
                <div><dt>Phone</dt><dd><a href={COMPANY.phoneHref}>{COMPANY.phone}</a></dd></div>
                <div><dt>Email</dt><dd><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a></dd></div>
              </dl>
            </div>
            <Disclaimer />
          </div>
          <figure className="contact-photo photo-frame">
            <img src="/images/smartnet-living-room.webp" alt="A woman works at her laptop while her partner relaxes at home" loading="lazy" />
            <figcaption><span>HOME IS WHERE IT CONNECTS</span><span>Start with a call</span></figcaption>
          </figure>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
