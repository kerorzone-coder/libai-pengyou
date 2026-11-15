// 关系网几何（阶段 1.2）
//
// 这里只放纯几何：输入「中心 + 缩放 + 图坐标」，输出命中结果与跟随权重。
// 页面负责把 canvas 的实时位置喂进来，本页规则不在这里做史实判断。
//
// 为什么单独成文件：拖动跟随、8px 命中带、放射线优先这三件事是交互验收的主体，
// 留在 .uvue 里就只能靠人在手机上点；抽成纯函数后 tools/check_data.mjs 段十一
// 可以用同一份实现把验收样例钉死（李白—杜甫那条线按下去必须落在 744 年的记录上）。

export interface NetXY {
	x: number
	y: number
}

/** 一条可点连线：两端已经是屏幕坐标 */
export interface NetSeg {
	key: string
	entityId: string
	via: string
	ax: number
	ay: number
	bx: number
	by: number
}

export function segDist(px: number, py: number, ax: number, ay: number, bx: number, by: number): number {
	const dx = bx - ax
	const dy = by - ay
	const len2 = dx * dx + dy * dy
	if (len2 <= 0.0001) return Math.sqrt((px - ax) * (px - ax) + (py - ay) * (py - ay))
	let t = ((px - ax) * dx + (py - ay) * dy) / len2
	t = t > 1 ? 1 : (t < 0 ? 0 : t)
	const qx = ax + dx * t
	const qy = ay + dy * t
	return Math.sqrt((px - qx) * (px - qx) + (py - qy) * (py - qy))
}

/** 最近命中：半径内取圆心距最小者；命中不到返回 -1 */
export function hitPoint(px: number, py: number, pts: NetXY[], radius: number): number {
	let best = -1
	let bestDist = 9999
	for (let i = 0; i < pts.length; i++) {
		const d = Math.sqrt((px - pts[i].x) * (px - pts[i].x) + (py - pts[i].y) * (py - pts[i].y))
		if (d <= radius && d < bestDist) {
			bestDist = d
			best = i
		}
	}
	return best
}

/** 连线命中：band 是等效半宽（验收要求 ≥8px，不要求精准点中）；列表里靠前者优先 */
export function pickSeg(segs: NetSeg[], px: number, py: number, band: number): number {
	let best = -1
	let bestDist = band
	for (let i = 0; i < segs.length; i++) {
		const s = segs[i]
		const d = segDist(px, py, s.ax, s.ay, s.bx, s.by)
		if (d < bestDist) {
			bestDist = d
			best = i
		}
	}
	return best
}

/**
 * 拖动跟随权重：只沿「与李白同场」的褐线扩散。
 * 一档拿一半、二档四分之一，衰减到 floor 以下就不再带动——
 * 没有连线的人不会被无关地拖走。
 */
export function bfsWeights(adj: number[][], from: number, nodeCount: number, decay: number, floor: number): number[] {
	const w: number[] = []
	for (let i = 0; i < nodeCount; i++) w.push(0)
	if (from < 0 || from >= nodeCount) return w
	w[from] = 1
	const queue: number[] = [from]
	let head = 0
	while (head < queue.length) {
		const cur = queue[head]
		head = head + 1
		const nextW = w[cur] * decay
		if (nextW < floor) continue
		const list = cur < adj.length ? adj[cur] : []
		for (let i = 0; i < list.length; i++) {
			const nb = list[i]
			if (nb < 0 || nb >= nodeCount) continue
			if (w[nb] >= nextW) continue
			w[nb] = nextW
			queue.push(nb)
		}
	}
	return w
}

/** 拖出去的上限：不让一个人被挪到找不回来的地方（复位按钮是第二道保险） */
export function clampCoord(v: number, lim: number): number {
	return v > lim ? lim : (v < -lim ? -lim : v)
}

// ── 验收口径写死的几个数（页面与 tools/check_data.mjs 段十一共用同一份） ──
// 连线可点：等效半宽 8px（验收要求 ≥8px，且「不要求精准点中」）
export const SPOKE_BAND = 8
// 圆盘可点：24px（源里 SVG 只有 19px 的命中，手指太小）
export const DISC_HIT = 24
// 中心李白压着所有放射线的起点，落在中心圆盘上不算点线
export const CENTER_GUARD = 10
// 跟随衰减：一档一半、二档四分之一，低于 0.1 不再带动
export const DRAG_DECAY = 0.5
export const DRAG_FLOOR = 0.1
// 外圈名字要留的边距（源里没有，手机画布上不留就会裁字）
export const LABEL_ROOM = 26

/** 三条轨道半径：源里 = min(w,h) × 0.22/0.36/0.48，窄屏按比例整体收缩到留得下标签 */
export function ringRadiiFor(w: number, h: number): number[] {
	const minSide = w < h ? w : h
	const base = minSide * 0.48
	const fitW = w / 2 - LABEL_ROOM
	const fitH = h / 2 - LABEL_ROOM
	const fit = fitW < fitH ? fitW : fitH
	const k = base > fit ? fit / base : 1
	return [minSide * 0.22 * k, minSide * 0.36 * k, minSide * 0.48 * k]
}

/** 中心李白圆盘：要给内圈节点的名字留出落点，否则 12 点方向的知己全被挡 */
export function centerDiscFor(innerR: number): number {
	const r = innerR - 38
	return r > 46 ? 46 : (r < 24 ? 24 : r)
}

/**
 * 一圈 count 个节点的相位：start = -90° + 半格，错开 12 点方向给轨道装饰。
 * 源里用 Math.random()，每次切 tab 重排一次；这里固定成可复现的相位，
 * 也正因为只依赖 count，门禁能按人数复算出与页面完全一致的点位集合。
 */
export function ringAngles(count: number): number[] {
	const out: number[] = []
	if (count <= 0) return out
	const angleStep = (Math.PI * 2) / count
	const start = -Math.PI / 2 + angleStep / 2
	for (let i = 0; i < count; i++) out.push(start + angleStep * i)
	return out
}
