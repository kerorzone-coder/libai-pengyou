// 阶段 1.5 诗词馆口径试算：直接跑 common/libai_poems.ts 的出口，不在脚本里重抄一遍扫描逻辑。
// 跑法：node tools/_probe_poems.mjs
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve, sep } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ESBUILD = process.env.LIBAI_ESBUILD
	|| 'C:/Users/Administrator/Desktop/HBuilderX/plugins/uniapp-cli-vite/node_modules/@esbuild/win32-x64/esbuild.exe'
const fwd = (p) => p.split(sep).join('/')
const MODULES = ['libai_schema', 'libai_annotations', 'libai_evidence', 'libai_events', 'libai_map_state',
	'libai_friends_data', 'libai_friends_journey', 'libai_friend_cards', 'libai_trajectory_data',
	'libai_relations', 'libai_net_geom', 'libai_saved', 'libai_poems']

const dir = join(tmpdir(), 'libai_probe_poems_' + process.pid)
mkdirSync(dir, { recursive: true })
writeFileSync(join(dir, 'vue_stub.js'), 'export function ref(v){return {value:v}}\n')
writeFileSync(join(dir, 'entry.ts'),
	MODULES.map((m, i) => `export * as M${i} from '${fwd(join(ROOT, 'common', m))}'`).join('\n') + '\n')
const bundle = join(dir, 'bundle.mjs')
execFileSync(ESBUILD, [join(dir, 'entry.ts'), '--bundle', '--format=esm', '--platform=node',
	'--alias:vue=' + fwd(join(dir, 'vue_stub.js')), '--outfile=' + bundle, '--log-level=error'], { stdio: 'inherit' })
const M = await import(pathToFileURL(bundle).href)
const PM = M.M12, SD = M.M11

let fail = 0
const assert = (ok, msg) => { if (!ok) { fail++; console.log('  !! 断言失败：' + msg) } }

const c = PM.poemCatalog()
console.log('诗目行数 =', c.length, '| mention 条数 =', PM.mentionTotal())
console.log('\n【数据口径行】')
for (const l of PM.censusLines()) console.log('  ' + l.label + '：' + l.value)

console.log('\n【分层明细】')
const n = PM.tierCounts()
const bucket = (t) => c.filter((r) => r.tier === t)
for (const t of [PM.TIER_FULL, PM.TIER_EXCERPT, PM.TIER_TITLE_ONLY]) {
	const rows = bucket(t)
	console.log(`  ${PM.tierLabel(t)} ${rows.length}：${rows.map((r) => r.title).join(' / ')}`)
	const declared = t === PM.TIER_FULL ? n.full : (t === PM.TIER_EXCERPT ? n.excerpt : n.titleOnly)
	assert(rows.length === declared, PM.tierLabel(t) + ' 实数与 tierCounts() 不符')
}
assert(n.total === c.length, '三层相加不等于总行数')

console.log('\n【分类 chips】')
let chipSum = 0
for (const ch of PM.categoryChips()) {
	const num = parseInt(ch.count.slice(1, -1), 10)
	if (ch.key !== 'all') chipSum += num
	console.log('  ' + ch.label + ch.count)
}
assert(chipSum === c.length, '分类 chips（不含全部）合计不等于行数——有行的分类 key 不在 chips 里')

console.log('\n【层级 chips】')
let tSum = 0
for (const ch of PM.tierChips()) {
	const num = parseInt(ch.count.slice(1, -1), 10)
	if (ch.key !== 'all') tSum += num
	console.log('  ' + ch.label + ch.count)
}
assert(tSum === c.length, '层级 chips 合计不等于行数')

console.log('\n【作者来源】')
const byFrom = (f) => c.filter((r) => r.authorFrom === f)
console.log('  数据署名', byFrom('data').length, '| 编辑归位', byFrom('edit').length, '| 作者待考', byFrom('none').length)
assert(byFrom('data').length + byFrom('edit').length + byFrom('none').length === c.length, '作者来源三档加起来不等于总行数')
console.log('  待考清单：', byFrom('none').map((r) => r.title).join(' / '))
for (const r of c) assert(r.authorShown.length > 0, '存在作者显示为空串的行：' + r.title)
for (const r of byFrom('none')) assert(r.authorKey.length === 0, r.title + ' 作者待考却还挂着 key')

