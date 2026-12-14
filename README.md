# harmonic-field

[![CI](https://github.com/gourab0x1/harmonic-field/actions/workflows/ci.yml/badge.svg)](https://github.com/gourab0x1/harmonic-field/actions/workflows/ci.yml)

Lightweight, zero-dependency React + HTML5 Canvas generative wave field with pointer attraction and accessibility built in. Extracted from studio design-engineering work at [Kynetiq Labs](https://www.kynetiqlabs.com).

## Features

- **Zero runtime dependencies:** Pure Canvas 2D rendering and trigonometric wave math.
- **Readable over UI copy:** Configurable `leftQuietZone` tapers wave amplitude behind headlines on the left side of cards and heroes.
- **Damped pointer physics:** Hovering gently bends nearby harmonic lines with spring-damped interpolation.
- **Battery & accessibility friendly:**
  - Automatically pauses `requestAnimationFrame` when scrolled off-screen via `IntersectionObserver`.
  - Respects `prefers-reduced-motion: reduce` by rendering a crisp static frame.
  - Scales cleanly up to `2x` `devicePixelRatio` using `ResizeObserver`.

## Usage

```tsx
import { HarmonicField } from "harmonic-field";

export function HeroCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#1a1920] bg-[#060608] p-10">
      <HarmonicField preset="obsidian" lines={22} steps={72} />
      <div className="relative z-10">
        <h2>Ready to launch.</h2>
      </div>
    </div>
  );
}
```

See [examples/StudioCtaCard.tsx](./examples/StudioCtaCard.tsx) for a full Next.js App Router layout with a readability scrim.

## Presets

| Preset | Base Ink | Accent | Background |
| :--- | :--- | :--- | :--- |
| `obsidian` | `#f2efe9` | `#b8a6ff` | `#060608` |
| `graphite` | `#e4e4ea` | `#94a3b8` | `#0b0b0f` |
| `editorial` | `#f5f0e6` | `#7df0b0` | `#090a0d` |

## Props

| Prop | Default | Description |
| :--- | :--- | :--- |
| `lines` | `22` | Number of harmonic lines rendered vertically |
| `steps` | `72` | Horizontal segments per line |
| `preset` | `"obsidian"` | Built-in palette preset (`"obsidian" \| "graphite" \| "editorial"`) |
| `leftQuietZone` | `0.08` | Normalized horizontal fraction (`0..1`) kept flat behind left-aligned copy |
| `className` | `"pointer-events-none absolute inset-0 h-full w-full"` | Canvas class list |

## Running Tests

```bash
npm test
```

## Author

Built by [Gourab Paul](https://www.linkedin.com/in/gourab-paul/) at [Kynetiq Labs](https://www.kynetiqlabs.com).

## License

MIT
