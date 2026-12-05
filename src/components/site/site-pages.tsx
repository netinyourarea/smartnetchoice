import {
  Activity, Check, Cable, Headphones, House, MonitorPlay, Phone, ShieldCheck, Tv, Wifi, X, Zap,
} from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { COMPANY, INTRO_DISCLAIMER } from "@/components/site/site-data";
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
  ["Role", "Independent guidance and information", "Delivers the service itself"],
  ["Sells internet or cable subscriptions", "No", "Yes"],
  ["Official customer support for a brand", "No", "Yes"],
  ["Affiliated with any provider", "No", "Depends on the company"],
  ["Guaranteed technical fixes", "No", "Per the provider’s terms"],
  ["General help understanding options", "Yes", "Varies"],
];

function ScopeSection() {
  return (
    <section className="scope-section site-container">
      <p className="scope-intro">{INTRO_DISCLAIMER}</p>
      <div className="scope-grid">
        <article className="scope-card">
          <SectionEyebrow>WHAT WE DO</SectionEyebrow>
          <p>At {COMPANY.name}, we help users:</p>
          <ul className="check-list">
            <li><Check aria-hidden="true" /> Understand internet and broadband service options</li>
            <li><Check aria-hidden="true" /> Get practical guidance on common connectivity issues</li>
            <li><Check aria-hidden="true" /> Learn how to navigate service provider processes</li>
            <li><Check aria-hidden="true" /> Receive general informational support related to cable TV services</li>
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
            <LiveBadge>Advisors Available</LiveBadge>
            <h1 className="display-heading">Gigabit Fiber. <span>4K Cable TV.</span> One call.</h1>
            <p>Get general guidance and informational support related to internet, broadband, Wi-Fi, and cable TV services from an independent third-party assistance provider.</p>
            <div className="hero-actions">
              <CallButton className="button-amber" />
            </div>
            <div className="home-hero-services" aria-label="Topics">
              <span><Wifi aria-hidden="true" /> Internet &amp; Wi-Fi</span>
              <span><MonitorPlay aria-hidden="true" /> Cable TV</span>
            </div>
          </div>
          <div className="hero-stage">
            <figure className="hero-frame">
              <img src="/images/smartnet-home.webp" alt="A couple relaxing at home with fast internet and TV" fetchPriority="high" />
            </figure>
            <div className="float-badge float-badge--speed"><Wifi aria-hidden="true" /><strong>Internet &amp; Wi-Fi</strong><small>General guidance</small></div>
            <div className="float-badge float-badge--uptime"><Headphones aria-hidden="true" /><strong>Phone advisors</strong><small>Informational support</small></div>
            <div className="float-badge float-badge--contract"><ShieldCheck aria-hidden="true" /><strong>Independent</strong><small>Not an ISP</small></div>
          </div>
        </div>
      </section>

      <section className="signal-strip" aria-label="Highlights">
        <div className="signal-strip-inner site-container">
          <span className="signal-strip-label">INDEPENDENT ASSISTANCE</span>
          <span><Wifi aria-hidden="true" /> INTERNET &amp; WI-FI GUIDANCE</span>
          <span><Cable aria-hidden="true" /> CABLE TV INFORMATION</span>
          <span><Headphones aria-hidden="true" /> ADVISORS BY PHONE</span>
        </div>
      </section>

      <ScopeSection />

      <section className="feature-section site-container">
        <div className="feature-copy">
          <SectionEyebrow>INTERNET SERVICE INFORMATION</SectionEyebrow>
          <h2 className="section-heading">Pick the speed. Keep the signal clean.</h2>
          <p>Learn what to look for when comparing home internet service options, and get general guidance on keeping your connection steady.</p>
          <div className="mini-grid">
            <div><Zap aria-hidden="true" /><strong>Understanding speeds and latency</strong></div>
            <div><Wifi aria-hidden="true" /><strong>Wi-Fi coverage tips</strong></div>
            <div><Activity aria-hidden="true" /><strong>Common connectivity issues</strong></div>
          </div>
          <p className="fine-print">General informational guidance only. Service details are provided by your own service provider.</p>
        </div>
        <figure className="feature-photo"><img src="/images/smartnet-internet.webp" alt="A fiber router in a bright living room" loading="lazy" /></figure>
      </section>

      <section className="feature-section feature-section--dark">
        <div className="feature-inner site-container is-reversed">
          <figure className="feature-photo"><img src="/images/smartnet-family-tv.webp" alt="A family choosing a show on a 4K TV" loading="lazy" /></figure>
          <div className="feature-copy">
            <SectionEyebrow>CABLE TV INFORMATION</SectionEyebrow>
            <h2 className="section-heading">Every game, every show, in sharp 4K.</h2>
            <p>Get general informational support about cable TV services, channel information and how 4K viewing works with your TV.</p>
            <ul className="check-list">
              <li><Check aria-hidden="true" /> Understanding channel line-ups</li>
              <li><Check aria-hidden="true" /> How 4K-ready TVs and equipment work together</li>
              <li><Check aria-hidden="true" /> Questions to ask your TV provider</li>
            </ul>
            <ArrowLink to="/cable-tv">See Cable TV</ArrowLink>
          </div>
        </div>
      </section>

      <section className="feature-section site-container">
        <div className="feature-copy">
          <SectionEyebrow>HOME OFFICE &amp; STREAMING</SectionEyebrow>
          <h2 className="section-heading">Ultra-reliable for work, calls and streaming.</h2>
          <p>General guidance on setting up your home for video calls, large uploads and streaming when several devices are online.</p>
          <div className="mini-grid">
            <div><Tv aria-hidden="true" /><strong>Streaming basics</strong></div>
            <div><House aria-hidden="true" /><strong>Working from home</strong></div>
            <div><Activity aria-hidden="true" /><strong>Many devices at once</strong></div>
          </div>
        </div>
        <figure className="feature-photo"><img src="/images/smartnet-home-work.webp" alt="A woman working from home on a laptop" loading="lazy" /></figure>
      </section>

      <section className="feature-section feature-section--tint">
        <div className="feature-inner site-container is-reversed">
          <figure className="feature-photo"><img src="/images/smartnet-installation.webp" alt="A technician connecting a home's fiber line" loading="lazy" /></figure>
          <div className="feature-copy">
            <SectionEyebrow>UNDERSTANDING SETUP</SectionEyebrow>
            <h2 className="section-heading">We set it up. You just switch it on.</h2>
            <p>We offer general information to help you understand how installation and equipment setup usually work, so you know what to ask your service provider.</p>
            <ul className="check-list">
              <li><Check aria-hidden="true" /> What to expect on an installation visit</li>
              <li><Check aria-hidden="true" /> Understanding routers and equipment</li>
              <li><Check aria-hidden="true" /> How to navigate provider processes</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="compare-section site-container">
        <div className="section-intro">
          <SectionEyebrow>INDEPENDENT ASSISTANCE VS. A SERVICE PROVIDER</SectionEyebrow>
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

      <FaqSection />

      <DispatchBanner eyebrow="DIRECT DISPATCH" title="Ready to get connected? Call now." body="Call an independent advisor for general guidance on internet, Wi-Fi and cable TV services." />
    </>
  );
}

