// 人物关系页数据层（阶段 1.1）
//
// 这层只负责把「李白 ↔ 某人」一屏要用的东西算出来：交往时间线、相关人物、
// 共同活动地点、交游诗作、史料来源。页面只做渲染，史实判断不在这里发生。
//
// 口径（页面与 tools/check_data.mjs 的关系页检查段 F1—F8 都按这几条验收）：
//
// 1. 关系页主键 = FRIEND_PROFILES 的 key。交往事件 persons 里出现过、但档案 key 拼法不同的人物，
//    走 _PERSON_KEY_ALIAS；别名只许指向已存在的档案 key，且必须是同一个人。
//    现存一条：zhaorui → zhaozong（赵蕤，en 字段仍是 "Zhao Rui"，key 是抽取时留下的历史拼法）。
//    没有这条别名，interaction:0「少年从学赵蕤」就挂不进任何关系页，
//    「16 条交往事件全部可在对应关系页出现」这条验收会直接破。
//
// 2. 时间线 = FRIEND_INTERACTIONS 中 persons 同时含 libai 与本页人物的条目，按 year 升序（同年按下标）。
//    下标口径不变：注记与主张仍按原数组下标 interaction:<i>，排序只影响显示顺序。
//    特例：persons 只有 libai 的条目（下标 14「流放夜郎」）没有对方，不属任何关系页，
//    该走事件页/李白本人页；F1 只放过这一条白名单，别的事件若挂不进关系页一律硬错。
//
// 3. 年份一律走 yearText() 出口，页面不许出现裸整数年；精度取自注记层，缺注记时显示「年代待考」。
//
// 4. 可信度取该实体全部主张里最弱的一档（宁弱不强），无主张即「未考订」。
//    内容状态目前全是「考订中」，所以 canStateAsFact 恒 false：
//    关系简介只能由档案字段机械拼出（身份 / 关系 / 圈层 / 亲密度 / 所见事件数），不加任何新的史实断言。
//
// 5. 落点是双键：一个地名的精度 = 「事件注记给的地点精度」与「坐标自带精度」里较弱的一档；
//    两者都允许落点、且解析器真查得到坐标，才给「在舆图定位」。
//    档案 crossRefs.places 只是地名清单、不带精度判断，所以它只补名字，不参与取弱——
//    否则一个已考订的点位会被裸地名降级成「位置待考」（同一页时间线说可落、下面说不可落，就是这条引起的）。
//    典型：区域级的「梁宋」有坐标也只出文字；「马嵬驿」精度够但索引无坐标，同样只出文字。
//
// 6. 关联内容四行的「史料来源」统一规则：该行涉及的实体有主张 → 列出其 sourceIds 对应的书名；
//    一条主张都没有 → 显示「考订中」，不留空白，也不拿别的行的出处凑数。
//
// 7. 关系性质七类口径（链接一 i143）与朋友圈十二档标签不是一套。能确定对上的才映射，
//    对不上的一律显示「未归入七类口径」，不强行归类（仰慕者 / 精神偶像 / 泛交 三类尤其不能塞进「同时代」）。

import {
	CS_DRAFT, evidenceMark, contentStatusLabel, isPublished,
	yearText, timePrecisionLabel, locationMark,
	personNoOfProfileIdx, relationNoOfProfileIdx, poemNoOfKeyIdx,
	LIBAI_PERSON_NO, isEventNo,
	LP_POINT, LP_CITY, LP_REGION, LP_UNKNOWN,
	TP_EXACT, TP_RANGE,
	EvidenceMark, YearFields
} from './libai_schema'
import { annotationOf, hasAnnotation, yearFieldsOfEntity, interactionId, poemId } from './libai_annotations'
import {
	claimsOfEntity, claimById, sourceById,
	weakestLevel, HistoricalClaim
} from './libai_evidence'
import { resolvePlace, PlacePoint } from './libai_map_state'
import {
	FRIEND_PROFILES, FRIEND_INTERACTIONS, FRIEND_POEMS, FRIEND_CIRCLES, friendAvatarUrl
} from './libai_friends_data'

const LIBAI_KEY = 'libai'
const LIBAI_ZH = '李白'

/** 交往事件 persons → 档案 key 的别名表。target 必须是存在的档案 key。 */
export interface PersonKeyAlias {
	from: string
	to: string
	/** 为什么需要这条别名——写不清就别加 */
	why: string
}

const _PERSON_KEY_ALIAS: PersonKeyAlias[] = [
	{ from: 'zhaorui', to: 'zhaozong', why: '赵蕤档案 key 为抽取遗留拼法，事件表用 zhaorui，不映射则其事件无处可挂' }
]

export function personKeyAliasList(): PersonKeyAlias[] {
	return _PERSON_KEY_ALIAS
}

/** 交往事件里的人物 key → 档案 key；查不到返回空串 */
export function resolvePersonKey(raw: string): string {
	if (raw === LIBAI_KEY) return LIBAI_KEY
	for (let i = 0; i < _PERSON_KEY_ALIAS.length; i++) {
		if (_PERSON_KEY_ALIAS[i].from === raw) return _PERSON_KEY_ALIAS[i].to
	}
	return raw
}

function profileIndexByKey(key: string): number {
	for (let i = 0; i < FRIEND_PROFILES.length; i++) {
		if (FRIEND_PROFILES[i].key === key) return i
	}
	return -1
}

function profileByRaw(rawKey: string): number {
	return profileIndexByKey(resolvePersonKey(rawKey))
}

// ---------- 档案编号与形象标注出口（F9、F10）----------
//
// 页面只调这一层，不自己拼号；号的变化只会发生在「档案原序」变化时，而原序由生成脚本
// 从源数据机械抽取，手工改不动。查不到就返回空串，页面必须显示「编号待补」而不是凑一个。

/** 人物档案号：李白 = P0001，朋友圈按档案原序从 P0002 起；无档案返回空串 */
export function personArchiveNo(rawKey: string): string {
	if (rawKey === LIBAI_KEY) return LIBAI_PERSON_NO
	const idx = profileIndexByKey(rawKey)
	return idx >= 0 ? personNoOfProfileIdx(idx) : ''
}

