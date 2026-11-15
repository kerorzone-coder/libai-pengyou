// 历史口径基础设施 · 可信度 / 时间精度 / 地点精度 / 内容状态 / 关系类型 / 编号 / 卡牌规范
//
// 出处口径（两份设计稿，逐条对应，改动前先读）：
// · 链接一 i157「数据库与后台篇」：历史可信度四标记 = 史料明确 / 多方记载 / 后世传说 / 存在争议；
//   「可信度不是简单的单选字段」→ 主张级证据见 libai_evidence.ts；「资料待补」属内容维护状态，不得混入可信度。
// · 链接一 i143「人物图鉴与关系网络」：人—人关系 7 类；关系强度三档（直接交往 / 间接关联 / 同一历史事件）。
// · 链接一 i135「联动规则篇」：跨实体关联类型 7 种；内容类型枚举 7 种。
// · 链接二 第一阶段：时间不确定性五档（确切 744 / 约 744 / 区间 约743—745 / 仅知年号 / 系年待考）；
//   待考地点 = 虚线边框 + 「待考」文字，不落精确点位；「资料待补」不属可信度。
// · 链接二 第二阶段：人物—地点、事件—地点、诗词—事件三类关系分别成表；每条史料 7 要素。
// · 链接二 第三阶段：行迹视觉四状态（史料明确 实心 #27835C / 综合推断 空心 #4786B8 / 后世传说 特殊标记 #B88A45 /
//   待考 虚线）；「可信度与地理精度分开记录」「不建议用一个 confidence 字段解决所有问题」。
// · 链接一 i164 修订稿：诗词卡牌语义色与现代东方编辑设计规范值。
//
// 颜色口径（重要，别改错）：
// 稿给的颜色是「图形色」（节点填充、边框、色条），直接当文字用不满足 WCAG AA。
// 实测（WCAG 2.1 相对亮度，正文门槛 4.5:1）图形色 on 宣纸底 #f4eee1：
//   #27835C→4.05 · #4786B8→3.38 · #B88A45→2.69 · #A35C4C→4.33 · #9B7950→3.46 · #7D8A79→3.14（全不达标）
// 故每个语义另给「文字色 ink」：同色相降明度，实测同时在宣纸底 #f4eee1 与纯白 #ffffff 上 ≥4.5:1：
//   #247955 纸4.61/白5.33 · #2E5C8A 纸6.03/白6.97 · #3C719B 纸4.51/白5.21 · #886633 纸4.55/白5.26
//   #9E594A 纸4.56/白5.27 · #596E66 纸4.72/白5.46 · #646F61 纸4.55/白5.27 · #836744 纸4.55/白5.26
// 另给 onDark（卡深色底 #22262a 上，均 ≥4.5:1）；深色模式不靠简单反转（i164 明确要求）。

// ---------- 可信度 ----------

export const EV_SHI = '史料明确'
export const EV_MULTI = '多方记载'
export const EV_INFER = '综合推断'
export const EV_LEGEND = '后世传说'
export const EV_DISPUTED = '存在争议'
export const EV_UNKNOWN = '未考订'

export interface EvidenceMark {
	level: string
	label: string
	/** 稿给图形色：节点填充、边框、色条 */
	figure: string
	/** 文字/徽章前景色，实测双底 ≥4.5:1 */
	ink: string
	/** 卡深色底 #22262a 上的前景色 */
	onDark: string
	/** 地图标记形态，口径来自链接二第三阶段的四类节点标记 */
	mark: string
	note: string
}