console.log('\n【校验出口】')
console.log('  冲突 =', JSON.stringify(PM.poemConflicts()))
console.log('  未归位 =', PM.poemUneditedTitles())
console.log('  非法分类 key =', PM.invalidCategoryKeys())
console.log('  非法专题 key =', PM.invalidThemeKeys())
console.log('  归位表重复题名 =', PM.duplicateEditTitles())
console.log('  归位表鬼条目 =', PM.phantomEditTitles())
console.log('  归位表查无此人 =', PM.unknownEditAuthorKeys())
assert(PM.invalidCategoryKeys().length === 0, '归位表用了不存在的分类 key')
assert(PM.invalidThemeKeys().length === 0, '归位表用了不存在的专题')
assert(PM.duplicateEditTitles().length === 0, '归位表题名重复')
assert(PM.phantomEditTitles().length === 0, '归位表写了扫描找不到的鬼题名')
assert(PM.unknownEditAuthorKeys().length === 0, '归位表作者 key 查无此人')

console.log('\n【年份与排序】')
const pendingYear = c.filter((r) => r.yearShown.indexOf('待考') >= 0)
console.log('  系年待考行数 =', pendingYear.length)
console.log('  排序前 8：', c.slice(0, 8).map((r) => r.title + '(' + r.yearShown + ')').join(' / '))
console.log('  排序后 8：', c.slice(-8).map((r) => r.title + '(' + r.yearShown + ')').join(' / '))
let prev = -1
for (const r of c) {
	const rank = r.tier === PM.TIER_FULL ? 0 : (r.tier === PM.TIER_EXCERPT ? 1 : 2)
	assert(rank >= prev, '分层排序被打断：' + r.title)
	prev = rank
}
for (const r of c) assert(r.tier !== PM.TIER_FULL || r.lineCount > 1 || r.lines.length === 1, r.title + ' 全文却没有正文')
for (const r of bucket(PM.TIER_TITLE_ONLY)) assert(r.lineCount === 0, r.title + ' 存目却有正文')

console.log('\n【搜索断言】')
const probe = (q) => {
	const hits = PM.searchPoems(q, 'all', 'all')
	console.log(`  "${q}" → ${hits.length} 条：${hits.map((r) => r.title).join(' / ')}`)
	return hits
}
assert(probe('桃花潭').some((r) => r.title === '赠汪伦'), '「桃花潭」没命中《赠汪伦》')
assert(probe('汪伦').some((r) => r.title === '赠汪伦'), '按人名「汪伦」搜不到《赠汪伦》')
assert(probe('杜甫').length > 0, '按作者「杜甫」搜不到')
assert(probe('敬亭山').length > 0, '按意象「敬亭山」搜不到')
assert(probe('zzzz').length === 0, '乱码不该命中')
const catPart = PM.searchPoems('', 'parting', 'all')
assert(catPart.every((r) => r.categoryKey === 'parting'), '分类筛选漏网')
const tierTitle = PM.searchPoems('', 'all', PM.TIER_TITLE_ONLY)
assert(tierTitle.every((r) => r.tier === PM.TIER_TITLE_ONLY), '层级筛选漏网')
console.log('  筛选：送别赠友', catPart.length, '条 | 仅存目', tierTitle.length, '条')

