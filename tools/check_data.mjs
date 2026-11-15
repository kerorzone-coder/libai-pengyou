// 数据自检 · 阶段 0.6
//
// 跑法（只依赖 HBuilderX 自带的 esbuild，不装任何 npm 包）：
//   node tools/check_data.mjs
// 换 esbuild 路径：set LIBAI_ESBUILD=<esbuild.exe> && node tools/check_data.mjs
//
// 口径先说清，否则数字没意义：
// · 本脚本只读 common/*.ts 的生成数据与注记/事件/史料三张表，不写业务文件，报告落到 docs/数据自检报告.txt。
// · 分「硬错」和「口径统计」两类。硬错 = 结构上自相矛盾（死链、幽灵引用、两套坐标打架），必须修；
//   口径统计 = 内容还没考订到位（地名缺点位、年份缺精度），是进度而不是故障。
// · 退出码：有硬错返回 1，只有口径统计返回 0。判「过没过」看退出码，不看条数。

import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync, rmSync, existsSync, statSync, readdirSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve, sep } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ESBUILD = process.env.LIBAI_ESBUILD
	|| 'C:/Users/Administrator/Desktop/HBuilderX/plugins/uniapp-cli-vite/node_modules/@esbuild/win32-x64/esbuild.exe'
const fwd = (p) => p.split(sep).join('/')

const MODULES = [
	'libai_schema', 'libai_annotations', 'libai_evidence', 'libai_events', 'libai_map_state',
	'libai_friends_data', 'libai_friends_journey', 'libai_friend_cards', 'libai_trajectory_data',
	'libai_relations', 'libai_net_geom', 'libai_saved', 'libai_poems'
]

async function loadBundle() {
	if (!existsSync(ESBUILD)) {
		console.error('找不到 esbuild：' + ESBUILD)
		console.error('装了 HBuilderX 就有；否则 set LIBAI_ESBUILD=<esbuild.exe 路径> 再跑。')
		process.exit(2)
	}
	const dir = join(tmpdir(), 'libai_check_' + process.pid)
	mkdirSync(dir, { recursive: true })
	// map_state 顶部 import 了 vue 的 ref，脚本里没有 vue，打个桩顶掉（只测数据，不测响应式）
	writeFileSync(join(dir, 'vue_stub.js'), 'export function ref(v){return {value:v}}\n')
	const entry = MODULES.map((m, i) => 'export * as M' + i + " from '" + fwd(join(ROOT, 'common', m)) + "'").join('\n') + '\n'
	writeFileSync(join(dir, 'entry.ts'), entry)
	const out = join(dir, 'bundle.mjs')
	execFileSync(ESBUILD, [join(dir, 'entry.ts'), '--bundle', '--format=esm', '--platform=node',
		'--alias:vue=' + fwd(join(dir, 'vue_stub.js')), '--outfile=' + out, '--log-level=error'], { stdio: 'inherit' })
	const mod = await import(pathToFileURL(out).href)
	rmSync(dir, { recursive: true, force: true })
	return mod
}

const hard = []
const soft = []
const out = []
const say = (s) => out.push(s)
const head = (s) => { say(''); say('── ' + s + ' ' + '─'.repeat(Math.max(2, 54 - s.length * 2))) }
const err = (id, msg) => hard.push(id + '  ' + msg)
const warn = (id, msg) => soft.push(id + '  ' + msg)

const mod = await loadBundle()
const SC = mod.M0, AN = mod.M1, EV = mod.M2, NT = mod.M3, MS = mod.M4
const FD = mod.M5, FJ = mod.M6, FC = mod.M7, TD = mod.M8
const PM = mod.M12

const LP_ALL = [SC.LP_POINT, SC.LP_CITY, SC.LP_REGION, SC.LP_UNKNOWN]
const CS_ALL = [SC.CS_UNFILLED, SC.CS_DRAFT, SC.CS_PUBLISHED, SC.CS_OFFLINE]
const validLevel = (v) => SC.evidenceMark(v).level === v
const validCS = (v) => CS_ALL.indexOf(v) >= 0
// 精度强弱：宁可写弱，不可写强。事件条目可以比点位索引更保守，反过来就是撒谎。
const LP_RANK = {}
const poemList = Object.keys(FD.FRIEND_POEMS).map((k) => FD.FRIEND_POEMS[k])
const poemTitles = new Set(poemList.map((p) => p.titleZh))
const trajBlob = JSON.stringify(TD.LIBAI_TRAJECTORY)
// 诗有没有本文：FRIEND_POEMS 收了全文，或至少出现在某个场景文本里（只在场景里提了一句的不算全文）
const poemKnown = (t) => poemTitles.has(t) || trajBlob.indexOf(t) >= 0
LP_RANK[SC.LP_UNKNOWN] = 0
LP_RANK[SC.LP_REGION] = 1
LP_RANK[SC.LP_CITY] = 2
LP_RANK[SC.LP_POINT] = 3

// ============ 资产清点 ============
head('资产清点')
const sum = (arr, f) => arr.reduce((a, x) => a + f(x), 0)
const stopsAll = [].concat(...FJ.FRIEND_JOURNEYS.map((j) => j.stops || []))
const census = [
	['阶段 Stage', TD.LIBAI_TRAJECTORY.length],
	['场景 Scene', sum(TD.LIBAI_TRAJECTORY, (s) => s.scenes.length)],
	['纪事 Episode', sum(TD.LIBAI_TRAJECTORY, (s) => sum(s.scenes, (sc) => (sc.episodes ? sc.episodes.length : 0)))],
	['轨迹地点 LIBAI_LOCATIONS', Object.keys(TD.LIBAI_LOCATIONS).length],
	['人物档案 FRIEND_PROFILES', FD.FRIEND_PROFILES.length],
	['交往事件 FRIEND_INTERACTIONS', FD.FRIEND_INTERACTIONS.length],
	['交往诗词 FRIEND_POEMS', Object.keys(FD.FRIEND_POEMS).length],
	['地名索引 FRIEND_PLACE_INDEX', Object.keys(FD.FRIEND_PLACE_INDEX).length],
	['友人行迹 FRIEND_JOURNEYS', FJ.FRIEND_JOURNEYS.length],
	['行迹站点 stops', stopsAll.length],
	['史料的源 HISTORICAL_SOURCES', EV.HISTORICAL_SOURCES.length],
	['史料主张 HISTORICAL_CLAIMS', EV.HISTORICAL_CLAIMS.length],
	['历史事件 HISTORICAL_EVENTS', NT.HISTORICAL_EVENTS.length],
	['实体注记 ANNOTATIONS', AN.ANNOTATIONS.length],
	['点位种子 placeSeeds', MS.placeSeedNames().length],
	['地名别名 placeAliases', MS.placeAliasList().length]
]
for (const [k, v] of census) say('  ' + String(v).padStart(4) + '  ' + k)

// ============ 一、别名表完整性 ============
head('一、地名别名表完整性（硬错）')
say('  口径：别名只做「异写 / 上下级地名 → 已在索引里的标准名」的重定向。'
	+ '四条约束：目标必须查得到；别名自己不能已经是标准名（那是永不执行的死条目）；不能自指；不能重复。')
const seedNames = new Set(MS.placeSeedNames())
const seenAlias = new Set()
for (const a of MS.placeAliasList()) {
	if (a.alias === a.target) err('A1', '别名指向自己：' + a.alias + '（要改精度请走 overrides）')
	if (seenAlias.has(a.alias)) err('A2', '别名重复登记：' + a.alias)
	seenAlias.add(a.alias)
	if (!seedNames.has(a.target)) err('A3', '别名「' + a.alias + '」的目标「' + a.target + '」不在点位索引里')
	if (seedNames.has(a.alias)) err('A4', '别名「' + a.alias + '」本身就是标准名，直接命中即返回，这条永远不会执行')
	if (LP_ALL.indexOf(a.precision) < 0) err('A5', '别名「' + a.alias + '」精度值非法：' + a.precision)
}
say('  别名 ' + MS.placeAliasList().length + ' 条，全部指向已存在的标准名。')

// ============ 二、坐标是否只有一套 ============
head('二、坐标来历一致性（硬错）')
say('  口径：不重算投影公式（重算就要再抄一遍常数，抄错反而全是假警报），只验两条机械事实——'
	+ '①场景锚点必须等于它 locationId 指向的地点坐标；②经度大者 x 必大、纬度大者 y 必小。')
let coordBad = 0
for (const st of TD.LIBAI_TRAJECTORY) {
	for (const sc of st.scenes) {
		const loc = TD.LIBAI_LOCATIONS[sc.locationId]
		if (!loc) { err('C1', '场景 ' + sc.id + ' 的 locationId「' + sc.locationId + '」查不到'); continue }
		if (Math.abs(loc.x - sc.screenX) > 0.05 || Math.abs(loc.y - sc.screenY) > 0.05) {
			coordBad++
			err('C2', '场景 ' + sc.id + '(' + sc.screenX + ',' + sc.screenY + ') 与 ' + loc.name + '(' + loc.x + ',' + loc.y + ') 不一致')
		}
	}
}
say('  ① 场景↔地点坐标不一致：' + coordBad + ' 处')
const locPairs = Object.keys(TD.LIBAI_LOCATIONS).map((k) => {
	const l = TD.LIBAI_LOCATIONS[k]
	return { label: l.name, lng: l.lng, lat: l.lat, x: l.x, y: l.y }
})
let orderBad = 0
for (let i = 0; i < locPairs.length; i++) {
	for (let j = i + 1; j < locPairs.length; j++) {
		const A = locPairs[i], B = locPairs[j]
		if (A.lng < B.lng - 0.01 && A.x > B.x + 0.5) { orderBad++; warn('C3', 'A 在东却偏西：' + A.label + ' / ' + B.label) }
		if (A.lng > B.lng + 0.01 && A.x < B.x - 0.5) { orderBad++; warn('C3', 'A 在东却偏西：' + B.label + ' / ' + A.label) }
		if (A.lat < B.lat - 0.01 && A.y < B.y - 0.5) { orderBad++; warn('C4', 'A 在北却偏北：' + A.label + ' / ' + B.label) }
		if (A.lat > B.lat + 0.01 && A.y > B.y - 0.5 && A.y > B.y + 0.5) { orderBad++; warn('C4', '纬度与 y 反向：' + B.label + ' / ' + A.label) }
	}
}
say('  ② 37 点投影次序异常：' + orderBad + ' 对（0 才说明这些点出自同一套投影）')

// ============ 三、事件表 ============
head('三、事件表结构与落点授权（硬错）')
say('  口径：plottable 是事件方授权，有没有点位由解析层决定，两边都放行才准落精确针；区域级 / 待考不许落点。'
	+ "personKey 只有三种合法取值：档案 key、'libai'（传主本人，朋友圈不含他自己）、空串（查无此人，只显示名字）。")
const evIds = new Set()
const unresolvable = new Set()
for (const e of NT.HISTORICAL_EVENTS) {
	if (evIds.has(e.eventId)) err('E1', '事件编号重复：' + e.eventId)
	evIds.add(e.eventId)
	if (!/^EVT-TANG-\d{4}$/.test(e.eventId)) err('E2', '事件编号不合式：' + e.eventId)
	if (!validCS(e.contentStatus)) err('E3', e.eventId + ' contentStatus 非法：' + e.contentStatus)
	if (e.sourceIds.length === 0) err('E4', e.eventId + '「' + e.title + '」没有任何史料来源')
	if (e.title.length === 0 || e.oneLine.length === 0) err('E5', e.eventId + ' 缺标题或一句话概述')
	for (const sid of e.sourceIds) if (!EV.sourceById(sid)) err('E6', e.eventId + ' 引用了不存在的史料 ' + sid)
	for (const cid of e.claimIds) if (!EV.claimById(cid)) err('E7', e.eventId + ' 引用了不存在的主张 ' + cid)
	if (e.claimIds.length === 0) warn('E8', e.eventId + '「' + e.title + '」有史料无逐条主张，证据链停在实体级')
	if (e.places.length === 0) warn('E9', e.eventId + '「' + e.title + '」没有地点，舆图事件图层挂不上')
	for (const p of e.places) {
		if (NT.EVENT_PLACE_RELATIONS.indexOf(p.relationType) < 0) err('E10', e.eventId + ' 地点关系类型非法：' + p.relationType)
		if (LP_ALL.indexOf(p.locationPrecision) < 0) err('E11', e.eventId + '/' + p.tangName + ' 位置精度非法：' + p.locationPrecision)
		const pt = MS.resolvePlace(p.tangName)
		if (!pt) unresolvable.add(p.tangName)
		if (p.plottable) {
			const ep = MS.eventPlacePoint(p.tangName, true)
			if (!ep) err('E12', e.eventId + ' 授权「' + p.tangName + '」落点，但解析不出点位或只到区域级')
			else if (LP_RANK[p.locationPrecision] > LP_RANK[ep.precision]) err('E13', e.eventId + '/' + p.tangName + ' 条目写 ' + p.locationPrecision + '，索引只支撑 ' + ep.precision + '（精度只许写弱不许写强）')
		}
		if (p.plottable && (p.locationPrecision === SC.LP_REGION || p.locationPrecision === SC.LP_UNKNOWN)) {
			err('E14', e.eventId + '/' + p.tangName + ' 精度只到 ' + p.locationPrecision + '，却授权落点')
		}
		if (p.relationType === SC.EPR_MEMORIAL && p.plottable) warn('E15', e.eventId + '/' + p.tangName + ' 是后世纪念地且允许落点，页面必须用空心标记并注明「非唐代事件发生地」')
	}
	for (const per of e.persons) {
		const tgt = NT.personLinkTarget(per.personKey)
		if (tgt === NT.LINK_TARGET_FRIEND && !FD.friendByKey(per.personKey)) err('E16', e.eventId + ' 人物 key「' + per.personKey + '」(' + per.name + ') 无档案，是死链')
		if (per.name.length === 0) err('E17', e.eventId + ' 有人物链接姓名为空')
		if (!validLevel(per.evidenceLevel)) err('E18', e.eventId + '/' + per.name + ' 考证等级非法：' + per.evidenceLevel)
	}
	for (const pl of e.poems) {
		if (pl.title.length === 0) err('E19', e.eventId + ' 有空标题的诗—事关联')
		if (NT.POEM_EVENT_RELATIONS.indexOf(pl.relationType) < 0) err('E20', e.eventId + '/' + pl.title + ' 诗—事关系类型非法：' + pl.relationType)
		if (LP_ALL.indexOf(pl.timePrecision) < 0 && [SC.TP_EXACT, SC.TP_APPROX, SC.TP_RANGE, SC.TP_ERA, SC.TP_UNKNOWN].indexOf(pl.timePrecision) < 0) err('E21', e.eventId + '/' + pl.title + ' 时间精度非法：' + pl.timePrecision)
		if (!poemKnown(pl.title)) warn('E22', e.eventId + ' 关联的诗「' + pl.title + '」项目内无本文，事件页只能显示标题')
	}
}
say('  事件 ' + NT.HISTORICAL_EVENTS.length + ' 条，其中「考订中」'
	+ NT.HISTORICAL_EVENTS.filter((e) => e.contentStatus === SC.CS_DRAFT).length + ' 条'
	+ '；可作肯定陈述（canStateAsFact）的事件：'
	+ NT.HISTORICAL_EVENTS.filter((e) => EV.canStateAsFact(e.eventId, 'title')).length + ' 条')

// ============ 四、史料与主张 ============
head('四、史料 / 主张证据链（硬错）')
say('  口径：主张是字段级不是实体级；每条主张必须挂 ≥1 个 SRC 编号，否则不成立；'
	+ '结论取最弱一档（weakestLevel），所以只要有一条是「未考订」，整个字段就不许写成肯定句。')
const srcIds = new Set()
for (const s of EV.HISTORICAL_SOURCES) {
	if (srcIds.has(s.id)) err('S1', '史料编号重复：' + s.id)
	srcIds.add(s.id)
	if (!/^SRC-\d{4}$/.test(s.id)) err('S2', '史料编号不合式：' + s.id)
	if (s.compiledYear !== 0 && (s.compiledYear < 600 || s.compiledYear > 2026)) err('S3', s.id + ' 成书年份越界：' + s.compiledYear)
	if (s.title.length === 0) err('S4', s.id + ' 没有书名')
}
const claimIds = new Set()
for (const c of EV.HISTORICAL_CLAIMS) {
	if (claimIds.has(c.id)) err('S5', '主张编号重复：' + c.id)
	claimIds.add(c.id)
	if (!/^CLM-\d{4}$/.test(c.id)) err('S6', c.id + ' 主张编号不合式')
	if (c.sourceIds.length === 0) err('S7', c.id + ' 没有任何史料编号')
	for (const sid of c.sourceIds) if (!EV.sourceById(sid)) err('S8', c.id + ' 引用了不存在的史料 ' + sid)
	if (!validLevel(c.evidenceLevel)) err('S9', c.id + ' 考证等级非法：' + c.evidenceLevel)
	if (!validCS(c.contentStatus)) err('S10', c.id + ' contentStatus 非法：' + c.contentStatus)
	if (SC.isPublished(c.contentStatus)) warn('S11', c.id + ' 已标「已发布」，请确认经过人工校订')
	if (SC.ENTITY_KINDS.indexOf(c.entityKind) < 0 && c.entityKind !== SC.KIND_INTERACTION) err('S12', c.id + ' 实体类型非法：' + c.entityKind)
	if (c.claim.length === 0) err('S13', c.id + ' 主张正文为空')
}
let statable = 0
for (const c of EV.HISTORICAL_CLAIMS) if (EV.canStateAsFact(c.entityId, c.fieldScope)) statable++
say('  主张 ' + EV.HISTORICAL_CLAIMS.length + ' 条，其中可作肯定陈述 ' + statable + ' 条'
	+ (statable === 0 ? '（全表仍是「考订中」，符合预期）' : '（若你还没校订完，这里不该有数）'))
