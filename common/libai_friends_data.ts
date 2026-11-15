// 李白朋友圈数据 · 由网页版 js/libai_friends.js 的 window.LIBAI_FRIENDS_DATA 机械抽取生成
// 请勿手工编辑：字段与取值全部来自源数据，仅额外补充 screenX/screenY（精确 Mercator 投影，与舆图同一套参数）
// 生成时间 2026-11-10T12:33:34.012Z

export interface FriendRelationType {
	color: string
	icon: string
	en: string
}

export interface FriendCircle {
	label: string
	labelEn: string
	radius: number
	color: string
}

export interface FriendCrossRefs {
	scenes: string[]
	places: string[]
}

export interface FriendProfile {
	key: string
	zh: string
	en: string
	courtesyZh: string
	span: number[]
	birthplace: string
	identity: string
	relation: string
	circle: string
	intimacy: number
	meetingCount: number
	avatar: string
	poems: string[]
	story: string
	anecdote: string
	crossRefs: FriendCrossRefs
}

export interface FriendInteraction {
	year: number
	titleZh: string
	titleEn: string
	persons: string[]
	coord: number[]
	descZh: string
	descEn: string
	poems: string[]
	sceneId: string
	screenX: number
	screenY: number
}

export interface FriendPoem {
	titleZh: string
	titleEn: string
	author: string
	year: number
	persons: string[]
	place: string
	coord: number[]
	content: string[]
	contentEn: string[]
	background: string
	screenX: number
	screenY: number
}

export const FRIEND_RELATION_TYPES: Record<string, FriendRelationType> = {
	知己: { color: "#c9372c", icon: "heart", en: "Soulmate" },
	诗友: { color: "#4a7c59", icon: "scroll", en: "Poetry Friend" },
	师长: { color: "#6b5b95", icon: "book", en: "Mentor" },
	伯乐: { color: "#d4a017", icon: "star", en: "Patron" },
	同僚: { color: "#2e5c8a", icon: "badge", en: "Colleague" },
	道友: { color: "#5a8a6a", icon: "leaf", en: "Taoist Friend" },
	亲属: { color: "#8b4513", icon: "home", en: "Family" },
	地方友: { color: "#607d8b", icon: "map-pin", en: "Local Friend" },
	仰慕者: { color: "#e91e63", icon: "flower", en: "Admirer" },
	帝王: { color: "#ffd700", icon: "crown", en: "Emperor" },
	精神偶像: { color: "#9c27b0", icon: "mountain", en: "Spiritual Idol" },
	泛交: { color: "#78909c", icon: "circle", en: "Acquaintance" }
}

export const FRIEND_CIRCLES: Record<string, FriendCircle> = {
	inner: { label: "知音挚友", labelEn: "Close Friends", radius: 120, color: "#c9372c" },
	middle: { label: "官场交游", labelEn: "Court Circle", radius: 220, color: "#2e5c8a" },
	outer: { label: "地方友人", labelEn: "Local Friends", radius: 320, color: "#607d8b" }
}

