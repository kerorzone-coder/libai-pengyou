// 舆图上下文快照 + 地名→点位解析
//
// 口径（四条，改这个文件前先读）：
// 1. 坐标一律来自机械抽取的生成文件（FRIEND_PLACE_INDEX / LIBAI_LOCATIONS / 场景自带 screenX/Y），
//    本文件不新增、不修改任何坐标。别名表只做「别名 → 已有标准名」的重定向。
// 2. 别名的目标必须能在索引里查到，且不得指向另一条别名（防成环）。
//    这一条由 tools/check_data.mjs 每次自检，手工加别名前先跑一遍。
// 3. resolvePlace() 只回答「我们手上有没有这个点的坐标」。某个地点在某个事件里到底能不能落点，
//    由 libai_events.ts 里该 EventPlace.plottable 决定——区域级、传说级不许落点，
//    两边结论不一致时以 events 的 plottable 为准。
// 4. 快照字段名与 pages/index/index.uvue 的实际响应式状态一一对应，
//    改名要同步改页面，否则恢复出来的是一份静默失效的空快照。

import { ref } from 'vue'
import { FRIEND_PLACE_INDEX, FriendPlaceRef } from './libai_friends_data'
import { LIBAI_LOCATIONS, LIBAI_TRAJECTORY } from './libai_trajectory_data'
import { LP_POINT, LP_CITY, LP_REGION, LP_UNKNOWN } from './libai_schema'

// ---------- 一、图层开关口径 ----------

/** 与 index.uvue 的 layerOn + 两个独立开关同名，不多不少 */
export const LAYER_KEYS: string[] = ['labels', 'rivers', 'regions', 'daoNames', 'polity', 'pref', 'legacyStops', 'friendJourneys', 'trajectory']

export interface MapLayerState {
	labels: boolean
	rivers: boolean
	regions: boolean
	daoNames: boolean
	polity: boolean
	pref: boolean
	legacyStops: boolean
	friendJourneys: boolean
	trajectory: boolean
}

export function defaultLayerState(): MapLayerState {
	return {
		labels: true,
		rivers: true,
		regions: true,
		daoNames: true,
		polity: true,
		pref: true,
		legacyStops: false,
		friendJourneys: false,
		trajectory: true
	}
}

export function layerLabel(key: string): string {
	if (key === 'labels') return '州县注记'
	if (key === 'rivers') return '水系'
	if (key === 'regions') return '疆域'
	if (key === 'daoNames') return '道名'
	if (key === 'polity') return '政权'
	if (key === 'pref') return '州界'
	if (key === 'legacyStops') return '旧十二站'
	if (key === 'friendJourneys') return '友人行迹'
	if (key === 'trajectory') return '人生轨迹'
	return key
}

// ---------- 二、上下文快照 ----------

export interface MapCameraState {
	x: number
	y: number
	zoom: number
}

/** 一次离开的完整现场：相机 + 图层 + 时间 + 选中实体 */
export interface MapContext {
	camera: MapCameraState
	layers: MapLayerState
	overview: boolean
	year: number
	stageIndex: number
	sceneId: string
	journeyKey: string
	friendIndex: number
	fullscreen: boolean
	cardMode: string
	/** 由谁存入，回来时提示用 */
	fromPage: string
	savedAt: number
}

const _ctx = ref<MapContext | null>(null)

export function captureMapContext(
	camera: MapCameraState,
	layers: MapLayerState,
	overview: boolean,
	year: number,
	stageIndex: number,
	sceneId: string,
	journeyKey: string,
	friendIndex: number,
	fullscreen: boolean,
	cardMode: string,
	fromPage: string
): MapContext {
	const snap: MapContext = {
		camera: { x: camera.x, y: camera.y, zoom: camera.zoom },
		layers: {
			labels: layers.labels,
			rivers: layers.rivers,
			regions: layers.regions,
			daoNames: layers.daoNames,
			polity: layers.polity,
			pref: layers.pref,
			legacyStops: layers.legacyStops,
			friendJourneys: layers.friendJourneys,
			trajectory: layers.trajectory
		},
		overview: overview,
		year: year,
		stageIndex: stageIndex,
		sceneId: sceneId,
		journeyKey: journeyKey,
		friendIndex: friendIndex,
		fullscreen: fullscreen,
		cardMode: cardMode,
		fromPage: fromPage,
		savedAt: Date.now()
	}
	_ctx.value = snap
	return snap
}

/** 只看不取：页面判断「要不要恢复」时用 */
export function peekMapContext(): MapContext | null {
	return _ctx.value
}

