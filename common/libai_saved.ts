// 本地收藏（阶段 1.4）· 数据层
//
// 口径（先读，别绕）：
// · 存的是「引用」不是「快照」：本地只写 kind + ref + 时间戳，标题 / 年份 / 档案号一律现取现算。
//   理由：数据表改了名或补了内容，收藏页必须跟着变；存快照会出现「收藏里的杜甫和档案里的杜甫不是一个人」。
//   代价是实体被删掉之后收藏会失效，所以 stale 必须显式渲染成「条目已失效」，不许悄悄少一条。
// · 全项目只有一个存储 key（SAVED_KEY）和一对读写函数。两处各写各的 key，
//   冷启动就会读出两份收藏，且互相看不见。
// · kind 只有 SAVED_KINDS 这三个值，收藏页按这个顺序出 tab。页面不许自己传字符串——
//   拼错的 kind 会存进一条永远读不出来的记录，而且不报错。
// · 本模块不弹窗：取消收藏的二次确认是页面的职责（uni.showModal）。数据层保持纯函数，
//   门禁才能直接验收集合本身，而不是验一次点击的副作用。
// · 年份 / 号 / 状态 / 作者姓名全部走已有口径出口（yearText、personArchiveNo、poemByTitle、
//   contentStatusLabel、authorName），收藏页不许出现第二种写法。
// · 序列化走行式文本而不是 JSON：分隔符是控制字符 \u0001，诗题、人物 key、事件号都不含它；
//   JSON 在 uni-app x 里 parse 回来是 UTSJSONObject，取字段还得再断言一次，不如三个定长标量直白。

import { FRIEND_PROFILES } from './libai_friends_data'
import { HISTORICAL_EVENTS, eventById } from './libai_events'
import { contentStatusLabel } from './libai_schema'
import { personArchiveNo, relationAvatarUrl, resolvePersonKey, eventYearShown } from './libai_relations'
import { poemByTitle, tierLabel, TIER_FULL } from './libai_poems'

export const SAVED_KIND_PERSON = 'person'
export const SAVED_KIND_POEM = 'poem'
export const SAVED_KIND_EVENT = 'event'

/** 收藏页 tab 顺序即此数组顺序；新增一类必须同时补 resolveSavedItem 的分支 */
export const SAVED_KINDS: string[] = [SAVED_KIND_PERSON, SAVED_KIND_POEM, SAVED_KIND_EVENT]

export const SAVED_KIND_LABELS: string[] = ['人物', '诗词', '事件']

/** 存储 key：只有下面的读写函数碰它，页面一律走函数 */
export const SAVED_KEY = 'libai.saved.v1'

/** 收藏上限：超了拒绝写入并给出可见理由，不静默丢最早的条目 */
export const SAVED_MAX = 300

const FIELD_SEP = '\u0001'
const ROW_SEP = '\n'

export interface SavedItem {
	kind: string
	ref: string
	/** 收藏时刻（毫秒），页面按它倒序排 */
	at: number
}

/** 现取现算之后的收藏条目；失效条目仍保留字段形状，好让页面说清「为什么点不动」 */
export interface ResolvedSaved {
	kind: string
	ref: string
	at: number
	/** 档案号；诗词有目无文时为空串，页面显示「编号待补」 */
	no: string
	title: string
	/** 一行副信息：年份 / 身份 / 作者 / 类别，全部来自口径出口 */
	meta: string
	/** 内容状态短标（考订中 / 资料待补 / 已发布）；人物档案没有这个维度，空串 */
	statusLabel: string
	/** 人物类才有头像；其余空串 */
	avatarUrl: string
	/** 能不能跳详情：人物跳人物卡、诗词跳诗词档案页（存目也照跳），事件在本页内出速览，失效条目不可点 */
	linkable: boolean
	/** 引用查不到实体（数据改名或删条目） */
	stale: boolean
}

export interface SaveToggleResult {
	ok: boolean
	nowSaved: boolean
	/** 失败时给页面的可见理由，页面必须显示出来，不许只 console */
	reason: string
}

export function savedKindLabel(kind: string): string {
	for (let i = 0; i < SAVED_KINDS.length; i++) {
		if (SAVED_KINDS[i] === kind) return SAVED_KIND_LABELS[i]
	}
	return '未知类别'
}

export function isSavedKind(kind: string): boolean {
	for (let i = 0; i < SAVED_KINDS.length; i++) if (SAVED_KINDS[i] === kind) return true
	return false
}

// ============ 序列化 / 反序列化（纯函数，门禁与页面跑同一份） ============

export function serializeSaved(items: SavedItem[]): string {
	const rows: string[] = []
	for (let i = 0; i < items.length; i++) {
		rows.push(items[i].kind + FIELD_SEP + items[i].ref + FIELD_SEP + items[i].at.toString())
	}
	return rows.join(ROW_SEP)
}

export interface ParsedSaved {
	items: SavedItem[]
	/** 读不懂的行数：坏行不拦收藏功能，但必须让页面和门禁知道「这份存储被别的版本写过」 */
	badRows: number
}