say('  引原文的主张 ' + EV.HISTORICAL_CLAIMS.filter((c) => c.quote.length > 0).length + ' 条 —— '
	+ '现阶段一律留空并注「原文待核」，绝不凭记忆写引文。')

// ============ 五、注记层挂得实不实 ============
head('五、实体注记（硬错）')
say('  口径：注记是按 entityId 叠加的旁路数据，不改生成文件，所以重新抽取冲不掉它；'
	+ '但生成文件里的下标 / 标题 / key 一改，注记就会挂空——每次抽取后必须跑本脚本。')
const interLen = FD.FRIEND_INTERACTIONS.length
const profileKeys = new Set(FD.FRIEND_PROFILES.map((p) => p.key))
for (const a of AN.ANNOTATIONS) {
	const id = a.entityId
	if (id.indexOf('interaction:') === 0) {
		const n = Number(id.split(':')[1])
		if (!(n >= 0 && n < interLen)) err('N1', '注记挂在越界的交往事件下标：' + id + '（现有 ' + interLen + ' 条）')
	} else if (id.indexOf('poem:') === 0) {
		const t = id.substring(5)
		if (!poemTitles.has(t)) {
			if (trajBlob.indexOf(t) >= 0) warn('N2', '诗「' + t + '」只有轨迹场景提到，FRIEND_POEMS 里没有全文（阶段 1.5 诗词馆要补的就是这一类）')
			else warn('N2', '诗「' + t + '」全项目查无本文（既不在 FRIEND_POEMS，也没出现在任何场景文本里）——注记先留着，本文待补')
		}
	} else if (id.indexOf('person:') === 0) {
		const parts = id.split(':')
		if (parts[1] !== 'libai' && !profileKeys.has(parts[1])) err('N3', '注记挂在不存在的人物上：' + id)
	} else if (id.indexOf('place:') !== 0) {
		err('N4', '注记 entityId 前缀不认识：' + id)
	}
	if (!validCS(a.contentStatus)) err('N5', id + ' contentStatus 非法：' + a.contentStatus)
	if (!validLevel(a.evidenceLevel)) err('N6', id + ' 考证等级非法：' + a.evidenceLevel)
	if (LP_ALL.indexOf(a.locationPrecision) < 0) err('N7', id + ' 位置精度非法：' + a.locationPrecision)
	if ([SC.TP_EXACT, SC.TP_APPROX, SC.TP_RANGE, SC.TP_ERA, SC.TP_UNKNOWN].indexOf(a.timePrecision) < 0) err('N8', id + ' 时间精度非法：' + a.timePrecision)
	for (const cid of a.claimIds) if (!EV.claimById(cid)) err('N9', id + ' 引用了不存在的主张 ' + cid)
	for (const pl of a.places) if (!MS.resolvePlace(pl)) unresolvable.add(pl)
}
say('  注记 ' + AN.ANNOTATIONS.length + ' 条；交往事件 ' + interLen + ' 条中已登记 '
	+ AN.ANNOTATIONS.filter((a) => a.entityId.indexOf('interaction:') === 0).length + ' 条')

// ============ 六、承诺的四项口径统计 ============
head('六① 年份写成整数、但精度或史实站不住')
say('  口径：原始数据 year 是 4 位整数，且满足任一——'
	+ '(a) 注记 timePrecision 不是 exact；(b) 注记考证等级是「存在争议 / 后世传说 / 未考订」。'
	+ '这类年份页面上不许直接写「742 年」，必须走 yearText() 出「约 / 区间 / 年间」，或配考证标记。')
const y1 = []
for (let i = 0; i < interLen; i++) {
	const it = FD.FRIEND_INTERACTIONS[i]
	const a = AN.annotationOf('interaction:' + i)
	const lvl = a ? a.evidenceLevel : SC.EV_UNKNOWN
	const prec = a ? a.timePrecision : SC.TP_UNKNOWN
	const weak = lvl === SC.EV_DISPUTED || lvl === SC.EV_LEGEND || lvl === SC.EV_UNKNOWN
	if (typeof it.year === 'number' && it.year > 0 && (prec !== SC.TP_EXACT || weak)) {
		y1.push(it.year + '  ' + it.titleZh + '〔精度 ' + prec + ' / ' + lvl + '〕')
	}
}
for (const e of NT.HISTORICAL_EVENTS) {
	const weak = e.evidenceStatus === SC.EV_DISPUTED || e.evidenceStatus === SC.EV_LEGEND || e.evidenceStatus === SC.EV_UNKNOWN
	if (e.startYear > 0 && (e.startPrecision !== SC.TP_EXACT || weak)) {
		y1.push(e.startYear + '  ' + e.title + '〔精度 ' + e.startPrecision + ' / ' + e.evidenceStatus + '〕')
	}
}
say('  → ' + y1.length + ' 条（交往事件 + 历史事件）')
for (const s of y1) say('     · ' + s)
say('  另：友人行迹站点 ' + stopsAll.length + ' 个全部带整数年，但注记层一条都没登记（默认「未考订」），'
	+ '所以暂不计入本项，只作提醒：要做「遇合年表」必须先给站点补注记。')

head('六② coord 有值、却落不到可定位来源')
say('  口径：行迹站点 coord[lng,lat] 与 screenX/screenY 都非空——图上画得出点，'
	+ '但站点的唐代地名经「索引 + 别名」两关后仍解析不出点位，或只到区域级。这类点了进不了地名体系。')
const c2 = []
for (const j of FJ.FRIEND_JOURNEYS) {
	for (const s of (j.stops || [])) {
		const hasCoord = Array.isArray(s.coord) && s.coord.length >= 2
		const hasXY = (s.screenX || 0) !== 0 && (s.screenY || 0) !== 0
		if (!hasCoord && !hasXY) { c2.push(j.shortZh + '·' + s.ancientZh + '〔coord 与 screenX/Y 都缺〕'); continue }
		if (hasCoord !== hasXY) { c2.push(j.shortZh + '·' + s.ancientZh + '〔coord 与 screenX/Y 不成对〕'); continue }
		const pt = MS.resolvePlace(s.ancientZh)
		if (!pt) c2.push(j.shortZh + '·' + s.ancientZh + '〔坐标在图上，索引与别名都查无此名〕')
		else if (pt.precision === SC.LP_REGION) c2.push(j.shortZh + '·' + s.ancientZh + '〔只到区域级：' + pt.name + '〕')
	}
}
say('  → ' + c2.length + ' 条')
for (const s of c2) say('     · ' + s)

head('六③ crossRefs.places 落在地名索引外')
say('  口径：FRIEND_PROFILES[].crossRefs.places 的每个名字，依次查 FRIEND_PLACE_INDEX → LIBAI_LOCATIONS → 别名表；'
	+ '三关都过不去的，卡片上只能显示文字、不可点。')
const miss3 = new Set()
let refs3 = 0
for (const p of FD.FRIEND_PROFILES) {
	const arr = (p.crossRefs && p.crossRefs.places) ? p.crossRefs.places : []
	for (const n of arr) { if (!MS.resolvePlace(n)) { miss3.add(n); refs3++ } }
}
for (const po of poemList) { if (po.place && !MS.resolvePlace(po.place)) miss3.add(po.place + '（诗作地）') }
say('  → 档案引用 ' + refs3 + ' 次，去重 ' + miss3.size + ' 个地名')
say('     ' + (miss3.size ? [...miss3].join('、') : '（无）'))

head('六④ meetings（与李白遇合点）覆盖情况')
say('  口径：FRIEND_JOURNEYS[].meetings 为空的轨迹，只能画路线，标不出「与李白相遇」那一站。')
say('  附带验一条结构：生成文件的 interface 声明 poet/poetKey/color，实际数据用的是 friend——')
say('  字段名对不上，接口是假的。谁按接口写 m.poetKey 就会拿到 undefined，所以这里按真实数据字段验。')
const emptyJ = FJ.FRIEND_JOURNEYS.filter((j) => !j.meetings || j.meetings.length === 0)
let meetTotal = 0
for (const j of FJ.FRIEND_JOURNEYS) {
	const ms = j.meetings || []
	meetTotal += ms.length
	say('     · ' + j.key + ' ' + j.shortZh + '：站点 ' + (j.stops ? j.stops.length : 0) + ' 个 / 遇合 ' + ms.length + ' 处')
	for (const m of ms) {
		if (typeof m.year !== 'number' || m.year <= 0) err('J1', j.key + ' 的遇合记录没有年份')
		if (!m.friend) err('J2', j.key + ' 的遇合记录缺 friend 字段（接口写的 poet 是假的）')
		else if (m.friend !== 'libai' && !FD.friendByKey(m.friend)) err('J3', j.key + ' 遇合对象「' + m.friend + '」查无档案')
		if (m.place) { const pt = MS.resolvePlace(m.place); if (!pt) unresolvable.add(m.place) }
		if ((m.screenX || 0) === 0 || (m.screenY || 0) === 0) err('J4', j.key + ' ' + (m.place || '?') + ' 遇合点没有 screenX/Y，图画不出来')
	}
}
say('  → 遇合记录共 ' + meetTotal + ' 条，落在 ' + (FJ.FRIEND_JOURNEYS.length - emptyJ.length) + ' / ' + FJ.FRIEND_JOURNEYS.length + ' 条轨迹上')

// ============ 七、静态资源 ============
head('七、图片资源（硬错）')
say('  口径：friendAvatarUrl(key) 只按 key 拼路径，完全不看 profile.avatar 字段——'
	+ '所以 key 与文件名不匹配（key=songzhiwen 而图叫 songzhidi.jpg）编译期一声不响，运行时才白图，只能在这里抓。')
const avatarDir = join(ROOT, 'friends', 'static', 'avatars')
if (!existsSync(avatarDir)) err('R1', '头像目录不存在：' + avatarDir)
else {
	const files = new Set(readdirSync(avatarDir))
	for (const p of FD.FRIEND_PROFILES) {
		const f = p.key.toLowerCase() + '.jpg'
		if (!files.has(f)) err('R2', '缺 friends/static/avatars/' + f + '（档案「' + p.zh + '」，avatar 字段写的是 ' + (p.avatar || '空') + '）')
	}
	if (!files.has('libai.jpg')) err('R3', '缺传主头像 libai.jpg（FRIEND_CENTER_AVATAR 指向它）')
}
const cardDir = join(ROOT, 'friends', 'static', 'cards')
if (!existsSync(cardDir)) err('R4', '典藏画目录不存在：' + cardDir)
else {
	const files = new Set(readdirSync(cardDir))
	for (const k of FC.CARD_ART_LOCAL) if (!files.has(k.toLowerCase() + '.jpg')) err('R5', 'CARD_ART_LOCAL 声明了 ' + k + '，cards/ 下没有')
}
function dirSize(d) {
	if (!existsSync(d)) return 0
	let t = 0
	for (const f of readdirSync(d)) {
		const st = statSync(join(d, f))
		t += st.isDirectory() ? dirSize(join(d, f)) : st.size
	}
	return t
}
const builtFriends = join(ROOT, 'unpackage', 'dist', 'dev', 'mp-weixin', 'friends')
if (existsSync(builtFriends)) {
	const sz = dirSize(builtFriends)
	say('  friends 分包产物 ' + (sz / 1048576).toFixed(2) + ' MB（小程序单包上限 2 MB）')
	if (sz > 2 * 1048576) err('R6', 'friends 分包超过 2 MB')
} else {
	say('  （未找到编译产物，跳过分包体积检查）')
}

// ============ 八、时间窗口 ============
head('八、时间窗口（硬错）')
say('  口径：滑块 701—762（李白生卒）。窗口外的年份永远不会被取景，是死数据；'
	+ '友人行迹允许越界（杜甫、白居易活得更久），只提示不算错。')
for (let i = 0; i < interLen; i++) {
	const y = FD.FRIEND_INTERACTIONS[i].year
	if (typeof y === 'number' && y > 0 && (y < 701 || y > 762)) err('T1', 'interaction:' + i + ' 年份 ' + y + ' 在 701—762 之外')
}
for (const po of poemList) {
	if (po.year > 0 && (po.year < 701 || po.year > 762)) err('T2', '诗「' + po.titleZh + '」年份 ' + po.year + ' 在李白生平之外')
}
for (const j of FJ.FRIEND_JOURNEYS) {
	for (const s of (j.stops || [])) {
		if (s.year > 0 && (s.year < 701 || s.year > 762)) warn('T3', j.shortZh + '·' + s.ancientZh + ' 年份 ' + s.year + ' 超出取景窗口')
	}
}

// ============ 九、关系页（阶段 1.1 验收） ============
const RL = mod.M9
head('九、人物关系页（硬错）')
say('  口径：关系页主键 = FRIEND_PROFILES 的 key；交往事件要能落进「李白↔某人」页，'
	+ '靠 persons 里的 key 解析到档案。唯一允许的例外是 persons 只有李白本人的事件（没有对方，本就不属任何关系页）。')
say('  年份一律走 yearText() 出口：注记精度不是「确切年份」时，页面拿到的字符串不许是裸「NNNN 年」。')
const relKeys = RL.relationPageKeys()
const aliasList = RL.personKeyAliasList()

// F1 覆盖率
for (let i = 0; i < interLen; i++) {
	const ps = FD.FRIEND_INTERACTIONS[i].persons || []
	const others = ps.filter((k) => k !== 'libai')
	if (others.length === 0) continue
	if (RL.uncoveredInteractionIndexes().indexOf(i) >= 0) {
		err('F1', 'interaction:' + i + '「' + FD.FRIEND_INTERACTIONS[i].titleZh + '」有对方（' + others.join(',') + '）却挂不进任何关系页')
	}
}
const uncovered = RL.uncoveredInteractionIndexes()
say('  → 交往事件 ' + interLen + ' 条，进关系页 ' + (interLen - uncovered.length) + ' 条，'
	+ '不进 ' + uncovered.length + ' 条' + (uncovered.length ? '（下标 ' + uncovered.join(',') + '，均为只有李白在场）' : ''))
for (const i of uncovered) {
	const ps = FD.FRIEND_INTERACTIONS[i].persons || []
	if (ps.filter((k) => k !== 'libai').length > 0) err('F1b', 'interaction:' + i + ' 被排除但确有对方，白名单破了')
}

// F2 人物 key
const noProfile = RL.personKeysWithoutProfile()
for (const k of noProfile) err('F2', '交往事件引用了查无档案的人物 key「' + k + '」，关系页与人物页都进不去')

// F3 别名表
const profKeySet = new Set(FD.FRIEND_PROFILES.map((p) => p.key))
const aliasFrom = new Set()
for (const a of aliasList) {
	if (a.from === a.to) err('F3', '别名表自指：' + a.from)
	if (aliasFrom.has(a.from)) err('F3', '别名表重复：' + a.from)
	aliasFrom.add(a.from)
	if (profKeySet.has(a.from)) err('F3', '别名「' + a.from + '」本身就是档案 key，这条是死条目')
	if (!profKeySet.has(a.to)) err('F3', '别名「' + a.from + '」指向不存在的档案 key「' + a.to + '」')
	if (!a.why || a.why.length < 6) err('F3', '别名「' + a.from + '」没写凭什么成立')
}
say('  → 人物 key 别名 ' + aliasList.length + ' 条：' + (aliasList.map((a) => a.from + '→' + a.to).join('、') || '（无）'))

