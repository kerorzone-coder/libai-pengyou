const fs = require('fs');

// Exact projection parameters from website
const PROJ_PARAMS = {
  bounds: { west: 66, east: 142, south: 14, north: 55 },
  width: 1000,
  height: 700,
  scale: 13.157894736842104,
  padX: 5.684341886080802e-14,
  padY: 7.951706363938513,
  northMerc: 1.154234553608865
};

const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

// Exact Mercator projection from website
function latToMerc(lat) {
  return Math.log(Math.tan(Math.PI * 0.25 + (lat * DEG_TO_RAD) * 0.5));
}

// Exact toScreen projection from website
function toScreen(lng, lat) {
  const x = (lng - PROJ_PARAMS.bounds.west) * PROJ_PARAMS.scale + PROJ_PARAMS.padX;
  const y = (PROJ_PARAMS.northMerc - latToMerc(lat)) * RAD_TO_DEG * PROJ_PARAMS.scale + PROJ_PARAMS.padY;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

// Test with known cities
console.log('Testing projection formula:');
const testCities = [
  { name: '长安', lng: 108.9, lat: 34.3, expected: [564.5, 397.1] },
  { name: '洛阳', lng: 112.4, lat: 34.6, expected: [610.5, 392.4] },
  { name: '太原', lng: 112.5, lat: 37.9, expected: [611.8, 338.5] },
  { name: '北京', lng: 116.4, lat: 39.9, expected: [663.2, 304.7] }
];

for (const city of testCities) {
  const [x, y] = toScreen(city.lng, city.lat);
  const match = Math.abs(x - city.expected[0]) < 0.5 && Math.abs(y - city.expected[1]) < 0.5;
  console.log(`${city.name}: [${x}, ${y}] ${match ? '✓' : '✗ expected ' + city.expected}`);
}

// Read the raw extracted data
const rawDataPath = 'C:/Users/Administrator/.qoder-cn/tmp/F-------libai/tool-outputs/session-7f2a28b8-5eb1-47d8-8a8a-7fe6b5f6a2bd/mcp_call_call_286d485f3126443cb5fa7c7a.txt';
const raw = fs.readFileSync(rawDataPath, 'utf-8');

// Parse the escaped JSON string
const firstQuote = raw.indexOf('"');
const lastQuote = raw.lastIndexOf('"');
const stringLiteral = raw.substring(firstQuote, lastQuote + 1);
let innerJson;
try {
  innerJson = JSON.parse(stringLiteral);
} catch (e) {
  console.error('Failed to parse inner string:', e.message);
  process.exit(1);
}

let regionsData;
try {
  regionsData = JSON.parse(innerJson);
} catch (e) {
  console.error('JSON parse error:', e.message);
  process.exit(1);
}

console.log('\nConverting', Object.keys(regionsData).length, 'regions...');

// Convert all regions using exact projection
const converted = {};
for (const [regionName, coords] of Object.entries(regionsData)) {
  converted[regionName] = coords.map(([lng, lat]) => toScreen(lng, lat));
  console.log(`  ${regionName}: ${coords.length} points → ${converted[regionName].length} points`);
}

// Save converted data
fs.writeFileSync('temp_converted_regions.json', JSON.stringify(converted, null, 2));
console.log('\nConverted data saved to temp_converted_regions.json');

// Verify key cities
console.log('\nVerifying key city positions:');
const keyCities = {
  '长安': [108.9, 34.3],
  '洛阳': [112.4, 34.6],
  '太原': [112.5, 37.9]
};

for (const [city, [lng, lat]] of Object.entries(keyCities)) {
  const [x, y] = toScreen(lng, lat);
  console.log(`  ${city} (${lng}, ${lat}) → [${x}, ${y}]`);
}