/** 取走并清空：恢复一次即失效，避免下次进舆图被旧现场劫持 */
export function takeMapContext(): MapContext | null {
	const c = _ctx.value
	_ctx.value = null
	return c
}

export function clearMapContext() {
	_ctx.value = null
}

// ---------- 三、地名 → 点位 ----------

export interface PlacePoint {
	/** 标准名（别名解析后的结果） */
	name: string
	/** 用户实际问的名字，与 name 不同时说明走了别名 */
	asked: string
	x: number
	y: number
	/** 坐标出处：locations / journey / poem / atlasLabel / scene */
	src: string
	/** 点位精度口径，取 libai_schema 的 LP_* */
	precision: string
	note: string
}

interface PlaceSeed {
	name: string
	x: number
	y: number
	src: string
	precision: string
	note: string
}

interface PlaceAlias {
	alias: string
	target: string
	precision: string
	note: string
}

const _seeds: PlaceSeed[] = []

function pushSeed(name: string, x: number, y: number, src: string, precision: string, note: string) {
	for (let i = 0; i < _seeds.length; i++) {
		// 同名以先入者为准：FRIEND_PLACE_INDEX 已经过投影反查，优先级最高
		if (_seeds[i].name === name) return
	}
	_seeds.push({ name: name, x: x, y: y, src: src, precision: precision, note: note })
}

// 1) 人物卡地名索引（已由网页版图层反查过坐标，部分条目带 label 说明是异写）
for (const k in FRIEND_PLACE_INDEX) {
	const r: FriendPlaceRef = FRIEND_PLACE_INDEX[k]
	if (!r) continue
	pushSeed(r.name, r.x, r.y, r.src, LP_POINT, r.label ? '索引内异写作「' + r.label + '」' : '')
}

// 2) 36 个轨迹地点（网页版精确投影）
for (const k in LIBAI_LOCATIONS) {
	const l = LIBAI_LOCATIONS[k]
	if (!l) continue
	pushSeed(l.name, l.x, l.y, 'locations', LP_POINT, '经纬度 ' + l.lng + ', ' + l.lat)
}

// 3) 29 个场景锚点（scene 自带的 screenX/Y 就是画布落点，长地名也收，页面可直接问场景全名）
for (let s = 0; s < LIBAI_TRAJECTORY.length; s++) {
	const scenes = LIBAI_TRAJECTORY[s].scenes
	for (let i = 0; i < scenes.length; i++) {
		pushSeed(scenes[i].locationName, scenes[i].screenX, scenes[i].screenY, 'scene', LP_POINT, '阶段「' + LIBAI_TRAJECTORY[s].name + '」场景锚点')
	}
}

/**
 * 点位已有、但精度或提示需要收口的条目。只改 precision/note，不动坐标。
 * 之所以单列，是因为这三处在网页版索引里被当成普通点位用了。
 */
const _overrides: PlaceAlias[] = [
	{ alias: '夜郎', target: '夜郎', precision: LP_REGION, note: '夜郎故地有「桐梓」「赫章」「正安」诸说，索引点位仅为示意，必须配「存在争议」标记' },
	{ alias: '沉香亭', target: '沉香亭', precision: LP_CITY, note: '兴庆宫内的建筑，与长安共用点位，不是独立地理点' },
	{ alias: '梁宋', target: '梁宋', precision: LP_REGION, note: '梁、宋两州连称，指一片活动区域' }
]

function applyOverride(o: PlaceAlias) {
	for (let i = 0; i < _seeds.length; i++) {
		if (_seeds[i].name === o.target) {
			_seeds[i].precision = o.precision
			_seeds[i].note = o.note
			return
		}
	}
}

for (let i = 0; i < _overrides.length; i++) applyOverride(_overrides[i])

/**
 * 别名 → 标准名。只收录「同一地点的异写 / 上下级地名」，且目标一定在上面的索引里
 * （自检脚本会逐条验，目标查不到就报错）。标准名本身已在索引里的不再写别名——
 * 那是死条目，直接命中就返回了。
 * 精度降级的条目（州治代指、府城代指）在 note 里写明凭什么，不许悄悄当成精确点位。
 */