// F4—F10 逐页
// 分桶计数一律从 hard 里按规则号回查，不用人工 ++：
// 上一版 plotBad 声明了却从没加过，「落点与地点违例 0」是假的绿灯。
const tagCount = (...ids) => {
	let n = 0
	for (const h of hard) {
		if (ids.indexOf(h.slice(0, h.indexOf('  '))) >= 0) n = n + 1
	}
	return n
}
const relIds = new Set()
let pagesWithEvents = 0
let pairTotal = 0
for (let idx = 0; idx < relKeys.length; idx++) {
	const key = relKeys[idx]
	const p = FD.FRIEND_PROFILES[idx]
	const pg = RL.buildRelationPage(key)
	if (!pg) { err('F4', '关系页构建失败：' + key); continue }
	if (pg.zh !== p.zh) err('F4', key + ' 页面人物名 ' + pg.zh + ' 与档案 ' + p.zh + ' 不一致')
	if (pg.relationId !== SC.relationNoOfProfileIdx(idx)) err('F4', key + ' 关系编号 ' + pg.relationId + ' 不等于按档案原序的 ' + SC.relationNoOfProfileIdx(idx))
	if (relIds.has(pg.relationId)) err('F4', '关系编号重复：' + pg.relationId)
	relIds.add(pg.relationId)
	// 阶段 1.3 起人物号统一成 PNNNN（1 号留传主，朋友圈按档案原序 +2）；旧「NO. 0002」两轨并存已废
	if (pg.archiveNo !== SC.personNoOfProfileIdx(idx)) err('F4', key + ' 档案编号 ' + pg.archiveNo + ' 与统一口径 ' + SC.personNoOfProfileIdx(idx) + '（李白占 P0001，朋友圈 +2）不一致')
	if (pg.timeline.length > 0) pagesWithEvents++
	pairTotal += pg.timeline.length

	// F5 年份出口
	for (const t of pg.timeline) {
		const a = AN.annotationOf(t.entityId)
		if (a.timePrecision !== SC.TP_EXACT && /^\d{4} 年$/.test(t.yearShown)) err('F5', t.entityId + ' 精度是 ' + a.timePrecision + '，页面却给出裸年份「' + t.yearShown + '」')
		if (t.yearShown === '年代待考' && a.year > 0) warn('F5w', t.entityId + ' 数据文件有 ' + a.year + '，页面显示待考（确认是有意降级）')
		// F6 落点双键
		if (t.placePlottable && (t.x === 0 || t.y === 0)) err('F6', t.entityId + ' 标了可落点却没有坐标')
		if (t.placePlottable && !SC.locationMark(a.locationPrecision).plottable) err('F6', t.entityId + ' 注记精度「' + a.locationPrecision + '」不允许落点，页面却给了定位')
		if (t.placePlottable) { const pt = MS.resolvePlace(t.placeShown); if (!pt) err('F6', t.entityId + ' 页面说可落点，解析器查不到「' + t.placeShown + '」的坐标') }
		if (!t.hasAnnotation) warn('F6w', t.entityId + ' 没有考证注记，关系页会按「未考订 + 年代待考」呈现')
	}

	// F7 四行结构
	const LABELS = ['相关人物', '共同活动地点', '交游相关诗作', '史料来源']
	if (pg.rows.length !== 4) err('F7', key + ' 关联内容应有 4 行，实得 ' + pg.rows.length)
	for (let r = 0; r < pg.rows.length; r++) {
		const row = pg.rows[r]
		if (row.label !== LABELS[r]) err('F7', key + ' 第 ' + (r + 1) + ' 行是「' + row.label + '」，应为「' + LABELS[r] + '」')
		if (row.sourcePending !== (row.sourceText === '')) err('F7', key + '「' + row.label + '」的 sourcePending 与 sourceText 不配套（空文本必须标待补，有文本不许标待补）')
	}
	if (pg.rows[0].count !== pg.peers.length) err('F7', key + ' 相关人物行数与数组长度不符')
	if (pg.rows[1].count !== pg.places.length) err('F7', key + ' 地点行数与数组长度不符')
	if (pg.rows[2].count !== pg.poems.length) err('F7', key + ' 诗作行数与数组长度不符')
	if (pg.rows[3].count !== pg.sources.length) err('F7', key + ' 史料行数与数组长度不符')

	// F8 相关人物：不许出现李白或本页主；可点的必须有画像文件
	for (const pr of pg.peers) {
		if (pr.key === 'libai') err('F8', key + ' 的相关人物里出现了传主本人')
		if (pr.key === pg.friendKey) err('F8', key + ' 的相关人物里出现了本页主')
		if (pr.linkable && !FD.friendByKey(pr.key)) err('F8', key + ' 的相关人物「' + pr.zh + '」标了可点但查无档案')
		if (pr.linkable && pr.avatarUrl.length === 0) err('F8', key + ' 的相关人物「' + pr.zh + '」可点却没给画像路径')
		if (!pr.linkable && pr.zh === '') err('F8', key + ' 有一个既不可点又没名字的相关人物')
	}

	// F9 地点条目：同一标准名不许重复挂两次（兴庆宫→长安 这类别名会撞车）
	const placeNames = new Set()
	for (const pl of pg.places) {
		if (placeNames.has(pl.name)) err('F9', key + ' 地点「' + pl.name + '」重复出现（异写没并到一个标准名下）')
		placeNames.add(pl.name)
		if (pl.plottable && (pl.x === 0 || pl.y === 0)) err('F9', key + ' 地点「' + pl.name + '」说可定位却无坐标')
		if (pl.plottable && !SC.locationMark(pl.precision).plottable) err('F9', key + ' 地点「' + pl.name + '」精度「' + pl.precision + '」不许落点')
		if (!pl.plottable && pl.note === '') warn('F9w', key + ' 地点「' + pl.name + '」不落点却没给原因，页面上只能干显示「只出文字」')
		if (pl.plottable && pg.timeline.length === 0) warn('F9w2', key + ' 没有交往事件，却有可定位地点（来自档案 crossRefs，确认是索引反查得到的坐标）')
	}

	// F10 诗作：hasText 必须与集内本文对得上
	for (const pm of pg.poems) {
		const rec = FD.FRIEND_POEMS[pm.title]
		if (pm.hasText && !rec) err('F10', key + ' 诗「' + pm.title + '」标了有全文，集内查不到')
		if (!pm.hasText && rec && rec.content.length > 0) err('F10', key + ' 诗「' + pm.title + '」集内有 ' + rec.content.length + ' 句，页面却说无本文')
		if (!pm.hasText && pm.lineCount !== 0) err('F10', key + ' 无本文的诗「' + pm.title + '」行数是 ' + pm.lineCount)
		if (pm.hasText && pm.authorClear && pm.authorKey !== 'libai' && !FD.friendByKey(pm.authorKey)) err('F10', key + ' 诗「' + pm.title + '」作者 key「' + pm.authorKey + '」查无档案')
		if (!pm.authorClear && pm.authorName !== '作者待核') err('F10', key + ' 诗「' + pm.title + '」没标作者却写了「' + pm.authorName + '」')
	}

	// F11 史料：每条都要能解析，且至少撑一条主张
	for (const sr of pg.sources) {
		const s = EV.sourceById(sr.id)
		if (!s) err('F11', key + ' 列了查无此书的史料 ' + sr.id)
		if (sr.claimCount < 1) err('F11', key + ' 史料 ' + sr.id + ' 支撑主张数为 ' + sr.claimCount)
		if (s && sr.contemporaneous !== s.contemporaneous) err('F11', key + ' 史料 ' + sr.id + ' 的同时代标记与史料表不一致')
	}
	// 本页主张并集里的史料必须全部出现在 sources 里
	for (const t of pg.timeline) {
		for (const c of EV.claimsOfEntity(t.entityId)) {
			for (const sid of c.sourceIds) {
				if (!pg.sources.some((s) => s.id === sid)) err('F11b', key + ' 事件 ' + t.entityId + ' 引了 ' + sid + '，本页史料行却没有它')
			}
		}
	}
}

// F12 别名两条路径必须同一页
for (const a of aliasList) {
	const p1 = RL.buildRelationPage(a.from)
	const p2 = RL.buildRelationPage(a.to)
	if (!p1 || !p2) err('F12', '别名 ' + a.from + '→' + a.to + ' 有一条路径建不出页面')
	else if (p1.zh !== p2.zh || p1.stats.interactionShown !== p2.stats.interactionShown) err('F12', '别名两条路径给出的页面不一致：' + p1.zh + '/' + p2.zh)
}
// F13 传主本人不许有关系页（他对应的是事件页与人物页）
if (RL.buildRelationPage('libai') !== null) err('F13', 'buildRelationPage("libai") 返回了页面：传主没有「李白↔李白」')

say('  → 关系页 ' + relKeys.length + ' 页，其中 ' + pagesWithEvents + ' 页有交往事件；事件—人物配对 ' + pairTotal + ' 次（一条多人事件会同时进多页，'
	+ FD.FRIEND_INTERACTIONS.reduce((a, it) => a + Math.max(0, (it.persons || []).filter((k) => k !== 'libai').length), 0) + ' 为按 persons 计的理论配对数）')
// F 组分桶：直接从 hard/soft 清单按规则号回查，不维护人工计数变量。
// 人工 ++ 会漏（上一版 plotBad 就没加过，「落点与地点违例 0」是假的绿灯），这样新增规则自动进桶。
const fBucket = (list) => {
	const seen = {}
	for (const h of list) {
		const t = h.slice(0, h.indexOf('  '))
		if (/^F\d/.test(t)) seen[t] = (seen[t] || 0) + 1
	}
	return seen
}
const fHard = fBucket(hard)
const fSoft = fBucket(soft)
const fKeys = Object.keys(fHard).concat(Object.keys(fSoft)).filter((t, i, all) => all.indexOf(t) === i).sort()
const fParts = []
let fHardTotal = 0
for (const t of fKeys) {
	fHardTotal += (fHard[t] || 0)
	fParts.push(t + ' ' + (fHard[t] || 0) + '/' + (fSoft[t] || 0))
}
say('     F 组各规则命中（硬错/提示）：' + fParts.join(' · ') + '，硬错误合计 ' + fHardTotal + ' 条')

// ============ 十、关系网连线表（阶段 1.2，硬错） ============
head('十、关系网连线表（硬错）')
say('  口径：连线只能由关系页与交往事件表推导。放射线＝李白↔某人（每人一条，能不能落到具体记录看该页时间线）；')
say('       同场连线＝只认 persons 同时含李白与这两人的事件，不是私交判断；点它只能打开其中一侧的关系页，')
say('       选侧规矩是「亲密度高的一侧，平局取档案原序靠前」，且所选那一侧必须真能找到这条记录。')
{
	const ET = RL.networkEdgeTable()
	const seenPair = new Set()
	let spokeLocated = 0
	for (const s of ET.spokes) {
		const pg = RL.buildRelationPage(s.key)
		if (!pg) { err('G1', '放射线指向查无关系页的人物 ' + s.key); continue }
		if (s.hasEvents !== (pg.timeline.length > 0)) err('G1', s.key + ' 放射线 hasEvents=' + s.hasEvents + ' 但该页时间线有 ' + pg.timeline.length + ' 条')
		if (!s.hasEvents) continue
		spokeLocated++
		if (pg.timeline[0].entityId !== s.entityId) err('G2', s.key + ' 放射线定位在 ' + s.entityId + '，页面第一条却是 ' + pg.timeline[0].entityId + '（点线落到的记录和页面顺序是两套口径）')
		if (pg.timeline[0].titleZh !== s.titleZh) err('G2', s.key + ' 放射线标题与页面第一条不一致')
		const gi = Number(s.entityId.split(':')[1])
		const ev = FD.FRIEND_INTERACTIONS[gi]
		if (!ev) { err('G2', s.key + ' 放射线定位到不存在的事件 ' + s.entityId); continue }
		const pk = ev.persons.map((k) => RL.resolvePersonKey(k))
		if (pk.indexOf('libai') < 0 || pk.indexOf(s.key) < 0) err('G2', s.key + ' 放射线定位的事件 ' + s.entityId + ' persons 并不同时含李白与该人物')
	}
	if (ET.spokes.length !== FD.FRIEND_PROFILES.length) err('G1', '放射线 ' + ET.spokes.length + ' 条 ≠ 人物档案 ' + FD.FRIEND_PROFILES.length + ' 人')
	if (spokeLocated !== RL.relationKeysWithEvents().length) err('G1', '有事件可定位的放射线 ' + spokeLocated + ' 条 ≠ 有交往事件的人物 ' + RL.relationKeysWithEvents().length + ' 人')

	for (const pl of ET.peerLinks) {
		const id = pl.a < pl.b ? pl.a + '|' + pl.b : pl.b + '|' + pl.a
		if (seenPair.has(id)) err('G6', '同场连线重复：' + id)
		seenPair.add(id)
		const pa = FD.friendByKey(pl.a)
		const pb = FD.friendByKey(pl.b)
		if (!pa || !pb) { err('G3', '同场连线端点查无档案：' + pl.a + ' / ' + pl.b); continue }
		if (pl.a === pl.b) err('G3', '自环连线：' + pl.a)
		// 独立重算一遍共同事件（不信任页面给的 count）
		const shared = []
		for (let i = 0; i < FD.FRIEND_INTERACTIONS.length; i++) {
			const pk = FD.FRIEND_INTERACTIONS[i].persons.map((k) => RL.resolvePersonKey(k))
			if (pk.indexOf('libai') < 0) continue
			if (pk.indexOf(pl.a) >= 0 && pk.indexOf(pl.b) >= 0) shared.push(i)
		}
		if (shared.length === 0) { err('G3', pl.a + '↔' + pl.b + ' 标了同场连线，却查不到与李白同场的事件'); continue }
		if (pl.count !== shared.length) err('G3', pl.a + '↔' + pl.b + ' 连线写 ' + pl.count + ' 次同场，重算是 ' + shared.length + ' 次')
		const gi = Number(pl.entityId.split(':')[1])
		if (shared.indexOf(gi) < 0) err('G3', pl.a + '↔' + pl.b + ' 连线定位到 ' + pl.entityId + '，不在两人共同事件里')
		// 选侧规矩
		const pick = pl.preferred === pl.a ? pa : pb
		const lose = pl.preferred === pl.a ? pb : pa
		if (pick.intimacy < lose.intimacy) err('G4', pl.a + '↔' + pl.b + ' 打开了亲密度低的一侧（' + pick.intimacy + ' < ' + lose.intimacy + '）')
		if (pick.intimacy === lose.intimacy && FD.FRIEND_PROFILES.indexOf(pick) > FD.FRIEND_PROFILES.indexOf(lose)) err('G4', pl.a + '↔' + pl.b + ' 亲密度平局却没按档案原序取')
		if (pl.pickReason === '') err('G4', pl.a + '↔' + pl.b + ' 选侧没写理由')
		// 点过去必须真落得下：preferred 那一侧的页面要有这条 entityId
		const pgp = RL.buildRelationPage(pl.preferred)
		if (!pgp) { err('G4', pl.preferred + ' 侧建不出关系页'); continue }
		let found = false
		for (const t of pgp.timeline) if (t.entityId === pl.entityId) found = true
		if (!found) err('G4', '点 ' + pl.a + '↔' + pl.b + ' 连线要落到 ' + pl.entityId + '，但 ' + pl.preferred + ' 的页面时间线里没有这条')
	}
	// 只许出现在与李白同场的事件里
	for (const pl of ET.peerLinks) {
		const ev = FD.FRIEND_INTERACTIONS[Number(pl.entityId.split(':')[1])]
		if (!ev) continue
		if ((ev.persons || []).indexOf('libai') < 0) err('G7', pl.a + '↔' + pl.b + ' 连线定位到与李白不同场的事件 ' + pl.entityId)
	}
	// 验收样例钉死：李白—杜甫 放射线要落到 744 年前后那条
	const du = ET.spokes.filter((s) => s.key === 'dufu')[0]
	if (!du) err('G5', '放射线里查无 dufu')
	else if (!/744/.test(du.yearShown) || du.titleZh.indexOf('杜甫') < 0) err('G5', '验收样例「点李白—杜甫落到 744 年前后的交往记录」破：现为「' + du.yearShown + ' ' + du.titleZh + '」')
	say('  → 放射线 ' + ET.spokes.length + ' 条（其中 ' + spokeLocated + ' 条可定位到最早的同场记录）；同场连线 ' + ET.peerLinks.length + ' 条，覆盖 ' + seenPair.size + ' 对人')
}

