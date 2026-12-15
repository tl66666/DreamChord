import { readFile, writeFile } from 'node:fs/promises'
import { PAINT_CHAPTER_FIVE, PAINT_CHAPTER_SIX } from '../packages/story-domain/dist/index.js'

// Render complete paths from the actual graph; do not replace or combine the
// two branches when they merge. Each document intentionally repeats shared text.
function render(definition) {
  const { nodes, edges } = definition.graph
  const targets = new Set(edges.map(edge => edge.target))
  const starts = nodes.filter(node => !targets.has(node.id))
  if (starts.length !== 1) throw Error(`${definition.chapterTitle}: expected one start`)
  const nodeMap = new Map(nodes.map(node => [node.id, node]))
  const choiceNodes = nodes.filter(node => node.type === 'choice')
  if (choiceNodes.length !== 1 || choiceNodes[0].data.choices?.length !== 2) throw Error(`${definition.chapterTitle}: unexpected choice structure`)
  const lines = [`# ${definition.chapterTitle} · 中文阅读稿`, '', '> 由当前故事图谱生成。两条路线各自从章首到章末，合流后的内容会重复；本稿是阅读与核对辅助，正式演出、日文和音轨以源码及目标作品版本为准。', '']
  for (const index of [0, 1]) {
    const seen = new Set()
    let id = starts[0].id, group = ''
    lines.push(`## 路线 ${index === 0 ? 'A' : 'B'}：${choiceNodes[0].data.choices[index]}`, '')
    while (id) {
      if (seen.has(id)) throw Error(`${definition.chapterTitle}: cycle at ${id}`)
      seen.add(id)
      const node = nodeMap.get(id)
      if (!node) throw Error(`Missing node ${id}`)
      if (node.type === 'dialogue' || node.type === 'subtitle') {
        const title = node.data.sceneTitle
        if (title && group !== node.data.sceneGroupId) { group = node.data.sceneGroupId; lines.push(`### ${title}`, '') }
        const text = String(node.data.text || '')
        lines.push(node.type === 'dialogue' ? `**${node.data.role}**：「${text}」` : text, '')
      }
      if (node.type === 'choice') lines.push(`**选择：${node.data.choices[index]}**`, '')
      const outgoing = edges.filter(edge => edge.source === id)
      const next = node.type === 'choice' ? outgoing.find(edge => edge.sourceHandle === `choice-${index}`) : outgoing[0]
      if (node.type === 'choice' && !next) throw Error(`Missing choice route ${index}`)
      if (node.type !== 'choice' && outgoing.length > 1) throw Error(`Unexpected route at ${id}`)
      id = next?.target
    }
    lines.push('---', '')
  }
  return lines.join('\n')
}
const entries = [
  [PAINT_CHAPTER_FIVE, 'docs/story/paint/reading-chapter-five.zh.md'],
  [PAINT_CHAPTER_SIX, 'docs/story/paint/reading-chapter-six.zh.md'],
]
const check = process.argv.includes('--check')
if (process.argv.slice(2).some(arg => arg !== '--check')) throw Error('Usage: node scripts/export-paint-later-reading.mjs [--check]')
for (const [definition, file] of entries) {
  const expected = render(definition)
  if (check) {
    if ((await readFile(file, 'utf8')).replaceAll('\r\n', '\n') !== expected) throw Error(`${file} does not match the current graph`)
  } else await writeFile(file, expected)
  console.log(`${check ? 'Verified' : 'Wrote'} ${file}`)
}
