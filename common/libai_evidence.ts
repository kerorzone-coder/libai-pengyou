// 史料表与主张级证据表 · 口径来自两份设计稿
//
// 设计稿要求（不照做就会违反红线）：
// · 链接一 i157：「史料来源不是普通备注字段」，且「可信度不是简单的单选字段……建议 entity_evidence
//   独立证据表，按具体字段或具体主张保存证据，而不是给整个人物打一个总分」。
// · 链接二 第二阶段 模块7：每条史料七要素 = 名称 / 作者编者 / 成书年代 / 对应原文 / 支持的具体历史主张 /
//   是否同时代材料 / 后世研究不同观点。
// · 链接二 第一阶段：「可信度应当附着在具体的历史主张上」。
//
// 因此这里把两件事分开：
//   HISTORICAL_SOURCES = 书目本身（七要素里的书目要素）
//   HISTORICAL_CLAIMS  = 一条一条的具体主张（每条挂 sourceIds + 定位 + 可信度 + 相反观点）
// 一条主张只支撑一个字段（年份 / 地点 / 人物 / 事件 / 作品 / 关系），不给人物打总分。
//
// 【状态口径】除书目著录信息外，所有 claim 的 contentStatus 一律 CS_DRAFT（考订中）：
// 这些是我按公开通行记载整理的候选证据，须由用户逐条校订后才改 CS_PUBLISHED。
// 在 CS_DRAFT 期间，界面必须同时显示「考订中」，不得把 badge 单独当成定论。
//
// 【引文口径】quote 只在能确定原文措辞时填写；凡未逐字核对的一律留空字符串，
// 并在 locus 里给出定位（书名/卷次/篇名），note 标「原文待核」。绝不为版面好看伪造引文。

import {
	EV_SHI, EV_MULTI, EV_INFER, EV_LEGEND, EV_DISPUTED, EV_UNKNOWN,
	CS_DRAFT, CS_PUBLISHED,
	TP_EXACT, TP_APPROX, TP_ERA, TP_UNKNOWN,
	KIND_INTERACTION, KIND_POEM, KIND_EVENT, KIND_PERSON, KIND_PLACE
} from './libai_schema'

// ---------- 史料表 ----------

export interface HistoricalSource {
	id: string
	title: string
	/** 作者 / 编者 */
	compiler: string
	/** 成书朝代 */
	dynasty: string
	/** 成书年代（公元，0 = 待考） */
	compiledYear: number
	timePrecision: string
	/** 类别：正史 / 编年 / 别集内证 / 总集注本 / 笔记 / 地志 / 今人研究 */
	type: string
	/** 是否同时代材料（对李白生平而言） */
	contemporaneous: boolean
	/** 常用卷次定位；不确定则空串 */
	chapter: string
	note: string
}

