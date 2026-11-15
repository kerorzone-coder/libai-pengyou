/**
 * 李白一生行迹数据与大唐版图
 * 提取自《江山时序》（Chronicles of the Realm）
 */

export interface MapCoord {
  latitude: number
  longitude: number
}

export interface LiBaiStop {
  id: number
  year: number
  eraZh: string
  ancientZh: string
  modernZh: string
  titleZh: string
  descZh: string
  quoteZh: string
  coord: MapCoord
  via: MapCoord[]
}

export interface MapPolygon {
  points: MapCoord[]
  strokeWidth: number
  strokeColor: string
  fillColor: string
}

export const LIBAI_META = {
  name: "李白",
  alias: "青莲居士 / 谪仙人",
  span: "公元 701 年 — 762 年（武周长安元年至唐宝应元年）",
  title: "李白仗剑壮游行迹",
  description: "从安西碎叶到蜀中青莲，二十四岁仗剑出蜀，漫游金陵扬州，安陆客居十年，奉诏入长安供奉翰林，洛阳逢杜甫，流放夜郎逢赦还，终老当涂青山。"
}

export const LIBAI_STOPS: LiBaiStop[] = [
  {
    "id": 1,
    "year": 701,
    "eraZh": "长安元年",
    "ancientZh": "碎叶城",
    "modernZh": "吉尔吉斯斯坦托克马克",
    "titleZh": "诞于西域·安西碎叶",
    "descZh": "诞于唐安西都护府碎叶城，幼承丝路胡汉交融之风，五岁随父李客东迁入蜀。",
    "quoteZh": "范传正《唐左拾遗翰林学士李公新墓碑》：“隋末多难，一房被窜于碎叶，流离散落，隐易姓名。”",
    "coord": {
      "longitude": 75.29,
      "latitude": 42.83
    },
    "via": []
  },
  {
    "id": 2,
    "year": 705,
    "eraZh": "神龙元年",
    "ancientZh": "绵州青莲",
    "modernZh": "四川江油青莲镇",
    "titleZh": "卜居青莲·大匡山读书",
    "descZh": "客居绵州青莲乡（号“青莲居士”），隐大匡山读书习剑，游峨眉获司马承祯赞“仙风道骨”。",
    "quoteZh": "李白《上安州裴长史书》：“五岁诵六甲，十岁观百家……十五观奇书，作赋凌相如。”",
    "coord": {
      "longitude": 104.74,
      "latitude": 31.78
    },
    "via": [
      {
        "longitude": 89.2,
        "latitude": 42.9
      },
      {
        "longitude": 98.5,
        "latitude": 39.7
      },
      {
        "longitude": 105.5,
        "latitude": 33
      }
    ]
  },
  {
    "id": 3,
    "year": 724,
    "eraZh": "开元十二年",
    "ancientZh": "渝州",
    "modernZh": "重庆",
    "titleZh": "夜发清溪·思君下渝州",
    "descZh": "年二十四辞别蜀中山水，自峨眉清溪乘舟顺岷江、长江东下渝州，赋《峨眉山月歌》。",
    "quoteZh": "李白《峨眉山月歌》：“峨眉山月半轮秋，影入平羌江水流。夜发清溪向三峡，思君不见下渝州。”",
    "coord": {
      "longitude": 106.55,
      "latitude": 29.56
    },
    "via": [
      {
        "longitude": 104.07,
        "latitude": 30.67
      }
    ]
  },
  {
    "id": 4,
    "year": 725,
    "eraZh": "开元十三年",
    "ancientZh": "荆门",
    "modernZh": "湖北宜都",
    "titleZh": "仗剑去国·辞亲出三峡",
    "descZh": "怀济世志“仗剑去国，辞亲远游”，穿三峡出荆门山初见江汉平原壮阔，赋《渡荆门送别》。",
    "quoteZh": "李白《渡荆门送别》：“山随平野尽，江入大荒流。月下飞天镜，云生结海楼。”",
    "coord": {
      "longitude": 111.45,
      "latitude": 30.69
    },
    "via": [
      {
        "longitude": 109.57,
        "latitude": 31.04
      }
    ]
  },
  {
    "id": 5,
    "year": 726,
    "eraZh": "开元十四年",
    "ancientZh": "扬州",
    "modernZh": "江苏扬州",
    "titleZh": "漫游吴越·散金三十万",
    "descZh": "顺江东下游庐山、金陵至扬州，豪爽济困“散金三十余万”，写下《望庐山瀑布》《静夜思》。",
    "quoteZh": "李白《上安州裴长史书》：“曩昔东游维扬，不逾一年，散金三十余万，有落魄公子，悉皆济之。”",
    "coord": {
      "longitude": 119.41,
      "latitude": 32.39
    },
    "via": [
      {
        "longitude": 113.1,
        "latitude": 29.37
      },
      {
        "longitude": 116,
        "latitude": 29.7
      },
      {
        "longitude": 118.8,
        "latitude": 32.06
      }
    ]
  },
  {
    "id": 6,
    "year": 727,
    "eraZh": "开元十五年",
    "ancientZh": "安陆",
    "modernZh": "湖北安陆",
    "titleZh": "酒隐安陆·登临黄鹤楼",
    "descZh": "赘于安陆故相许圉师孙女家，“酒隐安陆”十年，频游江夏、襄阳交孟浩然，赋诗黄鹤楼送别。",
    "quoteZh": "李白《黄鹤楼送孟浩然之广陵》：“故人西辞黄鹤楼，烟花三月下扬州。孤帆远影碧空尽，唯见长江天际流。”",
    "coord": {
      "longitude": 113.69,
      "latitude": 31.26
    },
    "via": [
      {
        "longitude": 116.5,
        "latitude": 30.5
      },
      {
        "longitude": 114.3,
        "latitude": 30.55
      }
    ]
  },
  {
    "id": 7,
    "year": 742,
    "eraZh": "天宝元年",
    "ancientZh": "长安",
    "modernZh": "陕西西安",
    "titleZh": "奉诏入京·翰林待诏",
    "descZh": "奉唐玄宗诏西入长安，贺知章读《蜀道难》惊呼“谪仙人”，玄宗降辇步迎、诏供奉翰林。",
    "quoteZh": "李白《南陵别儿童入京》：“仰天大笑出门去，我辈岂是蓬蒿人！”",
    "coord": {
      "longitude": 108.94,
      "latitude": 34.26
    },
    "via": [
      {
        "longitude": 111,
        "latitude": 33.2
      }
    ]
  },
  {
    "id": 8,
    "year": 744,
    "eraZh": "天宝三载春",
    "ancientZh": "洛阳",
    "modernZh": "河南洛阳",
    "titleZh": "赐金放还·洛阳逢杜甫",
    "descZh": "遭权贵谗毁获“赐金放还”，东至洛阳与年三十三的杜甫初遇定交，诗史双子星于此际会。",
    "quoteZh": "杜甫《寄李十二白二十韵》：“乞归优诏许，遇我宿心亲。醉舞梁园夜，行歌泗水春。”",
    "coord": {
      "longitude": 112.45,
      "latitude": 34.62
    },
    "via": [
      {
        "longitude": 110.5,
        "latitude": 34.5
      }
    ]
  },
  {
    "id": 9,
    "year": 744,
    "eraZh": "天宝三载秋",
    "ancientZh": "睢阳",
    "modernZh": "河南商丘",
    "titleZh": "梁园豪游·偕杜甫高适猎孟诸",
    "descZh": "秋与杜甫、高适同游梁宋（开封、商丘），登吹台怀古、纵猎孟诸泽，于梁园题壁作《梁园吟》。",
    "quoteZh": "李白《梁园吟》：“我浮黄河去京阙，挂席欲进波连山。天长水阔厌远涉，访古始及平台间。”",
    "coord": {
      "longitude": 115.65,
      "latitude": 34.44
    },
    "via": [
      {
        "longitude": 114.35,
        "latitude": 34.79
      }
    ]
  },
  {
    "id": 10,
    "year": 745,
    "eraZh": "天宝四载",
    "ancientZh": "任城",
    "modernZh": "山东济宁",
    "titleZh": "东游齐鲁·梦游天姥",
    "descZh": "寄家山东任城，与杜甫同游齐鲁、受道箓；临别南游越中时赋《梦游天姥吟留别》抒傲岸之志。",
    "quoteZh": "李白《梦游天姥吟留别》：“安能摧眉折腰事权贵，使我不得开心颜！”",
    "coord": {
      "longitude": 116.59,
      "latitude": 35.41
    },
    "via": []
  },
  {
    "id": 11,
    "year": 759,
    "eraZh": "乾元二年",
    "ancientZh": "白帝城",
    "modernZh": "重庆奉节",
    "titleZh": "长流夜郎·白帝遇赦还江陵",
    "descZh": "因入永王李璘幕府坐长流夜郎，行至巫山白帝城忽逢大赦，惊喜放舟东下江陵，赋《早发白帝城》。",
    "quoteZh": "李白《早发白帝城》：“朝辞白帝彩云间，千里江陵一日还。两岸猿声啼不住，轻舟已过万重山。”",
    "coord": {
      "longitude": 109.57,
      "latitude": 31.04
    },
    "via": [
      {
        "longitude": 115.98,
        "latitude": 29.71
      },
      {
        "longitude": 113,
        "latitude": 29.4
      },
      {
        "longitude": 111.3,
        "latitude": 30.7
      }
    ]
  },
  {
    "id": 12,
    "year": 762,
    "eraZh": "宝应元年",
    "ancientZh": "当涂",
    "modernZh": "安徽马鞍山·当涂",
    "titleZh": "赋临路歌·终老当涂青山",
    "descZh": "六十一岁请缨从军因病折返，依当涂令李阳冰，宝应元年冬赋《临路歌》绝笔病逝，葬于青山。",
    "quoteZh": "李白《临路歌》：“大鹏飞兮振八裔，中天摧兮力不济。馀风激兮万世，游扶桑兮挂石袂。”",
    "coord": {
      "longitude": 118.49,
      "latitude": 31.55
    },
    "via": [
      {
        "longitude": 114.3,
        "latitude": 30.55
      },
      {
        "longitude": 117,
        "latitude": 30.9
      }
    ]
  }
]

export const FULL_ROUTE_POINTS: MapCoord[] = [
  {
    "longitude": 75.29,
    "latitude": 42.83
  },
  {
    "longitude": 89.2,
    "latitude": 42.9
  },
  {
    "longitude": 98.5,
    "latitude": 39.7
  },
  {
    "longitude": 105.5,
    "latitude": 33
  },
  {
    "longitude": 104.74,
    "latitude": 31.78
  },
  {
    "longitude": 104.07,
    "latitude": 30.67
  },
  {
    "longitude": 106.55,
    "latitude": 29.56
  },
  {
    "longitude": 109.57,
    "latitude": 31.04
  },
  {
    "longitude": 111.45,
    "latitude": 30.69
  },
  {
    "longitude": 113.1,
    "latitude": 29.37
  },
  {
    "longitude": 116,
    "latitude": 29.7
  },
  {
    "longitude": 118.8,
    "latitude": 32.06
  },
  {
    "longitude": 119.41,
    "latitude": 32.39
  },
  {
    "longitude": 116.5,
    "latitude": 30.5
  },
  {
    "longitude": 114.3,
    "latitude": 30.55
  },
  {
    "longitude": 113.69,
    "latitude": 31.26
  },
  {
    "longitude": 111,
    "latitude": 33.2
  },
  {
    "longitude": 108.94,
    "latitude": 34.26
  },
  {
    "longitude": 110.5,
    "latitude": 34.5
  },
  {
    "longitude": 112.45,
    "latitude": 34.62
  },
  {
    "longitude": 114.35,
    "latitude": 34.79
  },
  {
    "longitude": 115.65,
    "latitude": 34.44
  },
  {
    "longitude": 116.59,
    "latitude": 35.41
  },
  {
    "longitude": 115.98,
    "latitude": 29.71
  },
  {
    "longitude": 113,
    "latitude": 29.4
  },
  {
    "longitude": 111.3,
    "latitude": 30.7
  },
  {
    "longitude": 109.57,
    "latitude": 31.04
  },
  {
    "longitude": 114.3,
    "latitude": 30.55
  },
  {
    "longitude": 117,
    "latitude": 30.9
  },
  {
    "longitude": 118.49,
    "latitude": 31.55
  }
]

