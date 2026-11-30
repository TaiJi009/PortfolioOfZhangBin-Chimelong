export type Group = 'land' | 'ocean'

export interface Variant {
  label: string
  src: string
}

export interface Character {
  id: string
  name: string
  species: string
  group: Group
  /** 官方原形象（对比基准） */
  official: string
  /** AI 再设计 · 全身立绘（缺失表示待补生成） */
  fullbody?: string
  /** 视图设定板（三视图/四视图/转面图等） */
  board?: string
  boardType?: string
  /** 其它变体（无护目镜版等） */
  variants?: Variant[]
  /** 备注（缺口、画面内待修正项等） */
  note?: string
}

const A = 'assets/characters'

export const groupMeta: Record<Group, { label: string; chip: string }> = {
  land: { label: '陆地主角团', chip: 'bg-amber-soft text-amber' },
  ocean: { label: '海洋王国', chip: 'bg-teal-soft text-teal' },
}

export const characters: Character[] = [
  {
    id: 'kaka',
    name: '卡卡',
    species: '白虎',
    group: 'land',
    official: `${A}/kaka/official.webp`,
    fullbody: `${A}/kaka/fullbody.webp`,
    board: `${A}/kaka/board.webp`,
    boardType: '四视图设定板',
  },
  {
    id: 'qiqi',
    name: '琦琦',
    species: '金虎',
    group: 'land',
    official: `${A}/qiqi/official.webp`,
    fullbody: `${A}/qiqi/fullbody.webp`,
    board: `${A}/qiqi/board.webp`,
    boardType: '四视图设定板',
  },
  {
    id: 'bobi',
    name: '波比',
    species: '胖虎',
    group: 'land',
    official: `${A}/bobi/official.webp`,
    fullbody: `${A}/bobi/fullbody.webp`,
    board: `${A}/bobi/board.webp`,
    boardType: '四视图设定板',
  },
  {
    id: 'xiaojingling',
    name: '小精灵',
    species: '鲸鲨宝宝',
    group: 'ocean',
    official: `${A}/xiaojingling/official.webp`,
    fullbody: `${A}/xiaojingling/fullbody.webp`,
    board: `${A}/xiaojingling/board.webp`,
    boardType: '四视图全家桶设定板',
    note: '设定板含四视图（正/侧/背）、表情参考、线稿转面与 3D 模型拓扑；无护目镜版本，画面内名称待修正。',
  },
  {
    id: 'jingshawang',
    name: '鲸鲨王',
    species: '鲸鲨',
    group: 'ocean',
    official: `${A}/jingshawang/official.webp`,
    fullbody: `${A}/jingshawang/fullbody.webp`,
    board: `${A}/jingshawang/board.webp`,
    boardType: '四视图设定板',
  },
  {
    id: 'huazai',
    name: '华仔',
    species: '海豚',
    group: 'ocean',
    official: `${A}/huazai/official.webp`,
    fullbody: `${A}/huazai/fullbody.webp`,
    board: `${A}/huazai/board.webp`,
    boardType: '转面图设定板',
  },
  {
    id: 'bailuwa',
    name: '白露娃',
    species: '白鲸',
    group: 'ocean',
    official: `${A}/bailuwa/official.webp`,
    fullbody: `${A}/bailuwa/fullbody.webp`,
    board: `${A}/bailuwa/board.webp`,
    boardType: '四视图设定板',
  },
  {
    id: 'sisi',
    name: '思思',
    species: '海狮',
    group: 'ocean',
    official: `${A}/sisi/official.webp`,
    fullbody: `${A}/sisi/fullbody.webp`,
    board: `${A}/sisi/board.webp`,
    boardType: '四视图设定板',
  },
  {
    id: 'tudou',
    name: '土豆先生',
    species: '企鹅',
    group: 'ocean',
    official: `${A}/tudou/official.webp`,
    fullbody: `${A}/tudou/fullbody.webp`,
    board: `${A}/tudou/board.webp`,
    boardType: '三视图设定板',
    note: '全身立绘为无护目镜版本。',
  },
  {
    id: 'guiboshi',
    name: '龟博士',
    species: '海龟',
    group: 'ocean',
    official: `${A}/guiboshi/official.webp`,
    fullbody: `${A}/guiboshi/fullbody.webp`,
    board: `${A}/guiboshi/board.webp`,
    boardType: '四视图设定板',
  },
  {
    id: 'kala',
    name: '卡拉',
    species: '神仙鱼',
    group: 'ocean',
    official: `${A}/kala/official.webp`,
    fullbody: `${A}/kala/fullbody.webp`,
    board: `${A}/kala/board.webp`,
    boardType: '四视图设定板',
  },
  {
    id: 'momo',
    name: '嬷嬷',
    species: '魔鬼鱼',
    group: 'ocean',
    official: `${A}/momo/official.webp`,
    fullbody: `${A}/momo/fullbody.webp`,
    board: `${A}/momo/board.webp`,
    boardType: '四视图设定板',
  },
  {
    id: 'paopao',
    name: '泡泡',
    species: '刺鲀',
    group: 'ocean',
    official: `${A}/paopao/official.webp`,
    fullbody: `${A}/paopao/fullbody.webp`,
    board: `${A}/paopao/board.webp`,
    boardType: '四视图设定板',
  },
  {
    id: 'dachui',
    name: '大锤',
    species: '锤头鲨',
    group: 'ocean',
    official: `${A}/dachui/official.webp`,
    fullbody: `${A}/dachui/fullbody.webp`,
    board: `${A}/dachui/board.webp`,
    boardType: '四视图设定板',
    note: '现有设定板为小尺寸源图，高清版重制中。',
  },
]