/** 李白↔某人 的关系号；传主本人没有关系号（不存在「李白↔李白」），无档案同样空串 */
export function relationArchiveNo(rawKey: string): string {
	if (rawKey === LIBAI_KEY) return ''
	const idx = profileIndexByKey(rawKey)
	return idx >= 0 ? relationNoOfProfileIdx(idx) : ''
}

/** 诗词档案号：按 FRIEND_POEMS 的键序（源数据抽取序）；查无本文返回空串 */
export function poemArchiveNo(title: string): string {
	const keys = Object.keys(FRIEND_POEMS)
	for (let i = 0; i < keys.length; i++) {
		if (keys[i] === title) return poemNoOfKeyIdx(i)
	}
	return ''
}

/** 事件的号就是 eventId 本身；形状不对宁可返回空串，也不把错号显示出去 */
export function eventArchiveNo(eventId: string): string {
	return isEventNo(eventId) ? eventId : ''
}

/** 全部诗词号 → 标题的对照表，门禁与诗词馆（阶段 1.5）都用它，避免两处各数一遍 */
export function poemNoTable(): Array<{ no: string; title: string; author: string }> {
	const keys = Object.keys(FRIEND_POEMS)
	const out: Array<{ no: string; title: string; author: string }> = []
	for (let i = 0; i < keys.length; i++) {
		out.push({ no: poemNoOfKeyIdx(i), title: keys[i], author: FRIEND_POEMS[keys[i]].author })
	}
	return out
}

/** 单首诗的档案标识（号 / 年份写法 / 有无本文） */
export interface PoemMark {
	no: string
	yearShown: string
	hasText: boolean
}

/**
 * 单首诗的档案标识：号、年份写法、有没有本文，全部走关系页 poems 行同一套推导。
 * 页面别自己拿 `poem.year + '年'`——那样同一个年份在关系页显示「约 735 年」、
 * 在人物页显示「735 年」，precision 一丢，读者就会把「约」当成「确」。
 */
export function poemMark(title: string): PoemMark {
	const rec = FRIEND_POEMS[title]
	const eid = poemId(title)
	const yf = yearFieldsOfEntity(eid, rec ? rec.year : 0, '')
	const hasText = !!rec && rec.content.length > 0
	return {
		no: poemArchiveNo(title),
		yearShown: yearText(yf),
		hasText: hasText
	}
}

function personZh(rawKey: string): string {
	if (rawKey === LIBAI_KEY) return LIBAI_ZH
	const idx = profileByRaw(rawKey)
	if (idx >= 0) return FRIEND_PROFILES[idx].zh
	return ''
}

/**
 * key → 显示名（作者位、参与人位、收藏页都用这一个）。
 * person.uvue 与 friends.uvue 原先各写了一份同名的 authorName，两份会漂；
 * 查不到档案就回原 key，绝不回空串——空串会让诗行变成「· 落款空白」。
 */
export function authorName(rawKey: string): string {
	const zh = personZh(rawKey)
	return zh.length > 0 ? zh : rawKey
}

function eventYearFields(year: number, precision: string, yearMax: number, timeDescription: string): YearFields {
	return {
		year: year,
		timePrecision: precision,
		yearMin: year,
		yearMax: yearMax > 0 ? yearMax : year,
		eraText: timeDescription
	}
}

/**
 * 事件年份写法：起终点各自决定自己的「约」，收藏页与将来的事件档案页共用。
 * 三条规矩——
 * · startPrecision = range：起止年本身就是那个区间，交给 yearText 出「约 a—b 年」；
 * · 起终同年（或没有终点）：等同于单点年份，直接走 yearText；
 * · 起终不同年：出「起点写法—终点写法」，不许把「约 742 年—756 年」压成「742—756 年」，
 *   压了就等于把约数冒充确切年份。
 */
export function eventYearShown(
	startYear: number, startPrecision: string,
	endYear: number, endPrecision: string,
	timeDescription: string
): string {
	if (startPrecision === TP_RANGE) {
		return yearText(eventYearFields(startYear, TP_RANGE, endYear, timeDescription))
	}
	const head = yearText(eventYearFields(startYear, startPrecision, startYear, timeDescription))
	if (endYear <= 0 || endYear === startYear) return head
	const tailPrecision = endPrecision.length > 0 ? endPrecision : TP_EXACT
	const tail = yearText(eventYearFields(endYear, tailPrecision, endYear, timeDescription))
	return head + '—' + tail
}

// ---------- 十二档朋友圈标签 → 七类关系性质 ----------

const _REL_TYPE_MAP: string[][] = [
	['知己', 'friendship'],
	['诗友', 'friendship'],
	['道友', 'friendship'],
	['地方友', 'friendship'],
	['师长', 'mentor'],
	['伯乐', 'mentor'],
	['亲属', 'kin'],
	['同僚', 'colleague'],
	['帝王', 'sovereign']
]

const _REL_TYPE_ZH: string[][] = [
	['friendship', '朋友交游'],
	['mentor', '师友'],
	['kin', '亲属'],
	['sovereign', '君臣'],
	['colleague', '同僚'],
	['contemporary', '同时代'],
	['antagonist', '政敌']
]

export const RELATION_TYPE_UNSET = ''

/** 归不进的返回空串，页面据此显示「未归入七类口径」 */
export function personRelationTypeKey(relationTag: string): string {
	for (let i = 0; i < _REL_TYPE_MAP.length; i++) {
		if (_REL_TYPE_MAP[i][0] === relationTag) return _REL_TYPE_MAP[i][1]
	}
	return RELATION_TYPE_UNSET
}

export function personRelationTypeZh(typeKey: string): string {
	for (let i = 0; i < _REL_TYPE_ZH.length; i++) {
		if (_REL_TYPE_ZH[i][0] === typeKey) return _REL_TYPE_ZH[i][1]
	}
	return '未归入七类口径'
}

// ---------- 关系页可用的画像（分包内已归一化） ----------

export function relationAvatarUrl(rawKey: string): string {
	const idx = profileByRaw(rawKey)
	if (idx >= 0) return friendAvatarUrl(FRIEND_PROFILES[idx].key)
	return ''
}

// ---------- 结构 ----------

export interface RelationRef {
	key: string
	zh: string
	/** 该人物的档案号；无档案为空串 */
	no: string
	/** 有没有档案可点进（false 时页面只显示姓名，不给链接） */
	linkable: boolean
	relation: string
	circleLabel: string
	avatarUrl: string
	/** 出现在哪几条交往事件里（FRIEND_INTERACTIONS 下标） */
	fromIndexes: number[]
	sourceText: string
}