const _aliases: PlaceAlias[] = [
	{ alias: '寻阳', target: '浔阳', precision: LP_POINT, note: '唐避讳改「寻阳」，与浔阳同一地' },
	{ alias: '柴桑', target: '浔阳', precision: LP_POINT, note: '浔阳古称' },
	{ alias: '彭泽', target: '浔阳', precision: LP_CITY, note: '唐彭泽县属浔阳郡，待校' },
	{ alias: '广陵', target: '扬州', precision: LP_POINT, note: '扬州旧称' },
	{ alias: '江都', target: '扬州', precision: LP_POINT, note: '隋江都郡，即唐扬州' },
	{ alias: '建康', target: '金陵', precision: LP_POINT, note: '六朝建康即上元县（金陵）' },
	{ alias: '建业', target: '金陵', precision: LP_POINT, note: '三国建业即上元县（金陵）' },
	{ alias: '白下', target: '金陵', precision: LP_POINT, note: '金陵别称' },
	{ alias: '上元', target: '金陵', precision: LP_POINT, note: '唐上元县，待校' },
	{ alias: '鄂州', target: '江夏', precision: LP_POINT, note: '唐鄂州治江夏县' },
	{ alias: '夏口', target: '江夏', precision: LP_POINT, note: '江夏旧称' },
	{ alias: '汉阳', target: '江夏', precision: LP_CITY, note: '唐汉阳军与江夏隔江，待校' },
	{ alias: '东都', target: '洛阳', precision: LP_POINT, note: '唐东都' },
	{ alias: '洛城', target: '洛阳', precision: LP_POINT, note: '洛阳省称' },
	{ alias: '东京', target: '洛阳', precision: LP_POINT, note: '天宝九载改东京' },
	{ alias: '上阳', target: '洛阳', precision: LP_CITY, note: '上阳宫在洛阳城内，非独立点位' },
	{ alias: '天津', target: '洛阳', precision: LP_CITY, note: '天津桥在洛阳，非今天津' },
	{ alias: '西京', target: '长安', precision: LP_POINT, note: '唐西京' },
	{ alias: '京兆', target: '长安', precision: LP_POINT, note: '京兆府即长安' },
	{ alias: '未央', target: '长安', precision: LP_CITY, note: '汉宫旧名借指唐宫，城内' },
	{ alias: '兴庆宫', target: '长安', precision: LP_CITY, note: '长安城内' },
	{ alias: '大明宫', target: '长安', precision: LP_CITY, note: '长安城内' },
	{ alias: '骊山', target: '长安', precision: LP_REGION, note: '在京兆新丰东南，索引未单列，区域级' },
	{ alias: '曲江', target: '长安', precision: LP_CITY, note: '长安城南' },
	{ alias: '宋州', target: '商丘', precision: LP_POINT, note: '唐宋州治宋城，即今商丘' },
	{ alias: '睢阳', target: '商丘', precision: LP_POINT, note: '宋州睢阳郡' },
	{ alias: '汴州', target: '开封', precision: LP_POINT, note: '唐汴州治浚仪，即今开封' },
	{ alias: '陈留', target: '开封', precision: LP_CITY, note: '天宝改陈留郡，治所在开封一带' },
	{ alias: '鲁郡', target: '任城', precision: LP_CITY, note: '鲁郡治兖州，任城属县，作州域级近似' },
	{ alias: '泰山', target: '泰安', precision: LP_REGION, note: '索引未收「泰山」，以泰安为区域级代指点位' },
	{ alias: '岱宗', target: '泰安', precision: LP_REGION, note: '同「泰山」，区域级' },
	{ alias: '乾封', target: '泰安', precision: LP_CITY, note: '唐乾封县在泰山下，今泰安' },
	{ alias: '徂徕', target: '徂徕山', precision: LP_POINT, note: '省称' },
	{ alias: '竹溪', target: '徂徕山', precision: LP_CITY, note: '徂徕山竹溪，六逸隐居处' },
	{ alias: '昌隆', target: '青莲乡', precision: LP_CITY, note: '绵州昌隆县青莲乡' },
	{ alias: '绵州', target: '青莲乡', precision: LP_CITY, note: '昌隆属绵州，以青莲乡代指' },
	{ alias: '巴西', target: '青莲乡', precision: LP_REGION, note: '唐巴西郡即绵州一带，区域级' },
	{ alias: '大匡山', target: '匡山', precision: LP_POINT, note: '匡山即大匡山' },
	{ alias: '香炉峰', target: '庐山', precision: LP_CITY, note: '庐山东南峰，索引未单列' },
	{ alias: '匡庐', target: '庐山', precision: LP_POINT, note: '庐山别称' },
	{ alias: '潯陽', target: '浔阳', precision: LP_POINT, note: '繁体异写' },
	{ alias: '奉节', target: '白帝城', precision: LP_CITY, note: '夔州治奉节，白帝城在其东，作州治级近似' },
	{ alias: '夔州', target: '白帝城', precision: LP_CITY, note: '州治奉节；事件是否落点仍看 EventPlace.plottable' },
	{ alias: '瞿唐', target: '白帝城', precision: LP_REGION, note: '瞿唐峡口在白帝城东北，区域级' },
	{ alias: '洞庭', target: '洞庭湖', precision: LP_POINT, note: '索引内作「洞庭湖」' },
	{ alias: '巴陵', target: '岳州', precision: LP_POINT, note: '岳州巴陵郡' },
	{ alias: '岳阳', target: '岳州', precision: LP_POINT, note: '今名' },
	{ alias: '谢公宅', target: '宣城', precision: LP_CITY, note: '在宣城城内' },
	{ alias: '昭亭', target: '敬亭山', precision: LP_POINT, note: '敬亭山本名昭亭山，晋讳改' },
	{ alias: '敬亭', target: '敬亭山', precision: LP_POINT, note: '省称' },
	{ alias: '太平州', target: '当涂', precision: LP_POINT, note: '宋升当涂为太平州，唐无此名' },
	{ alias: '采石', target: '当涂', precision: LP_CITY, note: '采石驿在当涂西北' },
	{ alias: '牛渚', target: '当涂', precision: LP_CITY, note: '牛渚矶即采石' },
	{ alias: '青山', target: '当涂', precision: LP_CITY, note: '谢朓青山在当涂东南，李白终焉之地' },
	{ alias: '紫云山', target: '颍阳', precision: LP_REGION, note: '丹丘子颍阳山居，区域级，待校' },
	{ alias: '嵩阳', target: '嵩山', precision: LP_CITY, note: '嵩山之阳' },
	{ alias: '少室', target: '嵩山', precision: LP_CITY, note: '嵩山少室阙' }
]

