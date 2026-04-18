import { T } from '../lib/tokens';

const LOGO_COLORS: Record<string, string> = {
  Salesforce: '#00A1E0',
  HubSpot: '#FF7A59',
  Stripe: '#635BFF',
  Slack: '#4A154B',
  Notion: '#191919',
  Intercom: '#1F8DED',
};

interface IntLogoProps {
  name: string;
  size?: number;
}

export function IntLogo({ name, size = 36 }: IntLogoProps) {
  const bg = LOGO_COLORS[name] ?? T.navy;
  const abbr = name.slice(0, 2).toUpperCase();
  return (
    <div style={{
      width: size, height: size, borderRadius: '10px', background: bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontSize: size * 0.31, fontWeight: 700,
      letterSpacing: '-0.02em', flexShrink: 0, fontFamily: T.font,
    }}>{abbr}</div>
  );
}
