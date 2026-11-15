// 朋友圈 → 舆图 的跨页跳转目标。
// 用全局 ref 而不是 URL 参数：舆图是首页，navigateTo 会再开一个实例，reLaunch 又会丢掉地图状态。
import { ref } from 'vue'

export interface AtlasFocusTarget {
	sceneId: string
	journeyKey: string
	stopIndex: number
	x: number
	y: number
	label: string
}

export const pendingAtlasFocus = ref<AtlasFocusTarget | null>(null)

export function requestAtlasSceneFocus(sceneId: string, label: string) {
	pendingAtlasFocus.value = { sceneId: sceneId, journeyKey: '', stopIndex: -1, x: 0, y: 0, label: label }
}

export function requestAtlasPlaceFocus(x: number, y: number, label: string) {
	pendingAtlasFocus.value = { sceneId: '', journeyKey: '', stopIndex: -1, x: x, y: y, label: label }
}

export function requestJourneyStopFocus(journeyKey: string, stopIndex: number, label: string) {
	pendingAtlasFocus.value = { sceneId: '', journeyKey: journeyKey, stopIndex: stopIndex, x: 0, y: 0, label: label }
}

export function takeAtlasFocus(): AtlasFocusTarget | null {
	const t = pendingAtlasFocus.value
	pendingAtlasFocus.value = null
	return t
}

// 舆图的友人行迹浮窗 → 朋友圈人物卡，同一套跨页 ref 传递
export const pendingFriendsPerson = ref<string>('')

export function requestFriendsPersonFocus(personKey: string) {
	pendingFriendsPerson.value = personKey
}

export function takeFriendsPersonFocus(): string {
	const k = pendingFriendsPerson.value
	pendingFriendsPerson.value = ''
	return k
}
