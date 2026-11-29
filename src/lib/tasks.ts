export type TaskId = 'wake' | 'toilet' | 'teeth' | 'shoes' | 'hair' | 'krembo' | 'breakfast' | 'medicine';

export interface Task {
  id: TaskId;
  title: string;
}

export const TASKS: readonly Task[] = [
  { id: 'wake', title: 'להתעורר' },
  { id: 'toilet', title: 'ללכת לשירותים ולשטוף ידיים' },
  { id: 'teeth', title: 'לצחצח שיניים' },
  { id: 'shoes', title: 'לנעול נעליים' },
  { id: 'hair', title: 'להסתרק' },
  { id: 'krembo', title: 'אוכל לקרמבו' },
  { id: 'breakfast', title: 'לאכול ארוחת בוקר' },
  { id: 'medicine', title: 'לקחת תרופה' },
];

export const TASK_IDS: readonly TaskId[] = TASKS.map((t) => t.id);
