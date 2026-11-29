import { TASKS, TASK_IDS } from './tasks';

it('has the eight morning tasks in order', () => {
  expect(TASKS.map((t) => t.title)).toEqual([
    'להתעורר',
    'ללכת לשירותים ולשטוף ידיים',
    'לצחצח שיניים',
    'לנעול נעליים',
    'להסתרק',
    'אוכל לקרמבו',
    'לאכול ארוחת בוקר',
    'לקחת תרופה',
  ]);
  expect(TASK_IDS).toHaveLength(8);
  expect(new Set(TASK_IDS).size).toBe(8);
});
