// 大唐诗词馆（阶段 1.5）· 诗目总表与检索口径
//
// 为什么要这一层，而不直接把 FRIEND_POEMS 那 10 首铺到页面上：
// 页面一铺就只有 10 行，验收要求的「内容待补空态」根本触发不了，搜索也只搜得到 10 首。
// 项目里其实早就有诗目——事件表的 poems（带作者）、交往事件的 poems、人物档案的 poems、
// 场景纪事的 poems（带名句摘录）与 writings。本模块把这些**结构化字段**逐条扫出来，
// 去重成一张总表；一张都不手抄，手抄就会和数据漂开。
//
// 三层内容口径（页面上必须显示，不能只在代码里存在）：
// · full    全文：本集（FRIEND_POEMS）收了逐句正文，另有白话/英译可切；
// · excerpt 摘句：只在场景纪事里录了一段句子。**摘出来的不是全篇**，页面上必须写「摘录，非全篇」；
// · title   存目：只有题名和出处，正文一行都没有 → 这就是验收要的空态，卡片显示「内容待补」。
//
// 作者口径（最容易出错的一档）：
// · 只有两处数据自带作者字段：FRIEND_POEMS.author 与事件表 EventPoemLink.author。
//   这两处若给出不同的人名，直接判冲突，由门禁报错——不选一个「看起来对」的。
// · 人物档案的 poems 行**不能**当作者依据：杜甫那一行是杜甫写李白的诗，
//   孟浩然那一行却是李白写给孟浩然的诗，同一个字段两种归属。
//   交往事件的 poems 同理，字段里没有 author。
// · 所以其余条目的作者来自下面的编辑归位表；归不了的一律「作者待考」，
//   宁可少一个作者，不许把一个错名字挂到诗题上。
//
// 归位表是**编辑判断**，不是数据：每条都写了 why，等阶段 4 的校订表逐条确认。
// 未经确认的条目 contentStatus 只能是 资料待补 / 考订中，永不自称 已发布。

import { FRIEND_POEMS, FRIEND_INTERACTIONS, FRIEND_PROFILES } from './libai_friends_data'
import { HISTORICAL_EVENTS } from './libai_events'
import { LIBAI_TRAJECTORY } from './libai_trajectory_data'
import {
	TP_UNKNOWN, TP_RANGE,
	PENDING_PLACE_TEXT, PENDING_YEAR_TEXT,
	CS_UNFILLED, CS_PUBLISHED,
	poemCategory, POEM_CATEGORIES, POEM_THEMES, contentStatusLabel, evidenceMark,
	poemEventRelationLabel, timePrecisionLabel
} from './libai_schema'
import { annotationOf, poemId } from './libai_annotations'
import { claimsOfEntity, weakestLevel } from './libai_evidence'
import { poemMark, authorName, resolvePersonKey } from './libai_relations'

// ---------- 三层内容口径 ----------

export const TIER_FULL = 'full'
export const TIER_EXCERPT = 'excerpt'
export const TIER_TITLE_ONLY = 'title'

export function tierLabel(tier: string): string {
	if (tier === TIER_FULL) return '全文'
	if (tier === TIER_EXCERPT) return '摘句'
	return '存目'
}

/** 空态与卡片都要说的话：一屏只出现一种口径，读者才知道自己看到的是什么 */
export function tierNote(tier: string): string {
	if (tier === TIER_FULL) return '本文取自本项目诗词表，逐句排列，缺句不补。'
	if (tier === TIER_EXCERPT) return '这里只有场景纪事里摘录的一段，不是全篇，缺的部分标为「内容待补」。'
	return '这一条只有题名和出处，本文尚未校入，页面不给它编任何句子。'
}

/**
 * 英译只能整段读，不能逐句配对：本集的 contentEn 与 content 不成比例
 * （《将进酒》中文 12 行英文 11 行、《上李邕》4 对 8、《清平调三首》虽 11 对 11 却整体错位一行）。
 * 按行号硬配会把上一句的译文挂到下一句原文底下，这种错比没有译文更糟。
 */
export const TRANS_BLOCK_NOTE = '英译是本集另存的一段，行数与中文不一一对应（有的按半句拆行，有的用「…」略过），所以整段读，不逐句配对。'

// ---------- 出处 ----------

export const SRC_ANTHOLOGY = 'anthology'
export const SRC_EVENT = 'event'
export const SRC_INTERACTION = 'interaction'
export const SRC_PROFILE = 'profile'
export const SRC_SCENE = 'scene'

export function sourceKindLabel(kind: string): string {
	if (kind === SRC_ANTHOLOGY) return '本集（收全文）'
	if (kind === SRC_EVENT) return '历史事件表'
	if (kind === SRC_INTERACTION) return '交往事件'
	if (kind === SRC_PROFILE) return '人物档案诗作行'
	if (kind === SRC_SCENE) return '场景纪事'
	return '出处'
}

export interface PoemSourceRef {
	kind: string
	/** 回写得去的引用：本集=诗题 / 事件=EVT 号 / 交往=下标 / 档案=key / 场景=场景 id */
	ref: string
	label: string
	/** 该出处自带的摘录句（只有场景纪事有） */
	line: string
	/** 该出处自带的说明（事件表的诗—事关系、交往事件的备注） */
	detail: string
}

// ---------- 编辑归位表 ----------

export interface PoemEditRow {
	/** 归位后的显示题名 */
	title: string
	/** 有档案的作者填 key；无档案填 authorText；两者都空＝作者待考 */
	author: string
	authorText: string
	/** 诗 / 赋 / 文 / 书 */
	form: string
	/** POEM_CATEGORIES 的 key，归不进填 uncategorized */
	category: string
	/** POEM_THEMES 之一，没有填空串 */
	theme: string
	/** 为什么这么归——校订表要看这一栏，空着等于没写 */
	why: string
	/** 异文、存疑、组诗与分首的关系等；没有填空串 */
	note: string
}

const L = 'libai'
const D = 'dufu'
const U = 'uncategorized'