export const FRIEND_PROFILES: FriendProfile[] = [
	{
		key: "dufu",
		zh: "杜甫",
		en: "Du Fu",
		courtesyZh: "字子美 · 号少陵野老 · 诗圣",
		span: [712, 770],
		birthplace: "河南巩县（今河南巩义）",
		identity: "唐代伟大现实主义诗人",
		relation: "知己",
		circle: "inner",
		intimacy: 95,
		meetingCount: 3,
		avatar: "assets/friends/dufu.png",
		poems: ["春日忆李白", "梦李白二首", "天末怀李白", "与李十二白同寻范十隐居", "赠李白"],
		story: "744年洛阳初遇，两人同游梁宋，寻仙访道，饮酒赋诗。杜甫对李白推崇备至，一生写诗十余首怀念李白。李白去世后，杜甫仍'世人皆欲杀，吾意独怜才'。李杜友谊被誉为中国文学史上最伟大的诗人之交。",
		anecdote: "杜甫比李白小11岁，初见时李白已是名满天下的大诗人，杜甫还是默默无闻的青年。但李白对这位小友十分欣赏，两人'醉眠秋共被，携手日同行'。",
		crossRefs: {
			scenes: ["4-1", "4-2", "4-3"],
			places: ["洛阳", "梁宋", "齐鲁"]
		}
	},
	{
		key: "menghaoran",
		zh: "孟浩然",
		en: "Meng Haoran",
		courtesyZh: "名浩 · 字浩然 · 襄阳山人",
		span: [689, 740],
		birthplace: "襄州襄阳（今湖北襄阳）",
		identity: "唐代山水田园诗派代表诗人",
		relation: "师长",
		circle: "inner",
		intimacy: 90,
		meetingCount: 2,
		avatar: "assets/friends/menghaoran.png",
		poems: ["黄鹤楼送孟浩然之广陵", "赠孟浩然", "春日归山寄孟浩然"],
		story: "李白对孟浩然极为敬仰，称其'高山安可仰，徒此揖清芬'。725年李白出蜀后在江夏遇见孟浩然，两人成为忘年交。730年春，李白在黄鹤楼送孟浩然去扬州，写下千古名篇《黄鹤楼送孟浩然之广陵》。",
		anecdote: "孟浩然比李白大12岁，是李白年轻时最崇拜的诗人。传说孟浩然因背疽发作，食鲜鱼而死，李白闻讯悲痛不已。",
		crossRefs: {
			scenes: ["2-3"],
			places: ["黄鹤楼", "扬州", "襄阳"]
		}
	},
	{
		key: "gaoshi",
		zh: "高适",
		en: "Gao Shi",
		courtesyZh: "字达夫 · 号渤海高氏",
		span: [704, 765],
		birthplace: "渤海蓨县（今河北景县）",
		identity: "唐代边塞诗派代表诗人，官至散骑常侍",
		relation: "诗友",
		circle: "inner",
		intimacy: 80,
		meetingCount: 2,
		avatar: "assets/friends/gaoshi.png",
		poems: ["秋猎孟诸夜归置酒单父东楼观妓"],
		story: "744年，李白、杜甫、高适三人同游梁宋（今河南商丘），猎于孟诸泽，饮酒赋诗，登吹台怀古。这是唐代文学史上最著名的三人同游。高适后来官运亨通，成为唐代诗人中官位最高者。",
		anecdote: "安史之乱中，高适任淮南节度使，奉命讨伐永王李璘。而李白恰在永王幕府中，两人因此立场对立。但高适并未因私废公，也未落井下石。",
		crossRefs: {
			scenes: ["4-2"],
			places: ["梁宋", "单父"]
		}
	},
	{
		key: "hezhizhang",
		zh: "贺知章",
		en: "He Zhizhang",
		courtesyZh: "字季真 · 号四明狂客 · 诗狂",
		span: [659, 744],
		birthplace: "越州永兴（今浙江杭州萧山）",
		identity: "唐代诗人、书法家，'饮中八仙'之首",
		relation: "伯乐",
		circle: "inner",
		intimacy: 85,
		meetingCount: 1,
		avatar: "assets/friends/hezhizhang.png",
		poems: ["对酒忆贺监二首", "重忆一首"],
		story: "742年李白初到长安，贺知章读其《蜀道难》，惊为天人，解下身上金龟换酒与李白共饮，称其为'谪仙人'。这一称号从此伴随李白一生。贺知章是李白在长安最重要的引路人。",
		anecdote: "贺知章当时已80余岁，是朝廷重臣、太子宾客。他见到李白后大为惊叹，立即向唐玄宗推荐。两人年龄相差42岁，却一见如故。贺知章辞官回乡时，李白写下多首诗送别。",
		crossRefs: {
			scenes: ["3-2"],
			places: ["长安", "鉴湖"]
		}
	},
	{
		key: "wangchangling",
		zh: "王昌龄",
		en: "Wang Changling",
		courtesyZh: "字少伯 · 七绝圣手",
		span: [698, 757],
		birthplace: "京兆长安（今陕西西安）",
		identity: "唐代边塞诗派诗人，擅长七言绝句",
		relation: "诗友",
		circle: "inner",
		intimacy: 75,
		meetingCount: 1,
		avatar: "assets/friends/wangchangling.png",
		poems: ["闻王昌龄左迁龙标遥有此寄"],
		story: "王昌龄被贬为龙标尉（今湖南黔阳），李白闻讯后写下《闻王昌龄左迁龙标遥有此寄》：'我寄愁心与明月，随风直到夜郎西。'将牵挂之情托付明月，成为送别诗的千古绝唱。",
		anecdote: "王昌龄与李白、高适并称'唐代三大七绝高手'。传说王昌龄后来在安史之乱中被濠州刺史闾丘晓杀害，而闾丘晓后来被张镐处死，张镐说的正是'王昌龄之亲乎？'。",
		crossRefs: {
			scenes: ["4-7"],
			places: ["龙标", "夜郎"]
		}
	},
	{
		key: "censhen",
		zh: "岑参",
		en: "Cen Shen",
		courtesyZh: "唐代边塞诗派代表",
		span: [715, 770],
		birthplace: "江陵（今湖北荆州）",
		identity: "唐代边塞诗派代表诗人，与高适并称'高岑'",
		relation: "诗友",
		circle: "inner",
		intimacy: 60,
		meetingCount: 1,
		avatar: "assets/friends/censhen.png",
		poems: ["送李白之山东"],
		story: "岑参与李白同为盛唐诗人，虽直接交往记录不多，但两人在文学上互相影响。岑参的边塞诗与李白的浪漫主义风格有相通之处。",
		anecdote: "岑参曾两次出塞，写下大量边塞名篇。李白对边塞题材也有涉猎，两人在诗歌风格上互相借鉴。",
		crossRefs: {
			scenes: [],
			places: ["西域", "轮台"]
		}
	},
	{
		key: "cuiying",
		zh: "崔颢",
		en: "Cui Hao",
		courtesyZh: "唐代诗人",
		span: [704, 754],
		birthplace: "汴州（今河南开封）",
		identity: "唐代诗人，以《黄鹤楼》名垂千古",
		relation: "诗友",
		circle: "inner",
		intimacy: 55,
		meetingCount: 0,
		avatar: "assets/friends/cuiying.png",
		poems: ["登金陵凤凰台"],
		story: "李白登黄鹤楼，见崔颢题诗《黄鹤楼》，叹曰'眼前有景道不得，崔颢题诗在上头'，搁笔而去。后李白游金陵，作《登金陵凤凰台》，有意与崔颢一较高下。",
		anecdote: "崔颢的《黄鹤楼》被誉为'唐人七律第一'，连李白都自叹不如。这段'李白搁笔'的典故成为文坛佳话。",
		crossRefs: {
			scenes: [],
			places: ["黄鹤楼", "金陵"]
		}
	},
	{
		key: "wangwei",
		zh: "王维",
		en: "Wang Wei",
		courtesyZh: "字摩诘 · 号摩诘居士 · 诗佛",
		span: [701, 761],
		birthplace: "河东蒲州（今山西运城）",
		identity: "唐代诗人、画家，山水田园诗派代表",
		relation: "同时代",
		circle: "inner",
		intimacy: 30,
		meetingCount: 0,
		avatar: "assets/friends/wangwei.png",
		poems: [],
		story: "王维与李白同年出生（701年），同为盛唐最伟大的诗人，但两人几乎没有直接交往记录。王维官至尚书右丞，李白则漫游天下。一静一动，一禅一仙，堪称盛唐诗坛的双璧。",
		anecdote: "有学者推测两人互不欣赏：李白从不提及王维，王维也很少提到李白。一个原因是王维与玉真公主关系密切，而李白也曾追求玉真公主，可能存在微妙竞争。",
		crossRefs: {
			scenes: [],
			places: ["辋川", "长安"]
		}
	},
	{
		key: "xuanzong",
		zh: "唐玄宗",
		en: "Emperor Xuanzong",
		courtesyZh: "名隆基 · 庙号玄宗 · 谥号至道大圣大明孝皇帝",
		span: [685, 762],
		birthplace: "洛阳",
		identity: "唐朝第七位皇帝，开创开元盛世",
		relation: "帝王",
		circle: "middle",
		intimacy: 50,
		meetingCount: 1,
		avatar: "assets/friends/xuanzong.png",
		poems: ["清平调三首", "宫中行乐词"],
		story: "742年，因贺知章推荐，唐玄宗召李白入宫，命其供奉翰林。李白为玄宗与杨贵妃写《清平调》三首，'云想衣裳花想容'成为千古名句。但李白性格傲岸，令高力士脱靴、杨贵妃研墨，终被'赐金放还'。",
		anecdote: "传说李白醉酒入宫，玄宗命其作诗，李白请高力士为其脱靴、杨贵妃为其研墨，玄宗不仅不怒反而赞赏。但这也为日后被谗言所害埋下伏笔。",
		crossRefs: {
			scenes: ["3-3", "3-4"],
			places: ["长安", "兴庆宫", "沉香亭"]
		}
	},
	{
		key: "yangguifei",
		zh: "杨贵妃",
		en: "Yang Guifei",
		courtesyZh: "名玉环 · 号太真",
		span: [719, 756],
		birthplace: "蒲州永乐（今山西永济）",
		identity: "唐玄宗贵妃，中国古代四大美女之一",
		relation: "同僚",
		circle: "middle",
		intimacy: 40,
		meetingCount: 1,
		avatar: "assets/friends/yangguifei.png",
		poems: ["清平调三首"],
		story: "李白在长安供奉翰林期间，为杨贵妃写下《清平调》三首，以牡丹比美人，'名花倾国两相欢，长得君王带笑看'。杨贵妃对李白的才华十分欣赏，但也因'飞燕倚新妆'之句暗含讽意而不悦。",
		anecdote: "高力士借'可怜飞燕倚新妆'一句，在杨贵妃面前说李白将其比作赵飞燕（最终被废的皇后），导致杨贵妃对李白产生不满。",
		crossRefs: {
			scenes: ["3-3"],
			places: ["沉香亭", "兴庆宫"]
		}
	},
	{
		key: "gaolishi",
		zh: "高力士",
		en: "Gao Lishi",
		courtesyZh: "唐代权宦",
		span: [684, 762],
		birthplace: "潘州（今广东高州）",
		identity: "唐玄宗最信任的宦官，官至骠骑大将军",
		relation: "同僚",
		circle: "middle",
		intimacy: 20,
		meetingCount: 1,
		avatar: "assets/friends/gaolishi.png",
		poems: [],
		story: "李白在宫中令高力士脱靴，高力士怀恨在心，后在玄宗面前进谗言，导致李白被'赐金放还'。高力士是李白离开长安的幕后推手。",
		anecdote: "高力士权势滔天，连太子都称其为'二哥'。李白让他脱靴，是文人傲骨对权贵的挑战。高力士后来的报复，也反映了唐代官场的黑暗。",
		crossRefs: {
			scenes: ["3-4"],
			places: ["长安"]
		}
	},
	{
		key: "yuzhen",
		zh: "玉真公主",
		en: "Princess Yuzhen",
		courtesyZh: "唐玄宗之妹 · 法号持盈",
		span: [692, 762],
		birthplace: "长安",
		identity: "唐睿宗之女，唐玄宗之妹，女道士",
		relation: "伯乐",
		circle: "middle",
		intimacy: 55,
		meetingCount: 1,
		avatar: "assets/friends/yuzhen.png",
		poems: ["玉真仙人词", "玉真公主别馆苦雨赠卫尉张卿二首"],
		story: "玉真公主是唐玄宗的妹妹，出家为女道士。李白通过她结识了长安的文人圈子。有学者认为李白与玉真公主之间可能存在超越友谊的情感。",
		anecdote: "玉真公主的别馆是长安文人的重要聚会场所。李白、王维都与玉真公主关系密切，这可能是两人互不往来的原因之一。",
		crossRefs: {
			scenes: ["3-2"],
			places: ["玉真公主别馆", "终南山"]
		}
	},
	{
		key: "cuiZongzhi",
		zh: "崔宗之",
		en: "Cui Zongzhi",
		courtesyZh: "唐代官员，'饮中八仙'之一",
		span: [700, 750],
		birthplace: "博陵安平（今河北安平）",
		identity: "唐代官员，美少年，'饮中八仙'之一",
		relation: "道友",
		circle: "middle",
		intimacy: 60,
		meetingCount: 1,
		avatar: "assets/friends/cuizongzhi.png",
		poems: ["月夜独酌寄崔宗之"],
		story: "崔宗之是'饮中八仙'之一，杜甫《饮中八仙歌》描述他'宗之潇洒美少年，举觞白眼望青天，皎如玉树临风前'。李白与他交游甚密，常一起饮酒赏月。",
		anecdote: "崔宗之容貌俊美，是长安有名的美男子。李白与他一起泛舟赏月，写下多首赠诗。",
		crossRefs: {
			scenes: [],
			places: ["长安", "金陵"]
		}
	},
	{
		key: "liyong",
		zh: "李邕",
		en: "Li Yong",
		courtesyZh: "字泰和 · 李北海",
		span: [678, 747],
		birthplace: "扬州江都（今江苏扬州）",
		identity: "唐代书法家、文学家，官至北海太守",
		relation: "师长",
		circle: "middle",
		intimacy: 50,
		meetingCount: 1,
		avatar: "assets/friends/liyong.png",
		poems: ["上李邕"],
		story: "李白年轻时拜谒李邕，因言行不拘礼节被李邕轻视。李白写下《上李邕》：'大鹏一日同风起，扶摇直上九万里。'以大鹏自比，表达对李邕轻视的不屑。",
		anecdote: "李邕是当时的文坛领袖和书法大家，但他为人傲慢。李白年轻时去拜见他，因不拘小节被冷遇。李白以诗回应，展现了少年李白的傲骨。",
		crossRefs: {
			scenes: ["1-3"],
			places: ["渝州"]
		}
	},
	{
		key: "simachengzhen",
		zh: "司马承祯",
		en: "Sima Chengzhen",
		courtesyZh: "字子微 · 号白云子",
		span: [647, 735],
		birthplace: "温州（今河南温县）",
		identity: "唐代著名道士，上清派第十二代宗师",
		relation: "道友",
		circle: "middle",
		intimacy: 55,
		meetingCount: 1,
		avatar: "assets/friends/simachengzhen.png",
		poems: ["大鹏遇希有鸟赋"],
		story: "李白在江陵遇见司马承祯，司马承祯赞其'有仙风道骨，可与神游八极之表'。李白深受鼓舞，写下《大鹏遇希有鸟赋》，以大鹏自喻，以希有鸟比司马承祯。",
		anecdote: "司马承祯是唐代最著名的道士之一，曾受武则天、唐睿宗、唐玄宗三代皇帝礼遇。他对李白的评价，坚定了李白修道求仙的信念。",
		crossRefs: {
			scenes: ["1-4"],
			places: ["江陵"]
		}
	},
	{
		key: "yuandanqiu",
		zh: "元丹丘",
		en: "Yuan Danqiu",
		courtesyZh: "唐代道士",
		span: [700, 760],
		birthplace: "颍阳（今河南登封）",
		identity: "唐代道士，李白最重要的道友",
		relation: "道友",
		circle: "middle",
		intimacy: 75,
		meetingCount: 3,
		avatar: "assets/friends/yuandanqiu.png",
		poems: ["将进酒", "西岳云台歌送丹丘子", "元丹丘歌", "颍阳别元丹丘之淮阳"],
		story: "元丹丘是李白最亲密的道友，李白为他写了多首诗。《将进酒》中'丹丘生，将进酒，杯莫停'，就是与元丹丘饮酒时所作。元丹丘在嵩山、颍阳等地有隐居之所，李白多次造访。",
		anecdote: "元丹丘与李白相识超过20年，是李白修道求仙路上的重要伙伴。李白在诗中多次提到他，可见交情之深。",
		crossRefs: {
			scenes: ["4-4"],
			places: ["嵩山", "颍阳", "丹丘山"]
		}
	},
	{
		key: "wuyun",
		zh: "吴筠",
		en: "Wu Yun",
		courtesyZh: "字贞节",
		span: [690, 778],
		birthplace: "华州华阴（今陕西华阴）",
		identity: "唐代道士、诗人",
		relation: "道友",
		circle: "middle",
		intimacy: 50,
		meetingCount: 1,
		avatar: "assets/friends/wuyun.png",
		poems: [],
		story: "吴筠是唐代著名道士，曾向唐玄宗推荐李白。他与李白在修道理念上有共鸣，是李白进入长安道教圈子的重要引荐人。",
		anecdote: "吴筠在道教界地位很高，他的推荐对李白入宫起到了关键作用。",
		crossRefs: {
			scenes: ["3-1"],
			places: ["长安", "会稽"]
		}
	},
	{
		key: "peizheng",
		zh: "裴政",
		en: "Pei Zheng",
		courtesyZh: "唐代官员",
		span: [700, 760],
		birthplace: "河东（今山西）",
		identity: "唐代官员，李白友人",
		relation: "泛交",
		circle: "middle",
		intimacy: 35,
		meetingCount: 1,
		avatar: "assets/friends/peizheng.png",
		poems: ["赠裴十四"],
		story: "裴政是李白在长安期间结识的官员友人，李白曾为其写诗。",
		anecdote: "裴政为人正直，在官场中保持独立品格，与李白志趣相投。",
		crossRefs: {
			scenes: [],
			places: ["长安"]
		}
	},
	{
		key: "kongchaofu",
		zh: "孔巢父",
		en: "Kong Chaofu",
		courtesyZh: "字弱翁",
		span: [710, 780],
		birthplace: "鲁国（今山东曲阜）",
		identity: "唐代隐士，'竹溪六逸'之一",
		relation: "道友",
		circle: "middle",
		intimacy: 55,
		meetingCount: 1,
		avatar: "assets/friends/kongchaofu.png",
		poems: ["送韩准裴政孔巢父还山"],
		story: "孔巢父是'竹溪六逸'之一，与李白在徂徕山一起隐居饮酒，号称'竹溪六逸'。六人包括李白、孔巢父、韩准、裴政、张叔明、陶沔。",
		anecdote: "'竹溪六逸'仿效'竹林七贤'，在徂徕山竹溪饮酒赋诗，是李白安陆时期的重要社交活动。",
		crossRefs: {
			scenes: ["3-1"],
			places: ["徂徕山", "竹溪"]
		}
	},
	{
		key: "hanzhun",
		zh: "韩准",
		en: "Han Zhun",
		courtesyZh: "唐代隐士",
		span: [705, 760],
		birthplace: "山东",
		identity: "唐代隐士，'竹溪六逸'之一",
		relation: "道友",
		circle: "middle",
		intimacy: 50,
		meetingCount: 1,
		avatar: "assets/friends/hanzhun.png",
		poems: [],
		story: "韩准是'竹溪六逸'之一，与李白在徂徕山隐居期间结为道友。",
		anecdote: "竹溪六逸的隐居生活，是李白'安陆十年'中最自在的时光。",
		crossRefs: {
			scenes: ["3-1"],
			places: ["徂徕山"]
		}
	},
	{
		key: "taomian",
		zh: "陶沔",
		en: "Tao Mian",
		courtesyZh: "唐代隐士",
		span: [700, 760],
		birthplace: "山东",
		identity: "唐代隐士，'竹溪六逸'之一",
		relation: "道友",
		circle: "middle",
		intimacy: 50,
		meetingCount: 1,
		avatar: "assets/friends/taomian.png",
		poems: [],
		story: "陶沔是'竹溪六逸'之一，与李白等人在徂徕山竹溪隐居。",
		anecdote: "六逸在竹溪的隐居生活，成为后世文人向往的佳话。",
		crossRefs: {
			scenes: ["3-1"],
			places: ["徂徕山", "竹溪"]
		}
	},
	{
		key: "zhangshuming",
		zh: "张叔明",
		en: "Zhang Shuming",
		courtesyZh: "唐代隐士",
		span: [700, 760],
		birthplace: "山东",
		identity: "唐代隐士，'竹溪六逸'之一",
		relation: "道友",
		circle: "middle",
		intimacy: 50,
		meetingCount: 1,
		avatar: "assets/friends/zhangshuming.png",
		poems: [],
		story: "张叔明是'竹溪六逸'之一，与李白等人在徂徕山隐居。",
		anecdote: "竹溪六逸的聚会，是盛唐文人隐逸文化的典型代表。",
		crossRefs: {
			scenes: ["3-1"],
			places: ["徂徕山"]
		}
	},
	{
		key: "lizhongxuan",
		zh: "李仲堪",
		en: "Li Zhongkan",
		courtesyZh: "李白族叔",
		span: [680, 750],
		birthplace: "陇西",
		identity: "李白族叔，地方官员",
		relation: "亲属",
		circle: "middle",
		intimacy: 45,
		meetingCount: 1,
		avatar: "assets/friends/lizhongxuan.png",
		poems: ["陪族叔刑部侍郎晔及中书贾舍人至游洞庭五首"],
		story: "李仲堪是李白的族叔，官至刑部侍郎。李白曾陪他游洞庭湖，写下组诗。",
		anecdote: "李白家族陇西李氏，在唐代是名门望族。李白与族中长辈保持往来。",
		crossRefs: {
			scenes: [],
			places: ["洞庭湖"]
		}
	},
	{
		key: "liyangbing",
		zh: "李阳冰",
		en: "Li Yangbing",
		courtesyZh: "字少温",
		span: [720, 790],
		birthplace: "赵郡（今河北赵县）",
		identity: "唐代书法家，篆书大家",
		relation: "地方友",
		circle: "outer",
		intimacy: 60,
		meetingCount: 1,
		avatar: "assets/friends/liyangbing.png",
		poems: [],
		story: "李阳冰是李白晚年投奔的族叔，时任当涂县令。李白临终前将手稿托付给李阳冰，李阳冰为其编纂《草堂集》并作序。",
		anecdote: "李白762年在当涂病逝，临终前将平生诗文托付给李阳冰。李阳冰不负所托，编纂了李白第一部诗集《草堂集》，使李白诗作得以流传后世。",
		crossRefs: {
			scenes: ["5-5"],
			places: ["当涂"]
		}
	},
	{
		key: "weihao",
		zh: "魏颢",
		en: "Wei Hao",
		courtesyZh: "字万",
		span: [720, 780],
		birthplace: "河南",
		identity: "唐代文人，李白友人",
		relation: "地方友",
		circle: "outer",
		intimacy: 45,
		meetingCount: 1,
		avatar: "assets/friends/weihao.png",
		poems: ["送魏万之京"],
		story: "魏颢是李白的忘年小友，李白曾托他编纂自己的文集。魏颢为李白文集作序，是研究李白生平的重要史料。",
		anecdote: "魏颢比李白小约20岁，对李白十分崇拜。他追随李白多时，记录了李白的许多事迹。",
		crossRefs: {
			scenes: [],
			places: ["金陵"]
		}
	},
	{
		key: "wanglun",
		zh: "汪伦",
		en: "Wang Lun",
		courtesyZh: "唐代地方士绅",
		span: [700, 760],
		birthplace: "泾县（今安徽泾县）",
		identity: "泾县地方士绅，李白仰慕者",
		relation: "仰慕者",
		circle: "outer",
		intimacy: 65,
		meetingCount: 1,
		avatar: "assets/friends/wanglun.png",
		poems: ["赠汪伦"],
		story: "汪伦是泾县的地方士绅，十分仰慕李白。他写信邀请李白：'先生好游乎？此地有十里桃花。先生好饮乎？此地有万家酒店。'李白欣然前往，才发现'桃花'是潭水名，'万家'是酒店主人姓万。李白不仅不恼，反而被汪伦的真诚打动，临别时写下《赠汪伦》：'桃花潭水深千尺，不及汪伦送我情。'",
		anecdote: "汪伦用'十里桃花、万家酒店'的巧计邀请李白，虽是小骗局，却成就了一段千古友谊。李白被这份真诚所感动，写下了最朴素的送别诗。",
		crossRefs: {
			scenes: ["4-5"],
			places: ["桃花潭", "泾县"]
		}
	},
	{
		key: "hanchaozong",
		zh: "韩朝宗",
		en: "Han Chaozong",
		courtesyZh: "唐代地方官",
		span: [690, 755],
		birthplace: "长安",
		identity: "唐代荆州长史，善于举荐人才",
		relation: "伯乐",
		circle: "outer",
		intimacy: 40,
		meetingCount: 1,
		avatar: "assets/friends/hanchaozong.png",
		poems: ["与韩荆州书"],
		story: "韩朝宗任荆州长史时，以善于举荐人才闻名。李白写下著名的《与韩荆州书》：'生不用封万户侯，但愿一识韩荆州。'希望得到他的举荐。",
		anecdote: "《与韩荆州书》是李白最著名的自荐信，文中'生不用封万户侯，但愿一识韩荆州'成为千古名句。但韩朝宗最终并未举荐李白。",
		crossRefs: {
			scenes: ["2-2"],
			places: ["荆州"]
		}
	},
	{
		key: "cuiChengfu",
		zh: "崔成甫",
		en: "Cui Chengfu",
		courtesyZh: "唐代官员",
		span: [700, 760],
		birthplace: "博陵",
		identity: "唐代官员，李白友人",
		relation: "地方友",
		circle: "outer",
		intimacy: 45,
		meetingCount: 1,
		avatar: "assets/friends/cuichengfu.png",
		poems: ["赠崔侍御"],
		story: "崔成甫是李白在金陵期间结识的友人，两人常一起饮酒赋诗。",
		anecdote: "崔成甫为人豪爽，与李白志趣相投。",
		crossRefs: {
			scenes: [],
			places: ["金陵"]
		}
	},
	{
		key: "zhaozong",
		zh: "赵蕤",
		en: "Zhao Rui",
		courtesyZh: "字太宾",
		span: [680, 750],
		birthplace: "梓州盐亭（今四川盐亭）",
		identity: "唐代学者，纵横家",
		relation: "师长",
		circle: "outer",
		intimacy: 70,
		meetingCount: 1,
		avatar: "assets/friends/zhaorui.png",
		poems: [],
		story: "赵蕤是李白年轻时在蜀中的老师，教授纵横之术。李白《上安州裴长史书》中提到'昔与逸人东严子隐于岷山之阳'，东严子即赵蕤。赵蕤著有《长短经》，是唐代重要的纵横家著作。",
		anecdote: "赵蕤对李白的影响深远，李白的纵横家气质、游说才能，都来自赵蕤的教导。李白'十五好剑术，遍干诸侯'的豪情，也源于此。",
		crossRefs: {
			scenes: ["1-1"],
			places: ["岷山", "盐亭"]
		}
	},
	{
		key: "dongyanzi",
		zh: "东严子",
		en: "Dong Yanzi",
		courtesyZh: "唐代隐士",
		span: [670, 740],
		birthplace: "蜀中",
		identity: "唐代隐士，李白早年道友",
		relation: "道友",
		circle: "outer",
		intimacy: 55,
		meetingCount: 1,
		avatar: "assets/friends/dongyanzi.png",
		poems: [],
		story: "东严子是李白年轻时在岷山隐居时的道友，两人一起修道学仙。有学者认为东严子即赵蕤。",
		anecdote: "李白年轻时与东严子隐于岷山，养奇禽千计，这段隐居经历塑造了李白的道家思想。",
		crossRefs: {
			scenes: ["1-1"],
			places: ["岷山"]
		}
	},
	{
		key: "wuzhi",
		zh: "武十七谔",
		en: "Wu Shiqi",
		courtesyZh: "李白内弟",
		span: [710, 770],
		birthplace: "安陆",
		identity: "李白第二任妻子刘氏之弟",
		relation: "亲属",
		circle: "outer",
		intimacy: 30,
		meetingCount: 1,
		avatar: "assets/friends/wuzhi.png",
		poems: ["寄上吴王三首"],
		story: "武十七谔是李白在安陆时期的内弟，李白与其有诗文往来。",
		anecdote: "李白在安陆十年间，与当地士绅家族多有往来。",
		crossRefs: {
			scenes: [],
			places: ["安陆"]
		}
	},
	{
		key: "xufushi",
		zh: "许氏",
		en: "Lady Xu",
		courtesyZh: "李白第一任妻子",
		span: [700, 740],
		birthplace: "安陆",
		identity: "前宰相许圉师之孙女，李白第一任妻子",
		relation: "亲属",
		circle: "outer",
		intimacy: 50,
		meetingCount: 0,
		avatar: "assets/friends/xufushi.png",
		poems: [],
		story: "许氏是前宰相许圉师的孙女，李白在安陆入赘许家。两人育有一子一女：李伯禽和李平阳。许氏约740年去世。",
		anecdote: "李白入赘许家，在安陆度过了十年相对稳定的生活。许氏去世后，李白继续漫游。",
		crossRefs: {
			scenes: ["2-1"],
			places: ["安陆", "白兆山"]
		}
	},
	{
		key: "liuShi",
		zh: "刘氏",
		en: "Lady Liu",
		courtesyZh: "李白第二任妻子",
		span: [710, 750],
		birthplace: "山东",
		identity: "李白第二任妻子（同居）",
		relation: "亲属",
		circle: "outer",
		intimacy: 25,
		meetingCount: 0,
		avatar: "assets/friends/liushi.png",
		poems: [],
		story: "刘氏是李白在山东的同居伴侣，两人关系不睦。李白诗中曾抱怨刘氏'会稽愚妇轻买臣'，将其比作嫌贫爱富的朱买臣之妻。",
		anecdote: "李白与刘氏的关系并不和谐，这可能是李白离开山东继续漫游的原因之一。",
		crossRefs: {
			scenes: ["3-5"],
			places: ["东鲁", "任城"]
		}
	},
	{
		key: "zongShi",
		zh: "宗氏",
		en: "Lady Zong",
		courtesyZh: "李白第四任妻子",
		span: [720, 780],
		birthplace: "河南",
		identity: "前宰相宗楚客之孙女，李白最后一任妻子",
		relation: "亲属",
		circle: "outer",
		intimacy: 55,
		meetingCount: 0,
		avatar: "assets/friends/zongshi.png",
		poems: ["自梁园至敬亭山见会公谈陵阳山水兼期同游因有此赠"],
		story: "宗氏是前宰相宗楚客的孙女，李白在梁园（今河南商丘）与她结婚。宗氏对李白十分支持，李白晚年流放夜郎时，宗氏多方营救。",
		anecdote: "宗氏是李白四段婚姻中最后一位妻子，也是最有才华的一位。她精通佛法，与李白志趣相投。",
		crossRefs: {
			scenes: ["4-2"],
			places: ["梁园", "宋城"]
		}
	},
	{
		key: "liboqin",
		zh: "李伯禽",
		en: "Li Boqin",
		courtesyZh: "字伯禽",
		span: [725, 790],
		birthplace: "安陆",
		identity: "李白长子，许氏所生",
		relation: "亲属",
		circle: "outer",
		intimacy: 60,
		meetingCount: 0,
		avatar: "assets/friends/liboqin.png",
		poems: ["寄东鲁二稚子"],
		story: "李伯禽是李白与许氏的长子，李白在诗中称他为'娇女字平阳，折花倚桃边。小儿名伯禽，与姊亦齐肩。'李白长期漫游，与子女聚少离多。",
		anecdote: "李白在《寄东鲁二稚子》中深情地写到儿女：'双行桃树下，抚背复谁怜？'表达了父亲对远方子女的思念。",
		crossRefs: {
			scenes: ["4-6"],
			places: ["东鲁", "任城"]
		}
	},
	{
		key: "lipingyang",
		zh: "李平阳",
		en: "Li Pingyang",
		courtesyZh: "李白长女",
		span: [720, 760],
		birthplace: "安陆",
		identity: "李白长女，许氏所生",
		relation: "亲属",
		circle: "outer",
		intimacy: 55,
		meetingCount: 0,
		avatar: "assets/friends/lipingyang.png",
		poems: ["寄东鲁二稚子"],
		story: "李平阳是李白与许氏的长女，李白在诗中深情地提到她'娇女字平阳，折花倚桃边'。",
		anecdote: "李平阳后来嫁人，但具体事迹不详。李白对女儿的思念之情，在诗中流露无遗。",
		crossRefs: {
			scenes: ["4-6"],
			places: ["东鲁"]
		}
	},
	{
		key: "lipolu",
		zh: "李颇黎",
		en: "Li Poli",
		courtesyZh: "李白幼子",
		span: [740, 780],
		birthplace: "山东",
		identity: "李白幼子，刘氏所生",
		relation: "亲属",
		circle: "outer",
		intimacy: 50,
		meetingCount: 0,
		avatar: "assets/friends/lipolu.png",
		poems: [],
		story: "李颇黎是李白与刘氏之子，出生时李白已年近四十。'颇黎'即玻璃，是唐代对西域玻璃的称呼，可见李白取名之奇特。",
		anecdote: "李白给儿子取名'颇黎'（玻璃），在当时是非常罕见的名字，体现了李白的异域情怀和浪漫气质。",
		crossRefs: {
			scenes: [],
			places: ["东鲁"]
		}
	},
	{
		key: "guoziyi",
		zh: "郭子仪",
		en: "Guo Ziyi",
		courtesyZh: "字子仪",
		span: [697, 781],
		birthplace: "华州郑县（今陕西华县）",
		identity: "唐代名将，平定安史之乱的第一功臣",
		relation: "泛交",
		circle: "outer",
		intimacy: 35,
		meetingCount: 1,
		avatar: "assets/friends/guoziyi.png",
		poems: [],
		story: "传说李白在并州时曾救过年轻的郭子仪。后来李白因永王璘事件被判死刑，郭子仪以官爵相赎，救了李白一命。但此事在正史中记载有争议。",
		anecdote: "如果传说属实，这是中国历史上最著名的'知恩图报'故事之一。郭子仪后来成为平定安史之乱的头号功臣，封汾阳王。",
		crossRefs: {
			scenes: ["5-3"],
			places: ["并州", "浔阳"]
		}
	},
	{
		key: "yongwanglin",
		zh: "永王李璘",
		en: "Prince Yong Li Lin",
		courtesyZh: "唐玄宗第十六子",
		span: [720, 757],
		birthplace: "长安",
		identity: "唐玄宗之子，李白晚年卷入其叛乱事件",
		relation: "同僚",
		circle: "outer",
		intimacy: 30,
		meetingCount: 1,
		avatar: "assets/friends/yongwanglin.png",
		poems: ["永王东巡歌十一首"],
		story: "756年安史之乱中，永王李璘在江陵起兵，邀请李白加入幕府。李白怀着报国热情加入，写下《永王东巡歌》。但永王被唐肃宗视为叛乱，兵败被杀，李白因此获罪流放夜郎。",
		anecdote: "李白加入永王幕府，是其人生最大的政治失误。他本意是报国平叛，却卷入了皇室内部权力斗争，险些丧命。",
		crossRefs: {
			scenes: ["5-2", "5-3"],
			places: ["江陵", "浔阳", "夜郎"]
		}
	},
	{
		key: "songzhiwen",
		zh: "宋之悌",
		en: "Song Zhidi",
		courtesyZh: "唐代官员",
		span: [680, 740],
		birthplace: "汾州（今山西汾阳）",
		identity: "唐代官员，宋之问之弟",
		relation: "泛交",
		circle: "outer",
		intimacy: 30,
		meetingCount: 1,
		avatar: "assets/friends/songzhidi.png",
		poems: ["江夏别宋之悌"],
		story: "宋之悌是李白在江夏结识的友人，李白为其写送别诗。",
		anecdote: "宋之悌之兄宋之问是初唐著名诗人，兄弟二人都在文坛有一定影响。",
		crossRefs: {
			scenes: [],
			places: ["江夏"]
		}
	},
	{
		key: "jiazhizhi",
		zh: "贾至",
		en: "Jia Zhi",
		courtesyZh: "字幼邻",
		span: [718, 772],
		birthplace: "河南洛阳",
		identity: "唐代官员、诗人",
		relation: "同僚",
		circle: "outer",
		intimacy: 40,
		meetingCount: 1,
		avatar: "assets/friends/jiazhi.png",
		poems: ["巴陵赠贾舍人"],
		story: "贾至是李白在岳州（巴陵）结识的友人，官至中书舍人。李白与其有诗文往来。",
		anecdote: "贾至在安史之乱中随唐玄宗入蜀，后历任要职。他与李白、杜甫都有交往。",
		crossRefs: {
			scenes: [],
			places: ["巴陵", "岳州"]
		}
	},
	{
		key: "peishiyi",
		zh: "裴十八",
		en: "Pei Shiba",
		courtesyZh: "唐代隐士",
		span: [700, 760],
		birthplace: "河东",
		identity: "唐代隐士，李白道友",
		relation: "道友",
		circle: "outer",
		intimacy: 45,
		meetingCount: 1,
		avatar: "assets/friends/peishiyi.png",
		poems: ["送裴十八图南归嵩山二首"],
		story: "裴十八是李白在长安结识的道友，后归隐嵩山。李白写诗送别。",
		anecdote: "裴十八图南归嵩山，李白以诗相送，表达了对友人归隐的羡慕之情。",
		crossRefs: {
			scenes: [],
			places: ["嵩山", "长安"]
		}
	},
	{
		key: "fanShi",
		zh: "范十",
		en: "Fan Shi",
		courtesyZh: "唐代隐士",
		span: [700, 760],
		birthplace: "山东",
		identity: "唐代隐士，李白友人",
		relation: "地方友",
		circle: "outer",
		intimacy: 40,
		meetingCount: 1,
		avatar: "assets/friends/fanshi.png",
		poems: ["与李十二白同寻范十隐居"],
		story: "范十是李白和杜甫在山东共同拜访的隐士。杜甫诗中记录了这次拜访。",
		anecdote: "李杜同访范十隐居，是李杜友谊的见证之一。",
		crossRefs: {
			scenes: ["4-3"],
			places: ["山东"]
		}
	},
	{
		key: "xiewen",
		zh: "谢朓",
		en: "Xie Tiao",
		courtesyZh: "字玄晖 · 谢宣城",
		span: [464, 499],
		birthplace: "陈郡阳夏（今河南太康）",
		identity: "南朝齐诗人，山水诗派代表",
		relation: "精神偶像",
		circle: "outer",
		intimacy: 80,
		meetingCount: 0,
		avatar: "assets/friends/xiewen.png",
		poems: ["宣州谢朓楼饯别校书叔云", "金陵城西楼月下吟"],
		story: "谢朓是李白最崇拜的前代诗人，李白一生多次在诗中提到他：'蓬莱文章建安骨，中间小谢又清发。''解道澄江净如练，令人长忆谢玄晖。'李白对谢朓的崇拜，贯穿其一生。",
		anecdote: "谢朓比李白早200多年，但李白视其为精神知己。李白游宣州时，特意登上谢朓楼，写下千古名篇。",
		crossRefs: {
			scenes: ["4-6"],
			places: ["宣州", "谢朓楼", "金陵"]
		}
	},
	{
		key: "xiean",
		zh: "谢安",
		en: "Xie An",
		courtesyZh: "字安石",
		span: [320, 385],
		birthplace: "陈郡阳夏（今河南太康）",
		identity: "东晋名相，淝水之战的指挥者",
		relation: "精神偶像",
		circle: "outer",
		intimacy: 70,
		meetingCount: 0,
		avatar: "assets/friends/xiean.png",
		poems: ["东山吟", "谢公亭"],
		story: "谢安是李白最崇拜的历史人物之一。李白仰慕谢安'东山再起'的传奇，多次在诗中提到他。李白自比谢安，希望像他一样建功立业后归隐。",
		anecdote: "谢安四十岁前隐居东山，四十岁后出山建功立业，淝水之战以少胜多。李白一生都在追求这种'功成身退'的理想。",
		crossRefs: {
			scenes: [],
			places: ["东山", "会稽"]
		}
	},
	{
		key: "quyuan",
		zh: "屈原",
		en: "Qu Yuan",
		courtesyZh: "名平 · 字原",
		span: [-340, -278],
		birthplace: "楚国丹阳（今湖北秭归）",
		identity: "战国时期楚国诗人、政治家，中国浪漫主义文学奠基人",
		relation: "精神偶像",
		circle: "outer",
		intimacy: 75,
		meetingCount: 0,
		avatar: "assets/friends/quyuan.png",
		poems: ["江上吟", "笑歌行"],
		story: "屈原是中国浪漫主义文学的奠基人，李白深受其影响。李白的《楚辞》体诗歌、游仙诗，都继承了屈原的传统。李白游楚地时，多次凭吊屈原。",
		anecdote: "李白与屈原虽然相隔千年，但两人在精神气质上高度契合：都是浪漫主义天才，都怀才不遇，都热爱自由。",
		crossRefs: {
			scenes: [],
			places: ["汨罗江", "楚地"]
		}
	},
	{
		key: "zhuangzi",
		zh: "庄子",
		en: "Zhuangzi",
		courtesyZh: "名周 · 号南华真人",
		span: [-369, -286],
		birthplace: "宋国蒙（今河南商丘）",
		identity: "战国时期哲学家，道家学派代表人物",
		relation: "精神偶像",
		circle: "outer",
		intimacy: 85,
		meetingCount: 0,
		avatar: "assets/friends/zhuangzi.png",
		poems: ["大鹏遇希有鸟赋"],
		story: "庄子是李白最重要的精神偶像。李白《大鹏遇希有鸟赋》直接化用庄子《逍遥游》中的大鹏意象。李白的自由精神、浪漫想象、对功名的超脱，都深受庄子影响。",
		anecdote: "庄子的大鹏'水击三千里，抟扶摇而上者九万里'，成为李白一生的精神图腾。李白自比大鹏，追求绝对自由。",
		crossRefs: {
			scenes: ["1-4"],
			places: ["蒙", "濠梁"]
		}
	},
	{
		key: "luna",
		zh: "鲁女",
		en: "Lady Lu",
		courtesyZh: "李白第三任妻子（存疑）",
		span: [710, 760],
		birthplace: "山东",
		identity: "据传为李白在山东的伴侣",
		relation: "亲属",
		circle: "outer",
		intimacy: 30,
		meetingCount: 0,
		avatar: "assets/friends/luna.png",
		poems: [],
		story: "有学者认为李白在山东期间还有一段婚姻或同居关系，但史料记载不详。",
		anecdote: "李白的婚姻生活较为复杂，四段婚姻/同居关系反映了其漂泊不定的人生。",
		crossRefs: {
			scenes: [],
			places: ["山东"]
		}
	},
	{
		key: "danzhu",
		zh: "丹丘生",
		en: "Danqiusheng",
		courtesyZh: "即元丹丘",
		span: [700, 760],
		birthplace: "颍阳",
		identity: "即元丹丘，李白道友",
		relation: "道友",
		circle: "middle",
		intimacy: 75,
		meetingCount: 3,
		avatar: "assets/friends/danzhu.png",
		poems: ["将进酒"],
		story: "丹丘生即元丹丘，是李白在《将进酒》中呼唤的饮酒伙伴：'岑夫子，丹丘生，将进酒，杯莫停。'可见两人在李白心中的重要地位。",
		anecdote: "《将进酒》中的'岑夫子'指岑勋，'丹丘生'指元丹丘。三人一起饮酒，李白写下这首千古名篇。",
		crossRefs: {
			scenes: ["4-4"],
			places: ["颍阳"]
		}
	},
	{
		key: "cenxun",
		zh: "岑勋",
		en: "Cen Xun",
		courtesyZh: "唐代文人",
		span: [710, 770],
		birthplace: "南阳",
		identity: "唐代文人，《将进酒》中的'岑夫子'",
		relation: "诗友",
		circle: "outer",
		intimacy: 55,
		meetingCount: 1,
		avatar: "assets/friends/cenxun.png",
		poems: ["将进酒"],
		story: "岑勋是《将进酒》中的'岑夫子'，与李白、元丹丘一起饮酒。李白在诗中呼唤：'岑夫子，丹丘生，将进酒，杯莫停。'",
		anecdote: "岑勋虽不如岑参有名，但因《将进酒》而名垂千古。能与李白一起出现在这首千古名篇中，足见其不凡。",
		crossRefs: {
			scenes: ["4-4"],
			places: ["颍阳"]
		}
	}
]