export interface RelationPlaceRef {
	/** 第一次问到这个名字时用的写法 */
	asked: string
	/** 解析后的标准名（查不到点位时等于 asked） */
	name: string
	/** 同一标准名下出现过的其它写法 */
	aka: string[]
	x: number
	y: number
	/** 本页最终精度口径 = 事件注记精度与坐标自带精度里较弱的一档 */
	precision: string
	precisionLabel: string
	/** 坐标自带的精度 */
	pointPrecision: string
	/** 事件注记给的精度；空串 = 没有事件把它当点位主张过 */
	claimPrecision: string
	/** 双键都放行才 true */
	plottable: boolean
	src: string
	viaAlias: boolean
	note: string
	fromIndexes: number[]
}

export interface RelationPoemRef {
	title: string
	/** 诗词档案号；只在人物诗题里出现、集内无本文的为空串 */
	no: string
	authorKey: string
	authorName: string
	/** 作者是否由数据明说（false 时只说「作者待核」，不据诗题猜作者） */
	authorClear: boolean
	yearShown: string
	place: string
	hasText: boolean
	lineCount: number
	levelLabel: string
	figure: string
	ink: string
	background: string
	fromIndexes: number[]
}

export interface RelationSourceRef {
	id: string
	title: string
	compiler: string
	dynasty: string
	typeLabel: string
	yearShown: string
	contemporaneous: boolean
	claimCount: number
	levelLabel: string
	figure: string
	ink: string
	note: string
}

export interface RelationTimelineItem {
	entityId: string
	index: number
	titleZh: string
	descZh: string
	yearShown: string
	/** 年号口径（注记给的，如「天宝三载」）；空串 = 没有可用的年号说法 */
	eraShown: string
	tpLabel: string
	levelLabel: string
	figure: string
	ink: string
	/** 标记形态：solid / hollow / special / dashed，口径来自 libai_schema */
	mark: string
	placeShown: string
	placePrecisionLabel: string
	placePlottable: boolean
	x: number
	y: number
	sceneId: string
	poemTitles: string[]
	others: RelationRef[]
	claimCount: number
	sourceText: string
	hasAnnotation: boolean
	note: string
	contentStatus: string
}

export interface RelationRow {
	label: string
	caption: string
	count: number
	unit: string
	sourceText: string
	sourcePending: boolean
}

export interface RelationStats {
	interactionTotal: number
	interactionShown: number
	claimTotal: number
	sourceTotal: number
	pendingRows: number
	knownYears: number
	unplottedPlaces: number
	poemsNoText: number
}

export interface RelationPage {
	friendKey: string
	archiveNo: string
	relationId: string
	zh: string
	en: string
	courtesy: string
	identity: string
	birthplace: string
	spanText: string
	relationTag: string
	circleLabel: string
	relationTypeKey: string
	relationTypeZh: string
	intimacy: number
	meetingCount: number
	summary: string
	statusText: string
	firstMeetShown: string
	lastMeetShown: string
	timeline: RelationTimelineItem[]
	peers: RelationRef[]
	places: RelationPlaceRef[]
	poems: RelationPoemRef[]
	sources: RelationSourceRef[]
	rows: RelationRow[]
	stats: RelationStats
}

// ---------- 小工具 ----------

function pad4(n: number): string {
	const s = String(n)
	let out = ''
	for (let i = s.length; i < 4; i++) out += '0'
	return out + s
}

function circleLabelOf(key: string): string {
	const c = FRIEND_CIRCLES[key]
	return c ? c.label : '圈层未标注'
}

function markOf(level: string): EvidenceMark {
	return evidenceMark(level)
}

/**
 * 一个实体的主张集合 = 主张表里挂在它名下的 + 注记层 claimIds 指过去的。
 * 为什么要并两批：诗作常与它所记录的事件共用一条主张（CLM-0012 既撑「李杜重逢」也撑
 * 《鲁郡东石门送杜二甫》），主张表的 entityId 只写事件，光按实体查会让诗那一行凭空变成「考订中」。
 * 并表只会增加可追溯的出处，不会提高可信度——等级仍按并集里最弱的一档算。
 */
function entityClaims(entityId: string): HistoricalClaim[] {
	const list = claimsOfEntity(entityId)
	const out: HistoricalClaim[] = []
	for (let i = 0; i < list.length; i++) out.push(list[i])
	const a = annotationOf(entityId)
	for (let i = 0; i < a.claimIds.length; i++) {
		const c = claimById(a.claimIds[i])
		if (!c) continue
		let seen = false
		for (let j = 0; j < out.length; j++) if (out[j].id === c.id) seen = true
		if (!seen) out.push(c)
	}
	return out
}

function levelOfEntity(entityId: string): string {
	return weakestLevel(entityClaims(entityId))
}

/** 实体涉及的主张 → 史料 id 去重列表 */
function sourceIdsOfEntity(entityId: string): string[] {
	const list = entityClaims(entityId)
	const out: string[] = []
	for (let i = 0; i < list.length; i++) {
		const ids = list[i].sourceIds
		for (let j = 0; j < ids.length; j++) {
			let seen = false
			for (let k = 0; k < out.length; k++) if (out[k] === ids[j]) seen = true
			if (!seen) out.push(ids[j])
		}
	}
	return out
}

/** 一批实体的史料 id 并集（关联内容某一行的「史料来源」就按这个数） */
function sourceIdsOfEntities(entityIds: string[]): string[] {
	const out: string[] = []
	for (let i = 0; i < entityIds.length; i++) {
		const sids = sourceIdsOfEntity(entityIds[i])
		for (let j = 0; j < sids.length; j++) {
			let seen = false
			for (let k = 0; k < out.length; k++) if (out[k] === sids[j]) seen = true
			if (!seen) out.push(sids[j])
		}
	}
	return out
}

/** 事件下标 → 注记/主张用的实体 id */
function eventEntityIds(indexes: number[]): string[] {
	const out: string[] = []
	for (let i = 0; i < indexes.length; i++) out.push(interactionId(indexes[i]))
	return out
}

