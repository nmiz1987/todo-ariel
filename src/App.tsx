import { useEffect, useRef, useState } from 'react';
import { CHILDREN, type ChildId } from './lib/children';
import { loadSelectedChild, saveSelectedChild } from './lib/storage';
import { ChildSwitch } from './components/ChildSwitch';
import { Checklist } from './components/Checklist';

const CHILD_IDS = CHILDREN.map((c) => c.id);

export default function App({ getNow }: { getNow?: () => Date }) {
  const [childId, setChildId] = useState<ChildId>(() => loadSelectedChild(CHILD_IDS));
  const pageRef = useRef<HTMLElement>(null);
  const child = CHILDREN.find((c) => c.id === childId)!;

  useEffect(() => {
    document.title = `המשימות של ${child.name}`;
  }, [child]);

  const selectChild = (id: ChildId) => {
    setChildId(id);
    saveSelectedChild(id);
  };

  return (
    <div className="app">
      <main className="page" ref={pageRef}>
        <ChildSwitch selected={childId} onSelect={selectChild} />
        {/* The key gives each child a fresh checklist, so no state leaks between them. */}
        <Checklist key={child.id} child={child} pageRef={pageRef} getNow={getNow} />
      </main>
    </div>
  );
}
