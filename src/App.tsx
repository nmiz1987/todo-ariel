import { useEffect, useRef, useState } from 'react';
import { CHILDREN, type ChildId } from './lib/children';
import { loadSelectedChild, saveSelectedChild } from './lib/storage';
import { ChildSwitch } from './components/ChildSwitch';
import { Checklist } from './components/Checklist';

const CHILD_IDS = CHILDREN.map((c) => c.id);

export default function App({ getNow }: { getNow?: () => Date }) {
  const [childId, setChildId] = useState<ChildId>(() => loadSelectedChild(CHILD_IDS));
  const [hasSwitched, setHasSwitched] = useState(false);
  const pageRef = useRef<HTMLElement>(null);
  const child = CHILDREN.find((c) => c.id === childId)!;

  useEffect(() => {
    document.title = `המשימות של ${child.name}`;
  }, [child]);

  const selectChild = (id: ChildId) => {
    setChildId(id);
    setHasSwitched(true);
    saveSelectedChild(id);
  };

  return (
    <div className="app">
      <main className="page" ref={pageRef}>
        <ChildSwitch selected={childId} onSelect={selectChild} />
        {/* The key gives each child a fresh checklist, so no state leaks between them. */}
        <Checklist
          key={child.id}
          child={child}
          pageRef={pageRef}
          scrollOnMount={hasSwitched}
          getNow={getNow}
        />
      </main>
    </div>
  );
}