console.log('\n【逐句阅读 + 英译整段】')
const zw = PM.poemByTitle('赠汪伦')
if (zw != null) {
	for (const p of PM.poemLinePairs(zw)) console.log('  ' + (p.idx + 1) + '. ' + p.text)
	assert(PM.poemLinePairs(zw).length === zw.lines.length, '逐句对不上行数')
	console.log('  英译段（' + zw.linesEn.length + ' 行，与中文 ' + zw.lines.length + ' 行不成比例时不逐句配对）')
	for (const e of zw.linesEn) console.log('    · ' + e)
}
// 空行必须已被 dropBlank 去掉：本集用空串当分首分隔符，逐句阅读不能给它编号
for (const r of PM.poemCatalog()) {
	if (r.lines.some((x) => x.length === 0)) assert(false, '《' + r.title + '》中文正文里还剩空行')
	if (r.linesEn.some((x) => x.length === 0)) assert(false, '《' + r.title + '》英译段里还剩空行')
}
console.log('  空行检查：全文 ' + PM.tierCounts().full + ' 首，中文/英译段空行 0 处（dropBlank 生效）')
const qp = PM.poemByTitle('清平调三首')
if (qp != null) {
	const raw = M.M5.FRIEND_POEMS['清平调三首'].content
	const rawBlank = raw.filter((x) => String(x).trim().length === 0).length
	const rawEn = M.M5.FRIEND_POEMS['清平调三首'].contentEn
	const rawEnBlank = rawEn.filter((x) => String(x).trim().length === 0).length
	console.log('  《清平调三首》本集存 中文 ' + raw.length + ' 项（空串 ' + rawBlank + '）/ 英译 ' + rawEn.length + ' 项（空串 ' + rawEnBlank + '）')
	console.log('  逐句阅读给 ' + qp.lineCount + ' 行，英译区块给 ' + qp.linesEn.length + ' 行——数字相等也别被骗：'
		+ '中文这边是「其一/其二/其三」三个小题+六句诗，英译那边是四句其一、一句「…」略过其二、四句其三，行行对不上，所以整段读')
	for (const p of PM.poemLinePairs(qp)) console.log('    ' + (p.idx + 1) + '. ' + p.text)
	assert(qp.lineCount === raw.length - rawBlank, '清平调三首 逐句行数 ≠ 原表去掉分首空串后的行数')
	assert(qp.linesEn.length === rawEn.length - rawEnBlank, '清平调三首 英译行数 ≠ 原表 contentEn 去掉空串后的行数')
}
for (const t of ['蜀道难', '峨眉山月歌', '送魏万之京', '临路歌']) {
	const r = PM.poemByTitle(t)
	if (r == null) { console.log('  （总表里没有 ' + t + '）'); continue }
	console.log(`  ${t}｜${PM.tierLabel(r.tier)}｜${r.lineCount} 句｜作者 ${r.authorShown}（${r.authorFrom}）｜${r.yearShown}｜证据 ${r.evidenceShown}｜出处时间「${r.timeContext}」`)
	for (const s of r.sources) console.log('    出处[' + s.kind + '] ' + s.label + (s.line.length > 0 ? ' ▸ ' + s.line.slice(0, 24) : ''))
}

console.log('\n【存目空态推荐位】')
const sample = bucket(PM.TIER_TITLE_ONLY)[0]
if (sample != null) {
	console.log('  样本：', sample.title, '|', sample.tierNote)
	const recs = PM.relatedPoems(sample, 5)
	for (const r of recs) console.log('    推荐：', r.title, PM.tierLabel(r.tier), r.authorShown, r.categoryZh)
	assert(recs.length > 0, '存目条目没有推荐位，页面会显示空白')
	assert(recs.every((r) => r.title !== sample.title), '推荐位里混进了自己')
	assert(recs.every((r) => r.tier !== PM.TIER_TITLE_ONLY), '推荐位给了同样读不到的存目')
}
console.log('  精选位（先读这些）：', PM.featuredPoems(6).map((r) => r.title).join(' / '))

console.log('\n【收藏页联动】')
console.log('  poemInCatalog(赠汪伦) =', PM.poemInCatalog('赠汪伦'))
console.log('  poemInCatalog(不存在的诗) =', PM.poemInCatalog('不存在的诗'))
for (const t of ['春望', '北征', '黄四娘家花']) {
	const rs = SD.resolveSavedItem('poem', t, 0)
	console.log(`  resolveSavedItem(poem, ${t}) = stale:${rs.stale} linkable:${rs.linkable} no:${rs.no} meta:${rs.meta}`)
}

