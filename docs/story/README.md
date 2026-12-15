# 故事创作与接手索引

更新于 2026-12-15。这里为后续作者与 AI 记录故事目前演到哪里，以及继续写时需要保护什么；涉及结局和悬念，包含剧透。

| 作品 | 作品状态 | 创作档案 | 正式图谱 |
| --- | --- | --- | --- |
| 《夏日来信与未完之画》 | 序章至第六章，连载未完 | [主线圣经与后续设计](paint/STORY_BIBLE.md) | [序章](../../packages/story-domain/src/paintPrologue.ts)、[第一章](../../packages/story-domain/src/paintChapterOne.ts)至[第六章](../../packages/story-domain/src/paintChapterSix.ts) |
| 《明日列车与未完的谢幕》 | 短篇，两条既有结局 | [短篇与示例档案](OTHER_STORIES_BIBLE.md#明日列车与未完的谢幕) | [curtainCallDemo.ts](../../packages/story-domain/src/curtainCallDemo.ts) |
| 《放映结束后的七秒》 | 历史短篇，两条既有结局 | [短篇与示例档案](OTHER_STORIES_BIBLE.md#放映结束后的七秒) | [seventhRowDemo.ts](../../packages/story-domain/src/seventhRowDemo.ts) |
| 《未写完的我们，仍在纸上》 | 内置演示，三个独立尾声 | [短篇与示例档案](OTHER_STORIES_BIBLE.md#未写完的我们仍在纸上) | [officialDemo.ts](../../packages/story-domain/src/officialDemo.ts) |

作品与素材位置、脚本和命令见[作品与素材总索引](../PRODUCTIONS.md)。曲库是跨作品资产，不是第五部故事。

第五、第六章现有按图谱生成的完整中文阅读稿：[第五章](paint/reading-chapter-five.zh.md)、[第六章](paint/reading-chapter-six.zh.md)。各稿将两条路线分别从章首排到章末，因此合流后的内容会重复；刷新方法见[脚本索引](../../scripts/README.md)。

## 先判断资料的状态

- **已演出**：以当前领域源码中的图谱、对白和旁白为核对依据。已部署数据库可能尚未安装最新章，用户私人副本也可能自主改写；不能假定它们与仓库一致。
- **制作意图**：解释为什么这样写，可指导取舍，但不会自动证明角色已经知道某事。
- **未决**：既有线索容许多个解释，除非新章把证据和人物行动写出来，不要自行宣布答案。
- **后续提案**：供下一轮创作使用，可以调整；没有进入正式图谱，不属于已发生事件。
- **历史稿与旧名**：[早期主案](../superpowers/specs/2026-11-02-paint-story-design.md)、`paint/00-prologue.md` 至 `paint/04-chapter-four.md`、`paint/05-letter-draft.zh.md` 和部分旧交接是当时的资料。它们可能保留《请让这幅画老去》、旧章节名、旧章数及未采用的计划；`05-letter-draft.zh.md` 是第五章试玩草稿，不是正式第五章逐字稿。不要为统一名称而改动冻结发布快照。

序章源文本的末尾仍有旧名，当前播放器在显示层兼容替换为新名；[paintNarration.ts](../../packages/story-domain/src/paintNarration.ts) 与 [VisualNovelPlayer.tsx](../../apps/web/src/player/VisualNovelPlayer.tsx) 可核对这一差异。要导出阅读稿或修改播放器之外的展示时，需检查旧名是否泄露；不能把历史命名视为现行标题。

## 接手与更新步骤

1. 先确认要修改的是哪个项目、哪个版本及作者归属，读对应故事档案、现行图谱、相关章节交接和素材清单。数据库中的章节数和版本需要实际查询，不能从文档推断。
2. 把新构想写进档案的「提案」区，说明触发事件、人物选择、代价、两个分支的差异和汇合条件。已发表内容若要调整，先设计冻结基线、备份、预检与防覆盖方案。
3. 检查剧情图路径、时间线、出场与退场、台词及翻译、配音文本指纹、背景和许可；已有图像及声音素材不覆盖，缺少画面时再按剧情需要制作。
4. 更新 README、作品详情页与对应制作记录，说明现状和未完成验收；自动化测试不代表剧情已由读者体验，也不代表日语配音通过人工听审。
5. 新章节正式进入图谱后，将确定发生的内容从「提案」转为「已演出」，保留节点与来源，并记录仍未回答的问题。私人副本和用户自行创建的第三结局不自动变成官方正史。

仓库文档为人和编码 Agent 提供持久入口；它不会自动灌入所有用户项目的 Story Bible 或所有模型上下文。通过应用内创作 Agent 续写时，应把相关摘要与来源显式带入当前作品，再按现有审阅与应用流程处理。