export const FRIEND_INTERACTIONS: FriendInteraction[] = [
	{
		year: 718,
		titleZh: "少年从学赵蕤",
		titleEn: "Studying under Zhao Rui",
		persons: ["libai", "zhaorui"],
		coord: [105.2, 31.5],
		descZh: "李白少年时在岷山从学赵蕤，学习纵横之术，读百家之书。",
		descEn: "Young Li Bai studied under Zhao Rui in Minshan, learning the art of persuasion.",
		poems: [],
		sceneId: "1-1",
		screenX: 515.8,
		screenY: 441
	},
	{
		year: 724,
		titleZh: "江陵遇司马承祯",
		titleEn: "Meeting Sima Chengzhen at Jiangling",
		persons: ["libai", "simachengzhen"],
		coord: [112.2, 30.3],
		descZh: "司马承祯赞李白'有仙风道骨，可与神游八极之表'。",
		descEn: "Sima Chengzhen praised Li Bai as having 'immortal bearing'.",
		poems: ["大鹏遇希有鸟赋"],
		sceneId: "1-4",
		screenX: 607.9,
		screenY: 459.4
	},
	{
		year: 725,
		titleZh: "江夏送孟浩然",
		titleEn: "Seeing off Meng Haoran at Jiangxia",
		persons: ["libai", "menghaoran"],
		coord: [114.3, 30.6],
		descZh: "李白在黄鹤楼送孟浩然去扬州，写下《黄鹤楼送孟浩然之广陵》。",
		descEn: "Li Bai wrote his famous farewell poem at Yellow Crane Tower.",
		poems: ["黄鹤楼送孟浩然之广陵"],
		sceneId: "2-3",
		screenX: 635.5,
		screenY: 454.9
	},
	{
		year: 730,
		titleZh: "拜谒李邕",
		titleEn: "Visiting Li Yong",
		persons: ["libai", "liyong"],
		coord: [106.6, 29.6],
		descZh: "李白拜谒李邕被轻视，写下《上李邕》：'大鹏一日同风起，扶摇直上九万里。'",
		descEn: "Li Bai wrote 'On Visiting Li Yong' after being slighted.",
		poems: ["上李邕"],
		sceneId: "1-3",
		screenX: 534.2,
		screenY: 470.1
	},
	{
		year: 735,
		titleZh: "竹溪六逸",
		titleEn: "Six Worthies of Bamboo Creek",
		persons: ["libai", "kongchaofu", "hanzhun", "taomian", "zhangshuming"],
		coord: [117.1, 35.9],
		descZh: "李白与孔巢父等五人隐于徂徕山竹溪，号'竹溪六逸'。",
		descEn: "Li Bai and five friends lived as hermits at Bamboo Creek.",
		poems: [],
		sceneId: "3-1",
		screenX: 672.4,
		screenY: 371.4
	},
	{
		year: 742,
		titleZh: "长安遇贺知章",
		titleEn: "Meeting He Zhizhang in Chang'an",
		persons: ["libai", "hezhizhang"],
		coord: [108.9, 34.3],
		descZh: "贺知章读《蜀道难》，惊为天人，解金龟换酒，称李白为'谪仙人'。",
		descEn: "He Zhizhang called Li Bai a 'Banished Immortal' after reading his poetry.",
		poems: ["对酒忆贺监二首"],
		sceneId: "3-2",
		screenX: 564.5,
		screenY: 397.1
	},
	{
		year: 743,
		titleZh: "供奉翰林",
		titleEn: "Serving in the Hanlin Academy",
		persons: ["libai", "xuanzong", "yangguifei", "gaolishi", "yuzhen"],
		coord: [108.9, 34.3],
		descZh: "李白在长安供奉翰林，为玄宗与杨贵妃写《清平调》，令高力士脱靴。",
		descEn: "Li Bai served in the imperial court, writing poems for the Emperor and Consort Yang.",
		poems: ["清平调三首", "宫中行乐词"],
		sceneId: "3-3",
		screenX: 564.5,
		screenY: 397.1
	},
	{
		year: 744,
		titleZh: "洛阳遇杜甫",
		titleEn: "Meeting Du Fu at Luoyang",
		persons: ["libai", "dufu"],
		coord: [112.4, 34.6],
		descZh: "李白与杜甫在洛阳首次相遇，两人同游梁宋，结下深厚友谊。",
		descEn: "Li Bai and Du Fu met for the first time in Luoyang, beginning a legendary friendship.",
		poems: [],
		sceneId: "4-1",
		screenX: 610.5,
		screenY: 392.4
	},
	{
		year: 744,
		titleZh: "梁宋三人游",
		titleEn: "Three Poets Tour Liang-Song",
		persons: ["libai", "dufu", "gaoshi"],
		coord: [115.6, 34.4],
		descZh: "李白、杜甫、高适三人同游梁宋，猎于孟诸泽，饮酒赋诗，登吹台怀古。",
		descEn: "Li Bai, Du Fu, and Gao Shi toured Liang-Song together.",
		poems: [],
		sceneId: "4-2",
		screenX: 652.6,
		screenY: 395.6
	},
	{
		year: 745,
		titleZh: "李杜重逢与分别",
		titleEn: "Li-Du Reunion and Parting",
		persons: ["libai", "dufu"],
		coord: [117, 35.4],
		descZh: "李白与杜甫在齐鲁重逢，不久后分别。这是两人最后一次见面。",
		descEn: "Li Bai and Du Fu met for the last time in Qilu before parting forever.",
		poems: ["鲁郡东石门送杜二甫"],
		sceneId: "4-3",
		screenX: 671.1,
		screenY: 379.5
	},
	{
		year: 748,
		titleZh: "颍阳会元丹丘",
		titleEn: "Reunion with Yuan Danqiu at Yingyang",
		persons: ["libai", "yuandanqiu", "cenxun"],
		coord: [113.1, 34.2],
		descZh: "李白与元丹丘、岑勋在颍阳饮酒，写下《将进酒》。",
		descEn: "Li Bai wrote 'Bring in the Wine' while drinking with Yuan Danqiu and Cen Xun.",
		poems: ["将进酒"],
		sceneId: "4-4",
		screenX: 619.7,
		screenY: 398.7
	},
	{
		year: 750,
		titleZh: "桃花潭遇汪伦",
		titleEn: "Meeting Wang Lun at Peach Blossom Pool",
		persons: ["libai", "wanglun"],
		coord: [118.1, 30.7],
		descZh: "汪伦以'十里桃花、万家酒店'邀请李白，李白写下《赠汪伦》。",
		descEn: "Wang Lun tricked Li Bai into visiting with promises of peach blossoms and wine.",
		poems: ["赠汪伦"],
		sceneId: "4-5",
		screenX: 685.5,
		screenY: 453.3
	},
	{
		year: 753,
		titleZh: "寄王昌龄",
		titleEn: "Sending Poem to Wang Changling",
		persons: ["libai", "wangchangling"],
		coord: [110, 27.5],
		descZh: "王昌龄被贬龙标，李白写下《闻王昌龄左迁龙标遥有此寄》。",
		descEn: "Li Bai wrote to exiled Wang Changling: 'I send my heart with the moon.'",
		poems: ["闻王昌龄左迁龙标遥有此寄"],
		sceneId: "4-7",
		screenX: 578.9,
		screenY: 501.5
	},
	{
		year: 756,
		titleZh: "入永王幕府",
		titleEn: "Joining Prince Yong's Staff",
		persons: ["libai", "yongwanglin"],
		coord: [112.2, 30.3],
		descZh: "李白加入永王李璘幕府，写下《永王东巡歌》，后因此获罪。",
		descEn: "Li Bai joined Prince Yong's staff and was later imprisoned for it.",
		poems: ["永王东巡歌十一首"],
		sceneId: "5-2",
		screenX: 607.9,
		screenY: 459.4
	},
	{
		year: 758,
		titleZh: "流放夜郎",
		titleEn: "Exile to Yelang",
		persons: ["libai"],
		coord: [108.6, 28],
		descZh: "李白因永王事件被判流放夜郎，途中遇赦。",
		descEn: "Li Bai was exiled to Yelang but pardoned en route.",
		poems: ["早发白帝城"],
		sceneId: "5-3",
		screenX: 560.5,
		screenY: 494.1
	},
	{
		year: 762,
		titleZh: "当涂托稿李阳冰",
		titleEn: "Entrusting Manuscripts to Li Yangbing",
		persons: ["libai", "liyangbing"],
		coord: [118.5, 31.5],
		descZh: "李白临终前将手稿托付给族叔李阳冰，李阳冰编纂《草堂集》。",
		descEn: "Li Bai entrusted his manuscripts to Li Yangbing before his death.",
		poems: [],
		sceneId: "5-5",
		screenX: 690.8,
		screenY: 441
	}
]