export const TANG_POLYGONS: MapPolygon[] = [
  {
    "points": [
      {
        "longitude": 103.79,
        "latitude": 32.64
      },
      {
        "longitude": 103.86,
        "latitude": 32.53
      },
      {
        "longitude": 103.79,
        "latitude": 32.54
      },
      {
        "longitude": 103.67,
        "latitude": 32.48
      },
      {
        "longitude": 103.73,
        "latitude": 32.3
      },
      {
        "longitude": 103.55,
        "latitude": 32.35
      },
      {
        "longitude": 103.39,
        "latitude": 32.19
      },
      {
        "longitude": 103.35,
        "latitude": 32.23
      },
      {
        "longitude": 103.14,
        "latitude": 32.2
      },
      {
        "longitude": 102.95,
        "latitude": 32.11
      },
      {
        "longitude": 102.84,
        "latitude": 31.98
      },
      {
        "longitude": 102.86,
        "latitude": 31.91
      },
      {
        "longitude": 102.93,
        "latitude": 31.88
      },
      {
        "longitude": 102.94,
        "latitude": 31.75
      },
      {
        "longitude": 102.95,
        "latitude": 31.63
      },
      {
        "longitude": 102.92,
        "latitude": 31.5
      },
      {
        "longitude": 102.81,
        "latitude": 31.23
      },
      {
        "longitude": 102.98,
        "latitude": 31.09
      },
      {
        "longitude": 102.86,
        "latitude": 30.8
      },
      {
        "longitude": 102.78,
        "latitude": 30.68
      },
      {
        "longitude": 102.58,
        "latitude": 30.36
      },
      {
        "longitude": 102.36,
        "latitude": 30.12
      },
      {
        "longitude": 102.18,
        "latitude": 30.06
      },
      {
        "longitude": 102.13,
        "latitude": 29.38
      },
      {
        "longitude": 102.25,
        "latitude": 29.11
      },
      {
        "longitude": 102.6,
        "latitude": 29.18
      },
      {
        "longitude": 102.78,
        "latitude": 29.12
      },
      {
        "longitude": 102.82,
        "latitude": 29.03
      },
      {
        "longitude": 102.93,
        "latitude": 29.11
      },
      {
        "longitude": 103.23,
        "latitude": 29.05
      },
      {
        "longitude": 103.83,
        "latitude": 29.07
      },
      {
        "longitude": 103.89,
        "latitude": 28.95
      },
      {
        "longitude": 103.96,
        "latitude": 28.84
      },
      {
        "longitude": 104.04,
        "latitude": 28.73
      },
      {
        "longitude": 104.12,
        "latitude": 28.61
      },
      {
        "longitude": 104.08,
        "latitude": 28.54
      },
      {
        "longitude": 104.06,
        "latitude": 28.46
      },
      {
        "longitude": 104.07,
        "latitude": 28.38
      },
      {
        "longitude": 104.11,
        "latitude": 28.3
      },
      {
        "longitude": 104.17,
        "latitude": 28.23
      },
      {
        "longitude": 104.18,
        "latitude": 28.16
      },
      {
        "longitude": 104.15,
        "latitude": 28.08
      },
      {
        "longitude": 104.09,
        "latitude": 27.97
      },
      {
        "longitude": 104.02,
        "latitude": 27.86
      },
      {
        "longitude": 103.95,
        "latitude": 27.75
      },
      {
        "longitude": 103.89,
        "latitude": 27.65
      },
      {
        "longitude": 103.82,
        "latitude": 27.54
      },
      {
        "longitude": 103.76,
        "latitude": 27.44
      },
      {
        "longitude": 103.68,
        "latitude": 27.34
      },
      {
        "longitude": 103.59,
        "latitude": 27.24
      },
      {
        "longitude": 103.47,
        "latitude": 27.23
      },
      {
        "longitude": 103.35,
        "latitude": 27.22
      },
      {
        "longitude": 103.29,
        "latitude": 27.1
      },
      {
        "longitude": 103.24,
        "latitude": 26.98
      },
      {
        "longitude": 103.19,
        "latitude": 26.87
      },
      {
        "longitude": 103.13,
        "latitude": 26.76
      },
      {
        "longitude": 103.07,
        "latitude": 26.64
      },
      {
        "longitude": 103.03,
        "latitude": 26.52
      },
      {
        "longitude": 103,
        "latitude": 26.39
      },
      {
        "longitude": 103.07,
        "latitude": 26.39
      },
      {
        "longitude": 103.15,
        "latitude": 26.39
      },
      {
        "longitude": 103.22,
        "latitude": 26.41
      },
      {
        "longitude": 103.3,
        "latitude": 26.44
      },
      {
        "longitude": 103.38,
        "latitude": 26.45
      },
      {
        "longitude": 103.45,
        "latitude": 26.43
      },
      {
        "longitude": 103.52,
        "latitude": 26.42
      },
      {
        "longitude": 103.59,
        "latitude": 26.44
      },
      {
        "longitude": 103.66,
        "latitude": 26.48
      },
      {
        "longitude": 103.74,
        "latitude": 26.49
      },
      {
        "longitude": 103.81,
        "latitude": 26.47
      },
      {
        "longitude": 103.89,
        "latitude": 26.42
      },
      {
        "longitude": 103.97,
        "latitude": 26.4
      },
      {
        "longitude": 104.04,
        "latitude": 26.39
      },
      {
        "longitude": 104.12,
        "latitude": 26.38
      },
      {
        "longitude": 104.2,
        "latitude": 26.35
      },
      {
        "longitude": 104.26,
        "latitude": 26.3
      },
      {
        "longitude": 104.32,
        "latitude": 26.25
      },
      {
        "longitude": 104.38,
        "latitude": 26.19
      },
      {
        "longitude": 104.43,
        "latitude": 26.11
      },
      {
        "longitude": 104.56,
        "latitude": 26.12
      },
      {
        "longitude": 104.68,
        "latitude": 26.11
      },
      {
        "longitude": 104.75,
        "latitude": 25.6
      },
      {
        "longitude": 104.85,
        "latitude": 25.1
      },
      {
        "longitude": 104.6,
        "latitude": 24.6
      },
      {
        "longitude": 104.4,
        "latitude": 24
      },
      {
        "longitude": 104.2,
        "latitude": 23.4
      },
      {
        "longitude": 103.98,
        "latitude": 22.9
      },
      {
        "longitude": 103.95,
        "latitude": 22.5
      },
      {
        "longitude": 103.7,
        "latitude": 21.5
      },
      {
        "longitude": 103.9,
        "latitude": 20.4
      },
      {
        "longitude": 104.35,
        "latitude": 19.49
      },
      {
        "longitude": 104.27,
        "latitude": 19.14
      },
      {
        "longitude": 104.27,
        "latitude": 19
      },
      {
        "longitude": 104.28,
        "latitude": 18.86
      },
      {
        "longitude": 104.3,
        "latitude": 18.73
      },
      {
        "longitude": 104.34,
        "latitude": 18.6
      },
      {
        "longitude": 104.35,
        "latitude": 18.47
      },
      {
        "longitude": 104.38,
        "latitude": 18.33
      },
      {
        "longitude": 104.43,
        "latitude": 18.28
      },
      {
        "longitude": 104.46,
        "latitude": 18.2
      },
      {
        "longitude": 104.49,
        "latitude": 18.11
      },
      {
        "longitude": 104.53,
        "latitude": 18.03
      },
      {
        "longitude": 104.58,
        "latitude": 17.97
      },
      {
        "longitude": 104.62,
        "latitude": 17.9
      },
      {
        "longitude": 104.67,
        "latitude": 17.83
      },
      {
        "longitude": 104.74,
        "latitude": 17.79
      },
      {
        "longitude": 104.84,
        "latitude": 17.79
      },
      {
        "longitude": 104.96,
        "latitude": 17.82
      },
      {
        "longitude": 105.06,
        "latitude": 17.82
      },
      {
        "longitude": 105.12,
        "latitude": 17.77
      },
      {
        "longitude": 105.15,
        "latitude": 17.69
      },
      {
        "longitude": 105.17,
        "latitude": 17.6
      },
      {
        "longitude": 105.22,
        "latitude": 17.54
      },
      {
        "longitude": 105.28,
        "latitude": 17.49
      },
      {
        "longitude": 105.35,
        "latitude": 17.45
      },
      {
        "longitude": 105.42,
        "latitude": 17.41
      },
      {
        "longitude": 105.46,
        "latitude": 17.29
      },
      {
        "longitude": 105.49,
        "latitude": 17.17
      },
      {
        "longitude": 105.53,
        "latitude": 17.06
      },
      {
        "longitude": 105.55,
        "latitude": 16.94
      },
      {
        "longitude": 105.6,
        "latitude": 16.83
      },
      {
        "longitude": 105.66,
        "latitude": 16.72
      },
      {
        "longitude": 105.72,
        "latitude": 16.61
      },
      {
        "longitude": 105.86,
        "latitude": 16.62
      },
      {
        "longitude": 105.97,
        "latitude": 16.62
      },
      {
        "longitude": 106.06,
        "latitude": 16.59
      },
      {
        "longitude": 106.13,
        "latitude": 16.55
      },
      {
        "longitude": 106.21,
        "latitude": 16.51
      },
      {
        "longitude": 106.29,
        "latitude": 16.48
      },
      {
        "longitude": 106.35,
        "latitude": 16.42
      },
      {
        "longitude": 106.38,
        "latitude": 16.34
      },
      {
        "longitude": 106.4,
        "latitude": 16.26
      },
      {
        "longitude": 106.45,
        "latitude": 16.19
      },
      {
        "longitude": 106.53,
        "latitude": 16.2
      },
      {
        "longitude": 106.6,
        "latitude": 16.22
      },
      {
        "longitude": 106.67,
        "latitude": 16.26
      },
      {
        "longitude": 106.74,
        "latitude": 16.3
      },
      {
        "longitude": 106.82,
        "latitude": 16.31
      },
      {
        "longitude": 106.89,
        "latitude": 16.33
      },
      {
        "longitude": 106.95,
        "latitude": 16.37
      },
      {
        "longitude": 106.99,
        "latitude": 16.44
      },
      {
        "longitude": 107.05,
        "latitude": 16.5
      },
      {
        "longitude": 107.13,
        "latitude": 16.52
      },
      {
        "longitude": 107.2,
        "latitude": 16.54
      },
      {
        "longitude": 107.27,
        "latitude": 16.59
      },
      {
        "longitude": 107.32,
        "latitude": 16.64
      },
      {
        "longitude": 107.38,
        "latitude": 16.69
      },
      {
        "longitude": 107.12,
        "latitude": 16.96
      },
      {
        "longitude": 107.01,
        "latitude": 17.03
      },
      {
        "longitude": 106.91,
        "latitude": 17.1
      },
      {
        "longitude": 106.81,
        "latitude": 17.17
      },
      {
        "longitude": 106.71,
        "latitude": 17.24
      },
      {
        "longitude": 106.62,
        "latitude": 17.33
      },
      {
        "longitude": 106.44,
        "latitude": 17.55
      },
      {
        "longitude": 106.4,
        "latitude": 17.67
      },
      {
        "longitude": 106.42,
        "latitude": 17.74
      },
      {
        "longitude": 106.42,
        "latitude": 17.81
      },
      {
        "longitude": 106.37,
        "latitude": 17.87
      },
      {
        "longitude": 106.37,
        "latitude": 17.94
      },
      {
        "longitude": 106.37,
        "latitude": 18.01
      },
      {
        "longitude": 106.26,
        "latitude": 18.1
      },
      {
        "longitude": 106.15,
        "latitude": 18.17
      },
      {
        "longitude": 106.05,
        "latitude": 18.26
      },
      {
        "longitude": 105.97,
        "latitude": 18.35
      },
      {
        "longitude": 105.89,
        "latitude": 18.45
      },
      {
        "longitude": 105.81,
        "latitude": 18.55
      },
      {
        "longitude": 105.72,
        "latitude": 18.65
      },
      {
        "longitude": 105.63,
        "latitude": 18.75
      },
      {
        "longitude": 105.54,
        "latitude": 18.85
      },
      {
        "longitude": 105.58,
        "latitude": 18.98
      },
      {
        "longitude": 105.62,
        "latitude": 19.1
      },
      {
        "longitude": 105.64,
        "latitude": 19.23
      },
      {
        "longitude": 105.68,
        "latitude": 19.35
      },
      {
        "longitude": 105.73,
        "latitude": 19.46
      },
      {
        "longitude": 105.79,
        "latitude": 19.58
      },
      {
        "longitude": 105.85,
        "latitude": 19.7
      },
      {
        "longitude": 105.97,
        "latitude": 19.88
      },
      {
        "longitude": 106.04,
        "latitude": 19.94
      },
      {
        "longitude": 106.38,
        "latitude": 20.11
      },
      {
        "longitude": 106.45,
        "latitude": 20.23
      },
      {
        "longitude": 106.52,
        "latitude": 20.34
      },
      {
        "longitude": 106.6,
        "latitude": 20.43
      },
      {
        "longitude": 106.69,
        "latitude": 20.53
      },
      {
        "longitude": 106.77,
        "latitude": 20.64
      },
      {
        "longitude": 106.76,
        "latitude": 20.68
      },
      {
        "longitude": 106.74,
        "latitude": 20.73
      },
      {
        "longitude": 106.74,
        "latitude": 20.77
      },
      {
        "longitude": 106.75,
        "latitude": 20.82
      },
      {
        "longitude": 106.81,
        "latitude": 20.91
      },
      {
        "longitude": 106.88,
        "latitude": 20.92
      },
      {
        "longitude": 106.95,
        "latitude": 20.92
      },
      {
        "longitude": 107.03,
        "latitude": 20.93
      },
      {
        "longitude": 107.1,
        "latitude": 20.94
      },
      {
        "longitude": 107.17,
        "latitude": 20.91
      },
      {
        "longitude": 107.24,
        "latitude": 20.9
      },
      {
        "longitude": 107.31,
        "latitude": 20.9
      },
      {
        "longitude": 107.38,
        "latitude": 20.88
      },
      {
        "longitude": 107.47,
        "latitude": 20.98
      },
      {
        "longitude": 107.42,
        "latitude": 21.19
      },
      {
        "longitude": 107.51,
        "latitude": 21.27
      },
      {
        "longitude": 107.61,
        "latitude": 21.32
      },
      {
        "longitude": 107.7,
        "latitude": 21.37
      },
      {
        "longitude": 107.79,
        "latitude": 21.43
      },
      {
        "longitude": 107.9,
        "latitude": 21.48
      },
      {
        "longitude": 107.96,
        "latitude": 21.49
      },
      {
        "longitude": 108.01,
        "latitude": 21.47
      },
      {
        "longitude": 108.07,
        "latitude": 21.46
      },
      {
        "longitude": 108.12,
        "latitude": 21.5
      },
      {
        "longitude": 108.16,
        "latitude": 21.51
      },
      {
        "longitude": 108.2,
        "latitude": 21.51
      },
      {
        "longitude": 108.23,
        "latitude": 21.49
      },
      {
        "longitude": 108.27,
        "latitude": 21.48
      },
      {
        "longitude": 108.39,
        "latitude": 21.53
      },
      {
        "longitude": 108.46,
        "latitude": 21.71
      },
      {
        "longitude": 108.47,
        "latitude": 21.79
      },
      {
        "longitude": 108.56,
        "latitude": 21.83
      },
      {
        "longitude": 108.82,
        "latitude": 21.5
      },
      {
        "longitude": 109.12,
        "latitude": 21.4
      },
      {
        "longitude": 109.17,
        "latitude": 21.42
      },
      {
        "longitude": 109.22,
        "latitude": 21.43
      },
      {
        "longitude": 109.27,
        "latitude": 21.42
      },
      {
        "longitude": 109.32,
        "latitude": 21.43
      },
      {
        "longitude": 109.42,
        "latitude": 21.57
      },
      {
        "longitude": 109.52,
        "latitude": 21.6
      },
      {
        "longitude": 109.78,
        "latitude": 21.49
      },
      {
        "longitude": 109.79,
        "latitude": 21.41
      },
      {
        "longitude": 109.61,
        "latitude": 21.06
      },
      {
        "longitude": 109.61,
        "latitude": 21.01
      },
      {
        "longitude": 109.59,
        "latitude": 20.97
      },
      {
        "longitude": 109.6,
        "latitude": 20.92
      },
      {
        "longitude": 109.61,
        "latitude": 20.88
      },
      {
        "longitude": 109.71,
        "latitude": 20.57
      },
      {
        "longitude": 109.93,
        "latitude": 20.25
      },
      {
        "longitude": 110.27,
        "latitude": 20.32
      },
      {
        "longitude": 110.44,
        "latitude": 20.44
      },
      {
        "longitude": 110.42,
        "latitude": 20.53
      },
      {
        "longitude": 110.3,
        "latitude": 20.58
      },
      {
        "longitude": 110.08,
        "latitude": 20.87
      },
      {
        "longitude": 110.07,
        "latitude": 20.92
      },
      {
        "longitude": 110.21,
        "latitude": 21.1
      },
      {
        "longitude": 110.23,
        "latitude": 21.14
      },
      {
        "longitude": 110.26,
        "latitude": 21.18
      },
      {
        "longitude": 110.23,
        "latitude": 21.24
      },
      {
        "longitude": 110.24,
        "latitude": 21.28
      },
      {
        "longitude": 110.37,
        "latitude": 21.25
      },
      {
        "longitude": 110.42,
        "latitude": 21.23
      },
      {
        "longitude": 110.47,
        "latitude": 21.24
      },
      {
        "longitude": 110.52,
        "latitude": 21.23
      },
      {
        "longitude": 110.57,
        "latitude": 21.23
      },
      {
        "longitude": 110.75,
        "latitude": 21.38
      },
      {
        "longitude": 111.09,
        "latitude": 21.48
      },
      {
        "longitude": 111.16,
        "latitude": 21.47
      },
      {
        "longitude": 111.23,
        "latitude": 21.47
      },
      {
        "longitude": 111.3,
        "latitude": 21.5
      },
      {
        "longitude": 111.37,
        "latitude": 21.49
      },
      {
        "longitude": 111.44,
        "latitude": 21.46
      },
      {
        "longitude": 111.54,
        "latitude": 21.5
      },
      {
        "longitude": 111.74,
        "latitude": 21.71
      },
      {
        "longitude": 111.83,
        "latitude": 21.76
      },
      {
        "longitude": 112.04,
        "latitude": 21.66
      },
      {
        "longitude": 112.11,
        "latitude": 21.64
      },
      {
        "longitude": 112.18,
        "latitude": 21.64
      },
      {
        "longitude": 112.24,
        "latitude": 21.66
      },
      {
        "longitude": 112.31,
        "latitude": 21.68
      },
      {
        "longitude": 112.48,
        "latitude": 21.73
      },
      {
        "longitude": 112.55,
        "latitude": 21.75
      },
      {
        "longitude": 112.61,
        "latitude": 21.77
      },
      {
        "longitude": 112.68,
        "latitude": 21.78
      },
      {
        "longitude": 112.75,
        "latitude": 21.76
      },
      {
        "longitude": 112.82,
        "latitude": 21.83
      },
      {
        "longitude": 112.82,
        "latitude": 21.94
      },
      {
        "longitude": 112.87,
        "latitude": 22.06
      },
      {
        "longitude": 113.1,
        "latitude": 21.98
      },
      {
        "longitude": 113.29,
        "latitude": 22.03
      },
      {
        "longitude": 113.38,
        "latitude": 22.17
      },
      {
        "longitude": 113.42,
        "latitude": 22.57
      },
      {
        "longitude": 113.38,
        "latitude": 22.65
      },
      {
        "longitude": 113.47,
        "latitude": 22.78
      },
      {
        "longitude": 113.72,
        "latitude": 22.48
      },
      {
        "longitude": 113.85,
        "latitude": 22.47
      },
      {
        "longitude": 113.99,
        "latitude": 22.56
      },
      {
        "longitude": 114.31,
        "latitude": 22.65
      },
      {
        "longitude": 114.37,
        "latitude": 22.64
      },
      {
        "longitude": 114.43,
        "latitude": 22.64
      },
      {
        "longitude": 114.48,
        "latitude": 22.66
      },
      {
        "longitude": 114.54,
        "latitude": 22.68
      },
      {
        "longitude": 114.55,
        "latitude": 22.63
      },
      {
        "longitude": 114.59,
        "latitude": 22.58
      },
      {
        "longitude": 114.57,
        "latitude": 22.52
      },
      {
        "longitude": 114.56,
        "latitude": 22.47
      },
      {
        "longitude": 114.85,
        "latitude": 22.51
      },
      {
        "longitude": 115.05,
        "latitude": 22.6
      },
      {
        "longitude": 115.19,
        "latitude": 22.75
      },
      {
        "longitude": 115.31,
        "latitude": 22.77
      },
      {
        "longitude": 115.71,
        "latitude": 22.64
      },
      {
        "longitude": 115.86,
        "latitude": 22.84
      },
      {
        "longitude": 115.98,
        "latitude": 22.88
      },
      {
        "longitude": 116.1,
        "latitude": 22.89
      },
      {
        "longitude": 116.21,
        "latitude": 22.91
      },
      {
        "longitude": 116.34,
        "latitude": 22.92
      },
      {
        "longitude": 116.4,
        "latitude": 22.99
      },
      {
        "longitude": 116.4,
        "latitude": 23.04
      },
      {
        "longitude": 116.42,
        "latitude": 23.09
      },
      {
        "longitude": 116.42,
        "latitude": 23.15
      },
      {
        "longitude": 116.41,
        "latitude": 23.2
      },
      {
        "longitude": 116.45,
        "latitude": 23.25
      },
      {
        "longitude": 116.71,
        "latitude": 23.35
      },
      {
        "longitude": 116.97,
        "latitude": 23.56
      },
      {
        "longitude": 117.41,
        "latitude": 23.69
      },
      {
        "longitude": 117.49,
        "latitude": 23.78
      },
      {
        "longitude": 117.58,
        "latitude": 23.84
      },
      {
        "longitude": 117.67,
        "latitude": 23.91
      },
      {
        "longitude": 117.75,
        "latitude": 23.99
      },
      {
        "longitude": 117.85,
        "latitude": 24.05
      },
      {
        "longitude": 117.8,
        "latitude": 24.42
      },
      {
        "longitude": 117.86,
        "latitude": 24.51
      },
      {
        "longitude": 117.93,
        "latitude": 24.56
      },
      {
        "longitude": 118.35,
        "latitude": 24.47
      },
      {
        "longitude": 118.53,
        "latitude": 24.69
      },
      {
        "longitude": 118.82,
        "latitude": 24.85
      },
      {
        "longitude": 118.88,
        "latitude": 24.97
      },
      {
        "longitude": 118.95,
        "latitude": 25.08
      },
      {
        "longitude": 119.02,
        "latitude": 25.19
      },
      {
        "longitude": 119.06,
        "latitude": 25.31
      },
      {
        "longitude": 119.1,
        "latitude": 25.44
      },
      {
        "longitude": 119.34,
        "latitude": 25.53
      },
      {
        "longitude": 119.43,
        "latitude": 25.65
      },
      {
        "longitude": 119.47,
        "latitude": 25.77
      },
      {
        "longitude": 119.45,
        "latitude": 25.83
      },
      {
        "longitude": 119.4,
        "latitude": 25.9
      },
      {
        "longitude": 119.43,
        "latitude": 25.97
      },
      {
        "longitude": 119.44,
        "latitude": 26.04
      },
      {
        "longitude": 119.56,
        "latitude": 26.27
      },
      {
        "longitude": 119.43,
        "latitude": 26.59
      },
      {
        "longitude": 119.6,
        "latitude": 26.7
      },
      {
        "longitude": 119.66,
        "latitude": 26.71
      },
      {
        "longitude": 119.73,
        "latitude": 26.72
      },
      {
        "longitude": 119.79,
        "latitude": 26.71
      },
      {
        "longitude": 119.86,
        "latitude": 26.71
      },
      {
        "longitude": 119.97,
        "latitude": 26.79
      },
      {
        "longitude": 120.09,
        "latitude": 26.99
      },
      {
        "longitude": 120.35,
        "latitude": 27.18
      },
      {
        "longitude": 120.51,
        "latitude": 27.59
      },
      {
        "longitude": 120.59,
        "latitude": 27.69
      },
      {
        "longitude": 120.67,
        "latitude": 27.79
      },
      {
        "longitude": 120.74,
        "latitude": 27.89
      },
      {
        "longitude": 120.8,
        "latitude": 28
      },
      {
        "longitude": 120.87,
        "latitude": 28.11
      },
      {
        "longitude": 120.94,
        "latitude": 28.22
      },
      {
        "longitude": 121.01,
        "latitude": 28.28
      },
      {
        "longitude": 121.17,
        "latitude": 28.13
      },
      {
        "longitude": 121.26,
        "latitude": 28.18
      },
      {
        "longitude": 121.36,
        "latitude": 28.39
      },
      {
        "longitude": 121.36,
        "latitude": 28.43
      },
      {
        "longitude": 121.37,
        "latitude": 28.47
      },
      {
        "longitude": 121.36,
        "latitude": 28.51
      },
      {
        "longitude": 121.35,
        "latitude": 28.55
      },
      {
        "longitude": 121.44,
        "latitude": 28.84
      },
      {
        "longitude": 121.57,
        "latitude": 29.18
      },
      {
        "longitude": 121.65,
        "latitude": 29.32
      },
      {
        "longitude": 121.56,
        "latitude": 29.36
      },
      {
        "longitude": 121.52,
        "latitude": 29.36
      },
      {
        "longitude": 121.48,
        "latitude": 29.35
      },
      {
        "longitude": 121.45,
        "latitude": 29.36
      },
      {
        "longitude": 121.41,
        "latitude": 29.35
      },
      {
        "longitude": 121.36,
        "latitude": 29.42
      },
      {
        "longitude": 121.67,
        "latitude": 29.63
      },
      {
        "longitude": 121.78,
        "latitude": 29.77
      },
      {
        "longitude": 121.77,
        "latitude": 29.84
      },
      {
        "longitude": 121.72,
        "latitude": 29.86
      },
      {
        "longitude": 121.67,
        "latitude": 29.88
      },
      {
        "longitude": 121.62,
        "latitude": 29.86
      },
      {
        "longitude": 121.57,
        "latitude": 29.85
      },
      {
        "longitude": 121.39,
        "latitude": 29.92
      },
      {
        "longitude": 121.16,
        "latitude": 30.19
      },
      {
        "longitude": 121.09,
        "latitude": 30.22
      },
      {
        "longitude": 121.03,
        "latitude": 30.23
      },
      {
        "longitude": 120.98,
        "latitude": 30.21
      },
      {
        "longitude": 120.93,
        "latitude": 30.19
      },
      {
        "longitude": 120.87,
        "latitude": 30.19
      },
      {
        "longitude": 120.77,
        "latitude": 30.12
      },
      {
        "longitude": 120.67,
        "latitude": 30.07
      },
      {
        "longitude": 120.55,
        "latitude": 30.04
      },
      {
        "longitude": 120.44,
        "latitude": 30
      },
      {
        "longitude": 120.4,
        "latitude": 30.02
      },
      {
        "longitude": 120.36,
        "latitude": 30.04
      },
      {
        "longitude": 120.31,
        "latitude": 30.01
      },
      {
        "longitude": 120.27,
        "latitude": 30.02
      },
      {
        "longitude": 119.95,
        "latitude": 30.12
      },
      {
        "longitude": 120.23,
        "latitude": 30.25
      },
      {
        "longitude": 120.61,
        "latitude": 30.35
      },
      {
        "longitude": 120.73,
        "latitude": 30.39
      },
      {
        "longitude": 120.83,
        "latitude": 30.46
      },
      {
        "longitude": 120.94,
        "latitude": 30.53
      },
      {
        "longitude": 121.04,
        "latitude": 30.6
      },
      {
        "longitude": 121.33,
        "latitude": 30.69
      },
      {
        "longitude": 121.39,
        "latitude": 30.7
      },
      {
        "longitude": 121.45,
        "latitude": 30.72
      },
      {
        "longitude": 121.51,
        "latitude": 30.71
      },
      {
        "longitude": 121.57,
        "latitude": 30.71
      },
      {
        "longitude": 121.63,
        "latitude": 30.8
      },
      {
        "longitude": 121.64,
        "latitude": 30.93
      },
      {
        "longitude": 121.5,
        "latitude": 31.28
      },
      {
        "longitude": 121.27,
        "latitude": 31.45
      },
      {
        "longitude": 121.63,
        "latitude": 31.62
      },
      {
        "longitude": 121.65,
        "latitude": 31.69
      },
      {
        "longitude": 121.61,
        "latitude": 31.83
      },
      {
        "longitude": 121.49,
        "latitude": 31.95
      },
      {
        "longitude": 121.23,
        "latitude": 32.06
      },
      {
        "longitude": 121.05,
        "latitude": 32.33
      },
      {
        "longitude": 120.74,
        "latitude": 32.46
      },
      {
        "longitude": 120.66,
        "latitude": 32.55
      },
      {
        "longitude": 120.72,
        "latitude": 32.85
      },
      {
        "longitude": 120.64,
        "latitude": 33.05
      },
      {
        "longitude": 120.34,
        "latitude": 33.34
      },
      {
        "longitude": 120.31,
        "latitude": 33.46
      },
      {
        "longitude": 120.29,
        "latitude": 33.58
      },
      {
        "longitude": 120.25,
        "latitude": 33.68
      },
      {
        "longitude": 120.19,
        "latitude": 33.79
      },
      {
        "longitude": 120.15,
        "latitude": 33.9
      },
      {
        "longitude": 119.98,
        "latitude": 34.14
      },
      {
        "longitude": 119.87,
        "latitude": 34.22
      },
      {
        "longitude": 119.76,
        "latitude": 34.3
      },
      {
        "longitude": 119.65,
        "latitude": 34.38
      },
      {
        "longitude": 119.54,
        "latitude": 34.46
      },
      {
        "longitude": 119.43,
        "latitude": 34.53
      },
      {
        "longitude": 119.3,
        "latitude": 34.59
      },
      {
        "longitude": 119.02,
        "latitude": 34.69
      },
      {
        "longitude": 119.04,
        "latitude": 34.75
      },
      {
        "longitude": 119.03,
        "latitude": 34.82
      },
      {
        "longitude": 119,
        "latitude": 34.88
      },
      {
        "longitude": 119.01,
        "latitude": 34.94
      },
      {
        "longitude": 119.06,
        "latitude": 35.04
      },
      {
        "longitude": 119.69,
        "latitude": 35.55
      },
      {
        "longitude": 119.75,
        "latitude": 35.62
      },
      {
        "longitude": 119.77,
        "latitude": 35.58
      },
      {
        "longitude": 119.78,
        "latitude": 35.58
      },
      {
        "longitude": 119.79,
        "latitude": 35.62
      },
      {
        "longitude": 119.82,
        "latitude": 35.65
      },
      {
        "longitude": 119.83,
        "latitude": 35.62
      },
      {
        "longitude": 119.87,
        "latitude": 35.61
      },
      {
        "longitude": 119.93,
        "latitude": 35.64
      },
      {
        "longitude": 119.91,
        "latitude": 35.66
      },
      {
        "longitude": 119.95,
        "latitude": 35.73
      },
      {
        "longitude": 119.92,
        "latitude": 35.74
      },
      {
        "longitude": 119.93,
        "latitude": 35.76
      },
      {
        "longitude": 119.96,
        "latitude": 35.76
      },
      {
        "longitude": 120.01,
        "latitude": 35.71
      },
      {
        "longitude": 120.05,
        "latitude": 35.79
      },
      {
        "longitude": 120.03,
        "latitude": 35.81
      },
      {
        "longitude": 120.06,
        "latitude": 35.87
      },
      {
        "longitude": 120.11,
        "latitude": 35.89
      },
      {
        "longitude": 120.13,
        "latitude": 35.91
      },
      {
        "longitude": 120.15,
        "latitude": 35.91
      },
      {
        "longitude": 120.21,
        "latitude": 35.95
      },
      {
        "longitude": 120.17,
        "latitude": 35.89
      },
      {
        "longitude": 120.2,
        "latitude": 35.89
      },
      {
        "longitude": 120.21,
        "latitude": 35.92
      },
      {
        "longitude": 120.27,
        "latitude": 35.97
      },
      {
        "longitude": 120.31,
        "latitude": 35.97
      },
      {
        "longitude": 120.32,
        "latitude": 36
      },
      {
        "longitude": 120.29,
        "latitude": 36.02
      },
      {
        "longitude": 120.29,
        "latitude": 36.01
      },
      {
        "longitude": 120.25,
        "latitude": 35.99
      },
      {
        "longitude": 120.26,
        "latitude": 36.03
      },
      {
        "longitude": 120.2,
        "latitude": 36
      },
      {
        "longitude": 120.23,
        "latitude": 36.03
      },
      {
        "longitude": 120.24,
        "latitude": 36.06
      },
      {
        "longitude": 120.18,
        "latitude": 36.07
      },
      {
        "longitude": 120.15,
        "latitude": 36.1
      },
      {
        "longitude": 120.12,
        "latitude": 36.1
      },
      {
        "longitude": 120.11,
        "latitude": 36.13
      },
      {
        "longitude": 120.14,
        "latitude": 36.14
      },
      {
        "longitude": 120.14,
        "latitude": 36.17
      },
      {
        "longitude": 120.18,
        "latitude": 36.2
      },
      {
        "longitude": 120.22,
        "latitude": 36.21
      },
      {
        "longitude": 120.22,
        "latitude": 36.19
      },
      {
        "longitude": 120.26,
        "latitude": 36.2
      },
      {
        "longitude": 120.26,
        "latitude": 36.18
      },
      {
        "longitude": 120.31,
        "latitude": 36.19
      },
      {
        "longitude": 120.3,
        "latitude": 36.23
      },
      {
        "longitude": 120.32,
        "latitude": 36.23
      },
      {
        "longitude": 120.36,
        "latitude": 36.2
      },
      {
        "longitude": 120.36,
        "latitude": 36.17
      },
      {
        "longitude": 120.29,
        "latitude": 36.05
      },
      {
        "longitude": 120.34,
        "latitude": 36.06
      },
      {
        "longitude": 120.43,
        "latitude": 36.06
      },
      {
        "longitude": 120.47,
        "latitude": 36.09
      },
      {
        "longitude": 120.55,
        "latitude": 36.09
      },
      {
        "longitude": 120.55,
        "latitude": 36.11
      },
      {
        "longitude": 120.59,
        "latitude": 36.1
      },
      {
        "longitude": 120.62,
        "latitude": 36.12
      },
      {
        "longitude": 120.64,
        "latitude": 36.11
      },
      {
        "longitude": 120.67,
        "latitude": 36.13
      },
      {
        "longitude": 120.71,
        "latitude": 36.13
      },
      {
        "longitude": 120.7,
        "latitude": 36.16
      },
      {
        "longitude": 120.7,
        "latitude": 36.2
      },
      {
        "longitude": 120.68,
        "latitude": 36.24
      },
      {
        "longitude": 120.69,
        "latitude": 36.28
      },
      {
        "longitude": 120.66,
        "latitude": 36.28
      },
      {
        "longitude": 120.66,
        "latitude": 36.33
      },
      {
        "longitude": 120.74,
        "latitude": 36.33
      },
      {
        "longitude": 120.69,
        "latitude": 36.39
      },
      {
        "longitude": 120.76,
        "latitude": 36.46
      },
      {
        "longitude": 120.83,
        "latitude": 36.47
      },
      {
        "longitude": 120.84,
        "latitude": 36.46
      },
      {
        "longitude": 120.86,
        "latitude": 36.42
      },
      {
        "longitude": 120.85,
        "latitude": 36.4
      },
      {
        "longitude": 120.87,
        "latitude": 36.37
      },
      {
        "longitude": 120.91,
        "latitude": 36.41
      },
      {
        "longitude": 120.92,
        "latitude": 36.42
      },
      {
        "longitude": 120.91,
        "latitude": 36.45
      },
      {
        "longitude": 120.94,
        "latitude": 36.45
      },
      {
        "longitude": 120.97,
        "latitude": 36.47
      },
      {
        "longitude": 120.95,
        "latitude": 36.51
      },
      {
        "longitude": 120.98,
        "latitude": 36.55
      },
      {
        "longitude": 120.96,
        "latitude": 36.56
      },
      {
        "longitude": 120.91,
        "latitude": 36.57
      },
      {
        "longitude": 120.88,
        "latitude": 36.6
      },
      {
        "longitude": 120.85,
        "latitude": 36.62
      },
      {
        "longitude": 120.88,
        "latitude": 36.63
      },
      {
        "longitude": 120.93,
        "latitude": 36.61
      },
      {
        "longitude": 120.96,
        "latitude": 36.58
      },
      {
        "longitude": 121.03,
        "latitude": 36.57
      },
      {
        "longitude": 121.08,
        "latitude": 36.61
      },
      {
        "longitude": 121.16,
        "latitude": 36.65
      },
      {
        "longitude": 121.25,
        "latitude": 36.67
      },
      {
        "longitude": 121.3,
        "latitude": 36.7
      },
      {
        "longitude": 121.31,
        "latitude": 36.7
      },
      {
        "longitude": 121.36,
        "latitude": 36.71
      },
      {
        "longitude": 121.4,
        "latitude": 36.7
      },
      {
        "longitude": 121.39,
        "latitude": 36.74
      },
      {
        "longitude": 121.45,
        "latitude": 36.75
      },
      {
        "longitude": 121.5,
        "latitude": 36.8
      },
      {
        "longitude": 121.51,
        "latitude": 36.8
      },
      {
        "longitude": 121.57,
        "latitude": 36.83
      },
      {
        "longitude": 121.55,
        "latitude": 36.81
      },
      {
        "longitude": 121.49,
        "latitude": 36.79
      },
      {
        "longitude": 121.53,
        "latitude": 36.74
      },
      {
        "longitude": 121.58,
        "latitude": 36.74
      },
      {
        "longitude": 121.56,
        "latitude": 36.76
      },
      {
        "longitude": 121.65,
        "latitude": 36.72
      },
      {
        "longitude": 121.63,
        "latitude": 36.8
      },
      {
        "longitude": 121.68,
        "latitude": 36.82
      },
      {
        "longitude": 121.73,
        "latitude": 36.83
      },
      {
        "longitude": 121.76,
        "latitude": 36.85
      },
      {
        "longitude": 121.77,
        "latitude": 36.87
      },
      {
        "longitude": 121.93,
        "latitude": 36.93
      },
      {
        "longitude": 121.97,
        "latitude": 36.94
      },
      {
        "longitude": 122.01,
        "latitude": 36.96
      },
      {
        "longitude": 122.04,
        "latitude": 36.87
      },
      {
        "longitude": 122.05,
        "latitude": 36.9
      },
      {
        "longitude": 122.09,
        "latitude": 36.91
      },
      {
        "longitude": 122.12,
        "latitude": 36.94
      },
      {
        "longitude": 122.14,
        "latitude": 36.94
      },
      {
        "longitude": 122.12,
        "latitude": 36.89
      },
      {
        "longitude": 122.18,
        "latitude": 36.89
      },
      {
        "longitude": 122.19,
        "latitude": 36.87
      },
      {
        "longitude": 122.17,
        "latitude": 36.84
      },
      {
        "longitude": 122.22,
        "latitude": 36.85
      },
      {
        "longitude": 122.28,
        "latitude": 36.84
      },
      {
        "longitude": 122.34,
        "latitude": 36.83
      },
      {
        "longitude": 122.38,
        "latitude": 36.84
      },
      {
        "longitude": 122.38,
        "latitude": 36.87
      },
      {
        "longitude": 122.42,
        "latitude": 36.86
      },
      {
        "longitude": 122.45,
        "latitude": 36.88
      },
      {
        "longitude": 122.45,
        "latitude": 36.89
      },
      {
        "longitude": 122.43,
        "latitude": 36.91
      },
      {
        "longitude": 122.48,
        "latitude": 36.91
      },
      {
        "longitude": 122.49,
        "latitude": 36.89
      },
      {
        "longitude": 122.53,
        "latitude": 36.9
      },
      {
        "longitude": 122.56,
        "latitude": 36.97
      },
      {
        "longitude": 122.54,
        "latitude": 37
      },
      {
        "longitude": 122.58,
        "latitude": 37.04
      },
      {
        "longitude": 122.58,
        "latitude": 37.05
      },
      {
        "longitude": 122.49,
        "latitude": 37.03
      },
      {
        "longitude": 122.47,
        "latitude": 37.04
      },
      {
        "longitude": 122.48,
        "latitude": 37.06
      },
      {
        "longitude": 122.48,
        "latitude": 37.13
      },
      {
        "longitude": 122.53,
        "latitude": 37.15
      },
      {
        "longitude": 122.58,
        "latitude": 37.15
      },
      {
        "longitude": 122.57,
        "latitude": 37.18
      },
      {
        "longitude": 122.62,
        "latitude": 37.19
      },
      {
        "longitude": 122.59,
        "latitude": 37.26
      },
      {
        "longitude": 122.57,
        "latitude": 37.26
      },
      {
        "longitude": 122.57,
        "latitude": 37.3
      },
      {
        "longitude": 122.61,
        "latitude": 37.34
      },
      {
        "longitude": 122.61,
        "latitude": 37.36
      },
      {
        "longitude": 122.65,
        "latitude": 37.39
      },
      {
        "longitude": 122.69,
        "latitude": 37.37
      },
      {
        "longitude": 122.71,
        "latitude": 37.39
      },
      {
        "longitude": 122.7,
        "latitude": 37.42
      },
      {
        "longitude": 122.68,
        "latitude": 37.41
      },
      {
        "longitude": 122.64,
        "latitude": 37.43
      },
      {
        "longitude": 122.55,
        "latitude": 37.41
      },
      {
        "longitude": 122.5,
        "latitude": 37.41
      },
      {
        "longitude": 122.49,
        "latitude": 37.43
      },
      {
        "longitude": 122.42,
        "latitude": 37.41
      },
      {
        "longitude": 122.34,
        "latitude": 37.41
      },
      {
        "longitude": 122.28,
        "latitude": 37.43
      },
      {
        "longitude": 122.29,
        "latitude": 37.45
      },
      {
        "longitude": 122.25,
        "latitude": 37.47
      },
      {
        "longitude": 122.19,
        "latitude": 37.46
      },
      {
        "longitude": 122.17,
        "latitude": 37.44
      },
      {
        "longitude": 122.13,
        "latitude": 37.5
      },
      {
        "longitude": 122.16,
        "latitude": 37.52
      },
      {
        "longitude": 122.15,
        "latitude": 37.56
      },
      {
        "longitude": 122.09,
        "latitude": 37.55
      },
      {
        "longitude": 122.08,
        "latitude": 37.54
      },
      {
        "longitude": 122.02,
        "latitude": 37.53
      },
      {
        "longitude": 122,
        "latitude": 37.49
      },
      {
        "longitude": 121.92,
        "latitude": 37.47
      },
      {
        "longitude": 121.77,
        "latitude": 37.47
      },
      {
        "longitude": 121.67,
        "latitude": 37.47
      },
      {
        "longitude": 121.64,
        "latitude": 37.49
      },
      {
        "longitude": 121.58,
        "latitude": 37.46
      },
      {
        "longitude": 121.57,
        "latitude": 37.44
      },
      {
        "longitude": 121.48,
        "latitude": 37.48
      },
      {
        "longitude": 121.46,
        "latitude": 37.52
      },
      {
        "longitude": 121.4,
        "latitude": 37.56
      },
      {
        "longitude": 121.4,
        "latitude": 37.59
      },
      {
        "longitude": 121.44,
        "latitude": 37.59
      },
      {
        "longitude": 121.39,
        "latitude": 37.63
      },
      {
        "longitude": 121.35,
        "latitude": 37.64
      },
      {
        "longitude": 121.36,
        "latitude": 37.6
      },
      {
        "longitude": 121.3,
        "latitude": 37.58
      },
      {
        "longitude": 121.22,
        "latitude": 37.58
      },
      {
        "longitude": 121.17,
        "latitude": 37.6
      },
      {
        "longitude": 121.15,
        "latitude": 37.63
      },
      {
        "longitude": 121.16,
        "latitude": 37.65
      },
      {
        "longitude": 121.14,
        "latitude": 37.66
      },
      {
        "longitude": 121.16,
        "latitude": 37.7
      },
      {
        "longitude": 121.14,
        "latitude": 37.72
      },
      {
        "longitude": 121.04,
        "latitude": 37.72
      },
      {
        "longitude": 120.99,
        "latitude": 37.76
      },
      {
        "longitude": 120.94,
        "latitude": 37.79
      },
      {
        "longitude": 120.94,
        "latitude": 37.82
      },
      {
        "longitude": 120.87,
        "latitude": 37.83
      },
      {
        "longitude": 120.85,
        "latitude": 37.83
      },
      {
        "longitude": 120.84,
        "latitude": 37.82
      },
      {
        "longitude": 120.73,
        "latitude": 37.83
      },
      {
        "longitude": 120.66,
        "latitude": 37.79
      },
      {
        "longitude": 120.63,
        "latitude": 37.8
      },
      {
        "longitude": 120.59,
        "latitude": 37.76
      },
      {
        "longitude": 120.52,
        "latitude": 37.75
      },
      {
        "longitude": 120.45,
        "latitude": 37.76
      },
      {
        "longitude": 120.37,
        "latitude": 37.7
      },
      {
        "longitude": 120.23,
        "latitude": 37.69
      },
      {
        "longitude": 120.22,
        "latitude": 37.67
      },
      {
        "longitude": 120.27,
        "latitude": 37.66
      },
      {
        "longitude": 120.27,
        "latitude": 37.64
      },
      {
        "longitude": 120.22,
        "latitude": 37.62
      },
      {
        "longitude": 120.21,
        "latitude": 37.59
      },
      {
        "longitude": 120.25,
        "latitude": 37.56
      },
      {
        "longitude": 120.22,
        "latitude": 37.53
      },
      {
        "longitude": 120.14,
        "latitude": 37.48
      },
      {
        "longitude": 120.09,
        "latitude": 37.47
      },
      {
        "longitude": 120.06,
        "latitude": 37.45
      },
      {
        "longitude": 120.01,
        "latitude": 37.44
      },
      {
        "longitude": 119.95,
        "latitude": 37.42
      },
      {
        "longitude": 119.93,
        "latitude": 37.39
      },
      {
        "longitude": 119.84,
        "latitude": 37.38
      },
      {
        "longitude": 119.84,
        "latitude": 37.35
      },
      {
        "longitude": 119.88,
        "latitude": 37.31
      },
      {
        "longitude": 119.89,
        "latitude": 37.26
      },
      {
        "longitude": 119.87,
        "latitude": 37.23
      },
      {
        "longitude": 119.83,
        "latitude": 37.23
      },
      {
        "longitude": 119.81,
        "latitude": 37.2
      },
      {
        "longitude": 119.74,
        "latitude": 37.13
      },
      {
        "longitude": 119.69,
        "latitude": 37.14
      },
      {
        "longitude": 119.68,
        "latitude": 37.16
      },
      {
        "longitude": 119.58,
        "latitude": 37.13
      },
      {
        "longitude": 119.49,
        "latitude": 37.13
      },
      {
        "longitude": 119.33,
        "latitude": 37.1
      },
      {
        "longitude": 119.08,
        "latitude": 37.12
      },
      {
        "longitude": 118.8,
        "latitude": 37.18
      },
      {
        "longitude": 118.55,
        "latitude": 37.25
      },
      {
        "longitude": 118.35,
        "latitude": 37.36
      },
      {
        "longitude": 118.14,
        "latitude": 37.5
      },
      {
        "longitude": 118.09,
        "latitude": 37.56
      },
      {
        "longitude": 118.02,
        "latitude": 37.68
      },
      {
        "longitude": 117.82,
        "latitude": 37.82
      },
      {
        "longitude": 117.72,
        "latitude": 37.98
      },
      {
        "longitude": 117.6,
        "latitude": 38.18
      },
      {
        "longitude": 117.52,
        "latitude": 38.38
      },
      {
        "longitude": 117.48,
        "latitude": 38.6
      },
      {
        "longitude": 117.5,
        "latitude": 38.82
      },
      {
        "longitude": 117.48,
        "latitude": 39.01
      },
      {
        "longitude": 117.52,
        "latitude": 39.06
      },
      {
        "longitude": 117.64,
        "latitude": 39.2
      },
      {
        "longitude": 117.82,
        "latitude": 39.29
      },
      {
        "longitude": 117.98,
        "latitude": 39.32
      },
      {
        "longitude": 118.08,
        "latitude": 39.26
      },
      {
        "longitude": 118.28,
        "latitude": 39.14
      },
      {
        "longitude": 118.58,
        "latitude": 39.17
      },
      {
        "longitude": 118.78,
        "latitude": 39.18
      },
      {
        "longitude": 118.95,
        "latitude": 39.18
      },
      {
        "longitude": 118.9,
        "latitude": 39.14
      },
      {
        "longitude": 118.89,
        "latitude": 39.12
      },
      {
        "longitude": 118.93,
        "latitude": 39.12
      },
      {
        "longitude": 118.98,
        "latitude": 39.16
      },
      {
        "longitude": 119.02,
        "latitude": 39.19
      },
      {
        "longitude": 119.04,
        "latitude": 39.21
      },
      {
        "longitude": 119.1,
        "latitude": 39.24
      },
      {
        "longitude": 119.12,
        "latitude": 39.28
      },
      {
        "longitude": 119.19,
        "latitude": 39.34
      },
      {
        "longitude": 119.27,
        "latitude": 39.36
      },
      {
        "longitude": 119.32,
        "latitude": 39.41
      },
      {
        "longitude": 119.32,
        "latitude": 39.44
      },
      {
        "longitude": 119.27,
        "latitude": 39.5
      },
      {
        "longitude": 119.37,
        "latitude": 39.73
      },
      {
        "longitude": 119.47,
        "latitude": 39.81
      },
      {
        "longitude": 119.54,
        "latitude": 39.81
      },
      {
        "longitude": 119.52,
        "latitude": 39.84
      },
      {
        "longitude": 119.54,
        "latitude": 39.89
      },
      {
        "longitude": 119.59,
        "latitude": 39.91
      },
      {
        "longitude": 119.62,
        "latitude": 39.9
      },
      {
        "longitude": 119.64,
        "latitude": 39.93
      },
      {
        "longitude": 119.68,
        "latitude": 39.92
      },
      {
        "longitude": 119.73,
        "latitude": 39.94
      },
      {
        "longitude": 119.79,
        "latitude": 39.95
      },
      {
        "longitude": 119.82,
        "latitude": 39.98
      },
      {
        "longitude": 119.84,
        "latitude": 39.96
      },
      {
        "longitude": 119.87,
        "latitude": 39.96
      },
      {
        "longitude": 119.85,
        "latitude": 39.99
      },
      {
        "longitude": 119.92,
        "latitude": 39.99
      },
      {
        "longitude": 119.94,
        "latitude": 40.01
      },
      {
        "longitude": 119.95,
        "latitude": 40.04
      },
      {
        "longitude": 120.09,
        "latitude": 40.08
      },
      {
        "longitude": 120.13,
        "latitude": 40.07
      },
      {
        "longitude": 120.16,
        "latitude": 40.1
      },
      {
        "longitude": 120.27,
        "latitude": 40.13
      },
      {
        "longitude": 120.37,
        "latitude": 40.17
      },
      {
        "longitude": 120.45,
        "latitude": 40.18
      },
      {
        "longitude": 120.49,
        "latitude": 40.2
      },
      {
        "longitude": 120.52,
        "latitude": 40.26
      },
      {
        "longitude": 120.52,
        "latitude": 40.3
      },
      {
        "longitude": 120.54,
        "latitude": 40.33
      },
      {
        "longitude": 120.6,
        "latitude": 40.36
      },
      {
        "longitude": 120.6,
        "latitude": 40.4
      },
      {
        "longitude": 120.62,
        "latitude": 40.42
      },
      {
        "longitude": 120.62,
        "latitude": 40.44
      },
      {
        "longitude": 120.62,
        "latitude": 40.46
      },
      {
        "longitude": 120.67,
        "latitude": 40.47
      },
      {
        "longitude": 120.69,
        "latitude": 40.51
      },
      {
        "longitude": 120.72,
        "latitude": 40.52
      },
      {
        "longitude": 120.73,
        "latitude": 40.54
      },
      {
        "longitude": 120.82,
        "latitude": 40.59
      },
      {
        "longitude": 120.84,
        "latitude": 40.64
      },
      {
        "longitude": 120.83,
        "latitude": 40.67
      },
      {
        "longitude": 120.86,
        "latitude": 40.68
      },
      {
        "longitude": 120.94,
        "latitude": 40.69
      },
      {
        "longitude": 120.98,
        "latitude": 40.71
      },
      {
        "longitude": 121.03,
        "latitude": 40.71
      },
      {
        "longitude": 121.03,
        "latitude": 40.75
      },
      {
        "longitude": 120.99,
        "latitude": 40.74
      },
      {
        "longitude": 120.98,
        "latitude": 40.77
      },
      {
        "longitude": 120.99,
        "latitude": 40.79
      },
      {
        "longitude": 120.97,
        "latitude": 40.81
      },
      {
        "longitude": 121.01,
        "latitude": 40.81
      },
      {
        "longitude": 121.01,
        "latitude": 40.78
      },
      {
        "longitude": 121.09,
        "latitude": 40.8
      },
      {
        "longitude": 121.08,
        "latitude": 40.82
      },
      {
        "longitude": 121.1,
        "latitude": 40.84
      },
      {
        "longitude": 121.13,
        "latitude": 40.87
      },
      {
        "longitude": 121.18,
        "latitude": 40.87
      },
      {
        "longitude": 121.24,
        "latitude": 40.85
      },
      {
        "longitude": 121.29,
        "latitude": 40.85
      },
      {
        "longitude": 121.44,
        "latitude": 40.83
      },
      {
        "longitude": 121.44,
        "latitude": 40.88
      },
      {
        "longitude": 121.5,
        "latitude": 40.88
      },
      {
        "longitude": 121.53,
        "latitude": 40.85
      },
      {
        "longitude": 121.55,
        "latitude": 40.85
      },
      {
        "longitude": 121.55,
        "latitude": 40.82
      },
      {
        "longitude": 121.58,
        "latitude": 40.84
      },
      {
        "longitude": 121.63,
        "latitude": 40.84
      },
      {
        "longitude": 121.68,
        "latitude": 40.83
      },
      {
        "longitude": 121.73,
        "latitude": 40.85
      },
      {
        "longitude": 121.74,
        "latitude": 40.86
      },
      {
        "longitude": 121.78,
        "latitude": 40.89
      },
      {
        "longitude": 121.82,
        "latitude": 40.89
      },
      {
        "longitude": 121.84,
        "latitude": 40.83
      },
      {
        "longitude": 121.88,
        "latitude": 40.8
      },
      {
        "longitude": 121.93,
        "latitude": 40.8
      },
      {
        "longitude": 121.94,
        "latitude": 40.71
      },
      {
        "longitude": 121.95,
        "latitude": 40.68
      },
      {
        "longitude": 122.03,
        "latitude": 40.67
      },
      {
        "longitude": 122.07,
        "latitude": 40.65
      },
      {
        "longitude": 122.15,
        "latitude": 40.59
      },
      {
        "longitude": 122.08,
        "latitude": 40.49
      },
      {
        "longitude": 122.16,
        "latitude": 40.51
      },
      {
        "longitude": 122.23,
        "latitude": 40.54
      },
      {
        "longitude": 122.3,
        "latitude": 40.59
      },
      {
        "longitude": 122.36,
        "latitude": 40.64
      },
      {
        "longitude": 122.43,
        "latitude": 40.68
      },
      {
        "longitude": 122.5,
        "latitude": 40.72
      },
      {
        "longitude": 122.56,
        "latitude": 40.77
      },
      {
        "longitude": 122.62,
        "latitude": 40.83
      },
      {
        "longitude": 122.68,
        "latitude": 40.88
      },
      {
        "longitude": 122.76,
        "latitude": 40.9
      },
      {
        "longitude": 122.84,
        "latitude": 40.9
      },
      {
        "longitude": 122.92,
        "latitude": 40.92
      },
      {
        "longitude": 122.98,
        "latitude": 40.98
      },
      {
        "longitude": 123.03,
        "latitude": 41.06
      },
      {
        "longitude": 123.09,
        "latitude": 41.14
      },
      {
        "longitude": 123.15,
        "latitude": 41.19
      },
      {
        "longitude": 123.22,
        "latitude": 41.24
      },
      {
        "longitude": 123.27,
        "latitude": 41.31
      },
      {
        "longitude": 123.32,
        "latitude": 41.4
      },
      {
        "longitude": 123.46,
        "latitude": 41.45
      },
      {
        "longitude": 123.59,
        "latitude": 41.47
      },
      {
        "longitude": 123.73,
        "latitude": 41.48
      },
      {
        "longitude": 123.86,
        "latitude": 41.52
      },
      {
        "longitude": 124,
        "latitude": 41.54
      },
      {
        "longitude": 124.14,
        "latitude": 41.55
      },
      {
        "longitude": 124.2,
        "latitude": 41.62
      },
      {
        "longitude": 124.24,
        "latitude": 41.71
      },
      {
        "longitude": 124.31,
        "latitude": 41.76
      },
      {
        "longitude": 124.42,
        "latitude": 41.74
      },
      {
        "longitude": 124.53,
        "latitude": 41.73
      },
      {
        "longitude": 124.64,
        "latitude": 41.7
      },
      {
        "longitude": 124.75,
        "latitude": 41.7
      },
      {
        "longitude": 124.87,
        "latitude": 41.71
      },
      {
        "longitude": 125.09,
        "latitude": 41.73
      },
      {
        "longitude": 125.33,
        "latitude": 41.81
      },
      {
        "longitude": 125.46,
        "latitude": 41.86
      },
      {
        "longitude": 125.59,
        "latitude": 41.91
      },
      {
        "longitude": 125.71,
        "latitude": 41.98
      },
      {
        "longitude": 125.83,
        "latitude": 42.04
      },
      {
        "longitude": 125.95,
        "latitude": 42.11
      },
      {
        "longitude": 126.02,
        "latitude": 42.15
      },
      {
        "longitude": 125.99,
        "latitude": 42.23
      },
      {
        "longitude": 125.9,
        "latitude": 42.32
      },
      {
        "longitude": 125.8,
        "latitude": 42.41
      },
      {
        "longitude": 125.71,
        "latitude": 42.51
      },
      {
        "longitude": 125.63,
        "latitude": 42.6
      },
      {
        "longitude": 125.53,
        "latitude": 42.67
      },
      {
        "longitude": 125.42,
        "latitude": 42.74
      },
      {
        "longitude": 125.31,
        "latitude": 42.8
      },
      {
        "longitude": 125.2,
        "latitude": 42.88
      },
      {
        "longitude": 125.1,
        "latitude": 42.96
      },
      {
        "longitude": 125.02,
        "latitude": 42.96
      },
      {
        "longitude": 124.94,
        "latitude": 42.99
      },
      {
        "longitude": 124.86,
        "latitude": 43.04
      },
      {
        "longitude": 124.74,
        "latitude": 43.04
      },
      {
        "longitude": 124.61,
        "latitude": 43.03
      },
      {
        "longitude": 124.49,
        "latitude": 43.03
      },
      {
        "longitude": 124.37,
        "latitude": 43.03
      },
      {
        "longitude": 124.25,
        "latitude": 43.02
      },
      {
        "longitude": 124.13,
        "latitude": 43
      },
      {
        "longitude": 124.01,
        "latitude": 42.98
      },
      {
        "longitude": 123.93,
        "latitude": 43.04
      },
      {
        "longitude": 123.85,
        "latitude": 43.05
      },
      {
        "longitude": 123.77,
        "latitude": 43.04
      },
      {
        "longitude": 123.68,
        "latitude": 43.04
      },
      {
        "longitude": 123.6,
        "latitude": 43.05
      },
      {
        "longitude": 123.53,
        "latitude": 43.04
      },
      {
        "longitude": 123.45,
        "latitude": 43
      },
      {
        "longitude": 123.37,
        "latitude": 42.96
      },
      {
        "longitude": 123.24,
        "latitude": 42.92
      },
      {
        "longitude": 123.12,
        "latitude": 42.88
      },
      {
        "longitude": 122.99,
        "latitude": 42.84
      },
      {
        "longitude": 122.87,
        "latitude": 42.81
      },
      {
        "longitude": 122.74,
        "latitude": 42.8
      },
      {
        "longitude": 122.61,
        "latitude": 42.79
      },
      {
        "longitude": 122.48,
        "latitude": 42.77
      },
      {
        "longitude": 122.35,
        "latitude": 42.75
      },
      {
        "longitude": 122.27,
        "latitude": 42.74
      },
      {
        "longitude": 122.19,
        "latitude": 42.72
      },
      {
        "longitude": 122.12,
        "latitude": 42.68
      },
      {
        "longitude": 122.04,
        "latitude": 42.65
      },
      {
        "longitude": 121.96,
        "latitude": 42.66
      },
      {
        "longitude": 121.87,
        "latitude": 42.69
      },
      {
        "longitude": 121.78,
        "latitude": 42.73
      },
      {
        "longitude": 121.7,
        "latitude": 42.73
      },
      {
        "longitude": 121.62,
        "latitude": 42.69
      },
      {
        "longitude": 121.55,
        "latitude": 42.65
      },
      {
        "longitude": 121.47,
        "latitude": 42.63
      },
      {
        "longitude": 121.4,
        "latitude": 42.62
      },
      {
        "longitude": 121.32,
        "latitude": 42.59
      },
      {
        "longitude": 121.25,
        "latitude": 42.53
      },
      {
        "longitude": 121.12,
        "latitude": 42.51
      },
      {
        "longitude": 121,
        "latitude": 42.5
      },
      {
        "longitude": 120.87,
        "latitude": 42.48
      },
      {
        "longitude": 120.75,
        "latitude": 42.49
      },
      {
        "longitude": 120.63,
        "latitude": 42.5
      },
      {
        "longitude": 120.5,
        "latitude": 42.51
      },
      {
        "longitude": 120.37,
        "latitude": 42.51
      },
      {
        "longitude": 120.31,
        "latitude": 42.42
      },
      {
        "longitude": 120.18,
        "latitude": 42.41
      },
      {
        "longitude": 120.05,
        "latitude": 42.39
      },
      {
        "longitude": 119.93,
        "latitude": 42.39
      },
      {
        "longitude": 119.8,
        "latitude": 42.4
      },
      {
        "longitude": 119.68,
        "latitude": 42.42
      },
      {
        "longitude": 119.55,
        "latitude": 42.43
      },
      {
        "longitude": 119.42,
        "latitude": 42.44
      },
      {
        "longitude": 119.35,
        "latitude": 42.36
      },
      {
        "longitude": 119.28,
        "latitude": 42.3
      },
      {
        "longitude": 119.2,
        "latitude": 42.3
      },
      {
        "longitude": 119.12,
        "latitude": 42.31
      },
      {
        "longitude": 119.04,
        "latitude": 42.3
      },
      {
        "longitude": 118.96,
        "latitude": 42.26
      },
      {
        "longitude": 118.88,
        "latitude": 42.25
      },
      {
        "longitude": 118.79,
        "latitude": 42.29
      },
      {
        "longitude": 118.7,
        "latitude": 42.35
      },
      {
        "longitude": 118.56,
        "latitude": 42.31
      },
      {
        "longitude": 118.43,
        "latitude": 42.27
      },
      {
        "longitude": 118.31,
        "latitude": 42.21
      },
      {
        "longitude": 118.19,
        "latitude": 42.14
      },
      {
        "longitude": 118.07,
        "latitude": 42.08
      },
      {
        "longitude": 117.94,
        "latitude": 42.02
      },
      {
        "longitude": 117.85,
        "latitude": 42.05
      },
      {
        "longitude": 117.76,
        "latitude": 42.08
      },
      {
        "longitude": 117.68,
        "latitude": 42.08
      },
      {
        "longitude": 117.61,
        "latitude": 42.05
      },
      {
        "longitude": 117.53,
        "latitude": 42
      },
      {
        "longitude": 117.46,
        "latitude": 41.98
      },
      {
        "longitude": 117.38,
        "latitude": 41.96
      },
      {
        "longitude": 117.31,
        "latitude": 41.93
      },
      {
        "longitude": 117.23,
        "latitude": 41.87
      },
      {
        "longitude": 117.17,
        "latitude": 41.81
      },
      {
        "longitude": 117.09,
        "latitude": 41.77
      },
      {
        "longitude": 117.01,
        "latitude": 41.75
      },
      {
        "longitude": 116.93,
        "latitude": 41.76
      },
      {
        "longitude": 116.85,
        "latitude": 41.75
      },
      {
        "longitude": 116.78,
        "latitude": 41.73
      },
      {
        "longitude": 116.7,
        "latitude": 41.71
      },
      {
        "longitude": 116.62,
        "latitude": 41.69
      },
      {
        "longitude": 116.55,
        "latitude": 41.67
      },
      {
        "longitude": 116.47,
        "latitude": 41.65
      },
      {
        "longitude": 116.39,
        "latitude": 41.63
      },
      {
        "longitude": 116.32,
        "latitude": 41.6
      },
      {
        "longitude": 116.24,
        "latitude": 41.58
      },
      {
        "longitude": 116.16,
        "latitude": 41.56
      },
      {
        "longitude": 116.03,
        "latitude": 41.55
      },
      {
        "longitude": 115.9,
        "latitude": 41.53
      },
      {
        "longitude": 115.77,
        "latitude": 41.52
      },
      {
        "longitude": 115.64,
        "latitude": 41.51
      },
      {
        "longitude": 115.52,
        "latitude": 41.53
      },
      {
        "longitude": 115.39,
        "latitude": 41.55
      },
      {
        "longitude": 115.26,
        "latitude": 41.56
      },
      {
        "longitude": 115.13,
        "latitude": 41.56
      },
      {
        "longitude": 115.04,
        "latitude": 41.61
      },
      {
        "longitude": 114.91,
        "latitude": 41.6
      },
      {
        "longitude": 114.77,
        "latitude": 41.59
      },
      {
        "longitude": 114.64,
        "latitude": 41.59
      },
      {
        "longitude": 114.51,
        "latitude": 41.58
      },
      {
        "longitude": 114.37,
        "latitude": 41.57
      },
      {
        "longitude": 114.24,
        "latitude": 41.56
      },
      {
        "longitude": 114.15,
        "latitude": 41.64
      },
      {
        "longitude": 114.06,
        "latitude": 41.71
      },
      {
        "longitude": 113.98,
        "latitude": 41.72
      },
      {
        "longitude": 113.9,
        "latitude": 41.69
      },
      {
        "longitude": 113.83,
        "latitude": 41.65
      },
      {
        "longitude": 113.75,
        "latitude": 41.63
      },
      {
        "longitude": 113.66,
        "latitude": 41.63
      },
      {
        "longitude": 113.53,
        "latitude": 41.6
      },
      {
        "longitude": 113.41,
        "latitude": 41.57
      },
      {
        "longitude": 113.28,
        "latitude": 41.55
      },
      {
        "longitude": 113.16,
        "latitude": 41.51
      },
      {
        "longitude": 113.05,
        "latitude": 41.46
      },
      {
        "longitude": 112.94,
        "latitude": 41.4
      },
      {
        "longitude": 112.82,
        "latitude": 41.35
      },
      {
        "longitude": 112.7,
        "latitude": 41.31
      },
      {
        "longitude": 112.58,
        "latitude": 41.26
      },
      {
        "longitude": 112.45,
        "latitude": 41.22
      },
      {
        "longitude": 112.33,
        "latitude": 41.18
      },
      {
        "longitude": 112.2,
        "latitude": 41.15
      },
      {
        "longitude": 112.07,
        "latitude": 41.14
      },
      {
        "longitude": 111.94,
        "latitude": 41.12
      },
      {
        "longitude": 111.81,
        "latitude": 41.1
      },
      {
        "longitude": 111.74,
        "latitude": 41.06
      },
      {
        "longitude": 111.66,
        "latitude": 40.99
      },
      {
        "longitude": 111.59,
        "latitude": 40.93
      },
      {
        "longitude": 111.51,
        "latitude": 40.92
      },
      {
        "longitude": 111.43,
        "latitude": 40.92
      },
      {
        "longitude": 111.35,
        "latitude": 40.93
      },
      {
        "longitude": 111.27,
        "latitude": 40.93
      },
      {
        "longitude": 111.19,
        "latitude": 40.92
      },
      {
        "longitude": 111.11,
        "latitude": 40.92
      },
      {
        "longitude": 111.03,
        "latitude": 40.92
      },
      {
        "longitude": 110.95,
        "latitude": 40.93
      },
      {
        "longitude": 110.87,
        "latitude": 40.92
      },
      {
        "longitude": 110.79,
        "latitude": 40.9
      },
      {
        "longitude": 110.71,
        "latitude": 40.89
      },
      {
        "longitude": 110.63,
        "latitude": 40.9
      },
      {
        "longitude": 110.55,
        "latitude": 40.9
      },
      {
        "longitude": 110.47,
        "latitude": 40.88
      },
      {
        "longitude": 110.39,
        "latitude": 40.86
      },
      {
        "longitude": 110.31,
        "latitude": 40.85
      },
      {
        "longitude": 110.23,
        "latitude": 40.86
      },
      {
        "longitude": 110.15,
        "latitude": 40.85
      },
      {
        "longitude": 110.07,
        "latitude": 40.84
      },
      {
        "longitude": 109.99,
        "latitude": 40.82
      },
      {
        "longitude": 109.91,
        "latitude": 40.84
      },
      {
        "longitude": 109.83,
        "latitude": 40.9
      },
      {
        "longitude": 109.76,
        "latitude": 40.97
      },
      {
        "longitude": 109.68,
        "latitude": 41.01
      },
      {
        "longitude": 109.6,
        "latitude": 41
      },
      {
        "longitude": 109.52,
        "latitude": 40.96
      },
      {
        "longitude": 109.45,
        "latitude": 40.94
      },
      {
        "longitude": 109.37,
        "latitude": 40.95
      },
      {
        "longitude": 109.29,
        "latitude": 40.95
      },
      {
        "longitude": 109.21,
        "latitude": 40.91
      },
      {
        "longitude": 109.13,
        "latitude": 40.84
      },
      {
        "longitude": 108.99,
        "latitude": 40.86
      },
      {
        "longitude": 108.86,
        "latitude": 40.87
      },
      {
        "longitude": 108.72,
        "latitude": 40.87
      },
      {
        "longitude": 108.59,
        "latitude": 40.89
      },
      {
        "longitude": 108.46,
        "latitude": 40.91
      },
      {
        "longitude": 108.32,
        "latitude": 40.91
      },
      {
        "longitude": 108.18,
        "latitude": 40.9
      },
      {
        "longitude": 108.1,
        "latitude": 40.88
      },
      {
        "longitude": 108.02,
        "latitude": 40.9
      },
      {
        "longitude": 107.95,
        "latitude": 40.95
      },
      {
        "longitude": 107.87,
        "latitude": 41
      },
      {
        "longitude": 107.8,
        "latitude": 41.03
      },
      {
        "longitude": 107.72,
        "latitude": 41.05
      },
      {
        "longitude": 107.64,
        "latitude": 41.08
      },
      {
        "longitude": 107.57,
        "latitude": 41.11
      },
      {
        "longitude": 107.49,
        "latitude": 41.12
      },
      {
        "longitude": 107.41,
        "latitude": 41.13
      },
      {
        "longitude": 107.33,
        "latitude": 41.13
      },
      {
        "longitude": 107.25,
        "latitude": 41.12
      },
      {
        "longitude": 107.17,
        "latitude": 41.11
      },
      {
        "longitude": 107.16,
        "latitude": 41.11
      },
      {
        "longitude": 106.93,
        "latitude": 41
      },
      {
        "longitude": 107.11,
        "latitude": 40.54
      },
      {
        "longitude": 107.11,
        "latitude": 40.52
      },
      {
        "longitude": 107.1,
        "latitude": 40.48
      },
      {
        "longitude": 107.1,
        "latitude": 40.47
      },
      {
        "longitude": 107.08,
        "latitude": 40.43
      },
      {
        "longitude": 107.03,
        "latitude": 40.31
      },
      {
        "longitude": 106.96,
        "latitude": 40.17
      },
      {
        "longitude": 106.54,
        "latitude": 39.85
      },
      {
        "longitude": 106.56,
        "latitude": 39.35
      },
      {
        "longitude": 106.63,
        "latitude": 39.36
      },
      {
        "longitude": 106.52,
        "latitude": 39.34
      },
      {
        "longitude": 106.4,
        "latitude": 39.32
      },
      {
        "longitude": 106.29,
        "latitude": 39.27
      },
      {
        "longitude": 106.28,
        "latitude": 39.15
      },
      {
        "longitude": 106.14,
        "latitude": 39.15
      },
      {
        "longitude": 106.06,
        "latitude": 39.06
      },
      {
        "longitude": 106,
        "latitude": 38.96
      },
      {
        "longitude": 105.96,
        "latitude": 38.86
      },
      {
        "longitude": 105.9,
        "latitude": 38.76
      },
      {
        "longitude": 105.85,
        "latitude": 38.65
      },
      {
        "longitude": 105.87,
        "latitude": 38.52
      },
      {
        "longitude": 105.88,
        "latitude": 38.4
      },
      {
        "longitude": 105.86,
        "latitude": 38.27
      },
      {
        "longitude": 105.77,
        "latitude": 38.14
      },
      {
        "longitude": 105.84,
        "latitude": 38.01
      },
      {
        "longitude": 105.76,
        "latitude": 37.8
      },
      {
        "longitude": 105.64,
        "latitude": 37.78
      },
      {
        "longitude": 105.6,
        "latitude": 37.7
      },
      {
        "longitude": 105.47,
        "latitude": 37.7
      },
      {
        "longitude": 105.44,
        "latitude": 37.7
      },
      {
        "longitude": 105.22,
        "latitude": 37.68
      },
      {
        "longitude": 104.99,
        "latitude": 37.55
      },
      {
        "longitude": 104.87,
        "latitude": 37.56
      },
      {
        "longitude": 104.75,
        "latitude": 37.57
      },
      {
        "longitude": 104.64,
        "latitude": 37.56
      },
      {
        "longitude": 104.53,
        "latitude": 37.53
      },
      {
        "longitude": 104.41,
        "latitude": 37.52
      },
      {
        "longitude": 104.3,
        "latitude": 37.43
      },
      {
        "longitude": 104.31,
        "latitude": 37.43
      },
      {
        "longitude": 104.27,
        "latitude": 37.42
      },
      {
        "longitude": 104.29,
        "latitude": 37.42
      },
      {
        "longitude": 104.41,
        "latitude": 37.43
      },
      {
        "longitude": 104.51,
        "latitude": 37.45
      },
      {
        "longitude": 104.62,
        "latitude": 37.44
      },
      {
        "longitude": 104.46,
        "latitude": 37.2
      },
      {
        "longitude": 104.3,
        "latitude": 37.18
      },
      {
        "longitude": 104.35,
        "latitude": 37.13
      },
      {
        "longitude": 104.3,
        "latitude": 37.14
      },
      {
        "longitude": 104.27,
        "latitude": 37.21
      },
      {
        "longitude": 104.3,
        "latitude": 37.13
      },
      {
        "longitude": 104.31,
        "latitude": 37.06
      },
      {
        "longitude": 104.32,
        "latitude": 36.98
      },
      {
        "longitude": 104.34,
        "latitude": 36.9
      },
      {
        "longitude": 104.58,
        "latitude": 36.84
      },
      {
        "longitude": 104.73,
        "latitude": 36.69
      },
      {
        "longitude": 104.69,
        "latitude": 36.57
      },
      {
        "longitude": 104.83,
        "latitude": 36.59
      },
      {
        "longitude": 104.96,
        "latitude": 36.6
      },
      {
        "longitude": 105.1,
        "latitude": 36.6
      },
      {
        "longitude": 105.23,
        "latitude": 36.61
      },
      {
        "longitude": 105.35,
        "latitude": 36.64
      },
      {
        "longitude": 105.49,
        "latitude": 36.68
      },
      {
        "longitude": 105.62,
        "latitude": 36.71
      },
      {
        "longitude": 105.53,
        "latitude": 36.94
      },
      {
        "longitude": 105.54,
        "latitude": 36.98
      },
      {
        "longitude": 105.57,
        "latitude": 36.98
      },
      {
        "longitude": 105.69,
        "latitude": 36.97
      },
      {
        "longitude": 105.75,
        "latitude": 36.91
      },
      {
        "longitude": 105.76,
        "latitude": 36.91
      },
      {
        "longitude": 105.86,
        "latitude": 37
      },
      {
        "longitude": 105.86,
        "latitude": 37.1
      },
      {
        "longitude": 106.06,
        "latitude": 37.14
      },
      {
        "longitude": 106.28,
        "latitude": 37.05
      },
      {
        "longitude": 106.32,
        "latitude": 37.06
      },
      {
        "longitude": 106.34,
        "latitude": 37.06
      },
      {
        "longitude": 106.34,
        "latitude": 37.07
      },
      {
        "longitude": 106.37,
        "latitude": 37.08
      },
      {
        "longitude": 106.4,
        "latitude": 37.25
      },
      {
        "longitude": 106.32,
        "latitude": 37.53
      },
      {
        "longitude": 106.51,
        "latitude": 37.49
      },
      {
        "longitude": 106.67,
        "latitude": 37.3
      },
      {
        "longitude": 106.61,
        "latitude": 37.19
      },
      {
        "longitude": 106.62,
        "latitude": 37.14
      },
      {
        "longitude": 106.61,
        "latitude": 37.14
      },
      {
        "longitude": 106.64,
        "latitude": 36.96
      },
      {
        "longitude": 106.54,
        "latitude": 36.99
      },
      {
        "longitude": 106.55,
        "latitude": 36.98
      },
      {
        "longitude": 106.54,
        "latitude": 36.98
      },
      {
        "longitude": 106.64,
        "latitude": 36.89
      },
      {
        "longitude": 106.61,
        "latitude": 36.79
      },
      {
        "longitude": 106.62,
        "latitude": 36.71
      },
      {
        "longitude": 106.63,
        "latitude": 36.61
      },
      {
        "longitude": 106.87,
        "latitude": 36.52
      },
      {
        "longitude": 106.9,
        "latitude": 36.43
      },
      {
        "longitude": 106.99,
        "latitude": 36.4
      },
      {
        "longitude": 107.02,
        "latitude": 36.34
      },
      {
        "longitude": 106.96,
        "latitude": 36.26
      },
      {
        "longitude": 107.01,
        "latitude": 36.18
      },
      {
        "longitude": 107,
        "latitude": 36.14
      },
      {
        "longitude": 107.04,
        "latitude": 36.13
      },
      {
        "longitude": 107.06,
        "latitude": 36.09
      },
      {
        "longitude": 107.11,
        "latitude": 36.09
      },
      {
        "longitude": 107.03,
        "latitude": 36.03
      },
      {
        "longitude": 106.89,
        "latitude": 35.96
      },
      {
        "longitude": 106.92,
        "latitude": 35.94
      },
      {
        "longitude": 106.85,
        "latitude": 35.89
      },
      {
        "longitude": 106.91,
        "latitude": 35.77
      },
      {
        "longitude": 106.75,
        "latitude": 35.71
      },
      {
        "longitude": 107.06,
        "latitude": 35.47
      },
      {
        "longitude": 107.17,
        "latitude": 35.48
      },
      {
        "longitude": 107.17,
        "latitude": 35.4
      },
      {
        "longitude": 107.12,
        "latitude": 35.38
      },
      {
        "longitude": 107.21,
        "latitude": 35.36
      },
      {
        "longitude": 107.18,
        "latitude": 35.3
      },
      {
        "longitude": 107.09,
        "latitude": 35.38
      },
      {
        "longitude": 106.95,
        "latitude": 35.41
      },
      {
        "longitude": 106.82,
        "latitude": 35.33
      },
      {
        "longitude": 106.85,
        "latitude": 35.21
      },
      {
        "longitude": 106.8,
        "latitude": 35.13
      },
      {
        "longitude": 106.79,
        "latitude": 35.13
      },
      {
        "longitude": 106.68,
        "latitude": 35.1
      },
      {
        "longitude": 106.55,
        "latitude": 35.09
      },
      {
        "longitude": 106.53,
        "latitude": 35.06
      },
      {
        "longitude": 106.49,
        "latitude": 35.02
      },
      {
        "longitude": 106.45,
        "latitude": 34.96
      },
      {
        "longitude": 106.45,
        "latitude": 34.95
      },
      {
        "longitude": 106.44,
        "latitude": 34.93
      },
      {
        "longitude": 106.49,
        "latitude": 34.78
      },
      {
        "longitude": 106.48,
        "latitude": 34.73
      },
      {
        "longitude": 106.44,
        "latitude": 34.69
      },
      {
        "longitude": 106.45,
        "latitude": 34.65
      },
      {
        "longitude": 106.31,
        "latitude": 34.59
      },
      {
        "longitude": 106.34,
        "latitude": 34.52
      },
      {
        "longitude": 106.56,
        "latitude": 34.48
      },
      {
        "longitude": 106.65,
        "latitude": 34.42
      },
      {
        "longitude": 106.72,
        "latitude": 34.36
      },
      {
        "longitude": 106.67,
        "latitude": 34.25
      },
      {
        "longitude": 106.66,
        "latitude": 34.25
      },
      {
        "longitude": 106.52,
        "latitude": 34.3
      },
      {
        "longitude": 106.49,
        "latitude": 34.25
      },
      {
        "longitude": 106.55,
        "latitude": 34.25
      },
      {
        "longitude": 106.59,
        "latitude": 34.14
      },
      {
        "longitude": 106.5,
        "latitude": 34.11
      },
      {
        "longitude": 106.42,
        "latitude": 33.88
      },
      {
        "longitude": 106.49,
        "latitude": 33.86
      },
      {
        "longitude": 106.48,
        "latitude": 33.71
      },
      {
        "longitude": 106.57,
        "latitude": 33.64
      },
      {
        "longitude": 106.53,
        "latitude": 33.51
      },
      {
        "longitude": 106.52,
        "latitude": 33.52
      },
      {
        "longitude": 106.46,
        "latitude": 33.54
      },
      {
        "longitude": 106.43,
        "latitude": 33.62
      },
      {
        "longitude": 106.19,
        "latitude": 33.55
      },
      {
        "longitude": 106.1,
        "latitude": 33.61
      },
      {
        "longitude": 105.96,
        "latitude": 33.61
      },
      {
        "longitude": 105.96,
        "latitude": 33.62
      },
      {
        "longitude": 105.88,
        "latitude": 33.54
      },
      {
        "longitude": 105.84,
        "latitude": 33.5
      },
      {
        "longitude": 105.83,
        "latitude": 33.38
      },
      {
        "longitude": 105.71,
        "latitude": 33.38
      },
      {
        "longitude": 105.79,
        "latitude": 33.26
      },
      {
        "longitude": 105.96,
        "latitude": 33.21
      },
      {
        "longitude": 105.96,
        "latitude": 33.15
      },
      {
        "longitude": 105.93,
        "latitude": 33.2
      },
      {
        "longitude": 105.9,
        "latitude": 33.15
      },
      {
        "longitude": 105.92,
        "latitude": 33.01
      },
      {
        "longitude": 105.87,
        "latitude": 32.95
      },
      {
        "longitude": 105.78,
        "latitude": 32.93
      },
      {
        "longitude": 105.56,
        "latitude": 32.89
      },
      {
        "longitude": 105.42,
        "latitude": 32.93
      },
      {
        "longitude": 105.38,
        "latitude": 32.86
      },
      {
        "longitude": 105.45,
        "latitude": 32.74
      },
      {
        "longitude": 105.14,
        "latitude": 32.6
      },
      {
        "longitude": 105.01,
        "latitude": 32.64
      },
      {
        "longitude": 104.89,
        "latitude": 32.66
      },
      {
        "longitude": 104.77,
        "latitude": 32.66
      },
      {
        "longitude": 104.64,
        "latitude": 32.67
      },
      {
        "longitude": 104.3,
        "latitude": 32.84
      },
      {
        "longitude": 104.29,
        "latitude": 32.94
      },
      {
        "longitude": 104.43,
        "latitude": 33.02
      },
      {
        "longitude": 104.34,
        "latitude": 33.05
      },
      {
        "longitude": 104.38,
        "latitude": 33.11
      },
      {
        "longitude": 104.31,
        "latitude": 33.31
      },
      {
        "longitude": 104.44,
        "latitude": 33.33
      },
      {
        "longitude": 104.29,
        "latitude": 33.34
      },
      {
        "longitude": 104.18,
        "latitude": 33.48
      },
      {
        "longitude": 104.17,
        "latitude": 33.61
      },
      {
        "longitude": 104.08,
        "latitude": 33.68
      },
      {
        "longitude": 103.97,
        "latitude": 33.7
      },
      {
        "longitude": 103.88,
        "latitude": 33.68
      },
      {
        "longitude": 103.77,
        "latitude": 33.66
      },
      {
        "longitude": 103.59,
        "latitude": 33.72
      },
      {
        "longitude": 103.54,
        "latitude": 33.68
      },
      {
        "longitude": 103.48,
        "latitude": 33.73
      },
      {
        "longitude": 103.52,
        "latitude": 33.81
      },
      {
        "longitude": 103.35,
        "latitude": 33.75
      },
      {
        "longitude": 103.15,
        "latitude": 33.81
      },
      {
        "longitude": 103.18,
        "latitude": 33.9
      },
      {
        "longitude": 103.12,
        "latitude": 33.95
      },
      {
        "longitude": 103.12,
        "latitude": 34.06
      },
      {
        "longitude": 103.17,
        "latitude": 34.09
      },
      {
        "longitude": 103.1,
        "latitude": 34.19
      },
      {
        "longitude": 103.03,
        "latitude": 34.2
      },
      {
        "longitude": 103.07,
        "latitude": 34.3
      },
      {
        "longitude": 103.02,
        "latitude": 34.19
      },
      {
        "longitude": 102.97,
        "latitude": 34.08
      },
      {
        "longitude": 102.93,
        "latitude": 33.96
      },
      {
        "longitude": 102.91,
        "latitude": 33.84
      },
      {
        "longitude": 102.88,
        "latitude": 33.72
      },
      {
        "longitude": 102.84,
        "latitude": 33.64
      },
      {
        "longitude": 102.85,
        "latitude": 33.56
      },
      {
        "longitude": 102.85,
        "latitude": 33.47
      },
      {
        "longitude": 102.97,
        "latitude": 33.33
      },
      {
        "longitude": 103.37,
        "latitude": 33.17
      },
      {
        "longitude": 103.47,
        "latitude": 33.09
      },
      {
        "longitude": 103.57,
        "latitude": 32.95
      },
      {
        "longitude": 103.65,
        "latitude": 32.85
      },
      {
        "longitude": 103.72,
        "latitude": 32.74
      },
      {
        "longitude": 103.79,
        "latitude": 32.64
      }
    ],
    "strokeWidth": 2,
    "strokeColor": "#b3393966",
    "fillColor": "#d630310D"
  },
  {
    "points": [
      {
        "longitude": 109.44,
        "latitude": 19.74
      },
      {
        "longitude": 109.55,
        "latitude": 19.92
      },
      {
        "longitude": 109.66,
        "latitude": 19.9
      },
      {
        "longitude": 109.92,
        "latitude": 19.8
      },
      {
        "longitude": 110.06,
        "latitude": 19.94
      },
      {
        "longitude": 110.11,
        "latitude": 19.94
      },
      {
        "longitude": 110.16,
        "latitude": 19.92
      },
      {
        "longitude": 110.21,
        "latitude": 19.93
      },
      {
        "longitude": 110.26,
        "latitude": 19.94
      },
      {
        "longitude": 110.62,
        "latitude": 20.02
      },
      {
        "longitude": 110.89,
        "latitude": 19.71
      },
      {
        "longitude": 110.62,
        "latitude": 19.47
      },
      {
        "longitude": 110.43,
        "latitude": 19.23
      },
      {
        "longitude": 110.3,
        "latitude": 18.9
      },
      {
        "longitude": 110.36,
        "latitude": 18.77
      },
      {
        "longitude": 110.27,
        "latitude": 18.63
      },
      {
        "longitude": 110.14,
        "latitude": 18.6
      },
      {
        "longitude": 110.02,
        "latitude": 18.57
      },
      {
        "longitude": 109.91,
        "latitude": 18.52
      },
      {
        "longitude": 109.79,
        "latitude": 18.47
      },
      {
        "longitude": 109.67,
        "latitude": 18.42
      },
      {
        "longitude": 109.43,
        "latitude": 18.1
      },
      {
        "longitude": 109.31,
        "latitude": 18.15
      },
      {
        "longitude": 109.19,
        "latitude": 18.19
      },
      {
        "longitude": 109.08,
        "latitude": 18.23
      },
      {
        "longitude": 108.97,
        "latitude": 18.29
      },
      {
        "longitude": 108.87,
        "latitude": 18.36
      },
      {
        "longitude": 108.76,
        "latitude": 18.42
      },
      {
        "longitude": 108.65,
        "latitude": 18.48
      },
      {
        "longitude": 108.64,
        "latitude": 18.6
      },
      {
        "longitude": 108.62,
        "latitude": 18.71
      },
      {
        "longitude": 108.62,
        "latitude": 18.83
      },
      {
        "longitude": 108.6,
        "latitude": 18.94
      },
      {
        "longitude": 108.56,
        "latitude": 19.06
      },
      {
        "longitude": 108.58,
        "latitude": 19.19
      },
      {
        "longitude": 108.69,
        "latitude": 19.3
      },
      {
        "longitude": 108.88,
        "latitude": 19.41
      },
      {
        "longitude": 109.2,
        "latitude": 19.69
      },
      {
        "longitude": 109.25,
        "latitude": 19.67
      },
      {
        "longitude": 109.31,
        "latitude": 19.7
      },
      {
        "longitude": 109.37,
        "latitude": 19.69
      },
      {
        "longitude": 109.42,
        "latitude": 19.66
      },
      {
        "longitude": 109.44,
        "latitude": 19.74
      }
    ],
    "strokeWidth": 2,
    "strokeColor": "#b3393966",
    "fillColor": "#d630310D"
  }
]
