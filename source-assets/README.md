# source-assets 源素材说明

本目录存放官方作品的**源素材**：原图、设定源与生成记录。只进不改——修改应产生新文件，下游产物由 `scripts/` 脚本重新生成。运行时使用的文件不在这里，见 `apps/web/public/assets/` 与 `assets/` 素材包。

## 目录说明

| 目录 | 内容 | 所属作品 |
|---|---|---|
| `paint-prologue/` | 序章原画与叙事图 | 《夏日来信与未完之画》 |
| `paint-chapter-one/` … `paint-chapter-six/` | 第一至第六章原画与叙事图 | 同上 |
| `paint-world/` | 镇子与 NPC 档案肖像（原始 PNG、提示词与 SHA 见目录内 provenance 记录） | 同上（播放器"镇子与人物"） |
| `generated-transparent-sprites/` | 官方示例角色透明立绘（诗织、美亚、莲、雪等） | 内置官方示例 |
| `white-bg-originals/` | 官方示例角色白底原图（抠图前的原始来源，按 [角色立绘规范](../docs/SPRITE_ASSET_STANDARD.md) 先白底后抠图） | 内置官方示例 |
| `archive/` | 历史修复过程存档：`nose-dot-before-fix/`（鼻点修正前）、`sora-transparent-before-fix/`（透明化修正前）。仅留档追溯，不被任何构建引用 | 历史存档 |

## 相关约定

- 立绘必须先白底生成再抠图；背景与插画不需要抠图。规范见 [角色立绘规范](../docs/SPRITE_ASSET_STANDARD.md)。
- 每部作品的完整材料索引（配音包、音乐、脚本、命令）见 [作品与素材总索引](../docs/PRODUCTIONS.md)。
- 新增源素材时按作品新建目录，文件名使用英文小写连字符，并在作品对应的 `docs/story/` 制作记录中登记来源。
