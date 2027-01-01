# Git Bash 预设模式

在 DSH 的 Agent 预设列表中添加一个 **Git Bash 模式**。该模式直接调用 Git Bash 执行命令，同时保留标准模式的文件读写、搜索、子智能体、技能与 MCP 能力。Git Bash 的 `bash.exe` 路径可以在设置页中修改。

## 使用

1. 安装本 bundle（在 DSH Desktop 的「插件 → 添加插件」中选择本目录，或由 Agent 通过 `plugin_manager` 安装）。
2. 打开 设置 → Agent 预设，在「自定义」分组中选择 **Git Bash 模式**。
3. 可将其设为**新任务默认**，或在新会话输入框的模式选择器中直接选择。

## 设置 Git Bash 路径

- 打开 设置 → **Git Bash 模式**（或 插件 → **Git Bash 预设模式** → 设置）。
- 在「Git Bash 可执行文件」中填写 `bash.exe` 的完整路径，例如 `C:\Program Files\Git\bin\bash.exe`，然后点击**保存**。
- 「恢复默认」会清除自定义路径，回到 bundle 的默认值 `C:\Program Files\Git\bin\bash.exe`。
- 该值通过 volatile 配置保存，无需重启 DSH；保存后，下一条经此预设执行的命令就会使用新路径。

## 能力

- **命令执行**：预设内的隔离 `shell` 服务由本 bundle 自带的执行器提供（基于 `@deepseek-ai/dsh-bash-local` 的 `LocalBashExecutor`），执行时使用 Git Bash 的 `bash -c`，不经过 PowerShell，也不额外转义；每次调用都是新 shell（用 `workdir` 指定目录，`run_in_background` 可后台运行）。
- **技能**：包含 `skill-filesystem` 与 `tool-skill`，可读取 `~/.dsh/skills`、项目的 `.dsh/skills` 与 `.agents/skills` 等默认根目录中的技能；其他插件注册到技能目录的技能同样可用。
- **MCP**：MCP 工具由全局 `mcp-manager` 提供（当前配置包含 Playwright 与 Windows-MCP），本预设自动可用，无需额外声明。
- 其他：文件读写与搜索、计划模式、压缩、子智能体、Web、目标、Todo、文档与插件管理工具，与内置标准模式一致。

## 要求与限制

- 需要安装 Git for Windows，且设置中填写的 `bash.exe` 路径存在。
- 不提供 `pwsh` 工具。
- 该执行器不经过文件沙箱：命令以 DSH 进程自身权限运行。
- 关闭此 bundle 会从预设列表移除该模式；已经开始的会话保留其启动时的预设。
