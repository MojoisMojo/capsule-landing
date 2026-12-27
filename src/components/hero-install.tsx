"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import styles from "./hero-install.module.css";

const terminal = "npm install -g agent-capsule@latest && cap setup && cap doctor";
const windows = "npm.cmd install -g agent-capsule@latest\ncap.cmd setup --skills";
const installGuide = "https://github.com/agentcapsule/agent-capsule/blob/main/INSTALL.md";

const methods = ["terminal", "windows", "agent"] as const;
type Method = typeof methods[number];

// The two locales are separate pages. Keep manual choices in this tab only.
const methodKey = "capsule-landing-install-method";
const subscribe = () => () => {};
const serverMethod = () => "terminal" as const;

function initialMethod(): Method {
  try {
    const saved = sessionStorage.getItem(methodKey);
    const choice = methods.find(method => method === saved);
    if (choice) return choice;
  } catch {
    // Storage may be disabled.
  }
  return /Windows NT/i.test(navigator.userAgent) ? "windows" : "terminal";
}

const messages = {
  "zh-CN": {
    section: "安装 Agent Capsule",
    copyCommand: "复制安装命令",
    copyPrompt: "复制安装提示词",
    agent: "让 Agent 安装",
    prompt: `请按 ${installGuide} 帮我安装 Agent Capsule。如果已经装过，先检查更新，等我确认再升级。完成后告诉我哪些客户端可以用，第一步怎么试。`,
    hints: {
      terminal: "需要 Node.js 22+ 和 npm。",
      windows: (
        <>
          Node.js 22.13+ · 在 PowerShell 中逐行运行<br />
          支持历史检索，迁移会话请用 WSL2。
        </>
      ),
      agent: "复制这段话，发给你的 Agent。",
    },
    copied: "已复制",
    manualCopy: "请手动复制选中的文字。",
  },
  en: {
    section: "Install Agent Capsule",
    copyCommand: "Copy install command",
    copyPrompt: "Copy installation prompt",
    agent: "Ask your agent",
    prompt: `Follow ${installGuide} to install Agent Capsule. If it’s already installed, check for updates and ask before upgrading. Tell me which clients are ready and what to try first.`,
    hints: {
      terminal: "Requires Node.js 22+ and npm.",
      windows: (
        <>
          Node.js 22.13+ · Run each line in PowerShell<br />
          Chat history only. Use WSL2 for transfers.
        </>
      ),
      agent: "Copy this prompt and send it to your agent.",
    },
    copied: "Copied",
    manualCopy: "Copy the selected text manually.",
  },
};

type Locale = keyof typeof messages;

function CopyIcon({ copied }: { copied: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {copied ? (
        <path d="m4.5 10.5 3.5 3.5 7.5-8" />
      ) : (
        <>
          <rect x="7" y="7" width="9" height="9" rx="2" />
          <path d="M4 12V6a2 2 0 0 1 2-2h6" />
        </>
      )}
    </svg>
  );
}

function InstallCommand({ method, locale }: { method: Method; locale: Locale }) {
  const copy = messages[locale];
  const command = { terminal, windows, agent: copy.prompt }[method];
  const label = method === "agent" ? copy.copyPrompt : copy.copyCommand;
  const commandRef = useRef<HTMLElement>(null);
  const resetTimer = useRef<number | undefined>(undefined);
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copied = status === "copied";

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      if (!commandRef.current) return;
      window.clearTimeout(resetTimer.current);
      setStatus("copied");
      resetTimer.current = window.setTimeout(() => setStatus("idle"), 2000);
    } catch {
      const element = commandRef.current;
      if (!element) return;
      window.clearTimeout(resetTimer.current);
      setStatus("failed");
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(element);
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }
  }

  return (
    <>
      <div className={styles.command}>
        {method !== "agent" && (
          <span className={styles.shell} aria-hidden="true">{method === "windows" ? ">" : "$"}</span>
        )}
        <code ref={commandRef}>{command}</code>
        <button
          className={styles.copyCommand}
          type="button"
          aria-label={label}
          aria-describedby={`install-${method}`}
          title={copied ? copy.copied : label}
          onClick={copyCommand}
        >
          <CopyIcon copied={copied} />
        </button>
        <span className={styles.status} role="status">{copied && copy.copied}</span>
      </div>
      {status === "failed" && <p className={styles.feedback} role="status">{copy.manualCopy}</p>}
    </>
  );
}

export function HeroInstall({ locale }: { locale: Locale }) {
  const copy = messages[locale];
  const suggested = useSyncExternalStore<Method>(subscribe, initialMethod, serverMethod);
  const [selected, setSelected] = useState<Method>();
  const method = selected ?? suggested;
  const labels = { terminal: "macOS / Linux / WSL2", windows: "Windows", agent: copy.agent };

  function selectMethod(option: Method) {
    setSelected(option);
    try {
      sessionStorage.setItem(methodKey, option);
    } catch {
      // The selection still works on the current page.
    }
  }

  return (
    <section id="install" className={styles.install} aria-label={copy.section}>
      <InstallCommand key={method} locale={locale} method={method} />
      <div className={styles.methods} role="group" aria-label={copy.section}>
        {methods.map(option => (
          <button
            type="button"
            key={option}
            id={`install-${option}`}
            aria-pressed={method === option}
            onClick={() => selectMethod(option)}
          >
            {labels[option]}
          </button>
        ))}
      </div>
      <p className={styles.feedback} aria-live="polite">
        {copy.hints[method]}
      </p>
    </section>
  );
}
