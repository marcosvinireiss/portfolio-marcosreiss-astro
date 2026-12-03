// src/features/home/components/services/pieces/kit/utils.ts

export const MONO = "'IBM Plex Mono', ui-monospace, monospace";
export const SANS = "Inter, system-ui, sans-serif";
export const HAIR = 'max(1px, 0.2cqw)';

export const v = (n: string) => `var(--hm-${n})`;

export type PieceProps = {
  class?: string;
  className?: string;
};

export const box = (bg: string, border?: string, r = 0.8): Record<string, string | undefined> => ({
  background: bg,
  border: border ? `${HAIR} solid ${border}` : undefined,
  borderRadius: `${r}cqw`,
});