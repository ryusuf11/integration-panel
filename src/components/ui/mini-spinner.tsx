interface MiniSpinnerProps {
  color?: string;
  size?: number;
  strokeWidth?: number;
}

export function MiniSpinner({ color = 'currentColor', size = 16, strokeWidth = 2.5 }: MiniSpinnerProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 animate-spin"
    >
      <circle
        className="opacity-20"
        cx="12"
        cy="12"
        r="10"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <path
        className="opacity-100"
        d="M12 2C6.47715 2 2 6.47715 2 12C2 13.5997 2.37562 15.1116 3.03901 16.4512"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  );
}
