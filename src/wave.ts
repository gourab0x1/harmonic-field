export interface FieldPalette {
  baseRgb: [number, number, number];
  accentRgb: [number, number, number];
  backgroundHex: string;
}

export const FIELD_PRESETS = {
  obsidian: {
    baseRgb: [242, 239, 233],
    accentRgb: [184, 166, 255],
    backgroundHex: "#060608",
  },
  graphite: {
    baseRgb: [228, 228, 234],
    accentRgb: [148, 163, 184],
    backgroundHex: "#0b0b0f",
  },
  editorial: {
    baseRgb: [245, 240, 230],
    accentRgb: [125, 240, 176],
    backgroundHex: "#090a0d",
  },
} as const satisfies Record<string, FieldPalette>;

export type FieldPresetName = keyof typeof FIELD_PRESETS;

export interface WaveSampleInput {
  xFrac: number;
  lineFrac: number;
  baseY: number;
  height: number;
  phase: number;
  pointerX: number;
  pointerY: number;
  pointerStrength: number;
  leftQuietZone?: number;
}

/**
 * Evaluates a single y-coordinate along a multi-harmonic standing wave with left-side text
 * tapering and localized pointer attraction.
 */
export function sampleHarmonicY(input: WaveSampleInput): number {
  const quiet = input.leftQuietZone ?? 0.08;
  const span = Math.max(1e-4, 1 - quiet);
  const env = Math.pow(Math.max(0, (input.xFrac - quiet) / span), 1.35);

  const w1 = Math.sin(input.xFrac * 5.2 - input.phase * 1.3 + input.lineFrac * 3.1) * 14;
  const w2 = Math.cos(input.xFrac * 9.8 + input.phase * 0.85 - input.lineFrac * 4.4) * 6.5;
  const w3 = Math.sin(input.xFrac * 16.0 - input.phase * 1.9 + input.lineFrac * 6.0) * 2.5;

  const dx = input.xFrac - input.pointerX;
  const dy = input.baseY / Math.max(1, input.height) - input.pointerY;
  const dist2 = dx * dx * 1.8 + dy * dy;
  const pull =
    Math.exp(-dist2 * 14) *
    (18 * input.pointerStrength) *
    Math.sin(input.lineFrac * Math.PI * 2 + input.phase * 2.2);

  return input.baseY + (w1 + w2 + w3) * env + pull;
}
