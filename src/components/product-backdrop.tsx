import { GLYPHS } from "./product-glyphs";

// Background of the product page: white, small corner circles (as in the team-building poster) and
// the logo letters i Y S H a scattered all over, pale, so the text stays readable. Fixed, never catches clicks.
const KEYS = ["i", "Y", "S", "H", "a"];

// Letter colours, mixed in a fixed "random" order: mostly pale grey, plus pastel green, pink,
// yellow and blue that go with the green and red circles.
const TONES = [
  { color: "#bdbdbd", opacity: 0.4 },
  { color: "#5f8f6e", opacity: 0.38 },
  { color: "#bdbdbd", opacity: 0.4 },
  { color: "#e58f97", opacity: 0.4 },
  { color: "#bdbdbd", opacity: 0.4 },
  { color: "#f2b300", opacity: 0.6 },
  { color: "#5f8f6e", opacity: 0.38 },
  { color: "#bdbdbd", opacity: 0.4 },
  { color: "#e58f97", opacity: 0.4 },
  { color: "#7fb0d2", opacity: 0.45 },
];
const tone = (i: number) => TONES[(i * 7 + 3) % TONES.length]!;

// Desktop: bright letters mostly on the empty white, only a few (and paler) under the text column.
const BRIGHT = [
  { color: "#3f9a63", opacity: 0.5 },
  { color: "#f2b300", opacity: 0.7 },
  { color: "#ef8793", opacity: 0.5 },
  { color: "#5faee3", opacity: 0.55 },
];
const deskTone = (i: number, x: number, c: number) => {
  const underText = x > 16 && x < 49;
  const bright = BRIGHT[c % BRIGHT.length]!;
  if (underText) {
    return i % 3 === 0
      ? { ...bright, opacity: bright.opacity * 0.65 }
      : { color: "#bdbdbd", opacity: 0.4 };
  }
  return i % 4 === 0 ? { color: "#bdbdbd", opacity: 0.4 } : bright;
};

// Fixed "random" layout (same on every render): a jittered grid of 6 columns x 5 rows.
const LETTERS = Array.from({ length: 30 }, (_, n) => {
  const col = n % 6;
  const row = Math.floor(n / 6);
  const r = (m: number) => {
    const v = Math.sin((n + 1) * 12.9898 * m) * 43758.5453;
    return v - Math.floor(v);
  };
  return {
    k: KEYS[(n * 3 + row) % 5]!,
    x: Math.round((col * 16.5 + 1 + r(1) * 10) * 100) / 100,
    y: Math.round((row * 20 + 2 + r(2) * 12) * 100) / 100,
    rot: Math.round(-50 + r(3) * 100),
    size: Math.round((2.6 + r(4) * 2.2) * 100) / 100,
    mobile: n % 2 === 0,
  };
}).concat(
  // extra letters in the free strips right of the phone and between text and phone
  [{ k: "Y", x: 51, y: 44, rot: -20, size: 3.2 }].map((l) => ({
    ...l,
    mobile: false,
  })),
);

let counter = 0;
const DESK_TONES = LETTERS.map((l, i) => {
  const t = deskTone(i, l.x, counter);
  if (t.color !== "#bdbdbd") counter += 1;
  return t;
});