// ── 反向注入：证明 §十四 的每条闸真会拒坏输入，而不是摆设 ────────
// 每条跑完按原字节还原（跑前记 sha1，还原后再比一次），与 _probe_saved.mjs 同一套做法。
const probes = [
	{
		name: 'P1 dropBlank 失效，分首空串被当成一句排进逐句阅读（期望 J6）',
		file: 'common/libai_poems.ts',
		hay: '\t\tif (t.length > 0) out.push(t)',
		needle: '\t\tout.push(t)'
	},
	{
		name: 'P2 「全部」chip 的色点改回朱砂红，和「思乡怀人」撞色（期望 J3）',
		file: 'common/libai_poems.ts',
		hay: "export const CHIP_ALL_FIGURE = '#4a4238'",
		needle: "export const CHIP_ALL_FIGURE = '#8c3224'"
	},
	{
		name: 'P3 系年待考的行被塞了一个真年份去排序（期望 J4）',
		file: 'common/libai_poems.ts',
		hay: '\tif (precision === TP_UNKNOWN) return 9999',
		needle: '\tif (precision === TP_UNKNOWN) return 742'
	},
	{
		name: 'P4 诗句从搜索范围里摘掉（期望 J5）',
		file: 'common/libai_poems.ts',
		hay: '\tfor (let i = 0; i < row.lines.length; i++) h = h + row.lines[i]',
		needle: '\tfor (let i = 0; i < 0; i++) h = h + row.lines[i]'
	},
	{
		name: 'P5 查询词不做归一化，首尾空格改变命中数（期望 J5）',
		file: 'common/libai_poems.ts',
		hay: '\tconst needle = normalize(q)',
		needle: '\tconst needle = q'
	},
	{
		name: 'P6 存目空态的推荐位允许推存目，点进去还是空态（期望 J6）',
		file: 'common/libai_poems.ts',
		hay: '\t\t\tif (x.title === row.title || x.tier === TIER_TITLE_ONLY) continue',
		needle: '\t\t\tif (x.title === row.title) continue'
	},
	{
		name: 'P7 存目口径文案改成含糊的「不补句子」，没说不给编（期望 J6）',
		file: 'common/libai_poems.ts',
		hay: "'这一条只有题名和出处，本文尚未校入，页面不给它编任何句子。'",
		needle: "'这一条只有题名和出处。'"
	},
	{
		name: 'P8 列表页塞进一张底图，破 i164 无底图版式与 P6 分包不新增图片（期望 J7）',
		file: 'friends/pages/poems.uvue',
		hay: '<text class="empty-title">这一筛没有命中</text>',
		needle: '<image src="/static/logo.png" /><text class="empty-title">这一筛没有命中</text>'
	},
	{
		name: 'P9 收藏页把诗词弹层又加回来，全文出现两处阅读器（期望 J7）',
		file: 'friends/pages/saved.uvue',
		hay: '\t\t<!-- 诗词不再在本页内弹层',
		needle: '\t\t<text class="x">{{ selectedPoem }}</text>\n\t\t<!-- 诗词不再在本页内弹层'
	},
	{
		name: 'P10 朋友圈页把第二套阅读器加回来（旧版 friends 弹层的形状），J7 现在扫全部分包页（期望 J7）',
		file: 'friends/pages/friends.uvue',
		hay: '<scroll-view class="go-scroll" scroll-x="true" show-scrollbar="false">',
		needle: '<view class="modal-mask" v-if="selectedPoem"><text>{{ selectedPoem.titleZh }}</text></view>\n\t\t<scroll-view class="go-scroll" scroll-x="true" show-scrollbar="false">'
	},
	{
		name: 'P11 入口横滚条被换回普通 view，窄屏又会被切掉（期望 J7）',
		file: 'friends/pages/friends.uvue',
		hay: '<scroll-view class="go-scroll" scroll-x="true" show-scrollbar="false">',
		needle: '<view class="go-scroll">'
	},
	{
		name: 'P12 收藏页的入口 pill 样式块改名，入口与视图 tab 又长得一样（期望 J7）',
		file: 'friends/pages/saved.uvue',
		hay: '.go-pill {',
		needle: '.goPillRenamed {'
	},
	{
		name: 'P13 朋友圈页又往静态分段条里塞第 3 枚 tab（就是这次「找不到入口」的形状，期望 J7）',
		file: 'friends/pages/friends.uvue',
		hay: '<text class="nav-title">李白的朋友圈</text>',
		needle: '<text class="nav-title">李白的朋友圈</text><view class="tab-pill"><text class="tab-pill-text">第三枚</text></view>'
	},
	// P14–P18：首页入口（任务 #61，用户解禁「首页暂时不做改动」之后新增的三条 J7 断言 + 一条 H8 豁免）
	{
		name: 'P14 首页入口的首数写成字面 74，和诗词馆页头不再是同一个数（期望 J7）',
		file: 'pages/index/index.uvue',
		hay: '<text class="tool-text">📜 诗词馆 {{ poemTotal }} 首</text>',
		needle: '<text class="tool-text">📜 诗词馆 74 首</text>'
	},
	{
		name: 'P15 首页 poemTotal 改成手填常量，不再读总表（期望 J7）',
		file: 'pages/index/index.uvue',
		hay: 'const poemTotal = computed((): number => poemCatalog().length)',
		needle: 'const poemTotal = computed((): number => 74)'
	},
	{
		name: 'P16 首页入口 pill 挂错了函数，点了没反应（期望 J7）',
		file: 'pages/index/index.uvue',
		hay: '<view class="tool-pill" @click="goToPoems">',
		needle: '<view class="tool-pill" @click="goToFriends">'
	},
	{
		name: 'P17 首页顶栏横滚条退回普通 view，第 7 枚 pill 会被切掉（期望 J7）',
		file: 'pages/index/index.uvue',
		hay: '<scroll-view class="brand-tools-scroll" scroll-x="true" enable-flex="true">',
		needle: '<view class="brand-tools-scroll">'
	},
	{
		name: 'P18 首页纪事那一格改了绑法，H8 的「字符串年份」豁免锚点漂了（期望 H8）',
		file: 'pages/index/index.uvue',
		hay: 'year: sc.year,',
		needle: 'year: sc.yearExact,'
	}
]

