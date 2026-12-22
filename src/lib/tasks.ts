export type TaskId = 'wake' | 'toilet' | 'teeth' | 'shoes' | 'hair' | 'krembo' | 'krembo-water' | 'breakfast' | 'medicine';

export interface Task {
  id: TaskId;
  title: string;
}

// Each child has their own list, so one can be changed without affecting the other.
export const ARIEL_TASKS: readonly Task[] = [
  { id: 'wake', title: 'להתעורר' },
  { id: 'toilet', title: 'ללכת לשירותים' },
  { id: 'teeth', title: 'לצחצח שיניים' },
  { id: 'shoes', title: 'לנעול נעליים' },
  { id: 'hair', title: 'להסתרק' },
  { id: 'krembo', title: 'אוכל לקרמבו' },
  { id: 'breakfast', title: 'לאכול ארוחת בוקר' },
  { id: 'medicine', title: 'לקחת תרופה' },
];

export const ORI_TASKS: readonly Task[] = [
  { id: 'wake', title: 'להתעורר' },
  { id: 'toilet', title: 'ללכת לשירותים' },
  { id: 'teeth', title: 'לצחצח שיניים' },
  { id: 'shoes', title: 'לנעול נעליים' },
  { id: 'hair', title: 'להסתרק' },
  { id: 'krembo-water', title: 'מים לקרמבו' },
  { id: 'breakfast', title: 'לאכול ארוחת בוקר' },
  { id: 'medicine', title: 'לקחת תרופה' },
];