function sourceLine(ids: string[]): string {	if (ids.length === 0) return ''
	const parts: string[] = []
	for (let i = 0; i < ids.length; i++) {
		const s = sourceById(ids[i])
		if (s) parts.push(s.title)
	}
	if (parts.length === 0) return ''
	let text = ''
	for (let i = 0; i < parts.length; i++) {
		if (i > 0) text += '、'
		text += parts[i]
	}
	return text
}

function pushIndex(list: number[], idx: number) {
	for (let i = 0; i < list.length; i++) if (list[i] === idx) return
	list.push(idx)
}

// ---------- 交往事件命中 ----------

/** 本页人物参与的交往事件下标，按 year 升序、同年按下标 */
export function interactionIndexesFor(friendKey: string): number[] {
	const resolved = resolvePersonKey(friendKey)
	const hit: number[] = []
	for (let i = 0; i < FRIEND_INTERACTIONS.length; i++) {
		const persons = FRIEND_INTERACTIONS[i].persons
		let hasLibai = false
		let hasFriend = false
		for (let j = 0; j < persons.length; j++) {
			const k = resolvePersonKey(persons[j])
			if (k === LIBAI_KEY) hasLibai = true
			else if (k === resolved) hasFriend = true
		}
		if (hasLibai && hasFriend) hit.push(i)
	}
	// 稳定排序：先按 year，再按原下标
	for (let a = 1; a < hit.length; a++) {
		for (let b = a; b > 0; b--) {
			const cur = hit[b]
			const prev = hit[b - 1]
			if (FRIEND_INTERACTIONS[cur].year < FRIEND_INTERACTIONS[prev].year) {
				hit[b] = prev
				hit[b - 1] = cur
			} else if (FRIEND_INTERACTIONS[cur].year === FRIEND_INTERACTIONS[prev].year && cur < prev) {
				hit[b] = prev
				hit[b - 1] = cur
			} else break
		}
	}
	return hit
}

/** 交往事件里除李白、本页人物之外的第三方 */
function othersOfInteraction(index: number, friendKey: string): RelationRef[] {
	const it = FRIEND_INTERACTIONS[index]
	const resolved = resolvePersonKey(friendKey)
	const out: RelationRef[] = []
	for (let i = 0; i < it.persons.length; i++) {
		const raw = it.persons[i]
		const k = resolvePersonKey(raw)
		if (k === LIBAI_KEY || k === resolved) continue
		const idx = profileIndexByKey(k)
		const p = idx >= 0 ? FRIEND_PROFILES[idx] : null
		out.push({
			key: k,
			zh: p ? p.zh : personZh(raw),
			no: personArchiveNo(k),
			linkable: p != null,
			relation: p ? p.relation : '未建档',
			circleLabel: p ? circleLabelOf(p.circle) : '',
			avatarUrl: p ? friendAvatarUrl(p.key) : '',
			fromIndexes: [index],
			sourceText: ''
		})
	}
	return out
}

function mergeRefs(base: RelationRef[], extra: RelationRef[]): RelationRef[] {
	const out: RelationRef[] = []
	for (let i = 0; i < base.length; i++) out.push(base[i])
	for (let j = 0; j < extra.length; j++) {
		let hit = -1
		for (let k = 0; k < out.length; k++) if (out[k].key === extra[j].key) hit = k
		if (hit < 0) out.push(extra[j])
		else for (let m = 0; m < extra[j].fromIndexes.length; m++) pushIndex(out[hit].fromIndexes, extra[j].fromIndexes[m])
	}
	return out
}

// ---------- 地点 ----------

/** 精度弱序：下标越大越弱。位置待考永远压过精确点位。 */
const _LP_WEAK: string[] = [LP_POINT, LP_CITY, LP_REGION, LP_UNKNOWN]
/** 注记没给精度时的哨兵：表示「未记录」，不是「位置待考」这个判断 */
const PREC_UNRECORDED = ''

function weakerPrecision(a: string, b: string): string {
	if (a === PREC_UNRECORDED) return b
	if (b === PREC_UNRECORDED) return a
	const ia = _LP_WEAK.indexOf(a)
	const ib = _LP_WEAK.indexOf(b)
	if (ia < 0) return b
	if (ib < 0) return a
	return ia >= ib ? a : b
}

interface PlaceAcc {
	/** 标准名（解析后）；查不到点位就用问名 */
	name: string
	/** 第一次问到的名字 */
	asked: string
	/** 挂在同一标准名下的全部异写 */
	aka: string[]
	pt: PlacePoint | null
	/** 事件注记给过的最弱精度；未记录为空串 */
	claimPrec: string
	fromIndexes: number[]
}

function buildPlaces(friendIdx: number, indexes: number[]): RelationPlaceRef[] {
	const accs: PlaceAcc[] = []
	const find = (name: string): number => {
		for (let i = 0; i < accs.length; i++) if (accs[i].name === name) return i
		return -1
	}
	// asked = 问的地名；prec = 该事件注记的地点精度（PRECC_UNRECORDED 表示这条只是名字清单）
	const add = (asked: string, prec: string, from: number) => {
		const pt = resolvePlace(asked)
		const key = pt ? pt.name : asked
		const hit = find(key)
		if (hit >= 0) {
			const a = accs[hit]
			pushIndex(a.fromIndexes, from)
			if (asked !== a.asked) {
				let seen = false
				for (let i = 0; i < a.aka.length; i++) if (a.aka[i] === asked) seen = true
				if (!seen) a.aka.push(asked)
			}
			// 只有真实记录过的精度才参与取弱
			if (prec !== PREC_UNRECORDED) a.claimPrec = weakerPrecision(a.claimPrec, prec)
			return
		}
		const aka: string[] = []
		accs.push({ name: key, asked: asked, aka: aka, pt: pt, claimPrec: prec, fromIndexes: [from] })
	}
	for (let i = 0; i < indexes.length; i++) {
		const a = annotationOf(interactionId(indexes[i]))
		for (let j = 0; j < a.places.length; j++) add(a.places[j], a.locationPrecision, indexes[i])
	}
	// 档案 crossRefs.places 只是地名清单，没有精度判断：它可以补名字，不可以把已考订的点位降级
	if (friendIdx >= 0) {
		const refs = FRIEND_PROFILES[friendIdx].crossRefs.places
		for (let j = 0; j < refs.length; j++) add(refs[j], PREC_UNRECORDED, -1)
	}
	const out: RelationPlaceRef[] = []
	for (let i = 0; i < accs.length; i++) {
		const a = accs[i]
		const pointPrec = a.pt ? a.pt.precision : LP_UNKNOWN
		const eff = weakerPrecision(a.claimPrec, pointPrec)
		const lm = locationMark(eff)
		out.push({
			asked: a.asked,
			name: a.name,
			aka: a.aka,
			x: a.pt ? a.pt.x : 0,
			y: a.pt ? a.pt.y : 0,
			precision: eff,
			precisionLabel: lm.label,
			pointPrecision: pointPrec,
			claimPrecision: a.claimPrec,
			plottable: (a.pt != null) && lm.plottable,
			src: a.pt ? a.pt.src : '',
			viaAlias: a.pt ? (a.pt.asked !== a.pt.name) : false,
			note: a.pt ? a.pt.note : '索引与别名表都查不到点位，只出文字',
			fromIndexes: a.fromIndexes
		})
	}
	return out
}

