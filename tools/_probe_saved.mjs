// 一次性反向探针：故意注入坏输入，证明「十三、本地收藏」这一节真的会拦。
// 每条探针跑完立刻按原字节还原（跑之前先记下 sha1，还原后再比一次），
// 因为本目录不是 git 仓库，改坏了没有 checkout 可退。
import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { resolve } from 'node:path'

const ROOT = resolve(import.meta.dirname, '..')

const probes = [
	{
		name: 'P1 页面绕过 readSaved/writeSaved，自己调 setStorageSync 写第二个 key',
		file: 'friends/pages/friends.uvue',
		hay: '<script setup lang="ts">',
		needle: '<script setup lang="ts">\n// 探针\nconst _p1 = () => uni.setStorageSync(\'libai.saved.old\', \'x\')\n'
	},
	{
		name: 'P2 页面把 kind 当字面量传进 toggleSaved',
		file: 'friends/pages/relation.uvue',
		hay: 'toggleSaved(SAVED_KIND_POEM',
		needle: "toggleSaved('poem'"
	},
	{
		name: 'P3 取消收藏没有二次确认（showModal 被摘掉）',
		file: 'friends/pages/person.uvue',
		hay: 'uni.showModal({',
		needle: 'plainConfirm({'
	},
	{
		name: 'P4 pages.json 里收藏页路由没注册',
		file: 'pages.json',
		hay: '"path": "pages/saved"',
		needle: '"path": "pages/savedX"'
	},
	{
		name: 'P5 收藏页把诗词号自己补了一位（现取现算漂移）',
		file: 'common/libai_saved.ts',
		hay: '\t\tno: row.no,',
		needle: '\t\tno: row.no + "0",'
	},
	{
		name: 'P6 页面自拼 PORTRAIT_* 三元式，绕开 portraitShortTag()',
		file: 'friends/pages/person.uvue',
		hay: 'portraitShortTag(avatarShown.value)',
		needle: 'avatarShown.value ? PORTRAIT_NOTE_SHORT : PORTRAIT_TAG_NONE'
	},
	{
		name: 'P7 反序列化不再认 kind，脏行被当成收藏收下',
		file: 'common/libai_saved.ts',
		hay: '\t\tif (!isSavedKind(f[0])) { bad++; continue }',
		needle: '\t\tif (false) { bad++; continue }'
	}
]

function runGate() {
	try {
		const o = execFileSync('node', ['tools/check_data.mjs'], { cwd: ROOT, encoding: 'utf8' })
		return { code: 0, out: o }
	} catch (e) {
		return { code: e.status === undefined ? -1 : e.status, out: (e.stdout || '') + (e.stderr || '') }
	}
}

const hardLines = (s) => s.split(/\r?\n/).filter((l) => /^\s+✗/.test(l))
const sha = (b) => createHash('sha1').update(b).digest('hex')

let fail = 0
const bad = (msg) => { console.log('   !! ' + msg); fail++ }

for (const pr of probes) {
	const path = resolve(ROOT, pr.file)
	const orig = readFileSync(path)
	const before = sha(orig)
	const text = orig.toString('utf8')
	if (!text.includes(pr.hay)) {
		console.log('── ' + pr.name)
		bad('锚点没找到，探针根本没跑')
		console.log('   口径：锚点会随着重构漂走（本次 P2/P3/P5 就是被 friends.uvue 去弹层、libai_saved.ts 变量改名漂掉的）。')
		console.log('   静默跳过等于这条闸从没被验过，所以记失败，不许用 exit 0 蒙过去。')
		continue
	}
	writeFileSync(path, text.replace(pr.hay, pr.needle))
	const r = runGate()
	console.log('── ' + pr.name)
	console.log('   退出码 ' + r.code + '（期望 1）')
	for (const l of hardLines(r.out)) console.log('  ' + l.trim())
	if (r.code !== 1) bad('注入后门禁仍然 exit ' + r.code + ' —— 这条闸是摆设')
	if (hardLines(r.out).length === 0) bad('退出码 1 却没打印 ✗ 行')
	writeFileSync(path, orig)
	const restored = sha(readFileSync(path)) === before
	console.log('   还原 ' + (restored ? 'ok' : 'FAILED') + '  ' + before.slice(0, 12))
	if (!restored) bad('没能按原字节还原，文件已被探针改坏')
}
{
	const r = runGate()
	console.log('   全部探针跑完复跑一次门禁：退出码 ' + r.code + '（期望 0）')
	if (r.code !== 0) bad('探针还原后门禁仍不干净，说明有文件没还原回去')
}
console.log(fail === 0 ? '反向注入全部通过。' : '失败 ' + fail + ' 条。')
process.exit(fail === 0 ? 0 : 1)