const _EVIDENCE_MARKS: EvidenceMark[] = [
	{ level: EV_SHI, label: '史料明确', figure: '#27835C', ink: '#247955', onDark: '#2F9F6F', mark: 'solid', note: '同时代或正史文献直接记载' },
	{ level: EV_MULTI, label: '多方记载', figure: '#2E5C8A', ink: '#2E5C8A', onDark: '#5990C8', mark: 'solid', note: '两种以上来源相互印证' },
	{ level: EV_INFER, label: '综合推断', figure: '#4786B8', ink: '#3C719B', onDark: '#5891BE', mark: 'hollow', note: '由诗文内证与年谱编排推得，稿中亦称「合理推断」' },
	{ level: EV_LEGEND, label: '后世传说', figure: '#B88A45', ink: '#886633', onDark: '#B88A45', mark: 'special', note: '后世笔记、地方传说，非同时代证据' },
	{ level: EV_DISPUTED, label: '存在争议', figure: '#A35C4C', ink: '#9E594A', onDark: '#BB7C6E', mark: 'hollow', note: '学界另有说法，需并列展示观点' },
	{ level: EV_UNKNOWN, label: '未考订', figure: '#9A938A', ink: '#5D574F', onDark: '#B9B2A8', mark: 'dashed', note: '尚无证据条目支撑，界面不得显示为确定' }
]

/** 稿中散落的同义词 → 统一等级；口径：以 _EVIDENCE_MARKS 为唯一真值 */
export function resolveEvidenceLevel(raw: string): string {
	if (raw === '') return EV_UNKNOWN
	if (raw === EV_SHI || raw === '明确记载' || raw === '可确认') return EV_SHI
	if (raw === EV_MULTI) return EV_MULTI
	if (raw === EV_INFER || raw === '合理推断') return EV_INFER
	if (raw === EV_LEGEND) return EV_LEGEND
	if (raw === EV_DISPUTED || raw === '有争议') return EV_DISPUTED
	return EV_UNKNOWN
}

export function evidenceMark(level: string): EvidenceMark {
	const key = resolveEvidenceLevel(level)
	for (let i = 0; i < _EVIDENCE_MARKS.length; i++) {
		if (_EVIDENCE_MARKS[i].level === key) return _EVIDENCE_MARKS[i]
	}
	return _EVIDENCE_MARKS[5]
}

export function evidenceMarkList(): EvidenceMark[] {
	return _EVIDENCE_MARKS
}

// ---------- 内容维护状态（与可信度互相独立，禁止混用）----------

export const CS_UNFILLED = '资料待补'
export const CS_DRAFT = '考订中'
export const CS_PUBLISHED = '已发布'
export const CS_OFFLINE = '已下线'

export const CONTENT_STATUS_LIST: string[] = [CS_UNFILLED, CS_DRAFT, CS_PUBLISHED, CS_OFFLINE]

export function contentStatusLabel(s: string): string {
	if (s === CS_PUBLISHED) return '已发布'
	if (s === CS_DRAFT) return '考订中'
	if (s === CS_OFFLINE) return '已下线'
	return CS_UNFILLED
}

/** 只有「已发布」的条目才可作为肯定陈述呈现 */
export function isPublished(s: string): boolean {
	return s === CS_PUBLISHED
}

// ---------- 时间精度（链接二第一阶段五档）----------

export const TP_EXACT = 'exact'
export const TP_APPROX = 'approximate'
export const TP_RANGE = 'range'
export const TP_ERA = 'era_only'
export const TP_UNKNOWN = 'unknown'

export interface YearFields {
	year: number
	timePrecision: string
	/** TP_RANGE 用 */
	yearMin: number
	yearMax: number
	/** TP_ERA 用，如「天宝年间」 */
	eraText: string
}

/** 「不确定年代不能伪装成准确年份」的唯一出口函数 */
export function yearText(f: YearFields): string {
	const p = f.timePrecision
	if (p === TP_EXACT) {
		if (f.year > 0) return f.year + ' 年'
		if (f.eraText !== '') return f.eraText
		return '年代待考'
	}
	if (p === TP_APPROX) {
		if (f.year > 0) return '约 ' + f.year + ' 年'
		return '年代待考'
	}
	if (p === TP_RANGE) {
		if (f.yearMin > 0 && f.yearMax > 0) return '约 ' + f.yearMin + '—' + f.yearMax + ' 年'
		return '年代待考'
	}
	if (p === TP_ERA) {
		if (f.eraText !== '') return f.eraText
		return '年代待考'
	}
	return '年代待考'
}

export function timePrecisionLabel(p: string): string {
	if (p === TP_EXACT) return '确切年份'
	if (p === TP_APPROX) return '约数'
	if (p === TP_RANGE) return '年份区间'
	if (p === TP_ERA) return '仅知年号'
	return '系年待考'
}

