// 历史事件表（候选清单）· 结构 1:1 对齐两份设计稿，内容一律处于「考订中」
//
// 口径（先读，别绕）：
// · 链接二 第二阶段：事件是独立内容档案，需回答六问；7 模块纵向结构；事件编号 EVT-TANG-xxxx；
//   事件类型 7 种；「历史事实优先于视觉叙事」；人物必须区分「直接参与」与「相关」；
//   地点关联必须给 唐代名 / 现代位置（有可靠对应才写）/ 与事件关系 / 时间范围 / 位置精度 / 史料依据，
//   关系分 5 类且「不要把后世纪念地点误认为唐代事件发生地」；诗词与事件的关联分 5 类，
//   「不能仅因为诗中出现某个人的名字，就将作品认定为事件的直接记录」。
// · 链接一 i143：「同一时代、同一地区、共同参与某个事件，不等于两个人一定是朋友」。
//
// 状态口径（重要）：本表全部条目 contentStatus = CS_DRAFT（考订中）。
// 这些是我按两《唐书》《资治通鉴》与李白杜诗集内证整理的候选档案，须逐条经用户校订后才可改 CS_PUBLISHED；
// 在此之前，事件页必须同时显示「考订中」，且不得作为肯定叙述呈现（canStateAsFact 会返回 false）。
//
// 地点点位口径：places[].plottable 为 false 时，地图只出文字或虚线「待考」标记，绝不落精确坐标。
// 现代地名只有在有可靠对应时才填 modern，否则留空串。
// plottable 只是「事件方允许不允许」；有没有坐标、坐标精度够不够，由 libai_map_state.eventPlacePoint()
// 二次把关（区域级 / 查不到点位同样返回 null）。两边都放行才准落点。
//
// 人物链接口径：personKey 三种取值——
// · FRIEND_PROFILES 里的 key → 点进人物典藏卡；
// · 'libai' → 传主本人，朋友圈没有自己的档案卡，点进舆图对应场景（李白不在 50 位友人之内，别当死链修）；
// · 空串 → 查无此人档案，只显示姓名，不可点。

import {
	EV_SHI, EV_MULTI, EV_INFER, EV_LEGEND, EV_DISPUTED,
	CS_DRAFT, CS_UNFILLED,
	TP_EXACT, TP_APPROX, TP_RANGE, TP_ERA, TP_UNKNOWN,
	LP_POINT, LP_CITY, LP_REGION, LP_UNKNOWN,
	EPR_OCCURRED, EPR_VISITED, EPR_RANGE, EPR_CREATED, EPR_MEMORIAL,
	PER_RECORDS, PER_DURING, PER_AFTER, PER_BACKGROUND, PER_RESEARCH
} from './libai_schema'

/** 事件类型 7 种（链接二 第二阶段） */
export const EVENT_CATEGORIES: string[] = ['政治', '军事', '人物交游', '文学创作', '文化活动', '社会生活', '人物生平']

export interface EventPlace {
	/** 唐代名（必须与 FRIEND_PLACE_INDEX / LIBAI_LOCATIONS 的地名一致，否则不可定位） */
	tangName: string
	/** 现代位置；无可靠对应则空串 */
	modern: string
	/** 与事件的关系，取值见 EPR_* */
	relationType: string
	/** 时间范围文字，如「至德元载十二月」 */
	timeText: string
	locationPrecision: string
	/** 是否允许在地图上落点位 */
	plottable: boolean
	note: string
}

export interface EventPersonLink {
	/** FRIEND_PROFILES 的 key；空串表示「暂无人物档案，只显示名字不可点」 */
	personKey: string
	name: string
	/** direct = 直接参与，relevant = 仅相关（同时代 / 同地 / 背景） */
	role: string
	why: string
	evidenceLevel: string
}

export interface EventPoemLink {
	title: string
	author: string
	relationType: string
	timeText: string
	timePrecision: string
	note: string
}

export interface HistoricalEvent {
	eventId: string
	title: string
	category: string
	/** 约 30 字的一句话概述 */
	oneLine: string
	background: string
	significance: string
	startYear: number
	endYear: number
	startPrecision: string
	endPrecision: string
	timeDescription: string
	/** 该档案整体的可信度（具体主张仍以 libai_evidence 为准） */
	evidenceStatus: string
	contentStatus: string
	places: EventPlace[]
	persons: EventPersonLink[]
	poems: EventPoemLink[]
	claimIds: string[]
	sourceIds: string[]
	/** 后世研究的不同观点；无则空串 */
	alternativeView: string
}

const D = CS_DRAFT

