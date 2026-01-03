
export interface Task {
  id: string;
  label: string;
  category: 'BODY' | 'INTELLECT' | 'SPIRIT';
  completed: boolean;
}

export interface JournalEntry {
  date: string;
  gratitude: string;
  insight: string;
  plan: string;
}

export interface AppState {
  lockInStartDate: string;
  tasks: Task[];
  journal: JournalEntry[];
  lastResetTime: number | null;
}
