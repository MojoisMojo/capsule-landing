import Image from "next/image";
import { developerDocs, userGuide } from "@/lib/site";
import styles from "./site-footer.module.css";

const content = {
  "zh-CN": { navigation: "页脚导航", guide: "使用文档", docs: "开发文档" },
  en: { navigation: "Footer navigation", guide: "Docs", docs: "Developer docs" },
} as const;

export function SiteFooter({
  locale,
  repositoryUrl,
}: {
  locale: keyof typeof content;
  repositoryUrl: string;
}) {
  const copy = content[locale];

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.identity}>
          <span className={styles.brand}>
            <Image src="/brand/capsule.svg" alt="" width={24} height={24} unoptimized />
            Agent Capsule
          </span>
          <a className={styles.license} href={`${repositoryUrl}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer">
            MIT License
          </a>
        </div>

        <nav className={styles.links} aria-label={copy.navigation}>
          <a href={userGuide(locale)} target="_blank" rel="noopener noreferrer">{copy.guide}</a>
          <a href={developerDocs} target="_blank" rel="noopener noreferrer">{copy.docs}</a>
          <a href={repositoryUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
        </nav>
      </div>
    </footer>
  );
}