export function AboutPage() {
  const principles = [
    { number: "01", heading: "Listen first", body: "We learn how your household uses internet and television before recommending anything." },
    { number: "02", heading: "Explain clearly", body: "Plain, general answers about service options and common processes, by phone." },
    { number: "03", heading: "Stay independent", body: "We are not tied to any provider, so our guidance stays general and informational." },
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
          <p>{COMPANY.name} is an independent third-party service assistance provider offering general guidance related to internet, broadband, Wi-Fi, and cable TV services.</p>
          <div className="hero-actions"><CallButton /></div>
        </div>
      </section>

      <section className="about-manifesto">
        <div className="about-manifesto-inner site-container">
          <span className="manifesto-index">02<br />/ OUR APPROACH</span>
          <div><h2>Good service starts with a person, not a package.</h2><p>Every home has its own routines, rooms and priorities. We understand yours, check what is available at your address, and make the choices easy to compare.</p></div>
        </div>
      </section>

      <section className="about-principles site-container">
        <div className="section-intro">
          <SectionEyebrow>HOW WE SHOW UP</SectionEyebrow>
          <h2 className="section-heading">Clear by design.</h2>
          <p>Clear answers matter as much as a reliable connection. Here is what guides our conversations.</p>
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
            <h2 className="section-heading">Technical details, explained in plain language.</h2>
            <p>Connection types, equipment and setup steps vary by provider and location. We offer general information to help you ask the right questions.</p>
            <ArrowLink to="/internet">Explore home internet</ArrowLink>
          </div>
          <figure className="network-photo photo-frame">
            <img src="/images/smartnet-fiber.webp" alt="A technician arranging fiber-optic cables in a service cabinet" loading="lazy" />
            <figcaption><span>03 / THE DETAILS</span><span>Clear answers, one home at a time</span></figcaption>
          </figure>
        </div>
      </section>

      <DispatchBanner eyebrow="HAVE A QUESTION?" title="Let’s talk about your home." body="Call and a specialist will answer your questions directly." />
    </>
  );
}