export const FRIEND_POEMS: Record<string, FriendPoem> = {
	黄鹤楼送孟浩然之广陵: {
		titleZh: "黄鹤楼送孟浩然之广陵",
		titleEn: "Seeing off Meng Haoran at Yellow Crane Tower",
		author: "libai",
		year: 730,
		persons: ["libai", "menghaoran"],
		place: "黄鹤楼",
		coord: [114.3, 30.6],
		content: ["故人西辞黄鹤楼，", "烟花三月下扬州。", "孤帆远影碧空尽，", "唯见长江天际流。"],
		contentEn: ["My old friend bids farewell at Yellow Crane Tower,", "In misty flowers of March, he goes down to Yangzhou.", "His lone sail's distant shadow vanishes in the blue sky,", "I see only the Yangtze River flowing to the horizon."],
		background: "730年春，李白在黄鹤楼送好友孟浩然去扬州。孟浩然比李白大12岁，是李白年轻时最崇拜的诗人。此诗以景结情，将离愁别绪融入浩荡长江之中。",
		screenX: 635.5,
		screenY: 454.9
	},
	将进酒: {
		titleZh: "将进酒",
		titleEn: "Bring in the Wine",
		author: "libai",
		year: 748,
		persons: ["libai", "yuandanqiu", "cenxun"],
		place: "颍阳",
		coord: [113.1, 34.2],
		content: ["君不见黄河之水天上来，奔流到海不复回。", "君不见高堂明镜悲白发，朝如青丝暮成雪。", "人生得意须尽欢，莫使金樽空对月。", "天生我材必有用，千金散尽还复来。", "烹羊宰牛且为乐，会须一饮三百杯。", "岑夫子，丹丘生，将进酒，杯莫停。", "与君歌一曲，请君为我倾耳听。", "钟鼓馔玉不足贵，但愿长醉不复醒。", "古来圣贤皆寂寞，惟有饮者留其名。", "陈王昔时宴平乐，斗酒十千恣欢谑。", "主人何为言少钱，径须沽取对君酌。", "五花马，千金裘，呼儿将出换美酒，与尔同销万古愁。"],
		contentEn: ["Do you not see the Yellow River's waters come from the sky,", "Rushing to the sea, never to return?", "Do you not see the bright mirror in the high hall grieving white hair,", "Morning like black silk, evening like snow?", "When life is fulfilling, one must enjoy to the fullest,", "Do not let the golden cup stand empty against the moon.", "Heaven has born me with talents that must be useful,", "A thousand gold scattered will come back again.", "...", "Master Cen, Scholar Danqiu, bring in the wine, do not stop the cups!", "..."],
		background: "748年，李白与元丹丘、岑勋在颍阳饮酒。当时李白已被'赐金放还'四年，政治上失意，但在诗中展现出豪迈洒脱的人生态度。",
		screenX: 619.7,
		screenY: 398.7
	},
	赠汪伦: {
		titleZh: "赠汪伦",
		titleEn: "To Wang Lun",
		author: "libai",
		year: 750,
		persons: ["libai", "wanglun"],
		place: "桃花潭",
		coord: [118.1, 30.7],
		content: ["李白乘舟将欲行，", "忽闻岸上踏歌声。", "桃花潭水深千尺，", "不及汪伦送我情。"],
		contentEn: ["Li Bai is about to depart by boat,", "Suddenly hears singing and stamping on the shore.", "The Peach Blossom Pool is a thousand feet deep,", "But not as deep as Wang Lun's feeling in seeing me off."],
		background: "汪伦以'十里桃花、万家酒店'的巧计邀请李白。李白临别时，汪伦率村民踏歌送行，李白感动之余写下此诗。语言朴素，感情真挚，是李白最动人的送别诗之一。",
		screenX: 685.5,
		screenY: 453.3
	},
	闻王昌龄左迁龙标遥有此寄: {
		titleZh: "闻王昌龄左迁龙标遥有此寄",
		titleEn: "Hearing Wang Changling Was Demoted to Longbiao",
		author: "libai",
		year: 753,
		persons: ["libai", "wangchangling"],
		place: "夜郎西",
		coord: [110, 27.5],
		content: ["杨花落尽子规啼，", "闻道龙标过五溪。", "我寄愁心与明月，", "随风直到夜郎西。"],
		contentEn: ["Willow catkins have fallen, the cuckoo cries,", "I hear Longbiao has passed the Five Streams.", "I send my worried heart with the bright moon,", "Following the wind all the way to west of Yelang."],
		background: "王昌龄被贬为龙标尉，李白闻讯后写下此诗。将牵挂之情托付明月，想象奇特，感情深挚。",
		screenX: 578.9,
		screenY: 501.5
	},
	清平调三首: {
		titleZh: "清平调三首",
		titleEn: "Qingping Tune (Three Poems)",
		author: "libai",
		year: 743,
		persons: ["libai", "xuanzong", "yangguifei"],
		place: "沉香亭",
		coord: [108.9, 34.3],
		content: ["其一", "云想衣裳花想容，春风拂槛露华浓。", "若非群玉山头见，会向瑶台月下逢。", "", "其二", "一枝红艳露凝香，云雨巫山枉断肠。", "借问汉宫谁得似，可怜飞燕倚新妆。", "", "其三", "名花倾国两相欢，长得君王带笑看。", "解释春风无限恨，沉香亭北倚阑干。"],
		contentEn: ["Clouds think of her clothes, flowers think of her face,", "Spring wind brushes the railing, dew is rich.", "If not seen on the Jade Mountain peak,", "One would meet her under the moon at Yao Terrace.", "", "...", "", "The famous flower and the beauty delight each other,", "The king always watches with a smile.", "Explaining the spring wind's endless regrets,", "Leaning on the railing north of Chenxiang Pavilion."],
		background: "743年春，唐玄宗与杨贵妃在兴庆宫沉香亭赏牡丹，命李白作新词。李白醉中写下三首《清平调》，以牡丹比杨贵妃之美，成为宫廷诗的巅峰之作。",
		screenX: 564.5,
		screenY: 397.1
	},
	赠孟浩然: {
		titleZh: "赠孟浩然",
		titleEn: "To Meng Haoran",
		author: "libai",
		year: 725,
		persons: ["libai", "menghaoran"],
		place: "襄阳",
		coord: [112.1, 32],
		content: ["吾爱孟夫子，风流天下闻。", "红颜弃轩冕，白首卧松云。", "醉月频中圣，迷花不事君。", "高山安可仰，徒此揖清芬。"],
		contentEn: ["I love Master Meng, his elegance known throughout the world.", "In youth he abandoned officialdom, in white hair he lies among pines and clouds.", "Drunk under the moon, he often reaches sagehood,", "Lost among flowers, he does not serve any lord.", "How can one look up to a high mountain?", "One can only bow to his pure fragrance."],
		background: "李白对孟浩然的敬仰之情溢于言表。'高山安可仰，徒此揖清芬'表达了对孟浩然人格的最高赞美。",
		screenX: 606.6,
		screenY: 433.3
	},
	上李邕: {
		titleZh: "上李邕",
		titleEn: "To Li Yong",
		author: "libai",
		year: 730,
		persons: ["libai", "liyong"],
		place: "渝州",
		coord: [106.6, 29.6],
		content: ["大鹏一日同风起，扶摇直上九万里。", "假令风歇时下来，犹能簸却沧溟水。", "世人见我恒殊调，闻余大言皆冷笑。", "宣父犹能畏后生，丈夫未可轻年少。"],
		contentEn: ["The great roc rises with the wind in one day,", "Soaring straight up ninety thousand li.", "Even if the wind stops and it comes down,", "It can still stir the waters of the vast sea.", "The world sees my unusual manner,", "Hearing my bold words, all sneer coldly.", "Even Confucius feared the younger generation,", "A man should not slight the young."],
		background: "李白年轻时拜谒李邕，因不拘礼节被轻视。李白以大鹏自比，写下此诗回应，展现了少年李白的傲骨与自信。",
		screenX: 534.2,
		screenY: 470.1
	},
	宣州谢朓楼饯别校书叔云: {
		titleZh: "宣州谢朓楼饯别校书叔云",
		titleEn: "Farewell at Xie Tiao Tower in Xuanzhou",
		author: "libai",
		year: 753,
		persons: ["libai", "xiewen"],
		place: "宣州",
		coord: [118.8, 30.9],
		content: ["弃我去者，昨日之日不可留；", "乱我心者，今日之日多烦忧。", "长风万里送秋雁，对此可以酣高楼。", "蓬莱文章建安骨，中间小谢又清发。", "俱怀逸兴壮思飞，欲上青天揽明月。", "抽刀断水水更流，举杯消愁愁更愁。", "人生在世不称意，明朝散发弄扁舟。"],
		contentEn: ["What abandons me, yesterday cannot be kept;", "What troubles my heart, today brings much worry.", "The long wind sends autumn geese ten thousand li,", "Facing this, one can drink heartily in the high tower.", "Penglai articles have the Jian'an bone,", "In between, Little Xie is fresh and brilliant.", "Both harboring elegant excitement and bold thoughts flying,", "Wanting to ascend the blue sky and grasp the bright moon.", "Drawing a sword to cut water, water flows more;", "Raising a cup to dissolve sorrow, sorrow grows more.", "Life in this world is unsatisfying,", "Tomorrow I will loose my hair and sail a small boat."],
		background: "李白在宣州谢朓楼饯别族叔李云。诗中提到了李白最崇拜的前代诗人谢朓（小谢），'抽刀断水水更流，举杯消愁愁更愁'成为千古名句。",
		screenX: 694.7,
		screenY: 450.3
	},
	春日忆李白: {
		titleZh: "春日忆李白",
		titleEn: "Remembering Li Bai on a Spring Day",
		author: "dufu",
		year: 746,
		persons: ["dufu", "libai"],
		place: "长安",
		coord: [108.9, 34.3],
		content: ["白也诗无敌，飘然思不群。", "清新庾开府，俊逸鲍参军。", "渭北春天树，江东日暮云。", "何时一樽酒，重与细论文。"],
		contentEn: ["Li Bai's poetry is unmatched,", "His thoughts float beyond the ordinary.", "Fresh as Yu Xin at the Kaifu office,", "Elegant as Bao Zhao the Commandant.", "Spring trees north of the Wei River,", "Evening clouds east of the Yangtze.", "When shall we share a cup of wine again,", "To discuss literature in detail?"],
		background: "杜甫在长安怀念李白。'白也诗无敌，飘然思不群'是对李白诗歌的最高评价。'渭北春天树，江东日暮云'以景写情，成为思念友人的经典意象。",
		screenX: 564.5,
		screenY: 397.1
	},
	梦李白二首: {
		titleZh: "梦李白二首（其二）",
		titleEn: "Dreaming of Li Bai (No. 2)",
		author: "dufu",
		year: 759,
		persons: ["dufu", "libai"],
		place: "秦州",
		coord: [105.7, 34.6],
		content: ["浮云终日行，游子久不至。", "三夜频梦君，情亲见君意。", "告归常局促，苦道来不易。", "江湖多风波，舟楫恐失坠。", "出门搔白首，若负平生志。", "冠盖满京华，斯人独憔悴。", "孰云网恢恢，将老身反累。", "千秋万岁名，寂寞身后事。"],
		contentEn: ["Floating clouds travel all day,", "The wanderer has not arrived for long.", "Three nights I frequently dream of you,", "Your affection shows in your intentions.", "...", "Hats and carriages fill the capital,", "This man alone is haggard.", "Who says the net of heaven is wide?", "Growing old, the body is instead burdened.", "A name for a thousand autumns and ten thousand years,", "A lonely matter after death."],
		background: "759年，杜甫在秦州听说李白因永王事件被流放夜郎，忧心如焚，连写两首《梦李白》。'冠盖满京华，斯人独憔悴'是对李白命运的最深刻同情。",
		screenX: 522.4,
		screenY: 392.4
	}
}

