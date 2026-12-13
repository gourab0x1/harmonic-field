import test from "node:test";
import assert from "node:assert/strict";
import { FIELD_PRESETS, sampleHarmonicY } from "../src/wave.ts";

test("sampleHarmonicY keeps left quiet zone completely flat", () => {
  const y = sampleHarmonicY({
    xFrac: 0.05,
    lineFrac: 0.5,
    baseY: 160,
    height: 320,
    phase: 1.4,
    pointerX: 0.8,
    pointerY: 0.5,
    pointerStrength: 0,
    leftQuietZone: 0.08,
  });

  assert.equal(y, 160);
});

test("sampleHarmonicY reacts to active pointer proximity", () => {
  const resting = sampleHarmonicY({
    xFrac: 0.75,
    lineFrac: 0.25,
    baseY: 100,
    height: 320,
    phase: 0.5,
    pointerX: 0.75,
    pointerY: 100 / 320,
    pointerStrength: 0,
  });

  const hovered = sampleHarmonicY({
    xFrac: 0.75,
    lineFrac: 0.25,
    baseY: 100,
    height: 320,
    phase: 0.5,
    pointerX: 0.75,
    pointerY: 100 / 320,
    pointerStrength: 1,
  });

  assert.notEqual(resting, hovered);
});

test("FIELD_PRESETS defines valid RGB channels", () => {
  for (const preset of Object.values(FIELD_PRESETS)) {
    assert.equal(preset.baseRgb.length, 3);
    assert.equal(preset.accentRgb.length, 3);
    assert.match(preset.backgroundHex, /^#[0-9a-f]{6}$/i);
  }
});
