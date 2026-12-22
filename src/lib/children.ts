import type { Task } from './tasks';
import { ARIEL_TASKS, ORI_TASKS } from './tasks';

export type ChildId = 'ariel' | 'ori';

export interface Child {
  id: ChildId;
  name: string;
  tasks: readonly Task[];
}

/** The children, in the order they appear in the switch. The first one is the default. */
export const CHILDREN: readonly Child[] = [
  { id: 'ariel', name: 'אריאל', tasks: ARIEL_TASKS },
  { id: 'ori', name: 'אורי', tasks: ORI_TASKS },
];