/** 每条对应总表里一个题名；why 一句到两句，写的是「凭什么这么归」 */
export const POEM_EDIT_ROWS: PoemEditRow[] = [
	{ title: '黄鹤楼送孟浩然之广陵', author: '', authorText: '', form: '诗', category: 'parting', theme: '',
		why: '题面即送别事，与事件表所载同场之作相合', note: '' },
	{ title: '将进酒', author: '', authorText: '', form: '诗', category: U, theme: '饮酒',
		why: '乐府劝酒之作，五类题材都套不上，留待归类', note: '系年分歧见注记层 poem:将进酒' },
	{ title: '赠汪伦', author: '', authorText: '', form: '诗', category: 'parting', theme: '',
		why: '留别之作，地名内证（桃花潭）在诗句里', note: '' },
	{ title: '闻王昌龄左迁龙标遥有此寄', author: '', authorText: '', form: '诗', category: 'nostalgia', theme: '',
		why: '闻友人贬谪后寄怀，属怀人而非当面赠别', note: '' },
	{ title: '清平调三首', author: '', authorText: '', form: '诗', category: U, theme: '爱情',
		why: '宫廷应制咏牡丹与妃子，山水/送别/思乡/边塞/咏史皆不合', note: '场景另录其三首分首，见「清平调·其一～其三」' },
	{ title: '赠孟浩然', author: '', authorText: '', form: '诗', category: 'nostalgia', theme: '',
		why: '「吾爱孟夫子」为remote仰慕之作，非送别现场', note: '' },
	{ title: '上李邕', author: '', authorText: '', form: '诗', category: U, theme: '哲理',
		why: '干谒自述之作，题材不在五类内', note: '' },
	{ title: '宣州谢朓楼饯别校书叔云', author: '', authorText: '', form: '诗', category: 'parting', theme: '饮酒',
		why: '题面「饯别」即送别', note: '' },
	{ title: '春日忆李白', author: '', authorText: '', form: '诗', category: 'nostalgia', theme: '',
		why: '题面「忆」，作者由本集字段给出', note: '' },
	{ title: '梦李白二首', author: '', authorText: '', form: '诗', category: 'nostalgia', theme: '',
		why: '因梦怀人', note: '场景另录「梦李白二首（其二）」' },
	{ title: '春望', author: '', authorText: '', form: '诗', category: U, theme: '社会现实',
		why: '陷贼中望长安，属乱纪写实；作者取自事件表', note: '本项目只记题名，不录本文' },
	{ title: '北征', author: '', authorText: '', form: '诗', category: U, theme: '社会现实',
		why: '纪行长篇叙事，五类题材不合', note: '本项目只记题名' },
	{ title: '早发白帝城', author: '', authorText: '', form: '诗', category: 'landscape', theme: '',
		why: '遇赦东归的江行写景', note: '' },
	{ title: '永王东巡歌十一首', author: '', authorText: '', form: '诗', category: 'history', theme: '',
		why: '幕中纪时事之作', note: '场景另录「永王东巡歌（其十一）」单首' },
	{ title: '对酒忆贺监二首', author: '', authorText: '', form: '诗', category: 'nostalgia', theme: '饮酒',
		why: '闻贺知章卒后追忆', note: '' },
	{ title: '赠李白', author: '', authorText: '', form: '诗', category: 'parting', theme: '',
		why: '赠答之作，作者取自事件表', note: '' },
	{ title: '鲁郡东石门送杜二甫', author: '', authorText: '', form: '诗', category: 'parting', theme: '',
		why: '题面「送」，且为李杜末次相见的内证', note: '' },
	{ title: '梦李白二首（其二）', author: '', authorText: '', form: '诗', category: 'nostalgia', theme: '',
		why: '组诗分首，仍属怀人', note: '与「梦李白二首」同组，两条并列不合并——本页不替读者决定组诗怎么拆' },
	{ title: '天末怀李白', author: '', authorText: '', form: '诗', category: 'nostalgia', theme: '',
		why: '题面「怀」', note: '' },
	{ title: '大鹏遇希有鸟赋', author: L, authorText: '', form: '赋', category: U, theme: '',
		why: '赋体，不入口诗歌题材五类；场景叙述以李白为主语', note: '本项目未收正文' },
	{ title: '宫中行乐词', author: L, authorText: '', form: '诗', category: U, theme: '',
		why: '宫廷乐词，五类不合', note: '' },
	{ title: '与李十二白同寻范十隐居', author: D, authorText: '', form: '诗', category: 'landscape', theme: '',
		why: '题中「十二白」即李白，本人不可能自称「与李白同寻」，故作杜甫诗', note: '' },
	{ title: '春日归山寄孟浩然', author: L, authorText: '', form: '诗', category: 'landscape', theme: '',
		why: '归山之作，孟浩然档案诗作行所录', note: '' },
	{ title: '秋猎孟诸夜归置酒单父东楼观妓', author: L, authorText: '', form: '诗', category: U, theme: '',
		why: '游猎纪事，非边塞战事，故不入边塞军旅', note: '' },
	{ title: '重忆一首', author: L, authorText: '', form: '诗', category: 'nostalgia', theme: '',
		why: '题面「重忆」，承对酒忆贺监之作', note: '' },
	{ title: '送李白之山东', author: '', authorText: '', form: '诗', category: 'parting', theme: '',
		why: '题面「送」，但作者字段缺失；岑参档案所记，未能在其集确指，作者待考', note: '校订项：归属需查证后回填' },
	{ title: '登金陵凤凰台', author: L, authorText: '', form: '诗', category: 'history', theme: '',
		why: '金陵怀古，吴宫晋代皆往事', note: '' },
	{ title: '玉真仙人词', author: L, authorText: '', form: '诗', category: U, theme: '',
		why: '仙道题材，五类不合', note: '' },
	{ title: '玉真公主别馆苦雨赠卫尉张卿二首', author: L, authorText: '', form: '诗', category: 'parting', theme: '',
		why: '题面「赠」', note: '' },
	{ title: '月夜独酌寄崔宗之', author: '', authorText: '', form: '诗', category: 'nostalgia', theme: '饮酒',
		why: '题面「寄」，题材可归怀人；然档案行无作者字段，集中未能确指此题，作者待考', note: '校订项：题名与归属需查证' },
	{ title: '西岳云台歌送丹丘子', author: L, authorText: '', form: '诗', category: 'landscape', theme: '',
		why: '华山云台写景，兼送丹丘子；取写景为主', note: '' },
	{ title: '元丹丘歌', author: L, authorText: '', form: '诗', category: 'landscape', theme: '',
		why: '丹丘子题材的一组，均属隐逸山水', note: '' },
	{ title: '颍阳别元丹丘之淮阳', author: L, authorText: '', form: '诗', category: 'parting', theme: '',
		why: '题面「别」', note: '' },
	{ title: '赠裴十四', author: '', authorText: '', form: '诗', category: 'parting', theme: '',
		why: '题面「赠」；惟集中此题未能确指，作者待考', note: '校订项：归属需查证' },
	{ title: '送韩准裴政孔巢父还山', author: L, authorText: '', form: '诗', category: 'parting', theme: '',
		why: '题面「送…还山」', note: '' },
	{ title: '陪族叔刑部侍郎晔及中书贾舍人至游洞庭五首', author: L, authorText: '', form: '诗', category: 'landscape', theme: '',
		why: '洞庭纪游写景', note: '' },
	{ title: '送魏万之京', author: '', authorText: '', form: '诗', category: 'parting', theme: '',
		why: '题面「送」；此题通行本多归李颀，魏万档案行未署作者，本项目不替他认账', note: '校订项：李白／李颀归属需定' },
	{ title: '与韩荆州书', author: L, authorText: '', form: '文', category: U, theme: '',
		why: '干谒书（骈文），不是诗，故不入口诗题材五类', note: '本项目未收正文' },
	{ title: '赠崔侍御', author: '', authorText: '', form: '诗', category: 'parting', theme: '',
		why: '题面「赠」；作者字段缺失且集中未能确指，作者待考', note: '校订项：归属需查证' },
	{ title: '寄上吴王三首', author: L, authorText: '', form: '诗', category: U, theme: '',
		why: '幕府投寄之作，五类不合', note: '' },
	{ title: '自梁园至敬亭山见会公谈陵阳山水兼期同游因有此赠', author: L, authorText: '', form: '诗', category: 'parting', theme: '',
		why: '题末「因有此赠」即赠答', note: '' },
	{ title: '寄东鲁二稚子', author: L, authorText: '', form: '诗', category: 'nostalgia', theme: '',
		why: '寄家室，思乡怀人', note: '' },
	{ title: '江夏别宋之悌', author: L, authorText: '', form: '诗', category: 'parting', theme: '',
		why: '题面「别」', note: '' },
	{ title: '巴陵赠贾舍人', author: L, authorText: '', form: '诗', category: 'parting', theme: '',
		why: '题面「赠」', note: '' },
	{ title: '送裴十八图南归嵩山二首', author: L, authorText: '', form: '诗', category: 'parting', theme: '',
		why: '题面「送…归」', note: '' },
	{ title: '金陵城西楼月下吟', author: L, authorText: '', form: '诗', category: 'history', theme: '',
		why: '金陵月下怀谢朓，属怀古', note: '' },
	{ title: '东山吟', author: L, authorText: '', form: '诗', category: 'history', theme: '',
		why: '咏谢安东山往事', note: '' },
	{ title: '谢公亭', author: L, authorText: '', form: '诗', category: 'history', theme: '',
		why: '亭名怀古', note: '' },
	{ title: '江上吟', author: '', authorText: '', form: '诗', category: U, theme: '',
		why: '乐府旧题咏功名，五类不合；作者字段缺失，待考', note: '校订项：归属需查证' },
	{ title: '笑歌行', author: '', authorText: '', form: '诗', category: U, theme: '',
		why: '乐府咏怀，五类不合；作者字段缺失，待考', note: '校订项：归属需查证' },
	{ title: '赠张相镐（其二）', author: L, authorText: '', form: '诗', category: 'parting', theme: '',
		why: '投赠之作；场景纪事引「十五观奇书」为李白自述', note: '' },
	{ title: '长短经（赵蕤著）', author: '', authorText: '赵蕤', form: '书', category: U, theme: '',
		why: '书名自带「赵蕤著」，且它是赵蕤的纵横书，不是诗；本表按 readings 记一条，免得读者以为李白有以此命名的诗', note: '校订项：是否该出现在诗词馆里' },
	{ title: '访戴天山道士不遇', author: L, authorText: '', form: '诗', category: 'landscape', theme: '',
		why: '山中访道写景', note: '' },
	{ title: '峨眉山月歌', author: L, authorText: '', form: '诗', category: 'landscape', theme: '',
		why: '江行月色写景，兼怀友人', note: '' },
	{ title: '渡荆门送别', author: L, authorText: '', form: '诗', category: 'nostalgia', theme: '',
		why: '题虽「送别」，所送为故乡水，末句「仍怜故乡水」是思乡', note: '归思乡还是山水可再校' },
	{ title: '安陆白兆山桃花岩寄刘侍御绾', author: L, authorText: '', form: '诗', category: 'landscape', theme: '',
		why: '白兆山岩居写景', note: '' },
	{ title: '行路难（其一）', author: L, authorText: '', form: '诗', category: U, theme: '哲理',
		why: '乐府抒怀，五类不合', note: '' },
	{ title: '题元丹丘山居', author: L, authorText: '', form: '诗', category: 'landscape', theme: '',
		why: '题咏山居', note: '' },
	{ title: '梁园吟', author: L, authorText: '', form: '诗', category: 'history', theme: '饮酒',
		why: '梁园访古，「访古始及平台」', note: '' },
	{ title: '蜀道难', author: L, authorText: '', form: '诗', category: U, theme: '',
		why: '乐府旧题咏蜀道险阻，归山水还是咏史诸说不一，留待归类', note: '' },
	{ title: '南陵别儿童入京', author: L, authorText: '', form: '诗', category: 'parting', theme: '',
		why: '题面「别儿童」', note: '' },
	{ title: '清平调·其一', author: L, authorText: '', form: '诗', category: U, theme: '爱情',
		why: '宫廷咏牡丹，五类不合', note: '与「清平调三首」同组' },
	{ title: '清平调·其二', author: L, authorText: '', form: '诗', category: U, theme: '爱情',
		why: '同上', note: '与「清平调三首」同组' },
	{ title: '清平调·其三', author: L, authorText: '', form: '诗', category: U, theme: '爱情',
		why: '同上', note: '与「清平调三首」同组' },
	{ title: '行路难（其二）', author: L, authorText: '', form: '诗', category: U, theme: '哲理',
		why: '乐府抒怀，五类不合', note: '' },
	{ title: '灞陵行送别', author: L, authorText: '', form: '诗', category: 'parting', theme: '',
		why: '题面「送别」', note: '' },
	{ title: '遣怀', author: '', authorText: '', form: '诗', category: U, theme: '',
		why: '场景纪事把此题系在梁宋同游下，但摘录句「忆昔与李白，相逢梁宋间」把李白当对方写，作者待考', note: '校订项：场景数据的诗题归属疑有误' },
	{ title: '沙丘城下寄杜甫', author: L, authorText: '', form: '诗', category: 'nostalgia', theme: '',
		why: '题面「寄杜甫」，怀人', note: '' },
	{ title: '独坐敬亭山', author: L, authorText: '', form: '诗', category: 'landscape', theme: '',
		why: '敬亭山写景', note: '' },
	{ title: '北风行', author: L, authorText: '', form: '诗', category: 'frontier', theme: '社会现实',
		why: '幽州北风、思妇战骨，属边塞一系', note: '' },
	{ title: '古风·其十九', author: L, authorText: '', form: '诗', category: U, theme: '社会现实',
		why: '伤乱之作，五类题材不合', note: '' },
	{ title: '永王东巡歌（其十一）', author: L, authorText: '', form: '诗', category: 'history', theme: '',
		why: '幕中纪时事', note: '与「永王东巡歌十一首」同组' },
	{ title: '万愤词投魏郎中', author: L, authorText: '', form: '文', category: U, theme: '社会现实',
		why: '狱中所作骈文（词体），不是诗', note: '' },
	{ title: '临路歌', author: L, authorText: '', form: '诗', category: U, theme: '',
		why: '临终歌怀，五类不合', note: '异文题名「临终歌」并存，见 POEM_TITLE_MERGES' }
]