export const HISTORICAL_SOURCES: HistoricalSource[] = [
	{
		id: 'SRC-0001', title: '《旧唐书》', compiler: '刘昫等撰', dynasty: '后晋',
		compiledYear: 945, timePrecision: TP_EXACT, type: '正史', contemporaneous: false,
		chapter: '卷一九〇下 文苑传下',
		note: '据唐国史、实录编纂，人物传记部分去唐未远，但成书在宋以前五代'
	},
	{
		id: 'SRC-0002', title: '《新唐书》', compiler: '欧阳修、宋祁等撰', dynasty: '北宋',
		compiledYear: 1060, timePrecision: TP_EXACT, type: '正史', contemporaneous: false,
		chapter: '卷二〇二 文艺传下',
		note: '李白、杜甫传所在；叙事较《旧唐书》增饰，需与旧书对读'
	},
	{
		id: 'SRC-0003', title: '《资治通鉴》', compiler: '司马光编', dynasty: '北宋',
		compiledYear: 1084, timePrecision: TP_EXACT, type: '编年', contemporaneous: false,
		chapter: '卷二一四—二二二（玄宗·肃宗朝）',
		note: '大事纪年（安史之乱、永王东巡、赦书等）的编年依据'
	},
	{
		id: 'SRC-0004', title: '《草堂集序》', compiler: '李阳冰撰', dynasty: '唐',
		compiledYear: 0, timePrecision: TP_APPROX, type: '别集内证', contemporaneous: true,
		chapter: '《李太白全集》卷首',
		note: '李阳冰为李白临终托稿者，序文是最接近同时代的生平叙述；成书年有 763/766 等不同说法，待核'
	},
	{
		id: 'SRC-0005', title: '《李翰林集序》', compiler: '魏颢（魏万）撰', dynasty: '唐',
		compiledYear: 0, timePrecision: TP_APPROX, type: '别集内证', contemporaneous: true,
		chapter: '《李太白全集》卷首',
		note: '魏颢为李白同时代人，序记交游与流放始末；系年待核'
	},
	{
		id: 'SRC-0006', title: '《唐左拾遗翰林学士李公新墓碑并序》', compiler: '范传正撰', dynasty: '唐',
		compiledYear: 0, timePrecision: TP_ERA, type: '碑志', contemporaneous: false,
		chapter: '元和年间碑文',
		note: '据李氏族中所传写家世、迁徙与卒年；成书在李白卒后数十年，属「去古未远」而非同时代'
	},
	{
		id: 'SRC-0007', title: '《为宋中丞自荐表》', compiler: '李白自述（集中文）', dynasty: '唐',
		compiledYear: 0, timePrecision: TP_APPROX, type: '别集内证', contemporaneous: true,
		chapter: '《李太白全集》文',
		note: '自述仕历与年齿的第一手内证，推算生年常用；篇名系年均待核'
	},
	{
		id: 'SRC-0008', title: '《上安州裴长史书》', compiler: '李白自述（集中文）', dynasty: '唐',
		compiledYear: 0, timePrecision: TP_APPROX, type: '别集内证', contemporaneous: true,
		chapter: '《李太白全集》文',
		note: '自述家世、婚配与游历的第一手内证'
	},
	{
		id: 'SRC-0009', title: '《李太白全集》', compiler: '王琦注', dynasty: '清',
		compiledYear: 0, timePrecision: TP_ERA, type: '总集注本', contemporaneous: false,
		chapter: '',
		note: '通行注本，题注与系年常为后世推定，引用时须区分「本文」与「注家推定」'
	},
	{
		id: 'SRC-0010', title: '《李白集校注》', compiler: '瞿蜕园、朱金诚校注', dynasty: '今',
		compiledYear: 0, timePrecision: TP_UNKNOWN, type: '总集注本', contemporaneous: false,
		chapter: '',
		note: '现代校勘本；「完整正文以校勘后的作品文本为准」即指此类底本，版本信息待核'
	},
	{
		id: 'SRC-0011', title: '《本事诗》', compiler: '孟棨撰', dynasty: '唐末',
		compiledYear: 0, timePrecision: TP_ERA, type: '笔记', contemporaneous: false,
		chapter: '',
		note: '诗本事故事的主要来源之一，属后世传闻系统，不作史实级证据'
	},
	{
		id: 'SRC-0012', title: '《唐语林》', compiler: '王谠撰', dynasty: '北宋',
		compiledYear: 0, timePrecision: TP_APPROX, type: '笔记', contemporaneous: false,
		chapter: '',
		note: '唐人言行轶事汇编，用于「后世传说」层级'
	},
	{
		id: 'SRC-0013', title: '《方舆胜览》', compiler: '祝穆撰', dynasty: '南宋',
		compiledYear: 0, timePrecision: TP_APPROX, type: '地志', contemporaneous: false,
		chapter: '',
		note: '地方名胜与传说（如铁杵磨针、汪伦邀游一类故事）多出于此类后世地志'
	},
	{
		id: 'SRC-0014', title: '《元和郡县图志》', compiler: '李吉甫撰', dynasty: '唐',
		compiledYear: 812, timePrecision: TP_EXACT, type: '地志', contemporaneous: false,
		chapter: '',
		note: '唐代政区、县名与四至的主用地志；古今地名对应仍需逐条考证'
	},
	{
		id: 'SRC-0015', title: '《唐六典》', compiler: '张九龄等撰、李林甫注', dynasty: '唐',
		compiledYear: 738, timePrecision: TP_APPROX, type: '政书', contemporaneous: true,
		chapter: '',
		note: '职官、翰林建置的同时代制度依据'
	},
	{
		id: 'SRC-0016', title: '《李白与杜甫》', compiler: '郭沫若', dynasty: '今',
		compiledYear: 1971, timePrecision: TP_EXACT, type: '今人研究', contemporaneous: false,
		chapter: '',
		note: '关于出生地（碎叶说）与年谱的代表性现代研究，属学术观点而非史料'
	},
	{
		id: 'SRC-0017', title: '《李太白年谱》', compiler: '黄锡珪', dynasty: '今',
		compiledYear: 0, timePrecision: TP_UNKNOWN, type: '今人研究', contemporaneous: false,
		chapter: '',
		note: '通行年谱之一，用于对照系年分歧；成书年代与版本待核'
	}
]