export function parseSaved(text: string): ParsedSaved {
	const out: SavedItem[] = []
	let bad = 0
	if (text.length === 0) return { items: out, badRows: 0 }
	const rows = text.split(ROW_SEP)
	for (let i = 0; i < rows.length; i++) {
		const row = rows[i]
		if (row.length === 0) continue
		const f = row.split(FIELD_SEP)
		if (f.length !== 3) { bad++; continue }
		if (!isSavedKind(f[0])) { bad++; continue }
		if (f[1].length === 0) { bad++; continue }
		const at = parseInt(f[2])
		if (isNaN(at)) { bad++; continue }
		out.push({ kind: f[0], ref: f[1], at: at })
	}
	return { items: out, badRows: bad }
}

// ============ 存储读写（唯一碰 uni.*Storage 的地方） ============

export function readSaved(): SavedItem[] {
	return parseSaved(readSavedText()).items
}

export function readSavedText(): string {
	const raw = uni.getStorageSync(SAVED_KEY)
	// uni-app x 的 getStorageSync 回 Any?；!! 判空是 UTS 侧唯一两边（小程序 JS / App Kotlin）都认的写法
	return !!raw ? (raw as string) : ''
}

export function writeSaved(items: SavedItem[]): void {
	uni.setStorageSync(SAVED_KEY, serializeSaved(items))
}

// ============ 集合操作 ============

export function indexOfSaved(items: SavedItem[], kind: string, ref: string): number {
	for (let i = 0; i < items.length; i++) {
		if (items[i].kind === kind && items[i].ref === ref) return i
	}
	return -1
}

export function isSaved(items: SavedItem[], kind: string, ref: string): boolean {
	return indexOfSaved(items, kind, ref) >= 0
}

/** 收藏按钮的显示态：人物卡正面、诗词馆列表与详情页、收藏页每一行共用同一条文案 */
export interface SavedEntryState {
	kind: string
	ref: string
	saved: boolean
	/** 按钮文字：收藏 / 已收藏 */
	label: string
}

export function savedEntryState(kind: string, ref: string, items: SavedItem[]): SavedEntryState {
	const saved = isSaved(items, kind, ref)
	return { kind: kind, ref: ref, saved: saved, label: saved ? '已收藏' : '收藏' }
}

/** 计数：收藏页 tab 上的角标用它，页面不许自己 filter 一遍再数 */
export function countSaved(items: SavedItem[], kind: string): number {
	let n = 0
	for (let i = 0; i < items.length; i++) if (items[i].kind === kind) n++
	return n
}

/**
 * 切换收藏状态并落盘。返回 ok=false 时 nowSaved 仍是切换前的状态，页面据此回滚 UI。
 * 二次确认不在这里做——数据层被门禁直接调用，弹窗会把校验变成一次交互测试。
 */
export function toggleSaved(kind: string, ref: string): SaveToggleResult {
	if (!isSavedKind(kind)) {
		return { ok: false, nowSaved: false, reason: '收藏类别不合法：' + kind }
	}
	if (ref.length === 0) {
		return { ok: false, nowSaved: false, reason: '这条内容没有可收藏的引用' }
	}
	const items = readSaved()
	const hit = indexOfSaved(items, kind, ref)
	if (hit >= 0) {
		const rest: SavedItem[] = []
		for (let i = 0; i < items.length; i++) if (i !== hit) rest.push(items[i])
		writeSaved(rest)
		return { ok: true, nowSaved: false, reason: '' }
	}
	if (items.length >= SAVED_MAX) {
		return { ok: false, nowSaved: false, reason: '收藏已达上限 ' + SAVED_MAX + ' 条，先清几条再存' }
	}
	items.push({ kind: kind, ref: ref, at: Date.now() })
	writeSaved(items)
	return { ok: true, nowSaved: true, reason: '' }
}

export function removeSaved(kind: string, ref: string): number {
	const items = readSaved()
	const rest: SavedItem[] = []
	for (let i = 0; i < items.length; i++) {
		if (items[i].kind === kind && items[i].ref === ref) continue
		rest.push(items[i])
	}
	const removed = items.length - rest.length
	writeSaved(rest)
	return removed
}

// ============ 现取现算 ============

/** 事件起止年 → 一行年份写法；口径与事件档案页共用 libai_relations.eventYearShown */
function eventYearText(eventId: string): string {
	const e = eventById(eventId)
	if (e == null) return ''
	return eventYearShown(e.startYear, e.startPrecision, e.endYear, e.endPrecision, e.timeDescription)
}