export interface PoemTitleMerge {
	alias: string
	canonical: string
	why: string
}

/**
 * 同一首诗的两个题名——只归并**确证同篇**的：
 * 临路歌 / 临终歌 首句全同（「大鹏飞兮振八裔，中天摧兮力不济」），属集本异文；
 * 组诗与分首（清平调、梦李白、永王东巡歌、行路难）**不归并**，
 * 那是替读者决定组诗怎么拆，本项目没有校勘记支撑这种拆法。
 */
export const POEM_TITLE_MERGES: PoemTitleMerge[] = [
	{ alias: '临终歌', canonical: '临路歌', why: '两处摘录首句全同（大鹏飞兮振八裔），属集本异文题名，不是两首诗' }
]

// ---------- 扫描 ----------

interface PoemMention {
	title: string
	kind: string
	ref: string
	label: string
	line: string
	/** 数据自带的作者 key；只有本集与事件表两处有，其余一律空串 */
	authorKey: string
	/** 数据自带的作者显示名（本集 = authorName(key)，事件表 = 原文人名） */
	authorShown: string
	/** 事件表自带的创作时间文字 */
	timeText: string
	/** 本集自带：逐句正文、创作地点、同场人物、背景本事 */
	textLines: string[]
	place: string
	persons: string[]
	background: string
	/** 事件表自带的诗—事关系（records / during / …） */
	eventRelation: string
	/** 事件表对这条关联的一句说明 */
	eventNote: string
}