// ---------- 主张级证据表 ----------

export interface HistoricalClaim {
	id: string
	/** 该主张所依附的实体类型（person / interaction / poem / event / place） */
	entityKind: string
	/** 实体标识：interaction:7、poem:赠汪伦、event:EVT-TANG-0001、person:libai、place:夜郎 */
	entityId: string
	/** 支撑到哪个具体字段（年份 / 地点 / 人物 / 事件 / 作品 / 关系） */
	fieldScope: string
	/** 具体主张本身 */
	claim: string
	sourceIds: string[]
	/** 定位到篇卷；无法定位则空串 */
	locus: string
	/** 对应原文；未逐字核对一律留空，note 标「原文待核」 */
	quote: string
	evidenceLevel: string
	/** 后世研究的不同观点；无则空串 */
	alternativeView: string
	contentStatus: string
	note: string
}

const D = CS_DRAFT

export const HISTORICAL_CLAIMS: HistoricalClaim[] = [
	// --- 交往事件（interaction:i，i 为 FRIEND_INTERACTIONS 下标 0—15）---
	{
		id: 'CLM-0001', entityKind: KIND_INTERACTION, entityId: 'interaction:0', fieldScope: '年份与人物',
		claim: '李白少年时在蜀中从赵蕤游学',
		sourceIds: ['SRC-0009', 'SRC-0013'], locus: '注本所据地方记载', quote: '',
		evidenceLevel: EV_INFER,
		alternativeView: '从学年代与地点均为后世推定，无同时代自述可证',
		contentStatus: D, note: '原文待核'
	},
	{
		id: 'CLM-0002', entityKind: KIND_INTERACTION, entityId: 'interaction:1', fieldScope: '事件',
		claim: '李白于江陵遇司马承祯，承祯称其有高举之意，李白遂作《大鹏遇希有鸟赋》',
		sourceIds: ['SRC-0009'], locus: '李白《大鹏赋》并序（集内自述）', quote: '',
		evidenceLevel: EV_MULTI,
		alternativeView: '相遇具体年份无同时代记载，通行系年皆为推定',
		contentStatus: D, note: '序文措辞待核'
	},
	{
		id: 'CLM-0003', entityKind: KIND_INTERACTION, entityId: 'interaction:2', fieldScope: '作品',
		claim: '《黄鹤楼送孟浩然之广陵》为李白送孟浩然所作',
		sourceIds: ['SRC-0009', 'SRC-0010'], locus: '《李太白全集》诗题', quote: '',
		evidenceLevel: EV_SHI,
		alternativeView: '系年有开元十八年前后等多种推定，无一致结论',
		contentStatus: D, note: '诗题为集中本文，年份为后世系年'
	},
	{
		id: 'CLM-0004', entityKind: KIND_INTERACTION, entityId: 'interaction:3', fieldScope: '作品',
		claim: '李白作《上李邕》，以「大鹏」自况',
		sourceIds: ['SRC-0009'], locus: '《李太白全集》诗题', quote: '',
		evidenceLevel: EV_SHI,
		alternativeView: '是否因谒李邕被轻而作，系后世注家推衍',
		contentStatus: D, note: '本事来源待核'
	},
	{
		id: 'CLM-0005', entityKind: KIND_INTERACTION, entityId: 'interaction:4', fieldScope: '人物与名号',
		claim: '李白与孔巢父等隐居徂徕山，后世称「竹溪六逸」',
		sourceIds: ['SRC-0002', 'SRC-0009'], locus: '《新唐书》文艺传及注本', quote: '',
		evidenceLevel: EV_MULTI,
		alternativeView: '「竹溪六逸」为后起的组合名号，非当时自称；成员名单各家所列不完全一致',
		contentStatus: D, note: '名号出处待核'
	},
	{
		id: 'CLM-0006', entityKind: KIND_INTERACTION, entityId: 'interaction:5', fieldScope: '事件',
		claim: '贺知章见李白文（一说读《蜀道难》）而叹赏，称其为「谪仙人」',
		sourceIds: ['SRC-0002', 'SRC-0011'], locus: '《新唐书》卷二〇二；《本事诗》', quote: '',
		evidenceLevel: EV_MULTI,
		alternativeView: '「读《蜀道难》而叹」的程序细节出晚唐笔记，正史仅记知章赏其文',
		contentStatus: D, note: '卷次页码待核'
	},
	{
		id: 'CLM-0007', entityKind: KIND_INTERACTION, entityId: 'interaction:5', fieldScope: '事件细节',
		claim: '贺知章解金龟换酒与李白共醉',
		sourceIds: ['SRC-0011', 'SRC-0012'], locus: '笔记系统', quote: '',
		evidenceLevel: EV_LEGEND,
		alternativeView: '无正史依据，属诗话笔记类传闻',
		contentStatus: D, note: '出处细分待核'
	},
	{
		id: 'CLM-0008', entityKind: KIND_INTERACTION, entityId: 'interaction:6', fieldScope: '事件',
		claim: '李白天宝初供奉翰林（待诏翰林）',
		sourceIds: ['SRC-0001', 'SRC-0002', 'SRC-0007', 'SRC-0015'], locus: '两《唐书》文艺传；李白自述表；《唐六典》职官', quote: '',
		evidenceLevel: EV_SHI,
		alternativeView: '入京与授职的具体年份（天宝元年 / 二年）仍有分歧',
		contentStatus: D, note: '制度依据见《唐六典》翰林院条'
	},
	{
		id: 'CLM-0009', entityKind: KIND_INTERACTION, entityId: 'interaction:6', fieldScope: '事件细节',
		claim: '李白为玄宗、杨贵妃作《清平调》；又有「高力士脱靴」之事',
		sourceIds: ['SRC-0011', 'SRC-0012'], locus: '笔记系统', quote: '',
		evidenceLevel: EV_LEGEND,
		alternativeView: '《清平调》本文可信为李白作，但创作本事与脱靴情节皆出后世记载',
		contentStatus: D, note: '两事必须分列，不可一并当作史实'
	},
	{
		id: 'CLM-0010', entityKind: KIND_INTERACTION, entityId: 'interaction:7', fieldScope: '地点与年份',
		claim: '李白与杜甫初识于洛阳（天宝三载，744）',
		sourceIds: ['SRC-0002', 'SRC-0016', 'SRC-0017'], locus: '《新唐书》杜甫传；今人年谱', quote: '',
		evidenceLevel: EV_DISPUTED,
		alternativeView: '另有「梁宋初识说」，主张两人初遇在梁宋（开封—商丘一带），时间稍后',
		contentStatus: D, note: '此为两份设计稿都点名的争议，界面须支持观点切换'
	},
	{
		id: 'CLM-0011', entityKind: KIND_INTERACTION, entityId: 'interaction:8', fieldScope: '人物与事件',
		claim: '李白、杜甫、高适同游梁宋，登吹台、猎孟诸',
		sourceIds: ['SRC-0009'], locus: '杜甫《昔游》《遣怀》、李白集中相关诸作', quote: '',
		evidenceLevel: EV_MULTI,
		alternativeView: '同游的具体月份与路线顺序为推定',
		contentStatus: D, note: '以诗人自述性作品为内证'
	},
	{
		id: 'CLM-0012', entityKind: KIND_INTERACTION, entityId: 'interaction:9', fieldScope: '事件',
		claim: '天宝四载（745）李白与杜甫在鲁郡重会后分别，此为两人最后一次相见',
		sourceIds: ['SRC-0009'], locus: '李白《鲁郡东石门送杜二甫》及杜集诸答诗', quote: '',
		evidenceLevel: EV_MULTI,
		alternativeView: '分别地点（鲁郡 / 单父）与月份有不同推定',
		contentStatus: D, note: '「最后一次相见」为通行推论，非明文记载'
	},
	{
		id: 'CLM-0013', entityKind: KIND_INTERACTION, entityId: 'interaction:10', fieldScope: '年份与作品',
		claim: '李白与元丹丘、岑勋会饮于颍阳，作《将进酒》',
		sourceIds: ['SRC-0009', 'SRC-0017'], locus: '《将进酒》题注与集中内证', quote: '',
		evidenceLevel: EV_DISPUTED,
		alternativeView: '《将进酒》系年分歧大（天宝元年、天宝十一载等说并存），地点亦有不同意见',
		contentStatus: D, note: '不得为地图方便而强制定为 748'
	},
	{
		id: 'CLM-0014', entityKind: KIND_INTERACTION, entityId: 'interaction:11', fieldScope: '事件',
		claim: '汪伦以「十里桃花、万家酒店」邀李白游泾溪，李白作《赠汪伦》',
		sourceIds: ['SRC-0009', 'SRC-0013'], locus: '诗题集中本文；邀游故事出后世地志', quote: '',
		evidenceLevel: EV_LEGEND,
		alternativeView: '诗本文可信，邀游的具体情节为地方传说系统',
		contentStatus: D, note: '「诗为内证、故事为传说」必须分层显示'
	},
	{
		id: 'CLM-0015', entityKind: KIND_INTERACTION, entityId: 'interaction:12', fieldScope: '年份与事件',
		claim: '王昌龄左迁龙标尉，李白遥寄《闻王昌龄左迁龙标遥有此寄》',
		sourceIds: ['SRC-0009', 'SRC-0002'], locus: '诗题内证；两《唐书》王昌龄传', quote: '',
		evidenceLevel: EV_MULTI,
		alternativeView: '王昌龄贬龙标的年份（天宝中，七载前后）与寄诗年份皆无确年可定',
		contentStatus: D, note: '界面应显示「天宝年间 / 约 749—753」而非单一年份'
	},
	{
		id: 'CLM-0016', entityKind: KIND_INTERACTION, entityId: 'interaction:13', fieldScope: '事件与年份',
		claim: '永王李璘东巡，李白入其幕府并作《永王东巡歌》',
		sourceIds: ['SRC-0003', 'SRC-0009'], locus: '《资治通鉴》玄宗·肃宗朝纪事；李白诗集', quote: '',
		evidenceLevel: EV_SHI,
		alternativeView: '应召入幕的具体月份有不同推算',
		contentStatus: D, note: '至德元载十二月，公历已入 757 年 1 月，年份应给区间'
	},
	{
		id: 'CLM-0017', entityKind: KIND_INTERACTION, entityId: 'interaction:14', fieldScope: '事件与地点',
		claim: '李白以永王事获罪，被判流放夜郎',
		sourceIds: ['SRC-0001', 'SRC-0002', 'SRC-0005'], locus: '两《唐书》文艺传；魏颢序', quote: '',
		evidenceLevel: EV_MULTI,
		alternativeView: '是否实际抵达夜郎贬所，学界长期存疑（有「中途遇赦未至夜郎」说）',
		contentStatus: D, note: '地图上夜郎应作「目的地」而非「已到达」点位'
	},
	{
		id: 'CLM-0018', entityKind: KIND_INTERACTION, entityId: 'interaction:14', fieldScope: '事件',
		claim: '李白于乾元二年（759）春因关辅饥赦免东归',
		sourceIds: ['SRC-0003', 'SRC-0009'], locus: '《资治通鉴》肃宗纪年；李白遇赦诸诗', quote: '',
		evidenceLevel: EV_SHI,
		alternativeView: '东归路线与白帝城一带停留时间有推定差异',
		contentStatus: D, note: '《早发白帝城》系年多从遇赦说，仍非定论'
	},
	{
		id: 'CLM-0019', entityKind: KIND_INTERACTION, entityId: 'interaction:15', fieldScope: '事件',
		claim: '李白在当涂以歌稿相托李阳冰，阳冰遂编《草堂集》并序',
		sourceIds: ['SRC-0004'], locus: '李阳冰《草堂集序》', quote: '',
		evidenceLevel: EV_SHI,
		alternativeView: '托稿的月份与「临病求稿」的细节叙述，序文与其他材料不完全一致',
		contentStatus: D, note: '最接近同时代的生平材料，属「史料明确」但需与碑志对读'
	},
	// --- 生平框架级 ---
	{
		id: 'CLM-0020', entityKind: KIND_PERSON, entityId: 'person:libai', fieldScope: '出生年份',
		claim: '李白生于长安元年（701）',
		sourceIds: ['SRC-0006', 'SRC-0007', 'SRC-0016', 'SRC-0017'], locus: '范传正碑；《为宋中丞自荐表》年齿自述', quote: '',
		evidenceLevel: EV_DISPUTED,
		alternativeView: '另有 705 年等说；由「年六十一」「年五十有七」等不同记载反推，结论并不唯一',
		contentStatus: D, note: '界面默认显示「约 701 年（存在争议）」，不得显示为确切'
	},
	{
		id: 'CLM-0021', entityKind: KIND_PERSON, entityId: 'person:libai', fieldScope: '出生地点',
		claim: '李白生于碎叶城（今吉尔吉斯斯坦托克马克一带）',
		sourceIds: ['SRC-0006', 'SRC-0016'], locus: '范传正碑「隐易姓名」条与今人考证', quote: '',
		evidenceLevel: EV_DISPUTED,
		alternativeView: '另有蜀地（绵州昌隆青乡）出生说；两说并存',
		contentStatus: D, note: '设计稿明确要求「701 出生需标注争议」'
	},
	{
		id: 'CLM-0022', entityKind: KIND_PERSON, entityId: 'person:libai', fieldScope: '卒年与地点',
		claim: '李白卒于当涂，终年六十一（或六十二）岁',
		sourceIds: ['SRC-0004', 'SRC-0006', 'SRC-0001'], locus: '《草堂集序》、范传正碑、两《唐书》', quote: '',
		evidenceLevel: EV_MULTI,
		alternativeView: '卒年 762 与 764 两说并存；去世情形（病卒 / 醉溺采石）记载互异，后者属传说',
		contentStatus: D, note: '「水中捉月」只能标为后世传说，不得当史实呈现'
	},
	{
		id: 'CLM-0023', entityKind: KIND_PERSON, entityId: 'person:libai', fieldScope: '婚姻与居住地',
		claim: '李白娶故相许氏之女（通行说为许圉师之孙女）并寓居安陆，历时约十年',
		sourceIds: ['SRC-0008', 'SRC-0009'], locus: '《上安州裴长史书》自述', quote: '',
		evidenceLevel: EV_MULTI,
		alternativeView: '婚年与寓居起止年份各有推定；许氏具体辈分（孙女 / 侄孙女）诸说不一。设计稿亦标注「具体迁居、婚姻及居留起止年份需按年谱校订」',
		contentStatus: D, note: '「约十年」为通行推定，非明文记载'
	},
	// --- 大事（event）---
	{
		id: 'CLM-0024', entityKind: KIND_EVENT, entityId: 'event:EVT-TANG-0001', fieldScope: '起始年份',
		claim: '安禄山反于范阳，在天宝十四载十一月（公元 755 年 12 月）',
		sourceIds: ['SRC-0003', 'SRC-0001', 'SRC-0002'], locus: '《资治通鉴》卷二一七玄宗天宝十四载条', quote: '',
		evidenceLevel: EV_SHI,
		alternativeView: '',
		contentStatus: D, note: '卷次待与通行点校本核对页码'
	},
	{
		id: 'CLM-0025', entityKind: KIND_EVENT, entityId: 'event:EVT-TANG-0002', fieldScope: '结束年份与地点',
		claim: '永王李璘兵败被杀，在至德二载二月（757），事涉江陵、金陵一带',
		sourceIds: ['SRC-0003', 'SRC-0001', 'SRC-0002'], locus: '《资治通鉴》肃宗至德二载条；两《唐书》宗室传', quote: '',
		evidenceLevel: EV_SHI,
		alternativeView: '',
		contentStatus: D, note: '设计稿要求事件页须区分「直接参与」与「相关」人物'
	},
	{
		id: 'CLM-0026', entityKind: KIND_EVENT, entityId: 'event:EVT-TANG-0003', fieldScope: '年份',
		claim: '李白以永王事系狱于寻阳，经宋若思、崔涣等营救出狱',
		sourceIds: ['SRC-0005', 'SRC-0004', 'SRC-0009'], locus: '魏颢序、《草堂集序》及集中相关文', quote: '',
		evidenceLevel: EV_MULTI,
		alternativeView: '下狱与出狱的月份、在狱时长有不同推算',
		contentStatus: D, note: '为「事件—人物」关联提供依据'
	},
	// --- 地名对应（place）---
	{
		id: 'CLM-0027', entityKind: KIND_PLACE, entityId: 'place:夜郎', fieldScope: '地点含义',
		claim: '唐代夜郎为流刑地名，故城所在与唐夜郎县范围今有分歧',
		sourceIds: ['SRC-0014', 'SRC-0009'], locus: '《元和郡县图志》黔中道条及注家考辨', quote: '',
		evidenceLevel: EV_DISPUTED,
		alternativeView: '今贵州桐梓 / 务川与湖南沅陵等多说并存',
		contentStatus: D, note: '设计稿红线：「不能简单地将古代行政区名称直接映射到现代城市边界」；地图应按 LP_CITY 或待考显示'
	},
	{
		id: 'CLM-0028', entityKind: KIND_PLACE, entityId: 'place:梁宋', fieldScope: '地点含义',
		claim: '「梁宋」指开元天宝间商丘—开封一带的漫游区域，非单一城邑',
		sourceIds: ['SRC-0014', 'SRC-0009'], locus: '《元和郡县图志》河南道宋州·汴州条', quote: '',
		evidenceLevel: EV_MULTI,
		alternativeView: '',
		contentStatus: D, note: '应标 LP_REGION（仅知活动区域），不画成精确点位'
	},
	// --- 作品级 ---
	{
		id: 'CLM-0029', entityKind: KIND_POEM, entityId: 'poem:将进酒', fieldScope: '系年',
		claim: '《将进酒》系年不确定',
		sourceIds: ['SRC-0009', 'SRC-0010', 'SRC-0017'], locus: '各家编年分歧', quote: '',
		evidenceLevel: EV_DISPUTED,
		alternativeView: '天宝元年说、天宝十一载说等并存',
		contentStatus: D, note: '诗词卡正面应显示「系年待考」，不得显示 748'
	},
	{
		id: 'CLM-0030', entityKind: KIND_POEM, entityId: 'poem:清平调三首', fieldScope: '创作本事',
		claim: '《清平调》为玄宗召李白于兴庆池沉香亭前所作之说出后世笔记',
		sourceIds: ['SRC-0011', 'SRC-0012'], locus: '笔记系统', quote: '',
		evidenceLevel: EV_LEGEND,
		alternativeView: '诗本文可信为李白作，创作地点「沉香亭」为后世所述',
		contentStatus: D, note: '沉香亭坐标现取自 poem 图层反查，应降为「作品关联地」'
	}
]

