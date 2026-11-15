// 朋友圈「友人行迹」数据 · 由网页版 js/friends_journey_data.js 的 window.ATLAS_LORE_DATA.HISTORICAL_JOURNEYS 机械抽取生成
// 站点坐标 screenX/screenY 由精确 Mercator 投影换算，与舆图其他图层同一套参数；请勿手工编辑
// 源文件第 378 行 descZh 内层双引号未转义（导致网页版该页解析失败），抽取时已改为全角引号，文本内容未变
// 生成时间 2026-11-10T12:33:34.022Z

export interface FriendJourneyStop {
	year: number
	eraZh: string
	coord: number[]
	labelPos: string
	ancientZh: string
	modernZh: string
	ancientEn: string
	modernEn: string
	titleZh: string
	titleEn: string
	descZh: string
	descEn: string
	quoteZh: string
	quoteEn: string
	stageId: number
	screenX: number
	screenY: number
}

// 遇合点。字段名以数据为准：抽取时源文件用的是 friend（李白方为 "libai"），
// 原先这里按 poet/poetKey/color 声明，与 5 条轨迹里 7 条真实记录的字段不符——按接口取值会拿到 undefined。
// tools/check_data.mjs 的 J1–J4 会盯住这条，别再改回去。
export interface FriendJourneyMeeting {
	year: number
	friend: string
	place: string
	coord: number[]
	screenX: number
	screenY: number
}

export interface FriendJourney {
	key: string
	dynastyKey: string
	color: string
	shortZh: string
	shortEn: string
	titleZh: string
	titleEn: string
	spanZh: string
	spanEn: string
	birthplace: any
	meetings: FriendJourneyMeeting[]
	stops: FriendJourneyStop[]
}

