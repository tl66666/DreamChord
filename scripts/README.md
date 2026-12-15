# scripts 目录索引

本目录存放素材生成、打包、环境诊断和质量校验脚本。多数脚本已注册为根目录 `package.json` 的 `pnpm` 命令，优先使用命令入口而不是直接调用文件。

## 环境与工作区

| 脚本 | 用途 |
|---|---|
| `doctor.ps1` | 环境自检（Node、pnpm、端口、数据库） |
| `ensure-environment.ps1` | 启动前环境准备 |
| `backup-local-database.ps1` | 本地 SQLite 数据库备份 |
| `workspace-readiness.test.mjs` | 工作区就绪检查（`pnpm test:readiness`，校验核心文档与展示页） |
| `check-presentation-assets.mjs` | 展示资产检查（`pnpm test:presentation`） |

## 声音引擎与配音

| 脚本 | 用途 |
|---|---|
| `setup-gpt-sovits.ps1` | 安装 GPT-SoVITS（`pnpm voice:setup`，`-Device CPU` 可选） |
| `configure-gpt-sovits-pro.ps1` | ProPlus 权重配置（`pnpm voice:pro:configure`） |
| `setup-cosyvoice.ps1`、`cosyvoice-*.mjs` | CosyVoice3 安装、运行时配置与冒烟测试 |
| `setup-qwen-cast.ps1`、`generate-qwen-cast.py` | Qwen3-TTS 预置合成参考音色 |
| `setup-voice-translation.ps1`、`local-voice-translate.py`、`download-voice-translation.py` | 台词翻译管线 |
| `voice-runtime-config.mjs`、`cosyvoice-runtime-config.mjs` 及对应 `.test.mjs` | 运行时配置与清单校验（`pnpm test:voice-runtime`） |
| `bilingual-voice-smoke.mjs`、`compare-japanese-*.mjs`、`review-bilingual-audio.py` | 中日双语配音抽查与对比 |

## 起始素材生成

| 脚本 | 用途 |
|---|---|
| `generate-starter-voices.ps1/.py` | 内置起始音色生成（`pnpm voice:starter:generate`） |
| `generate-starter-music.mjs` | 起始音乐生成（`pnpm music:starter:generate`） |
| `starter-voice-manifest.test.mjs`、`starter-music-manifest.test.mjs` | 清单校验 |

## 《夏日来信与未完之画》（paint）

- 生成：`generate-paint-dialogue.py`、`generate-paint-references.py`、`generate-paint-npc-references.py`、`render-paint-qwen.py`
- 准备与导出：`prepare-paint-chapter-*.mjs`、`export-paint-script.mjs`、`export-paint-chapter-*.mjs`、`install-paint-chapter-five-preview.mjs`、`paint-chapter-five-preview.mjs`、`verify-paint-chapter-three.mjs`。构建 story-domain 后，`node scripts/export-paint-later-reading.mjs` 按当前图谱导出第五、六章两条路线的中文阅读稿；加 `--check` 只比较现有文件，不写入。
- 打包：`package-paint-art.mjs`、`package-paint-chapter-art.mjs`、`package-paint-chapter-three/four-art.mjs`、`package-paint-world-art.mjs`、`package-paint-audio.mjs`、`package-paint-music-sfx.mjs`、`package-paint-book-music.mjs`
- 审查：`review-paint-dialogue.py`
- 校验：`paint-prologue-pack.test.mjs`、`paint-chapter-one/two/three/four/five/six-pack.test.mjs`、`paint-music-sfx.test.mjs`、`paint-book-music.test.mjs`（统一入口 `pnpm test:paint`）

## 《明日列车与未完的谢幕》（curtain-call）

- 生成：`generate-curtain-dialogue.py`、`generate-curtain-references.py`
- 导出/打包：`export-curtain-script.mjs`、`package-curtain-art.mjs`、`package-curtain-audio.mjs`
- 审查：`review-curtain-dialogue.py`；校验：`curtain-call-pack.test.mjs`（`pnpm test:curtain`）

## 《第七排，空座》（seventh-row）

- 生成/打包：`generate-seventh-row.py`、`package-seventh-row.mjs`
- 审查：`review-seventh-row.py`；校验：`seventh-row-pack.test.mjs`（`pnpm test:cinema`）

## 曲库与社区素材包

| 脚本 | 用途 |
|---|---|
| `install-official-soundtrack.ps1` | TERNOX 配乐安装（`pnpm music:official:install`） |
| `extend-official-soundtrack.py`、`analyze-soundtrack.py` | 曲库扩展与音频分析 |
| `community-pack-manifest.test.mjs`、`dialogue-pack-manifest.test.mjs`、`official-soundtrack-manifest.test.mjs` | 各素材包清单与哈希校验 |

各作品材料与素材包的完整位置见 [作品与素材总索引](../docs/PRODUCTIONS.md)。
