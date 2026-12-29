"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { developerDocs, homePath, protocolDocs, type Locale } from "@/lib/site";
import { guideFor } from "./guide";
import { SiteHeader } from "./site-header";
import styles from "./docs-page.module.css";

const guides = { "zh-CN": guideFor("zh-CN"), en: guideFor("en") };

function subscribe(change: () => void) {
  window.addEventListener("hashchange", change);
  return () => window.removeEventListener("hashchange", change);
}

function currentHash() {
  return window.location.hash.slice(1);
}

function ExternalLink({ href, title }: { href: string; title: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {title}<span aria-hidden="true">↗</span>
    </a>
  );
}

export function DocsPage({ locale }: { locale: Locale }) {
  const { chapters, labels, resources, shortcuts } = guides[locale];
  const hash = useSyncExternalStore(subscribe, currentHash, () => "");
  const index = Math.max(0, chapters.findIndex(
    item => item.id === hash || item.sections.some(section => section.id === hash),
  ));
  const chapter = chapters[index];
  const [reading, setReading] = useState(chapter.id);

  useEffect(() => {
    // An anchor in a different chapter only exists after that chapter renders.
    const article = document.getElementById(chapter.id)!;
    const section = chapter.sections.find(item => item.id === hash);
    if (section) {
      const heading = document.getElementById(section.id);
      heading?.scrollIntoView();
      heading?.focus({ preventScroll: true });
    } else if (hash === chapter.id) {
      window.scrollTo(0, 0);
      article.focus({ preventScroll: true });
    }

    const headings = Array.from(article.querySelectorAll("h2"));
    function trackReading() {
      const top = parseFloat(getComputedStyle(article).scrollMarginTop) + 4;
      let id = chapter.id;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > top) break;
        id = heading.id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        const target = headings.find(h => h.id === hash);
        if (target && target.getBoundingClientRect().top >= top - 6) id = target.id;
        else if (window.scrollY > 0) id = headings[headings.length - 1].id;
      }
      setReading(id);
    }
    trackReading();
    window.addEventListener("scroll", trackReading, { passive: true });
    window.addEventListener("resize", trackReading);
    return () => {
      window.removeEventListener("scroll", trackReading);
      window.removeEventListener("resize", trackReading);
    };
  }, [chapter, hash]);

  const outline = (
    <nav className={styles.outline} aria-label={labels.outline}>
      <h2>{labels.outline}</h2>
      {chapter.sections.map(({ id, title }) => (
        <a key={id} href={`#${id}`} aria-current={id === reading ? "location" : undefined}>{title}</a>
      ))}
    </nav>
  );

  const directory = (
    <nav className={styles.directory} aria-label={labels.manual}>
      <h2>{labels.start}</h2>
      {chapters.map(({ id, title }) => (
        <a key={id} href={`#${id}`} aria-current={id === chapter.id ? "page" : undefined}>{title}</a>
      ))}
      <h2>{labels.reference}</h2>
      {shortcuts.map(({ id, shortcut }) => (
        <a key={id} href={`#${id}`} aria-current={id === reading ? "location" : undefined}>{shortcut}</a>
      ))}
      {resources.map(link => <ExternalLink key={link.href} {...link} />)}
    </nav>
  );

  return (
    <div className={styles.page}>
      <SiteHeader locale={locale} docs anchor={`#${reading}`} />
      <div className={styles.mobile}>
        <button type="button" popoverTarget="docs-menu">
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="M2 5h16M2 10h16M2 15h10" />
          </svg>
          {labels.menu}
        </button>
        <span>{chapter.title}</span>
        <button type="button" popoverTarget="docs-outline">{labels.outline} <span aria-hidden="true">⌄</span></button>
        <div id="docs-menu" className={styles.panel} popover="auto"
          onClick={event => { if ((event.target as Element).closest("a")) event.currentTarget.hidePopover(); }}>
          {directory}
          <div className={styles.more}>
            <ExternalLink href={developerDocs} title={labels.developer} />
            <ExternalLink href={protocolDocs} title={labels.protocol} />
            <a href={homePath(locale)}>{labels.home}</a>
          </div>
        </div>
        <div id="docs-outline" className={styles.panel} popover="auto"
          onClick={event => { if ((event.target as Element).closest("a")) event.currentTarget.hidePopover(); }}>
          {outline}
        </div>
      </div>
      <main className={styles.layout}>
        <div className={styles.left}>
          {directory}
          <a className={styles.home} href={homePath(locale)}>← {labels.home}</a>
        </div>
        <article className={styles.article} id={chapter.id} key={chapter.id} aria-labelledby="article-title" tabIndex={-1}>
          <div className={styles.crumb}>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14" />
            </svg>
            {labels.manual}<span aria-hidden="true">/</span>{labels.start}
          </div>
          <h1 id="article-title">{chapter.title}</h1>
          <p className={styles.intro}>{chapter.intro}</p>
          {chapter.sections.map(({ id, title, body }) => (
            <section key={id} aria-labelledby={id}>
              <h2 id={id} tabIndex={-1}><a href={`#${id}`}>{title}</a></h2>
              {body}
            </section>
          ))}
          <div className={styles.pager}>
            {index > 0 && <a href={`#${chapters[index - 1].id}`}>
              <span>{labels.prev}</span>← {chapters[index - 1].title}
            </a>}
            {index < chapters.length - 1 && <a className={styles.next} href={`#${chapters[index + 1].id}`}>
              <span>{labels.next}</span>{chapters[index + 1].title} →
            </a>}
          </div>
        </article>
        <div className={styles.right}>{outline}</div>
      </main>
    </div>
  );
}