export function InternetPage() {
  return (
    <>
      <section className="internet-hero site-container">
        <div className="internet-hero-copy">
          <SectionEyebrow>GIGABIT FIBER INTERNET</SectionEyebrow>
          <h1 className="display-heading">Room to work, play and find your flow.</h1>
          <p>General guidance and information about home internet service options for the way your household uses its space.</p>
          <div className="hero-actions"><CallButton /></div>
          <p className="availability-note">Service details come from your own provider. We offer general guidance only.</p>
        </div>
        <figure className="internet-hero-image photo-frame">
          <img src="/images/smartnet-install-visit.webp" alt="A technician fitting a broadband terminal inside a family home" fetchPriority="high" />
          <figcaption><span>01 / SETUP AT HOME</span><span>General setup information</span></figcaption>
        </figure>
      </section>

      <section className="internet-use-cases">
        <div className="internet-use-inner site-container">
          <div className="section-intro">
            <SectionEyebrow>BUILT AROUND YOUR DAY</SectionEyebrow>
            <h2 className="section-heading">More than getting online.</h2>
          </div>
          <div className="card-grid">
            <article><House aria-hidden="true" /><h3>Work and learn</h3><p>Space for remote work, online classes and face-to-face calls.</p></article>
            <article><MonitorPlay aria-hidden="true" /><h3>Stream and share</h3><p>Guidance on getting steady streaming at home.</p></article>
            <article><Wifi aria-hidden="true" /><h3>Connect the home</h3><p>Phones, consoles, cameras and smart devices all at once.</p></article>
          </div>
        </div>
      </section>

      <section className="internet-flow site-container">
        <div className="internet-flow-heading"><SectionEyebrow>BEFORE YOU CHOOSE</SectionEyebrow><h2 className="section-heading">Know what to expect.</h2><p>Our advisors share general information to help you prepare.</p></div>
        <div className="internet-flow-list">
          <article><span>01</span><h3>Call us</h3><p>Tell an advisor what you would like to understand.</p></article>
          <article><span>02</span><h3>Talk through the setup</h3><p>Get general information on speeds, equipment and setup.</p></article>
          <article><span>03</span><h3>Contact your provider</h3><p>Use what you learned when you speak with your own provider.</p></article>
        </div>
      </section>

      <DispatchBanner eyebrow="GENERAL GUIDANCE" title="Check your address by phone." body="Call an independent advisor for general information about internet service options." />
    </>
  );
}

