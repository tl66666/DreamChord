# 作品与素材总索引

本页回答两个问题：**官方作品的各种材料放在哪里**，以及**素材库按什么规则组织**。第一次找素材或续写作品时，从这里出发。

剧情续写另从[故事创作与接手索引](story/README.md)进入；本页列出四部作品与一套跨作品共用曲库，曲库不是独立故事。

## 素材的三个层级

素材按「源图 → 素材包 → 运行时文件」三层流动，修改时先改上游，再用脚本生成下游：

```text
source-assets/               第一层：源素材（原图、设定源），只进不改
assets/                      第二层：素材包（语音/音乐/音频/故事，带 manifest 与许可记录）
apps/web/public/assets/      第三层：运行时文件（前端直接引用的 OGG/PNG/WebP）
```

## 素材类型地图

| 类型 | 源素材 | 素材包 | 运行时 |
|---|---|---|---|
| 音乐 BGM | — | `assets/music-packs/`（ternox-vn、community-vn、dreamchord-starter） | `apps/web/public/assets/audio/<作品>/` |
| 角色配音 | — | `assets/voice-packs/<作品>/`（WAV + manifest.json） | `apps/web/public/assets/audio/<作品>/` |
| 音效 | — | `assets/music-packs/community-vn/`（OtoLogic CC BY 4.0） | 同上 |
| 人物立绘/头像 | `source-assets/`（各作品目录、generated-transparent-sprites） | — | `apps/web/public/assets/<作品>/`、`characters/` |
| 背景与叙事图 | `source-assets/`（各作品目录） | `assets/story-packs/`、`audio-packs/` | `apps/web/public/assets/backgrounds/` 等 |
| 封面/插画/UI | — | — | `apps/web/public/assets/covers/`、`illustrations/`、`hero.png`、`logo.png` |
| 故事原稿/设定 | — | — | `docs/story/`（含阅读稿、演出稿、世界与人物档案） |

授权与署名细则见 [素材资料](ASSETS.md) 与各素材包内的 `manifest.json`、`LICENSE-SOURCE.md`、`music-credits.json`。

## 作品目录

### 1. 《夏日来信与未完之画》（画书 · 主线官方作品）

夏禾、程见、许野在栖川镇的排戏与回信；画外修复者陆青循闻砚手记核对委托。序章至第六章，中文字幕、日语配音。固定项目 ID：`dreamchord-paint-prologue`。

| 材料 | 位置 |
|---|---|
| 故事原稿与制作交接 | `docs/story/PAINT_PROLOGUE.md`（序章）、`PAINT_CHAPTER_ONE.md` 至 `PAINT_CHAPTER_SIX.md`（各章） |
| 连续阅读稿 / 中日演出稿 | `docs/story/paint/`（`reading*.zh.md`、`0x-chapter-*.md`、`MUSIC-CUE-SHEET.md`） |
| 世界与人物设定档案 | `docs/story/paint/WORLD_AND_CAST.md`、`docs/CHARACTERS.md` |
| 剧情数据定义 | `packages/story-domain/src/paintPrologue.ts`、`paintChapterOne.ts` 至 `paintChapterSix.ts`、`paintLines.ts`、`paintNarration.ts` |
| 配音素材包 | `assets/voice-packs/paint-prologue/`、`paint-chapter-one/` 至 `paint-chapter-six/` |
| 音乐/音效素材包 | `assets/audio-packs/paint-prologue/`、`assets/story-packs/paint-book/`（8 首社区配乐，含 `music-credits.json`） |
| 美术源素材 | `source-assets/paint-prologue/`、`paint-chapter-one/` 至 `paint-chapter-six/`、`paint-world/`（镇子与 NPC 档案肖像） |
| 运行时美术/音频 | `apps/web/public/assets/paint-prologue/`、`paint-world/`、`audio/paint-book/`、`audio/paint-*/` |
| 生成与打包脚本 | `scripts/generate-paint-*.py`、`prepare-paint-*.mjs`、`package-paint-*.mjs`、`export-paint-*.mjs` |
| 数据库安装命令 | `pnpm demo:paint:seed`（序章）；`pnpm demo:paint:chapter-one`、`pnpm demo:paint:chapter-three`、`pnpm demo:paint:chapter-five`、`pnpm demo:paint:chapter-six` 分别为对应安装入口；第五章修订及其他版本见各章交接文档。执行前先确认目标版本及参数。 |
| 校验测试 | `pnpm test:paint` |