const _MENTIONS: PoemMention[] = []

// 传对象不传十三个位置参数：位置参数写漏一个，后面全体错位，
// 而 TS 在 string / string[] 混排时未必拦得住——本集那一版就这么错位过。
function pushMention(m: PoemMention): void {
	if (m.title.length === 0) return
	_MENTIONS.push(m)
}

function scanAll(): void {
	if (_MENTIONS.length > 0) return

	// 1 本集：唯一给出逐句正文的一档
	const keys = Object.keys(FRIEND_POEMS)
	for (let i = 0; i < keys.length; i++) {
		const rec = FRIEND_POEMS[keys[i]]
		if (!rec) continue
		pushMention({
			title: keys[i], kind: SRC_ANTHOLOGY, ref: keys[i], label: sourceKindLabel(SRC_ANTHOLOGY),
			line: '', authorKey: rec.author, authorShown: authorName(rec.author), timeText: '',
			textLines: rec.content, place: rec.place, persons: rec.persons, background: rec.background,
			eventRelation: '', eventNote: ''
		})
	}

	// 2 事件表：poems 行自带 author 与 timeText，是本集之外唯一可认作者的出处
	for (let e = 0; e < HISTORICAL_EVENTS.length; e++) {
		const ev = HISTORICAL_EVENTS[e]
		for (let p = 0; p < ev.poems.length; p++) {
			const pl = ev.poems[p]
			pushMention({
				title: pl.title, kind: SRC_EVENT, ref: ev.eventId,
				label: ev.eventId + ' · ' + ev.title,
				line: '', authorKey: personKeyOfName(pl.author), authorShown: pl.author,
				timeText: pl.timeText, textLines: [], place: '', persons: [], background: '',
				eventRelation: pl.relationType, eventNote: pl.note
			})
		}
	}

	// 3 交往事件：字段里没有 author，作者一律不从这里取
	for (let i = 0; i < FRIEND_INTERACTIONS.length; i++) {
		const it = FRIEND_INTERACTIONS[i]
		for (let p = 0; p < it.poems.length; p++) {
			pushMention({
				title: it.poems[p], kind: SRC_INTERACTION, ref: '' + i,
				label: '交往事件「' + it.titleZh + '」',
				line: '', authorKey: '', authorShown: '', timeText: '',
				textLines: [], place: '', persons: it.persons, background: '',
				eventRelation: '', eventNote: ''
			})
		}
	}

	// 4 人物档案诗作行：同上，作者不能从这一档取（见文件头）
	for (let i = 0; i < FRIEND_PROFILES.length; i++) {
		const pf = FRIEND_PROFILES[i]
		for (let p = 0; p < pf.poems.length; p++) {
			pushMention({
				title: pf.poems[p], kind: SRC_PROFILE, ref: pf.key, label: pf.zh + ' 的档案诗作行',
				line: '', authorKey: '', authorShown: '', timeText: '',
				textLines: [], place: '', persons: [pf.key], background: '',
				eventRelation: '', eventNote: ''
			})
		}
	}

	// 5 场景纪事：唯一带摘录句（line）的一档
	for (let s = 0; s < LIBAI_TRAJECTORY.length; s++) {
		const stage = LIBAI_TRAJECTORY[s]
		for (let c = 0; c < stage.scenes.length; c++) {
			const sc = stage.scenes[c]
			const sceneLabel = sc.id + ' · ' + sc.name + '（' + sc.year + '）'
			const eps = sc.episodes
			if (!eps) continue
			for (let ep = 0; ep < eps.length; ep++) {
				const epi = eps[ep]
				const epiPoems = epi.poems
				if (!!epiPoems) {
					for (let q = 0; q < epiPoems.length; q++) {
						const pm = epiPoems[q]
						pushMention({
							title: pm.title, kind: SRC_SCENE, ref: sc.id,
							label: sceneLabel + ' · 纪事「' + epi.title + '」',
							line: !!pm.line ? pm.line : '', authorKey: '', authorShown: '', timeText: sc.year,
							textLines: [], place: '', persons: [], background: '', eventRelation: '', eventNote: ''
						})
					}
				}
				const epiWritings = epi.writings
				if (!!epiWritings) {
					for (let q = 0; q < epiWritings.length; q++) {
						const wr = epiWritings[q]
						pushMention({
							title: wr.title, kind: SRC_SCENE, ref: sc.id,
							label: sceneLabel + ' · 著述「' + epi.title + '」',
							line: !!wr.line ? wr.line : '', authorKey: '', authorShown: '', timeText: sc.year,
							textLines: [], place: '', persons: [], background: '', eventRelation: '', eventNote: ''
						})
					}
				}
			}
		}
	}
}

function canonicalTitle(raw: string): string {
	for (let i = 0; i < POEM_TITLE_MERGES.length; i++) {
		if (POEM_TITLE_MERGES[i].alias === raw) return POEM_TITLE_MERGES[i].canonical
	}
	return raw
}

/**
 * 事件表把作者写成中文人名（'李白' / '杜甫'），本集写的是 key。
 * 两种写法进同一张表必须先统一成 key，否则「按作者筛」会把同一个人拆成两个桶。
 * 查不到档案的人名返回空串——宁可不挂链接，不许挂到错的人身上。
 */