// 画像已按 profile.key 小写归一（源项目里 avatar 路径与运行时 key 拼路径两套方案并存且大小写不一致）
export function friendAvatarUrl(key: string): string {
	return '/friends/static/avatars/' + key.toLowerCase() + '.jpg'
}

export const FRIEND_CENTER_AVATAR = '/friends/static/avatars/libai.jpg'

const _profileIndex: Record<string, FriendProfile> = {}
for (let i = 0; i < FRIEND_PROFILES.length; i++) _profileIndex[FRIEND_PROFILES[i].key] = FRIEND_PROFILES[i]

export function friendByKey(key: string): FriendProfile | null {
	const p = _profileIndex[key]
	return p ? p : null
}

export function friendsOfCircle(circle: string): FriendProfile[] {
	const out: FriendProfile[] = []
	for (let i = 0; i < FRIEND_PROFILES.length; i++) if (FRIEND_PROFILES[i].circle === circle) out.push(FRIEND_PROFILES[i])
	return out
}

// crossRefs.places 的落地坐标，全部由 web 已有图层反查得到（州县注记 / 36 地点 / 诗词与行迹自带），
// 查不到的地名不会出现在这里，人物卡上就只作标签不可点
export interface FriendPlaceRef {
	name: string
	x: number
	y: number
	src: string
	label?: string
}

