// 实体考证注记层（annotation overlay）
//
// 为什么单独建这个文件、而不是往 libai_friends_data.ts 里加字段：
// 那批数据文件是「由网页版机械抽取生成、请勿手工编辑」的产物，重新抽取会覆盖手工字段。
// 所以可信度 / 时间精度 / 地点精度一律放在这里，按 entityId 外挂；数据文件保持纯净。
//
// 口径：
// · 未在本表登记的实体，运行时一律取 DEFAULT_ANNOTATION（未考订 + 资料待补），绝不默认成「确定」。
//   这条是两份设计稿反复强调的红线：「不确定年代不能伪装成准确年份」「没有可靠证据时应显示系年待考」。
// · timePrecision 五档、locationPrecision 四档的定义见 libai_schema.ts。
// · year 一律照抄数据文件里现有的整数（不改数据），只是给它套上精度外壳；
//   需要降级为区间/仅年号时，用 yearMin / yearMax / eraText 表达，页面必须走 yearText() 出口。
// · claimIds 只作为可追溯线索，真正的等级计算以 libai_evidence.ts 的主张表为准。

import {
	EV_SHI, EV_MULTI, EV_INFER, EV_LEGEND, EV_DISPUTED, EV_UNKNOWN,
	CS_UNFILLED, CS_DRAFT,
	TP_EXACT, TP_APPROX, TP_RANGE, TP_ERA, TP_UNKNOWN,
	LP_POINT, LP_CITY, LP_REGION, LP_UNKNOWN,
	YearFields
} from './libai_schema'

export interface EntityAnnotation {
	entityId: string
	/** 汇总级可信度；有 claimIds 时应改由主张表计算 */
	evidenceLevel: string
	contentStatus: string
	timePrecision: string
	year: number
	yearMin: number
	yearMax: number
	eraText: string
	locationPrecision: string
	/** 关联地名（用于地点档案与地图定位的可点性判断） */
	places: string[]
	claimIds: string[]
	note: string
}

