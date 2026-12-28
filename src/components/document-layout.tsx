import type { Metadata } from "next";
import { DM_Sans, Fragment_Mono, Montserrat } from "next/font/google";
import type { ReactNode } from "react";
import { docsPath, homePath, type Locale } from "@/lib/site";
import { themeStorageKey } from "@/lib/theme";
import "@/app/globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

const fragmentMono = Fragment_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-fragment-mono",
  display: "swap",
});

const siteMetadata = {
  "zh-CN": {
    docs: "使用文档",
    guide: "安装 Agent Capsule，跨客户端继续一次会话，或用离线样例体验恢复流程。",
    description: "将对话历史、工具调用与未提交改动打包为胶囊，在任意 Agent 间无缝延续。",
  },
  en: {
    docs: "Documentation",
    guide: "Install Agent Capsule, continue a conversation in another agent, or restore a sample session offline.",
    description:
      "Carry your conversation, tool history, and uncommitted changes to your next agent.",
  },
};

export function metadataFor(locale: Locale, page: "home" | "docs" = "home"): Metadata {
  const path = page === "docs" ? docsPath : homePath;
  const copy = siteMetadata[locale];
  return {
    metadataBase: new URL("https://agent-capsule.ai"),
    title: page === "docs" ? `${copy.docs} · Agent Capsule` : "Agent Capsule",
    description: page === "docs" ? copy.guide : copy.description,
    alternates: {
      canonical: path(locale),
      languages: {
        "zh-CN": path("zh-CN"),
        en: path("en"),
        "x-default": path("zh-CN"),
      },
    },
    icons: { icon: { url: "/brand/capsule.svg", type: "image/svg+xml" } },
  };
}

// Default to dark theme; restore light theme only when explicitly saved.
const restoreTheme = `
  try {
    const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)});
    if (theme === "light" || theme === "dark") {
      document.documentElement.dataset.theme = theme;
    }
  } catch {}
`;

export function DocumentLayout({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <html
      lang={locale}
      data-theme="dark"
      className={`${dmSans.variable} ${montserrat.variable} ${fragmentMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />
        {children}
      </body>
    </html>
  );
}
