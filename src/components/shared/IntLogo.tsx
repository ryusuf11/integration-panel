import { cn } from '@/lib/utils';
import { T } from '@/lib/tokens';

const COLOR_MAP: Record<string, string> = {
  Salesforce: '#00A1E0',
  HubSpot:    '#FF7A59',
  Stripe:     '#635BFF',
  Slack:      '#4A154B',
  Notion:     '#191919',
  Intercom:   '#1F8DED',
};

interface IntLogoProps {
  name: string;
  size?: number;
}

export function IntLogo({ name, size = 36 }: IntLogoProps) {
  const bg = COLOR_MAP[name] ?? T.navy; // dynamic: per-integration brand color
  const abbr = name.slice(0, 2).toUpperCase();
  return (
    <div
      className={cn(
        'flex items-center justify-center shrink-0 font-sans font-bold text-white rounded-[10px]'
      )}
      style={{
        width: size,
        height: size,
        background: bg, /* dynamic: per-integration brand color */
        fontSize: size * 0.31, /* dynamic: relative to size prop */
        letterSpacing: '-0.02em',
      }}
    >
      {abbr}
    </div>
  );
}