// ============ 十一、关系网交互几何（阶段 1.2 验收） ============
const NG = mod.M10
head('十一、关系网交互几何（硬错）')
say('  口径：页面的拖动、点线、命中带宽都走 common/libai_net_geom.ts 的纯函数，这一段用同一份函数复算，')
say('       不在手机上手点也算得到「按这根线，打开的是不是这个人」。')
say('       点位只按人数复算轨道（ringRadiiFor + ringAngles），因此测的是几何归属，不重复实现页面内排序；')
say('       「哪根线对应哪个人、落到哪条记录」仍由段十的连线表负责，两段合起来才等于验收。')
{
	const TIERS = ['inner', 'middle', 'outer']
	const SIZES = [[320, 380], [375, 420], [414, 500]]
	const ZOOMS = [1, 1.6]
	let sampled = 0
	let ambiguous = 0
	const badCase = []
	for (const sz of SIZES) {
		const W = sz[0], H = sz[1]
		const radii = NG.ringRadiiFor(W, H)
		// G-几何1：收缩必须真的把最外圈留在画布内（留出版心，否则名字被裁，命中也跑出屏）
		const outer = radii[2]
		if (outer > W / 2 - NG.LABEL_ROOM + 0.5 || outer > H / 2 - NG.LABEL_ROOM + 0.5) {
			err('G8', W + '×' + H + ' 最外圈半径 ' + outer.toFixed(1) + ' 超出画布留白，点位会掉到画面外')
		}
		const pts = []
		for (let t = 0; t < TIERS.length; t++) {
			const count = FD.FRIEND_PROFILES.filter((p) => p.circle === TIERS[t]).length
			const angles = NG.ringAngles(count)
			if (angles.length !== count) err('G8', TIERS[t] + ' 圈 ' + count + ' 人只给出 ' + angles.length + ' 个相位')
			// 12 点方向留给轨道装饰：不许有人正好压在 -90°
			for (let i = 0; i < count; i++) {
				if (Math.abs(((angles[i] + Math.PI / 2) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2)) < 1e-9) err('G8', TIERS[t] + ' 圈有人正好压在 12 点方向（相位偏移没生效）')
				pts.push({ x: Math.cos(angles[i]) * radii[t], y: Math.sin(angles[i]) * radii[t] })
			}
		}
		if (pts.length !== FD.FRIEND_PROFILES.length) err('G8', '复算出 ' + pts.length + ' 个点位 ≠ 人物档案 ' + FD.FRIEND_PROFILES.length + ' 人')
		for (const Z of ZOOMS) {
			const cx = W / 2, cy = H / 2
			const segs = pts.map((p, i) => ({ key: 'P' + i, entityId: '', via: '', ax: cx, ay: cy, bx: cx + p.x * Z, by: cy + p.y * Z }))
			for (let i = 0; i < segs.length; i++) {
				const s = segs[i]
				for (const f of [0.55, 0.85]) {
					const px = s.ax + (s.bx - s.ax) * f
					const py = s.ay + (s.by - s.ay) * f
					sampled++
					const at = NG.pickSeg(segs, px, py, NG.SPOKE_BAND)
					if (at !== i) {
						ambiguous++
						if (badCase.length < 6) badCase.push(W + '×' + H + ' zoom' + Z + ' 第' + f + ' 位取点→打给 P' + at)
					}
				}
			}
		}
	}
	if (ambiguous > 0) err('G9', '有 ' + ambiguous + '/' + sampled + ' 个取点被最近的线判给了别人（8px 命中带在 ' + FD.FRIEND_PROFILES.length + ' 条放射线下会串线）：' + badCase.join('；'))
	say('  → 命中归属：' + SIZES.length + ' 种画布 × ' + ZOOMS.length + ' 档缩放，共取点 ' + sampled + ' 个，串线 ' + ambiguous + ' 个')

	// 命中带边界：稀疏布局下 7px 必中、9px 必不中——证明带宽是真带宽，不是「永远命中」
	{
		const sparse = []
		for (let i = 0; i < 4; i++) {
			const a = (Math.PI / 2) * i
			sparse.push({ key: 'S' + i, entityId: '', via: '', ax: 0, ay: 0, bx: Math.cos(a) * 120, by: Math.sin(a) * 120 })
		}
		// 第一条线的中点，垂直外挪 7px / 9px
		const mx = 60, my = 0
		if (NG.pickSeg(sparse, mx, my + 7, NG.SPOKE_BAND) !== 0) err('G10', '带宽 ' + NG.SPOKE_BAND + 'px 内（实际 7px）没命中，命中带名存实亡')
		if (NG.pickSeg(sparse, mx, my + 9, NG.SPOKE_BAND) === 0) err('G10', '超出带宽（9px > ' + NG.SPOKE_BAND + '）仍然命中，说明判定没按带宽走')
		if (NG.SPOKE_BAND < 8) err('G10', '验收要求连线可点等效半宽 ≥8px，现为 ' + NG.SPOKE_BAND)
		if (NG.DISC_HIT < 24) err('G10', '圆盘命中半径降到 ' + NG.DISC_HIT + 'px，手指点不准（验收要求不要求精准点中）')
		say('  → 带宽边界：7px 命中 / 9px 不中（SPOKE_BAND=' + NG.SPOKE_BAND + '，DISC_HIT=' + NG.DISC_HIT + '，中心让位 ' + NG.CENTER_GUARD + 'px）')
	}

	// 拖动跟随：权重只沿同场连线扩散
	{
		const ET = RL.networkEdgeTable()
		const idx = {}
		FD.FRIEND_PROFILES.forEach((p, i) => { idx[p.key] = i })
		const adj = FD.FRIEND_PROFILES.map(() => [])
		for (const pl of ET.peerLinks) {
			if (idx[pl.a] === undefined || idx[pl.b] === undefined) { err('G11', '同场连线端点不在档案序里：' + pl.a + '/' + pl.b); continue }
			adj[idx[pl.a]].push(idx[pl.b])
			adj[idx[pl.b]].push(idx[pl.a])
		}
		// 独立重算某人的直接同场伙伴（不信任连线表），用来核对一档权重
		const directPeers = (key) => {
			const set = new Set()
			for (const ev of FD.FRIEND_INTERACTIONS) {
				const pk = ev.persons.map((k) => RL.resolvePersonKey(k))
				if (pk.indexOf('libai') < 0 || pk.indexOf(key) < 0) continue
				for (const k of pk) if (k !== 'libai' && k !== key) set.add(k)
			}
			return set
		}
		let followerTotal = 0
		for (const p of FD.FRIEND_PROFILES) {
			const at = idx[p.key]
			const w = NG.bfsWeights(adj, at, FD.FRIEND_PROFILES.length, NG.DRAG_DECAY, NG.DRAG_FLOOR)
			if (w[at] !== 1) err('G11', p.key + ' 自己拖动权重不是 1（实得 ' + w[at] + '）')
			const dp = directPeers(p.key)
			for (const q of FD.FRIEND_PROFILES) {
				const qi = idx[q.key]
				if (qi === at) continue
				const expect = dp.has(q.key) ? NG.DRAG_DECAY : null
				if (expect !== null && Math.abs(w[qi] - expect) > 1e-9) err('G11', '拖 ' + p.key + ' 时 ' + q.key + ' 是同场一档，权重应 ' + expect + '，实得 ' + w[qi])
				if (expect === null && dp.size === 0 && w[qi] !== 0) err('G11', p.key + ' 没有任何同场伙伴，拖它却带动了 ' + q.key + '（权重 ' + w[qi] + '）——无关的人会漂')
			}
			for (const v of w) if (v > 1 || (v > 0 && v < NG.DRAG_FLOOR)) err('G11', p.key + ' 的跟随权重出现越界值 ' + v)
			followerTotal += w.filter((v, i2) => i2 !== at && v > 0).length
		}
		// 验收样例：拖杜甫，高适要被带动（梁宋三人游），汪伦不该动
		if (idx.dufu === undefined) err('G11', '档案里查无 dufu')
		else {
			const w = NG.bfsWeights(adj, idx.dufu, FD.FRIEND_PROFILES.length, NG.DRAG_DECAY, NG.DRAG_FLOOR)
			if (w[idx.gaoshi] !== NG.DRAG_DECAY) err('G11', '拖杜甫时高适跟随权重 ' + w[idx.gaoshi] + '，应为 ' + NG.DRAG_DECAY + '（两人同场于梁宋三人游）')
			if (w[idx.wanglun] !== 0) err('G11', '拖杜甫时汪伦也被带动（' + w[idx.wanglun] + '），杜甫与汪伦没有同场记录')
		}
		say('  → 跟随：' + ET.peerLinks.length + ' 条同场连线，逐人复算一档伙伴并比对权重，带动位次数合计 ' + followerTotal)
	}
}

// ============ 十二、档案编号与形象标注（硬错） ============
head('十二、档案编号与形象标注（硬错）')
say('  口径：四类实体的号只能由 libai_schema 的 personNo/relationNo/poemNo/eventNo 产出，再由 libai_relations 的')
say('       personArchiveNo/relationArchiveNo/poemArchiveNo/eventArchiveNo 按「档案原序」赋值；页面不许自己补零拼号。')
say('       人物号把 1 号留给传主李白（P0001），朋友圈从 P0002 起——设计稿示例即杜甫 = P0002，号按档案原序而非亲密度，')
say('       否则改一次排序就把所有引用作废。诗词号按 FRIEND_POEMS 键序（机械抽取的源序），只在同一份数据内稳定，')
say('       不当跨版本持久 ID；无本文的诗题给不出号，页面必须显示「编号待补」。')
say('       形象标注：源数据没有「传世画像 / 现代拟像」字段，所以口径取最保守的一条——有图即艺术化，无图即无资料；')
say('       标注必须是模板里的文字节点，写在 CSS content 里的一律算没标。')
{
	// H1 人物号：形状、唯一、留号给传主、查无此人不得给号
	const personSeen = new Set()
	if (RL.personArchiveNo('libai') !== SC.LIBAI_PERSON_NO) err('H1', '传主李白应占 ' + SC.LIBAI_PERSON_NO + '，实得「' + RL.personArchiveNo('libai') + '」')
	if (RL.personArchiveNo('definitely_not_a_person') !== '') err('H1', '查无此人却拿到了号，号就成了编的')
	for (let i = 0; i < FD.FRIEND_PROFILES.length; i++) {
		const p = FD.FRIEND_PROFILES[i]
		const no = RL.personArchiveNo(p.key)
		if (!SC.isPersonNo(no)) err('H1', p.key + ' 的档案号「' + no + '」不是 PNNNN 形状')
		if (no !== SC.personNoOfProfileIdx(i)) err('H1', p.key + ' 号应 ' + SC.personNoOfProfileIdx(i) + '（档案原序 +2），实得 ' + no)
		if (no === SC.LIBAI_PERSON_NO) err('H1', p.key + ' 占用了传主号 ' + SC.LIBAI_PERSON_NO)
		if (personSeen.has(no)) err('H1', p.key + ' 与 ' + [...personSeen].join('/') + ' 撞号 ' + no)
		personSeen.add(no)
	}
	if (!SC.isPersonNo(SC.LIBAI_PERSON_NO)) err('H1', 'LIBAI_PERSON_NO 本身形状非法：' + SC.LIBAI_PERSON_NO)

	// H2 关系号 + 关系页两行号与函数一致（这就是验收「编号一致」的机器版）
	const relSeen = new Set()
	if (RL.relationArchiveNo('libai') !== '') err('H2', '李白不该有「李白↔李白」的关系号')
	for (let i = 0; i < FD.FRIEND_PROFILES.length; i++) {
		const p = FD.FRIEND_PROFILES[i]
		const rid = RL.relationArchiveNo(p.key)
		if (!SC.isRelationNo(rid)) err('H2', p.key + ' 的关系号「' + rid + '」不是 RNNNN 形状')
		if (rid !== SC.relationNoOfProfileIdx(i)) err('H2', p.key + ' 关系号应 ' + SC.relationNoOfProfileIdx(i) + '，实得 ' + rid)
		if (relSeen.has(rid)) err('H2', p.key + ' 与别人撞关系号 ' + rid)
		relSeen.add(rid)
		const pg = RL.buildRelationPage(p.key)
		if (!pg) { err('H2', p.key + ' 有档案却建不出关系页'); continue }
		if (pg.relationId !== rid) err('H2', p.key + ' 关系页显示 ' + pg.relationId + '，函数给的是 ' + rid + '（两处会打架）')
		if (pg.archiveNo !== RL.personArchiveNo(p.key)) err('H2', p.key + ' 关系页的人物号 ' + pg.archiveNo + ' 与 personArchiveNo 不一致')
	}

	// H3 诗词号：唯一、与 poemMark 一致、关系页 poems 行同值、无本文不给号
	const poemTable = RL.poemNoTable()
	const poemSeen = new Set()
	if (poemTable.length !== Object.keys(FD.FRIEND_POEMS).length) err('H3', '诗词对照表 ' + poemTable.length + ' 行，FRIEND_POEMS 有 ' + Object.keys(FD.FRIEND_POEMS).length + ' 首')
	for (const row of poemTable) {
		if (!SC.isPoemNo(row.no)) err('H3', row.title + ' 的号「' + row.no + '」不是 POEM-NNNN 形状')
		if (poemSeen.has(row.no)) err('H3', row.title + ' 与别人撞诗词号 ' + row.no)
		poemSeen.add(row.no)
		if (RL.poemArchiveNo(row.title) !== row.no) err('H3', row.title + ' 两个入口给的号不同：' + row.no + ' / ' + RL.poemArchiveNo(row.title))
		if (RL.poemMark(row.title).no !== row.no) err('H3', row.title + ' poemMark 给的号与对照表不一致')
	}
	if (RL.poemArchiveNo('且慢这诗不存在') !== '' || RL.poemMark('且慢这诗不存在').no !== '') err('H3', '查无本文的诗题也发了号')
	// 同一首诗在关系页 rows 与 poemMark 必须同写法（年份口径漂移就在这里露出来）
	let poemCrossChecked = 0
	for (let i = 0; i < FD.FRIEND_PROFILES.length; i++) {
		const pg = RL.buildRelationPage(FD.FRIEND_PROFILES[i].key)
		if (!pg) continue
		for (const pr of pg.peers) {
			if (pr.linkable && pr.no !== RL.personArchiveNo(pr.key)) err('H3', '同场人物 ' + pr.key + ' 行内号 ' + pr.no + ' 与函数不一致')
			if (!pr.linkable && pr.no !== '') err('H3', '无档案的 ' + pr.key + ' 却带了号 ' + pr.no)
		}
		for (const pm of pg.poems) {
			const m = RL.poemMark(pm.title)
			if (pm.no !== m.no) err('H3', '诗《' + pm.title + '》关系页号 ' + pm.no + ' 与 poemMark ' + m.no + ' 不一致')
			if (pm.yearShown !== m.yearShown) err('H3', '诗《' + pm.title + '》关系页写作「' + pm.yearShown + '」，poemMark 写作「' + m.yearShown + '」——同一页两处两种年份口径')
			poemCrossChecked++
		}
	}

	// H4 事件号：号就是 eventId，形状合法且唯一；形状不对的输入必须被拒
	const evSeen = new Set()
	for (const e of NT.HISTORICAL_EVENTS) {
		if (!SC.isEventNo(e.eventId)) err('H4', '事件号「' + e.eventId + '」不是 EVT-TANG-NNNN 形状')
		if (evSeen.has(e.eventId)) err('H4', '事件号重复：' + e.eventId)
		evSeen.add(e.eventId)
		if (RL.eventArchiveNo(e.eventId) !== e.eventId) err('H4', e.eventId + ' 过了一遍出口就变样了：' + RL.eventArchiveNo(e.eventId))
	}
	if (RL.eventArchiveNo('EVT-1') !== '') err('H4', '非法形状「EVT-1」竟然通过了校验')

	// H5 头像文件：号能给出、图却 404，等于承诺了渲染不出来的东西
	const avatarDir = join(ROOT, 'friends', 'static', 'avatars')
	const avatarFiles = new Set(existsSync(avatarDir) ? readdirSync(avatarDir).map((f) => f.toLowerCase()) : [])
	if (avatarFiles.size === 0) err('H5', 'friends/static/avatars 读不到文件，全部头像都会走「无肖像资料」')
	let avatarMissing = 0
	for (const p of FD.FRIEND_PROFILES) {
		if (!avatarFiles.has(p.key.toLowerCase() + '.jpg')) { warn('H5w', p.key + ' 无头像文件（' + p.zh + '），页面会显示「无肖像资料，以姓名代显」'); avatarMissing++ }
	}
	if (!avatarFiles.has('libai.jpg')) err('H5', '传主李白没有头像文件，关系网中心圆盘与关系页左侧都是空的')
	say('  → 号：人物 ' + personSeen.size + ' 个（' + SC.LIBAI_PERSON_NO + ' 留给传主）· 关系 ' + relSeen.size + ' 个 · 诗词 ' + poemSeen.size + ' 个 · 事件 ' + evSeen.size + ' 个；跨页比对 诗词行 ' + poemCrossChecked + ' 次 / 同场人物行若干')
	say('     头像文件 ' + avatarFiles.size + ' 张，档案缺图 ' + avatarMissing + ' 人')

	// H6/H7/H8 页面静态闸：号只能来自函数、每个头像旁边得有可见标注、年份不许裸出
	const NOTE_TOKEN = /portraitTag|portraitNote|panoramaNote|PORTRAIT_NOTE/i
	// 这条豁免原来挂在「用户约束：首页暂时不做改动」上。2026-11-14 用户亲手解禁首页入口（任务 #61），
	// 那个前提已经不存在了，所以留着的必须是重新判定过的结论，不能原样不动——
	// 一个已经不成立的前提挂在报告里，读到的每个人都会被它骗一次。
	// 重新实测：首页这一处 {{ row.year }} 绑的是 LIBAI_TRAJECTORY 场景的 year，而这一层把 year 声明成
	// string、值里带着「约」「—」（'约705—715年'），精度本来就没丢——所以它不是违例，
	// 是下面那条正则分不出「字符串年份」和「整数年份」。
	// 于是判定改成量出来的：逐个场景实测 year 的类型，出现非 string 就按硬错走；
	// 锚点漂了（首页不再用 sc.year 喂这一格）同样硬错——豁免失效必须被发现，不许静默放行。
	const STR_YEAR_PAGE = {
		'pages/index/index.uvue': {
			hay: 'year: sc.year,',
			why: '绑的是 LIBAI_TRAJECTORY 场景 year（声明为 string，值里带「约／—」）',
			measure: () => {
				let n = 0
				const bad = []
				for (const st of TD.LIBAI_TRAJECTORY) {
					for (const sc of (st.scenes || [])) {
						n++
						if (typeof sc.year !== 'string' || sc.year.length === 0) bad.push(st.id + '/' + sc.id)
					}
				}
				return { n, bad }
			}
		}
	}
	const pageFiles = []
	const walk = (dir) => {
		if (!existsSync(dir)) return
		for (const f of readdirSync(dir, { withFileTypes: true })) {
			const p = join(dir, f.name)
			if (f.isDirectory()) { if (f.name !== 'node_modules' && f.name !== 'unpackage') walk(p) }
			else if (f.name.endsWith('.uvue')) pageFiles.push(p)
		}
	}
	for (const dir of [join(ROOT, 'friends', 'pages'), join(ROOT, 'pages')]) walk(dir)
	if (pageFiles.length === 0) err('H6', '一个 .uvue 页面都没扫到，这一节等于没跑')
	let imgSites = 0
	let canvasViews = 0
	let bareYear = 0
	let stringYear = 0
	let strYearHit = ''
	let literalNo = 0
	for (const pf of pageFiles) {
		const rel = fwd(pf).replace(fwd(ROOT) + '/', '')
		const src = readFileSync(pf, 'utf8')
		const tStart = src.indexOf('<template>')
		const tEnd = src.lastIndexOf('</template>')
		const tpl = tStart >= 0 && tEnd > tStart ? src.slice(tStart, tEnd) : ''
		const lines = tpl.split(/\r?\n/)

		if (/function\s+pad4\b/.test(src)) err('H6', rel + ' 页面里自己写了 pad4，号必须走 libai_relations 的出口')
		if (/'NO\.\s|NO\.\s*\{\{/.test(src)) err('H6', rel + ' 页面里还在拼「NO. 」旧格式，与 PNNNN 号并存会让两处对不上')
		if (/'P\d{4}'|"R\d{4}"|'POEM-\d{4}'|'EVT-TANG-\d{4}'/.test(src)) err('H6', rel + ' 页面里硬编码了一个号')

		// 每个头像 <image> 站点：从它到下一个头像站点（或后 20 行）之间必须有可见标注 token
		const imgIdx = []
		for (let i = 0; i < lines.length; i++) {
			if (/<image\b[^>]*class="[^"]*(avatar|portrait)/i.test(lines[i])) imgIdx.push(i)
		}
		for (const i of imgIdx) {
			imgSites++
			const next = imgIdx.filter((j) => j > i)[0]
			const stop = next === undefined ? Math.min(lines.length - 1, i + 20) : next
			let found = false
			for (let k = i; k <= stop; k++) if (NOTE_TOKEN.test(lines[k])) { found = true; break }
			if (!found) err('H7', rel + ' 第 ' + (i + 1) + ' 行的头像旁边没有可见的形象标注文字（往后再看 ' + (stop - i) + ' 行也没有）')
		}

		// canvas 画的圆盘挂不了逐人标签，但画布下方必须有一句整句说明。
		// 只有「画布真的把人像画上去」才要求这句——首页 canvas 只画地形图，硬要求它加标注是我规则写宽了。
		const drawsPortrait = /drawImage\s*\([^)]*(avatar|portrait|headImg|imgReady)/i.test(src)
			|| /(avatar|portrait)Image/i.test(src)
		if (/<canvas\b/.test(tpl) && drawsPortrait && !NOTE_TOKEN.test(tpl)) {
			err('H7', rel + ' 用 canvas 画了人像，画布周围却没有一句可见的形象标注')
			canvasViews++
		} else if (/<canvas\b/.test(tpl) && drawsPortrait) {
			canvasViews++
		}

		// 字面号：模板里（去掉 {{ }} 之后）出现 P0002 / POEM-0001 这类文本，说明有人在页面上手抄了一个号。
		// 上面那条正则只抓得到带引号的 JS 字符串，抓不到纯文本节点——纯文本恰恰是最常见的抄法。
		for (let i = 0; i < lines.length; i++) {
			const bare = lines[i].replace(/\{\{[^}]*\}\}/g, ' ')
			const m = bare.match(/\b(P\d{4}|R\d{4}|POEM-\d{4}|EVT-TANG-\d{4})\b/)
			if (!m) continue
			literalNo++
			err('H9', rel + ' 第 ' + (i + 1) + ' 行把号「' + m[1] + '」当文字写死在模板里；号只能从 archiveNo/relationId/poemMark/eventArchiveNo 读出来')
		}

		// 裸年份：{{ x.year }} 这类直读原始整数年，绕开了 yearText() 出口
		for (let i = 0; i < lines.length; i++) {
			const m = lines[i].match(/\{\{[^}]*\byear\b[^}]*\}\}/)
			if (!m) continue
			bareYear++
			const rule = STR_YEAR_PAGE[rel]
			if (rule) {
				// 一个站点只报一条：豁免不成立时既有具体原因、也仍然算违例，但别把同一个点说两遍。
				if (src.indexOf(rule.hay) < 0) {
					err('H8', rel + ' 第 ' + (i + 1) + ' 行直读 .year，而它的「字符串年份」豁免锚点「' + rule.hay
						+ '」在页面里已经找不到：绑法改了就要重新判定这条豁免，不许照旧放行')
					continue
				}
				const mm = rule.measure()
				if (mm.bad.length > 0) {
					err('H8', rel + ' 第 ' + (i + 1) + ' 行直读 .year，且实测 ' + mm.bad.length + ' 个场景 year 不是非空字符串（'
						+ mm.bad.slice(0, 3).join('、') + '）：这一处真是裸整数，年份必须走 yearText() 出口，否则精度全丢')
					continue
				}
				stringYear++
				strYearHit = rel + ' 第 ' + (i + 1) + ' 行 ' + m[0].trim() + ' ← ' + rule.why + '；场景 year 实测 ' + mm.n + ' 个，非 string 0 个'
				continue
			}
			err('H8', rel + ' 第 ' + (i + 1) + ' 行直读 .year（' + m[0].trim() + '），年份必须走 yearText()/yearShown 出口，否则精度全丢')
		}
	}
	say('  → 页面闸：扫 ' + pageFiles.length + ' 个 .uvue，头像 <image> 站点 ' + imgSites + ' 个逐个查标注，canvas 人像视图 ' + canvasViews + ' 个查整句标注，'
		+ '模板写死号 ' + literalNo + ' 处，年份正则命中 ' + bareYear + ' 处（硬错 ' + (bareYear - stringYear) + ' / 实测为字符串年份 ' + stringYear + '）')
	if (stringYear > 0) {
		say('     字符串年份那一处的口径：' + strYearHit)
		say('     口径变更：解禁首页前这 ' + stringYear + ' 处是按用户约束「首页暂时不做改动」降级成提示的，理由已经随约束一起作废；'
			+ '现在改成按数据类型实测，锚点漂了或场景 year 变成 number 都会硬错。')
	}
}

