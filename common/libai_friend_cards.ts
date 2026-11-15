// 人物典藏卡「正面」数据：竖排名句 + 落款 + 简介文案
//
// 口径（三条，改数据前先读）：
// 1. 文字来源是设计稿《李白朋友圈相册》40 张卡面（1024×1536 PNG）的逐字转录，
//    与 FRIEND_PROFILES 的字段相互独立；卡面有而此处没有，代表被下面第 2、3 条拦下。
// 2. verse 只收「归属正确」的句子：本人作品，或明确题给/关于本人的他人作品，
//    他人作品必须在 verseSrc 里署真作者。设计稿把别人的句子挂在本人名下的一律不收录：
//      孟浩然卡 = 苏轼《饮湖上初晴后雨》、贺知章卡 = 李白《客中行》+ 查无出处句、
//      唐玄宗卡 = 王维《和贾舍人早朝大明宫之作》且「万国」印成「芳国」。
//    四言自拟赞语（李伯禽/李平阳/宗氏/高力士）不是诗，也不当名句上卡。
// 3. intro 只收没有史实错误的文案。有错的先不入库、由页面回落机械简介，错处见
//    校订表：岑参「字嘉州」（嘉州是其官职世称，不是字）、李阳冰简介里的「地方友」、
//    裴政简介末尾「此卡据人物档案呈现其地方官员形象」（制作说明漏进正文）、
//    杨贵妃简介第三句语法不通。
// 4. 典藏画：40 张原图 141 MB / 520px 4.7 MB，都超了小程序单包 2 MB 上限，
//    所以包内只内置 CARD_ART_LOCAL 的精选，其余等云存储/CDN 开通后走
//    CARD_ART_CDN_BASE，两处都取不到时页面回落到「头像 + 立轴」合成版式。

export type FriendCardEntry = {
	verse: string[]
	verseSrc: string
	intro: string
}

// 包内已有的典藏画（friends/static/cards/<key小写>.jpg）
// 640×960 JPEG 共 1.06 MB，加上 0.6 MB 头像，friends 分包实测 1.8 MB（上限 2 MB），
// 再加第 7 张就会顶包，所以其余 28 位有稿人物必须等 CDN
export const CARD_ART_LOCAL: string[] = ['dufu', 'wanglun', 'gaoshi', 'wangwei', 'cuiying', 'yuandanqiu']

// CDN 上已就绪的典藏画，开通后填入
export const CARD_ART_REMOTE: string[] = []

// 云存储/CDN 根地址，未开通时保持空串
export const CARD_ART_CDN_BASE = ''

export function friendCardArtUrl(key: string): string {
	if (CARD_ART_LOCAL.indexOf(key) >= 0) {
		return '/friends/static/cards/' + key.toLowerCase() + '.jpg'
	}
	if (CARD_ART_CDN_BASE.length > 0 && CARD_ART_REMOTE.indexOf(key) >= 0) {
		return CARD_ART_CDN_BASE + key.toLowerCase() + '.jpg'
	}
	return ''
}

