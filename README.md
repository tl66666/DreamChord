# 梦弦 DreamChord

面向视觉小说创作者的本地故事工房。用章节、场景和镜头卡组织剧情，试听音色后绑定角色，开启自动配音继续写作；中文显示与中日配音独立选择。背景、立绘、音乐、分支试玩和可审核的创作 Agent 都在同一个工作台里。

[在线项目展示](https://tl66666.github.io/DreamChord/) | [新手入门](docs/GETTING_STARTED.md) | [项目概览](docs/PROJECT_OVERVIEW.md) | [维护与迭代手册](docs/MAINTAINER_PLAYBOOK.md) | [完整文档](docs/README.md)

续写官方故事或让其他 AI 接手时，从[故事创作与接手索引](docs/story/README.md)开始；其中分别标明已演出的剧情、未解线索和可调整的后续提案。

当前远端构建状态请查看 [GitHub Actions](https://github.com/tl66666/DreamChord/actions)：Actions 会保留历史失败记录，请以最新提交的 CI 与项目展示页部署结果为准。

![DreamChord 新版首页与故事书架](docs/screenshots/home-1440.png)

## 官方故事：夏日来信与未完之画

一张写着邀约的入场券、一封迟迟没有拆开的回信、一幅尚未完成的海景。夏禾、程见和许野在小镇里排戏、修补，也为各自的明天作决定。画外，修复者陆青循着闻砚的夏日手记与委托书，辨认画面背后的生活。故事以中文字幕、日语配音展开，可连续阅读或选择章节进入。

| 篇章 | 标题 | 故事线索 |
|---|---|---|
| 序章 | 写在入场券背面的邀请 | 一张未剪口的票，一场重新演给朋友的小戏 |
| 第一章 | 为六月留一张明信片 | 炉前试排、被修补的痕迹与出游的约定 |
| 第二章 | 拆开信的那个下午 | 夏禾的试演、排练与一封迟来的回信 |
| 第三章 | 风从夏日手记吹来 | 画外的档案与闻砚记下的海边往事 |
| 第四章 | 在画纸之外落笔 | 陆青核对委托，镇上的朋友继续各自的工作与排练 |
| 第五章 | 给尚未寄出的回信 | 夏禾确认新的排练机会，陆青追查委托记录，两条行动线留下不同回应 |
| 第六章 | 在雨停以前回信 | 夏禾核实排班与巡演条件后回信，陆青查阅不能拍摄的档案 |

播放器“镇子与人物”补充刘叔、杂货铺沈芸的日常与两篇生活短篇，配有原创半身档案肖像；栖川镇的路线、营生与礼堂借用关系分开说明既有事实和新增设定。第四章中刘济安与沈芸正式参与故事并拥有固定日语声线；陶宁、周岑仍标为后续登场。[世界与人物档案](docs/story/paint/WORLD_AND_CAST.md) · [故事详情与实机截图](https://tl66666.github.io/DreamChord/story-paint.html) · [本轮交接](docs/verification/WORLD_PREVIEW_SHOWCASE_2026-11-09.md)

![序章真实开场：程见的房间与新作品标题](docs/screenshots/paint-renamed-opening.png)

默认中文字幕与日语配音；原四位角色沿用既有声线，第四章为两位新登场人物各增加固定声线，并新增36句预录日语对白；第五章沿用这些声线，新增24句预录对白与两张叙事背景；第六章增加21句对白与雨中档案室背景。第二章新增回信、候场走廊与修复资料三张叙事图，第三章新增夏日工作室、海边候车处与档案桌。Qwen3-TTS 提供原创合成参考，GPT-SoVITS v2ProPlus 合成正式对白，角色绑定一次，续写沿用。从已有音乐中选8首 TAM Music Factory、魔王魂、龍的交響楽与甘茶の音楽工房的作品，按场景切换、复现并留出静默；音效 OtoLogic（CC BY 4.0），保留旧 TERNOX 配乐供既有副本使用。技术校验已完成，尚未完成人耳听感验收，不承诺真人级表演。

读完序章可带入自己的私有工作台继续创作，保留角色、声音、背景与音乐。已有四个篇章的官方作品可执行 `pnpm --filter dreamchord-server exec tsx prisma/installPaintChapterFour.ts --check` 预检第四章，再以 `--apply` 显式追加；安装前会校验旧章、媒体、音色绑定和作者改动，不覆盖私人副本。已有序章至第四章的官方作品可用 `pnpm --filter dreamchord-server exec tsx prisma/installPaintChapterFive.ts --check` 检查，再以 `--apply` 追加第五章。首次安装与素材说明见[第五章制作记录](docs/story/PAINT_CHAPTER_FIVE.md)；`pnpm test:paint` 验证素材与配音包。

第一至第六章的故事背景可在素材库和编辑器中使用；编辑器支持按作品名、章节、场景描述和氛围搜索，已修改或删除的个人素材不会被自动覆盖或恢复。

已安装第五章初版的官方作品，可通过 `pnpm --filter dreamchord-server exec tsx prisma/revisePaintChapterFive.ts --check` 预检次日场景演出更新，确认后用 `--apply` 应用；更新前请备份数据库。具体保护范围见[第五章制作记录](docs/story/PAINT_CHAPTER_FIVE.md)。

已有序章至第五章的官方作品可先执行 `pnpm --filter dreamchord-server exec tsx prisma/installPaintChapterSix.ts --check`，预检通过后以 `--apply` 追加第六章；操作前请备份数据库。[第六章制作记录](docs/story/PAINT_CHAPTER_SIX.md)。

![第一章实机：许野的炉前试排，完成后的海景与半身立绘](docs/screenshots/paint-chapter-one-rehearsal.webp)

![第二章实机：试演门外的约定，沿用角色日语配音与短框中文字幕](docs/screenshots/paint-chapter-two-corridor.webp)

![第三章实机：闻砚手记中的夏日工作室与短框叙述](docs/screenshots/paint-chapter-three-atelier.webp)

![第四章实机：陆青在画桌前核对委托与草图](docs/screenshots/paint-chapter-four-opening.png)

![第五章实机：画外的回执与工作记录](docs/screenshots/paint-chapter-five-opening.png)

![第六章实机：雨中的档案阅览室](docs/screenshots/paint-chapter-six-opening.png)

本轮修复镜头移动断线、删除选项错接、删除其他章节清空当前修改，以及Agent取消复活、会话迟到响应、慢网轮询与失败保存丢正文。[创作流程复查记录](docs/verification/STUDIO_RELIABILITY_2026-11-07.md) · [第三章中文阅读稿](docs/story/paint/reading-chapter-three.zh.md)。

## 官方短篇：明日列车与未完的谢幕

毕业晚会前，她划掉了谢幕词的最后一句。约 5–8 分钟、两个完整结局；三位原创角色、四个场景、九张透明表情立绘。默认中文字幕与日语配音，切换直接播放现成音轨。读完点击「写下你的第三种结局」，登录后带着角色、音色、音乐进入自己的私有副本，改一句就能从当前镜头预览。

![官方短篇真实游玩画面](docs/screenshots/curtain-player-1440.png)

角色音色绑定一次，后续台词由后台自动准备。中文原稿保留，日语翻译与配音独立缓存；改动只更新对应片段。新示例用 GPT-SoVITS v2ProPlus 合成对白，Qwen3-TTS 提供可追溯的预置合成参考音色，配乐选用 TERNOX CC0 真人作曲作品。正文和创作起始对白共 62 条中日音轨；不宣称已训练角色专属权重或达到真人表演水平。

本机使用项目管理的声音引擎，无需另开配音页面。新环境可执行 `pnpm voice:setup`；已有 ProPlus 权重可执行 `pnpm voice:pro:configure`。`pnpm demo:curtain:seed` 补充新演示与官方音色，`pnpm test:curtain` 检查音轨、美术及来源。旧示例和已有作品保留。[故事与接手说明](docs/story/CURTAIN_CALL_DEMO.md)。

## 声音库是怎样融入创作的

**试听声线 → 分配到故事角色 → 开启自动配音 → 继续写中文 → 预览已保存的对白。**

![角色音色库与角色分配](docs/screenshots/voice-library-1440.png)

音色按特征命名，附适用人物、可用语言、来源与现有绑定。绑定一次后，后续对白沿用角色声线。编辑器停笔约 2.2 秒后会优先准备当前场景，再补齐本章；自动翻译、合成、关联并保存。新台词仍需合成，但作者不必逐句点生成。有效结果可复用，改一句只更新对应片段，也能暂停、重试或切到手动精修。

![角色固定声线、自动配音与语言设置](docs/screenshots/automatic-voice-1440.png)

游戏文字默认中文，日语配音不会把中文台词改掉。自动处理发生在编辑器打开期间；公开播放器使用已保存的音频。内置五个角色的双语合成声线、部分示例音轨、13 首 TERNOX CC0 配乐与 23 首社区原声集（甘茶/TAM/魔王魂/龍的交響楽真人作曲，附 OtoLogic 音效），未宣称全剧情已预录。展示页可直接试听两条有来源记录的合成样音。

首页故事卡的“封面”或设置按钮可修改封面、简介，以及默认字幕与配音语言；编辑器共用这一入口。作品默认语言随备份保存，选日语配音后，配音制作与首次播放会采用日语，中文原稿保留。三张创作功能卡片下方可切换、放大真实界面截图。

[完整声音工作流](docs/VOICE_WORKFLOW.md) · [本机引擎安装](docs/GPT_SOVITS_SETUP.md) · [当前开发交接](docs/CURRENT_HANDOFF.md)

## 这个项目解决什么问题

普通文本编辑器适合写正文，却不擅长维护角色出场、背景切换、选择分支和素材引用；纯节点编辑器能表达结构，但长篇写作成本高。DreamChord 把两种工作方式合在一起：

```text
章节 -> 场景 -> 镜头卡 -> 分支检查 -> 完整预览 -> 发布
                   |
                   +-> Agent 理解项目、检查问题、提出修改
                   +-> 素材库提供立绘、背景、CG 和音频
```

作者主要在镜头卡里写作，节点图用于检查结构。新镜头会继承上一镜头的背景和在场角色；只有明确设置登场、更新或退场，舞台状态才会改变。分支独立计算状态，避免另一条路线的人物或背景串入当前剧情。

编辑器与首页的“完整预览”都从整部作品开头播放；检查局部时可另选“从当前镜头预览”。两种入口都会先保存，保存失败或版本冲突时保留编辑现场。

## 核心能力

- **故事工作台**：章节、场景、对话、旁白、心理、回忆、系统提示、选项、跳转和分支汇合。
- **舞台连续性**：继承背景和在场角色，显示登场、保持、更新、退场的最终结果。
- **可视化检查**：剧情流程图、断路与死路检测、实时场景预览和完整试玩。
- **创作 Agent**：多对话、章节可选绑定、分层记忆、项目上下文、工具调用、提案审核、应用与撤销；模型 ID 自由输入，草案按会话恢复并核对所属章节。
- **全局素材库与音频演出**：立绘、背景、CG、BGM、音效和配音可跨故事复用；音乐按情绪、风格、场景筛选并记录授权。镜头卡支持音乐音量、延续调音、淡入淡出，同曲连续播放，中途预览继承沿途配乐。
- **角色声音库与自动配音**：授权参考录音组成可复用音色，先试听、再绑定；本机管理 GPT-SoVITS / CosyVoice3，后台按角色准备对白，支持中文输入、日语配音、暂停重试与手动精修。
- **图片准备**：检查真实图片内容，保留原图，生成白底去除、透明裁边、立绘、CG 和背景候选。
- **可靠保存**：串行自动保存、版本冲突保护、50 步撤销与重做、项目备份与恢复。
- **本地优先**：故事、数据库和上传文件默认保存在本机；基础编辑不需要模型 API Key。

## Agent 为什么是项目特色

DreamChord Agent 不是悬浮在编辑器旁的通用聊天框。它知道当前项目、故事圣经、角色、素材、章节、场景、剧情健康状态和作者确认过的记忆。

![DreamChord 创作 Agent](docs/screenshots/agent-workspace-1440.png)

Agent 根据任务选择三种执行方式：

| 方式 | 适用情况 | 是否修改数据 |
|---|---|---|
| 本地即时回答 | 问候、时间、能力说明、下一步建议 | 否 |
| 只读对话 | 创作讨论、项目分析、普通知识问题 | 否 |
| 受控行动 | 明确的剧情改写或素材处理 | 先生成提案，作者确认后才修改 |

没有选择章节时也可以正常聊天和讨论整部作品。需要把修改写入故事时，再绑定具体章节。即使外部模型返回格式异常，普通文字回答仍会保留；Agent 不会因为模型误发剧情补丁而把简单问题标记为任务失败。

### 不配置与配置 API Key 的行为

| 状态 | 可以直接完成 | 适合的任务 |
|---|---|---|
| 未配置 API Key | 项目/章节/素材盘点、剧情体检、创作知识问答、确定性续写草稿、正文结构化转换、素材提示词、角色逐句配音计划 | 快速梳理故事，把用户或 Agent 已有正文转换为可审核的场景、旁白、角色台词和选项 |
| 已配置兼容模型 | 上述全部能力，以及更自然的长文续写、对白润色、开放式改写和剧情规划 | 需要较强语言表达与多轮创作讨论时 |

无 Key 并不是“无法使用 Agent”。本地助手优先完成可以确定的项目任务；配置模型只增强开放式表达。两种模式都遵循同一条安全路径：**草稿或正文 → 结构化解析 → 补丁预览 → 作者确认 → 写入工作台 → 可撤销**。转换只复用项目中精确匹配的背景与角色，未匹配素材不会被随意套用。

[查看 Agent 使用指南](docs/AGENT_GUIDE.md) | [查看 Agent 架构与安全边界](docs/ARCHITECTURE.md#创作-agent)

## Windows 一键启动

准备环境：Windows 10/11、Node.js 20 或更高版本。首次运行需要联网安装锁定版本的依赖。

1. 下载或克隆完整仓库。
2. 双击根目录的 `start-dreamchord.bat`。
3. 等待前后端健康检查通过，浏览器会自动打开。
4. 使用演示账号登录：`demo / demo123`。

启动器支持中文、空格路径和重复双击。它会保留已有 `.env`、密钥和数据路径，在数据库结构同步前创建备份，并在 DreamChord 已运行时直接复用当前服务。

环境诊断：

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\doctor.ps1
```

完整安装说明和常见故障处理见 [新手入门](docs/GETTING_STARTED.md)。

声音库支持 GPT-SoVITS 克隆和 CosyVoice3 情感配音，输入新台词可自动建议情绪与节奏。模型在后台运行，试听与角色绑定都在项目内完成。安装与真实台词自检见 [声音库与配音](docs/GPT_SOVITS_SETUP.md)。

官方示例现提供中日双语文本、独立字幕/配音语言切换，以及五个角色的双语合成声线。游戏文字默认中文；选择日语配音时仍只需输入中文，系统会自动翻译。编辑器“角色配音”可绑定固定音色、为本章节缺失台词批量生成、集中试听并自动关联，也可单句重录。修改台词后，过期配音会静音提示。音乐库包含 13 首有来源记录的 TERNOX CC0 原声，声音和音乐资料都可编辑管理。

## 技术栈

| 层 | 技术 |
|---|---|
| Web | React 18、TypeScript、Vite、Zustand、React Flow |
| API | Node.js、Express、TypeScript、Zod |
| 数据 | Prisma、SQLite |
| 媒体 | Sharp |
| 测试 | Vitest、Testing Library、Supertest |
| 工作区 | pnpm workspace |

## 仓库结构

```text
apps/web                 前端、故事编辑器、Agent、素材库和播放器
apps/server              API、认证、Agent 服务、素材处理和 Prisma 数据层
packages/story-domain    前后端共享的剧情图、补丁和健康检查规则
assets                   素材包：voice-packs（配音）、music-packs（音乐）、audio-packs（音效）、story-packs（故事包）
source-assets            官方作品源素材（原画、立绘源图，说明见 source-assets/README.md）
scripts                  素材生成打包、环境诊断与就绪检查（说明见 scripts/README.md）
docs                     使用、产品、架构、作品档案、验证记录与真实截图（入口见 docs/README.md）
```

官方作品的配音包、音乐、美术源图、故事原稿和制作命令的完整映射见 [作品与素材总索引](docs/PRODUCTIONS.md)。

## 适合不同读者的入口

| 你是谁 | 建议先看 |
|---|---|
| 第一次使用 | [新手入门](docs/GETTING_STARTED.md) |
| 想创作完整故事 | [创作者工作流](docs/CREATOR_WORKFLOW.md) |
| 想找官方作品的素材、设定或原稿 | [作品与素材总索引](docs/PRODUCTIONS.md) |
| HR、老师或项目评审 | [项目概览](docs/PROJECT_OVERVIEW.md) |
| 开发者或接手维护者 | [系统架构](docs/ARCHITECTURE.md) |
| 想参与开发 | [贡献指南](CONTRIBUTING.md) |
| 准备发布新版本 | [发布指南](docs/RELEASE_GUIDE.md) |
| 第一次接手维护或迭代 | [维护与迭代手册](docs/MAINTAINER_PLAYBOOK.md) |
| 查看版本变化 | [变更记录](CHANGELOG.md) |
| 不理解项目术语 | [术语表](docs/GLOSSARY.md) |

全部专题文档见 [文档中心](docs/README.md)。

## 开发与验证

所有命令都从仓库根目录执行：

```bash
corepack enable
corepack prepare pnpm@9.1.0 --activate
pnpm install --frozen-lockfile
pnpm lint
pnpm test
pnpm build
pnpm test:readiness
pnpm test:presentation
```

当前自动化测试覆盖剧情规则、分支舞台状态、保存冲突、Agent 路由与记忆隔离、工具调用、剧情补丁、图片处理、备份恢复和核心界面流程。高风险交互还需要使用真实浏览器检查桌面与移动布局、控制台错误和失败请求。

Windows 开发服务运行时，`pnpm test` 的准备步骤可能因 Prisma 引擎 DLL 已加载而报 `EPERM`。已有 Client 可用且没有修改 schema 时，可用 `pnpm -r test` 验证所有工作区；需要重新生成 Client 时先正常停止后端，再执行准备命令。不要删除 DLL、数据库或上传目录来绕过占用。

## 当前边界

- 无 API Key 时仍可使用项目检索、对话/记忆回顾、创作知识解释、公共知识只读查询、确定性续写草稿和正文结构化转换；更自然的开放式长文续写、润色和复杂改写建议配置外部模型。
- 白底或纯色背景适合本地规则抠图，复杂真实背景仍建议先用专业分割工具处理。
- 当前是本地单用户工作台，不包含多人实时协作、在线付费 TTS、GPT-SoVITS 权重训练工作台、波形剪辑、口型同步或完整多轨 BGM 时间线；已支持内置引擎安装脚本、后台启停、私有声音库、零样本试听生成、确认入库，以及镜头级 BGM/音效/配音。
- Agent 不能访问任意 shell、文件系统或数据库，所有写入都经过业务工具、校验和作者确认。

后续方向见 [项目路线图](docs/ROADMAP.md)。

## 许可证

[MIT](LICENSE)