/** 把既有整数字段接进五档口径：无符号整数按「确切」，非正数落「待考」 */
export function yearFieldsOf(year: number, eraText: string): YearFields {
	const f: YearFields = { year: year, timePrecision: TP_EXACT, yearMin: year, yearMax: year, eraText: eraText }
	if (year <= 0) f.timePrecision = TP_UNKNOWN
	return f
}

// ---------- 地点精度（与可信度分开记录）----------

export const LP_POINT = 'exact_point'
export const LP_CITY = 'city_region'
export const LP_REGION = 'region_only'
export const LP_UNKNOWN = 'unknown'

export interface LocationMark {
	precision: string
	label: string
	figure: string
	ink: string
	mark: string
	/** 该精度是否允许在地图上落点位；false 时只能出文字或虚线待考标记 */
	plottable: boolean
}

const _LOCATION_MARKS: LocationMark[] = [
	{ precision: LP_POINT, label: '精确点位', figure: '#27835C', ink: '#247955', mark: 'solid', plottable: true },
	{ precision: LP_CITY, label: '城市范围可考', figure: '#4786B8', ink: '#3C719B', mark: 'hollow', plottable: true },
	{ precision: LP_REGION, label: '仅知活动区域', figure: '#B88A45', ink: '#886633', mark: 'area', plottable: false },
	{ precision: LP_UNKNOWN, label: '位置待考', figure: '#9A938A', ink: '#5D574F', mark: 'dashed', plottable: false }
]

export function locationMark(p: string): LocationMark {
	for (let i = 0; i < _LOCATION_MARKS.length; i++) {
		if (_LOCATION_MARKS[i].precision === p) return _LOCATION_MARKS[i]
	}
	return _LOCATION_MARKS[3]
}

export function locationMarkList(): LocationMark[] {
	return _LOCATION_MARKS
}

/** 路线线型口径（链接二第三阶段）：仅知活动区域不画线 */
export const ROUTE_SOLID = 'solid'
export const ROUTE_INFERRED = 'inferred'
export const ROUTE_NONE = 'none'

export function routeLineStyle(knownOrder: boolean, inferredOrder: boolean): string {
	if (knownOrder) return ROUTE_SOLID
	if (inferredOrder) return ROUTE_INFERRED
	return ROUTE_NONE
}

// ---------- 关系类型 ----------

export interface PersonRelationType {
	key: string
	zh: string
	note: string
}

/** 人—人关系 7 类（链接一 i143） */
export const PERSON_RELATION_TYPES: PersonRelationType[] = [
	{ key: 'friendship', zh: '朋友交游', note: '有往还诗文或同地共处记载' },
	{ key: 'mentor', zh: '师友', note: '授业、提携或亦师亦友' },
	{ key: 'kin', zh: '亲属', note: '宗族、姻亲、子女' },
	{ key: 'sovereign', zh: '君臣', note: '供奉、诏见、贬谪等君臣关系' },
	{ key: 'colleague', zh: '同僚', note: '同署任职' },
	{ key: 'contemporary', zh: '同时代', note: '仅同时代，不等于相识' },
	{ key: 'antagonist', zh: '政敌', note: '政见对立' }
]

/** 关系强度三档（链接一 i143 多维筛选） */
export const DIR_DIRECT = 'direct'
export const DIR_INDIRECT = 'indirect'
export const DIR_CO_EVENT = 'co_event'

export function directnessLabel(d: string): string {
	if (d === DIR_DIRECT) return '直接交往'
	if (d === DIR_INDIRECT) return '间接关联'
	if (d === DIR_CO_EVENT) return '同一历史事件'
	return '关系待考'
}

/** 跨实体关联类型 7 种（链接一 i135） */
export const LINK_FRIENDSHIP = 'friendship'
export const LINK_VISITED = 'visited'
export const LINK_CREATED_AT = 'created_at'
export const LINK_PARTICIPATED = 'participated'
export const LINK_RELATED_TO = 'related_to'
export const LINK_OCCURRED_AT = 'occurred_at'
export const LINK_RECORDED_IN = 'recorded_in'