export function personKeyOfName(name: string): string {
	if (name === '李白') return L
	for (let i = 0; i < FRIEND_PROFILES.length; i++) {
		if (FRIEND_PROFILES[i].zh === name) return FRIEND_PROFILES[i].key
	}
	return ''
}

function editRowOf(title: string): PoemEditRow | null {
	for (let i = 0; i < POEM_EDIT_ROWS.length; i++) {
		if (POEM_EDIT_ROWS[i].title === title) return POEM_EDIT_ROWS[i]
	}
	return null
}

// ---------- 总表行 ----------

export interface PoemConflict {
	title: string
	detail: string
}

export interface PoemRow {
	title: string
	form: string
	authorKey: string
	authorShown: string
	/** 作者是数据给的（本集/事件表）还是编辑归位给的，页面上要分开说 */
	authorFrom: string
	categoryKey: string
	categoryZh: string
	categoryInk: string
	categoryFigure: string
	theme: string
	tier: string
	tierNote: string
	no: string
	yearShown: string
	yearPrecisionShown: string
	placeShown: string
	statusShown: string
	evidenceShown: string
	evidenceInk: string
	evidenceFigure: string
	evidenceNote: string
	contentStatus: string
	firstLine: string
	lineCount: number
	lines: string[]
	linesEn: string[]
	background: string
	sources: PoemSourceRef[]
	relatedNames: string[]
	/** 与 relatedNames 同序的人物 key；只收有档案的人，页面可直接跳人物页 */
	relatedKeys: string[]
	mergedTitles: string[]
	note: string
	why: string
	/** 出处自带的时间文字（事件表的 timeText / 场景的年份），只在正文系年待考时作旁证显示，不当系年用 */
	timeContext: string
	/** 排序用：取界面真显示出来的年，给不出的 9999 沉底，不插进早年中间 */
	sortYear: number
}

let _CATALOG: PoemRow[] = []
let _CONFLICTS: PoemConflict[] = []
let _UNEDITED: string[] = []

const AUTHOR_DATA = 'data'
const AUTHOR_EDIT = 'edit'
const AUTHOR_NONE = 'none'
/** 界面上一律显示这五个字；门禁与统计都按它比对，别处不许再手写一个变体 */
export const AUTHOR_UNKNOWN = '作者待考'

export function authorFromLabel(from: string): string {
	if (from === AUTHOR_DATA) return '作者取自项目数据字段'
	if (from === AUTHOR_EDIT) return '作者为编辑归位，待校订确认'
	return '作者待考：数据里没有作者字段，编辑表也未能确指'
}

/**
 * 排序年 = 界面显示出来的年。给不出来的一律 9999，沉到列表末尾。
 * 9999 不是「公元 9999 年」，只是「无年代桶」，所以页面从不显示这个数，只用于比较。
 */
function impliedSortYear(precision: string, year: number, yearMin: number, yearMax: number): number {
	if (precision === TP_UNKNOWN) return 9999
	if (precision === TP_RANGE) return yearMin > 0 ? yearMin : (year > 0 ? year : 9999)
	if (year > 0) return year
	if (yearMin > 0) return yearMin
	return 9999
}

/** 摘录句里出现了「李白」三字，而归位作者又写成李白——这是自我矛盾，必须显形 */
function thirdPersonLiBai(line: string): boolean {
	if (line.indexOf('李白') < 0) return false
	return line.indexOf('与李白') >= 0 || line.indexOf('忆李白') >= 0 || line.indexOf('寄李白') >= 0 || line.indexOf('赠李白') >= 0
}

function dropBlank(list: string[]): string[] {
	const out: string[] = []
	for (let i = 0; i < list.length; i++) {
		const t = trimSpaces(list[i])
		if (t.length > 0) out.push(t)
	}
	return out
}

function splitLines(text: string): string[] {
	const out: string[] = []
	let buf = ''
	for (let i = 0; i < text.length; i++) {
		const ch = text.charAt(i)
		buf = buf + ch
		if (ch === '。' || ch === '！' || ch === '？') {
			const t = trimSpaces(buf)
			if (t.length > 0) out.push(t)
			buf = ''
		}
	}
	const tail = trimSpaces(buf)
	if (tail.length > 0) out.push(tail)
	return out
}

function trimSpaces(s: string): string {
	let a = 0
	let b = s.length
	while (a < b && (s.charAt(a) === ' ' || s.charAt(a) === '\n' || s.charAt(a) === '\r' || s.charAt(a) === '\t')) a++
	while (b > a && (s.charAt(b - 1) === ' ' || s.charAt(b - 1) === '\n' || s.charAt(b - 1) === '\r' || s.charAt(b - 1) === '\t')) b--
	let out = ''
	for (let i = a; i < b; i++) out = out + s.charAt(i)
	return out
}

function collectGroup(titles: string[]): PoemMention[] {
	const out: PoemMention[] = []
	for (let i = 0; i < _MENTIONS.length; i++) {
		const m = _MENTIONS[i]
		if (titles.indexOf(m.title) >= 0) out.push(m)
	}
	return out
}

