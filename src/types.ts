export interface Task {
  id: string
  description: string      // 父母读给孩子的任务说明
  targetEmoji: string      // 可点击目标的 emoji
  successMessage: string   // 完成后的鼓励语
}

export interface Location {
  id: string
  name: string             // "北京·胡同"
  emoji: string            // 场景代表 emoji
  bgColor: string          // 场景背景主色
  accentColor: string      // 场景强调色
  tasks: [Task, Task]      // 每站恰好 2 个任务
  knowledgeFact: string    // 知识点文字
  knowledgeEmoji: string   // 知识点配图 emoji
  stampEmoji: string       // 印章 emoji
  guideIntro: string       // 小熊猫的开场白
}

export interface GameProgress {
  completedLocations: string[]   // location id 数组
  currentLocationIndex: number
  audioUnlocked: boolean
}

export type ScenePhase = 'intro' | 'task' | 'knowledge' | 'stamp'
