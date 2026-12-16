import Link from "next/link";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "ChatGPT Business Profile Readiness",
  description: "A practical, independent checklist for claiming and preparing your business profile in ChatGPT Business Hub, with no promise of ranking or sales.",
  alternates: { canonical: "/chatgpt-business-profile" },
  openGraph: {
    title: "ChatGPT Business Profile Readiness | SeekSignal",
    description: "Prepare your public business information and website before claiming a profile in ChatGPT Business Hub.",
    url: "/chatgpt-business-profile",
    type: "article"
  }
};

const faqs = [
  {
    question: "Does claiming a profile make ChatGPT recommend my business more often?",
    answer: "No. Claiming gives an approved owner or representative access to manage profile information and view the insights available in Business Hub. It does not guarantee higher placement, recommendations or sales."
  },
  {
    question: "Does SeekSignal claim or verify the profile for me?",
    answer: "No. The business owner or an authorised representative must complete the claim and any identity or authority checks directly in OpenAI's secure Business Hub flow. SeekSignal does not need your login, verification code or identity document."
  },
  {
    question: "What should I prepare first?",
    answer: "Check that your business name, website, service descriptions, contact details and public pricing are consistent. Make sure your website is reachable by OAI-SearchBot and that its public pages explain what you offer."
  }
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer }
  }))
};

export default function ChatGPTBusinessProfilePage() {
  return (
    <main className={`site ${styles.page}`}>
      <header className={`topbar shell ${styles.topbar}`}>
        <Link className="brand" href="/"><span className="brandMark">S</span><span>SeekSignal</span></Link>
        <nav className={`mainNav ${styles.nav}`}>
          <Link href="/">Product</Link>
          <Link href="/#pricing">Pricing</Link>
          <Link href="/#scan">Free audit</Link>
        </nav>
        <div className="navActions">
          <Link className="loginLink" href="/login">Sign in</Link>
          <Link className="navCta" href="/#scan">Run a free audit <span>→</span></Link>
        </div>
      </header>

      <section className={`shell ${styles.hero}`}>
        <div className={styles.eyebrow}>CHATGPT BUSINESS PROFILE · PRACTICAL GUIDE</div>
        <h1>Help ChatGPT get the facts about your business <em>right.</em></h1>
        <p className={styles.lede}>Business Hub gives eligible businesses a way to claim and manage profile information in ChatGPT. SeekSignal helps you prepare your public information and website so the profile and your wider AI visibility are built on clear, consistent facts.</p>
        <div className={styles.actions}>
          <a className={styles.primary} href="https://chatgpt.com/business-hub/" target="_blank" rel="noreferrer">Open ChatGPT Business Hub ↗</a>
          <a className={styles.secondary} href="https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt" target="_blank" rel="noreferrer">Read OpenAI's setup guide ↗</a>
        </div>
        <p className={styles.note}>Eligibility and verification options depend on your business and location. A claim must be completed by the owner or someone authorised to represent the business.</p>
      </section>

      <section className={`shell ${styles.grid}`}>
        <article className={styles.card}>
          <span className={styles.kicker}>01 · CLAIM</span>
          <h2>Claim the business profile</h2>
          <ol>
            <li>Open Business Hub and search for your existing business profile, or follow the option to add a business if offered.</li>
            <li>Choose an available verification method, such as business email, website domain or phone, and submit the requested proof directly to OpenAI.</li>
            <li>Use your own government ID only inside the secure verification flow if OpenAI requests it. Never send it to SeekSignal.</li>
          </ol>
          <p>OpenAI says the blue check indicates that an owner or authorised representative manages the profile. It is a verification marker, not an endorsement.</p>
        </article>
        <article className={styles.card}>
          <span className={styles.kicker}>02 · PREPARE</span>
          <h2>Make your public facts consistent</h2>
          <ul>
            <li>Use the name customers recognise, and keep it consistent across your site and business profiles.</li>
            <li>Explain your services, service area, customer type and who each offer is for in plain language.</li>
            <li>Show current pricing, availability or booking steps where you can publish them accurately.</li>
            <li>Keep contact, about, privacy and terms pages easy to find.</li>
          </ul>
          <p>Only publish details you can support. Don’t invent customer results, credentials, availability or review counts.</p>
        </article>
        <article className={styles.card}>
          <span className={styles.kicker}>03 · CRAWL</span>
          <h2>Check your site can be found</h2>
          <ul>
            <li>Allow <code>OAI-SearchBot</code> in <code>robots.txt</code> for public pages you want eligible for ChatGPT Search.</li>
            <li>Check that your host, firewall or CDN does not block OpenAI's published search crawler IP addresses.</li>
            <li>Make core service details visible in page text, with descriptive titles, headings and working links.</li>
            <li>Use accurate structured data where it fits your business. Markup should match what visitors can see.</li>
          </ul>
          <p>Allowing a crawler makes a site eligible for consideration; it does not guarantee inclusion or placement.</p>
        </article>
        <article className={styles.card}>
          <span className={styles.kicker}>04 · MEASURE</span>
          <h2>Review what people actually find</h2>
          <p>After your claim is approved, review the profile information and the Insights available in Business Hub. OpenAI describes aggregated metrics such as mentions and website clicks, plus discovery topics.</p>
          <p>Use SeekSignal to track broader buyer-question visibility, compare competitors and prioritise fixes over time. Re-run a scan after meaningful site changes.</p>
          <Link className={styles.inlineLink} href="/#scan">Run the free website audit →</Link>
        </article>
      </section>

      <section className={`shell ${styles.truth}`}>
        <div>
          <span className={styles.kicker}>WHAT THIS DOES — AND DOESN'T — DO</span>
          <h2>Clear information helps. It cannot buy a recommendation.</h2>
          <p>Claiming lets you manage information and access the features available to your profile. ChatGPT still makes independent recommendations; neither a claimed listing nor a SeekSignal score guarantees a mention, click or sale.</p>
        </div>
        <Link className={styles.primary} href="/signup">Track visibility with SeekSignal Pro →</Link>
      </section>

      <section className={`shell ${styles.faq}`}>
        <span className={styles.kicker}>COMMON QUESTIONS</span>
        {faqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </section>

      <footer className={`footer shell ${styles.footer}`}>
        <div className="brand"><span className="brandMark">S</span><span>SeekSignal</span></div>
        <span>Find. Fix. Prove your AI visibility.</span>
        <div><Link href="/">Home</Link><Link href="/#pricing">Pricing</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </main>
  );
}
