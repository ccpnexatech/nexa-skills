type Rgb = [number, number, number]

export const MAIN: { h: number; s: number; b: number }
export const colors: Record<string, string>
export function goldenPalette(
  main: typeof MAIN,
): Record<'primary' | 'accent' | 'light' | 'dark', Rgb>