function runGate() {
	try {
		const o = execFileSync('node', ['tools/check_data.mjs'], { cwd: ROOT, encoding: 'utf8' })
		return { code: 0, out: o }
	} catch (e) {
		return { code: e.status === undefined ? -1 : e.status, out: (e.stdout || '') + (e.stderr || '') }
	}
}
const hardLines = (s) => s.split(/\r?\n/).filter((l) => /^\s+✗/.test(l))
const sha = (b) => createHash('sha1').update(b).digest('hex')

console.log('\n【反向注入】')
for (const pr of probes) {
	const path = resolve(ROOT, pr.file)
	const orig = readFileSync(path)
	const before = sha(orig)
	const text = orig.toString('utf8')
	if (!text.includes(pr.hay)) { assert(false, pr.name + ' 的锚点没找到，探针根本没跑'); console.log('  SKIP ' + pr.name); continue }
	writeFileSync(path, text.replace(pr.hay, pr.needle))
	const r = runGate()
	const hit = hardLines(r.out)
	console.log('  ' + pr.name)
	console.log('    退出码 ' + r.code + '（期望 1）· 硬错 ' + hit.length + ' 条')
	for (const l of hit.slice(0, 2)) console.log('      ' + l.trim())
	assert(r.code === 1, pr.name + ' 之后门禁仍然 exit 0 —— 这条闸是摆设')
	assert(hit.length > 0, pr.name + ' 退出码 1 却没打印 ✗ 行')
	writeFileSync(path, orig)
	const restored = sha(readFileSync(path)) === before
	assert(restored, pr.name + ' 没能按原字节还原，文件已被探针改坏')
	console.log('    还原 ' + (restored ? 'ok' : 'FAILED') + '  ' + before.slice(0, 12))
}
{
	const r = runGate()
	console.log('  全部探针跑完复跑一次门禁：退出码 ' + r.code + '（期望 0）')
	assert(r.code === 0, '探针还原后门禁仍不干净，说明有文件没还原回去')
}

rmSync(dir, { recursive: true, force: true })
writeFileSync(join(ROOT, 'tools', '_poem_dump.json'), JSON.stringify(c.map((r) => ({
	t: r.title, tier: r.tier, a: r.authorShown, af: r.authorFrom, cat: r.categoryKey,
	year: r.yearShown, no: r.no, lines: r.lineCount, srcs: r.sources.map((s) => s.kind),
	ev: r.evidenceShown, rel: r.relatedNames
})), null, 0))
console.log('\ndump 写入 tools/_poem_dump.json，共', c.length, '行')
console.log(fail === 0 ? '全部断言通过。' : '失败 ' + fail + ' 条。')
process.exit(fail === 0 ? 0 : 1)
