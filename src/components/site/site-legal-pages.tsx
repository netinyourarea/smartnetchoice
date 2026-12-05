import { Link } from "@tanstack/react-router";

import { COMPANY } from "@/components/site/site-data";
import { Disclaimer, SectionEyebrow } from "@/components/site/site-shared";

export function PrivacyPolicyPage() {
  return (
    <article className="legal-page site-container">
      <header className="legal-heading">
        <SectionEyebrow>INFORMATION &amp; PRIVACY</SectionEyebrow>
        <h1 className="display-heading">Privacy policy</h1>
        <p>How SmartNet Choice handles information when you visit this website or call us.</p>
      </header>
      <div className="legal-content">
        <section><h2>Information you provide</h2><p>This website has no forms and does not collect personal information. To ask about service, call us at <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>. Information you share on a call is used to respond to your question, answer your questions and provide general guidance.</p></section>
        <section><h2>How call information is used</h2><p>Details you share by phone may be used to answer your questions and provide general informational guidance.</p></section>
        <section><h2>Your choices</h2><p>You may ask to access, correct or delete information you gave us on a call by phoning the number below.</p></section>
        <section><h2>Contact</h2><p>For questions about this policy, call {COMPANY.name} at <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>.</p></section>
      </div>
      <Disclaimer />
    </article>
  );
}

export function TermsPage() {
  return (
    <article className="legal-page site-container">
      <header className="legal-heading">
        <SectionEyebrow>SERVICE INFORMATION</SectionEyebrow>
        <h1 className="display-heading">Terms &amp; conditions</h1>
        <p>Terms for using the SmartNet Choice website and asking for general guidance.</p>
      </header>
      <div className="legal-content">
        <section><h2>Using this website</h2><p>You may use this website to learn about SmartNet Choice and ask for general guidance about internet or cable TV services. Please call for service questions and do not misuse the site or interfere with its operation.</p></section>
        <section><h2>Nature of our service</h2><p>{COMPANY.name} is an independent third-party service assistance provider. We are not an internet service provider, we do not sell internet or cable subscriptions, and we do not provide official customer support for any brand. Information on this website is general and informational only.</p></section>
        <section><h2>Provider services and charges</h2><p>This website does not offer or state prices, plans or packages. Any service, charges and terms are provided by your own service provider.</p></section>
        <section><h2>Calls and communications</h2><p>Questions are handled by phone. A call with us does not create a service agreement with any service provider.</p></section>
        <section><h2>Third-party services and content</h2><p>Brand names, if mentioned, are used strictly for informational purposes only. We are not affiliated with, authorized by, or endorsed by any service provider.</p></section>
        <section><h2>Website information</h2><p>We aim to keep website information clear and current, but details may change. Contact your service provider to confirm current service details.</p></section>
        <section><h2>Contact</h2><p>Questions about these terms? Call <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>. See the <Link to="/privacy-policy">Privacy Policy</Link> for how information is handled.</p></section>
      </div>
      <Disclaimer />
    </article>
  );
}
export function DisclaimerPage() {
  return (
    <article className="legal-page site-container">
      <header className="legal-heading">
        <SectionEyebrow>IMPORTANT INFORMATION</SectionEyebrow>
        <h1 className="display-heading">Disclaimer</h1>
        <p>Who {COMPANY.name} is, and who it is not.</p>
      </header>
      <div className="legal-content">
        <section><h2>Independent third-party assistance</h2><p>{COMPANY.name} is an independent third-party service assistance provider. We are not affiliated with, authorized by, or endorsed by any internet, broadband, cable TV or telecom service provider.</p></section>
        <section><h2>What we do</h2><p>We offer general guidance and informational support related to internet, broadband, Wi-Fi and cable TV services. This includes helping you understand service options, common connectivity issues and how service provider processes usually work. Our role is limited to independent guidance and assistance only.</p></section>
        <section><h2>What we do not do</h2><ul><li>We are not an Internet Service Provider (ISP).</li><li>We do not provide official customer support for any brand.</li><li>We do not sell internet or cable subscriptions.</li><li>We do not provide guaranteed technical fixes.</li><li>We do not represent or partner with any telecom, internet or cable TV provider.</li></ul></section>
        <section><h2>Brand names and trademarks</h2><p>Brand names, if mentioned, are used strictly for informational purposes only. All trademarks and brand names belong to their respective owners. Their use does not imply any affiliation, authorization, endorsement or partnership.</p></section>
        <section><h2>Informational use only</h2><p>Information on this website and provided by phone is general in nature. It is not professional technical, legal or financial advice, and it does not guarantee any result. Service availability, pricing, plans, channel line-ups and terms are determined solely by your own service provider, and you should confirm them directly with that provider.</p></section>
        <section><h2>Your account and billing</h2><p>For account, billing, repair or installation matters, please contact your own service provider. We cannot access or change your provider account.</p></section>
        <section><h2>Contact</h2><p>Questions about this disclaimer? Contact {COMPANY.legalName} at <a href={COMPANY.phoneHref}>{COMPANY.phone}</a> or <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>. See also our <Link to="/privacy-policy">Privacy Policy</Link> and <Link to="/terms">Terms</Link>.</p></section>
      </div>
      <Disclaimer />
    </article>
  );
}