export function linkTypeLabel(t: string): string {
	if (t === LINK_FRIENDSHIP) return '交游'
	if (t === LINK_VISITED) return '到访'
	if (t === LINK_CREATED_AT) return '创作于此'
	if (t === LINK_PARTICIPATED) return '参与'
	if (t === LINK_RELATED_TO) return '相关'
	if (t === LINK_OCCURRED_AT) return '发生于'
	if (t === LINK_RECORDED_IN) return '记载于'
	return '关联待考'
}

/** 人物—地点关系 6 类（链接二第三阶段）+ 后世传说关联（链接二第一阶段） */
export const PPR_RESIDENCE = 'residence'
export const PPR_VISITED = 'visited'
export const PPR_PASSED = 'passed'
export const PPR_CREATED_HERE = 'created_here'
export const PPR_INSCRIBED = 'inscribed'
export const PPR_RANGE = 'range'
export const PPR_LEGEND = 'legend'

export function personPlaceRelationLabel(t: string): string {
	if (t === PPR_RESIDENCE) return '居住于此'
	if (t === PPR_VISITED) return '曾到访'
	if (t === PPR_PASSED) return '经过此地'
	if (t === PPR_CREATED_HERE) return '在此创作'
	if (t === PPR_INSCRIBED) return '作品题咏此地'
	if (t === PPR_RANGE) return '活动范围涉及此地'
	if (t === PPR_LEGEND) return '后世传说关联'
	return '关系待考'
}

/** 事件—地点关系 5 类（链接二第二阶段）；红线：后世纪念地 ≠ 唐代事件发生地 */
export const EPR_OCCURRED = 'occurred'
export const EPR_VISITED = 'visited'
export const EPR_RANGE = 'range'
export const EPR_CREATED = 'created'
export const EPR_MEMORIAL = 'memorial'

export function eventPlaceRelationLabel(t: string): string {
	if (t === EPR_OCCURRED) return '事件发生地'
	if (t === EPR_VISITED) return '人物到访地'
	if (t === EPR_RANGE) return '人物活动区域'
	if (t === EPR_CREATED) return '作品关联地'
	if (t === EPR_MEMORIAL) return '后世纪念地'
	return '关系待考'
}

/** 诗词—事件关联 5 类（链接二第二阶段）；红线：诗中出现人名 ≠ 诗记录该事件 */
export const PER_RECORDS = 'records'
export const PER_DURING = 'during'
export const PER_AFTER = 'after'
export const PER_BACKGROUND = 'background'
export const PER_RESEARCH = 'research'

export function poemEventRelationLabel(t: string): string {
	if (t === PER_RECORDS) return '直接记录事件'
	if (t === PER_DURING) return '创作于事件期间'
	if (t === PER_AFTER) return '事件之后的怀念'
	if (t === PER_BACKGROUND) return '与事件背景有关'
	if (t === PER_RESEARCH) return '后世研究认为相关'
	return '关联待考'
}

// ---------- 内容类型与档案编号 ----------

export const KIND_PERSON = 'person'
export const KIND_EVENT = 'event'
export const KIND_PLACE = 'place'
export const KIND_POEM = 'poem'
export const KIND_STORY = 'story'
export const KIND_TIMELINE = 'timeline'
export const KIND_SCENE = 'scene'

export const ENTITY_KINDS: string[] = [KIND_PERSON, KIND_EVENT, KIND_PLACE, KIND_POEM, KIND_STORY, KIND_TIMELINE, KIND_SCENE]

/** 本项目扩展：网页版 FRIEND_INTERACTIONS 的「交往事件」实体，不在 i135 的七类枚举内 */
export const KIND_INTERACTION = 'interaction'

export function entityKindLabel(k: string): string {
	if (k === KIND_PERSON) return '人物'
	if (k === KIND_EVENT) return '事件'
	if (k === KIND_PLACE) return '地点'
	if (k === KIND_POEM) return '诗词'
	if (k === KIND_STORY) return '故事'
	if (k === KIND_TIMELINE) return '年谱'
	if (k === KIND_SCENE) return '场景'
	if (k === KIND_INTERACTION) return '交往事件'
	return '内容'
}

