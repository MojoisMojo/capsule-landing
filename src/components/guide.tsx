import { installCommands, repositoryUrl, type Locale } from "@/lib/site";
import { CommandBox } from "./command-box";

const files = repositoryUrl + "/blob/main/";

export function guideFor(locale: Locale) {
  const en = locale === "en";
  const readme = files + (en ? "README.md" : "README.zh-CN.md");
  const labels = {
    menu: en ? "Menu" : "目录",
    manual: en ? "User guide" : "用户手册",
    start: en ? "Getting started" : "入门",
    reference: en ? "Resources" : "参考资料",
    outline: en ? "On this page" : "本页目录",
    home: en ? "Back to home" : "返回首页",
    prev: en ? "Previous" : "上一篇",
    next: en ? "Next" : "下一篇",
    developer: en ? "Developer docs" : "开发文档",
    protocol: en ? "Specifications" : "协议文档",
  };

  const resources = [
    { title: en ? "Client setup" : "客户端配置", href: readme + (en ? "#usage-guide" : "#使用指南") },
    { title: en ? "CLI reference" : "CLI 命令速查", href: readme + (en ? "#cli-quick-reference" : "#cli-核心命令速查") },
    { title: en ? "Tested transfers" : "迁移兼容性", href: files + "docs/MIGRATION-MATRIX.md" },
    { title: en ? "Sharing workflows" : "分享工作流", href: files + "docs/WORKFLOW-SHARING.md" },
    { title: en ? "Report an issue" : "反馈问题", href: repositoryUrl + "/issues" },
  ];

  function command(text: string, shell: "$" | ">" = "$") {
    return <CommandBox locale={locale} command={text} shell={shell} label={en ? "Copy command" : "复制命令"} />;
  }

  const chapters = [
    {
      id: "quickstart",
      title: en ? "Quick start" : "快速开始",
      intro: en
        ? "Pick up a Codex conversation in DeepSeek Harness (DSH). Your new agent can see the conversation and tool history, and your edits stay in the same project."
        : "把 Codex 里的对话交给 DeepSeek Harness（DSH）继续。新会话带着之前的对话和工具记录，改过的代码还在原项目里。",
      sections: [
        {
          id: "requirements",
          title: en ? "Before you start" : "开始之前",
          body: <>
            <p>{en
              ? <>Use macOS, Linux or WSL2 with Node.js 22+ and npm. Have a completed Codex conversation in your project and DSH installed. <a href="#windows">Using native Windows?</a></>
              : <>在 macOS、Linux 或 WSL2 中准备好 Node.js 22+ 和 npm。安装 DSH，并在项目里用 Codex 完成至少一轮对话。<a href="#windows">原生 Windows 说明</a></>}</p>
            <aside>{en
              ? <>No chat to transfer? <a href="#offline">Try the offline sample</a> without an account.</>
              : <>还没有可用的会话？<a href="#offline">用离线样例试一遍</a>，无需登录。</>}</aside>
          </>,
        },
        {
          id: "install",
          title: en ? "Install Agent Capsule" : "安装 Agent Capsule",
          body: <>
            <p>{en
              ? "Run this in your terminal to install the stable release, configure detected clients and check the setup."
              : "在终端运行以下命令，安装正式版、配置本机客户端并检查接入状态。"}</p>
            {command(installCommands.terminal)}
            <p>{en
              ? <>Check the <code>cap doctor</code> output for DSH. If it needs attention, see <a href="#clients">client setup</a>.</>
              : <>在 <code>cap doctor</code> 的输出中确认 DSH 已接入。若尚未就绪，查看<a href="#clients">客户端配置</a>。</>}</p>
          </>,
        },
        {
          id: "handoff",
          title: en ? "Hand off a session" : "交接会话",
          body: <>
            <p>{en
              ? "In the project directory, list recent sessions. Find a completed Codex conversation and note its number."
              : "在项目目录中列出最近的会话，找到一条已完成的 Codex 对话，记下它的编号。"}</p>
            {command("cap sessions")}
            <p>{en
              ? <>Replace <code>1</code> with that number and run the command in the same terminal.</>
              : <>把下面的 <code>1</code> 换成这条会话的编号，在同一个终端里运行。</>}</p>
            {command("cap move 1 --to dsh")}
          </>,
        },
        {
          id: "resume",
          title: en ? "Continue in DSH" : "在 DSH 里续聊",
          body: <>
            <p>{en
              ? <>Open the new chat under the same project in DSH. If the receipt says <code>queued</code>, start DSH with the Capsule plugin enabled and wait for the chat to appear.</>
              : <>在 DSH 的同一项目下打开新对话。若终端显示 <code>queued</code>，请启动 DSH 并启用 Capsule 插件，等待会话出现。</>}</p>
            <p>{en
              ? "You should see the previous conversation. If you just fixed a bug in Codex, try asking DSH to pick up where you left off."
              : "看到之前的对话就说明交接成功了。比如刚在 Codex 修好一个问题，现在可以直接说下面这句话。"}</p>
            <blockquote>{en ? "Add a regression test for the bug we just fixed." : "给刚才修好的问题补一个回归测试。"}</blockquote>
            <p>{en
              ? "The transfer makes no model calls. Your usual rates apply when you continue the conversation."
              : "交接本身不调用模型，继续对话时按目标客户端的规则计费。"}</p>
          </>,
        },
        {
          id: "troubleshooting",
          title: en ? "Troubleshooting" : "常见问题",
          body: <>
            <p>{en
              ? <>Can’t find the chat? Run <code>cap sessions --all</code> to search across projects. Check the project path before using the new row number.</>
              : <>找不到会话？用 <code>cap sessions --all</code> 跨项目查找。核对项目路径，再使用这次列表里的编号。</>}</p>
            <p>{en
              ? <>A row marked <code>skipped</code> cannot be transferred. Wait until the agent finishes its reply, then list sessions again.</>
              : <>标为 <code>skipped</code> 的会话不能交接。如果 Agent 还在回复，等它完成后重新列出会话。</>}</p>
          </>,
        },
      ],
    },
    {
      id: "setup",
      title: en ? "Install and update" : "安装与更新",
      intro: en
        ? "Install Capsule where your agent runs. If you use an agent inside WSL2, run the Linux commands in that environment."
        : "在 Agent 实际运行的环境中安装。如果客户端在 WSL2 里运行，就在 WSL2 终端中使用 Linux 命令。",
      sections: [
        {
          id: "terminal",
          title: "macOS / Linux / WSL2",
          body: <>
            <p>{en ? "With Node.js 22+ and npm installed, run the following command." : "准备好 Node.js 22+ 和 npm 后，在终端运行以下命令。"}</p>
            {command(installCommands.terminal)}
            <p>{en
              ? <>Already installed? Run <code>cap doctor</code> to check which clients are ready.</>
              : <>已经安装过？运行 <code>cap doctor</code> 查看哪些客户端已接入。</>}</p>
          </>,
        },
        {
          id: "windows",
          title: en ? "Native Windows" : "原生 Windows",
          body: <>
            <p>{en
              ? "Use Node.js 22.13+ and npm for chat history in Codex, Claude Code and Antigravity. Run one line at a time in PowerShell."
              : "准备好 Node.js 22.13+ 和 npm，在 PowerShell 中逐行运行，接入 Codex、Claude Code 和 Antigravity 的历史检索。"}</p>
            {command(installCommands.windows, ">")}
            <p>{en
              ? <>Verify with <code>cap.cmd recall --help</code>. Use WSL2 for session transfers, Pi and DSH. Skip <code>cap doctor</code> and <code>cap update</code> on native Windows.</>
              : <>用 <code>cap.cmd recall --help</code> 验证。迁移会话或使用 Pi、DSH 请切换到 WSL2。原生 Windows 请跳过 <code>cap doctor</code> 和 <code>cap update</code>。</>}</p>
          </>,
        },
        {
          id: "clients",
          title: en ? "Connect a client" : "客户端配置",
          body: <>
            <p>{en
              ? <>For Codex and Claude Code, open a new chat after setup. In Pi, restart or run <code>/reload</code>.</>
              : <>Codex 和 Claude Code 配置后请新开对话。Pi 需要重启或执行 <code>/reload</code>。</>}</p>
            <p>{en
              ? <>If DSH Desktop reports <code>locked</code>, quit it completely and run <code>cap setup --dsh-desktop</code>. Reopen DSH and check that the plugin is enabled.</>
              : <>如果 DSH 桌面端提示 <code>locked</code>，彻底退出后运行 <code>cap setup --dsh-desktop</code>。重新启动 DSH，确认插件已启用。</>}</p>
            <p>{en
              ? <>Antigravity can export conversations. Attaching a Capsule to a project does not create a native Antigravity chat.</>
              : <>Antigravity 可导出会话。把胶囊挂载到项目时不会创建 Antigravity 原生对话。</>}</p>
          </>,
        },
        {
          id: "update",
          title: en ? "Check for updates" : "检查更新",
          body: <>
            <p>{en ? "For a global CLI installation on macOS, Linux or WSL2, check the available version first." : "在 macOS、Linux 或 WSL2 中使用全局 CLI 时，先查看可用版本。"}</p>
            {command("cap update --check")}
            <p>{en
              ? <>Run <code>cap update</code> to review and confirm the upgrade. If you upgraded with npm, run <code>cap setup</code> again.</>
              : <>需要升级时运行 <code>cap update</code> 并按提示确认。若手动使用 npm 升级，请再运行一次 <code>cap setup</code>。</>}</p>
          </>,
        },
      ],
    },
    {
      id: "offline",
      title: en ? "Try it offline" : "离线体验",
      intro: en
        ? "Restore a four-turn paper review without a model account. After installing Capsule and downloading the sample, you can disconnect from the network."
        : "用一份四轮论文审稿对话体验恢复过程，无需模型账号。装好 Capsule、下载样例后就可以断网操作。",
      sections: [
        {
          id: "sample",
          title: en ? "Get the sample" : "下载样例",
          body: <>
            <p>{en
              ? <>On macOS, Linux or WSL2, <a href="#terminal">install Capsule</a>. Open the sample on GitHub and click <strong>Download raw file</strong>. Open a terminal in the download folder.</>
              : <>在 macOS、Linux 或 WSL2 中<a href="#terminal">安装 Capsule</a>。打开下面的 GitHub 文件页，点击 <strong>Download raw file</strong> 下载样例，在下载目录打开终端。</>}</p>
            <p><a href={files + "docs/samples/systems-paper-reviewer.capsule"} target="_blank" rel="noopener noreferrer">systems-paper-reviewer.capsule ↗</a></p>
          </>,
        },
        {
          id: "inspect",
          title: en ? "Inspect the capsule" : "检查胶囊",
          body: <>
            <p>{en ? "Check the source and turn count. Only restore files you trust." : "先核对来源和对话轮数。只恢复你信任的文件。"}</p>
            {command("cap inspect ./systems-paper-reviewer.capsule")}
            <p>{en ? <>Look for <code>codex</code> and a turn count of <code>4</code>.</> : <>确认来源是 <code>codex</code>，对话共 <code>4</code> 轮。</>}</p>
          </>,
        },
        {
          id: "restore",
          title: en ? "Restore in isolation" : "隔离恢复",
          body: <>
            <p>{en
              ? <>Choose an unused folder name. The following command keeps the restored session outside your normal Codex profile.</>
              : <>确认当前目录中没有名为 <code>review-demo</code> 的文件夹。以下命令将会话单独存放，不写入日常使用的 Codex 配置目录。</>}</p>
            {command("cap load ./systems-paper-reviewer.capsule --to codex --into ./review-demo --isolated-state")}
            <p>{en
              ? <>Open <code>review-demo/view.json</code> to read the conversation and <code>review-demo/workspace/AGENTS.md</code> to see the review instructions. No need to start Codex.</>
              : <>打开 <code>review-demo/view.json</code> 查看对话，打开 <code>review-demo/workspace/AGENTS.md</code> 查看审稿要求。无需启动 Codex。</>}</p>
            <p><a href={files + "examples/quickstart/README.md"} target="_blank" rel="noopener noreferrer">{en ? "Full offline walkthrough" : "完整离线教程（英文）"} ↗</a></p>
          </>,
        },
      ],
    },
  ];
  return { labels, resources, chapters };
}
