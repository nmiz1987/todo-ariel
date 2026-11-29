import { TASKS, TASK_IDS } from './tasks';

it('has the seven morning tasks in order', () => {
  expect(TASKS.map((t) => t.title)).toEqual([
    'להתעורר',
    'ללכת לשירותים',
    'לצחצח שיניים',
    'לנעול נעליים',
    'להסתרק',
    'אוכל לקרמבו',
    'לאכול ארוחת בוקר',
  ]);
  expect(TASK_IDS).toHaveLength(7);
  expect(new Set(TASK_IDS).size).toBe(7);
});
