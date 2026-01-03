
import { Task } from './types';

export const INITIAL_TASKS: Task[] = [
  { id: '1', label: '04:00 起床 / WAKE UP', category: 'SPIRIT', completed: false },
  { id: '2', label: '冷水シャワー / COLD SHOWER', category: 'BODY', completed: false },
  { id: '3', label: '深層集中作業 / DEEP WORK', category: 'INTELLECT', completed: false },
  { id: '4', label: '断食 (16:8) / FASTING', category: 'BODY', completed: false },
  { id: '5', label: '読書・学習 / READING', category: 'INTELLECT', completed: false },
  { id: '6', label: '瞑想 / MEDITATION', category: 'SPIRIT', completed: false },
  { id: '7', label: '高強度トレーニング / HIIT', category: 'BODY', completed: false },
];

export const WARRIOR_QUOTES = [
  "DISCIPLINE IS FREEDOM. (規律は自由なり)",
  "千日の稽古を鍛とし、万日の稽古を練とす。 - 宮本武蔵",
  "武士道といふは、死ぬ事と見付けたり。 - 山本常朝",
  "THE OBSTACLE IS THE WAY. (障害こそが道である)",
  "勝って兜の緒を締めよ。",
  "やってみせ、言って聞かせて、させてみせ、ほめてやらねば、人は動かじ。 - 山本五十六",
  "STAY HARD. (妥協を許すな)",
  "己に克つ者こそ、真の強者なり。",
  "MEMENTO MORI. (死を忘れるな)",
  "明日死ぬかのように生き、永遠に生きるかのように学べ。 - ガンジー"
];

export const SCHEDULER_ITEMS = [
  { time: '04:00', label: '起床・水分補給', offset: '-2H' },
  { time: '04:15', label: '高速ルーティン開始', offset: '-2H' },
  { time: '04:35', label: '集中セッション 01', offset: '-2H' },
  { time: '06:30', label: '肉体練磨 (トレーニング)', offset: '-2H' },
  { time: '08:00', label: '知性拡張 (学習/読書)', offset: '-2H' },
  { time: '12:00', label: '最初の栄養摂取', offset: '-2H' },
  { time: '20:00', label: '一日の総括 / 日誌', offset: '-2H' },
  { time: '21:00', label: '全システム終了 (就寝)', offset: '-2H' },
];
