const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;
const PROJ = {
  bounds: { west: 66, east: 142, south: 14, north: 55 },
  width: 1000, height: 700,
  scale: 13.157894736842104,
  padX: 5.684341886080802e-14,
  padY: 7.951706363938513,
  northMerc: 1.154234553608865
};

function latToMerc(lat) {
  return Math.log(Math.tan(Math.PI * 0.25 + (lat * DEG_TO_RAD) * 0.5));
}

function toScreen(lng, lat) {
  const x = (lng - PROJ.bounds.west) * PROJ.scale + PROJ.padX;
  const y = (PROJ.northMerc - latToMerc(lat)) * RAD_TO_DEG * PROJ.scale + PROJ.padY;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

const locations = {
  suiyé:        { name: '碎叶',       lng: 75.3,  lat: 42.8 },
  qinglian:     { name: '青莲乡',     lng: 104.9, lat: 31.8 },
  kuangshan:    { name: '匡山',       lng: 104.8, lat: 31.9 },
  daitian:      { name: '戴天山',     lng: 104.7, lat: 32.0 },
  emei:         { name: '峨眉山',     lng: 103.5, lat: 29.6 },
  chongqing:    { name: '渝州/重庆',  lng: 106.5, lat: 29.6 },
  jingmen:      { name: '荆门',       lng: 112.2, lat: 30.4 },
  jiangling:    { name: '江陵',       lng: 112.2, lat: 30.3 },
  anlu:         { name: '安陆',       lng: 113.6, lat: 31.3 },
  xiaxia:       { name: '江夏',       lng: 114.3, lat: 30.5 },
  xiangyang:    { name: '襄阳',       lng: 112.1, lat: 32.0 },
  changan:      { name: '长安',       lng: 108.9, lat: 34.3 },
  zhongnan:     { name: '终南山',     lng: 108.9, lat: 34.0 },
  luoyang:      { name: '洛阳',       lng: 112.4, lat: 34.6 },
  songshan:     { name: '嵩山',       lng: 113.1, lat: 34.5 },
  liangyuan:    { name: '梁园',       lng: 114.3, lat: 34.4 },
  rencheng:     { name: '任城',       lng: 117.1, lat: 35.4 },
  cuclai:       { name: '徂徕山',     lng: 117.3, lat: 36.0 },
  tai_an:       { name: '泰安',       lng: 117.1, lat: 36.2 },
  jzh:          { name: '兖州',       lng: 117.6, lat: 35.6 },
  jinan:        { name: '济南',       lng: 117.0, lat: 36.7 },
  kaifeng:      { name: '开封',       lng: 114.3, lat: 34.8 },
  shangqiu:     { name: '商丘',       lng: 115.7, lat: 34.4 },
  xuanzhou:     { name: '宣城',       lng: 118.8, lat: 30.9 },
  jingting:       { name: '敬亭山',   lng: 118.8, lat: 31.0 },
  lingxi:       { name: '泾县',       lng: 118.4, lat: 30.7 },
  taohuatan:    { name: '桃花潭',     lng: 118.3, lat: 30.5 },
  nanjing:      { name: '金陵/南京',  lng: 118.8, lat: 32.1 },
  yangzhou:     { name: '扬州',       lng: 119.4, lat: 32.4 },
  youzhou:      { name: '幽州/北京',  lng: 116.4, lat: 40.0 },
  longbiao:     { name: '龙标',       lng: 110.0, lat: 27.3 },
  lushan:       { name: '庐山',       lng: 116.0, lat: 29.6 },
  xunyang:      { name: '浔阳',       lng: 116.0, lat: 29.7 },
  yezhang:      { name: '夜郎',       lng: 106.8, lat: 28.0 },
  baidi:        { name: '白帝城',     lng: 109.5, lat: 31.0 },
  dangtu:       { name: '当涂',       lng: 118.5, lat: 31.6 }
};

console.log('=== 地点投影坐标表 ===\n');
for (const [id, loc] of Object.entries(locations)) {
  const [x, y] = toScreen(loc.lng, loc.lat);
  console.log(`  ${id.padEnd(12)} // ${loc.name.padEnd(8)} [${loc.lng}, ${loc.lat}] → [${x}, ${y}]`);
}