function resolvePerson(ref: string): ResolvedSaved {
	const key = resolvePersonKey(ref)
	let idx = -1
	for (let i = 0; i < FRIEND_PROFILES.length; i++) if (FRIEND_PROFILES[i].key === key) idx = i
	if (idx < 0) {
		return {
			kind: SAVED_KIND_PERSON, ref: ref, at: 0, no: '', title: ref,
			meta: '档案里已经查不到这个人', statusLabel: '', avatarUrl: '', linkable: false, stale: true
		}
	}
	const p = FRIEND_PROFILES[idx]
	const span = p.span.length >= 2 && (p.span[0] != 0 || p.span[1] != 0)
		? p.span[0].toString() + '—' + p.span[1].toString()
		: '生卒待考'
	return {
		kind: SAVED_KIND_PERSON, ref: ref, at: 0,
		no: personArchiveNo(p.key),
		title: p.zh,
		meta: p.identity + ' · ' + p.relation + ' · 生卒 ' + span,
		statusLabel: '',
		avatarUrl: relationAvatarUrl(p.key),
		linkable: true, stale: false
	}
}

// 诗词收藏行读诗目总表（阶段 1.5 之后）：以前只查 FRIEND_POEMS，
// 结果《春望》这类「有目无文」的收藏一进来就标「已失效」，可它明明查得到——只是没正文。
// 现在失效只留给总表里真查不到的题名；有目无文的走详情页的空态。
function resolvePoem(ref: string): ResolvedSaved {
	const row = poemByTitle(ref)
	if (row == null) {
		return {
			kind: SAVED_KIND_POEM, ref: ref, at: 0, no: '', title: ref,
			meta: '诗目总表里查不到这一条（题名可能被改过）', statusLabel: '', avatarUrl: '',
			linkable: false, stale: true
		}
	}
	return {
		kind: SAVED_KIND_POEM, ref: ref, at: 0,
		no: row.no,
		title: row.title,
		meta: row.yearShown + ' · ' + row.authorShown + ' · ' + tierLabel(row.tier),
		statusLabel: row.tier === TIER_FULL ? '' : '内容待补',
		avatarUrl: '',
		linkable: true, stale: false
	}
}

function resolveEvent(ref: string): ResolvedSaved {
	const e = eventById(ref)
	if (e == null) {
		return {
			kind: SAVED_KIND_EVENT, ref: ref, at: 0, no: '', title: ref,
			meta: '事件表里已经查不到这一条', statusLabel: '', avatarUrl: '', linkable: false, stale: true
		}
	}
	return {
		kind: SAVED_KIND_EVENT, ref: ref, at: 0,
		no: e.eventId,
		title: e.title,
		meta: eventYearText(ref) + ' · ' + e.category + ' · 参与 ' + e.persons.length.toString() + ' 人',
		statusLabel: contentStatusLabel(e.contentStatus),
		avatarUrl: '',
		linkable: true, stale: false
	}
}

export function resolveSavedItem(kind: string, ref: string, at: number): ResolvedSaved {
	let r: ResolvedSaved
	if (kind === SAVED_KIND_PERSON) r = resolvePerson(ref)
	else if (kind === SAVED_KIND_POEM) r = resolvePoem(ref)
	else if (kind === SAVED_KIND_EVENT) r = resolveEvent(ref)
	else {
		r = {
			kind: kind, ref: ref, at: at, no: '', title: ref,
			meta: '未知的收藏类别', statusLabel: '', avatarUrl: '', linkable: false, stale: true
		}
	}
	r.at = at
	return r
}

/** 某一类的收藏，按收藏时刻倒序（新收的在最上面）；页面直接 v-for 这个 */
export function resolveSavedOfKind(kind: string, items: SavedItem[]): ResolvedSaved[] {
	const picked: SavedItem[] = []
	for (let i = 0; i < items.length; i++) if (items[i].kind === kind) picked.push(items[i])
	picked.sort((a: SavedItem, b: SavedItem): number => b.at - a.at)
	const out: ResolvedSaved[] = []
	for (let i = 0; i < picked.length; i++) out.push(resolveSavedItem(picked[i].kind, picked[i].ref, picked[i].at))
	return out
}

/** 事件表全部条目（收藏页事件 tab 的空态引导用），按起始年正序 */
export function eventBrowseList(): ResolvedSaved[] {
	const ids: string[] = []
	for (let i = 0; i < HISTORICAL_EVENTS.length; i++) ids.push(HISTORICAL_EVENTS[i].eventId)
	const out: ResolvedSaved[] = []
	for (let j = 0; j < ids.length; j++) out.push(resolveSavedItem(SAVED_KIND_EVENT, ids[j], 0))
	out.sort((a: ResolvedSaved, b: ResolvedSaved): number => {
		const ea = eventById(a.ref)
		const eb = eventById(b.ref)
		if (ea == null || eb == null) return 0
		return ea.startYear - eb.startYear
	})
	return out
}

/** 去重后的收藏条数（同一 kind+ref 被老版本写过两次时不会重复计数） */
export function distinctSavedCount(items: SavedItem[]): number {
	const seen: string[] = []
	let n = 0
	for (let i = 0; i < items.length; i++) {
		const sig = items[i].kind + FIELD_SEP + items[i].ref
		if (seen.indexOf(sig) >= 0) continue
		seen.push(sig)
		n++
	}
	return n
}