### 2. 《明日列车与未完的谢幕》（终页归弦 · 官方推荐短篇）

毕业晚会后台，主持人许栀与搭档林澈在谢幕词最后一分钟的选择。约 5–8 分钟、两个结局。角色：许栀、唐棠、林澈。

| 材料 | 位置 |
|---|---|
| 故事与接手说明 | `docs/story/CURTAIN_CALL_DEMO.md` |
| 剧情数据定义 | `packages/story-domain/src/curtainCallDemo.ts` |
| 配音素材包 | `assets/voice-packs/curtain-call/`（62 条中日音轨，`ref-*.wav` 为合成参考） |
| 运行时音频/立绘 | `apps/web/public/assets/audio/curtain-call/`、`curtain-call/` |
| 生成与打包脚本 | `scripts/generate-curtain-dialogue.py`、`generate-curtain-references.py`、`export-curtain-script.mjs`、`package-curtain-art.mjs`、`package-curtain-audio.mjs` |
| 数据库播种与校验 | `pnpm demo:curtain:seed`、`pnpm test:curtain` |
| 配乐 | TERNOX CC0 真人作曲（见 `assets/music-packs/ternox-vn/`） |

### 3. 《放映结束后的七秒》（第七排 · 历史短篇）

白帆影院的最后一夜：放映员陆遥、独立歌手程夏、声音修复师陈屿。约 6–8 分钟、一次分歧两个结局。入口 `/play/dreamchord-seventh-row`，作为历史资源保留。

| 材料 | 位置 |
|---|---|
| 故事与配音工作流 | `docs/story/SEVENTH_ROW_DEMO.md` |
| 剧情数据定义 | `packages/story-domain/src/seventhRowDemo.ts` |
| 配音素材包 | `assets/voice-packs/seventh-row/`（70 条中日录音） |
| 运行时美术/音频 | `apps/web/public/assets/seventh-row/`（原创场景与表情）、`audio/seventh-row/` |
| 生成与打包脚本 | `scripts/generate-seventh-row.py`、`package-seventh-row.mjs` |
| 数据库播种与校验 | `pnpm demo:cinema:seed`、`pnpm test:cinema` |

### 4. 官方示例（内置演示项目）

登录 `demo / demo123` 后的示例作品，用于首次体验与模板复制。剧情说明见 [官方演示剧情](story/DEMO_STORY.md)，数据定义在 `packages/story-domain/src/officialDemo.ts`。

| 材料 | 位置 |
|---|---|
| 角色（诗织 Sora、美亚 Miya、莲 Ren、雪 Yuki） | `docs/CHARACTERS.md`（设定与生成提示词） |
| 透明立绘源图 | `source-assets/generated-transparent-sprites/`、`white-bg-originals/`（白底原图） |
| 起始音色/音乐包 | `assets/voice-packs/dreamchord-starter/`、`assets/music-packs/dreamchord-starter/` |
| 扩展声音包 | `assets/voice-packs/dreamchord-cast/`、`dreamchord-dialogue/`、`dreamchord-human/`（OtoLogic 真人语气） |
| 数据库播种 | `pnpm db:seed`、`pnpm voice:seed`、`pnpm music:seed`、`pnpm voice:human:seed`、`pnpm voice:dialogue:seed` |
| 历史修复存档 | `source-assets/archive/`（nose-dot-before-fix、sora-transparent-before-fix，不再被构建引用） |

### 5. 内置曲库（跨作品共用）

- `assets/music-packs/ternox-vn/`：13 首 TERNOX CC0 配乐，`pnpm music:official:install` 安装。
- `assets/music-packs/community-vn/`：23 首社区原声集（甘茶/TAM/魔王魂/龍的交響楽）+ 8 条 OtoLogic 音效，随仓库分发。
- 曲目来源、许可与情绪覆盖一览见 [素材资料·音频素材](ASSETS.md)。

## 新作品制作入口

1. 先读 [创作者工作流](CREATOR_WORKFLOW.md)（章节 → 场景 → 镜头卡 → 预览）。
2. 需要立绘/图片时遵守 [角色立绘规范](SPRITE_ASSET_STANDARD.md)。
3. 长篇或小说改编见 [长篇创作与小说导入](LONG_STORY_WORKFLOW.md)；配音工作流见 [角色声音库与自动配音](VOICE_WORKFLOW.md)。
4. 官方作品的追加安装使用 `--check` 预检 + `--apply` 显式应用，不覆盖私人副本；操作前备份数据库。
