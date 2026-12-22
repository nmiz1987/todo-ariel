import { CHILDREN, type ChildId } from '../lib/children';

interface Props {
  selected: ChildId;
  onSelect: (id: ChildId) => void;
}

export function ChildSwitch({ selected, onSelect }: Props) {
  return (
    <div className="child-switch" role="radiogroup" aria-label="של מי המשימות?">
      {CHILDREN.map((child) => (
        <label key={child.id} className="child-option">
          <input
            type="radio"
            name="child"
            className="visually-hidden"
            value={child.id}
            checked={child.id === selected}
            onChange={() => onSelect(child.id)}
          />
          <span className="child-name">{child.name}</span>
        </label>
      ))}
    </div>
  );
}
