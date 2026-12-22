import { ARIEL_TASKS, ORI_TASKS } from './tasks';

it.each([
  ['Ariel', ARIEL_TASKS],
  ['Ori', ORI_TASKS],
])('has the eight morning tasks in order for %s', (_, tasks) => {
  expect(tasks.map((t) => t.title)).toEqual([
    'להתעורר',
    'ללכת לשירותים',
    'לצחצח שיניים',
    'לנעול נעליים',
    'להסתרק',
    'אוכל לקרמבו',
    'לאכול ארוחת בוקר',
    'לקחת תרופה',
  ]);
  expect(new Set(tasks.map((t) => t.id)).size).toBe(8);
});