function pad4(n: number): string {
	if (n < 10) return '000' + n
	if (n < 100) return '00' + n
	if (n < 1000) return '0' + n
	return '' + n
}

export function personNo(i: number): string { return 'P' + pad4(i) }
export function relationNo(i: number): string { return 'R' + pad4(i) }
export function poemNo(i: number): string { return 'POEM-' + pad4(i) }
export function eventNo(i: number): string { return 'EVT-TANG-' + pad4(i) }
export function placeNo(i: number): string { return 'LOC-TANG-' + pad4(i) }
export function journeyNo(i: number): string { return 'JNY-LB-' + pad4(i) }
export function sourceNo(i: number): string { return 'SRC-' + pad4(i) }
export function claimNo(i: number): string { return 'CLM-' + pad4(i) }

// ---------- 档案编号口径（F10）----------
// 四类实体的号都由上面那组函数产出，下面三个函数只负责「数组下标 → 号」的这一层定义，
// 页面与门禁都调它们；谁也不许在页面里自己拼「NO. xxxx」，否则卡面与详情页迟早对不上。
//
// · 人物：传主李白固定占 1 号，朋友圈按 FRIEND_PROFILES 原序从 2 起，所以杜甫 = P0002
//   （设计稿示例即如此）。排序键用档案原序而不是亲密度，亲密度一改编号就跳号，号就不能引用了。
// · 关系：李白↔某人按档案原序从 1 起，R0001 = 李白↔杜甫；李白本人不占关系号（没有「李白↔李白」）。
// · 诗词：按 FRIEND_POEMS 的键序（机械抽取时的源序）从 1 起；键序是 Record 的插入序，
//   生成文件重写一次才会变，所以号只作「同一份数据内的稳定引用」，不当作跨版本不变的持久 ID。
// · 事件：号就是 eventId 本身（EVT-TANG-0001），不另起一套，避免同时存在两个「事件号」。

export const LIBAI_PERSON_NO = 'P0001'

/** FRIEND_PROFILES 的 0-based 下标 → 人物档案号（李白占 1，故 +2） */
export function personNoOfProfileIdx(profileIdx: number): string {
	return personNo(profileIdx + 2)
}

/** FRIEND_POEMS 键序的 0-based 下标 → 诗词档案号 */
export function poemNoOfKeyIdx(keyIdx: number): string {
	return poemNo(keyIdx + 1)
}

/** 关系号：档案原序 0-based 下标 +1（杜甫 idx 0 → R0001） */
export function relationNoOfProfileIdx(profileIdx: number): string {
	return relationNo(profileIdx + 1)
}

/** 号是不是「P0001」这种合法形状；门禁用它验号不是手搓出来的 */
export function isPersonNo(s: string): boolean { return /^P\d{4}$/.test(s) }
export function isRelationNo(s: string): boolean { return /^R\d{4}$/.test(s) }
export function isPoemNo(s: string): boolean { return /^POEM-\d{4}$/.test(s) }
export function isEventNo(s: string): boolean { return /^EVT-TANG-\d{4}$/.test(s) }

// ---------- 肖像与形象标注（红线 6）----------

export const PORTRAIT_HISTORICAL = 'historical'
export const PORTRAIT_ARTISTIC = 'artistic'
export const PORTRAIT_UNKNOWN = 'unknown'

export const PORTRAIT_NOTE = '形象为艺术化设定，非历史写真'
/** 小头像旁边用的短标，必须是看得见的文字节点，不能只写在 CSS 里 */
export const PORTRAIT_NOTE_SHORT = '艺术化形象'
/** 短标的「无图」版本：图片加载失败时换上它，别给一张不存在的图配「艺术化」说明 */
export const PORTRAIT_TAG_NONE = '无肖像资料'
/** 没有肖像文件、只显示姓名首字时的说明 */
export const PORTRAIT_NOTE_NONE = '无肖像资料，以姓名代显'

/**
 * 本项目全部头像都取自现代绘画／AI 生成图，源数据里没有「传世画像」这一分类字段，
 * 所以口径是「有图即艺术化，无图即无资料」，不做任何「某人确有古画像」的断言。
 */