function findSeed(name: string): PlaceSeed | null {
	for (let i = 0; i < _seeds.length; i++) {
		if (_seeds[i].name === name) return _seeds[i]
	}
	return null
}

function findAlias(name: string): PlaceAlias | null {
	for (let i = 0; i < _aliases.length; i++) {
		if (_aliases[i].alias === name) return _aliases[i]
	}
	return null
}

/** 去掉唐代的州/郡/县通名与「今」字前缀，提高命中率；只在原文查不到时兜一次 */
function stripSuffix(name: string): string {
	let s = name
	if (s.length > 2) {
		if (s.endsWith('县')) s = s.substring(0, s.length - 1)
		else if (s.endsWith('郡')) s = s.substring(0, s.length - 1)
		else if (s.endsWith('州')) s = s.substring(0, s.length - 1)
	}
	return s
}

/**
 * 地名 → 画布点位。查不到返回 null，页面必须退化成「只显示文字、不可点」。
 * 解析顺序：原名 → 别名 → 去通名 → 都不中就 null。
 */
export function resolvePlace(rawName: string): PlacePoint | null {
	if (rawName.length === 0) return null
	const direct = findSeed(rawName)
	if (direct !== null) {
		return { name: direct.name, asked: rawName, x: direct.x, y: direct.y, src: direct.src, precision: direct.precision, note: direct.note }
	}
	const a = findAlias(rawName)
	if (a !== null) {
		const t = findSeed(a.target)
		if (t !== null) {
			return { name: t.name, asked: rawName, x: t.x, y: t.y, src: t.src, precision: a.precision, note: a.note }
		}
	}
	const stripped = stripSuffix(rawName)
	if (stripped !== rawName) {
		const s = findSeed(stripped)
		if (s !== null) {
			return { name: s.name, asked: rawName, x: s.x, y: s.y, src: s.src, precision: s.precision, note: '按去通名匹配到「' + s.name + '」，待校' }
		}
		const sa = findAlias(stripped)
		if (sa !== null) {
			const t2 = findSeed(sa.target)
			if (t2 !== null) {
				return { name: t2.name, asked: rawName, x: t2.x, y: t2.y, src: t2.src, precision: sa.precision, note: sa.note }
			}
		}
	}
	return null
}

export function isPlottable(rawName: string): boolean {
	return resolvePlace(rawName) !== null
}

/**
 * 事件地点专用：既要有点位，也要精度允许落点。
 * 区域级/待考一律返回 null，页面退化成纯文字，不许把「活动区域」画成一个精确针。
 */
export function eventPlacePoint(tangName: string, plottable: boolean): PlacePoint | null {
	if (!plottable) return null
	const p = resolvePlace(tangName)
	if (p === null) return null
	if (p.precision === LP_REGION || p.precision === LP_UNKNOWN) return null
	return p
}

/** 自检脚本用：全部标准名 */
export function placeSeedNames(): string[] {
	const out: string[] = []
	for (let i = 0; i < _seeds.length; i++) out.push(_seeds[i].name)
	return out
}

/** 自检脚本用：全部别名条目 */
export function placeAliasList(): PlaceAlias[] {
	return _aliases
}