function buildRow(title: string, group: PoemMention[]): PoemRow {
	const edit = editRowOf(title)
	const mark = poemMark(title)
	const ann = annotationOf(poemId(title))
	const claims = claimsOfEntity(poemId(title))

	// 作者：数据字段优先；两处数据给了不同人名就记冲突，显示仍用第一个出现的
	let dataAuthorKey = ''
	let dataAuthorShown = ''
	for (let i = 0; i < group.length; i++) {
		if (group[i].authorKey.length > 0 && dataAuthorKey.length === 0) {
			dataAuthorKey = group[i].authorKey
			dataAuthorShown = group[i].authorShown
		}
	}
	let authorKey = ''
	let authorShown = ''
	let authorFrom = AUTHOR_NONE
	if (dataAuthorKey.length > 0 || dataAuthorShown.length > 0) {
		authorKey = dataAuthorKey
		// 事件表写的是人名原文，档案里没有这个人时 authorName 也换不出中文名，所以显示一律用原文
		authorShown = dataAuthorShown
		authorFrom = AUTHOR_DATA
	} else if (edit != null && (edit.author.length > 0 || edit.authorText.length > 0)) {
		authorKey = edit.author
		authorShown = edit.author.length > 0 ? authorName(edit.author) : edit.authorText
		authorFrom = AUTHOR_EDIT
	} else {
		authorShown = AUTHOR_UNKNOWN
	}

	// 内容三层
	let tier = TIER_TITLE_ONLY
	let lines: string[] = []
	let linesEn: string[] = []
	let place = ''
	let background = ''
	const persons: string[] = []
	for (let i = 0; i < group.length; i++) {
		const m = group[i]
		if (m.textLines.length > 0 && lines.length === 0) {
			// 本集用空串当分首分隔符（《清平调三首》），逐句阅读不能给分隔符编号
			lines = dropBlank(m.textLines)
			place = m.place
			background = m.background
		}
		for (let q = 0; q < m.persons.length; q++) {
			if (persons.indexOf(m.persons[q]) < 0) persons.push(m.persons[q])
		}
	}
	if (lines.length > 0) {
		tier = TIER_FULL
		const rec = FRIEND_POEMS[title]
		if (!!rec) linesEn = dropBlank(rec.contentEn)
	} else {
		for (let i = 0; i < group.length; i++) {
			if (group[i].line.length > 0) {
				lines = splitLines(group[i].line)
				tier = TIER_EXCERPT
				break
			}
		}
	}

	const categoryKey = edit != null ? edit.category : U
	const style = poemCategory(categoryKey)
	const yearShown = mark.yearShown === '年代待考' ? PENDING_YEAR_TEXT : mark.yearShown

	// 证据等级：有史料条目取其中最弱的一档，没有就退回注记层
	const level = claims.length > 0 ? weakestLevel(claims) : ann.evidenceLevel
	const ev = evidenceMark(level)

	// 出处与关联人：合并组内每条提及，按 kind 顺序去重
	const sources: PoemSourceRef[] = []
	for (let i = 0; i < group.length; i++) {
		const m = group[i]
		let dup = false
		for (let q = 0; q < sources.length; q++) {
			if (sources[q].kind === m.kind && sources[q].ref === m.ref) dup = true
		}
		if (dup) continue
		let detail = m.eventNote
		if (m.eventRelation.length > 0) {
			const rel = poemEventRelationLabel(m.eventRelation)
			detail = detail.length > 0 ? (rel + '：' + detail) : rel
		}
		sources.push({ kind: m.kind, ref: m.ref, label: m.label, line: m.line, detail: detail })
	}
	// 关联人物：只列对方（李白是抒情主体，不算自己的「关联人物」），
	// 且 key 必须查得到档案——查不到的宁可不给链接，免得点进一个空白人物页。
	const relatedNames: string[] = []
	const relatedKeys: string[] = []
	for (let i = 0; i < persons.length; i++) {
		const k = resolvePersonKey(persons[i])
		if (k === L) continue
		const nm = authorName(k)
		if (nm === k) continue
		if (relatedKeys.indexOf(k) < 0) {
			relatedKeys.push(k)
			relatedNames.push(nm)
		}
	}

	const mergedTitles: string[] = []
	for (let i = 0; i < POEM_TITLE_MERGES.length; i++) {
		if (POEM_TITLE_MERGES[i].canonical === title) mergedTitles.push(POEM_TITLE_MERGES[i].alias)
	}

	let status = contentStatusLabel(ann.contentStatus)
	if (tier !== TIER_FULL && ann.contentStatus !== CS_PUBLISHED) status = contentStatusLabel(CS_UNFILLED)
	// 排序年只认「界面上真显示出来的那个年」：注记里存了索引年但精度是 待考 的（将进酒 748、上李邕 730），
	// 显示写「系年待考」却按索引年插进早年中间，读者看到的就是凭空多出来的顺序。
	const sortYear = impliedSortYear(ann.timePrecision, ann.year, ann.yearMin, ann.yearMax)

	return {
		title: title,
		form: edit != null ? edit.form : '诗',
		authorKey: authorKey,
		authorShown: authorShown,
		authorFrom: authorFrom,
		categoryKey: categoryKey,
		categoryZh: style.zh,
		categoryInk: style.ink,
		categoryFigure: style.figure,
		theme: edit != null ? edit.theme : '',
		tier: tier,
		tierNote: tierNote(tier),
		no: mark.no,
		yearShown: yearShown,
		yearPrecisionShown: timePrecisionLabel(ann.timePrecision),
		placeShown: place.length > 0 ? place : PENDING_PLACE_TEXT,
		statusShown: status,
		evidenceShown: ev.label,
		evidenceInk: ev.ink,
		evidenceFigure: ev.figure,
		evidenceNote: ev.note,
		contentStatus: tier === TIER_FULL ? ann.contentStatus : CS_UNFILLED,
		firstLine: lines.length > 0 ? lines[0] : '',
		lineCount: lines.length,
		lines: lines,
		linesEn: linesEn,
		background: background,
		sources: sources,
		relatedNames: relatedNames,
		relatedKeys: relatedKeys,
		mergedTitles: mergedTitles,
		note: edit != null ? edit.note : '',
		why: edit != null ? edit.why : '',
		timeContext: timeContextOf(group),
		sortYear: sortYear
	}
}

/**
 * 出处自带的时间：事件表的 timeText 优先（它写的是「创作于何时」），其次场景年份。
 * 同一首诗在两个场景里年份不同，就并列显示，不挑一个——挑了就是在替学界做决定。
 */
function timeContextOf(group: PoemMention[]): string {
	const ev: string[] = []
	const other: string[] = []
	for (let i = 0; i < group.length; i++) {
		const t = group[i].timeText
		if (t.length === 0) continue
		const bucket = group[i].kind === SRC_EVENT ? ev : other
		if (bucket.indexOf(t) < 0) bucket.push(t)
	}
	const all = ev.concat(other)
	if (all.length === 0) return ''
	if (all.length > 3) return all.slice(0, 3).join(' / ') + ' 等 ' + all.length.toString() + ' 处'
	return all.join(' / ')
}

function buildCatalog(): void {
	if (_CATALOG.length > 0) return
	scanAll()
	// 题名 → 归并后的组（含异文别名）
	const groups: string[][] = []
	const titles: string[] = []
	for (let i = 0; i < _MENTIONS.length; i++) {
		const canon = canonicalTitle(_MENTIONS[i].title)
		if (titles.indexOf(canon) < 0) {
			titles.push(canon)
			groups.push([canon])
		}
		const g = titles.indexOf(canon)
		const raw = _MENTIONS[i].title
		if (groups[g].indexOf(raw) < 0) groups[g].push(raw)
	}
	for (let i = 0; i < titles.length; i++) {
		const title = titles[i]
		const group = collectGroup(groups[i])
		const row = buildRow(title, group)
		_CATALOG.push(row)
		if (editRowOf(title) == null) _UNEDITED.push(title)
		// 作者冲突：两处数据字段自己打架，取到的与出现的另一个不同就记一条
		const names: string[] = []
		for (let q = 0; q < group.length; q++) {
			const shown = group[q].authorShown
			if (shown.length > 0 && names.indexOf(shown) < 0) names.push(shown)
		}
		if (names.length > 1) {
			_CONFLICTS.push({ title: title, detail: '数据字段给出两个作者：' + names[0] + ' / ' + names[1] })
		}
		// 编辑归位与摘录句打架：句中把李白当对方写，却归给李白
		if (row.authorKey === 'libai') {
			for (let q = 0; q < row.lines.length; q++) {
				if (thirdPersonLiBai(row.lines[q])) {
					_CONFLICTS.push({ title: title, detail: '摘录句「' + row.lines[q] + '」以李白为对方，作者却归位给李白' })
					break
				}
			}
		}
	}
	_CATALOG.sort((a: PoemRow, b: PoemRow): number => {
		const ta = a.tier === TIER_FULL ? 0 : (a.tier === TIER_EXCERPT ? 1 : 2)
		const tb = b.tier === TIER_FULL ? 0 : (b.tier === TIER_EXCERPT ? 1 : 2)
		if (ta !== tb) return ta - tb
		if (a.sortYear !== b.sortYear) return a.sortYear - b.sortYear
		if (a.authorShown !== b.authorShown) return a.authorShown < b.authorShown ? -1 : 1
		return a.title < b.title ? -1 : (a.title === b.title ? 0 : 1)
	})
}