// ---------- 诗作 ----------

function buildPoems(friendIdx: number, indexes: number[]): RelationPoemRef[] {
	const titles: string[] = []
	const fromMap: number[][] = []
	const addTitle = (t: string, from: number) => {
		let hit = -1
		for (let i = 0; i < titles.length; i++) if (titles[i] === t) hit = i
		if (hit < 0) {
			titles.push(t)
			const arr: number[] = []
			pushIndex(arr, from)
			fromMap.push(arr)
		} else pushIndex(fromMap[hit], from)
	}
	for (let i = 0; i < indexes.length; i++) {
		const ps = FRIEND_INTERACTIONS[indexes[i]].poems
		for (let j = 0; j < ps.length; j++) addTitle(ps[j], indexes[i])
	}
	if (friendIdx >= 0) {
		const pp = FRIEND_PROFILES[friendIdx].poems
		for (let j = 0; j < pp.length; j++) addTitle(pp[j], -1)
	}
	const out: RelationPoemRef[] = []
	for (let i = 0; i < titles.length; i++) {
		const t = titles[i]
		const rec = FRIEND_POEMS[t]
		const eid = poemId(t)
		const a = annotationOf(eid)
		const yf = yearFieldsOfEntity(eid, rec ? rec.year : 0, '')
		const lvl = markOf(levelOfEntity(eid))
		if (rec) {
			let authorName = ''
			if (rec.author === LIBAI_KEY) authorName = LIBAI_ZH
			else {
				const ai = profileIndexByKey(rec.author)
				authorName = ai >= 0 ? FRIEND_PROFILES[ai].zh : ''
			}
			out.push({
				title: t,
				no: poemArchiveNo(t),
				authorKey: rec.author,
				authorName: authorName.length > 0 ? authorName : '作者待核',
				authorClear: authorName.length > 0,
				yearShown: yearText(yf),
				place: rec.place,
				hasText: rec.content.length > 0,
				lineCount: rec.content.length,
				levelLabel: lvl.label,
				figure: lvl.figure,
				ink: lvl.ink,
				background: rec.background,
				fromIndexes: fromMap[i]
			})
		} else {
			// 只在 profile.poems 里出现、集内无本文：给诗题与「谁与李白互见」，不猜作者
			out.push({
				title: t,
				no: '',
				authorKey: '',
				authorName: '作者待核',
				authorClear: false,
				yearShown: yearText(yf),
				place: '',
				hasText: false,
				lineCount: 0,
				levelLabel: lvl.label,
				figure: lvl.figure,
				ink: lvl.ink,
				background: '',
				fromIndexes: fromMap[i]
			})
		}
	}
	// 有全文的排前面，其余按标题排——顺序稳定，便于逐条对照
	for (let a = 1; a < out.length; a++) {
		for (let b = a; b > 0; b--) {
			const cur = out[b]
			const prev = out[b - 1]
			const better = (cur.hasText && !prev.hasText) || (cur.hasText === prev.hasText && cur.title < prev.title)
			if (better) {
				out[b] = prev
				out[b - 1] = cur
			} else break
		}
	}
	return out
}

// ---------- 史料 ----------

/** 若干实体的主张并集，按主张 id 去重——「本页证据链 N 条」就按这个数 */
function distinctClaims(entityIds: string[]): HistoricalClaim[] {
	const out: HistoricalClaim[] = []
	for (let i = 0; i < entityIds.length; i++) {
		const list = entityClaims(entityIds[i])
		for (let j = 0; j < list.length; j++) {
			let seen = false
			for (let k = 0; k < out.length; k++) if (out[k].id === list[j].id) seen = true
			if (!seen) out.push(list[j])
		}
	}
	return out
}

function buildSources(entityIds: string[]): RelationSourceRef[] {
	const all = distinctClaims(entityIds)
	const ids: string[] = []
	const claimCount: number[] = []
	for (let i = 0; i < all.length; i++) {
		const sids = all[i].sourceIds
		for (let j = 0; j < sids.length; j++) {
			let hit = -1
			for (let m = 0; m < ids.length; m++) if (ids[m] === sids[j]) hit = m
			if (hit < 0) {
				ids.push(sids[j])
				claimCount.push(1)
			} else claimCount[hit] = claimCount[hit] + 1
		}
	}
	const out: RelationSourceRef[] = []
	for (let i = 0; i < ids.length; i++) {
		const s = sourceById(ids[i])
		if (!s) continue
		// 该史料在本页全部主张里的最弱档
		const claims: HistoricalClaim[] = []
		for (let j = 0; j < all.length; j++) {
			const c = all[j]
			for (let k = 0; k < c.sourceIds.length; k++) if (c.sourceIds[k] === s.id) { claims.push(c); break }
		}
		const lvl = markOf(weakestLevel(claims))
		out.push({
			id: s.id,
			title: s.title,
			compiler: s.compiler,
			dynasty: s.dynasty,
			typeLabel: s.type,
			yearShown: s.compiledYear > 0 ? (s.compiledYear + ' 成书') : '成书年代待考',
			contemporaneous: s.contemporaneous,
			claimCount: claimCount[i],
			levelLabel: lvl.label,
			figure: lvl.figure,
			ink: lvl.ink,
			note: s.note
		})
	}
	return out
}

