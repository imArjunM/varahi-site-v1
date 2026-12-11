import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CONTACT, INFO_LINKS, POLICY_UPDATED } from "@/lib/data";

export type InfoSection = { id: string; title: string; body: React.ReactNode };

type Props = {
  kicker: string;
  title: string;
  titleEm: string;
  intro: React.ReactNode;
  sections: InfoSection[];
  current: string;
  showUpdated?: boolean;
};

/** Shared layout for FAQs, policies and the sitemap. */
export function InfoPage({ kicker, title, titleEm, intro, sections, current, showUpdated = true }: Props) {
  return (
    <div className="info-page">
      <section className="info-hero container-wide">
        <div>
          <p className="kicker ornate">{kicker}</p>
          <h1>
            {title}
            <br />
            <em>{titleEm}</em>
          </h1>
        </div>
        <div className="info-hero-aside">
          <div className="info-intro">{intro}</div>
          {showUpdated && <p className="info-updated">Last updated · {POLICY_UPDATED}</p>}
        </div>
      </section>

      <div className="info-layout container-wide">
        <aside className="info-aside">
          {sections.length > 2 && (
            <nav className="info-toc" aria-label="On this page">
              <p className="footer-label">On this page</p>
              {sections.map((section, index) => (
                <a key={section.id} href={`#${section.id}`}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {section.title}
                </a>
              ))}
            </nav>
          )}
          <nav className="info-related" aria-label="Information">
            <p className="footer-label">Information</p>
            {INFO_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={link.href === current ? "active" : ""} aria-current={link.href === current ? "page" : undefined}>
                {link.label}
              </Link>
            ))}
          </nav>
        </aside>

        <div className="info-body">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} className="info-section">
              <span className="info-index">{String(index + 1).padStart(2, "0")}</span>
              <h2>{section.title}</h2>
              <div className="info-prose">{section.body}</div>
            </section>
          ))}
          <div className="info-help">
            <div>
              <p className="kicker">Still have a question?</p>
              <p>
                Write to <a href={`mailto:${CONTACT.generalEmail}`}>{CONTACT.generalEmail}</a> or call <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>.
              </p>
            </div>
            <Link className="button button-burgundy" href="/enquiry">
              Make an enquiry <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
