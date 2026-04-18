import { T } from '../lib/tokens';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function Checkbox({ checked, onChange }: CheckboxProps) {
  return (
    <div
      onClick={() => onChange(!checked)}
      style={{
        width: 18, height: 18, borderRadius: '4px', flexShrink: 0, cursor: 'pointer',
        background: checked ? T.purple : T.white,
        border: `2px solid ${checked ? T.purple : T.border}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 0.12s',
      }}
    >
      {checked && (
        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
          <path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
}
