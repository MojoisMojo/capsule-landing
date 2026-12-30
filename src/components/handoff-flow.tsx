import { HandoffVideo } from "./handoff-video";
import styles from "./handoff-flow.module.css";

const messages = {
  "zh-CN": {
    title: "跨 Agent 无缝交接",
    description: "在 Codex 里改到一半的项目，换到 DeepSeek Harness 接着做。之前的对话、工具调用和未提交的改动都在。",
  },
  en: {
    title: "Hand off to your next agent",
    description: "Start in Codex and pick up the same project in DeepSeek Harness with your conversation, tool history and uncommitted changes intact.",
  },
} as const;

export function HandoffFlow({ locale }: { locale: keyof typeof messages }) {
  const copy = messages[locale];

  return (
    <section id="how-it-works" className={styles.section} aria-labelledby="handoff-heading">
      <div className={styles.inner}>
        <div>
          <h2 className={styles.title} id="handoff-heading">{copy.title}</h2>
          <p className={styles.description}>{copy.description}</p>
        </div>
        <HandoffVideo locale={locale} />
      </div>
    </section>
  );
}
