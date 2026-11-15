export interface Poem {
  title: string
  line?: string
}

export interface Episode {
  id: string
  title: string
  story: string
  people?: string[]
  poems?: Poem[]
  writings?: { title: string; line?: string }[]
}

export interface Scene {
  id: string
  name: string
  locationId: string
  locationName: string
  screenX: number
  screenY: number
  year: string
  background: string
  province: string
  eraZh: string
  region: string
  summary: string
  sceneEvents: string[]
  episodes: Episode[]
}

export interface Stage {
  id: string
  name: string
  years: string
  theme: string
  color: string
  scenes: Scene[]
}

export const LIBAI_LOCATIONS: Record<string, { name: string; lng: number; lat: number; x: number; y: number }> = {
  suiye:      { name: '碎叶',     lng: 75.3,  lat: 42.8, x: 122.4, y: 253.8 },
  qinglian:   { name: '青莲乡',   lng: 104.9, lat: 31.8, x: 511.8, y: 436.4 },
  kuangshan:  { name: '匡山',     lng: 104.8, lat: 31.9, x: 510.5, y: 434.8 },
  daitianshan:{ name: '戴天山',   lng: 104.7, lat: 32.0, x: 509.2, y: 433.3 },
  emei:       { name: '峨眉山',   lng: 103.5, lat: 29.6, x: 493.4, y: 470.1 },
  yuzhou:     { name: '渝州',     lng: 106.5, lat: 29.6, x: 532.9, y: 470.1 },
  jingmen:    { name: '荆门',     lng: 112.2, lat: 30.4, x: 607.9, y: 457.9 },
  jiangling:  { name: '江陵',     lng: 112.2, lat: 30.3, x: 607.9, y: 459.4 },
  anlu:       { name: '安陆',     lng: 113.6, lat: 31.3, x: 626.3, y: 444.1 },
  jiangxia:   { name: '江夏',     lng: 114.3, lat: 30.5, x: 635.5, y: 456.4 },
  xiangyang:  { name: '襄阳',     lng: 112.1, lat: 32.0, x: 606.6, y: 433.3 },
  changan:    { name: '长安',     lng: 108.9, lat: 34.3, x: 564.5, y: 397.1 },
  zhongnan:   { name: '终南山',   lng: 108.9, lat: 34.0, x: 564.5, y: 401.9 },
  luoyang:    { name: '洛阳',     lng: 112.4, lat: 34.6, x: 610.5, y: 392.4 },
  songshan:   { name: '嵩山',     lng: 113.1, lat: 34.5, x: 619.7, y: 394.0 },
  liangyuan:  { name: '梁园',     lng: 114.3, lat: 34.4, x: 635.5, y: 395.6 },
  rencheng:   { name: '任城',   lng: 116.59, lat: 35.41, x: 665.7, y: 379.3 },
  culai:      { name: '徂徕山',   lng: 117.3, lat: 36.0, x: 675.0, y: 369.8 },
  taian:      { name: '泰安',     lng: 117.1, lat: 36.2, x: 672.4, y: 366.5 },
  yanzhou:    { name: '兖州',     lng: 117.6, lat: 35.6, x: 678.9, y: 376.3 },
  jinan:      { name: '济南',     lng: 117.0, lat: 36.7, x: 671.1, y: 358.4 },
  kaifeng:    { name: '开封',     lng: 114.3, lat: 34.8, x: 635.5, y: 389.2 },
  shangqiu:   { name: '商丘',     lng: 115.7, lat: 34.4, x: 653.9, y: 395.6 },
  xuanzhou:   { name: '宣城',     lng: 118.8, lat: 30.9, x: 694.7, y: 450.3 },
  jingting:   { name: '敬亭山',   lng: 118.8, lat: 31.0, x: 694.7, y: 448.7 },
  jingxian:   { name: '泾县',     lng: 118.4, lat: 30.7, x: 689.5, y: 453.3 },
  taohuatan:  { name: '桃花潭',   lng: 118.3, lat: 30.5, x: 688.2, y: 456.4 },
  jinling:    { name: '金陵',     lng: 118.8, lat: 32.1, x: 694.7, y: 431.7 },
  yangzhou:   { name: '扬州',     lng: 119.4, lat: 32.4, x: 702.6, y: 427.1 },
  youzhou:    { name: '幽州',     lng: 116.4, lat: 40.0, x: 663.2, y: 303.0 },
  longbiao:   { name: '龙标',     lng: 110.0, lat: 27.3, x: 578.9, y: 504.5 },
  lushan:     { name: '庐山',     lng: 116.0, lat: 29.6, x: 657.9, y: 470.1 },
  xunyang:    { name: '浔阳',     lng: 116.0, lat: 29.7, x: 657.9, y: 468.6 },
  yelang:     { name: '夜郎',     lng: 106.8, lat: 28.0, x: 536.8, y: 494.1 },
  baidi:      { name: '白帝城',   lng: 109.5, lat: 31.0, x: 572.4, y: 448.7 },
  dangtu:     { name: '当涂',     lng: 118.5, lat: 31.6, x: 690.8, y: 439.5 }
}

