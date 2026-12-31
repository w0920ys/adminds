/**
 * 고정 칸이 붙는 쪽. start는 왼쪽(첫 열), end는 오른쪽(마지막 열)이다.
 *
 * sticky에 true를 주던 예전 표는 그대로 왼쪽 고정으로 읽는다. 오른쪽 고정은
 * 'end'를 줄 때만 켜지므로 쓰지 않는 표는 달라지지 않는다.
 */
export type StickySide = 'start' | 'end'

export function stickySide(sticky: boolean | StickySide | undefined): StickySide | undefined {
  if (sticky === true || sticky === 'start') return 'start'
  if (sticky === 'end') return 'end'
  return undefined
}

export type TableScrollEdges = {
  /** 왼쪽으로 밀려 나가 안 보이는 열이 있다 */
  hiddenStart: boolean
  /** 오른쪽에 아직 안 보이는 열이 있다 */
  hiddenEnd: boolean
  /** 왼쪽 가장자리를 옅게 지운다 */
  fadeStart: boolean
  /** 오른쪽 가장자리를 옅게 지운다 */
  fadeEnd: boolean
}

/**
 * 가로 스크롤 상태에서 숨은 열 신호를 어느 쪽에 둘지 정한다.
 *
 * 숨은 열이 있는 쪽에 고정 칸이 있으면 그 칸의 안쪽 가장자리 그림자가 신호를
 * 맡고, 고정 칸이 없으면 표 가장자리를 옅게 지운다. 둘을 함께 두면 고정 칸
 * 자체가 지워져 그 안의 버튼과 글자가 흐려진다.
 *
 * 1px 여유는 소수점 폭에서 끝까지 굴러도 scrollLeft가 0.5쯤 모자라는 것을 받는다.
 */
export function tableScrollEdges({
  scrollLeft,
  clientWidth,
  scrollWidth,
  stickyStart,
  stickyEnd,
}: {
  scrollLeft: number
  clientWidth: number
  scrollWidth: number
  stickyStart: boolean
  stickyEnd: boolean
}): TableScrollEdges {
  const hiddenStart = scrollLeft > 1
  const hiddenEnd = scrollLeft + clientWidth < scrollWidth - 1
  return {
    hiddenStart,
    hiddenEnd,
    fadeStart: hiddenStart && !stickyStart,
    fadeEnd: hiddenEnd && !stickyEnd,
  }
}

/** 지울 쪽만 투명하게 끝나는 mask. 지울 쪽이 없으면 mask를 두지 않는다 */
export function tableFadeMask(edges: Pick<TableScrollEdges, 'fadeStart' | 'fadeEnd'>, fadePx: number): string | undefined {
  if (!edges.fadeStart && !edges.fadeEnd) return undefined
  const start = edges.fadeStart ? `transparent, black ${fadePx}px` : 'black'
  const end = edges.fadeEnd ? 'transparent' : 'black'
  return `linear-gradient(to right, ${start}, black calc(100% - ${edges.fadeEnd ? fadePx : 0}px), ${end})`
}