export const FRIEND_JOURNEYS: FriendJourney[] = [
	{
		key: "menghaoran",
		dynastyKey: "tang",
		color: "#6b8e4e",
		shortZh: "孟浩然山水行",
		shortEn: "Meng Haoran",
		titleZh: "孟浩然山水行迹",
		titleEn: "Meng Haoran's Landscape Journeys",
		spanZh: "689年 — 740年（武周永昌元年至唐开元二十八年）",
		spanEn: "689 CE – 740 CE (High Tang Dynasty)",
		stops: [
			{
				year: 689,
				eraZh: "永昌元年",
				coord: [112.14, 32.01],
				labelPos: "top",
				ancientZh: "襄州襄阳",
				modernZh: "湖北襄阳",
				ancientEn: "Xiangzhou, Xiangyang",
				modernEn: "Xiangyang, Hubei",
				titleZh: "生于襄阳·隐居鹿门",
				titleEn: "Birth in Xiangyang & Seclusion at Lumen",
				descZh: "孟浩然生于襄州襄阳（今湖北襄阳），少时隐居鹿门山，读书学剑，与友人张子容同隐于此。",
				descEn: "Meng Haoran was born in Xiangyang, Hubei. In his youth he lived in seclusion at Lumen Mountain, studying and practicing swordsmanship with his friend Zhang Rong.",
				quoteZh: "孟浩然《夜归鹿门歌》：'鹿门月照开烟树，忽到庞公栖隐处。'",
				quoteEn: "Meng Haoran, Night Return to Lumen: 'The moon at Lumen lights the misty trees, arriving suddenly at Pang Gong's hidden retreat.'",
				stageId: 1,
				screenX: 607.1,
				screenY: 433.1
			},
			{
				year: 712,
				eraZh: "先天元年",
				coord: [112.14, 32.01],
				labelPos: "right",
				ancientZh: "襄阳",
				modernZh: "湖北襄阳",
				ancientEn: "Xiangyang",
				modernEn: "Xiangyang, Hubei",
				titleZh: "壮游吴越·遍览名山",
				titleEn: "Youthful Travels to Wu-Yue",
				descZh: "二十余岁开始壮游，历吴越、泛湘沅，遍览江南名山胜水，写下众多山水名篇。",
				descEn: "In his twenties, Meng Haoran began extensive travels through Wu-Yue and Xiang-Yuan regions, visiting famous mountains and waters, composing many landscape poems.",
				quoteZh: "孟浩然《渡浙江问舟中人》：'潮落江平未有风，扁舟共济与君同。'",
				quoteEn: "Meng Haoran, Crossing the Zhe River: 'The tide has fallen, the river calm without wind; in a small boat we cross together, you and I.'",
				stageId: 1,
				screenX: 607.1,
				screenY: 433.1
			},
			{
				year: 725,
				eraZh: "开元十三年",
				coord: [114.3, 30.59],
				labelPos: "top",
				ancientZh: "江夏",
				modernZh: "湖北武汉",
				ancientEn: "Jiangxia",
				modernEn: "Wuhan, Hubei",
				titleZh: "江夏遇李白·黄鹤楼送别",
				titleEn: "Meeting Li Bai at Jiangxia & Farewell at Yellow Crane Tower",
				descZh: "在江夏遇见李白，两人一见如故，成为忘年交。李白在黄鹤楼送孟浩然去扬州，写下《黄鹤楼送孟浩然之广陵》。",
				descEn: "Met Li Bai at Jiangxia; the two became fast friends despite their age difference. Li Bai saw him off at Yellow Crane Tower, composing the famous poem 'Seeing Meng Haoran Off to Guangling'.",
				quoteZh: "李白《黄鹤楼送孟浩然之广陵》：'故人西辞黄鹤楼，烟花三月下扬州。孤帆远影碧空尽，唯见长江天际流。'",
				quoteEn: "Li Bai, Seeing Meng Haoran Off to Guangling: 'My friend says goodbye at Yellow Crane Tower, in misty March of flowers going down to Yangzhou. His lone sail's distant shadow fades into blue sky, only the Yangtze River flows to the horizon.'",
				stageId: 2,
				screenX: 635.5,
				screenY: 455
			},
			{
				year: 728,
				eraZh: "开元十六年",
				coord: [108.94, 34.26],
				labelPos: "top",
				ancientZh: "长安",
				modernZh: "陕西西安",
				ancientEn: "Chang'an",
				modernEn: "Xi'an, Shaanxi",
				titleZh: "入长安应举·不遇还山",
				titleEn: "Entering Chang'an for Imperial Examination & Returning in Failure",
				descZh: "赴长安应进士举，不第。在太学赋诗，名动公卿，然终未获赏识，黯然还乡。",
				descEn: "Went to Chang'an for the imperial examination but failed. His poems at the Imperial Academy moved the ministers, but he received no appointment and returned home in disappointment.",
				quoteZh: "孟浩然《岁暮归南山》：'北阙休上书，南山归敝庐。不才明主弃，多病故人疏。'",
				quoteEn: "Meng Haoran, Returning to South Mountain at Year's End: 'No more memorials to the northern palace; I return to my humble hut by the southern mountain. Untalented, the bright lord rejects me; much ill, old friends grow distant.'",
				stageId: 2,
				screenX: 565,
				screenY: 397.8
			},
			{
				year: 740,
				eraZh: "开元二十八年",
				coord: [112.14, 32.01],
				labelPos: "bottom",
				ancientZh: "襄阳",
				modernZh: "湖北襄阳",
				ancientEn: "Xiangyang",
				modernEn: "Xiangyang, Hubei",
				titleZh: "卒于襄阳·山水长存",
				titleEn: "Death at Xiangyang & Enduring Landscape Legacy",
				descZh: "因背疽发作，卒于襄阳南园，年五十二。一生未仕，以山水诗闻名于世，与王维并称'王孟'。",
				descEn: "Died of a back abscess at his South Garden in Xiangyang, aged fifty-two. Never held office, but became famous for landscape poetry, paired with Wang Wei as 'Wang-Meng'.",
				quoteZh: "孟浩然《春晓》：'春眠不觉晓，处处闻啼鸟。夜来风雨声，花落知多少。'",
				quoteEn: "Meng Haoran, Spring Dawn: 'In spring sleep, unaware of dawn; everywhere hearing birds sing. Last night's sounds of wind and rain—how many flowers have fallen?'",
				stageId: 3,
				screenX: 607.1,
				screenY: 433.1
			}
		],
		birthplace: {
			coord: [112.14, 32.01],
			name: "襄阳"
		},
		meetings: [
			{
				year: 725,
				friend: "libai",
				place: "江夏",
				coord: [114.3, 30.59],
				screenX: 635.5,
				screenY: 455
			}
		]
	},
	{
		key: "dufu",
		dynastyKey: "tang",
		color: "#8b4513",
		shortZh: "杜甫漂泊行",
		shortEn: "Du Fu",
		titleZh: "杜甫漂泊行迹",
		titleEn: "Du Fu's Wandering Life",
		spanZh: "712年 — 770年（唐先天元年至唐代宗大历五年）",
		spanEn: "712 CE – 770 CE (High to Mid Tang Dynasty)",
		stops: [
			{
				year: 712,
				eraZh: "先天元年",
				coord: [116.4, 34.8],
				labelPos: "top",
				ancientZh: "洛阳巩县",
				modernZh: "河南巩义",
				ancientEn: "Gongxian, Luoyang",
				modernEn: "Gongyi, Henan",
				titleZh: "生于巩县·诗圣之始",
				titleEn: "Birth at Gongxian & Beginning of the Poet-Sage",
				descZh: "杜甫生于洛阳巩县（今河南巩义），出身官宦世家，祖父杜审言为初唐著名诗人。",
				descEn: "Du Fu was born in Gongxian near Luoyang (modern Gongyi, Henan), into an official family. His grandfather Du Shenyan was a famous early Tang poet.",
				quoteZh: "杜甫《进雕赋表》：'臣之近代陵夷，公侯之贵磨灭，鼎铭之勋不复烜耀于明时。'",
				quoteEn: "Du Fu, Memorial on Presenting the Diao Fu: 'In recent generations my family has declined; the nobility of dukes and marquises has been erased.'",
				stageId: 1,
				screenX: 663.2,
				screenY: 389.2
			},
			{
				year: 731,
				eraZh: "开元十九年",
				coord: [118.78, 32.04],
				labelPos: "right",
				ancientZh: "金陵",
				modernZh: "江苏南京",
				ancientEn: "Jinling",
				modernEn: "Nanjing, Jiangsu",
				titleZh: "壮游吴越·金陵怀古",
				titleEn: "Youthful Travels in Wu-Yue",
				descZh: "二十岁开始壮游吴越，历金陵、姑苏，渡浙江，泛若耶溪，登天姥山，历时四年。",
				descEn: "At twenty, Du Fu began extensive travels through Wu-Yue, visiting Jinling, Gusu, crossing the Zhe River, sailing on Ruoye Stream, and climbing Tianmu Mountain over four years.",
				quoteZh: "杜甫《壮游》：'往昔十四五，出游翰墨场。斯文崔魏徒，以我似班扬。'",
				quoteEn: "Du Fu, A Bold Journey: 'In years past at fourteen or fifteen, I traveled among literary circles. Those masters Cui and Wei regarded me as a second Ban Gu or Yang Xiong.'",
				stageId: 1,
				screenX: 694.5,
				screenY: 432.7
			},
			{
				year: 744,
				eraZh: "开元二十九年",
				coord: [112.45, 34.62],
				labelPos: "top",
				ancientZh: "洛阳",
				modernZh: "河南洛阳",
				ancientEn: "Luoyang",
				modernEn: "Luoyang, Henan",
				titleZh: "洛阳遇李白·诗坛双星会",
				titleEn: "Meeting Li Bai at Luoyang & Conjunction of Poetic Stars",
				descZh: "在洛阳首次遇见李白，两人同游梁宋，寻仙访道，饮酒赋诗，结下深厚友谊。这是中国文学史上最伟大的诗人之交。",
				descEn: "First met Li Bai in Luoyang. The two traveled together through Liang-Song, seeking immortals and the Dao, drinking and composing poetry, forging a deep friendship—the greatest poet friendship in Chinese literary history.",
				quoteZh: "杜甫《赠李白》：'秋来相顾尚飘蓬，未就丹砂愧葛洪。痛饮狂歌空度日，飞扬跋扈为谁雄。'",
				quoteEn: "Du Fu, For Li Bai: 'In autumn we meet, both still tumbleweeds; the cinnabar elixir unachieved, I blush before Ge Hong. We drink hard and sing wildly, vainly passing the days—whose champion in our soaring arrogance?'",
				stageId: 2,
				screenX: 611.2,
				screenY: 392
			},
			{
				year: 755,
				eraZh: "天宝十四载",
				coord: [108.94, 34.26],
				labelPos: "left",
				ancientZh: "长安",
				modernZh: "陕西西安",
				ancientEn: "Chang'an",
				modernEn: "Xi'an, Shaanxi",
				titleZh: "困守长安·安史乱起",
				titleEn: "Stranded in Chang'an & the An Lushan Rebellion",
				descZh: "困守长安十年，仅得右卫率府兵曹参军小官。安史之乱爆发，长安陷落，杜甫携家逃难。",
				descEn: "Stranded in Chang'an for ten years, receiving only a minor post as registrar at the Right Guard Rate Command. When the An Lushan Rebellion erupted and Chang'an fell, Du Fu fled with his family.",
				quoteZh: "杜甫《春望》：'国破山河在，城春草木深。感时花溅泪，恨别鸟惊心。'",
				quoteEn: "Du Fu, Spring Prospect: 'The nation is shattered, mountains and rivers remain; in the city in spring, grasses and trees grow deep. Moved by the times, flowers shed tears; hating separation, birds startle the heart.'",
				stageId: 3,
				screenX: 565,
				screenY: 397.8
			},
			{
				year: 759,
				eraZh: "乾元二年",
				coord: [104.07, 30.67],
				labelPos: "top",
				ancientZh: "成都",
				modernZh: "四川成都",
				ancientEn: "Chengdu",
				modernEn: "Chengdu, Sichuan",
				titleZh: "卜居草堂·浣花溪畔",
				titleEn: "Settling at the Thatched Cottage by Flower-Washing Stream",
				descZh: "入蜀，在成都西郊浣花溪畔建草堂，暂得安居。写下《春夜喜雨》《茅屋为秋风所破歌》等名篇。",
				descEn: "Entered Shu and built a thatched cottage by Flower-Washing Stream in western Chengdu, finding temporary peace. Composed famous works including 'Spring Rain on a Night' and 'Song of the Thatched Cottage Broken by Autumn Wind'.",
				quoteZh: "杜甫《春夜喜雨》：'好雨知时节，当春乃发生。随风潜入夜，润物细无声。'",
				quoteEn: "Du Fu, Spring Rain on a Night: 'Good rain knows the season, when spring comes it falls.随风潜入夜，润物细无声.'",
				stageId: 4,
				screenX: 500.9,
				screenY: 453.8
			},
			{
				year: 770,
				eraZh: "大历五年",
				coord: [112.94, 28.23],
				labelPos: "bottom",
				ancientZh: "潭州",
				modernZh: "湖南长沙",
				ancientEn: "Tanzhou",
				modernEn: "Changsha, Hunan",
				titleZh: "漂泊而终·诗史千秋",
				titleEn: "Death in Wandering & Immortal Poetic Legacy",
				descZh: "离开成都后漂泊荆楚，最终卒于潭州至岳阳舟中，年五十九。被后世尊为'诗圣'，其诗被称为'诗史'。",
				descEn: "After leaving Chengdu, wandered through Jing-Chu, finally dying in a boat between Tanzhou and Yueyang, aged fifty-nine. Later honored as the 'Poet-Sage', his works called 'Poetic History'.",
				quoteZh: "杜甫《登高》：'万里悲秋常作客，百年多病独登台。艰难苦恨繁霜鬓，潦倒新停浊酒杯。'",
				quoteEn: "Du Fu, Climbing High: 'Ten thousand miles from home, sad in autumn, always a guest; a hundred years of illness, alone I climb the terrace. Hardship and regret have frosted my temples; in decline, I've lately stopped my cup of muddy wine.'",
				stageId: 5,
				screenX: 617.6,
				screenY: 490.7
			}
		],
		birthplace: {
			coord: [116.4, 34.8],
			name: "巩县"
		},
		meetings: [
			{
				year: 744,
				friend: "libai",
				place: "洛阳",
				coord: [112.45, 34.62],
				screenX: 611.2,
				screenY: 392
			},
			{
				year: 744,
				friend: "gaoshi",
				place: "梁宋",
				coord: [115.65, 34.44],
				screenX: 653.3,
				screenY: 394.9
			}
		]
	},
	{
		key: "gaoshi",
		dynastyKey: "tang",
		color: "#b22222",
		shortZh: "高适边塞行",
		shortEn: "Gao Shi",
		titleZh: "高适边塞行迹",
		titleEn: "Gao Shi's Frontier Journeys",
		spanZh: "704年 — 765年（唐长安四年至唐代宗永泰元年）",
		spanEn: "704 CE – 765 CE (High to Mid Tang Dynasty)",
		stops: [
			{
				year: 704,
				eraZh: "长安四年",
				coord: [115.13, 36.03],
				labelPos: "top",
				ancientZh: "渤海蓨县",
				modernZh: "河北景县",
				ancientEn: "Tiao County, Bohai",
				modernEn: "Jingxian, Hebei",
				titleZh: "生于渤海·少贫落魄",
				titleEn: "Birth in Bohai & Humble Youth",
				descZh: "高适生于渤海蓨县（今河北景县），少时家贫，落拓不事生产，性落拓不拘小节。",
				descEn: "Gao Shi was born in Tiao County, Bohai (modern Jingxian, Hebei). In youth his family was poor; he was shiftless and did not manage livelihood, carefree and unconstrained by small matters.",
				quoteZh: "高适《别董大》：'千里黄云白日曛，北风吹雁雪纷纷。莫愁前路无知己，天下谁人不识君。'",
				quoteEn: "Gao Shi, Farewell to Dong Da: 'A thousand miles of yellow clouds, the white sun dims; north wind blows geese through falling snow. Do not worry that ahead you'll have no friends—who in the world does not know you?'",
				stageId: 1,
				screenX: 646.4,
				screenY: 369.3
			},
			{
				year: 737,
				eraZh: "开元二十五年",
				coord: [108.94, 34.26],
				labelPos: "right",
				ancientZh: "长安",
				modernZh: "陕西西安",
				ancientEn: "Chang'an",
				modernEn: "Xi'an, Shaanxi",
				titleZh: "入长安·应举不第",
				titleEn: "Entering Chang'an & Failing the Examination",
				descZh: "入长安应举，不第。后北游燕赵，欲投身边幕，亦无所遇。",
				descEn: "Went to Chang'an for the examination but failed. Later traveled north to Yan-Zhao, hoping to join a frontier military staff, but found no opportunity.",
				quoteZh: "高适《营州歌》：'营州少年厌原野，狐裘蒙茸猎城下。虏酒千钟不醉人，胡儿十岁能骑马。'",
				quoteEn: "Gao Shi, Song of Yingzhou: 'The youths of Yingzhou are satisfied with the plains; in fox-fur robes they hunt below the city walls. A thousand cups of barbarian wine cannot intoxicate; the Hu children at ten can ride horses.'",
				stageId: 1,
				screenX: 565,
				screenY: 397.8
			},
			{
				year: 744,
				eraZh: "天宝三载",
				coord: [115.65, 34.44],
				labelPos: "top",
				ancientZh: "梁宋",
				modernZh: "河南商丘",
				ancientEn: "Liang-Song",
				modernEn: "Shangqiu, Henan",
				titleZh: "遇李白杜甫·三贤同游",
				titleEn: "Meeting Li Bai and Du Fu: Three Sages Travel Together",
				descZh: "在梁宋遇见李白、杜甫，三人同游，猎于孟诸泽，饮酒赋诗，登吹台怀古。这是唐代文学史上最著名的三人同游。",
				descEn: "Met Li Bai and Du Fu at Liang-Song. The three traveled together, hunted at Mengzhu Marsh, drank and composed poetry, and climbed Chui Tai to reflect on antiquity—the most famous trio journey in Tang literary history.",
				quoteZh: "杜甫《昔游》：'昔者与高李，晚登单父台。'",
				quoteEn: "Du Fu, Former Journey: 'In former times with Gao and Li, we climbed the Shanfu Terrace in the evening.'",
				stageId: 2,
				screenX: 653.3,
				screenY: 394.9
			},
			{
				year: 753,
				eraZh: "天宝十二载",
				coord: [102.74, 36.56],
				labelPos: "left",
				ancientZh: "河西",
				modernZh: "甘肃武威",
				ancientEn: "Hexi",
				modernEn: "Wuwei, Gansu",
				titleZh: "赴河西·哥舒翰幕府",
				titleEn: "Going to Hexi & Joining Geshu Han's Staff",
				descZh: "赴河西节度使哥舒翰幕府，任掌书记。亲历边塞，写下大量边塞诗，诗风雄浑悲壮。",
				descEn: "Joined the staff of Geshu Han, military governor of Hexi, as registrar. Personally experienced the frontier and wrote many frontier poems in a vigorous and tragic style.",
				quoteZh: "高适《燕歌行》：'汉家烟尘在东北，汉将辞家破残贼。男儿本自重横行，天子非常赐颜色。'",
				quoteEn: "Gao Shi, The Ballad of Yan: 'Han dust and smoke rise in the northeast; Han generals leave home to crush the remnant foe. Men by nature value ranging far; the emperor shows exceptional favor.'",
				stageId: 3,
				screenX: 483.4,
				screenY: 360.6
			},
			{
				year: 756,
				eraZh: "天宝十五载",
				coord: [108.94, 34.26],
				labelPos: "bottom",
				ancientZh: "长安",
				modernZh: "陕西西安",
				ancientEn: "Chang'an",
				modernEn: "Xi'an, Shaanxi",
				titleZh: "从玄宗入蜀·安史之乱",
				titleEn: "Following the Emperor to Shu During the An Lushan Rebellion",
				descZh: "安史之乱起，从玄宗入蜀。后历任淮南节度使、蜀州刺史等职，成为唐代诗人中官位最高者。",
				descEn: "When the An Lushan Rebellion erupted, followed Emperor Xuanzong to Shu. Later served as military governor of Huainan, prefect of Shuzhou, becoming the highest-ranking official among Tang poets.",
				quoteZh: "高适《登陇》：'陇头流水急，水急行难渡。半入隗嚣营，傍侵酒泉路。'",
				quoteEn: "Gao Shi, Climbing Long: 'The waters at Long head rush fast; the current swift makes crossing hard. Half flows into Wei Xiao's camp; beside it encroaches the road to Jiuquan.'",
				stageId: 4,
				screenX: 565,
				screenY: 397.8
			},
			{
				year: 765,
				eraZh: "永泰元年",
				coord: [108.94, 34.26],
				labelPos: "top",
				ancientZh: "长安",
				modernZh: "陕西西安",
				ancientEn: "Chang'an",
				modernEn: "Xi'an, Shaanxi",
				titleZh: "卒于长安·边塞诗魂",
				titleEn: "Death at Chang'an & Soul of Frontier Poetry",
				descZh: "卒于长安，赠礼部尚书，谥曰忠。高适是唐代边塞诗派的代表，与岑参并称'高岑'。",
				descEn: "Died in Chang'an, posthumously granted the title of Minister of Rites, given the posthumous name 'Zhong' (Loyal). Gao Shi is the representative of the Tang frontier poetry school, paired with Cen Shen as 'Gao-Cen'.",
				quoteZh: "高适《塞上听吹笛》：'雪净胡天牧马还，月明羌笛戍楼间。借问梅花何处落，风吹一夜满关山。'",
				quoteEn: "Gao Shi, Hearing a Flute on the Frontier: 'Snow has cleared the Hu sky, herders return with horses; moon-bright, Qiang flutes sound between the garrison towers. Ask where the plum blossoms have fallen—wind blows them all night through the mountain passes.'",
				stageId: 5,
				screenX: 565,
				screenY: 397.8
			}
		],
		birthplace: {
			coord: [115.13, 36.03],
			name: "蓨县"
		},
		meetings: [
			{
				year: 744,
				friend: "libai",
				place: "梁宋",
				coord: [115.65, 34.44],
				screenX: 653.3,
				screenY: 394.9
			},
			{
				year: 744,
				friend: "dufu",
				place: "梁宋",
				coord: [115.65, 34.44],
				screenX: 653.3,
				screenY: 394.9
			}
		]
	},
	{
		key: "wangchangling",
		dynastyKey: "tang",
		color: "#4682b4",
		shortZh: "王昌龄边塞行",
		shortEn: "Wang Changling",
		titleZh: "王昌龄边塞行迹",
		titleEn: "Wang Changling's Frontier Journeys",
		spanZh: "698年 — 757年（唐圣历元年至唐至德二载）",
		spanEn: "698 CE – 757 CE (High Tang Dynasty)",
		stops: [
			{
				year: 698,
				eraZh: "圣历元年",
				coord: [108.94, 34.26],
				labelPos: "top",
				ancientZh: "长安",
				modernZh: "陕西西安",
				ancientEn: "Chang'an",
				modernEn: "Xi'an, Shaanxi",
				titleZh: "生于长安·七绝圣手",
				titleEn: "Birth at Chang'an & Master of Seven-Character Quatrains",
				descZh: "王昌龄生于长安（今陕西西安），字少伯。盛唐著名边塞诗人，后人誉为“七绝圣手”。",
				descEn: "Wang Changling was born in Chang'an (modern Xi'an, Shaanxi), courtesy name Shaobo. A famous High Tang frontier poet, later honored as the 'Sage of Seven-Character Quatrains'.",
				quoteZh: "王昌龄《出塞》：'秦时明月汉时关，万里长征人未还。但使龙城飞将在，不教胡马度阴山。'",
				quoteEn: "Wang Changling, On the Frontier: 'The moon of Qin, the passes of Han; ten thousand miles of march, men not yet returned. If only the Dragon City's flying generals were here—they would not let Hu horses cross the Yin Mountains.'",
				stageId: 1,
				screenX: 565,
				screenY: 397.8
			},
			{
				year: 727,
				eraZh: "开元十五年",
				coord: [112.45, 34.62],
				labelPos: "right",
				ancientZh: "洛阳",
				modernZh: "河南洛阳",
				ancientEn: "Luoyang",
				modernEn: "Luoyang, Henan",
				titleZh: "进士及第·校书郎",
				titleEn: "Passing the Imperial Examination & Becoming an Editorial Corrector",
				descZh: "进士及第，授校书郎。后迁汜水尉，再迁江宁丞。",
				descEn: "Passed the imperial examination and was appointed editorial corrector. Later promoted to sheriff of Sishui, then magistrate of Jiangning.",
				quoteZh: "王昌龄《芙蓉楼送辛渐》：'寒雨连江夜入吴，平明送客楚山孤。洛阳亲友如相问，一片冰心在玉壶。'",
				quoteEn: "Wang Changling, Seeing Xin Jian Off at Furong Tower: 'Cold rain joins the river, entering Wu at night; at dawn I send off a guest, Chu mountains lonely. If relatives in Luoyang ask after me—a heart of ice in a jade vessel.'",
				stageId: 2,
				screenX: 611.2,
				screenY: 392
			},
			{
				year: 738,
				eraZh: "开元二十六年",
				coord: [118.78, 32.04],
				labelPos: "left",
				ancientZh: "江宁",
				modernZh: "江苏南京",
				ancientEn: "Jiangning",
				modernEn: "Nanjing, Jiangsu",
				titleZh: "贬江宁·诗家天子",
				titleEn: "Demotion to Jiangning & 'Emperor of Poetry'",
				descZh: "贬为江宁丞。在江宁与李白、高适等诗人交游，被殷璠称为'诗家天子'。",
				descEn: "Demoted to magistrate of Jiangning. There he associated with poets Li Bai, Gao Shi and others. Yin Fan called him the 'Emperor of Poetry'.",
				quoteZh: "王昌龄《从军行七首·其四》：'青海长云暗雪山，孤城遥望玉门关。黄沙百战穿金甲，不破楼兰终不还。'",
				quoteEn: "Wang Changling, Military Campaign Series IV: 'Qinghai's long clouds darken the snowy mountains; from the lone city we gaze toward Yumen Pass. Yellow sand through a hundred battles has pierced our golden armor—we will not break Loulan and will not return.'",
				stageId: 3,
				screenX: 694.5,
				screenY: 432.7
			},
			{
				year: 748,
				eraZh: "天宝七载",
				coord: [109.92, 30.33],
				labelPos: "bottom",
				ancientZh: "龙标",
				modernZh: "湖南黔阳",
				ancientEn: "Longbiao",
				modernEn: "Qianyang, Hunan",
				titleZh: "贬龙标·我寄愁心与明月",
				titleEn: "Demotion to Longbiao & 'I Send My Sorrowful Heart to the Bright Moon'",
				descZh: "再贬为龙标尉。李白闻讯后写下《闻王昌龄左迁龙标遥有此寄》：'我寄愁心与明月，随风直到夜郎西。'",
				descEn: "Demoted again to尉 of Longbiao. When Li Bai heard the news, he composed 'Hearing of Wang Changling's Demotion to Longbiao, Sent from Afar': 'I send my sorrowful heart to the bright moon, following the wind all the way west of Yelang.'",
				quoteZh: "李白《闻王昌龄左迁龙标遥有此寄》：'杨花落尽子规啼，闻道龙标过五溪。我寄愁心与明月，随风直到夜郎西。'",
				quoteEn: "Li Bai, Hearing of Wang Changling's Demotion to Longbiao: 'Willow catkins have fallen, the cuckoo cries; I hear you've passed the five streams to Longbiao. I send my sorrowful heart to the bright moon; it follows the wind all the way west of Yelang.'",
				stageId: 4,
				screenX: 577.9,
				screenY: 459
			},
			{
				year: 757,
				eraZh: "至德二载",
				coord: [117.38, 32.92],
				labelPos: "top",
				ancientZh: "濠州",
				modernZh: "安徽凤阳",
				ancientEn: "Haozhou",
				modernEn: "Fengyang, Anhui",
				titleZh: "遇害濠州·边塞诗魂",
				titleEn: "Death at Haozhou & Soul of Frontier Poetry",
				descZh: "安史之乱中，在濠州被刺史闾丘晓杀害。后张镐欲杖杀闾丘晓，晓曰：'有亲，乞贷余命。'镐曰：'王昌龄之亲，欲与谁养乎？'",
				descEn: "During the An Lushan Rebellion, was killed at Haozhou by the inspector Lüqiu Xiao. Later, Zhang Gao wanted to execute Lüqiu Xiao, who said: 'I have parents, please spare my life.' Zhang Gao replied: 'Wang Changling's parents—who will care for them?'",
				quoteZh: "王昌龄《采莲曲》：'荷叶罗裙一色裁，芙蓉向脸两边开。乱入池中看不见，闻歌始觉有人来。'",
				quoteEn: "Wang Changling, Lotus-Picking Song: 'Lotus leaves and silk skirts, all one color cut; lotus flowers toward faces, opening on both sides. Entering the pool in confusion, they cannot be seen; hearing songs, one realizes someone has come.'",
				stageId: 5,
				screenX: 676.1,
				screenY: 419
			}
		],
		birthplace: {
			coord: [108.94, 34.26],
			name: "长安"
		},
		meetings: [
			{
				year: 738,
				friend: "libai",
				place: "江宁",
				coord: [118.78, 32.04],
				screenX: 694.5,
				screenY: 432.7
			}
		]
	},
	{
		key: "hezhizhang",
		dynastyKey: "tang",
		color: "#9370db",
		shortZh: "贺知章归乡行",
		shortEn: "He Zhizhang",
		titleZh: "贺知章归乡行迹",
		titleEn: "He Zhizhang's Return to Hometown Journey",
		spanZh: "659年 — 744年（唐显庆四年至唐天宝三载）",
		spanEn: "659 CE – 744 CE (Early to High Tang Dynasty)",
		stops: [
			{
				year: 659,
				eraZh: "显庆四年",
				coord: [120.16, 29.97],
				labelPos: "top",
				ancientZh: "越州永兴",
				modernZh: "浙江萧山",
				ancientEn: "Yuezhou, Yongxing",
				modernEn: "Xiaoshan, Zhejiang",
				titleZh: "生于永兴·四明狂客",
				titleEn: "Birth at Yongxing & the 'Madman of Siming'",
				descZh: "贺知章生于越州永兴（今浙江萧山），字季真，晚年自号“四明狂客”、“秘书外监”。",
				descEn: "He Zhizhang was born in Yongxing, Yuezhou (modern Xiaoshan, Zhejiang), courtesy name Jizhen. In later years he called himself the 'Madman of Siming' and 'External Supervisor of the Secretariat'.",
				quoteZh: "贺知章《咏柳》：'碧玉妆成一树高，万条垂下绿丝绦。不知细叶谁裁出，二月春风似剪刀。'",
				quoteEn: "He Zhizhang, Ode to Willows: 'Like green jade adorns a tall tree; ten thousand branches hang down green silk ribbons. Who could have cut these fine leaves? The second month's spring wind is like scissors.'",
				stageId: 1,
				screenX: 712.6,
				screenY: 464.5
			},
			{
				year: 695,
				eraZh: "证圣元年",
				coord: [108.94, 34.26],
				labelPos: "right",
				ancientZh: "长安",
				modernZh: "陕西西安",
				ancientEn: "Chang'an",
				modernEn: "Xi'an, Shaanxi",
				titleZh: "进士及第·朝廷重臣",
				titleEn: "Passing the Examination & Becoming a Court Official",
				descZh: "进士及第，初授国子四门博士，后迁太常博士。历任礼部侍郎、秘书监、太子宾客等职。",
				descEn: "Passed the examination, initially appointed as doctoral lecturer at the National University, later promoted to doctoral at the Court of Imperial Sacrifices. Served as Vice Minister of Rites, Director of the Secretariat, and Guest of the Crown Prince.",
				quoteZh: "贺知章《回乡偶书二首·其一》：'少小离家老大回，乡音无改鬓毛衰。儿童相见不相识，笑问客从何处来。'",
				quoteEn: "He Zhizhang, Casual Writings on Returning Home I: 'Left home young, returned old; my accent unchanged, my temples thin. Children see me but don't know me; laughing they ask where this guest has come from.'",
				stageId: 2,
				screenX: 565,
				screenY: 397.8
			},
			{
				year: 742,
				eraZh: "天宝元年",
				coord: [108.94, 34.26],
				labelPos: "top",
				ancientZh: "长安",
				modernZh: "陕西西安",
				ancientEn: "Chang'an",
				modernEn: "Xi'an, Shaanxi",
				titleZh: "遇李白·金龟换酒·谪仙人",
				titleEn: "Meeting Li Bai: Trading the Golden Turtle for Wine & 'Banished Immortal'",
				descZh: "在长安遇见李白，读其《蜀道难》，惊为天人，解下身上金龟换酒与李白共饮，称其为'谪仙人'。这一称号从此伴随李白一生。",
				descEn: "Met Li Bai in Chang'an. Reading 'The Hard Road to Shu', he was astonished, calling Li Bai a 'Banished Immortal'. He traded his golden turtle ornament for wine to drink with Li Bai. This title accompanied Li Bai throughout his life.",
				quoteZh: "李白《对酒忆贺监二首·序》：'太子宾客贺公，于长安紫极宫一见余，呼余为谪仙人，因解金龟换酒为乐。'",
				quoteEn: "Li Bai, Preface to Drinking Wine in Memory of Secretary He: 'Guest of the Crown Prince, Secretary He, upon seeing me at the Purple Pole Palace in Chang'an, called me a Banished Immortal, and traded his golden turtle for wine to drink in joy.'",
				stageId: 3,
				screenX: 565,
				screenY: 397.8
			},
			{
				year: 744,
				eraZh: "天宝三载",
				coord: [120.16, 29.97],
				labelPos: "bottom",
				ancientZh: "越州",
				modernZh: "浙江绍兴",
				ancientEn: "Yuezhou",
				modernEn: "Shaoxing, Zhejiang",
				titleZh: "辞官归乡·千秋狂客",
				titleEn: "Resigning and Returning Home & the Eternal Madman",
				descZh: "请辞归乡，玄宗赐镜湖剡川一曲，诏令供帐东门，百僚饯行。归乡后卒于永兴，年八十六。",
				descEn: "Requested to resign and return home. Emperor Xuanzong granted him a bend in Mirror Lake and Shanchuan Stream, ordered provisions set up at the eastern gate, and all officials saw him off. After returning home, died at Yongxing, aged eighty-six.",
				quoteZh: "贺知章《回乡偶书二首·其二》：'离别家乡岁月多，近来人事半消磨。惟有门前镜湖水，春风不改旧时波。'",
				quoteEn: "He Zhizhang, Casual Writings on Returning Home II: 'Separated from my hometown for many years; lately, human affairs half worn away. Only the Mirror Lake water before my gate—its spring wind waves unchanged from old times.'",
				stageId: 4,
				screenX: 712.6,
				screenY: 464.5
			}
		],
		birthplace: {
			coord: [120.16, 29.97],
			name: "永兴"
		},
		meetings: [
			{
				year: 742,
				friend: "libai",
				place: "长安",
				coord: [108.94, 34.26],
				screenX: 565,
				screenY: 397.8
			}
		]
	}
]

export const FRIEND_BIRTHPLACES = [
	{
		key: "menghaoran",
		name: "孟浩然山水行",
		birthplace: {
			coord: [112.14, 32.01],
			name: "襄阳"
		},
		color: "#6b8e4e"
	},
	{
		key: "dufu",
		name: "杜甫漂泊行",
		birthplace: {
			coord: [116.4, 34.8],
			name: "巩县"
		},
		color: "#8b4513"
	},
	{
		key: "gaoshi",
		name: "高适边塞行",
		birthplace: {
			coord: [115.13, 36.03],
			name: "蓨县"
		},
		color: "#b22222"
	},
	{
		key: "wangchangling",
		name: "王昌龄边塞行",
		birthplace: {
			coord: [108.94, 34.26],
			name: "长安"
		},
		color: "#4682b4"
	},
	{
		key: "hezhizhang",
		name: "贺知章归乡行",
		birthplace: {
			coord: [120.16, 29.97],
			name: "永兴"
		},
		color: "#9370db"
	}
]