export const FRIEND_CARD_DATA: Record<string, FriendCardEntry> = {
	dufu: {
		verse: ['安得广厦千万间，', '大庇天下寒士俱欢颜。'],
		verseSrc: '杜甫《茅屋为秋风所破歌》',
		intro: '杜甫，字子美，号少陵野老，唐代伟大现实主义诗人。其诗以沉郁顿挫、忧国忧民著称，被誉为“诗圣”。代表作有《春望》《登高》《三吏》《三别》等，被后世尊为中国文学史上最伟大的诗人之一。'
	},
	menghaoran: {
		verse: [],
		verseSrc: '',
		intro: '孟浩然，字浩然，襄州襄阳（今湖北襄阳）人。唐代山水田园诗人，与王维齐名，世称“王孟”。其诗清淡自然，意境悠远，代表作有《宿建德江》《春晓》等，善于描绘山水田园之美。'
	},
	gaoshi: {
		verse: ['莫愁前路无知己，', '天下谁人不识君。'],
		verseSrc: '高适《别董大》（其一）',
		intro: '高适，字达夫，唐代著名边塞诗人，与岑参齐名，有“高岑”之称。其诗多写边塞军旅生活，气势雄浑，情感悲壮，也有抒发抱负、寄托家国之作。'
	},
	wangchangling: {
		verse: ['我寄愁心与明月，', '随君直到夜郎西。'],
		verseSrc: '李白《闻王昌龄左迁龙标遥有此寄》',
		intro: '王昌龄，字少伯，盛唐著名边塞诗人，与李白、高适齐名，有“诗家夫子”之称。其诗以七绝见长，情怀激越，意境深远，被誉为“七绝圣手”。一生仕途坎坷，晚年被贬，诗风更添苍凉悲壮。'
	},
	censhen: {
		verse: ['忽如一夜春风来，', '千树万树梨花开。'],
		verseSrc: '岑参《白雪歌送武判官归京》',
		intro: ''
	},
	cuiying: {
		verse: ['昔人已乘黄鹤去，', '此地空余黄鹤楼。'],
		verseSrc: '崔颢《黄鹤楼》',
		intro: '崔颢，字子玉，唐代著名诗人。其诗气象雄浑，尤以《黄鹤楼》一诗著称，被誉为“唐人七律之冠”。才华横溢，作品多写景抒怀，意境深远。'
	},
	wangwei: {
		verse: ['空山新雨后，', '天气晚来秋。'],
		verseSrc: '王维《山居秋暝》',
		intro: '王维，字摩诘，唐代著名诗人、画家。以诗画双绝著称，诗风清丽淡远，有“诗佛”之称。代表作有《相思》《山居秋暝》等。'
	},
	xuanzong: {
		verse: [],
		verseSrc: '',
		intro: '唐玄宗，名李隆基，唐朝第七位皇帝（计入武则天）。在位期间开创开元盛世，政治清明，经济繁荣，文化昌盛，被后世誉为“开元之治”的缔造者。'
	},
	yangguifei: {
		verse: ['回眸一笑百媚生，', '六宫粉黛无颜色。'],
		verseSrc: '白居易《长恨歌》',
		intro: ''
	},
	gaolishi: {
		verse: [],
		verseSrc: '',
		intro: '高力士，唐玄宗时期的宦官，以忠诚谨慎、善于逢迎而闻名。初为宫廷内侍，后深得玄宗宠信，掌握禁军之权，在朝政中具有重要影响。'
	},
	liyong: {
		verse: [],
		verseSrc: '',
		intro: '李邕，字泰和，唐代书法家、官员。以书法名重一时，工正书、行书，笔力雄健，与颜真卿齐名，被誉为“书中豪杰”。为人刚直，官至北海太守，后遭贬谪，终老岭南。'
	},
	peizheng: {
		verse: [],
		verseSrc: '',
		intro: ''
	},
	hanzhun: {
		verse: [],
		verseSrc: '',
		intro: '韩准，唐代隐士，竹溪六逸之一。与李白等人交游，寄情山水，性情闲适，常于竹溪间饮酒赋诗。'
	},
	taomian: {
		verse: [],
		verseSrc: '',
		intro: '陶沔，竹溪六逸之一。性情质朴，寄情山水，常于竹林溪畔垂钓自娱，流露出山野隐者的闲适情怀。'
	},
	zhangshuming: {
		verse: [],
		verseSrc: '',
		intro: '张叔明，竹溪六逸之一。性情恬淡，寄情山林，常于云雾深山采药访幽，过着远离尘嚣的隐逸生活。'
	},
	lizhongxuan: {
		verse: [],
		verseSrc: '',
		intro: '李仲堪，李白族叔，唐代地方官员。以长辈之情关怀李白，书信往来间见温厚敦睦。'
	},
	liyangbing: {
		verse: [],
		verseSrc: '',
		intro: ''
	},
	weihao: {
		verse: [],
		verseSrc: '',
		intro: '魏颢，唐代文人，李白友人。曾跋涉远行寻访李白，编录其诗文，留下珍贵的交游与文献记录。'
	},
	wanglun: {
		verse: [],
		verseSrc: '',
		intro: '汪伦，唐代地方友人，仰慕李白才名，以盛情相邀相送结下诗缘。桃花潭送别之情，因《赠汪伦》而流传千古。'
	},
	hanchaozong: {
		verse: [],
		verseSrc: '',
		intro: '韩朝宗，唐代官员，以识才荐贤闻名。李白曾有“生不用封万户侯，但愿一识韩荆州”之句，表达对其知人善任的敬仰。'
	},
	cuiChengfu: {
		verse: [],
		verseSrc: '',
		intro: '崔成甫，唐代官员，与李白交游。月下对饮，把酒言欢，情谊中带着同病相怜的愁绪。'
	},
	zhaozong: {
		verse: [],
		verseSrc: '',
		intro: '赵蕤，唐代学者，李白曾从其学习纵横之术。其学识广博，精于韬略，著有《长短经》，后世常以纵横家称之。'
	},
	xufushi: {
		verse: [],
		verseSrc: '',
		intro: '许氏，唐代大家闺秀，温婉贤淑。与李白结为夫妻后，持家有道，相夫教子。虽历经人生波折，仍以柔情守护家庭，是李白生命中重要的伴侣。'
	},
	zongShi: {
		verse: [],
		verseSrc: '',
		intro: '宗氏，相门之女，才情坚韧，深明大义。与李白共历风雨，患难与共。素衣持卷，守望一生，终成传奇。'
	},
	liboqin: {
		verse: [],
		verseSrc: '',
		intro: '李伯禽，李白长子。承父诗稿，历经颠沛，坚守遗志。性情沉毅，才思不凡，为家族诗文之续。'
	},
	lipingyang: {
		verse: [],
		verseSrc: '',
		intro: '李平阳，李白长女。生性纯真，聪慧敏慧，常倚门远望。思父念亲，寄托于桃花春燕之间。'
	},
	hezhizhang: {
		verse: [],
		verseSrc: '',
		intro: ''
	},
	dongyanzi: {
		verse: [],
		verseSrc: '',
		intro: ''
	},
	yuandanqiu: {
		verse: [],
		verseSrc: '',
		intro: '元丹丘，唐代道士，李白友人。隐居嵩山颍阳，性情旷达，喜好山水与琴酒。李白多次访其隐居之所，诗中常见二人相交唱和之情。'
	},
	liuShi: {
		verse: [],
		verseSrc: '',
		intro: ''
	},
	lipolu: {
		verse: [],
		verseSrc: '',
		intro: '李颇黎，李白幼子。天真烂漫，聪颖可人，虽年幼却常伴父左右，承家之志。'
	},
	simachengzhen: {
		verse: [],
		verseSrc: '',
		intro: ''
	},
	wuyun: {
		verse: [],
		verseSrc: '',
		intro: '吴筠，唐代道士、诗人。学识渊博，崇尚道家思想，诗文清逸古雅，常以山林自然寄托超然之志。'
	},
	wuzhi: {
		verse: [],
		verseSrc: '',
		intro: '武十七谔，唐代武者，果敢刚毅。曾从军征战，屡立战功，力挽狂澜。乱世之中挺身而出，守护家国。其名虽不显，却为一代英勇之士。'
	},
	kongchaofu: {
		verse: [],
		verseSrc: '',
		intro: '孔巢父，唐代隐士，与李白等人交游，列名竹溪六逸。性情旷达，常与友人饮酒赋诗，寄情山水。'
	}
}