export const HISTORICAL_EVENTS: HistoricalEvent[] = [
	{
		eventId: 'EVT-TANG-0001', title: '安史之乱', category: '军事',
		oneLine: '天宝十四载安禄山反于范阳，唐廷由盛转衰。',
		background: '河北节度使安禄山兼统三镇，天宝十四载十一月起兵南下，旬月间陷洛阳、长安。',
		significance: '北方经济与社会秩序遭受长期破坏，士人流动格局改变，李白、杜甫一生的行迹都被此事重塑。',
		startYear: 755, endYear: 763,
		startPrecision: TP_EXACT, endPrecision: TP_EXACT,
		timeDescription: '天宝十四载十一月（公历 755 年 12 月）至宝应二年（763）史朝义败亡',
		evidenceStatus: EV_SHI, contentStatus: D,
		places: [
			{ tangName: '幽州', modern: '北京一带', relationType: EPR_OCCURRED, timeText: '起兵时', locationPrecision: LP_CITY, plottable: true, note: '范阳节度使治所；具体誓军地点为蓟城，按城市范围处理' }
		],
		persons: [
			{ personKey: 'xuanzong', name: '唐玄宗', role: 'direct', why: '在位之君，战前决策与战后西迁皆系于其朝', evidenceLevel: EV_SHI },
			{ personKey: 'gaolishi', name: '高力士', role: 'relevant', why: '随玄宗入蜀，未见直接参与战事之记载', evidenceLevel: EV_MULTI },
			{ personKey: 'guoziyi', name: '郭子仪', role: 'direct', why: '朔方军主将，收复两京主力和战功有正史记载', evidenceLevel: EV_SHI },
			{ personKey: 'libai', name: '李白', role: 'relevant', why: '战乱期间流徙江南、入永王幕，属时代背景与后续牵连', evidenceLevel: EV_MULTI },
			{ personKey: 'dufu', name: '杜甫', role: 'relevant', why: '陷贼长安、流亡秦州，以诗纪其事；未见直接参与军务', evidenceLevel: EV_MULTI }
		],
		poems: [
			{ title: '春望', author: '杜甫', relationType: PER_DURING, timeText: '至德二载春（757）', timePrecision: TP_APPROX, note: '陷贼长安时作，属「创作于事件期间」，非战事纪事' },
			{ title: '北征', author: '杜甫', timeText: '至德二载秋（757）', relationType: PER_DURING, timePrecision: TP_APPROX, note: '纪行写乱后景象，不作具体军情依据' },
			{ title: '早发白帝城', author: '李白', relationType: PER_BACKGROUND, timeText: '乾元二年（759）', timePrecision: TP_APPROX, note: '与事件背景（大赦调整）有关，非直接记录战事' }
		],
		claimIds: ['CLM-0024'], sourceIds: ['SRC-0003', 'SRC-0001', 'SRC-0002'],
		alternativeView: ''
	},
	{
		eventId: 'EVT-TANG-0002', title: '永王李璘东巡与兵败', category: '军事',
		oneLine: '永王璘奉命镇荆州，至德元载末举兵东下，次年二月败死。',
		background: '玄宗西幸前下制分置诸王，永王李璘领山南东路，肃宗即位后视其东巡为割据。',
		significance: '李白因此获罪系狱、判流夜郎，是其晚年行迹的决定性事件。',
		startYear: 756, endYear: 757,
		startPrecision: TP_RANGE, endPrecision: TP_EXACT,
		timeDescription: '至德元载十二月举兵（公历已入 757 年 1 月），至德二载二月败亡',
		evidenceStatus: EV_SHI, contentStatus: D,
		places: [
			{ tangName: '江陵', modern: '湖北荆州', relationType: EPR_OCCURRED, timeText: '幕府所在与起兵地', locationPrecision: LP_POINT, plottable: true, note: '' },
			{ tangName: '金陵', modern: '江苏南京', relationType: EPR_RANGE, timeText: '东巡行经区域', locationPrecision: LP_CITY, plottable: true, note: '行军路线段落需逐条考证，不画连续线' },
			{ tangName: '浔阳', modern: '江西九江', relationType: EPR_RANGE, timeText: '兵败后李白系狱之地', locationPrecision: LP_CITY, plottable: true, note: '「寻阳」与「浔阳」为同地异写，需在地名表中登记别名' }
		],
		persons: [
			{ personKey: 'yongwanglin', name: '永王李璘', role: 'direct', why: '事件主体', evidenceLevel: EV_SHI },
			{ personKey: 'libai', name: '李白', role: 'direct', why: '入其幕府并作《永王东巡歌》，事后被系', evidenceLevel: EV_SHI },
			{ personKey: 'dufu', name: '杜甫', role: 'relevant', why: '仅以诗怀友牵涉此案，本人未参与', evidenceLevel: EV_MULTI },
			{ personKey: '', name: '宋若思', role: 'relevant', why: '传为李白出狱相关人物，记载互异，须校订后才可作依据；档案表内无人，仅显示名字不可点', evidenceLevel: EV_INFER }
		],
		poems: [
			{ title: '永王东巡歌十一首', author: '李白', relationType: PER_RECORDS, timeText: '至德元载—二载', timePrecision: TP_RANGE, note: '幕中自作，可直接作为事件内证' },
			{ title: '闻王昌龄左迁龙标遥有此寄', author: '李白', relationType: PER_BACKGROUND, timeText: '年代待考', timePrecision: TP_UNKNOWN, note: '与本事件无关，仅同时期作品' }
		],
		claimIds: ['CLM-0016', 'CLM-0025', 'CLM-0026'], sourceIds: ['SRC-0003', 'SRC-0001', 'SRC-0002'],
		alternativeView: ''
	},
	{
		eventId: 'EVT-TANG-0003', title: '玄宗幸蜀与马嵬之变', category: '政治',
		oneLine: '至德元载六月长安失守前夕，玄宗西幸，马嵬军变。',
		background: '潼关失守后禁军不稳，扈从请诛杨氏，玄宗不得不应。',
		significance: '权力中心转移至肃宗灵武朝廷，同时决定了永王分镇与李白后续命运。',
		startYear: 756, endYear: 756,
		startPrecision: TP_EXACT, endPrecision: TP_EXACT,
		timeDescription: '至德元载六月（756）',
		evidenceStatus: EV_SHI, contentStatus: D,
		places: [
			{ tangName: '长安', modern: '陕西西安', relationType: EPR_OCCURRED, timeText: '至德元载六月十三日发凤驾', locationPrecision: LP_CITY, plottable: true, note: '出逃起点；具体出发门（延秋门）索引未单列' },
			{ tangName: '马嵬驿', modern: '陕西兴平西', relationType: EPR_OCCURRED, timeText: '六月十四日', locationPrecision: LP_UNKNOWN, plottable: false, note: '索引与别名表都查无点位，只出文字；不许借「长安」或「宝鸡」的坐标凑数' },
			{ tangName: '成都', modern: '四川成都', relationType: EPR_OCCURRED, timeText: '七月至十月', locationPrecision: LP_UNKNOWN, plottable: false, note: '幸蜀终点；36 个轨迹地点里没有成都，需回网页版补投影坐标后才能落点' }
		],
		persons: [
			{ personKey: 'xuanzong', name: '唐玄宗', role: 'direct', why: '出逃主体', evidenceLevel: EV_SHI },
			{ personKey: 'yangguifei', name: '杨贵妃', role: 'direct', why: '马嵬死所，正史有载', evidenceLevel: EV_SHI },
			{ personKey: 'gaolishi', name: '高力士', role: 'direct', why: '随侍从行，护送与善后有其记载', evidenceLevel: EV_SHI },
			{ personKey: 'libai', name: '李白', role: 'relevant', why: '同时期在江南，仅受其后续政局影响', evidenceLevel: EV_MULTI }
		],
		poems: [],
		claimIds: [], sourceIds: ['SRC-0003', 'SRC-0001'],
		alternativeView: '马嵬死所与遗体验看细节，正史、笔记与诗作互有出入；后世文学叙述不宜当史实。'
	},
	{
		eventId: 'EVT-TANG-0004', title: '李白天宝初供奉翰林', category: '人物生平',
		oneLine: '天宝初征入长安，待诏翰林，为宫廷诗文供奉。',
		background: '贺知章等称誉于朝，玄宗征见，礼遇甚优；翰林待诏为词章之士的临时职任。',
		significance: '这是李白一生最接近权力中心的时期，也是他与朝臣、宦官关系紧张的起点。',
		startYear: 742, endYear: 744,
		startPrecision: TP_RANGE, endPrecision: TP_APPROX,
		timeDescription: '入京与授职在天宝元年—二载，去朝在天宝三载春',
		evidenceStatus: EV_SHI, contentStatus: D,
		places: [
			{ tangName: '长安', modern: '陕西西安', relationType: EPR_OCCURRED, timeText: '天宝初', locationPrecision: LP_POINT, plottable: true, note: '宫城具体殿名需按制度书逐条考证' },
			{ tangName: '沉香亭', modern: '', relationType: EPR_CREATED, timeText: '供奉期间', locationPrecision: LP_CITY, plottable: true, note: '作品关联地（非实证点位），且今地无可靠对应' }
		],
		persons: [
			{ personKey: 'libai', name: '李白', role: 'direct', why: '本人受征', evidenceLevel: EV_SHI },
			{ personKey: 'xuanzong', name: '唐玄宗', role: 'direct', why: '征见之主', evidenceLevel: EV_SHI },
			{ personKey: 'hezhizhang', name: '贺知章', role: 'direct', why: '称誉推荐的关键人物，正史有载', evidenceLevel: EV_MULTI },
			{ personKey: 'gaolishi', name: '高力士', role: 'relevant', why: '「脱靴」情节属后世笔记，不作直接参与', evidenceLevel: EV_LEGEND },
			{ personKey: 'yangguifei', name: '杨贵妃', role: 'relevant', why: '与《清平调》本事相关，出后世记载', evidenceLevel: EV_LEGEND }
		],
		poems: [
			{ title: '清平调三首', author: '李白', relationType: PER_RECORDS, timeText: '天宝中', timePrecision: TP_ERA, note: '本事出后世笔记，创作事实与情节须分层' }
		],
		claimIds: ['CLM-0006', 'CLM-0008', 'CLM-0009'], sourceIds: ['SRC-0001', 'SRC-0002', 'SRC-0007', 'SRC-0015'],
		alternativeView: '「赐金放还」四字表述见《新唐书》，去职的具体程序与年份各家推算不一。'
	},
	{
		eventId: 'EVT-TANG-0005', title: '贺知章请度为道士还乡', category: '文化活动',
		oneLine: '天宝三载贺知章奏请为道士还山，玄宗许之并以御诗送行。',
		background: '知章长期为礼部侍郎、太子宾客，晚年求道还乡。',
		significance: '此事标志李白在朝中最重要的引述者离开长安，与李白去朝时间相接。',
		startYear: 744, endYear: 744,
		startPrecision: TP_EXACT, endPrecision: TP_EXACT,
		timeDescription: '天宝三载（744）正月请归',
		evidenceStatus: EV_SHI, contentStatus: D,
		places: [
			{ tangName: '长安', modern: '陕西西安', relationType: EPR_OCCURRED, timeText: '奏请时', locationPrecision: LP_POINT, plottable: true, note: '' },
			{ tangName: '金陵', modern: '江苏南京', relationType: EPR_VISITED, timeText: '还乡途中', locationPrecision: LP_CITY, plottable: true, note: '越州四明为其乡里，今地对应需按《元和郡县志》校订，故本表暂不列' }
		],
		persons: [
			{ personKey: 'hezhizhang', name: '贺知章', role: 'direct', why: '当事人', evidenceLevel: EV_SHI },
			{ personKey: 'xuanzong', name: '唐玄宗', role: 'direct', why: '允所请并有送诗', evidenceLevel: EV_SHI },
			{ personKey: 'libai', name: '李白', role: 'relevant', why: '同时在京并有送别、追忆之作', evidenceLevel: EV_MULTI }
		],
		poems: [
			{ title: '对酒忆贺监二首', author: '李白', relationType: PER_AFTER, timeText: '闻知章卒后', timePrecision: TP_APPROX, note: '怀念之作，不作事件过程依据' }
		],
		claimIds: ['CLM-0006'], sourceIds: ['SRC-0001', 'SRC-0002'],
		alternativeView: ''
	},
	{
		eventId: 'EVT-TANG-0006', title: '李白与杜甫初识', category: '人物交游',
		oneLine: '天宝三载四月前后，李白与杜甫相会，开李杜交游之端。',
		background: '李白去朝东行，杜甫时居洛阳一带，二人年相差十一岁。',
		significance: '中国文学史上最重要的诗人之交由此开始，此后双方互有寄赠之作。',
		startYear: 744, endYear: 745,
		startPrecision: TP_APPROX, endPrecision: TP_UNKNOWN,
		timeDescription: '天宝三载；初识地点与月份有不同说法',
		evidenceStatus: EV_DISPUTED, contentStatus: D,
		places: [
			{ tangName: '洛阳', modern: '河南洛阳', relationType: EPR_OCCURRED, timeText: '天宝三载（洛阳说）', locationPrecision: LP_POINT, plottable: true, note: '主流说法，须与梁宋说并列展示' },
			{ tangName: '梁宋', modern: '河南商丘—开封一带', relationType: EPR_RANGE, timeText: '天宝三载—四载（梁宋初识说）', locationPrecision: LP_REGION, plottable: false, note: '区域概念，不落点位；此说主张初遇在梁宋，时间稍后' }
		],
		persons: [
			{ personKey: 'libai', name: '李白', role: 'direct', why: '当事人', evidenceLevel: EV_MULTI },
			{ personKey: 'dufu', name: '杜甫', role: 'direct', why: '当事人，集中存多首追忆之作', evidenceLevel: EV_MULTI },
			{ personKey: 'gaoshi', name: '高适', role: 'relevant', why: '随后同游梁宋，与初识本身无关', evidenceLevel: EV_MULTI }
		],
		poems: [
			{ title: '赠李白', author: '杜甫', relationType: PER_DURING, timeText: '天宝三—四载', timePrecision: TP_RANGE, note: '同时期赠答，非初识过程的记录' },
			{ title: '春日忆李白', author: '杜甫', relationType: PER_AFTER, timeText: '分离后', timePrecision: TP_UNKNOWN, note: '怀念之作' }
		],
		claimIds: ['CLM-0010'], sourceIds: ['SRC-0002', 'SRC-0016', 'SRC-0017'],
		alternativeView: '「洛阳初识说」与「梁宋初识说」并存，为本项目最需要展示学术分歧的条目之一。'
	},
	{
		eventId: 'EVT-TANG-0007', title: '梁宋之游（李白、杜甫、高适）', category: '人物交游',
		oneLine: '天宝三载秋至四载，三人同游梁宋，登吹台、猎孟诸。',
		background: '李白去朝后东行，与杜甫同游，又与仕途失意的梁宋一带诗人会合。',
		significance: '三人同行的漫游为唐代文学史标志性事件，杜甫晚年有诗追忆。',
		startYear: 744, endYear: 745,
		startPrecision: TP_APPROX, endPrecision: TP_APPROX,
		timeDescription: '天宝三载秋至四载春夏之间，具体月序为推定',
		evidenceStatus: EV_MULTI, contentStatus: D,
		places: [
			{ tangName: '梁宋', modern: '河南商丘—开封一带', relationType: EPR_RANGE, timeText: '漫游期间', locationPrecision: LP_REGION, plottable: false, note: '只出半透明活动区域，不画路线' },
			{ tangName: '梁园', modern: '河南商丘一带', relationType: EPR_OCCURRED, timeText: '登临怀古处', locationPrecision: LP_CITY, plottable: true, note: '「吹台」「单父台」等具体登台地需逐条考证' },
			{ tangName: '开封', modern: '河南开封', relationType: EPR_RANGE, timeText: '活动范围内', locationPrecision: LP_CITY, plottable: true, note: '' }
		],
		persons: [
			{ personKey: 'libai', name: '李白', role: 'direct', why: '同游者', evidenceLevel: EV_MULTI },
			{ personKey: 'dufu', name: '杜甫', role: 'direct', why: '同游者，《昔游》等有内证', evidenceLevel: EV_MULTI },
			{ personKey: 'gaoshi', name: '高适', role: 'direct', why: '同游者', evidenceLevel: EV_MULTI }
		],
		poems: [
			{ title: '赠李白', author: '杜甫', relationType: PER_DURING, timeText: '漫游期间', timePrecision: TP_APPROX, note: '与交游背景有关' }
		],
		claimIds: ['CLM-0011'], sourceIds: ['SRC-0009', 'SRC-0017'],
		alternativeView: '同游的起止月份与先后顺序各家编排不一。'
	},
	{
		eventId: 'EVT-TANG-0008', title: '齐鲁重逢与石门话别', category: '人物交游',
		oneLine: '天宝四载李白、杜甫在鲁地重会后分别，此为二人最后一次相见。',
		background: '其时李白在鲁郡一带，杜甫亦居山东，同游后又各向西东。',
		significance: '此后终生未再见面，杜集有大量寄怀之作由此而生。',
		startYear: 745, endYear: 745,
		startPrecision: TP_APPROX, endPrecision: TP_APPROX,
		timeDescription: '天宝四载（745）秋，具体地点为鲁郡或单父',
		evidenceStatus: EV_MULTI, contentStatus: D,
		places: [
			{ tangName: '任城', modern: '山东济宁任城区', relationType: EPR_RANGE, timeText: '李白家居一带', locationPrecision: LP_CITY, plottable: true, note: '' },
			{ tangName: '泰山', modern: '山东泰安一带', relationType: EPR_RANGE, timeText: '同期活动区域', locationPrecision: LP_REGION, plottable: false, note: '索引未收「泰山」，别名表把它降为区域级代指到「泰安」；区域级不许落精确点位，故仍为 false' }
		],
		persons: [
			{ personKey: 'libai', name: '李白', role: 'direct', why: '当事人', evidenceLevel: EV_MULTI },
			{ personKey: 'dufu', name: '杜甫', role: 'direct', why: '当事人', evidenceLevel: EV_MULTI }
		],
		poems: [
			{ title: '鲁郡东石门送杜二甫', author: '李白', relationType: PER_RECORDS, timeText: '天宝四载', timePrecision: TP_APPROX, note: '话别之作的内证，「最后一次相见」为通行推论' }
		],
		claimIds: ['CLM-0012'], sourceIds: ['SRC-0009'],
		alternativeView: '分别地点（鲁郡石门 / 单父）与月份有不同推定。'
	},
	{
		eventId: 'EVT-TANG-0009', title: '天宝六载「野无遗贤」应试风波', category: '政治',
		oneLine: '李林甫主持下诏应试，举子无一人入选，称「野无遗贤」。',
		background: '玄宗下制求士，李林甫按试尽黜，以固宠位。',
		significance: '杜甫困守长安十年由此开始；李白此时已去朝，仅受同代士人处境牵动。',
		startYear: 747, endYear: 747,
		startPrecision: TP_EXACT, endPrecision: TP_EXACT,
		timeDescription: '天宝六载（747）',
		evidenceStatus: EV_SHI, contentStatus: D,
		places: [
			{ tangName: '长安', modern: '陕西西安', relationType: EPR_OCCURRED, timeText: '应试时', locationPrecision: LP_POINT, plottable: true, note: '' }
		],
		persons: [
			{ personKey: 'dufu', name: '杜甫', role: 'direct', why: '应试被黜，集中有自述', evidenceLevel: EV_MULTI },
			{ personKey: 'xuanzong', name: '唐玄宗', role: 'direct', why: '下制者', evidenceLevel: EV_SHI },
			{ personKey: 'libai', name: '李白', role: 'relevant', why: '与事件无直接关联，不可因同时代而列为参与', evidenceLevel: EV_INFER }
		],
		poems: [],
		claimIds: [], sourceIds: ['SRC-0003', 'SRC-0001'],
		alternativeView: ''
	},
	{
		eventId: 'EVT-TANG-0010', title: '王昌龄左迁龙标', category: '人物生平',
		oneLine: '王昌龄天宝中贬为龙标尉，李白有诗遥寄。',
		background: '昌龄以"不矜细行"屡遭迁谪，天宝中远谪湘西。',
		significance: '为李白寄远名篇的缘起，也是盛唐诗人共同体处境的一个侧面。',
		startYear: 748, endYear: 753,
		startPrecision: TP_APPROX, endPrecision: TP_UNKNOWN,
		timeDescription: '贬年与寄诗年均无确年，可定者仅「天宝年间」',
		evidenceStatus: EV_MULTI, contentStatus: D,
		places: [
			{ tangName: '龙标', modern: '湖南怀化一带（黔城）', relationType: EPR_OCCURRED, timeText: '贬所', locationPrecision: LP_CITY, plottable: true, note: '故城对应学界较有共识，但精确点位仍按城市范围' }
		],
		persons: [
			{ personKey: 'wangchangling', name: '王昌龄', role: 'direct', why: '当事人', evidenceLevel: EV_MULTI },
			{ personKey: 'libai', name: '李白', role: 'relevant', why: '仅以诗相寄，未与贬所之事直接相关', evidenceLevel: EV_MULTI }
		],
		poems: [
			{ title: '闻王昌龄左迁龙标遥有此寄', author: '李白', relationType: PER_AFTER, timeText: '闻贬后', timePrecision: TP_ERA, note: '闻讯寄怀，不作贬年依据' }
		],
		claimIds: ['CLM-0015'], sourceIds: ['SRC-0002', 'SRC-0009'],
		alternativeView: '贬龙标之年份（七载、八载、十二载等说）分歧明显。'
	},
	{
		eventId: 'EVT-TANG-0011', title: '李白系狱寻阳', category: '人物生平',
		oneLine: '永王案起，李白获罪系于寻阳狱中，经营救出狱。',
		background: '永王败后幕府人员被追究，李白在九江一带被系。',
		significance: '出狱后即被判流夜郎，为其晚年最关键的转折。',
		startYear: 757, endYear: 758,
		startPrecision: TP_APPROX, endPrecision: TP_UNKNOWN,
		timeDescription: '至德二载；在狱时长与出狱月份各家推算不同',
		evidenceStatus: EV_MULTI, contentStatus: D,
		places: [
			{ tangName: '浔阳', modern: '江西九江', relationType: EPR_OCCURRED, timeText: '在狱地', locationPrecision: LP_CITY, plottable: true, note: '「寻阳」为同地异写，登记为别名' }
		],
		persons: [
			{ personKey: 'libai', name: '李白', role: 'direct', why: '当事人', evidenceLevel: EV_MULTI },
			{ personKey: '', name: '宋若思', role: 'relevant', why: '幕主荐表之说材料互异，须校订后才可作依据；档案表内无人，仅显示名字不可点', evidenceLevel: EV_INFER },
			{ personKey: '', name: '崔涣', role: 'relevant', why: '一说亦参与营救，记载互异；档案表内无人', evidenceLevel: EV_INFER },
			{ personKey: 'censhen', name: '岑参', role: 'relevant', why: '仅同时代同地域，无交往记载支撑，不可列为参与', evidenceLevel: EV_INFER }
		],
		poems: [],
		claimIds: ['CLM-0026'], sourceIds: ['SRC-0005', 'SRC-0004', 'SRC-0009'],
		alternativeView: '营救者的身份与先后，诸家据序文推定不一。'
	},
	{
		eventId: 'EVT-TANG-0012', title: '李白长流夜郎与中途遇赦', category: '人物生平',
		oneLine: '乾元元年判流夜郎，次年春以关辅饥遇赦东还。',
		background: '死罪减免为长流，自浔阳溯江西上；乾元二年三月因饥荒赦流人以下。',
		significance: '决定了李白晚年最后数年的地理轨迹，也是《早发白帝城》的传统本事。',
		startYear: 758, endYear: 759,
		startPrecision: TP_EXACT, endPrecision: TP_EXACT,
		timeDescription: '乾元元年（758）判流，乾元二年（759）春遇赦',
		evidenceStatus: EV_SHI, contentStatus: D,
		places: [
			{ tangName: '夜郎', modern: '', relationType: EPR_RANGE, timeText: '流放目的地', locationPrecision: LP_UNKNOWN, plottable: false, note: '故城所在多说并存；且是否实际抵达存疑，地图只能出「待考」标记' },
			{ tangName: '浔阳', modern: '江西九江', relationType: EPR_OCCURRED, timeText: '起程地', locationPrecision: LP_CITY, plottable: true, note: '' },
			{ tangName: '白帝城', modern: '重庆奉节东', relationType: EPR_VISITED, timeText: '遇赦东下时', locationPrecision: LP_POINT, plottable: true, note: '「早发白帝城」与遇赦路线的对应为后世推定，需按校订确认' }
		],
		persons: [
			{ personKey: 'libai', name: '李白', role: 'direct', why: '当事人', evidenceLevel: EV_SHI }
		],
		poems: [
			{ title: '早发白帝城', author: '李白', relationType: PER_DURING, timeText: '乾元二年春', timePrecision: TP_APPROX, note: '与遇赦同行的内证，但系年为推定' }
		],
		claimIds: ['CLM-0017', 'CLM-0018'], sourceIds: ['SRC-0001', 'SRC-0002', 'SRC-0003', 'SRC-0005'],
		alternativeView: '「未至夜郎而遇赦」与「已到贬所」两说并存，直接影响地图上夜郎应作目的地还是到访地。'
	},
	{
		eventId: 'EVT-TANG-0013', title: '当涂托稿与《草堂集》编成', category: '文学创作',
		oneLine: '李白在当涂以歌稿相托李阳冰，阳冰编集并序。',
		background: '阳冰时为当涂令，李白依之；临终之际以歌稿相属。',
		significance: '今传李白文集系统的祖本与最接近同时代的生平叙述皆源于此。',
		startYear: 762, endYear: 764,
		startPrecision: TP_APPROX, endPrecision: TP_UNKNOWN,
		timeDescription: '托稿在宝应元年前后，序文撰写年代诸说不一',
		evidenceStatus: EV_SHI, contentStatus: D,
		places: [
			{ tangName: '当涂', modern: '安徽马鞍山当涂县', relationType: EPR_OCCURRED, timeText: '托稿地', locationPrecision: LP_POINT, plottable: true, note: '' }
		],
		persons: [
			{ personKey: 'libai', name: '李白', role: 'direct', why: '托稿者', evidenceLevel: EV_SHI },
			{ personKey: 'liyangbing', name: '李阳冰', role: 'direct', why: '受稿、编集、作序者', evidenceLevel: EV_SHI },
			{ personKey: 'liboqin', name: '李伯禽', role: 'relevant', why: '子嗣留当涂之说见于后世碑志，需校订', evidenceLevel: EV_MULTI }
		],
		poems: [],
		claimIds: ['CLM-0019', 'CLM-0022'], sourceIds: ['SRC-0004', 'SRC-0006'],
		alternativeView: '序之撰年与"临病求稿"细节，与魏颢序、碑文不完全一致。'
	},
	{
		eventId: 'EVT-TANG-0014', title: '汪伦邀游泾溪', category: '社会生活',
		oneLine: '传汪伦以「十里桃花、万家酒店」邀李白游泾县，临别赠诗。',
		background: '地方士绅慕李白名，设辞相邀；故事见于后世地志与笔记。',
		significance: '《赠汪伦》的通行本事，是李白与地方社交网络关系的典型传说。',
		startYear: 750, endYear: 750,
		startPrecision: TP_APPROX, endPrecision: TP_UNKNOWN,
		timeDescription: '约天宝中，无确年',
		evidenceStatus: EV_LEGEND, contentStatus: D,
		places: [
			{ tangName: '桃花潭', modern: '安徽宣城泾县一带', relationType: EPR_OCCURRED, timeText: '游宴处', locationPrecision: LP_POINT, plottable: true, note: '潭名可考，"十里桃花"为故事修辞，不宜当地理描述' },
			{ tangName: '泾县', modern: '安徽宣城泾县', relationType: EPR_RANGE, timeText: '活动范围', locationPrecision: LP_CITY, plottable: true, note: '' }
		],
		persons: [
			{ personKey: 'wanglun', name: '汪伦', role: 'direct', why: '传说主体；其人与诗题内证相关', evidenceLevel: EV_MULTI },
			{ personKey: 'libai', name: '李白', role: 'direct', why: '作诗者', evidenceLevel: EV_MULTI }
		],
		poems: [
			{ title: '赠汪伦', author: '李白', relationType: PER_RECORDS, timeText: '天宝中', timePrecision: TP_APPROX, note: '诗本文可信；邀游情节属后世传说，二者不可混标' }
		],
		claimIds: ['CLM-0014'], sourceIds: ['SRC-0009', 'SRC-0013'],
		alternativeView: '「汪伦其人」与「故事真伪」是两个层级的问题，界面须分别给标记。'
	},
	{
		eventId: 'EVT-TANG-0015', title: '颍阳会饮', category: '人物交游',
		oneLine: '李白与元丹丘、岑勋会饮于颍阳，传统说法认为《将进酒》作于此际。',
		background: '元丹丘时在颍阳山中营道馆，李白往来嵩颍之间。',
		significance: '把《将进酒》与一组具体人物、一处具体山地绑定，是系年争议最集中的节点之一。',
		startYear: 748, endYear: 752,
		startPrecision: TP_UNKNOWN, endPrecision: TP_UNKNOWN,
		timeDescription: '只能定为天宝年间；数据文件所用 748 为索引值，非结论',
		evidenceStatus: EV_DISPUTED, contentStatus: D,
		places: [
			{ tangName: '颍阳', modern: '河南登封—禹州一带', relationType: EPR_OCCURRED, timeText: '会饮地', locationPrecision: LP_CITY, plottable: true, note: '今地对应需按地志校订；「颍阳」与嵩阳、少室的位置易混' }
		],
		persons: [
			{ personKey: 'libai', name: '李白', role: 'direct', why: '作者', evidenceLevel: EV_MULTI },
			{ personKey: 'yuandanqiu', name: '元丹丘', role: 'direct', why: '诗中所主，同时为李白终身道友', evidenceLevel: EV_MULTI },
			{ personKey: 'cenxun', name: '岑勋', role: 'direct', why: '「岑夫子」指称之通说', evidenceLevel: EV_INFER }
		],
		poems: [
			{ title: '将进酒', author: '李白', relationType: PER_DURING, timeText: '系年待考', timePrecision: TP_UNKNOWN, note: '正面须显示「系年待考」' }
		],
		claimIds: ['CLM-0013', 'CLM-0029'], sourceIds: ['SRC-0009', 'SRC-0010', 'SRC-0017'],
		alternativeView: '《将进酒》系年分歧大，创作地点亦有不同意见。'
	},
	{
		eventId: 'EVT-TANG-0016', title: '竹溪六逸', category: '社会生活',
		oneLine: '开元中李白与孔巢父等隐居徂徕山竹溪，后世称「竹溪六逸」。',
		background: '山东士人隐居饮酒的风气，李白家于任城往来其间。',
		significance: '李白早年交游圈与隐逸姿态的标志性叙述。',
		startYear: 735, endYear: 736,
		startPrecision: TP_APPROX, endPrecision: TP_UNKNOWN,
		timeDescription: '约开元二十年至二十五年间，年序为推定',
		evidenceStatus: EV_MULTI, contentStatus: D,
		places: [
			{ tangName: '徂徕山', modern: '山东泰安东南', relationType: EPR_RANGE, timeText: '隐居期间', locationPrecision: LP_CITY, plottable: true, note: '山域范围可考（索引有徂徕山点位），竹溪具体居址不可考' },
			{ tangName: '任城', modern: '山东济宁任城区', relationType: EPR_RANGE, timeText: '家居往来', locationPrecision: LP_CITY, plottable: true, note: '' }
		],
		persons: [
			{ personKey: 'libai', name: '李白', role: 'direct', why: '通行名单所收', evidenceLevel: EV_MULTI },
			{ personKey: 'kongchaofu', name: '孔巢父', role: 'direct', why: '通行名单所收', evidenceLevel: EV_MULTI },
			{ personKey: 'hanzhun', name: '韩准', role: 'direct', why: '通行名单所收（《新唐书》作「韩允」，一名异写需校订）', evidenceLevel: EV_MULTI },
			{ personKey: 'peizheng', name: '裴政', role: 'direct', why: '《新唐书》所列六人之一；网页版交往事件的 persons 未收裴政，两边名单不一致，已列入校订表', evidenceLevel: EV_MULTI },
			{ personKey: 'taomian', name: '陶沔', role: 'direct', why: '通行名单所收', evidenceLevel: EV_MULTI },
			{ personKey: 'zhangshuming', name: '张叔明', role: 'direct', why: '通行名单所收', evidenceLevel: EV_MULTI }
		],
		poems: [],
		claimIds: ['CLM-0005'], sourceIds: ['SRC-0002', 'SRC-0009'],
		alternativeView: '「竹溪六逸」为后起组合名号，名单与年份诸家所列不完全一致。'
	},
	{
		eventId: 'EVT-TANG-0017', title: '杜甫寓居夔州作忆李诸诗', category: '文学创作',
		oneLine: '杜甫大历初寓夔州，屡作诗怀李白，多有其时已闻其死讯之说。',
		background: '杜甫晚年出蜀江陵、漂泊夔巫，以诗纪旧游与亡友。',
		significance: '李杜关系的最后文献层，也是「后世怀念」类关联的主要来源。',
		startYear: 766, endYear: 768,
		startPrecision: TP_APPROX, endPrecision: TP_APPROX,
		timeDescription: '大历元年前后，诗作先后顺序为推定',
		evidenceStatus: EV_MULTI, contentStatus: D,
		places: [
			{ tangName: '夔州', modern: '重庆奉节', relationType: EPR_OCCURRED, timeText: '寓居期间', locationPrecision: LP_CITY, plottable: false, note: '现地名索引未收「夔州」，故不落点位；需补地名对应后再开放定位' }
		],
		persons: [
			{ personKey: 'dufu', name: '杜甫', role: 'direct', why: '作者', evidenceLevel: EV_MULTI },
			{ personKey: 'libai', name: '李白', role: 'relevant', why: '被怀念对象，本人不在场', evidenceLevel: EV_MULTI }
		],
		poems: [
			{ title: '梦李白二首（其二）', author: '杜甫', relationType: PER_AFTER, timeText: '大历初', timePrecision: TP_APPROX, note: '怀念之作，不可当李白行迹依据' },
			{ title: '天末怀李白', author: '杜甫', relationType: PER_AFTER, timeText: '年代待考', timePrecision: TP_UNKNOWN, note: '寄怀之作' }
		],
		claimIds: [], sourceIds: ['SRC-0009'],
		alternativeView: '杜甫作忆李诸诗的确切年份与所据消息来源，诸家不一。'
	}
]