// ============ 十三、本地收藏（阶段 1.4 验收，硬错） ============
const SV = mod.M11
head('十三、本地收藏（阶段 1.4 验收，硬错）')
say('  口径：本地只存 kind + ref + 收藏时刻，标题 / 号 / 年份 / 状态一律现取现算。存快照的结局是数据表一改，')
say('       收藏页就出现「两个杜甫」；代价是引用会失效，失效条目必须显式渲染成「查不到」，不许悄悄少一条。')
say('       全项目一个存储 key（' + SV.SAVED_KEY + '），读写只有 readSaved/writeSaved 这一对函数；')
say('       kind 只认 SAVED_KINDS 三个值——页面把 kind 拼错不报错，只是存进一条永远读不出来的记录。')
say('       取消收藏的二次确认（uni.showModal）是页面的职责，数据层保持纯函数，')
say('       门禁才能直接验集合本身，而不是验一次点击的副作用。')
{
	// 假存储：把 uni.*StorageSync 换成一张 Map，让门禁跑的是页面那一条代码路径，不是另一份「测试专用」实现
	const fakeStore = new Map()
	globalThis.uni = {
		getStorageSync: (k) => (fakeStore.has(k) ? fakeStore.get(k) : ''),
		setStorageSync: (k, v) => { fakeStore.set(k, v) }
	}
	const SEP = '\u0001'
	const mk = (kind, ref, at) => ({ kind: kind, ref: ref, at: at })
	const PK = SV.SAVED_KIND_PERSON, KDK = SV.SAVED_KIND_POEM, EK = SV.SAVED_KIND_EVENT

	// I1 序列化保真：写的行读不回自己，收藏就在下次冷启动时蒸发
	const probe = [mk(PK, 'libai', 1700000000000), mk(KDK, Object.keys(FD.FRIEND_POEMS)[0], 2), mk(EK, NT.HISTORICAL_EVENTS[0].eventId, 3)]
	const back = SV.parseSaved(SV.serializeSaved(probe))
	if (back.badRows !== 0) err('I1', '自己写的行读出自己 ' + back.badRows + ' 条坏行，收藏会在冷启动时蒸发')
	if (back.items.length !== probe.length) err('I1', '写 ' + probe.length + ' 条读回 ' + back.items.length + ' 条')
	for (let i = 0; i < probe.length; i++) {
		if (back.items[i].kind !== probe[i].kind || back.items[i].ref !== probe[i].ref || back.items[i].at !== probe[i].at)
			err('I1', '第 ' + (i + 1) + ' 条往返后变了形：' + JSON.stringify(back.items[i]))
	}
	if (SV.parseSaved('').items.length !== 0 || SV.parseSaved('').badRows !== 0) err('I1', '空存储应读出「0 条 0 坏行」')
	// 读不懂的行必须被数出来：老版本写过别的格式时，用户有权知道少了几条，而不是界面默默变短
	const dirty = SV.parseSaved([
		PK + SEP + 'libai' + SEP + '1',
		'这一行压根没有分隔符',
		KDK + SEP + SEP + '2',
		EK + SEP + 'x' + SEP + 'abc',
		'book' + SEP + 'y' + SEP + '3'
	].join('\n'))
	if (dirty.items.length !== 1) err('I1', '五行脏数据认出了 ' + dirty.items.length + ' 条（应只认 1 条）')
	if (dirty.badRows !== 4) err('I1', '坏行数记的是 ' + dirty.badRows + '（应 4）——坏行不计数就是静默吞收藏')
	// 分隔符撞进 ref，整行会被切成四段丢掉：真实 key / 诗题 / 事件号里不许有这两个字符
	let sepHit = 0
	const chkSep = (where, s) => {
		if (s.indexOf(SEP) >= 0 || s.indexOf('\n') >= 0) { sepHit++; err('I1', where + ' 含控制字符，这条收藏序列化后读不回来') }
	}
	for (const p of FD.FRIEND_PROFILES) chkSep('人物 key ' + p.key, p.key)
	for (const t of Object.keys(FD.FRIEND_POEMS)) chkSep('诗题《' + t + '》', t)
	for (const e of NT.HISTORICAL_EVENTS) chkSep('事件号 ' + e.eventId, e.eventId)
	const refCount = FD.FRIEND_PROFILES.length + Object.keys(FD.FRIEND_POEMS).length + NT.HISTORICAL_EVENTS.length
	say('  → I1 序列化：三类各 1 条往返一致；脏数据 5 行认 1 条、计 4 条坏行；' + refCount + ' 个真实 ref 不含分隔符')

	// I2 类别口径：拒绝必须给可见理由，否则页面上就是一片没有反馈的哑按钮
	if (SV.SAVED_KINDS.length !== 3) err('I2', '收藏应分人物 / 诗词 / 事件三类，实为 ' + SV.SAVED_KINDS.length + ' 类')
	if (SV.SAVED_KINDS.length !== SV.SAVED_KIND_LABELS.length) err('I2', 'kind 与标签条数不等，tab 名字会错位')
	for (const k of SV.SAVED_KINDS) if (SV.savedKindLabel(k) === '未知类别') err('I2', k + ' 是合法 kind 却没有标签')
	fakeStore.clear()
	const badKind = SV.toggleSaved('persons', 'libai')
	if (badKind.ok) err('I2', '拼错的 kind「persons」被收下了——它存进去就永远读不出来，而且不报错')
	if (badKind.reason.length === 0) err('I2', '非法 kind 被拒却没给可见理由')
	const emptyRef = SV.toggleSaved(PK, '')
	if (emptyRef.ok) err('I2', '空 ref 也能收藏，页面上就多了点不动的行')
	if (emptyRef.reason.length === 0) err('I2', '空 ref 被拒却没给理由')
	if (fakeStore.size !== 0) err('I2', '两次非法调用之后存储被写过：非法输入不该留下痕迹')
	say('  → I2 类别：' + SV.SAVED_KINDS.map((k) => k + '=' + SV.savedKindLabel(k)).join(' / ') + '；非法 kind 与空 ref 均拒写并给出理由')

	// I3 集合运算 + 冷启动 + 上限
	fakeStore.clear()
	const onePerson = FD.FRIEND_PROFILES[0].key
	const onePoem = Object.keys(FD.FRIEND_POEMS)[0]
	const oneEvent = NT.HISTORICAL_EVENTS[0].eventId
	const t1 = SV.toggleSaved(PK, onePerson)
	const t2 = SV.toggleSaved(KDK, onePoem)
	const t3 = SV.toggleSaved(EK, oneEvent)
	if (!t1.ok || !t1.nowSaved) err('I3', '收藏第一条人物就失败：' + t1.reason)
	if (!t2.ok || !t2.nowSaved) err('I3', '收藏第一条诗词就失败：' + t2.reason)
	if (!t3.ok || !t3.nowSaved) err('I3', '收藏第一条事件就失败：' + t3.reason)
	// 「冷启动」在 Node 里只能验到这一层：模块不许留内存缓存，每次读都从存储文本重算。
	// 真机上杀进程重开仍要在开发者工具里点一次，这一条报告不会替它背书。
	const cold = SV.readSaved()
	if (cold.length !== 3) err('I3', '读回 ' + cold.length + ' 条（应 3 条）——要么写漏了，要么模块自己缓存了一份')
	if (SV.countSaved(cold, KDK) !== 1) err('I3', '分类计数走偏（诗词应 1 条，实得 ' + SV.countSaved(cold, KDK) + '），tab 角标就会骗人')
	if (!SV.isSaved(cold, PK, onePerson)) err('I3', 'isSaved 认不出刚写进去的条目，按钮重进页面后会跳回「收藏」')
	const un = SV.toggleSaved(KDK, onePoem)
	if (!un.ok || un.nowSaved) err('I3', '再点一次没取消掉收藏')
	if (SV.readSaved().length !== 2) err('I3', '取消后剩 ' + SV.readSaved().length + ' 条（应 2 条）')
	fakeStore.set(SV.SAVED_KEY, SV.serializeSaved([mk(PK, 'dupe', 1), mk(PK, 'dupe', 2)]))
	if (SV.distinctSavedCount(SV.readSaved()) !== 1) err('I3', '同一实体被写过两次就重复计数')
	// 上限：拒绝写入并说清为什么，比悄悄丢掉最早的条目诚实
	const big = []
	for (let i = 0; i < SV.SAVED_MAX; i++) big.push(mk(PK, 'p' + i, i))
	fakeStore.set(SV.SAVED_KEY, SV.serializeSaved(big))
	const over = SV.toggleSaved(PK, '再多一条')
	if (over.ok) err('I3', '超过上限 ' + SV.SAVED_MAX + ' 条还写得进去：要么截断要么静默丢，两种都不该发生')
	if (over.reason.length === 0) err('I3', '撞上限却没给可见理由')
	if (SV.readSaved().length !== SV.SAVED_MAX) err('I3', '撞上限时条数变成 ' + SV.readSaved().length + '，说明不是「拒绝」而是「偷偷改」')
	for (const k of fakeStore.keys()) if (k !== SV.SAVED_KEY) err('I3', '存储里冒出第二个 key「' + k + '」：冷启动就是两份互看不见的收藏')
	say('  → I3 集合：三类各写 1 条 → 读回 3 条 → 取消 1 条剩 2 条；重复引用去重成 1；'
		+ '上限 ' + SV.SAVED_MAX + ' 条拒写；key 只有一个（' + SV.SAVED_KEY + '）')

	// I4 现取现算：收藏页显示的号 / 标题 / 状态必须是档案当前值，不是收藏那一刻的快照
	// 阶段 1.5 起诗词类改对诗目总表（PM.poemCatalog）逐条比，不再只对 FRIEND_POEMS 那 10 首——
	// 收藏页现在能收存目行，口径就得跟着换成「总表认不认识这一条」。
	fakeStore.clear()
	let i4Person = 0, i4Poem = 0, i4Event = 0, i4Reject = 0, i4OnlyTitle = 0
	for (const p of FD.FRIEND_PROFILES) {
		const r = SV.resolveSavedItem(PK, p.key, 1)
		i4Person++
		if (r.stale || !r.linkable) { err('I4', p.key + ' 有档案却在收藏页失效'); continue }
		if (r.no !== RL.personArchiveNo(p.key)) err('I4', p.key + ' 收藏页号 ' + r.no + ' 与 personArchiveNo ' + RL.personArchiveNo(p.key) + ' 不一致')
		if (r.title !== p.zh) err('I4', p.key + ' 收藏页标题「' + r.title + '」与档案「' + p.zh + '」不是同一个人')
		if (r.meta.length === 0) err('I4', p.key + ' 收藏行没有一行副信息')
	}
	const ghost = SV.resolveSavedItem(PK, '查无此人', 1)
	if (!ghost.stale || ghost.linkable) err('I4', '查无此人却还能跳详情')
	if (ghost.no.length !== 0) err('I4', '失效条目被补了一个号「' + ghost.no + '」——号只能发给真实体')
	if (ghost.meta.length === 0) err('I4', '失效条目没说清为什么点不动')
	i4Reject++
	// 诗词表里的每一首都必须在总表里认得出来：认不出来就是收藏页收了条能点开却看不见正文的死链
	for (const t of Object.keys(FD.FRIEND_POEMS)) {
		if (PM.poemByTitle(t) == null) err('I4', '《' + t + '》在诗词表里，诗目总表却不认——收藏行会走「已失效」')
	}
	for (const row of PM.poemCatalog()) {
		const t = row.title
		const r = SV.resolveSavedItem(KDK, t, 1)
		i4Poem++
		if (r.stale || !r.linkable) { err('I4', '诗目总表里的《' + t + '」在收藏页却失效'); continue }
		if (r.title !== t) err('I4', '收藏行标题「' + r.title + '」和总表「' + t + '」不是一个名字')
		if (r.no !== row.no) err('I4', '诗《' + t + '》收藏页号「' + r.no + '」与总表「' + row.no + '」不一致')
		if (FD.FRIEND_POEMS[t] != null) {
			const m = RL.poemMark(t)
			if (r.no !== m.no) err('I4', '诗《' + t + '》总表号「' + row.no + '」与 poemMark「' + m.no + '」打架，一个诗两个号')
		}
		const isFull = row.tier === PM.TIER_FULL
		if (!isFull) i4OnlyTitle++
		if (!isFull && r.statusLabel.length === 0) err('I4', '非全文的《' + t + '》收藏行没标「内容待补」')
		if (isFull && r.statusLabel.length !== 0) err('I4', '有全文的《' + t + '》收藏行却挂着「' + r.statusLabel + '」')
		if (row.yearShown.length > 0 && r.meta.indexOf(row.yearShown) !== 0) err('I4', '诗《' + t + '》收藏行写作「' + r.meta + '」，yearShown「' + row.yearShown + '」没排在最前')
	}
	const ghostPoem = SV.resolveSavedItem(KDK, '这部集子里没有这首', 1)
	if (!ghostPoem.stale || ghostPoem.no.length !== 0 || ghostPoem.linkable) err('I4', '查不到的诗题被发了号或还能点开')
	i4Reject++
	for (const e of NT.HISTORICAL_EVENTS) {
		const r = SV.resolveSavedItem(EK, e.eventId, 1)
		i4Event++
		if (r.stale || !r.linkable) { err('I4', '事件 ' + e.eventId + ' 在收藏页失效'); continue }
		if (r.no !== e.eventId) err('I4', '事件号过了一遍出口就变成 ' + r.no)
		if (r.statusLabel !== SC.contentStatusLabel(e.contentStatus)) err('I4', '事件 ' + e.eventId + ' 收藏行状态「' + r.statusLabel + '」与 contentStatusLabel 不一致')
		const yr = RL.eventYearShown(e.startYear, e.startPrecision, e.endYear, e.endPrecision, e.timeDescription)
		if (yr.length > 0 && r.meta.indexOf(yr) !== 0) err('I4', '事件 ' + e.eventId + ' 收藏行「' + r.meta + '」的年份不是 eventYearShown 给的「' + yr + '」')
	}
	const ghostEvent = SV.resolveSavedItem(EK, NT.HISTORICAL_EVENTS[0].eventId.replace(/\d{4}$/, '9999'), 1)
	if (!ghostEvent.stale || ghostEvent.linkable) err('I4', '事件表里没有的号却给了可点的收藏行')
	i4Reject++
	const wrongKind = SV.resolveSavedItem('book', 'x', 1)
	if (!wrongKind.stale || wrongKind.meta.length === 0) err('I4', '未知类别的收藏行既不失效也不解释，页面就成了哑弹')
	i4Reject++
	say('  → I4 现取现算：人物 ' + i4Person + ' · 诗词 ' + i4Poem + '（改对诗目总表逐条比，不再只查 FRIEND_POEMS 那 '
		+ Object.keys(FD.FRIEND_POEMS).length + ' 首）· 事件 ' + i4Event + '，逐条比对号 / 标题 / 年份 / 状态；'
		+ i4Reject + ' 种查不到的引用（人 / 诗 / 事件 / 未知类别）逐个验「不可点 + 有一句解释 + 不给号」；'
		+ i4OnlyTitle + ' 条非全文行标「内容待补」而不是发一个号把它伪装成已收全')

	// I5 事件浏览表：事件档案页还没做，收藏页只能给速览 + 浏览全部，且不许把考订中写成成品
	const browse = SV.eventBrowseList()
	if (browse.length !== NT.HISTORICAL_EVENTS.length) err('I5', '事件浏览表 ' + browse.length + ' 条，事件表却有 ' + NT.HISTORICAL_EVENTS.length + ' 条')
	let browseAsc = true
	let browsePrevYear = -1
	for (const b of browse) {
		if (b.stale || b.no !== b.ref) { err('I5', '事件 ' + b.ref + ' 在浏览表里失效'); continue }
		const e = NT.eventById(b.ref)
		if (e == null) { err('I5', '浏览表里的 ' + b.ref + ' 反查不到事件表'); continue }
		if (e.startYear < browsePrevYear) browseAsc = false
		browsePrevYear = e.startYear
	}
	if (!browseAsc) err('I5', '事件浏览表没按起始年正序，空态引导就是一份乱序清单')
	say('  → I5 事件浏览：' + browse.length + ' 条全量、按 startYear 正序；状态标签原样带出「'
		+ [...new Set(browse.map((b) => b.statusLabel))].filter((s) => s.length > 0).join('/') + '」')

	// I6 页面闸：口径写在数据层里不算数，页面绕过去才算破
	const uv = []
	const walkUvue = (dir) => {
		if (!existsSync(dir)) return
		for (const f of readdirSync(dir, { withFileTypes: true })) {
			const p = join(dir, f.name)
			if (f.isDirectory()) { if (f.name !== 'node_modules' && f.name !== 'unpackage') walkUvue(p) }
			else if (f.name.endsWith('.uvue')) uv.push(p)
		}
	}
	for (const dir of [join(ROOT, 'friends', 'pages'), join(ROOT, 'pages')]) walkUvue(dir)
	if (uv.length === 0) err('I6', '一个 .uvue 都没扫到，这一节等于没跑')
	let saveEntryPages = 0
	let noConfirm = 0
	let storageCalls = 0
	let keyLits = 0
	let kindLits = 0
	let localAuthor = 0
	let localPortraitTernary = 0
	for (const pf of uv) {
		const rel = fwd(pf).replace(fwd(ROOT) + '/', '')
		const src = readFileSync(pf, 'utf8')
		const touchesSave = /(toggleSaved|removeSaved)\s*\(/.test(src)
		if (touchesSave) saveEntryPages++
		// 「取消要二次确认」只能验到这一层：页面里出现收藏读写就必须有一句 uni.showModal(。
		// 正则管不了它是不是真的挂在取消分支上，所以这条是代理指标，真机仍要点一次。
		if (touchesSave && !/uni\.showModal\s*\(/.test(src)) { noConfirm++; err('I6', rel + ' 能取消收藏却没有 uni.showModal：二次确认是验收项，不是可选项') }
		const sm = src.match(/uni\.(setStorageSync|getStorageSync|removeStorageSync|clearStorage)\b/g)
		if (sm) { storageCalls += sm.length; err('I6', rel + ' 直接调了 ' + [...new Set(sm)].join('/') + '；收藏只能走 readSaved/writeSaved/toggleSaved，两处各写各的就成两份收藏') }
		if (src.indexOf(SV.SAVED_KEY) >= 0) { keyLits++; err('I6', rel + ' 把存储 key 字面量抄进了页面；key 只允许在 libai_saved.ts 出现一次') }
		const litKind = src.match(/(toggleSaved|removeSaved|savedEntryState|isSaved|resolveSavedItem)\s*\(\s*['"]/)
		if (litKind) { kindLits++; err('I6', rel + ' 把类别当字面量传进「' + litKind[1] + '」，请用 SAVED_KIND_PERSON/POEM/EVENT 常量') }
		if (/function\s+authorName\b/.test(src)) { localAuthor++; err('I6', rel + ' 自己定义了一份 authorName；姓名口径只能留在 libai_relations 一处') }
		// 形象短标也一样：页面各自 ternary 一遍 PORTRAIT_* ，迟早出现「图没渲染出来还写着艺术化形象」的那一份
		if (/\?\s*PORTRAIT_[A-Z_]+\s*:\s*PORTRAIT_[A-Z_]+/.test(src)) { localPortraitTernary++; err('I6', rel + ' 页面里自己拼了一遍 PORTRAIT_* 三元式，请改走 portraitShortTag()/portraitNoteFor()') }
	}
	const savedPage = join(ROOT, 'friends', 'pages', 'saved.uvue')
	if (!existsSync(savedPage)) err('I6', 'friends/pages/saved.uvue 不存在，三类收藏无处分别渲染')
	else {
		const ssrc = readFileSync(savedPage, 'utf8')
		for (const cname of ['SAVED_KIND_PERSON', 'SAVED_KIND_POEM', 'SAVED_KIND_EVENT']) {
			if (!ssrc.includes(cname)) err('I6', '收藏页没引用 ' + cname + '：三类分别渲染是验收项，缺一类就是把它并进了别的列表')
		}
		if (!ssrc.includes('SAVED_KIND_LABELS')) err('I6', '收藏页 tab 名字没走 SAVED_KIND_LABELS，会出现第二种叫法')
		if (!ssrc.includes('countSaved')) err('I6', '收藏页角标没走 countSaved，页面自己 filter 一遍就会和函数对不上')
		if (!ssrc.includes('resolveSavedOfKind')) err('I6', '收藏页没按类取列表，而是自己拼了一份')
		if (!ssrc.includes('stale')) err('I6', '收藏页没处理失效条目：引用查不到时页面会显示一行空白，用户不知道少了什么')
	}
	const pagesJson = JSON.parse(readFileSync(join(ROOT, 'pages.json'), 'utf8'))
	const friendsSub = (pagesJson.subPackages || pagesJson.subpackages || []).find((s) => s.root === 'friends')
	let savedRouteOk = false
	if (!friendsSub) err('I6', 'pages.json 里没有 friends 分包，收藏页无处注册')
	else {
		const savedRoute = (friendsSub.pages || []).find((x) => x.path === 'pages/saved')
		savedRouteOk = savedRoute != null
		if (!savedRoute) err('I6', 'pages.json 未注册 friends/pages/saved：收藏页做出来却进不去')
		else if (!savedRoute.style || savedRoute.style.navigationStyle !== 'custom') err('I6', 'friends/pages/saved 没设 navigationStyle: custom，系统导航条会和分包二级导航叠成两条')
	}
	const friendsSrc = readFileSync(join(ROOT, 'friends', 'pages', 'friends.uvue'), 'utf8')
	const entryOk = friendsSrc.indexOf('/friends/pages/saved') >= 0
	if (!entryOk) err('I6', '朋友圈主页没有通往收藏页的入口')
	say('  → I6 页面闸：扫 ' + uv.length + ' 个 .uvue，其中 ' + saveEntryPages + ' 个能读写收藏（缺二次确认 ' + noConfirm + '）；'
		+ '页面直接调 *StorageSync ' + storageCalls + ' 处、抄存储 key ' + keyLits + ' 处、字面量 kind ' + kindLits
		+ ' 处、自定义 authorName ' + localAuthor + ' 处、页面自拼 PORTRAIT_* 三元式 ' + localPortraitTernary + ' 处；'
		+ 'pages.json 注册 pages/saved ' + (savedRouteOk ? '1' : '0') + ' 处，主页入口 ' + (entryOk ? '可达' : '不可达'))
}

// ============ 十四、大唐诗词馆（阶段 1.5 验收，硬错） ============
head('十四、诗目总表与诗词馆页（阶段 1.5 验收）')
{
	const CATS = PM.poemCatalog()
	const hasOwn = (o, k) => Object.prototype.hasOwnProperty.call(o, k)

	// J1 结构：一条诗一行；每一行都带得出出处；出处必须回写得到原表
	const sceneIdSet = new Set()
	for (const st of TD.LIBAI_TRAJECTORY) for (const sc of st.scenes) sceneIdSet.add(sc.id)
	const profKeySet = new Set(FD.FRIEND_PROFILES.map((p) => p.key))
	const evIdSet = new Set(NT.HISTORICAL_EVENTS.map((e) => e.eventId))
	const seenTitle = new Set()
	let j1Dup = 0, j1NoSrc = 0, j1BadSrc = 0, j1SrcTotal = 0
	for (const row of CATS) {
		if (seenTitle.has(row.title)) { j1Dup++; err('J1', '总表里《' + row.title + '》占了两行，列表就会出现两张同名卡') }
		seenTitle.add(row.title)
		if (row.sources.length === 0) { j1NoSrc++; err('J1', '《' + row.title + '》一条出处都没有就进了表：它凭什么在这儿') }
		for (const s of row.sources) {
			j1SrcTotal++
			let ok = false
			if (s.kind === PM.SRC_ANTHOLOGY) ok = hasOwn(FD.FRIEND_POEMS, s.ref)
			else if (s.kind === PM.SRC_EVENT) ok = evIdSet.has(s.ref)
			else if (s.kind === PM.SRC_INTERACTION) ok = /^\d+$/.test(s.ref) && Number(s.ref) < FD.FRIEND_INTERACTIONS.length
			else if (s.kind === PM.SRC_PROFILE) ok = profKeySet.has(s.ref)
			else if (s.kind === PM.SRC_SCENE) ok = sceneIdSet.has(s.ref)
			if (!ok) { j1BadSrc++; err('J1', '《' + row.title + '》的出处 ' + s.kind + '「' + s.ref + '」回写不到原表；页面上写的出处必须查得到') }
			if (s.label.length === 0) err('J1', '《' + row.title + '》有一条出处连名字都没有，页面上就是一块空白')
		}
	}
	say('  → J1 结构：' + CATS.length + ' 行 / ' + j1SrcTotal + ' 条出处，重名 ' + j1Dup + ' · 无出处 ' + j1NoSrc
		+ ' · 出处回写失败 ' + j1BadSrc + '；mention 总数 ' + PM.mentionTotal()
		+ '（口径：一次出现算一条，同一首诗被 3 处提到就是 3 条）')

	// J2 三层不许越层：存目不许有正文，全文只能来自本集，档案号只发给本集收了的诗
	const tc = PM.tierCounts()
	let j2Full = 0, j2Excerpt = 0, j2Title = 0, j2GhostFull = 0, j2FakeNo = 0
	for (const row of CATS) {
		if (row.tier === PM.TIER_FULL) j2Full++
		else if (row.tier === PM.TIER_EXCERPT) j2Excerpt++
		else j2Title++
		if (row.tier === PM.TIER_TITLE_ONLY && row.lines.length > 0) err('J2', '存目的《' + row.title + '》却带着 ' + row.lines.length + ' 句正文')
		if (row.tier === PM.TIER_FULL && !hasOwn(FD.FRIEND_POEMS, row.title)) { j2GhostFull++; err('J2', '《' + row.title + '》标成全文，但本集里没有它——全文只能来自 FRIEND_POEMS') }
		if (row.no.length > 0 && !hasOwn(FD.FRIEND_POEMS, row.title)) { j2FakeNo++; err('J2', '《' + row.title + '》不在本集里却领了档案号 ' + row.no + '；号只能发给编过目的条目') }
		if (row.no.length > 0 && row.no !== RL.poemArchiveNo(row.title)) err('J2', '《' + row.title + '》总表号 ' + row.no + ' 与 poemArchiveNo ' + RL.poemArchiveNo(row.title) + ' 不一致')
		if (row.lineCount !== row.lines.length) err('J2', '《' + row.title + '》lineCount ' + row.lineCount + ' 与正文 ' + row.lines.length + ' 句不符')
		if (row.tier !== PM.TIER_FULL && row.linesEn.length > 0) err('J2', '《' + row.title + '》没有整篇本文，却备着英文对照')
		const unknownShown = row.authorShown === PM.AUTHOR_UNKNOWN
		const unknownFrom = PM.authorFromLabel(row.authorFrom).indexOf('作者待考') === 0
		if (unknownShown !== unknownFrom) err('J2', '《' + row.title + '》作者显示「' + row.authorShown + '」与来源说明「' + PM.authorFromLabel(row.authorFrom) + '」不是一回事')
		if (row.statusShown.length === 0) err('J2', '《' + row.title + '》没有内容状态：读者无从知道这一条到没到位')
	}
	if (tc.total !== CATS.length) err('J2', 'tierCounts.total ' + tc.total + ' ≠ 总表行数 ' + CATS.length)
	if (tc.full !== j2Full || tc.excerpt !== j2Excerpt || tc.titleOnly !== j2Title) err('J2', 'tierCounts 分层数与逐行数出来的对不上')
	if (j2Full !== Object.keys(FD.FRIEND_POEMS).length) {
		err('J2', '全文层 ' + j2Full + ' 行，本集却收了 ' + Object.keys(FD.FRIEND_POEMS).length + ' 首——有一边在撒谎')
	}
	say('  → J2 分层：全文 ' + j2Full + ' · 摘句 ' + j2Excerpt + ' · 存目 ' + j2Title
		+ '；越层写正文 ' + j2GhostFull + ' · 给存目发号 ' + j2FakeNo
		+ '（口径：全文只认 FRIEND_POEMS，编号只发给编过目的条目）')

	// J3 chips 与筛选：计数口径只有一种，chip 之和必须等于行数
	const chipN = (c) => Number(String(c.count).replace(/[()]/g, ''))
	const catChips = PM.categoryChips()
	const tierChips = PM.tierChips()
	const catSum = catChips.filter((c) => c.key !== 'all').reduce((a, c) => a + chipN(c), 0)
	const tierSum = tierChips.filter((c) => c.key !== 'all').reduce((a, c) => a + chipN(c), 0)
	if (catSum !== CATS.length) err('J3', '分类 chip 相加 ' + catSum + ' ≠ 总表 ' + CATS.length + ' 行，页面角标会少算')
	if (tierSum !== CATS.length) err('J3', '层级 chip 相加 ' + tierSum + ' ≠ 总表 ' + CATS.length + ' 行')
	if (chipN(catChips[0]) !== CATS.length || chipN(tierChips[0]) !== CATS.length) err('J3', '「全部」chip 写的不是总表行数')
	for (const c of catChips.concat(tierChips)) {
		if (!/^#[0-9a-fA-F]{6}$/.test(c.ink)) err('J3', 'chip「' + c.label + '」的文字色不是合法的六位色值：' + c.ink)
		if (!/^#[0-9a-fA-F]{6}$/.test(c.figure)) err('J3', 'chip「' + c.label + '」的语义色不是合法的六位色值：' + c.figure)
	}
	// 分类那一行每枚 chip 都画一个色点，点与点撞色就等于「这两类是一类」——只能比点，不比文字
	// （原先这里写的是「ink 与 figure 不许相同」，那是我给 i164 稿子编的规矩：思乡怀人 #8C3224、
	//   边塞军旅 #596E66 在稿子里前景色就是语义色，硬报错的是闸，不是数据。）
	const j3Dot = {}
	let j3DotDup = 0
	for (const c of catChips) {
		const k = c.figure.toLowerCase()
		if (j3Dot[k] != null) { j3DotDup++; err('J3', '分类「' + c.label + '」与「' + j3Dot[k] + '」用了同一个语义色 ' + c.figure + '，色点分不出两类') }
		else j3Dot[k] = c.label
	}
	const badCat = PM.invalidCategoryKeys()
	const badTheme = PM.invalidThemeKeys()
	if (badCat.length > 0) err('J3', '非法分类 key：' + badCat.join('/'))
	if (badTheme.length > 0) err('J3', '非法专题 key：' + badTheme.join('/'))
	const phantom = PM.phantomEditTitles()
	const dupEdit = PM.duplicateEditTitles()
	const badAuthor = PM.unknownEditAuthorKeys()
	if (phantom.length > 0) err('J3', '编辑归位表指向了数据里不存在的题名：' + phantom.join('/'))
	if (dupEdit.length > 0) err('J3', '编辑归位表有重复题名：' + dupEdit.join('/'))
	if (badAuthor.length > 0) err('J3', '编辑归位表写了查不到的人物 key：' + badAuthor.join('/'))
	const conflicts = PM.poemConflicts()
	for (const c of conflicts) err('J3', '数据自相矛盾：《' + c.title + '》' + c.detail)
	say('  → J3 计数：分类 chip ' + catChips.length + ' 枚合计 ' + catSum + ' · 层级 chip ' + tierChips.length + ' 枚合计 ' + tierSum
		+ '（两者都等于 ' + CATS.length + '）；非法分类 ' + badCat.length + ' · 非法专题 ' + badTheme.length
		+ ' · 幽灵归位 ' + phantom.length + ' · 重复归位 ' + dupEdit.length + ' · 未知作者 key ' + badAuthor.length
		+ ' · 数据冲突 ' + conflicts.length + '；未归位题名 ' + PM.poemUneditedTitles().length
		+ ' 条（允许存在，页面显示为 待归类／作者待考，交给阶段 4 校订表签字）')
	say('  → J3 色点：分类行 ' + catChips.length + ' 枚 chip 各画一个语义色点，去重后 ' + Object.keys(j3Dot).length
		+ ' 种，撞色 ' + j3DotDup + ' 处（口径：只比色点，不比文字色——i164 稿里「思乡怀人」「边塞军旅」的前景色本来就等于语义色）')

	// J4 排序不许骗人：界面写出了数字，排序就必须用那个数字；界面只给年号，排序年就是「索引值」
	// 注记层自己写明过这条口径（libai_annotations.ts:439「数据文件所用 748 为索引值，非结论」），
	// 所以「天宝中」用 742 排是合法的——只要 9999 从不显示给人看、且「系年待考」整块沉底。
	const PENDING_Y = '系年待考'
	let j4Pending = 0, j4Leak = 0, j4EraIdx = 0
	for (const row of CATS) {
		const shown = String(row.yearShown).match(/\d{3,4}/g) || []
		const pending = row.yearShown.indexOf(PENDING_Y) >= 0
		if (pending) {
			j4Pending++
			if (row.sortYear !== 9999) { j4Leak++; err('J4', '《' + row.title + '》显示「' + row.yearShown + '」，排序年却是 ' + row.sortYear + '，会被排进有年的那一堆里') }
		} else if (shown.length > 0) {
			if (row.sortYear === 9999) { err('J4', '《' + row.title + '》显示得出年份「' + row.yearShown + '」却排进无年桶') }
			else if (shown.indexOf(String(row.sortYear)) < 0) { j4Leak++; err('J4', '《' + row.title + '》界面显示「' + row.yearShown + '」（数字 ' + shown.join('/') + '），排序却用界面上看不见的 ' + row.sortYear + '——读者按看到的数看先后') }
		} else {
			// 只有年号（天宝中／天宝年间）：没有数字可对照，排序年只能是索引值
			if (row.sortYear === 9999) j4EraIdx++
			else if (row.sortYear < 618 || row.sortYear > 907) err('J4', '《' + row.title + '》的索引排序年 ' + row.sortYear + ' 落在唐以外的年份，年号↔索引对不上')
		}
	}
	// 列表的排序口径是「先分层、层内按年」：全文 → 摘句 → 存目，每层内 sortYear 正序、9999 在本层沉底
	// （总表不是整表按年排——把 10 首能真读到的全文顶在前面，是这一页给读者的第一顺位）
	const tierRank = (t) => (t === PM.TIER_FULL ? 0 : (t === PM.TIER_EXCERPT ? 1 : 2))
	let j4TierOrder = true, j4Monotone = true, j4TailBad = 0
	const lastRank = []
	const lastYear = [null, null, null]
	const seen9999 = [false, false, false]
	for (const row of CATS) {
		const rk = tierRank(row.tier)
		const prevRank = lastRank.length > 0 ? lastRank[lastRank.length - 1] : -1
		if (rk < prevRank) j4TierOrder = false
		lastRank.push(rk)
		if (lastYear[rk] != null && row.sortYear < lastYear[rk]) j4Monotone = false
		lastYear[rk] = row.sortYear
		if (row.sortYear === 9999) seen9999[rk] = true
		else if (seen9999[rk]) { j4TailBad++; err('J4', '《' + row.title + '》在同层的 9999 行之前排到了后面，无年代没在本层沉底') }
	}
	const undatedBlock = CATS.filter((r) => r.sortYear === 9999).length
	say('  → J4 排序：' + (CATS.length - undatedBlock) + ' 行按 sortYear 正序在前，' + undatedBlock + ' 行 9999 在各自层内沉底'
		+ '（其中显示「' + PENDING_Y + '」' + j4Pending + ' 行、只显示年号且无索引年 ' + j4EraIdx + ' 行）；'
		+ '显示与排序打架 ' + j4Leak + ' 处 · 层内顺序破坏 ' + j4TailBad + ' 处 · 分层主序 ' + (j4TierOrder ? '通过' : '不通过')
		+ ' · 层内年序 ' + (j4Monotone ? '通过' : '不通过')
		+ '（口径：排序键是「层级 → sortYear」；界面显示得出数字的行，sortYear 必须是显示出来的那个数，'
		+ '只显示年号的行按注记层的索引值排，索引值从不上屏，9999 也从不上屏）')

	// J5 搜索与筛选：范围要真覆盖稿子承诺的字段，chip 角标要能被复算
	const q1 = PM.searchPoems('桃花潭', 'all', 'all').map((r) => r.title)
	if (q1.indexOf('赠汪伦') < 0) err('J5', '搜「桃花潭」没命中《赠汪伦》：阶段 1.5 的验收项直接落空')
	const q2 = PM.searchPoems('杜甫', 'all', 'all')
	if (q2.length === 0) err('J5', '搜「杜甫」一条都没有：作者与关联人物没进搜索范围')
	const q3 = PM.searchPoems('不及汪伦送我情', 'all', 'all').map((r) => r.title)
	if (q3.indexOf('赠汪伦') < 0) err('J5', '搜诗句「不及汪伦送我情」没命中《赠汪伦》：诗句不在搜索范围内')
	// 「不及汪伦送我情」既是《赠汪伦》的第四句，也整首躺在它那条 scene 出处的 line 里——
	// 只拿它做探针，把 lines 从搜索范围里摘掉也照样命中。所以要再挑一句「只能从 lines 里搜到」的：
	// 不是首句、不出现在任何出处的 line 里。这一句是运行时从 74 行里挑的，挑不出来就报硬错，不让它悄悄没测。
	// normalize 只去空白、不去标点，所以探针直接用原文那一句：它在 hay 里必然成段子存在，
	// 「摘掉 lines 就搜不到」才是真被验到的，不会被标点差异糊弄过去。
	let j5Line = null
	for (const row of CATS) {
		if (row.lines.length < 2) continue
		const srcAll = row.sources.map((s) => s.line).join('')
		for (let i = 1; i < row.lines.length; i++) {
			const ln = row.lines[i]
			if (ln.length < 6) continue
			if (srcAll.indexOf(ln) >= 0 || row.firstLine.indexOf(ln) >= 0) continue
			j5Line = { title: row.title, line: ln, from: '第 ' + (i + 1) + ' 句' }
			break
		}
		if (j5Line != null) break
	}
	if (j5Line == null) {
		err('J5', '挑不出一句「只能从 lines 里才搜得到」的诗行——诗句这一档搜索范围没法单独验证，要么数据全是转引、要么挑法该改')
	} else {
		const q4 = PM.searchPoems(j5Line.line, 'all', 'all').map((r) => r.title)
		if (q4.indexOf(j5Line.title) < 0) err('J5', '搜《' + j5Line.title + '》' + j5Line.from + '「' + j5Line.line + '」没命中：正文句子不在搜索范围里（这一句在诗名/出处里都查不到）')
	}
	if (PM.searchPoems('这一串字不可能出现在诗里', 'all', 'all').length !== 0) err('J5', '乱码查询也有命中，说明匹配走了兜底')
	if (PM.searchPoems('  桃花潭  ', 'all', 'all').length !== q1.length) err('J5', '查询词首尾空格改变了命中数：没做归一化')
	// 内容缺口，不是结构矛盾：总表只收「结构化字段里真被引过」的诗。
	// 《静夜思》《望庐山瀑布》这类名篇只在 descZh/story 的散文里被提了一句，没进任何诗目字段，所以搜不到。
	// 补本文是阶段 4 的活；这里写成 say 而不是 warn——结论段只列前 25 条提示，warn 会被「另 27 条」吞掉。
	const j5Famous = ['静夜思', '望庐山瀑布', '望天门山', '夜宿山寺', '黄鹤楼送孟浩然之广陵']
	const j5Missing = j5Famous.filter((t) => !PM.poemInCatalog(t))
	const j5Found = j5Famous.filter((t) => PM.poemInCatalog(t))
	say('  → J5 边界：抽 ' + j5Famous.length + ' 个课本名篇做反向探针，在总表的 ' + j5Found.length + ' 个（' + j5Found.join('、')
		+ '），不在的 ' + j5Missing.length + ' 个（' + (j5Missing.length > 0 ? j5Missing.join('、') : '无')
		+ '）。不在的那些只在场景/人物简介的散文里被提了一句，没进任何结构化诗目字段——搜不到是数据的边界，不是搜索漏检；补本文交给阶段 4。')
	let j5ChipMiss = 0
	for (const chip of catChips.filter((c) => c.key !== 'all')) {
		const hit = PM.searchPoems('', chip.key, 'all')
		if (hit.length !== chipN(chip)) { j5ChipMiss++; err('J5', '分类「' + chip.label + '」chip 写 ' + chipN(chip) + ' 条，筛出来 ' + hit.length + ' 条') }
	}
	for (const chip of tierChips.filter((c) => c.key !== 'all')) {
		const hit = PM.searchPoems('', 'all', chip.key)
		if (hit.length !== chipN(chip)) { j5ChipMiss++; err('J5', '层级「' + chip.label + '」chip 写 ' + chipN(chip) + ' 条，筛出来 ' + hit.length + ' 条') }
	}
	say('  → J5 搜索：' + PM.SEARCH_SCOPE_NOTE + '；复算 ' + (catChips.length - 1 + tierChips.length - 1)
		+ ' 枚 chip 的筛选条数，与角标不符 ' + j5ChipMiss + ' 枚；实测「桃花潭」' + q1.length + ' 条 ·「杜甫」'
		+ q2.length + ' 条 ·「不及汪伦送我情」' + q3.length + ' 条'
		+ (j5Line != null ? ' · 只走 lines 的探针「' + j5Line.line + '」→《' + j5Line.title + '》' + j5Line.from : '')
		+ ' · 乱码 0 条')

	// J6 空态必须有出口：存目与摘句行都要给得出能真读下去的推荐
	const feat = PM.featuredPoems(6)
	for (const f of feat) if (f.tier !== PM.TIER_FULL) err('J6', '「先读这些」推荐了非全文的《' + f.title + '》，点进去还是空态')
	let j6NoExit = 0, j6NoTrans = 0, j6Align = 0, j6Full = 0
	const j6Mis = []
	for (const row of CATS) {
		const pairs = PM.poemLinePairs(row)
		if (pairs.length !== row.lineCount) err('J6', '《' + row.title + '》lineCount ' + row.lineCount + '，逐句阅读却给 ' + pairs.length + ' 行')
		for (const p of pairs) if (p.text.length === 0) err('J6', '《' + row.title + '》逐句阅读里有一行原文是空的')
		if (row.tier === PM.TIER_TITLE_ONLY && pairs.length > 0) err('J6', '存目的《' + row.title + '》逐句阅读却有 ' + pairs.length + ' 行——正文只能来自真收了它的地方')
		if (row.tier !== PM.TIER_TITLE_ONLY && pairs.length === 0) err('J6', '《' + row.title + '》有本文却一行都渲染不出来')
		if (row.tier === PM.TIER_FULL) {
			j6Full++
			if (row.linesEn.length === 0) { j6NoTrans++; warn('J6', '《' + row.title + '》是全文层却一行英译都没有，档案页的英译区块是空的') }
			if (row.linesEn.length === row.lines.length) j6Align++
			else j6Mis.push('《' + row.title + '》中 ' + row.lines.length + ' / 英 ' + row.linesEn.length)
			// 中英行数不等不是错：本集的 contentEn 不是按行存的（有的按半句拆、有的用「…」略过），
			// 所以页面整段读英译，不逐句配对——硬配出来的错挂比空缺更坏。这一条 measured 后写在页上（TRANS_BLOCK_NOTE）。
			for (const e of row.linesEn) if (e.length === 0) err('J6', '《' + row.title + '》英译段里有一行是空的，区块渲染出一块白')
		}
		if (row.tier === PM.TIER_TITLE_ONLY) {
			const rel = PM.relatedPoems(row, 3)
			if (rel.length === 0) { j6NoExit++; err('J6', '存目的《' + row.title + '》既没本文也没推荐，页面就是一屏死路') }
			for (const r of rel) if (r.tier === PM.TIER_TITLE_ONLY) err('J6', '《' + row.title + '》的推荐位又推了存目《' + r.title + '》，点了还是空态')
			if (row.tierNote.indexOf('不给它编') < 0) err('J6', '存目的口径文案没写「不给它编任何句子」：' + row.tierNote)
		}
	}
	say('  → J6 空态：精选位 ' + feat.length + ' 条全部为全文层；' + j2Title + ' 条存目逐条验「有推荐且推荐不落回存目」，死路 '
		+ j6NoExit + ' 条；逐句阅读能渲染 ' + (CATS.length - j2Title) + ' 行的句子')
	say('  → J6 英译：全文层 ' + j6Full + ' 首里中英文行数恰好相等的 ' + j6Align + ' 首，缺整段英译的 ' + j6NoTrans + ' 首。')
	say('     不相等的是 ' + j6Mis.join('、') + '。这不是数据错——本集的 contentEn 不按行存（有的按半句拆行，有的用「…」略过），'
		+ '按行号硬配会把上一句的译文挂到下一句原文底下，这种错比没有译文更糟。'
		+ '所以逐句阅读只排中文，英译在页面下方自成一整段，口径写在区块里（TRANS_BLOCK_NOTE）。')

	// J7 页面闸：两页注册、i164 版式字面量对齐 CARD_SPEC、不许裸读 .year、不许放底图
	const cs = SC.CARD_SPEC
	const pageFiles = ['poems', 'poem']
	const pageSrc = {}
	for (const name of pageFiles) {
		const p = join(ROOT, 'friends', 'pages', name + '.uvue')
		if (!existsSync(p)) { err('J7', 'friends/pages/' + name + '.uvue 不存在，阶段 1.5 的页面没交付'); continue }
		pageSrc[name] = readFileSync(p, 'utf8')
	}
	const routeNames = []
	{
		const pagesJson = JSON.parse(readFileSync(join(ROOT, 'pages.json'), 'utf8'))
		const sub = (pagesJson.subPackages || pagesJson.subpackages || []).find((s) => s.root === 'friends')
		if (!sub) err('J7', 'pages.json 没有 friends 分包，诗词馆无处注册')
		else {
			for (const name of pageFiles) {
				const rt = (sub.pages || []).find((x) => x.path === 'pages/' + name)
				if (!rt) { err('J7', 'pages.json 未注册 friends/pages/' + name + '：页面做出来却进不去'); continue }
				routeNames.push(name)
				if (!rt.style || rt.style.navigationStyle !== 'custom') err('J7', 'pages/' + name + ' 没设 navigationStyle: custom，系统导航条会和分包二级导航叠成两条')
			}
		}
	}
	let j7BareYear = 0, j7Image = 0, j7OffSpec = 0
	for (const name of pageFiles) {
		const src = pageSrc[name]
		if (src == null) continue
		const rel = 'friends/pages/' + name + '.uvue'
		for (const m of src.matchAll(/\.year(?!Shown|Min|Max|[A-Za-z])/g)) {
			const line = src.slice(0, m.index).split('\n').length
			j7BareYear++; err('J7', rel + ':' + line + ' 裸读了 .year；年份只能走 yearShown / poemMark（G4）')
		}
		const imgs = src.match(/<image\b/g)
		if (imgs) { j7Image += imgs.length; err('J7', rel + ' 放了 ' + imgs.length + ' 张 <image>：i164 档案版是无底图版式，P6 也定了分包不新增图片') }
		if (!src.includes('CARD_SPEC')) { j7OffSpec++; err('J7', rel + ' 没引用 CARD_SPEC，版式数字是手抄的，口径一改就对不上') }
		if (!src.includes('tierNote')) { j7OffSpec++; err('J7', rel + ' 没引用 tierNote：内容到不到位的说法只能出自总表，页面自己抄一句「内容待补」迟早和总表漂开') }
		if (name === 'poem' && !src.includes('编号待补')) { j7OffSpec++; err('J7', '详情页没处理「编号待补」：' + (CATS.length - j2Full) + ' 条未编目的诗会显示成一个空号') }
		if (name === 'poems' && !src.includes('SEARCH_SCOPE_NOTE')) { j7OffSpec++; err('J7', '列表页没写出搜索范围，读者只会以为「搜不到＝没有这首诗」') }
		if (name === 'poems' && !src.includes('censusLines')) { j7OffSpec++; err('J7', '列表页没把数据口径摆在页上') }
	}
	if (pageSrc.poem != null) {
		const need = [
			['width: ' + cs.width + 'px', '卡宽'],
			['height: ' + cs.height + 'px', '卡高'],
			['border-radius: ' + cs.radius + 'px', '圆角'],
			['line-height: ' + Math.round(16 * cs.bodyLineHeight) + 'px', '正文行距（16px × ' + cs.bodyLineHeight + '）']
		]
		for (const pair of need) {
			if (!pageSrc.poem.includes(pair[0])) { j7OffSpec++; err('J7', '详情页缺 CSS 字面量「' + pair[0] + '」（' + pair[1] + '），与 CARD_SPEC 不符') }
		}
		if (!/CARD_SPEC\.flipDuration\s*\/\s*2/.test(pageSrc.poem)) { j7OffSpec++; err('J7', '详情页翻卡时长不是从 CARD_SPEC.flipDuration 推出来的，改口径它不会跟着改') }
	}
	for (const name of ['friends', 'saved', 'relation']) {
		const p = join(ROOT, 'friends', 'pages', name + '.uvue')
		if (!existsSync(p)) { err('J7', 'friends/pages/' + name + '.uvue 不见了'); continue }
		const src = readFileSync(p, 'utf8')
		if (src.indexOf('/friends/pages/poems') < 0 && src.indexOf('/friends/pages/poem?') < 0) err('J7', name + '.uvue 没有任何通往诗词馆／诗词详情页的链接')
	}
	{
		const sp = join(ROOT, 'friends', 'pages', 'saved.uvue')
		if (existsSync(sp)) {
			const src = readFileSync(sp, 'utf8')
			if (/selectedPoem\b/.test(src)) err('J7', 'saved.uvue 还留着页内诗词弹层：全文只能有一处阅读器（/friends/pages/poem）')
			if (src.indexOf('/friends/pages/poem?title=') < 0) err('J7', '收藏页的诗词行没跳详情页，点一行只能干看着')
		}
		const rp = join(ROOT, 'friends', 'pages', 'relation.uvue')
		if (existsSync(rp)) {
			const src = readFileSync(rp, 'utf8')
			if (!/toggleSaved\s*\(\s*SAVED_KIND_POEM/.test(src)) err('J7', '关系页的诗作行没有收藏开关：§5.4 承诺的 ☆ 没做')
		}
	}
	// J7 追加①：全文只有一处阅读器。任何一页再出现 selectedPoem 这种页内弹层状态，
	// 就是第二套诗词版式——摘句／存目在那种版式里没有层级可标，只能显示成「读不到的诗」。
	// 这条原来只查 saved.uvue，所以 friends／person 里的两份旧弹层活过了 §5.5，是用户「找不到入口」时翻出来的。
	const navPages = ['friends', 'person', 'relation', 'saved', 'poems', 'poem']
	let j7Modal = 0, j7EntryPages = 0, j7EntryScrollX = 0, j7TabPill = 0
	for (const name of navPages) {
		const p = join(ROOT, 'friends', 'pages', name + '.uvue')
		if (!existsSync(p)) { err('J7', 'friends/pages/' + name + '.uvue 不见了'); continue }
		const src = readFileSync(p, 'utf8')
		if (/\bselectedPoem\b/.test(src)) {
			j7Modal++; err('J7', name + '.uvue 还留着页内诗词弹层：全文只能有一处阅读器（/friends/pages/poem）')
		}
		const tpl = src.slice(src.indexOf('<template>'), src.indexOf('</template>'))
		// J7 追加②：分段条只许装「本页视图切换」。门槛取 2——网页版就是 network／list 两个 tab，
		// 两枚在 320 屏上也放得下；第 3 枚一挤进这条 overflow:hidden 的静态条，右边就开始被切，
		// 这正是用户「找不到入口」的直接原因。跨页入口一律去下面的横滚条。
		const pills = (tpl.match(/class="tab-pill["\s]/g) || []).length
		j7TabPill += pills
		if (pills > 2) err('J7', name + '.uvue 有 ' + pills + ' 枚 tab-pill：静态分段条装不下第 3 枚，窄屏会切掉最右边那枚（跨页入口请走 go-pill 横滚条）')
		// J7 追加③：入口必须活在横向可滚条里，且 pill 不许被压缩。
		// 这条只断言结构（scroll-x + flex-shrink:0），不断言像素宽度：
		// 宽度随字号与文案长度漂，按宽度设门槛就是再造一条没测过的基线。
		if (src.indexOf('goPoems') < 0) continue
		j7EntryPages++
		const at = tpl.indexOf('@click="goPoems"')
		if (at < 0) { err('J7', name + '.uvue 有 goPoems() 却没有入口 pill：函数没上屏等于没有入口'); continue }
		const before = tpl.slice(0, at)
		const open = before.lastIndexOf('<scroll-view')
		if (open < 0) { err('J7', name + '.uvue 的诗词馆入口前面没有任何 scroll-view：入口不在可滚条里'); continue }
		const openTag = before.slice(open, before.indexOf('>', open) + 1)
		if (openTag.indexOf('scroll-x="true"') < 0) { err('J7', name + '.uvue 的诗词馆入口所在 scroll-view 没有 scroll-x="true"：窄屏装不下就没有第二条路可走'); continue }
		if (before.lastIndexOf('</scroll-view>') > open) { err('J7', name + '.uvue 的诗词馆入口落在横滚条之外（那条在它前面已经闭合）'); continue }
		j7EntryScrollX++
		const css = src.slice(src.indexOf('<style'))
		const pillAt = css.indexOf('.go-pill {')
		if (pillAt < 0) { err('J7', name + '.uvue 没有 .go-pill 样式块：入口 pill 与视图 tab 长得一样，读者分不出哪个是另一个页面'); continue }
		if (css.slice(pillAt, css.indexOf('}', pillAt)).indexOf('flex-shrink: 0') < 0) {
			err('J7', name + '.uvue 的 .go-pill 没有 flex-shrink: 0：容器一窄 pill 先被压扁，文字截断，横滚也就无从发生')
		}
	}
	// 入口必须活在横向可滚条里。判据只有结构，不认像素：宽度随字号和文案长度漂，
	// 按宽度设门槛就是再造一条没测过的基线（§5.6 里那条 385px 就是这么被我撤掉的）。
	const scrollXHit = (relPath, tpl, at) => {
		const before = tpl.slice(0, at)
		const open = before.lastIndexOf('<scroll-view')
		if (open < 0) return relPath + ' 的诗词馆入口前面没有任何 scroll-view：入口不在可滚条里，窄屏一挤就被切掉'
		const gt = before.indexOf('>', open)
		if (gt < 0) return relPath + ' 入口前最后一个 scroll-view 的开标签读不出来'
		if (before.slice(open, gt + 1).indexOf('scroll-x="true"') < 0) return relPath + ' 入口所在 scroll-view 没有 scroll-x="true"'
		if (before.lastIndexOf('</scroll-view>') > open) return relPath + ' 入口落在横滚条之外（那条在它前面已经闭合）'
		return ''
	}
	// J7 追加④：首页入口。2026-11-14 用户解禁「首页暂时不做改动」——§5.6 缺口 1 留的原话是
	// 「要首页级入口，需要你解禁这条」，这句已经兑现，所以首页这一枚从此是验收项，不再是取舍。
	// P8 的另一半仍然算数：不自建底部 5 tab（pages.json 实测根本没有 tabBar，数量写在下面）。
	let j7HomeEntryOk = 0
	let homeTabCount = -1
	{
		const pagesJson2 = JSON.parse(readFileSync(join(ROOT, 'pages.json'), 'utf8'))
		homeTabCount = ((pagesJson2.tabBar || {}).list || []).length
		const hp = join(ROOT, 'pages', 'index', 'index.uvue')
		const rel = 'pages/index/index.uvue'
		if (!existsSync(hp)) err('J7', rel + ' 不见了，首页入口无从可查')
		else {
			const src = readFileSync(hp, 'utf8')
			const tpl = src.slice(src.indexOf('<template>'), src.indexOf('</template>'))
			if (src.indexOf('goToPoems') < 0) {
				err('J7', rel + ' 没有 goToPoems()：诗词馆在首页还得三跳（朋友圈→分包二级导航→诗词馆）')
			} else if (!/url:\s*'\/friends\/pages\/poems'/.test(src)) {
				err('J7', rel + ' 的 goToPoems 没跳「/friends/pages/poems」这条字面路由：「点了没反应」就是这个写法漏了')
			} else {
				const at = tpl.indexOf('@click="goToPoems"')
				if (at < 0) err('J7', rel + ' 有 goToPoems() 却没有入口 pill：函数没上屏等于没有入口')
				else {
					const msg = scrollXHit(rel, tpl, at)
					if (msg !== '') err('J7', msg)
					else j7HomeEntryOk++
				}
			}
			// 首数只能出自总表：入口写一个数、诗词馆页头写另一个数，早晚对不上（同一口径纪律）。
			if (!/const\s+poemTotal\s*=\s*computed\(\(\)\s*:\s*number\s*=>\s*poemCatalog\(\)\.length\)/.test(src)) {
				err('J7', rel + ' 的入口首数不是 poemCatalog().length：这一枚和诗词馆页头就不再是同一个数了')
			}
			// 数字检查必须钉在「入口 pill 这个块」上，不能钉在 poemTotal 这个词上——
			// 把 {{ poemTotal }} 换成字面 74 之后那行连 poemTotal 都不剩了，P14 就是这么第一条漏过去的。
			// 所以这里从 @click 往回找到 <view>、往后找到 </view>，只扫这个块里的文字节点。
			const pillAt = tpl.indexOf('@click="goToPoems"')
			if (pillAt >= 0) {
				const openV = tpl.lastIndexOf('<view', pillAt)
				const closeV = tpl.indexOf('</view>', pillAt)
				if (openV < 0 || closeV < 0) err('J7', rel + ' 的入口 pill 块读不出来（<view>/</view> 配不上），字面数字检查没跑')
				else {
					const block = tpl.slice(openV, closeV + 7)
					if (block.indexOf('{{ poemTotal }}') < 0) err('J7', rel + ' 的入口 pill 没挂 {{ poemTotal }}：首数要么没上屏，要么是手抄的')
					for (const tn of block.matchAll(/<text[^>]*>([^<]*)<\/text>/g)) {
						const dm = tn[1].replace(/\{\{[^}]*\}\}/g, ' ').match(/\d+/)
						if (dm) err('J7', rel + ' 入口文字「' + tn[1].trim() + '」里有字面数字「' + dm[0] + '」：首数只能由 poemTotal 现算')
					}
				}
			}
		}
	}
	say('  → J7 入口与阅读器：' + navPages.length + ' 页扫页内弹层命中 ' + j7Modal + ' 处，分段条 tab 共 ' + j7TabPill + ' 枚（门槛 2 枚／页）；'
		+ '给诗词馆入口的 ' + j7EntryPages + ' 页里 ' + j7EntryScrollX + ' 页的入口在 scroll-x 横滚条内且 pill 不收缩。'
		+ 'poems 页本身就在诗词馆，入口 pill 不做成可点，故不在 ' + j7EntryPages + ' 里。')
	say('  → J7 首页入口（解禁后新增）：' + (j7HomeEntryOk > 0 ? '1 枚在 brand-tools 横滚条内，可点、路由已注册、首数走 poemCatalog()' : '缺')
		+ '；pages.json 底部 tabBar 实测 ' + homeTabCount + ' 项——P8 ①「不自建底部 5 tab」这条照旧成立，'
		+ '解禁的是首页能不能长出入口，不是把那套 5 tab 设计稿做了。')
	say('  → J7 页面闸：' + pageFiles.length + ' 页里 ' + routeNames.length + ' 页已在 pages.json 注册（custom 导航）；'
		+ '裸 .year ' + j7BareYear + ' 处、<image> ' + j7Image + ' 处、版式与空态口径缺项 ' + j7OffSpec + ' 处；'
		+ 'i164 字面量逐项对 CARD_SPEC 核过（' + cs.width + '×' + cs.height + ' · 圆角 ' + cs.radius + ' · 行距 '
		+ cs.bodyLineHeight + ' · 翻卡 ' + cs.flipDuration + 'ms）')
	say('  口径：CARD_SPEC.pageDuration（页面转场 ' + cs.pageDuration + 'ms）在 mp-weixin 上由 navigateTo 系统接管，代码设不了；'
		+ '这一项在小程序端记为「未实现」，不算通过。')
}

// ============ 输出 ============
if (unresolvable.size > 0) {
	head('附：事件/注记里解析不出点位的地名（去重）')
	say('     ' + [...unresolvable].join('、'))
	say('  口径：这些名字要进别名表或补进索引，补不了就只能在页面上显示纯文字。')
}

head('结论')
say('  硬错 ' + hard.length + ' 条' + (hard.length ? ' —— 必须修，退出码 1' : ' —— 结构自洽'))
for (const h of hard) say('    ✗ ' + h)
say('  提示 ' + soft.length + ' 条（不拦提交）')
for (const s of soft.slice(0, 25)) say('    · ' + s)
if (soft.length > 25) say('    …另 ' + (soft.length - 25) + ' 条')

const reportPath = join(ROOT, 'docs', '数据自检报告.txt')
writeFileSync(reportPath, out.join('\n') + '\n', 'utf8')
console.log(out.join('\n'))
console.log('\n报告已写入 ' + reportPath)
process.exit(hard.length > 0 ? 1 : 0)