// ---------- 查询函数 ----------

export function sourceById(id: string): HistoricalSource | null {
	for (let i = 0; i < HISTORICAL_SOURCES.length; i++) {
		if (HISTORICAL_SOURCES[i].id === id) return HISTORICAL_SOURCES[i]
	}
	return null
}

export function claimById(id: string): HistoricalClaim | null {
	for (let i = 0; i < HISTORICAL_CLAIMS.length; i++) {
		if (HISTORICAL_CLAIMS[i].id === id) return HISTORICAL_CLAIMS[i]
	}
	return null
}

/** 按实体取全部主张（一个实体的不同字段可能对应不同可信度，故返回列表而非总分） */
export function claimsOfEntity(entityId: string): HistoricalClaim[] {
	const out: HistoricalClaim[] = []
	for (let i = 0; i < HISTORICAL_CLAIMS.length; i++) {
		if (HISTORICAL_CLAIMS[i].entityId === entityId) out.push(HISTORICAL_CLAIMS[i])
	}
	return out
}

/** 按实体 + 字段口径取主张；fieldScope 为空则忽略该过滤 */
export function claimsOfField(entityId: string, fieldScope: string): HistoricalClaim[] {
	const out: HistoricalClaim[] = []
	for (let i = 0; i < HISTORICAL_CLAIMS.length; i++) {
		const c = HISTORICAL_CLAIMS[i]
		if (c.entityId === entityId && (fieldScope === '' || c.fieldScope === fieldScope)) out.push(c)
	}
	return out
}