export function CableTvPage() {
  return (
    <>
      <section className="tv-hero">
        <div className="tv-hero-inner site-container">
          <div className="tv-hero-copy">
            <SectionEyebrow>4K CABLE TV</SectionEyebrow>
            <h1 className="display-heading">Bring the whole room into the story.</h1>
            <p>General informational support related to cable TV services, channel information and viewing at home.</p>
            <div className="hero-actions"><CallButton className="button-amber" /></div>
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
            <SectionEyebrow>CHANNEL INFORMATION</SectionEyebrow>
            <h2 className="section-heading">A line-up shaped by what you watch.</h2>
            <p>Channel availability varies by provider and area. We offer general information only.</p>
          </div>
          <div className="card-grid card-grid--four">
            <article><Tv aria-hidden="true" /><h3>News</h3><p>National and current affairs coverage.</p></article>
            <article><MonitorPlay aria-hidden="true" /><h3>Entertainment</h3><p>Series, movies and reality favorites.</p></article>
            <article><House aria-hidden="true" /><h3>Family</h3><p>Kids and family-friendly programming.</p></article>
            <article><Zap aria-hidden="true" /><h3>Live sports</h3><p>Information about sports and local viewing.</p></article>
          </div>
        </div>
      </section>

      <section className="tv-details site-container">
        <figure className="tv-details-photo photo-frame">
          <img src="/images/smartnet-tv.webp" alt="A family watching a nature program together" loading="lazy" />
          <figcaption><span>02 / THE VIEWING EXPERIENCE</span><span>Details vary by location</span></figcaption>
        </figure>
        <div className="tv-details-copy">
          <SectionEyebrow>WHAT TO ASK ABOUT</SectionEyebrow>
          <h2 className="section-heading">Make the details part of the call.</h2>
          <div className="tv-detail-list">
            <article><span>01</span><div><h3>Current channels</h3><p>Learn how to find the line-up from your provider.</p></div></article>
            <article><span>02</span><div><h3>Viewing at home</h3><p>How equipment fits your rooms and TVs.</p></div></article>
            <article><span>03</span><div><h3>Internet and TV</h3><p>Understand how TV and internet services relate at home.</p></div></article>
          </div>
        </div>
      </section>

      <DispatchBanner eyebrow="CHANNELS VARY BY AREA" title="Ask for the current line-up." body="An independent advisor can share general information about cable TV services." />
    </>
  );
}

const faqItems = [
  { question: "What services does SmartNet Choice offer?", answer: `${COMPANY.name} is an independent third-party service assistance provider. We offer general guidance and informational support related to internet, broadband, Wi-Fi and cable TV services.` },
  { question: "Are you an internet service provider?", answer: "No. We are not an ISP, we do not sell internet or cable subscriptions, and we are not affiliated with, authorized by, or endorsed by any service provider." },
  { question: "Is this official customer support for a provider?", answer: "No. We do not provide official customer support for any brand. For account or billing matters, contact your own provider." },
  { question: "What kind of help can I get?", answer: "General information on service options, common connectivity issues, and how provider processes usually work. We do not provide guaranteed technical fixes." },
  { question: "Where can I find the cable TV channel list?", answer: "Channel line-ups vary by provider and area. We can share general information on how to find the current list from your provider." },
  { question: "How do I reach you?", answer: `Call ${COMPANY.phone} or email ${COMPANY.email}.` },
];

function FaqSection() {
  return (
    <section className="faq-section">
      <div className="faq-section-inner site-container">
        <div className="faq-intro">
          <SectionEyebrow>GOOD TO KNOW</SectionEyebrow>
          <h2 className="section-heading">A few common questions.</h2>
          <p>Find a starting point for internet, cable TV and independent assistance.</p>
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
            <p>Ask about internet, broadband, Wi-Fi or cable TV services. An independent advisor will share general guidance and informational support.</p>
            <div className="contact-call-card">
              <LiveBadge>Advisors Available</LiveBadge>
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