// ---------- 主入口 ----------

/**
 * 构建结果缓存。关系页的 computed 每次渲染都会问一遍，而 buildRelationPage 要扫全部
 * 档案与事件；页面返回的又只是读用，不改字段，所以按问名缓存一份足够。
 * 别名与标准名算两个 key（同一页可能从两条路径进来）。
 */
const _cacheKeys: string[] = []
const _cachePages: RelationPage[] = []

function cached(key: string): RelationPage | null {
	for (let i = 0; i < _cacheKeys.length; i++) if (_cacheKeys[i] === key) return _cachePages[i]
	return null
}

function store(key: string, page: RelationPage) {
	if (key === '') return
	_cacheKeys.push(key)
	_cachePages.push(page)
}

export function buildRelationPage(friendKey: string): RelationPage | null {
	const hit = cached(friendKey)
	if (hit) return hit
	const resolved = resolvePersonKey(friendKey)
	const idx = profileIndexByKey(resolved)
	if (idx < 0) return null
	const p = FRIEND_PROFILES[idx]
	const indexes = interactionIndexesFor(p.key)

	// 时间线（地点先算，条目里要复用同一条口径，不许两套判断）
	const places = buildPlaces(idx, indexes)
	const timeline: RelationTimelineItem[] = []
	let peers: RelationRef[] = []
	const entityIds: string[] = []
	for (let i = 0; i < indexes.length; i++) {
		const n = indexes[i]
		const it = FRIEND_INTERACTIONS[n]
		const eid = interactionId(n)
		entityIds.push(eid)
		const a = annotationOf(eid)
		const yf = yearFieldsOfEntity(eid, it.year, '')
		const lvl = markOf(levelOfEntity(eid))
		const sids = sourceIdsOfEntity(eid)
		const others = othersOfInteraction(n, p.key)
		peers = mergeRefs(peers, others)
		// 地点显示：注记给了地名就按那份精度走；一个都没给就明说「地点待考」，不拿数据文件的 coord 反推
		let placeShown = ''
		let placePrecisionLabel = ''
		let placePlottable = false
		let px = 0
		let py = 0
		if (a.places.length > 0) {
			const rp = findPlaceByAsked(places, a.places[0])
			if (rp >= 0) {
				placeShown = a.places[0]
				placePrecisionLabel = places[rp].precisionLabel
				placePlottable = places[rp].plottable
				px = places[rp].x
				py = places[rp].y
			} else {
				placeShown = a.places[0]
				placePrecisionLabel = locationMark(a.locationPrecision).label
			}
		}
		timeline.push({
			entityId: eid,
			index: n,
			titleZh: it.titleZh,
			descZh: it.descZh,
			yearShown: yearText(yf),
			eraShown: a.eraText,
			tpLabel: timePrecisionLabel(yf.timePrecision),
			levelLabel: lvl.label,
			figure: lvl.figure,
			ink: lvl.ink,
			mark: lvl.mark,
			placeShown: placeShown,
			placePrecisionLabel: placePrecisionLabel,
			placePlottable: placePlottable,
			x: px,
			y: py,
			sceneId: it.sceneId,
			poemTitles: it.poems,
			others: others,
			claimCount: entityClaims(eid).length,
			sourceText: sourceLine(sids),
			hasAnnotation: hasAnnotation(eid),
			note: a.note,
			contentStatus: contentStatusLabel(a.contentStatus)
		})
	}

	// peers 的出处：把其所在事件的史料并过来
	for (let i = 0; i < peers.length; i++) {
		const ids: string[] = []
		for (let j = 0; j < peers[i].fromIndexes.length; j++) {
			const sids = sourceIdsOfEntity(interactionId(peers[i].fromIndexes[j]))
			for (let k = 0; k < sids.length; k++) {
				let seen = false
				for (let m = 0; m < ids.length; m++) if (ids[m] === sids[k]) seen = true
				if (!seen) ids.push(sids[k])
			}
		}
		peers[i].sourceText = sourceLine(ids)
	}

	const poems = buildPoems(idx, indexes)

	// 诗作的实体也进史料口径
	for (let i = 0; i < poems.length; i++) entityIds.push(poemId(poems[i].title))
	const sources = buildSources(entityIds)

	// 关系简介：只用档案与本页已经算出来的数，不复述 story 里的史实判断
	const typeKey = personRelationTypeKey(p.relation)
	const parts: string[] = []
	parts.push(p.zh + '，' + p.identity)
	if (p.courtesyZh.length > 0) parts.push(p.courtesyZh)
	parts.push('与李白' + p.relation + '，属' + circleLabelOf(p.circle))
	parts.push('亲密度 ' + p.intimacy + '，文献所见相见 ' + p.meetingCount + ' 次')
	parts.push(indexes.length > 0
		? '本页据交往事件表还原 ' + indexes.length + ' 条同场记录'
		: '交往事件表内暂无可挂的条目，行迹与赠答只能回档案字段与诗题里找')
	const summary = parts.join('；') + '。'

	const rows: RelationRow[] = []
	const peerEids: string[] = []
	for (let i = 0; i < peers.length; i++) {
		for (let j = 0; j < peers[i].fromIndexes.length; j++) peerEids.push(interactionId(peers[i].fromIndexes[j]))
	}
	const peerSrcIds = sourceIdsOfEntities(peerEids)
	rows.push({
		label: '相关人物',
		caption: peers.length > 0 ? '同场出现于上述交往事件' : '交往事件里未见第三方',
		count: peers.length,
		unit: '人',
		sourceText: sourceLine(peerSrcIds),
		sourcePending: peerSrcIds.length === 0
	})
	const placeSrcIds = sourceIdsOfEntities(eventEntityIds(indexes))
	let unplotted = 0
	for (let i = 0; i < places.length; i++) if (!places[i].plottable) unplotted = unplotted + 1
	rows.push({
		label: '共同活动地点',
		caption: places.length === 0
			? '交往事件与档案都没给出地名'
			: (unplotted > 0 ? ('其中 ' + unplotted + ' 处只有文字没有点位（精度不够或索引缺坐标）') : '全部可在舆图定位'),
		count: places.length,
		unit: '处',
		sourceText: sourceLine(placeSrcIds),
		sourcePending: placeSrcIds.length === 0
	})
	const poemEids: string[] = []
	for (let i = 0; i < poems.length; i++) poemEids.push(poemId(poems[i].title))
	const poemSrcIds = sourceIdsOfEntities(poemEids)
	let poemsNoText = 0
	for (let i = 0; i < poems.length; i++) if (!poems[i].hasText) poemsNoText = poemsNoText + 1
	rows.push({
		label: '交游相关诗作',
		caption: poems.length === 0
			? '交往事件与档案里都没有与李白互见的诗作'
			: (poemsNoText > 0 ? ('其中 ' + poemsNoText + ' 首只有诗题，集内未收本文') : '全部有全文可读'),
		count: poems.length,
		unit: '首',
		sourceText: sourceLine(poemSrcIds),
		sourcePending: poemSrcIds.length === 0
	})
	const rowSrcIds: string[] = []
	for (let i = 0; i < sources.length; i++) rowSrcIds.push(sources[i].id)
	const rowSrcText = sourceLine(rowSrcIds)
	rows.push({
		label: '史料来源',
		caption: sources.length > 0 ? ('本页证据链共 ' + sources.length + ' 部文献、' + countClaims(entityIds) + ' 条主张') : '尚无主张可引',
		count: sources.length,
		unit: '部',
		sourceText: rowSrcText,
		sourcePending: rowSrcText === ''
	})

	let knownYears = 0
	for (let i = 0; i < timeline.length; i++) if (timeline[i].yearShown !== '年代待考') knownYears = knownYears + 1

	const stats: RelationStats = {
		interactionTotal: FRIEND_INTERACTIONS.length,
		interactionShown: indexes.length,
		claimTotal: countClaims(entityIds),
		sourceTotal: sources.length,
		pendingRows: countPendingRows(rows),
		knownYears: knownYears,
		unplottedPlaces: unplotted,
		poemsNoText: poemsNoText
	}

	let firstShown = ''
	let lastShown = ''
	if (timeline.length > 0) {
		firstShown = timeline[0].yearShown
		lastShown = timeline[timeline.length - 1].yearShown
	}

	const built: RelationPage = {
		friendKey: p.key,
		archiveNo: personArchiveNo(p.key),
		// 关系编号按档案原序 +1；李白本人不占关系号，不与任何人的关系页撞号
		relationId: relationArchiveNo(p.key),
		zh: p.zh,
		en: p.en,
		courtesy: p.courtesyZh,
		identity: p.identity,
		birthplace: p.birthplace,
		spanText: p.span.length >= 2 ? (p.span[0] + '—' + p.span[1]) : '生卒待考',
		relationTag: p.relation,
		circleLabel: circleLabelOf(p.circle),
		relationTypeKey: typeKey,
		relationTypeZh: personRelationTypeZh(typeKey),
		intimacy: p.intimacy,
		meetingCount: p.meetingCount,
		summary: summary,
		statusText: contentStatusLabel(CS_DRAFT) + (isPublished(CS_DRAFT) ? '' : '（本页全部条目尚未人工校订）'),
		firstMeetShown: firstShown,
		lastMeetShown: lastShown,
		timeline: timeline,
		peers: peers,
		places: places,
		poems: poems,
		sources: sources,
		rows: rows,
		stats: stats
	}
	store(friendKey, built)
	if (resolved !== friendKey) store(resolved, built)
	return built
}

