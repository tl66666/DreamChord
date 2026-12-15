# DreamChord 文档中心

这里按使用目的整理文档。第一次接触项目时不需要从头读完，选择与你当前任务最接近的一组即可。

## 先从这里开始

| 目标 | 文档 | 预计阅读时间 |
|---|---|---|
| 在自己的电脑上运行项目 | [新手入门](GETTING_STARTED.md) | 10 分钟 |
| 理解项目价值和完成度 | [项目概览](PROJECT_OVERVIEW.md) | 5 分钟 |
| 完成一段可玩的故事 | [创作者工作流](CREATOR_WORKFLOW.md) | 15 分钟 |
| 找到官方作品的素材、设定与原稿 | [作品与素材总索引](PRODUCTIONS.md) | 5 分钟 |
| 续写官方故事或核对既成剧情 | [故事创作与接手索引](story/README.md) | 10 分钟 |
| 理解系统如何工作 | [系统架构](ARCHITECTURE.md) | 15 分钟 |
| 接手本轮声音、视觉与展示更新 | [当前迭代交接](CURRENT_HANDOFF.md) | 12 分钟 |
| 接手维护或开发 | [贡献指南](../CONTRIBUTING.md) | 10 分钟 |
| 判断 GitHub、CI 与下一次迭代 | [维护与迭代手册](MAINTAINER_PLAYBOOK.md) | 12 分钟 |

## 作品与素材

- [作品与素材总索引](PRODUCTIONS.md)：四部官方作品及跨作品曲库的配音、音乐、美术、脚本、命令与文档位置。
- [素材资料](ASSETS.md)：官方演示素材清单、音频曲库来源与许可、素材生成流程。
- [角色资料](CHARACTERS.md)：官方演示角色设定与生成提示词。
- [角色立绘规范](SPRITE_ASSET_STANDARD.md)：上传图片和透明立绘的制作要求。
- [栖川镇与人物档案](story/paint/WORLD_AND_CAST.md)：既有事实来源、配角的工作与诉求、后续人物和新增世界设定边界。
- 源素材目录说明见 [source-assets/README](../source-assets/README.md)；脚本目录说明见 [scripts/README](../scripts/README.md)。

## 使用文档

- [新手入门](GETTING_STARTED.md)：安装、启动、登录和第一次完整体验。
- [创作者工作流](CREATOR_WORKFLOW.md)：故事、舞台、素材和 Agent 如何配合。
- [创作 Agent 使用指南](AGENT_GUIDE.md)：对话、章节绑定、记忆、工具和审批。
- [角色声音库与自动配音](VOICE_WORKFLOW.md)：试听分配、自动合成、语言、缓存与安全更新规则。
- [本机声音引擎安装](GPT_SOVITS_SETUP.md)：模型安装、引擎管理和授权参考样本。
- [长篇创作与小说导入](LONG_STORY_WORKFLOW.md)：章节、场景和长文拆分方法。

## 产品与技术文档

- [项目概览](PROJECT_OVERVIEW.md)：目标用户、问题、方案、项目亮点和边界。
- [系统架构](ARCHITECTURE.md)：模块边界、核心数据流、Agent 与素材管线。
- [术语表](GLOSSARY.md)：章节、场景、镜头卡、记忆、补丁等词的统一定义。
- [场景编辑器设计](scene-editor-design.md)：场景与镜头卡编辑模型的详细设计。
- [AI 与架构交接](AI_HANDOFF.md)：给后续维护者和编码 Agent 的实现级说明。
- [当前迭代交接](CURRENT_HANDOFF.md)：本轮角色声音、自动中日配音、素材工作流、统一视觉和展示交付的实现与边界。
- [维护与迭代手册](MAINTAINER_PLAYBOOK.md)：当前远端状态、首次验收、修改边界、质量检查、CI 判断和文档更新规则。
- [交互架构图](dreamchord-architecture/dreamchord-architecture.html)：可视化系统关系。

## 官方故事档案

作品剧情、制作交接与设定集中在 `story/`：

- [官方演示剧情](story/DEMO_STORY.md)：演示项目的剧情结构和分支说明。
- [《夏日来信与未完之画》序章](story/PAINT_PROLOGUE.md)及[第一章](story/PAINT_CHAPTER_ONE.md)、[第二章](story/PAINT_CHAPTER_TWO.md)、[第三章](story/PAINT_CHAPTER_THREE.md)、[第四章](story/PAINT_CHAPTER_FOUR.md)、[第五章](story/PAINT_CHAPTER_FIVE.md)、[第六章](story/PAINT_CHAPTER_SIX.md)制作交接。
- [《明日列车与未完的谢幕》](story/CURTAIN_CALL_DEMO.md)：官方推荐短篇的故事与接手说明。
- [《放映结束后的七秒》](story/SEVENTH_ROW_DEMO.md)：历史短篇的剧情、来源与配音工作流。
- 阅读稿、演出稿与配乐节点表在 [story/paint/](story/paint/)。

## 维护与版本文档

- [贡献指南](../CONTRIBUTING.md)：环境、分支、测试、提交和评审要求。
- [变更记录](../CHANGELOG.md)：已经完成并进入版本的变化。
- [项目路线图](ROADMAP.md)：计划中的方向，不代表已经实现。
- [发布指南](RELEASE_GUIDE.md)：版本升级、数据、测试、截图、标签和发布检查。
- [安全说明](../SECURITY.md)：本地数据、API Key、上传文件和漏洞报告边界。
- [开发约定](../CLAUDE.md)：编码 Agent 和维护者必须遵守的工程约束。

## 验证记录

真实的浏览器验收与回归记录按日期存放在 [verification/](verification/)：

- [第七排配音验收](verification/2026-10-29-seventh-row.md)、[终页归弦验收](verification/2026-11-02-curtain-call.md)、[编辑器与Agent音频验收](verification/2026-11-02-editor-agent-audio.md)。
- [创作流程复查](verification/STUDIO_RELIABILITY_2026-11-07.md)：镜头移动、分支删除、章节保护、取消终态、消息竞态与失败保存。
- [人物、预览与故事展示交接](verification/WORLD_PREVIEW_SHOWCASE_2026-11-09.md)：完整/当前镜头预览、镇子人物阅读入口、两篇NPC生活片段、原创肖像和故事详情页。
- [配音运行时验收](verification/VOICE_RUNTIME_VERIFICATION.md)。

## 文档维护规则

1. 新功能先更新对应专题文档，再在 README 增加一句摘要或入口。
2. 当前能力写入 README、专题文档和变更记录；未来能力只写入路线图。
3. 版本号以根目录 `package.json` 为准，发布时同步各工作区包。
4. 命令默认从仓库根目录执行，不在文档中写开发者电脑的绝对路径。
5. 截图必须来自真实运行的 DreamChord，桌面图优先使用 1440×900，移动图使用 390×844 或 430×932。
6. 不把 `.env`、API Key、数据库、上传文件或真实用户信息放入文档和截图。
7. 新增或改名文档后运行 `pnpm test:readiness` 和 `git diff --check`。