export const LIBAI_TRAJECTORY: Stage[] = [
  {
    id: 'stage_1',
    name: '蜀中',
    years: '701—725',
    theme: '山中的少年，出发前的练习',
    color: '#4a7c59',
    scenes: [
      {
        id: 'scene_1_1',
        name: '青莲乡的少年',
        locationId: 'qinglian',
        locationName: '绵州昌隆县青莲乡',
        screenX: 511.8,
        screenY: 436.4,
        year: '约705—715年',
        background: '五岁发蒙，十岁通诗书，十五岁已有诗赋获名流推崇。少年李白在青莲乡度过读书习剑的时光。',
        province: '四川省江油市',
        eraZh: '长安元年',
        region: '剑南道 · 绵州 · 昌隆县',
        summary: '蜀中腹地，涪江之滨，山清水秀，号"绵州昌隆"',
        sceneEvents: [
          '701年 李白降生于绵州昌隆县青莲乡',
          '约705年 五岁发蒙，始读六甲',
          '约710年 十岁通诗书，兼观百家',
          '约715年 十五岁已有诗赋，获名流推崇'
        ],
        episodes: [
          {
            id: 'ep_1_1_1',
            title: '五岁发蒙',
            story: '李白五岁开始读书识字，展现出过人的天赋。父亲李客教导他诵读经典，他过目成诵，才华早露。',
            people: ['李客（父）'],
            poems: []
          },
          {
            id: 'ep_1_1_2',
            title: '十岁通诗书',
            story: '十岁时已通晓《诗经》《尚书》等儒家经典，同时涉猎诸子百家，尤其喜好道家著作和神仙故事。',
            people: [],
            poems: []
          },
          {
            id: 'ep_1_1_3',
            title: '十五观奇书',
            story: '十五岁时已读遍百家之书，写下"十五观奇书，作赋凌相如"的自述，志向远大，以司马相如为超越目标。',
            people: [],
            poems: [
              { title: '赠张相镐（其二）', line: '十五观奇书，作赋凌相如' }
            ]
          }
        ]
      },
      {
        id: 'scene_1_2',
        name: '匡山从学',
        locationId: 'kuangshan',
        locationName: '匡山（今四川江油）',
        screenX: 510.5,
        screenY: 434.8,
        year: '约715—720年',
        background: '与东严子隐于岷山之阳，养奇禽千计；从赵蕤学纵横术，习王霸之略。',
        province: '四川省江油市',
        eraZh: '开元三年',
        region: '剑南道 · 绵州 · 匡山',
        summary: '岷山余脉，林木幽深，道观隐修之所',
        sceneEvents: [
          '约715年 从赵蕤学纵横术、《长短经》',
          '约717年 与东严子同隐岷山之阳，养奇禽千计'
        ],
        episodes: [
          {
            id: 'ep_1_2_1',
            title: '隐居岷山',
            story: '李白与东严子隐居在岷山之阳，养奇禽千计，呼唤它们就在手掌中取食。这段隐居生活培养了他对自然的热爱和超脱的性格。',
            people: ['东严子'],
            poems: []
          },
          {
            id: 'ep_1_2_2',
            title: '从赵蕤学纵横术',
            story: '跟随纵横家赵蕤学习《长短经》，研习纵横捭阖之术和王霸之略。这段学习深刻影响了李白一生的政治抱负和处世方式。',
            people: ['赵蕤'],
            poems: [],
            writings: [
              { title: '长短经（赵蕤著）' }
            ]
          }
        ]
      },
      {
        id: 'scene_1_3',
        name: '戴天山访道',
        locationId: 'daitianshan',
        locationName: '戴天山（今四川江油）',
        screenX: 509.2,
        screenY: 433.3,
        year: '约718年',
        background: '十八岁读书戴天山，寻道士不遇，留下名篇。',
        province: '四川省江油市',
        eraZh: '开元六年',
        region: '剑南道 · 绵州 · 戴天山',
        summary: '山势高耸，道观隐于林间，清幽绝俗',
        sceneEvents: [
          '718年 十八岁读书戴天山，访道士不遇，作同名诗'
        ],
        episodes: [
          {
            id: 'ep_1_3_1',
            title: '读书戴天山',
            story: '李白十八岁时在戴天山读书求学。一日寻访山中的道士，却未能相遇，只见犬吠水声、桃花带露的清幽山景，写下此诗。',
            people: [],
            poems: [
              { title: '访戴天山道士不遇', line: '犬吠水声中，桃花带露浓。树深时见鹿，溪午不闻钟。' }
            ]
          }
        ]
      },
      {
        id: 'scene_1_4',
        name: '登峨眉，下渝州',
        locationId: 'emei',
        locationName: '峨眉山 → 渝州',
        screenX: 493.4,
        screenY: 470.1,
        year: '724年',
        background: '二十四岁游峨眉，沿江东下，准备出蜀远游。',
        province: '四川省峨眉山市',
        eraZh: '开元十二年',
        region: '剑南道 · 嘉州 · 峨眉县',
        summary: '蜀中第一仙山，佛教圣地，高出五岳',
        sceneEvents: [
          '724年 二十四岁游峨眉，夜宿山寺',
          '724年 乘舟沿平羌江南下，出蜀远游'
        ],
        episodes: [
          {
            id: 'ep_1_4_1',
            title: '夜宿峨眉',
            story: '李白乘舟沿平羌江南下，夜宿峨眉山附近。半轮秋月映在江水中，引发他辞亲远游的壮志与离愁。',
            people: [],
            poems: [
              { title: '峨眉山月歌', line: '峨眉山月半轮秋，影入平羌江水流。夜发清溪向三峡，思君不见下渝州。' }
            ]
          }
        ]
      },
      {
        id: 'scene_1_5',
        name: '渡荆门，别蜀中',
        locationId: 'jingmen',
        locationName: '荆门（今湖北宜都）',
        screenX: 607.9,
        screenY: 457.9,
        year: '724—725年',
        background: '船出三峡，天地骤然打开。二十五岁的李白从此告别蜀中，开始了一生的漫游。',
        province: '湖北省宜都市',
        eraZh: '开元十三年',
        region: '山南东道 · 峡州 · 宜都',
        summary: '长江出三峡之门户，荆楚西塞，山川形胜',
        sceneEvents: [
          '725年 二十五岁出蜀，渡荆门，辞别故乡'
        ],
        episodes: [
          {
            id: 'ep_1_5_1',
            title: '辞亲远游',
            story: '李白乘舟穿过三峡，来到荆门山。眼前突然从险峻的峡谷变为开阔的平原，长江奔流入广阔的原野。他写下此诗，告别蜀中故乡。',
            people: [],
            poems: [
              { title: '渡荆门送别', line: '渡远荆门外，来从楚国游。山随平野尽，江入大荒流。月下飞天镜，云生结海楼。仍怜故乡水，万里送行舟。' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'stage_2',
    name: '安陆',
    years: '725—742',
    theme: '成家者的乡愁，求仕者的碰壁',
    color: '#6b5b95',
    scenes: [
      {
        id: 'scene_2_1',
        name: '江陵遇司马承祯',
        locationId: 'jiangling',
        locationName: '江陵（今湖北荆州）',
        screenX: 607.9,
        screenY: 459.4,
        year: '725年',
        background: '出蜀后于江陵遇道士司马承祯，被赞"有仙风道骨，可与神游八极之表"。',
        province: '湖北省荆州市',
        eraZh: '开元十三年',
        region: '山南东道 · 荆州 · 江陵府',
        summary: '楚国故都，南船北马之要冲，商贸繁盛',
        sceneEvents: [
          '725年 于江陵遇道士司马承祯，获赠"仙风道骨"之赞'
        ],
        episodes: [
          {
            id: 'ep_2_1_1',
            title: '仙风道骨',
            story: '李白在江陵遇到著名道士司马承祯。司马承祯见李白相貌清奇，赞叹他"有有仙风道骨，可与神游八极之表"。李白深受鼓舞，写下《大鹏遇希有鸟赋》。',
            people: ['司马承祯'],
            poems: [],
            writings: [
              { title: '大鹏遇希有鸟赋' }
            ]
          }
        ]
      },
      {
        id: 'scene_2_2',
        name: '酒隐安陆',
        locationId: 'anlu',
        locationName: '安州安陆·白兆山',
        screenX: 626.3,
        screenY: 444.1,
        year: '727—740年',
        background: '与前宰相许圉师孙女成婚，构石室于白兆山桃花岩，开山田，读书耕种，以此为家十余年。',
        province: '湖北省安陆市',
        eraZh: '开元十五年',
        region: '淮南道 · 安州 · 安陆县',
        summary: '白兆山桃花岩，安州形胜之地，许家旧宅所在',
        sceneEvents: [
          '727年 入赘前宰相许圉师家',
          '727—736年 "酒隐安陆，蹉跎十年"',
          '730年 第一次入长安求仕'
        ],
        episodes: [
          {
            id: 'ep_2_2_1',
            title: '入赘许家',
            story: '李白在安陆与前宰相许圉师的孙女成婚。许家虽已家道中落，但仍为名门望族。李白入赘许家，开始了"酒隐安陆"的生活。',
            people: ['许氏（妻）', '许圉师（岳父祖父）'],
            poems: []
          },
          {
            id: 'ep_2_2_2',
            title: '白兆山读书',
            story: '李白在桃花岩构石室，开山田，一边读书一边耕种。这段隐居生活虽然清贫，却是他创作的重要积累期。',
            people: [],
            poems: [
              { title: '安陆白兆山桃花岩寄刘侍御绾', line: '云卧三十年，好闲复爱仙。峰峦绕阶砌，松桂聒庭轩。' }
            ]
          }
        ]
      },
      {
        id: 'scene_2_3',
        name: '江夏送孟浩然',
        locationId: 'jiangxia',
        locationName: '江夏（今武汉）',
        screenX: 635.5,
        screenY: 456.4,
        year: '730年',
        background: '孟浩然东下广陵，李白送至江边，写下千古送别名篇。',
        province: '湖北省武汉市',
        eraZh: '开元十八年',
        region: '淮南道 · 鄂州 · 江夏',
        summary: '黄鹤楼耸立于蛇山之巅，长江与汉水交汇之处',
        sceneEvents: [
          '730年 于黄鹤楼送孟浩然东下广陵'
        ],
        episodes: [
          {
            id: 'ep_2_3_1',
            title: '黄鹤楼送别',
            story: '春天，李白在黄鹤楼送别好友孟浩然。孟浩然将乘舟东下扬州，李白目送他的船消失在长江尽头，写下这首传诵千古的送别诗。',
            people: ['孟浩然'],
            poems: [
              { title: '黄鹤楼送孟浩然之广陵', line: '故人西辞黄鹤楼，烟花三月下扬州。孤帆远影碧空尽，唯见长江天际流。' }
            ]
          }
        ]
      },
      {
        id: 'scene_2_4',
        name: '初入长安，终南求仕',
        locationId: 'changan',
        locationName: '长安·终南山',
        screenX: 564.5,
        screenY: 397.1,
        year: '730—731年',
        background: '第一次入长安，寓玉真公主别馆，遍谒王公大臣，终无结果。',
        province: '陕西省西安市',
        eraZh: '开元十八年',
        region: '关内道 · 京兆府 · 长安城',
        summary: '唐大帝都，太极宫、大明宫、兴庆宫巍峨耸立',
        sceneEvents: [
          '730年 第一次入长安，寓终南山玉真公主别馆',
          '731年 遍谒王公大臣，求仕无果'
        ],
        episodes: [
          {
            id: 'ep_2_4_1',
            title: '终南别业',
            story: '李白来到长安，寓居于终南山玉真公主的别馆中。他四处拜谒王公大臣，希望得到引荐入仕，却屡遭冷遇。',
            people: ['玉真公主'],
            poems: []
          },
          {
            id: 'ep_2_4_2',
            title: '求仕碰壁',
            story: '在长安的求仕之路处处碰壁。李白虽才华横溢，却因没有科举功名和权贵引荐，始终无法进入仕途。最终失望离开长安。',
            people: [],
            poems: [
              { title: '行路难（其一）', line: '金樽清酒斗十千，玉盘珍羞直万钱。停杯投箸不能食，拔剑四顾心茫然。' }
            ]
          }
        ]
      },
      {
        id: 'scene_2_5',
        name: '嵩山访元丹丘',
        locationId: 'songshan',
        locationName: '嵩山颍阳（今河南登封）',
        screenX: 619.7,
        screenY: 394.0,
        year: '731—732年',
        background: '离京后至嵩山访道友元丹丘，暮秋滞留洛阳。',
        province: '河南省登封市',
        eraZh: '开元十九年',
        region: '河南道 · 河南府 · 嵩山颍阳',
        summary: '五岳之中岳，佛道圣地，天下之中',
        sceneEvents: [
          '731年 离长安后访道友元丹丘于嵩山',
          '731年 暮秋滞留洛阳'
        ],
        episodes: [
          {
            id: 'ep_2_5_1',
            title: '嵩山修道',
            story: '李白离开长安后来到嵩山，拜访道友元丹丘。两人在嵩山颍阳谈玄论道，饮酒赋诗。这段经历加深了李白的道家思想。',
            people: ['元丹丘'],
            poems: [
              { title: '题元丹丘山居', line: '故人栖东山，自爱丘中趣。松月夜窗虚，清风满山路。' }
            ]
          }
        ]
      },
      {
        id: 'scene_2_6',
        name: '梁园抒怀',
        locationId: 'liangyuan',
        locationName: '梁园（今河南开封）',
        screenX: 635.5,
        screenY: 395.6,
        year: '732年',
        background: '第一次入长安失败后东下梁园，登吹台，怀古抒怀。',
        province: '河南省开封市',
        eraZh: '开元二十年',
        region: '河南道 · 汴州 · 开封',
        summary: '汉代梁孝王旧苑，水竹婆娑，吹台怀古胜地',
        sceneEvents: [
          '732年 东下梁园，登吹台怀古，作《梁园吟》'
        ],
        episodes: [
          {
            id: 'ep_2_6_1',
            title: '梁园怀古',
            story: '李白来到开封梁园，登上汉代梁孝王的吹台，缅怀古人。想到自己的抱负无法实现，写下感慨之作。',
            people: [],
            poems: [
              { title: '梁园吟', line: '我浮黄河去京阙，挂席欲进波连山。天长水阔厌远涉，访古始及平台间。' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'stage_3',
    name: '长安',
    years: '742—744',
    theme: '被"看见"的三年，也是被"使用"的三年',
    color: '#c9372c',
    scenes: [
      {
        id: 'scene_3_1',
        name: '竹溪六逸',
        locationId: 'culai',
        locationName: '徂徕山（今山东泰安）',
        screenX: 675.0,
        screenY: 369.8,
        year: '约740—742年',
        background: '与孔巢父、韩准等隐于徂徕山竹溪，纵酒酣歌，号"竹溪六逸"。',
        province: '山东省泰安市',
        eraZh: '开元二十八年',
        region: '河南道 · 兖州 · 徂徕山',
        summary: '齐鲁名山，竹溪幽谷，隐士啸咏之所',
        sceneEvents: [
          '约740年 与孔巢父等六人隐于徂徕山竹溪，号"竹溪六逸"',
          '约741年 移家东鲁'
        ],
        episodes: [
          {
            id: 'ep_3_1_1',
            title: '竹溪隐居',
            story: '李白移家东鲁后，与孔巢父、韩准、裴政、张叔明、陶沔六人隐于徂徕山竹溪，每日纵酒酣歌，啸傲林泉，时人号为"竹溪六逸"。',
            people: ['孔巢父', '韩准', '裴政', '张叔明', '陶沔'],
            poems: []
          }
        ]
      },
      {
        id: 'scene_3_2',
        name: '奉诏入京，紫极宫遇贺知章',
        locationId: 'changan',
        locationName: '长安·紫极宫',
        screenX: 564.5,
        screenY: 397.1,
        year: '742年',
        background: '玄宗下诏征召，李白入京。贺知章读《蜀道难》未竟，呼为"谪仙人"，解金龟换酒。',
        province: '陕西省西安市',
        eraZh: '天宝元年',
        region: '关内道 · 京兆府 · 长安城',
        summary: '唐大帝都，太极宫、大明宫、兴庆宫巍峨耸立',
        sceneEvents: [
          '742年 玄宗诏李白入京，供奉翰林',
          '742年 贺知章读《蜀道难》，呼为"谪仙人"'
        ],
        episodes: [
          {
            id: 'ep_3_2_1',
            title: '谪仙人',
            story: '李白四十二岁时，因玉真公主和贺知章的推荐，唐玄宗下诏征召入京。贺知章在紫极宫见到李白，读其《蜀道难》，惊叹未竟，呼为"谪仙人"，解下身上金龟换酒同饮。',
            people: ['唐玄宗', '贺知章', '玉真公主'],
            poems: [
              { title: '蜀道难', line: '蜀道之难，难于上青天，使人听此凋朱颜！' }
            ]
          },
          {
            id: 'ep_3_2_2',
            title: '南陵别儿童',
            story: '李白接到诏书后，兴高采烈地告别家人。"仰天大笑出门去，我辈岂是蓬蒿人"，满是对未来的憧憬。',
            people: [],
            poems: [
              { title: '南陵别儿童入京', line: '仰天大笑出门去，我辈岂是蓬蒿人。' }
            ]
          }
        ]
      },
      {
        id: 'scene_3_3',
        name: '沉香亭奉旨填词',
        locationId: 'changan',
        locationName: '长安·兴庆宫沉香亭',
        screenX: 564.5,
        screenY: 397.1,
        year: '743年',
        background: '玄宗与杨贵妃赏牡丹，召李白写《清平调》三章。',
        province: '陕西省西安市',
        eraZh: '天宝二年',
        region: '关内道 · 京兆府 · 兴庆宫沉香亭',
        summary: '天子便殿，牡丹国色，沉香亭北倚栏杆',
        sceneEvents: [
          '743年 玄宗与杨贵妃赏牡丹，召李白作《清平调》三章'
        ],
        episodes: [
          {
            id: 'ep_3_3_1',
            title: '清平调三章',
            story: '春日，玄宗与杨贵妃在兴庆宫沉香亭赏牡丹。李白奉旨作《清平调》三章，以"云想衣裳花想容"开篇，将杨贵妃比作天仙，传为千古名篇。据说李白当时醉意朦胧，由宦官高力士为其脱靴。',
            people: ['唐玄宗', '杨贵妃', '高力士'],
            poems: [
              { title: '清平调·其一', line: '云想衣裳花想容，春风拂槛露华浓。若非群玉山头见，会向瑶台月下逢。' },
              { title: '清平调·其二', line: '一枝红艳露凝香，云雨巫山枉断肠。借问汉宫谁得似，可怜飞燕倚新妆。' },
              { title: '清平调·其三', line: '名花倾国两相欢，长得君王带笑看。解释春风无限恨，沉香亭北倚栏杆。' }
            ]
          }
        ]
      },
      {
        id: 'scene_3_4',
        name: '翰林院读书遣闷',
        locationId: 'changan',
        locationName: '长安·翰林院',
        screenX: 564.5,
        screenY: 397.1,
        year: '743—744年',
        background: '供奉翰林期间，遭谗见疏，预感将离开长安。',
        province: '陕西省西安市',
        eraZh: '天宝三载',
        region: '关内道 · 京兆府 · 翰林院',
        summary: '御用文人待诏之所，草诏制诰，伴君侧近',
        sceneEvents: [
          '743—744年 供奉翰林，遭谗见疏',
          '744年 被玄宗"赐金放还"'
        ],
        episodes: [
          {
            id: 'ep_3_4_1',
            title: '赐金放还',
            story: '李白在翰林院仅一年多，便因遭高力士等人谗毁，被玄宗"赐金放还"。他的政治抱负终究未能实现，带着失望离开长安。',
            people: ['高力士', '唐玄宗'],
            poems: [
              { title: '行路难（其二）', line: '大道如青天，我独不得出。' }
            ]
          }
        ]
      },
      {
        id: 'scene_3_5',
        name: '灞陵送别',
        locationId: 'changan',
        locationName: '长安·灞陵',
        screenX: 564.5,
        screenY: 397.1,
        year: '744年',
        background: '离开长安，东郊灞陵送别友人，开始新的漫游。',
        province: '陕西省西安市',
        eraZh: '天宝三载',
        region: '关内道 · 京兆府 · 灞陵',
        summary: '东出长安要道，灞桥折柳送别之地',
        sceneEvents: [
          '744年 离开长安，灞陵送别友人，开始新的漫游'
        ],
        episodes: [
          {
            id: 'ep_3_5_1',
            title: '灞陵折柳',
            story: '李白离开长安时，在灞陵与友人告别。灞桥折柳是唐代送别的传统，李白在此写下送别诗，告别这段短暂而辉煌的翰林生涯。',
            people: [],
            poems: [
              { title: '灞陵行送别', line: '送君灞陵亭，灞水流浩浩。上有无花之古树，下有伤心之春草。' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'stage_4',
    name: '漫游',
    years: '744—755',
    theme: '把失意撑成最壮阔的诗',
    color: '#d4a017',
    scenes: [
      {
        id: 'scene_4_1',
        name: '洛阳遇杜甫',
        locationId: 'luoyang',
        locationName: '洛阳',
        screenX: 610.5,
        screenY: 392.4,
        year: '744年',
        background: '离开长安后于洛阳结识杜甫，中国文学史上最伟大的相遇。',
        province: '河南省洛阳市',
        eraZh: '天宝三载',
        region: '河南道 · 河南府 · 东都洛阳',
        summary: '唐朝东都，牡丹花城，洛水穿城而过',
        sceneEvents: [
          '744年 于洛阳结识杜甫，闻一多称为"日月相会"'
        ],
        episodes: [
          {
            id: 'ep_4_1_1',
            title: '李杜相遇',
            story: '天宝三载（744年），李白在洛阳遇到三十三岁的杜甫。两位中国最伟大的诗人从此结下深厚友谊。闻一多称这次相遇为"日月相会"，"四千年的历史里，除了孔子见老子，没有比这两人的会面更重大、更神圣了。"',
            people: ['杜甫'],
            poems: [
              { title: '赠李白', line: '秋来相顾尚飘蓬，未就丹砂愧葛洪。痛饮狂歌空度日，飞扬跋扈为谁雄。' }
            ]
          }
        ]
      },
      {
        id: 'scene_4_2',
        name: '梁宋三人同游',
        locationId: 'shangqiu',
        locationName: '宋州梁园（今河南商丘）',
        screenX: 653.9,
        screenY: 395.6,
        year: '744年',
        background: '李白、杜甫、高适三人同游梁园、吹台、孟诸，饮酒赋诗，纵论天下。',
        province: '河南省商丘市',
        eraZh: '天宝三载',
        region: '河南道 · 宋州 · 睢阳',
        summary: '古宋国之地，梁宋之间，孟诸泽畔',
        sceneEvents: [
          '744年 与杜甫、高适同游梁宋，登吹台，射猎孟诸'
        ],
        episodes: [
          {
            id: 'ep_4_2_1',
            title: '三贤同游',
            story: '李白与杜甫、高适三人同游梁宋。他们登吹台，游梁园，射猎孟诸泽，饮酒赋诗，纵论天下大事。这是唐代文学史上最灿烂的一次聚会。',
            people: ['杜甫', '高适'],
            poems: [
              { title: '遣怀', line: '忆昔与李白，相逢梁宋间。两公壮藻思，得我色敷腴。' }
            ]
          }
        ]
      },
      {
        id: 'scene_4_3',
        name: '李杜重逢与分别',
        locationId: 'rencheng',
        locationName: '任城（今山东济宁）',
        screenX: 665.7,
        screenY: 379.3,
        year: '745年',
        background: '与杜甫在任城重逢，同游齐鲁，秋冬在鲁郡分别。',
        province: '山东省济宁市',
        eraZh: '天宝四载',
        region: '河南道 · 兖州 · 任城',
        summary: '鲁中名城，斗酒诗百篇之地',
        sceneEvents: [
          '745年 与杜甫在任城重逢，同游齐鲁',
          '745年 秋冬于鲁郡石门分别，此后二人再未相见'
        ],
        episodes: [
          {
            id: 'ep_4_3_1',
            title: '齐鲁之游',
            story: '李白与杜甫在齐鲁重逢，同游齐鲁大地。秋天在鲁郡分别时，两人依依不舍，互赠诗篇。这次分别后，两位诗人再未见面。',
            people: ['杜甫'],
            poems: [
              { title: '鲁郡东石门送杜二甫', line: '醉别复几日，登临遍池台。何时石门路，重有金樽开。' },
              { title: '沙丘城下寄杜甫', line: '我来竟何事，高卧沙丘城。城边有古树，日夕连秋声。鲁酒不可醉，齐歌空复情。思君若汶水，浩荡寄南征。' }
            ]
          }
        ]
      },
      {
        id: 'scene_4_4',
        name: '宣城敬亭山',
        locationId: 'jingting',
        locationName: '宣城·敬亭山（今安徽宣城）',
        screenX: 694.7,
        screenY: 448.7,
        year: '约750—755年',
        background: '往来宣城，独坐敬亭山，写下千古名篇。',
        province: '安徽省宣城市',
        eraZh: '天宝九载',
        region: '江南道 · 宣州 · 敬亭山',
        summary: '江南诗山，谢朓曾赋，众峰如屏',
        sceneEvents: [
          '约750—753年 往来宣城，独坐敬亭山'
        ],
        episodes: [
          {
            id: 'ep_4_4_1',
            title: '独坐敬亭',
            story: '李白晚年往来宣城，独坐敬亭山上。经历了人生的起起落落，此刻他与山相对，感受到一种超越世俗的宁静。"相看两不厌，只有敬亭山"，成为千古名句。',
            people: [],
            poems: [
              { title: '独坐敬亭山', line: '众鸟高飞尽，孤云独去闲。相看两不厌，只有敬亭山。' }
            ]
          }
        ]
      },
      {
        id: 'scene_4_5',
        name: '桃花潭遇汪伦',
        locationId: 'taohuatan',
        locationName: '泾县桃花潭（今安徽泾县）',
        screenX: 688.2,
        screenY: 456.4,
        year: '约755年',
        background: '汪伦以"十里桃花，万家酒店"相邀，临走踏歌送行。',
        province: '安徽省泾县',
        eraZh: '天宝十四载',
        region: '江南道 · 宣州 · 泾县桃花潭',
        summary: '泾水之滨，深潭碧透，汪伦送别之地',
        sceneEvents: [
          '约755年 汪伦以"十里桃花、万家酒店"相邀',
          '临别汪伦踏歌相送'
        ],
        episodes: [
          {
            id: 'ep_4_5_1',
            title: '踏歌送行',
            story: '泾县豪士汪伦慕李白之名，以"先生好游乎？此地有十里桃花。先生好饮乎？此地有万家酒店"相邀。李白欣然前往，发现桃花潭并无桃花，"万家酒店"只是一户姓万的酒店。李白大笑，两人结下深厚友谊。临别时，汪伦在岸上踏歌送行。',
            people: ['汪伦'],
            poems: [
              { title: '赠汪伦', line: '李白乘舟将欲行，忽闻岸上踏歌声。桃花潭水深千尺，不及汪伦送我情。' }
            ]
          }
        ]
      },
      {
        id: 'scene_4_6',
        name: '北上幽州探边',
        locationId: 'youzhou',
        locationName: '幽州（今北京）',
        screenX: 663.2,
        screenY: 303.0,
        year: '约752年',
        background: '赴幽州探安禄山虚实，目睹其练兵备战，预感大乱将至。',
        province: '北京市',
        eraZh: '天宝十一载',
        region: '河北道 · 幽州 · 范阳',
        summary: '北方重镇，安禄山范阳节度使驻地，边塞雄关',
        sceneEvents: [
          '752年 北上幽州，目睹安禄山练兵备战',
          '752年 忧时局将乱，作《北风行》'
        ],
        episodes: [
          {
            id: 'ep_4_6_1',
            title: '幽州探边',
            story: '李白北上幽州，本欲投身边塞立功。在幽州，他亲眼目睹安禄山练兵备战的场景，感受到叛乱的阴云正在聚集。他写下《北风行》等诗，暗示对时局的忧虑。',
            people: ['安禄山'],
            poems: [
              { title: '北风行', line: '烛龙栖寒门，光曜犹旦开。日月照之何不及此？惟有北风号怒天上来。' }
            ]
          }
        ]
      },
      {
        id: 'scene_4_7',
        name: '寄王昌龄',
        locationId: 'longbiao',
        locationName: '漫游途中（寄往龙标）',
        screenX: 578.9,
        screenY: 504.5,
        year: '约749年',
        background: '闻王昌龄远贬龙标，寄诗遥慰。',
        province: '湖南省洪江市',
        eraZh: '天宝七载',
        region: '江南道 · 巫州 · 龙标县',
        summary: '五溪蛮地，夜郎之西，远谪之所',
        sceneEvents: [
          '约748年 闻王昌龄被贬龙标尉，寄诗遥慰'
        ],
        episodes: [
          {
            id: 'ep_4_7_1',
            title: '闻讯寄诗',
            story: '李白听闻好友王昌龄被贬为龙标尉，写下此诗遥寄慰问。以明月寄托思念之情，成为送别诗中的千古名篇。',
            people: ['王昌龄'],
            poems: [
              { title: '闻王昌龄左迁龙标遥有此寄', line: '杨花落尽子规啼，闻道龙标过五溪。我寄愁心与明月，随风直到夜郎西。' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'stage_5',
    name: '终老',
    years: '755—762',
    theme: '轻舟、孤山与折翼的大鹏',
    color: '#4a5568',
    scenes: [
      {
        id: 'scene_5_1',
        name: '避地庐山',
        locationId: 'lushan',
        locationName: '庐山（今江西九江）',
        screenX: 657.9,
        screenY: 470.1,
        year: '755—756年',
        background: '安史之乱爆发，携家南奔，隐于庐山屏风叠。',
        province: '江西省九江市',
        eraZh: '天宝十四载',
        region: '江南道 · 江州 · 庐山',
        summary: '匡庐奇秀甲天下，屏风叠云，佛道仙踪',
        sceneEvents: [
          '755年 安史之乱爆发，携家南奔入庐山',
          '755年 隐于庐山屏风叠'
        ],
        episodes: [
          {
            id: 'ep_5_1_1',
            title: '庐山避难',
            story: '天宝十四载（755年），安史之乱爆发。李白携家南奔，隐居于庐山屏风叠。战火纷飞中，他写下许多忧国忧民的诗篇。',
            people: [],
            poems: [
              { title: '古风·其十九', line: '西上莲花山，迢迢见明星。素手把芙蓉，虚步蹑太清。霓裳曳广带，飘拂升天行。邀我登云台，高揖卫叔卿。恍恍与之去，驾鸿凌紫冥。俯视洛阳川，茫茫走胡兵。流血涂野草，豺狼尽冠缨。' }
            ]
          }
        ]
      },
      {
        id: 'scene_5_2',
        name: '入永王幕府',
        locationId: 'xunyang',
        locationName: '永王军中（浔阳一带）',
        screenX: 657.9,
        screenY: 468.6,
        year: '756—757年',
        background: '永王李璘东巡，李白入幕，作《永王东巡歌》。',
        province: '江西省九江市',
        eraZh: '至德元载',
        region: '江南道 · 江州 · 浔阳',
        summary: '长江南岸，浔阳古城，永王东巡途经之地',
        sceneEvents: [
          '756年 永王李璘三遣使请李白入幕',
          '756年 作《永王东巡歌》十一首'
        ],
        episodes: [
          {
            id: 'ep_5_2_1',
            title: '从璘东巡',
            story: '至德元载（756年），永王李璘奉玄宗之命东巡，途经庐山，三次遣人请李白入幕。李白怀着平定叛乱、建功立业的抱负，欣然加入永王幕府，写下《永王东巡歌》十一首。',
            people: ['永王李璘'],
            poems: [
              { title: '永王东巡歌（其十一）', line: '试借君王玉马鞭，指挥戎虏坐琼筵。南风一扫胡尘静，西入长安到日边。' }
            ]
          }
        ]
      },
      {
        id: 'scene_5_3',
        name: '浔阳狱中',
        locationId: 'xunyang',
        locationName: '浔阳（今江西九江）',
        screenX: 657.9,
        screenY: 468.6,
        year: '757年',
        background: '永王兵败，李白被囚于浔阳狱中。',
        province: '江西省九江市',
        eraZh: '至德二载',
        region: '江南道 · 江州 · 浔阳狱',
        summary: '永王案牵连，身陷囹圄之地',
        sceneEvents: [
          '757年 永王兵败，李白受牵连入浔阳狱',
          '758年 经郭子仪等营救，判流放夜郎'
        ],
        episodes: [
          {
            id: 'ep_5_3_1',
            title: '身陷囹圄',
            story: '至德二载（757年），永王兵败被杀。李白受牵连被捕入浔阳狱中，面临"附逆"的重罪。在狱中，他写下多首诗篇表达悲愤之情。后经郭子仪等人营救，得以流放代替死刑。',
            people: ['永王李璘', '郭子仪'],
            poems: [
              { title: '万愤词投魏郎中', line: '南冠君子，呼天而啼。恋高堂而不见兮，涕淫淫其若霰。' }
            ]
          }
        ]
      },
      {
        id: 'scene_5_4',
        name: '白帝城遇赦',
        locationId: 'baidi',
        locationName: '白帝城（今重庆奉节）',
        screenX: 572.4,
        screenY: 448.7,
        year: '759年',
        background: '流放夜郎途中，行至白帝城遇赦，乘舟东下江陵。',
        province: '重庆市奉节县',
        eraZh: '乾元二年',
        region: '山南东道 · 夔州 · 白帝城',
        summary: '瞿塘峡口，白帝高踞山巅，彩云之间',
        sceneEvents: [
          '759年 流放夜郎途中行至白帝城遇赦',
          '759年 乘舟东下江陵，作《早发白帝城》'
        ],
        episodes: [
          {
            id: 'ep_5_4_1',
            title: '轻舟东下',
            story: '乾元二年（759年），李白在流放夜郎途中行至白帝城，忽遇朝廷大赦。五十九岁的李白喜出望外，立即乘舟东下江陵。轻舟飞驰，两岸猿声不断，他写下这首千古名篇，表达重获自由的狂喜。',
            people: [],
            poems: [
              { title: '早发白帝城', line: '朝辞白帝彩云间，千里江陵一日还。两岸猿声啼不住，轻舟已过万重山。' }
            ]
          }
        ]
      },
      {
        id: 'scene_5_5',
        name: '晚年漂泊',
        locationId: 'jinling',
        locationName: '金陵、宣城',
        screenX: 694.7,
        screenY: 431.7,
        year: '759—761年',
        background: '遇赦后往来金陵、宣城，穷困潦倒，但仍笔耕不辍。',
        province: '江苏省南京市',
        eraZh: '上元二年',
        region: '江南道 · 昇州 · 金陵',
        summary: '六朝古都，凤凰台旧址，长江天堑',
        sceneEvents: [
          '759—761年 遇赦后往来金陵、宣城',
          '761年 生活穷困潦倒，仍笔耕不辍'
        ],
        episodes: [
          {
            id: 'ep_5_5_1',
            title: '金陵怀古',
            story: '晚年李白在金陵、宣城一带漂泊，生活穷困潦倒。但他仍然写诗不辍，登金陵凤凰台，写下怀古之作，感慨历史兴亡与个人命运。',
            people: [],
            poems: [
              { title: '登金陵凤凰台', line: '凤凰台上凤凰游，凤去台空江自流。吴宫花草埋幽径，晋代衣冠成古丘。三山半落青天外，二水中分白鹭洲。总为浮云能蔽日，长安不见使人愁。' }
            ]
          },
          {
            id: 'ep_5_5_2',
            title: '临路歌',
            story: '李白临终前写下《临路歌》（又名《临终歌》），以大鹏自比，感叹一生壮志未酬。"大鹏飞兮振八裔，中天摧兮力不济"，这是他对自己一生的总结。',
            people: [],
            poems: [
              { title: '临路歌', line: '大鹏飞兮振八裔，中天摧兮力不济。馀风激兮万世，游扶桑兮挂左袂。后人得之传此，仲尼亡兮谁为出涕。' }
            ]
          }
        ]
      },
      {
        id: 'scene_5_6',
        name: '病逝当涂',
        locationId: 'dangtu',
        locationName: '当涂（今安徽马鞍山）',
        screenX: 690.8,
        screenY: 439.5,
        year: '762年',
        background: '投奔当涂县令族叔李阳冰，托付诗文手稿，病逝。',
        province: '安徽省当涂县',
        eraZh: '宝应元年',
        region: '江南道 · 宣州 · 当涂',
        summary: '姑孰之滨，采石矶临长江，谢朓青山在侧',
        sceneEvents: [
          '762年 投奔族叔当涂县令李阳冰',
          '762年 托付诗文手稿，病逝当涂，享年六十二'
        ],
        episodes: [
          {
            id: 'ep_5_6_1',
            title: '托付手稿',
            story: '宝应元年（762年），李白病重，投奔在当涂做县令的族叔李阳冰。他将一生的诗文手稿托付给李阳冰，请他编集作序。李阳冰后来将李白诗文编为《草堂集》并作序。',
            people: ['李阳冰'],
            poems: []
          },
          {
            id: 'ep_5_6_2',
            title: '捉月而逝',
            story: '传说李白在当涂采石矶饮酒，醉后见江中月影，俯身捉月，溺水而逝。虽为传说，却符合他浪漫不羁的一生。实际他于762年病逝于当涂，享年六十二岁。',
            people: [],
            poems: [
              { title: '临终歌', line: '大鹏飞兮振八裔，中天摧兮力不济。' }
            ]
          }
        ]
      }
    ]
  }
]

// 生成阶段间路线坐标
export const TRAJECTORY_ROUTES: { stageId: string; points: [number, number][] }[] = [
  {
    stageId: 'stage_1',
    points: [
      [122.4, 253.8],  // 碎叶
      [511.8, 436.4],  // 青莲乡
      [510.5, 434.8],  // 匡山
      [509.2, 433.3],  // 戴天山
      [493.4, 470.1],  // 峨眉山
      [532.9, 470.1],  // 渝州
      [607.9, 457.9]   // 荆门
    ]
  },
  {
    stageId: 'stage_2',
    points: [
      [607.9, 459.4],  // 江陵
      [626.3, 444.1],  // 安陆
      [635.5, 456.4],  // 江夏
      [564.5, 397.1],  // 长安
      [619.7, 394.0],  // 嵩山
      [635.5, 395.6]   // 梁园
    ]
  },
  {
    stageId: 'stage_3',
    points: [
      [675.0, 369.8],  // 徂徕山
      [564.5, 397.1],  // 长安
      [564.5, 397.1],  // 长安（翰林院）
      [564.5, 397.1]   // 长安（灞陵）
    ]
  },
  {
    stageId: 'stage_4',
    points: [
      [610.5, 392.4],  // 洛阳
      [653.9, 395.6],  // 商丘
      [672.4, 379.5],  // 任城
      [694.7, 448.7],  // 敬亭山
      [688.2, 456.4],  // 桃花潭
      [663.2, 303.0],  // 幽州
      [578.9, 504.5]   // 龙标（遥寄）
    ]
  },
  {
    stageId: 'stage_5',
    points: [
      [657.9, 470.1],  // 庐山
      [657.9, 468.6],  // 浔阳
      [657.9, 468.6],  // 浔阳（狱中）
      [572.4, 448.7],  // 白帝城
      [694.7, 431.7],  // 金陵
      [690.8, 439.5]   // 当涂
    ]
  }
]