const _RAW: EntityAnnotation[] = [
	// ===== 交往事件（FRIEND_INTERACTIONS 下标 0—15，年份照数据文件，只加精度）=====
	{
		entityId: 'interaction:0', evidenceLevel: EV_INFER, contentStatus: CS_DRAFT,
		timePrecision: TP_APPROX, year: 718, yearMin: 716, yearMax: 720, eraText: '开元六年前后',
		locationPrecision: LP_CITY, places: ['岷山'], claimIds: ['CLM-0001'],
		note: '从学赵蕤的年代为后世推定，界面上应显示「约 718 年」'
	},
	{
		entityId: 'interaction:1', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_APPROX, year: 724, yearMin: 721, yearMax: 725, eraText: '开元中，出蜀前后',
		locationPrecision: LP_POINT, places: ['江陵'], claimIds: ['CLM-0002'],
		note: '相遇有「出蜀途中」与「开元十三年」两系，故年份只作约数'
	},
	{
		entityId: 'interaction:2', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_RANGE, year: 725, yearMin: 727, yearMax: 734, eraText: '开元十八年前后（诸说不一）',
		locationPrecision: LP_CITY, places: ['江夏', '黄鹤楼'], claimIds: ['CLM-0003'],
		note: '诗可真、系年不可定；数据文件里的 725 不应作为确切年份呈现'
	},
	{
		entityId: 'interaction:3', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_RANGE, year: 730, yearMin: 719, yearMax: 735, eraText: '开元中（两说并存）',
		locationPrecision: LP_CITY, places: [], claimIds: ['CLM-0004'],
		note: '《上李邕》系年分歧大；数据文件的 coord 落在长沙一带亦为推定，故地点按城市范围'
	},
	{
		entityId: 'interaction:4', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_APPROX, year: 735, yearMin: 731, yearMax: 736, eraText: '开元二十年前后',
		locationPrecision: LP_REGION, places: ['徂徕山'], claimIds: ['CLM-0005'],
		note: '「竹溪六逸」为后起名号，隐居时段只能给区域与约年'
	},
	{
		entityId: 'interaction:5', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_APPROX, year: 742, yearMin: 742, yearMax: 743, eraText: '天宝初',
		locationPrecision: LP_POINT, places: ['长安'], claimIds: ['CLM-0006', 'CLM-0007'],
		note: '「谪仙人」之叹见正史；「解金龟换酒」属后世笔记，须分层标注'
	},
	{
		entityId: 'interaction:6', evidenceLevel: EV_SHI, contentStatus: CS_DRAFT,
		timePrecision: TP_RANGE, year: 743, yearMin: 742, yearMax: 744, eraText: '天宝初，供奉翰林',
		locationPrecision: LP_POINT, places: ['长安'], claimIds: ['CLM-0008', 'CLM-0009'],
		note: '供奉翰林本身史料明确；入京与授职的具体年份（元年 / 二载）仍有分歧'
	},
	{
		entityId: 'interaction:7', evidenceLevel: EV_DISPUTED, contentStatus: CS_DRAFT,
		timePrecision: TP_APPROX, year: 744, yearMin: 744, yearMax: 745, eraText: '天宝三载',
		locationPrecision: LP_POINT, places: ['洛阳'], claimIds: ['CLM-0010'],
		note: '李杜初识「洛阳说」为通行叙述，另有「梁宋初识说」，页面需给观点切换'
	},
	{
		entityId: 'interaction:8', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_APPROX, year: 744, yearMin: 744, yearMax: 745, eraText: '天宝三载秋—四载春',
		locationPrecision: LP_REGION, places: ['梁宋', '梁园'], claimIds: ['CLM-0011'],
		note: '同游梁宋有诗人内证；「梁宋」是区域不是点位，地图不应画精确点'
	},
	{
		entityId: 'interaction:9', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_APPROX, year: 745, yearMin: 745, yearMax: 746, eraText: '天宝四载',
		locationPrecision: LP_CITY, places: ['任城'], claimIds: ['CLM-0012'],
		note: '最后一次相见为通行推论；具体地点（鲁郡 / 单父）诸说不一'
	},
	{
		entityId: 'interaction:10', evidenceLevel: EV_DISPUTED, contentStatus: CS_DRAFT,
		timePrecision: TP_UNKNOWN, year: 748, yearMin: 742, yearMax: 752, eraText: '天宝年间',
		locationPrecision: LP_CITY, places: ['颍阳'], claimIds: ['CLM-0013'],
		note: '《将进酒》系年分歧大，数据文件的 748 只能当索引，界面须显示「年代待考」'
	},
	{
		entityId: 'interaction:11', evidenceLevel: EV_LEGEND, contentStatus: CS_DRAFT,
		timePrecision: TP_APPROX, year: 750, yearMin: 749, yearMax: 752, eraText: '天宝八载前后',
		locationPrecision: LP_POINT, places: ['桃花潭', '泾县'], claimIds: ['CLM-0014'],
		note: '《赠汪伦》诗本文可信；「十里桃花、万家酒店」的邀游故事属后世传说，必须挂传说标记'
	},
	{
		entityId: 'interaction:12', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_ERA, year: 753, yearMin: 748, yearMax: 753, eraText: '天宝年间',
		locationPrecision: LP_CITY, places: ['龙标'], claimIds: ['CLM-0015'],
		note: '王昌龄左迁与寄诗年份皆无确年，应显示「天宝年间 / 约 748—753」'
	},
	{
		entityId: 'interaction:13', evidenceLevel: EV_SHI, contentStatus: CS_DRAFT,
		timePrecision: TP_RANGE, year: 756, yearMin: 756, yearMax: 757, eraText: '至德元载十二月（公历已入 757 年 1 月）',
		locationPrecision: LP_POINT, places: ['江陵'], claimIds: ['CLM-0016'],
		note: '入幕有编年史依据；因跨公历年，必须给区间不能给单年'
	},
	{
		entityId: 'interaction:14', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_EXACT, year: 758, yearMin: 758, yearMax: 759, eraText: '乾元元年—二年',
		locationPrecision: LP_UNKNOWN, places: ['夜郎', '浔阳'], claimIds: ['CLM-0017', 'CLM-0018'],
		note: '判流年份明确；夜郎是「目的地」，是否实际抵达存疑，点位按待考处理'
	},
	{
		entityId: 'interaction:15', evidenceLevel: EV_SHI, contentStatus: CS_DRAFT,
		timePrecision: TP_APPROX, year: 762, yearMin: 762, yearMax: 764, eraText: '宝应元年—广德二年',
		locationPrecision: LP_POINT, places: ['当涂'], claimIds: ['CLM-0019', 'CLM-0022'],
		note: '托稿事为近同时代记载，明确；卒年 762 / 764 两说并存'
	},

	// ===== 李白生平框架级 =====
	{
		entityId: 'person:libai:birth', evidenceLevel: EV_DISPUTED, contentStatus: CS_DRAFT,
		timePrecision: TP_APPROX, year: 701, yearMin: 701, yearMax: 705, eraText: '长安元年（一说大足元年）',
		locationPrecision: LP_CITY, places: ['碎叶', '青莲乡'], claimIds: ['CLM-0020', 'CLM-0021'],
		note: '生年与出生地双双存在争议，界面须显示「约 701 年（存在争议）」并提供观点切换'
	},
	{
		entityId: 'person:libai:death', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_RANGE, year: 762, yearMin: 762, yearMax: 764, eraText: '宝应中',
		locationPrecision: LP_POINT, places: ['当涂'], claimIds: ['CLM-0022'],
		note: '「水中捉月」属后世传说，不得作为卒因呈现'
	},
	{
		entityId: 'person:libai:marriage', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_APPROX, year: 727, yearMin: 727, yearMax: 730, eraText: '开元十五年前后',
		locationPrecision: LP_CITY, places: ['安陆'], claimIds: ['CLM-0023'],
		note: '婚年与许氏辈分均有分歧，寓居起止年份需按年谱校订'
	},

	// ===== 古今地名对应（决定地图能否落点）=====
	{
		entityId: 'place:夜郎', evidenceLevel: EV_DISPUTED, contentStatus: CS_UNFILLED,
		timePrecision: TP_UNKNOWN, year: 0, yearMin: 0, yearMax: 0, eraText: '',
		locationPrecision: LP_UNKNOWN, places: [], claimIds: ['CLM-0027'],
		note: '故城所在多说并存，地图应出虚线「待考」标记，不得给精确点位'
	},
	{
		entityId: 'place:梁宋', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_UNKNOWN, year: 0, yearMin: 0, yearMax: 0, eraText: '',
		locationPrecision: LP_REGION, places: [], claimIds: ['CLM-0028'],
		note: '区域概念，非单一城邑：只出半透明活动区域，不画路线节点'
	},
	{
		entityId: 'place:沉香亭', evidenceLevel: EV_LEGEND, contentStatus: CS_DRAFT,
		timePrecision: TP_UNKNOWN, year: 0, yearMin: 0, yearMax: 0, eraText: '',
		locationPrecision: LP_CITY, places: ['长安'], claimIds: ['CLM-0030'],
		note: '现存坐标取自长安城郭范围；作为「作品关联地」而非实证点位，不能标成精确点位'
	},
	{
		entityId: 'place:碎叶', evidenceLevel: EV_DISPUTED, contentStatus: CS_DRAFT,
		timePrecision: TP_UNKNOWN, year: 0, yearMin: 0, yearMax: 0, eraText: '',
		locationPrecision: LP_CITY, places: [], claimIds: ['CLM-0021'],
		note: '唐安西碎叶城位置学界较有共识，但「李白生于此」仍是争议主张'
	},

	// ===== 诗词系年（决定诗词卡正面显示什么）=====
	{
		entityId: 'poem:将进酒', evidenceLevel: EV_DISPUTED, contentStatus: CS_DRAFT,
		timePrecision: TP_UNKNOWN, year: 0, yearMin: 742, yearMax: 752, eraText: '天宝年间（系年待考）',
		locationPrecision: LP_CITY, places: ['颍阳'], claimIds: ['CLM-0029'],
		note: '正面必须显示「系年待考」，不得显示某一个年份'
	},
	{
		entityId: 'poem:清平调三首', evidenceLevel: EV_LEGEND, contentStatus: CS_DRAFT,
		timePrecision: TP_ERA, year: 0, yearMin: 742, yearMax: 744, eraText: '天宝中',
		locationPrecision: LP_CITY, places: ['沉香亭'], claimIds: ['CLM-0030'],
		note: '诗本文与创作本事分属两个层级，须分别标注'
	},
	{
		entityId: 'poem:早发白帝城', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_APPROX, year: 759, yearMin: 759, yearMax: 759, eraText: '乾元二年春',
		locationPrecision: LP_CITY, places: [], claimIds: ['CLM-0018'],
		note: '多从遇赦东归说，属合理推断而非同时代明文'
	},
	{
		entityId: 'poem:赠汪伦', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_APPROX, year: 750, yearMin: 749, yearMax: 752, eraText: '天宝中',
		locationPrecision: LP_POINT, places: ['桃花潭'], claimIds: ['CLM-0014'],
		note: '诗题与地名内证可靠，年份为推定'
	},
	{
		entityId: 'poem:黄鹤楼送孟浩然之广陵', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_RANGE, year: 725, yearMin: 727, yearMax: 734, eraText: '开元中（诸说不一）',
		locationPrecision: LP_CITY, places: ['江夏', '黄鹤楼'], claimIds: ['CLM-0003'],
		note: '数据文件记 725，与主流开元十八年前后之说不同，需校订'
	},
	{
		entityId: 'poem:闻王昌龄左迁龙标遥有此寄', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_ERA, year: 753, yearMin: 748, yearMax: 753, eraText: '天宝年间',
		locationPrecision: LP_CITY, places: ['龙标'], claimIds: ['CLM-0015'],
		note: '只能确定在贬龙标之后，不能为方便展示强赋单一年份'
	},
	{
		entityId: 'poem:对酒忆贺监二首', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_APPROX, year: 744, yearMin: 744, yearMax: 752, eraText: '天宝中，闻贺知章卒后',
		locationPrecision: LP_CITY, places: ['长安'], claimIds: [],
		note: '贺知章卒于 744 年，追忆之作系年只能给下限起的约数'
	},
	{
		entityId: 'poem:永王东巡歌十一首', evidenceLevel: EV_SHI, contentStatus: CS_DRAFT,
		timePrecision: TP_RANGE, year: 756, yearMin: 756, yearMax: 757, eraText: '至德元载—二载',
		locationPrecision: LP_CITY, places: ['江陵'], claimIds: ['CLM-0016'],
		note: '组诗作于幕中，跨公历年，必须给区间'
	},
	{
		entityId: 'poem:鲁郡东石门送杜二甫', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_APPROX, year: 745, yearMin: 745, yearMax: 746, eraText: '天宝四载',
		locationPrecision: LP_CITY, places: ['任城'], claimIds: ['CLM-0012'],
		note: '为李杜最后一次相见的内证之一'
	},
	{
		entityId: 'poem:上李邕', evidenceLevel: EV_MULTI, contentStatus: CS_DRAFT,
		timePrecision: TP_UNKNOWN, year: 730, yearMin: 719, yearMax: 735, eraText: '开元中（系年待考）',
		locationPrecision: LP_UNKNOWN, places: [], claimIds: ['CLM-0004'],
		note: '系年与地点两皆存异说，正面应显示「系年待考 / 创作地点不详」'
	}
]

