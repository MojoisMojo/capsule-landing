import { repositoryUrl, userGuide } from "@/lib/site";
import { FeatureStories } from "./feature-stories";
import { HandoffFlow } from "./handoff-flow";
import { HeroInstall } from "./hero-install";
import styles from "./landing-page.module.css";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { SupportedAgents } from "./supported-agents";

const content = {
  "zh-CN": {
    resources: "使用与交流",
    guide: "使用指南",
    community: "微信交流群",
    title: ["Agent Capsule", "上下文，随身带走"],
    description: "将对话、工具调用和未提交的改动打包成胶囊，换个 Agent 接着做。",
  },
  en: {
    resources: "Help and community",
    guide: "User guide",
    community: "WeChat group",
    title: ["Agent Capsule", "Switch agents, keep context."],
    description: "Carry your conversation, tool history, and uncommitted changes to your next agent.",
  },
} as const;

export default function LandingPage({ locale }: { locale: keyof typeof content }) {
  const copy = content[locale];

  return (
    <div className={styles.page}>
      <SiteHeader locale={locale} />
      <main>
        <section className={styles.hero} aria-labelledby="hero-heading">
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <h1 className={styles.title} id="hero-heading">
                <span className={styles.titleBrand}>{copy.title[0]}</span>{" "}
                <span className={styles.titleAccent}>{copy.title[1]}</span>
              </h1>
              <p className={styles.description}>{copy.description}</p>
              <HeroInstall locale={locale} />
              <nav className={styles.resources} aria-label={copy.resources}>
                <a href={userGuide(locale)} target="_blank" rel="noopener noreferrer">
                  {copy.guide} <span aria-hidden="true">↗</span>
                </a>
                <a href={`${repositoryUrl}/blob/main/docs/assets/readme/wechat-group.png`} target="_blank" rel="noopener noreferrer">
                  {copy.community} <span aria-hidden="true">↗</span>
                </a>
              </nav>
            </div>
            <SupportedAgents locale={locale} />
          </div>
        </section>
        <HandoffFlow locale={locale} />
        <FeatureStories locale={locale} repositoryUrl={repositoryUrl} />
      </main>
      <SiteFooter locale={locale} repositoryUrl={repositoryUrl} />
    </div>
  );
}