function countClaims(entityIds: string[]): number {
	return distinctClaims(entityIds).length
}

/** 按「问过的名字」找回已合并的地点条目（注记给的第一写法可能与标准名不同） */
function findPlaceByAsked(list: RelationPlaceRef[], asked: string): number {
	for (let i = 0; i < list.length; i++) {
		if (list[i].asked === asked) return i
		for (let j = 0; j < list[i].aka.length; j++) if (list[i].aka[j] === asked) return i
		if (list[i].name === asked) return i
	}
	return -1
}

function countPendingRows(rows: RelationRow[]): number {
	let n = 0
	for (let i = 0; i < rows.length; i++) if (rows[i].sourcePending) n = n + 1
	return n
}

/** 有关系页可进的人物（有档案的都算，事件为 0 的也照样出页面，只是时间线空着说明缺什么） */
export function relationPageKeys(): string[] {
	const out: string[] = []
	for (let i = 0; i < FRIEND_PROFILES.length; i++) out.push(FRIEND_PROFILES[i].key)
	return out
}

/** 有交往事件可看的人物 key 列表（朋友圈页做筛选时用） */
export function relationKeysWithEvents(): string[] {
	const out: string[] = []
	for (let i = 0; i < FRIEND_PROFILES.length; i++) {
		if (interactionIndexesFor(FRIEND_PROFILES[i].key).length > 0) out.push(FRIEND_PROFILES[i].key)
	}
	return out
}

/** 挂不进任何关系页的交往事件下标——验收口径里唯一允许的白名单外泄漏都该由它报出来 */
export function uncoveredInteractionIndexes(): number[] {
	const covered: number[] = []
	for (let i = 0; i < FRIEND_PROFILES.length; i++) {
		const list = interactionIndexesFor(FRIEND_PROFILES[i].key)
		for (let j = 0; j < list.length; j++) pushIndex(covered, list[j])
	}
	// 只有李白本人在场的事件本来就没有关系页
	const out: number[] = []
	for (let i = 0; i < FRIEND_INTERACTIONS.length; i++) {
		let seen = false
		for (let j = 0; j < covered.length; j++) if (covered[j] === i) seen = true
		if (!seen) out.push(i)
	}
	return out
}

/** 交往事件里出现、却查无档案的人物 key（别名解析后仍然找不到才算漏） */
export function personKeysWithoutProfile(): string[] {
	const out: string[] = []
	for (let i = 0; i < FRIEND_INTERACTIONS.length; i++) {
		const persons = FRIEND_INTERACTIONS[i].persons
		for (let j = 0; j < persons.length; j++) {
			const k = persons[j]
			if (k === LIBAI_KEY) continue
			if (profileIndexByKey(resolvePersonKey(k)) < 0) {
				let seen = false
				for (let m = 0; m < out.length; m++) if (out[m] === k) seen = true
				if (!seen) out.push(k)
			}
		}
	}
	return out
}