export function claimsOfSource(sourceId: string): HistoricalClaim[] {
	const out: HistoricalClaim[] = []
	for (let i = 0; i < HISTORICAL_CLAIMS.length; i++) {
		const ids = HISTORICAL_CLAIMS[i].sourceIds
		for (let j = 0; j < ids.length; j++) {
			if (ids[j] === sourceId) {
				out.push(HISTORICAL_CLAIMS[i])
				break
			}
		}
	}
	return out
}

/**
 * 展示用等级：取该字段全部主张中「最弱」的一档（弱序见 _WEAK_ORDER，下标越小越弱）。
 * 口径：宁弱不强 —— 只要有一条主张属于待考 / 争议 / 传说，该字段就不显示为明确。
 */
const _WEAK_ORDER: string[] = [EV_UNKNOWN, EV_DISPUTED, EV_LEGEND, EV_INFER, EV_MULTI, EV_SHI]

export function weakestLevel(list: HistoricalClaim[]): string {
	let minIdx = -1
	for (let i = 0; i < list.length; i++) {
		const idx = _WEAK_ORDER.indexOf(list[i].evidenceLevel)
		if (idx < 0) continue
		if (minIdx < 0 || idx < minIdx) minIdx = idx
	}
	if (minIdx < 0) return EV_UNKNOWN
	return _WEAK_ORDER[minIdx]
}

export function levelOfField(entityId: string, fieldScope: string): string {
	return weakestLevel(claimsOfField(entityId, fieldScope))
}

/** 该字段是否可作肯定陈述呈现：必须有主张、且最弱档不是待考/争议/传说，并已全部发布 */
export function canStateAsFact(entityId: string, fieldScope: string): boolean {
	const list = claimsOfField(entityId, fieldScope)
	if (list.length === 0) return false
	for (let i = 0; i < list.length; i++) {
		if (list[i].contentStatus !== CS_PUBLISHED) return false
	}
	const lvl = weakestLevel(list)
	return lvl === EV_SHI || lvl === EV_MULTI
}