export function ProductBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-white"
    >
      <div className="absolute -left-[17vw] -top-[11vw] size-[35vw] rounded-full bg-[#111] max-md:hidden md:-left-[3vmax] md:-top-[3vmax] md:size-[9vmax]" />
      <div className="absolute -right-[4vw] top-[13vw] size-[19vw] rounded-full bg-[#e5262f] max-md:hidden md:-right-[2vmax] md:top-[10vh] md:size-[5vmax]" />
      <div className="absolute -bottom-[34vw] -right-[22vw] size-[70vw] rounded-full bg-[#e6e6e6] md:-bottom-[9vmax] md:-right-[6vmax] md:size-[24vmax]" />
      <div className="absolute -bottom-[5vw] -left-[3vw] size-[10vw] rounded-full bg-[#1f6b3a] md:-bottom-[2.5vmax] md:-left-[1.5vmax] md:size-[5vmax]" />
      {LETTERS.map((l, i) => {
        const g = GLYPHS[l.k]!;
        const h = Math.round(l.size * 1.2 * 100) / 100;
        return (
          <svg
            key={i}
            viewBox={g.vb}
            className="absolute max-md:hidden"
            style={{
              left: `${l.x}%`,
              top: `${l.y}%`,
              color: DESK_TONES[i]!.color,
              opacity: DESK_TONES[i]!.opacity,
              height: `${h}rem`,
              width: `${Math.round(((h * g.w) / g.h) * 100) / 100}rem`,
              transform: `rotate(${l.rot}deg)`,
            }}
            fill="currentColor"
            dangerouslySetInnerHTML={{ __html: g.html }}
          />
        );
      })}
    </div>
  );
}

// Phone only: circles sit at the very top of the page and scroll away with it (so text never runs over
// them), and the scattered letters start only below the poster.
const FLOW = Array.from({ length: 26 }, (_, n) => {
  const r = (m: number) => {
    const v = Math.sin((n + 3) * 9.1337 * m) * 43758.5453;
    return v - Math.floor(v);
  };
  return {
    k: KEYS[(n * 2 + 1) % 5]!,
    x: 4 + r(1) * 78,
    y: n * 8 + r(2) * 3,
    rot: Math.round(-50 + r(3) * 100),
    size: 2.2 + r(4) * 1.6,
  };
});

// Phone only: the five letters around the poster at the top of the page.
const AROUND = [
  { k: "Y", x: 6, y: 4.5, rot: 72.5, h: 3.4 },
  { k: "i", x: 72, y: 2.2, rot: 0, h: 3.6 },
  { k: "a", x: 87, y: 12, rot: -72.5, h: 2.6 },
  { k: "H", x: -2, y: 15, rot: -144, h: 3.2 },
  { k: "S", x: 80, y: 19, rot: 143.5, h: 3 },
];

export function MobileDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none md:hidden">
      <div className="absolute -left-[17vw] -top-[11vw] -z-10 size-[35vw] rounded-full bg-[#111]" />
      <div className="absolute -right-[11vw] top-[13vw] -z-10 size-[19vw] rounded-full bg-[#e5262f]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-[30rem] overflow-hidden">
        {AROUND.map((l, i) => {
          const g = GLYPHS[l.k]!;
          return (
            <svg
              key={l.k}
              viewBox={g.vb}
              className="absolute"
              style={{
                color: tone(i + 2).color,
                opacity: tone(i + 2).opacity,
                left: `${l.x}%`,
                top: `${l.y}rem`,
                height: `${l.h}rem`,
                width: `${(l.h * g.w) / g.h}rem`,
                transform: `rotate(${l.rot}deg)`,
              }}
              fill="currentColor"
              dangerouslySetInnerHTML={{ __html: g.html }}
            />
          );
        })}
      </div>
      <div className="absolute inset-x-0 bottom-0 top-[30rem] -z-10 overflow-hidden">
        {FLOW.map((l, i) => {
          const g = GLYPHS[l.k]!;
          const h = Math.round(l.size * 1.2 * 100) / 100;
          return (
            <svg
              key={i}
              viewBox={g.vb}
              className="absolute"
              style={{
                color: tone(i + 5).color,
                opacity: tone(i + 5).opacity,
                left: `${l.x}%`,
                top: `${l.y}rem`,
                height: `${h}rem`,
                width: `${Math.round(((h * g.w) / g.h) * 100) / 100}rem`,
                transform: `rotate(${l.rot}deg)`,
              }}
              fill="currentColor"
              dangerouslySetInnerHTML={{ __html: g.html }}
            />
          );
        })}
      </div>
    </div>
  );
}