/** 诗目总表：全部出处扫描 + 编辑归位之后的唯一出口 */
export function poemCatalog(): PoemRow[] {
	buildCatalog()
	return _CATALOG
}

/** 数据字段自相矛盾的条目：门禁按它报硬错，页面把它们显示在「待校订」条里 */
export function poemConflicts(): PoemConflict[] {
	buildCatalog()
	return _CONFLICTS
}

/** 扫描到、编辑表还没归位的题名：允许存在（显示成 待归类／作者待考），但不许被漏掉 */
export function poemUneditedTitles(): string[] {
	buildCatalog()
	return _UNEDITED
}

export function poemByTitle(title: string): PoemRow | null {
	const c = poemCatalog()
	for (let i = 0; i < c.length; i++) if (c[i].title === title) return c[i]
	return null
}

/** 收藏页解析诗词引用用：本集查不到的诗题，只要总表里有，就不算失效 */
export function poemInCatalog(title: string): boolean {
	return poemByTitle(title) != null
}

// ---------- 统计与筛选 ----------

export interface TierCounts {
	full: number
	excerpt: number
	titleOnly: number
	total: number
}

export function tierCounts(): TierCounts {
	const c = poemCatalog()
	let f = 0
	let e = 0
	let t = 0
	for (let i = 0; i < c.length; i++) {
		if (c[i].tier === TIER_FULL) f++
		else if (c[i].tier === TIER_EXCERPT) e++
		else t++
	}
	return { full: f, excerpt: e, titleOnly: t, total: f + e + t }
}

export interface PoemChip {
	key: string
	label: string
	count: string
	ink: string
	figure: string
}

/** 分类 chips：全部 + 五类 + 待归类；计数口径＝该分类下的诗目行数（不是出现次数） */
export function categoryChips(): PoemChip[] {
	const c = poemCatalog()
	const out: PoemChip[] = []
	out.push({ key: 'all', label: '全部', count: '(' + c.length.toString() + ')', ink: CHIP_ALL_INK, figure: CHIP_ALL_FIGURE })
	for (let i = 0; i < POEM_CATEGORIES.length; i++) {
		const cat = POEM_CATEGORIES[i]
		let n = 0
		for (let q = 0; q < c.length; q++) if (c[q].categoryKey === cat.key) n++
		out.push({ key: cat.key, label: cat.zh, count: '(' + n.toString() + ')', ink: cat.ink, figure: cat.figure })
	}
	let un = 0
	for (let q = 0; q < c.length; q++) if (c[q].categoryKey === U) un++
	const unStyle = poemCategory(U)
	out.push({ key: U, label: unStyle.zh, count: '(' + un.toString() + ')', ink: unStyle.ink, figure: unStyle.figure })
	return out
}

/** 「全部」chip 的中性色：分类与层级两行共用，两处各写一份就会漂 */
export const CHIP_ALL_INK = '#2f2b26'
/* 不能用朱砂红 #8c3224——那已经是「思乡怀人」的语义色，两枚点撞色时「全部」看起来就像第六个分类 */
export const CHIP_ALL_FIGURE = '#4a4238'

/** 层级色只在这里定义一次：卡片右上角的标签、筛选 chip、详情页都用它 */
export function tierInk(tier: string): string {
	if (tier === TIER_FULL) return '#9E594A'
	if (tier === TIER_EXCERPT) return '#836744'
	return '#5D574F'
}

export function tierFigure(tier: string): string {
	if (tier === TIER_FULL) return '#A35C4C'
	if (tier === TIER_EXCERPT) return '#9B7950'
	return '#6B6B6B'
}

export function tierChips(): PoemChip[] {
	const n = tierCounts()
	const out: PoemChip[] = []
	out.push({ key: 'all', label: '全部内容层级', count: '(' + n.total.toString() + ')', ink: CHIP_ALL_INK, figure: CHIP_ALL_FIGURE })
	out.push({ key: TIER_FULL, label: tierLabel(TIER_FULL), count: '(' + n.full.toString() + ')', ink: tierInk(TIER_FULL), figure: tierFigure(TIER_FULL) })
	out.push({ key: TIER_EXCERPT, label: tierLabel(TIER_EXCERPT), count: '(' + n.excerpt.toString() + ')', ink: tierInk(TIER_EXCERPT), figure: tierFigure(TIER_EXCERPT) })
	out.push({ key: TIER_TITLE_ONLY, label: tierLabel(TIER_TITLE_ONLY), count: '(' + n.titleOnly.toString() + ')', ink: tierInk(TIER_TITLE_ONLY), figure: tierFigure(TIER_TITLE_ONLY) })
	return out
}

/** 搜索范围要写在页面上：不写的话，读者只会以为「搜不到＝没有这首诗」 */
export const SEARCH_SCOPE_NOTE = '搜索范围：诗名与异名 · 作者 · 诗句（含摘句）· 创作地 · 题材与专题 · 关联人物 · 出处里的文字'

function normalize(s: string): string {
	let out = ''
	const low = s.toLowerCase()
	for (let i = 0; i < low.length; i++) {
		const ch = low.charAt(i)
		if (ch === ' ' || ch === '\n' || ch === '\t' || ch === '　') continue
		out = out + ch
	}
	return out
}

/** 一条诗目可被搜到的文字：诗名（含异名）· 作者 · 诗句（含摘录）· 地点 · 题材与专题 · 出处与关联人 */
function hayOf(row: PoemRow): string {
	let h = row.title + row.authorShown + row.categoryZh + row.theme + row.form + row.placeShown
	h = h + row.yearShown + row.firstLine
	for (let i = 0; i < row.mergedTitles.length; i++) h = h + row.mergedTitles[i]
	for (let i = 0; i < row.lines.length; i++) h = h + row.lines[i]
	for (let i = 0; i < row.linesEn.length; i++) h = h + row.linesEn[i]
	for (let i = 0; i < row.relatedNames.length; i++) h = h + row.relatedNames[i]
	for (let i = 0; i < row.sources.length; i++) h = h + row.sources[i].label + row.sources[i].line
	h = h + row.background
	return normalize(h)
}