/** 空档案位（资料待补）：供事件页在无数据时给出可行动的空状态，而不是显示空白 */
export function unfilledEvent(): HistoricalEvent {
	return {
		eventId: '', title: '', category: '', oneLine: '', background: '', significance: '',
		startYear: 0, endYear: 0, startPrecision: TP_UNKNOWN, endPrecision: TP_UNKNOWN,
		timeDescription: '年代待考', evidenceStatus: '未考订', contentStatus: CS_UNFILLED,
		places: [], persons: [], poems: [], claimIds: [], sourceIds: [], alternativeView: ''
	}
}

/**
 * 人物参与档位短标：词汇表在本文件（EventPersonLink.role 就是这里定义的两种），
 * 页面别自己写「直接/相关」——将来加第三档时页面会静默显示成原始英文。
 */
export function eventPersonRoleLabel(role: string): string {
	if (role === 'direct') return '直接参与'
	if (role === 'relevant') return '仅相关'
	return '参与档位待考'
}

export function eventById(id: string): HistoricalEvent | null {
	for (let i = 0; i < HISTORICAL_EVENTS.length; i++) {
		if (HISTORICAL_EVENTS[i].eventId === id) return HISTORICAL_EVENTS[i]
	}
	return null
}

/** 人物参与反查：给 friends/person 页「参与的历史事件」用 */
export function eventsOfPersonKey(personKey: string): HistoricalEvent[] {
	const out: HistoricalEvent[] = []
	for (let i = 0; i < HISTORICAL_EVENTS.length; i++) {
		const ps = HISTORICAL_EVENTS[i].persons
		for (let j = 0; j < ps.length; j++) {
			if (ps[j].personKey === personKey) {
				out.push(HISTORICAL_EVENTS[i])
				break
			}
		}
	}
	return out
}