// ---------- 关系网连线表（阶段 1.2） ----------
//
// 页面只画这张表给的线，不自己判断谁和谁有关系：
// ① 放射线（李白 ↔ 某人）＝每个人物档案一条；线能不能落到具体某条交往记录，
//    由该人物关系页时间线的第一条决定，用的就是页面上那个 entityId——
//    所以「点线落到的记录」与「页面上排在最前的记录」必然是同一条，不会两套口径。
// ② 同场连线（某人 ↔ 某人）＝只认 persons 同时含 libai 与这两人的交往事件，
//    即设计稿里的「同一事件在场」，不是私交判断。没和李白同场的事件不参与，
//    否则等于凭空造出一条稿子里没有的关系。
//    点这条线只能打开「李白 ↔ 某一侧」的关系页；选哪一侧要有规矩：
//    亲密度高的一侧，平局取档案原序靠前的，并把理由写出来（页面上会说）。

export interface NetSpoke {
	key: string
	zh: string
	hasEvents: boolean
	entityId: string
	titleZh: string
	yearShown: string
}

export interface NetPeerLink {
	a: string
	b: string
	aZh: string
	bZh: string
	count: number
	entityId: string
	titleZh: string
	yearShown: string
	preferred: string
	preferredZh: string
	otherSide: string
	otherZh: string
	pickReason: string
}

export interface NetEdgeTable {
	spokes: NetSpoke[]
	peerLinks: NetPeerLink[]
}

let _edgeTable: NetEdgeTable | null = null

function pairRank(a: string, b: string): string {
	return a < b ? (a + '|' + b) : (b + '|' + a)
}

export function networkEdgeTable(): NetEdgeTable {
	if (_edgeTable !== null) return _edgeTable
	const spokes: NetSpoke[] = []
	for (let i = 0; i < FRIEND_PROFILES.length; i++) {
		const p = FRIEND_PROFILES[i]
		const pg = buildRelationPage(p.key)
		const s: NetSpoke = { key: p.key, zh: p.zh, hasEvents: false, entityId: '', titleZh: '', yearShown: '' }
		if (pg !== null && pg.timeline.length > 0) {
			s.hasEvents = true
			s.entityId = pg.timeline[0].entityId
			s.titleZh = pg.timeline[0].titleZh
			s.yearShown = pg.timeline[0].yearShown
		}
		spokes.push(s)
	}

	const pairIds: string[] = []
	const pairA: string[] = []
	const pairB: string[] = []
	const pairIndexes: number[][] = []
	for (let i = 0; i < FRIEND_INTERACTIONS.length; i++) {
		const persons = FRIEND_INTERACTIONS[i].persons
		let withLibai = false
		const others: string[] = []
		for (let j = 0; j < persons.length; j++) {
			const raw = persons[j]
			if (raw === LIBAI_KEY) {
				withLibai = true
				continue
			}
			const k = resolvePersonKey(raw)
			if (profileIndexByKey(k) < 0) continue
			let seen = false
			for (let m = 0; m < others.length; m++) if (others[m] === k) seen = true
			if (!seen) others.push(k)
		}
		if (!withLibai || others.length < 2) continue
		for (let x = 0; x < others.length; x++) {
			for (let y = x + 1; y < others.length; y++) {
				const id = pairRank(others[x], others[y])
				let at = -1
				for (let m = 0; m < pairIds.length; m++) if (pairIds[m] === id) at = m
				if (at < 0) {
					const list: number[] = []
					list.push(i)
					pairIds.push(id)
					pairA.push(others[x])
					pairB.push(others[y])
					pairIndexes.push(list)
				} else {
					pushIndex(pairIndexes[at], i)
				}
			}
		}
	}

	const peerLinks: NetPeerLink[] = []
	for (let m = 0; m < pairIds.length; m++) {
		const a = pairA[m]
		const b = pairB[m]
		const idxs = pairIndexes[m]
		// 定位事件取「A 的关系页时间线里最先出现的那条同场记录」，与页面顺序同一口径
		const aList = interactionIndexesFor(a)
		let firstIdx = idxs[0]
		for (let j = 0; j < aList.length; j++) {
			let hit = false
			for (let k = 0; k < idxs.length; k++) if (idxs[k] === aList[j]) hit = true
			if (hit) {
				firstIdx = aList[j]
				break
			}
		}
		const pgA = buildRelationPage(a)
		const pgB = buildRelationPage(b)
		let titleZh = ''
		let yearShown = ''
		if (pgA !== null) {
			for (let j = 0; j < pgA.timeline.length; j++) {
				if (pgA.timeline[j].index !== firstIdx) continue
				titleZh = pgA.timeline[j].titleZh
				yearShown = pgA.timeline[j].yearShown
			}
		}
		const ia = profileIndexByKey(a)
		const ib = profileIndexByKey(b)
		const intimA = ia >= 0 ? FRIEND_PROFILES[ia].intimacy : 0
		const intimB = ib >= 0 ? FRIEND_PROFILES[ib].intimacy : 0
		const zhA = pgA !== null ? pgA.zh : a
		const zhB = pgB !== null ? pgB.zh : b
		let preferred = a
		let pickReason = ''
		if (intimA !== intimB) {
			preferred = intimA > intimB ? a : b
			pickReason = '亲密度 ' + (intimA > intimB ? intimA : intimB) + ' > ' + (intimA > intimB ? intimB : intimA)
		} else {
			preferred = ia <= ib ? a : b
			pickReason = '亲密度同为 ' + intimA + '，按档案原序取' + (ia <= ib ? zhA : zhB)
		}
		const otherSide = preferred === a ? b : a
		const pgP = preferred === a ? pgA : pgB
		const pgO = preferred === a ? pgB : pgA
		const link: NetPeerLink = {
			a: a,
			b: b,
			aZh: zhA,
			bZh: zhB,
			count: idxs.length,
			entityId: interactionId(firstIdx),
			titleZh: titleZh,
			yearShown: yearShown,
			preferred: preferred,
			preferredZh: pgP !== null ? pgP.zh : preferred,
			otherSide: otherSide,
			otherZh: pgO !== null ? pgO.zh : otherSide,
			pickReason: pickReason
		}
		peerLinks.push(link)
	}
	_edgeTable = { spokes: spokes, peerLinks: peerLinks }
	return _edgeTable
}