export function portraitNoteFor(hasImage: boolean): string {
	return hasImage ? PORTRAIT_NOTE : PORTRAIT_NOTE_NONE
}

/**
 * 小头像旁边的短标。四个页面（列表 / 人物卡 / 关系页 / 收藏页）都要写这一句，
 * 各自 ternary 一遍迟早会出现「图坏了还写着艺术化形象」的那一份。
 */
export function portraitShortTag(loaded: boolean): string {
	return loaded ? PORTRAIT_NOTE_SHORT : PORTRAIT_TAG_NONE
}

export function portraitTypeLabel(t: string): string {
	if (t === PORTRAIT_HISTORICAL) return '有传世画像依据'
	if (t === PORTRAIT_UNKNOWN) return PORTRAIT_NOTE_NONE
	return PORTRAIT_NOTE
}

// ---------- 诗词分类与语义色（链接一 i161 + i164）----------

export interface PoemCategoryStyle {
	key: string
	zh: string
	en: string
	/** i164 语义色（图形用） */
	figure: string
	/** 文字用，实测宣纸底 4.5:1 / 白底 ≥5.2:1 */
	ink: string
	onDark: string
}

export const POEM_CATEGORIES: PoemCategoryStyle[] = [
	{ key: 'landscape', zh: '山水田园', en: 'LANDSCAPE', figure: '#7D8A79', ink: '#646F61', onDark: '#849080' },
	{ key: 'parting', zh: '送别赠友', en: 'PARTING', figure: '#A35C4C', ink: '#9E594A', onDark: '#BB7C6E' },
	{ key: 'nostalgia', zh: '思乡怀人', en: 'NOSTALGIA', figure: '#8C3224', ink: '#8C3224', onDark: '#D66F5F' },
	{ key: 'frontier', zh: '边塞军旅', en: 'FRONTIER', figure: '#596E66', ink: '#596E66', onDark: '#789288' },
	{ key: 'history', zh: '咏史怀古', en: 'HISTORY', figure: '#9B7950', ink: '#836744', onDark: '#AA865A' }
]

/** 专题标签（i161 二级分类，不参与语义色，只用文字标签） */
export const POEM_THEMES: string[] = ['节气', '节日', '饮酒', '爱情', '哲理', '社会现实']

const _POEM_CATEGORY_UNTYPED: PoemCategoryStyle = { key: 'uncategorized', zh: '待归类', en: 'UNTYPED', figure: '#6B6B6B', ink: '#5D574F', onDark: '#B9B2A8' }

export function poemCategory(key: string): PoemCategoryStyle {
	for (let i = 0; i < POEM_CATEGORIES.length; i++) {
		if (POEM_CATEGORIES[i].key === key) return POEM_CATEGORIES[i]
	}
	// 未分类：中性墨色，不靠颜色暗示含义（i164「颜色与文字标签一起使用」）
	return _POEM_CATEGORY_UNTYPED
}

// ---------- 卡牌规范（链接一 i164 专业 UI 细节表）----------

export interface CardSpec {
	/** 稿给建议尺寸 340×480，比例约 0.72:1 */
	width: number
	height: number
	ratio: number
	/** 圆角 12–16px */
	radius: number
	/** 正文行距 1.7–2.0 */
	bodyLineHeight: number
	/** 翻卡 250–350ms */
	flipDuration: number
	/** 页面转场 200–250ms */
	pageDuration: number
	/** 按压缩放反馈 */
	pressScale: number
}

export const CARD_SPEC: CardSpec = {
	width: 340,
	height: 480,
	ratio: 0.72,
	radius: 14,
	bodyLineHeight: 1.8,
	flipDuration: 300,
	pageDuration: 220,
	pressScale: 0.98
}

// ---------- 通用兜底文案 ----------

/** 内容供给未到位时的统一显示；不得留空，也不得写成肯定句 */
export const PENDING_TEXT = '考订中'
export const PENDING_PLACE_TEXT = '创作地点不详'
export const PENDING_YEAR_TEXT = '系年待考'
export const PENDING_ROUTE_TEXT = '具体路线待考'
export const PENDING_JOURNEY_TEXT = '行迹尚未还原'
export const PENDING_REGION_TEXT = '该时期政区资料待补'