export function eventsInRange(yearFrom: number, yearTo: number): HistoricalEvent[] {
	const out: HistoricalEvent[] = []
	for (let i = 0; i < HISTORICAL_EVENTS.length; i++) {
		const e = HISTORICAL_EVENTS[i]
		const s = e.startYear > 0 ? e.startYear : e.endYear
		const t = e.endYear > 0 ? e.endYear : e.startYear
		if (s >= yearFrom && t <= yearTo) out.push(e)
	}
	return out
}

/** 关系类型 → 是否可当作「事件发生地」；用于校验器拒绝纪念地混用 */
export function isOccurredPlace(relationType: string): boolean {
	return relationType === EPR_OCCURRED
}

/** 纪念地（后世所建）永远不能当事件发生地，也不该用实线连到行程 */
export function isMemorialPlace(relationType: string): boolean {
	return relationType === EPR_MEMORIAL
}

/**
 * 地点反查事件：给舆图事件图层、地点详情用。
 * 只认「标准名」完全相等——异写请先经 libai_map_state.resolvePlace() 归一，
 * 本模块不反向依赖点位层，免得数据模块互相咬住。
 */
export function eventsAtPlace(canonicalName: string): HistoricalEvent[] {
	const out: HistoricalEvent[] = []
	if (canonicalName.length === 0) return out
	for (let i = 0; i < HISTORICAL_EVENTS.length; i++) {
		const ps = HISTORICAL_EVENTS[i].places
		for (let j = 0; j < ps.length; j++) {
			if (ps[j].tangName === canonicalName) {
				out.push(HISTORICAL_EVENTS[i])
				break
			}
		}
	}
	return out
}

/** 传主本人的伪 key：朋友圈 50 位友人不包含李白，见文件头「人物链接口径」 */
export const PERSON_SELF_KEY = 'libai'

export const LINK_TARGET_FRIEND = 'friend'
export const LINK_TARGET_SELF = 'self'
export const LINK_TARGET_NONE = 'none'

/** 人物名应该跳去哪：人物典藏卡 / 舆图场景 / 不可点 */
export function personLinkTarget(personKey: string): string {
	if (personKey.length === 0) return LINK_TARGET_NONE
	if (personKey === PERSON_SELF_KEY) return LINK_TARGET_SELF
	return LINK_TARGET_FRIEND
}

export const EVENT_PLACE_RELATIONS: string[] = [EPR_OCCURRED, EPR_VISITED, EPR_RANGE, EPR_CREATED, EPR_MEMORIAL]
export const POEM_EVENT_RELATIONS: string[] = [PER_RECORDS, PER_DURING, PER_AFTER, PER_BACKGROUND, PER_RESEARCH]