export const FRIEND_PLACE_INDEX: Record<string, FriendPlaceRef> = {
	洛阳: { name: "洛阳", x: 610.5, y: 392.4, src: "locations" },
	梁宋: { name: "梁宋", x: 653.3, y: 394.9, src: "journey" },
	黄鹤楼: { name: "黄鹤楼", x: 635.5, y: 454.9, src: "poem" },
	扬州: { name: "扬州", x: 702.6, y: 427.1, src: "locations" },
	襄阳: { name: "襄阳", x: 606.6, y: 433.3, src: "locations" },
	长安: { name: "长安", x: 564.5, y: 397.1, src: "locations" },
	龙标: { name: "龙标", x: 578.9, y: 504.5, src: "locations" },
	夜郎: { name: "夜郎", x: 536.8, y: 494.1, src: "locations" },
	金陵: { name: "金陵", x: 694.7, y: 431.7, src: "locations" },
	沉香亭: { name: "沉香亭", x: 564.5, y: 397.1, src: "poem" },
	终南山: { name: "终南山", x: 564.5, y: 401.9, src: "locations" },
	渝州: { name: "渝州", x: 532.9, y: 470.1, src: "locations" },
	江陵: { name: "江陵", x: 607.9, y: 459.4, src: "locations" },
	嵩山: { name: "嵩山", x: 619.7, y: 394, src: "locations" },
	颍阳: { name: "颍阳", x: 619.7, y: 398.7, src: "poem" },
	徂徕山: { name: "徂徕山", x: 675, y: 369.8, src: "locations" },
	洞庭湖: { name: "洞庭湖", x: 615.5, y: 476.9, src: "atlasLabel", label: "洞庭" },
	当涂: { name: "当涂", x: 690.8, y: 439.5, src: "locations" },
	桃花潭: { name: "桃花潭", x: 688.2, y: 456.4, src: "locations" },
	泾县: { name: "泾县", x: 689.5, y: 453.3, src: "locations" },
	岷山: { name: "岷山", x: 493.7, y: 420, src: "atlasLabel", label: "岷山" },
	安陆: { name: "安陆", x: 626.3, y: 444.1, src: "locations" },
	任城: { name: "任城", x: 665.7, y: 379.3, src: "locations" },
	梁园: { name: "梁园", x: 635.5, y: 395.6, src: "locations" },
	浔阳: { name: "浔阳", x: 657.9, y: 468.6, src: "locations" },
	江夏: { name: "江夏", x: 635.5, y: 456.4, src: "locations" },
	岳州: { name: "岳州", x: 620.1, y: 473.7, src: "atlasLabel", label: "岳州" },
	宣州: { name: "宣州", x: 694.7, y: 450.3, src: "poem" }
}

// web 的场景号写成 "4-1"，本项目锚点 id 是 scene_4_1
export function friendSceneId(ref: string): string {
	return 'scene_' + ref.replace(/-/g, '_')
}