export function searchPoems(q: string, categoryKey: string, tierKey: string): PoemRow[] {
	const c = poemCatalog()
	const needle = normalize(q)
	const out: PoemRow[] = []
	for (let i = 0; i < c.length; i++) {
		const row = c[i]
		if (categoryKey !== 'all' && row.categoryKey !== categoryKey) continue
		if (tierKey !== 'all' && row.tier !== tierKey) continue
		if (needle.length > 0 && hayOf(row).indexOf(needle) < 0) continue
		out.push(row)
	}
	return out
}

/** 精选位：只有真收了全文的才配进「先读这些」；空态推荐也从这里出，但排除自己 */
export function featuredPoems(limit: number): PoemRow[] {
	const c = poemCatalog()
	const out: PoemRow[] = []
	for (let i = 0; i < c.length && out.length < limit; i++) {
		if (c[i].tier === TIER_FULL) out.push(c[i])
	}
	return out
}

/**
 * 存目条目的推荐位：先同作者同题材，再同题材，再同作者，最后精选全文。
 * 理由：内容待补时必须给读者一条能读下去的路，但推荐不能靠猜——
 * 只按总表里已有的两个字段（作者、题材）推，不引入任何未登记的相关性。
 */
export function relatedPoems(row: PoemRow, limit: number): PoemRow[] {
	const c = poemCatalog()
	const out: PoemRow[] = []
	for (let p = 0; p < 4; p++) {
		for (let i = 0; i < c.length && out.length < limit; i++) {
			const x = c[i]
			if (x.title === row.title || x.tier === TIER_TITLE_ONLY) continue
			let ok = false
			if (p === 0) ok = x.categoryKey === row.categoryKey && x.authorShown === row.authorShown
			else if (p === 1) ok = x.categoryKey === row.categoryKey
			else if (p === 2) ok = x.authorShown === row.authorShown
			else ok = x.tier === TIER_FULL
			if (!ok) continue
			let dup = false
			for (let q = 0; q < out.length; q++) if (out[q].title === x.title) dup = true
			if (!dup) out.push(x)
		}
	}
	return out
}

export interface PoemStatLine {
	label: string
	value: string
}

/** 页顶那行数据口径：每个数字都要说清是怎么数出来的，否则「75」会被当成李白存诗总数 */
export function censusLines(): PoemStatLine[] {
	const n = tierCounts()
	const c = poemCatalog()
	let edited = 0
	let fromData = 0
	let fromEdit = 0
	let unknown = 0
	for (let i = 0; i < c.length; i++) {
		if (c[i].why.length > 0) edited++
		if (c[i].authorFrom === AUTHOR_DATA) fromData++
		else if (c[i].authorFrom === AUTHOR_EDIT) fromEdit++
		else unknown++
	}
	const out: PoemStatLine[] = []
	out.push({ label: '诗目', value: n.total.toString() + ' 条（按题名去重，含异名归并）' })
	out.push({ label: '有全文', value: n.full.toString() + ' 首（取自本项目诗词表，逐句可切白话）' })
	out.push({ label: '有摘句', value: n.excerpt.toString() + ' 条（场景纪事摘录，非全篇）' })
	out.push({ label: '仅存目', value: n.titleOnly.toString() + ' 条（只有题名与出处，正文待补）' })
	out.push({ label: '已归位', value: edited.toString() + ' 条有编辑归位理由；未归位 ' + poemUneditedTitles().length.toString() + ' 条' })
	out.push({ label: '作者', value: '数据署名 ' + fromData.toString() + ' 条 · 编辑归位 ' + fromEdit.toString() + ' 条 · 作者待考 ' + unknown.toString() + ' 条' })
	return out
}

export function invalidCategoryKeys(): string[] {
	const out: string[] = []
	for (let i = 0; i < POEM_EDIT_ROWS.length; i++) {
		const k = POEM_EDIT_ROWS[i].category
		if (k === U) continue
		let ok = false
		for (let q = 0; q < POEM_CATEGORIES.length; q++) if (POEM_CATEGORIES[q].key === k) ok = true
		if (!ok && out.indexOf(k) < 0) out.push(k)
	}
	return out
}

export function invalidThemeKeys(): string[] {
	const out: string[] = []
	for (let i = 0; i < POEM_EDIT_ROWS.length; i++) {
		const t = POEM_EDIT_ROWS[i].theme
		if (t.length === 0) continue
		if (POEM_THEMES.indexOf(t) < 0 && out.indexOf(t) < 0) out.push(t)
	}
	return out
}

export function duplicateEditTitles(): string[] {
	const seen: string[] = []
	const dup: string[] = []
	for (let i = 0; i < POEM_EDIT_ROWS.length; i++) {
		const t = POEM_EDIT_ROWS[i].title
		if (seen.indexOf(t) >= 0) { if (dup.indexOf(t) < 0) dup.push(t) }
		else seen.push(t)
	}
	return dup
}

/** 归位表写了、扫描却没找到的题名：手抄出来的鬼条目 */
export function phantomEditTitles(): string[] {
	const c = poemCatalog()
	const out: string[] = []
	for (let i = 0; i < POEM_EDIT_ROWS.length; i++) {
		const t = POEM_EDIT_ROWS[i].title
		let ok = false
		for (let q = 0; q < c.length; q++) if (c[q].title === t) ok = true
		if (!ok && out.indexOf(t) < 0) out.push(t)
	}
	return out
}

/** 编辑表里的作者 key 有没有档案；查无此人就不许署这个名 */
export function unknownEditAuthorKeys(): string[] {
	const out: string[] = []
	for (let i = 0; i < POEM_EDIT_ROWS.length; i++) {
		const k = POEM_EDIT_ROWS[i].author
		if (k.length === 0 || k === L) continue
		if (authorName(k) === k && out.indexOf(k) < 0) out.push(k)
	}
	return out
}

export function mentionTotal(): number {
	scanAll()
	return _MENTIONS.length
}

/** 逐句阅读用：原文 + 对照（本集才有白话／英译） */
export interface PoemLinePair {
	idx: number
	text: string
	trans: string
}

export function poemLinePairs(row: PoemRow): PoemLinePair[] {
	const out: PoemLinePair[] = []
	for (let i = 0; i < row.lines.length; i++) {
		const tr = i < row.linesEn.length ? row.linesEn[i] : ''
		out.push({ idx: i, text: row.lines[i], trans: tr })
	}
	return out
}