/** 未登记实体的兜底注记：一律「未考订 + 资料待补」 */
export function defaultAnnotation(): EntityAnnotation {
	return {
		entityId: '', evidenceLevel: EV_UNKNOWN, contentStatus: CS_UNFILLED,
		timePrecision: TP_UNKNOWN, year: 0, yearMin: 0, yearMax: 0, eraText: '',
		locationPrecision: LP_UNKNOWN, places: [], claimIds: [], note: ''
	}
}

export const ANNOTATIONS: EntityAnnotation[] = _RAW

export function annotationOf(entityId: string): EntityAnnotation {
	for (let i = 0; i < ANNOTATIONS.length; i++) {
		if (ANNOTATIONS[i].entityId === entityId) return ANNOTATIONS[i]
	}
	return defaultAnnotation()
}

export function hasAnnotation(entityId: string): boolean {
	for (let i = 0; i < ANNOTATIONS.length; i++) {
		if (ANNOTATIONS[i].entityId === entityId) return true
	}
	return false
}

/** 交回给 yearText() 出口的结构；数据文件里的原始整数通过 rawYear 传入，本表只加精度外壳 */
export function yearFieldsOfEntity(entityId: string, rawYear: number, rawEra: string): YearFields {
	const a = annotationOf(entityId)
	const f: YearFields = {
		year: a.year > 0 ? a.year : rawYear,
		timePrecision: a.timePrecision,
		yearMin: a.yearMin,
		yearMax: a.yearMax,
		eraText: a.eraText !== '' ? a.eraText : rawEra
	}
	if (f.year <= 0 && f.yearMin <= 0) f.timePrecision = TP_UNKNOWN
	return f
}

/** 交往事件 id 生成器：下标口径与 FRIEND_INTERACTIONS 数组顺序一致 */
export function interactionId(index: number): string {
	return 'interaction:' + index
}

export function poemId(title: string): string {
	return 'poem:' + title
}

export function personFieldId(key: string, field: string): string {
	return 'person:' + key + ':' + field
}
