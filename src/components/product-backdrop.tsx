import { useEffect, useMemo, useRef, useState } from "react";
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
// Yellow is only for the smallest letters: a bigger one gets green instead.
const YELLOWS = ["#f2b300"];
const mobileTone = (i: number, size: number) => {
  const t = tone(i);
  if (t.color === "#bdbdbd") return t;
  return size <= 2.8 && i % 2 === 0
    ? { color: "#f2b300", opacity: 0.6 }
    : calm(t, size, 2.8);
};
const calm = <T extends { color: string; opacity: number }>(
  t: T,
  size: number,
  limit: number,
): T =>
  YELLOWS.includes(t.color) && size > limit
    ? { ...t, color: "#3f9a63", opacity: 0.45 }
    : t;
const tone = (i: number) => TONES[(i * 7 + 3) % TONES.length]!;

// Desktop: bright letters mostly on the empty white, only a few (and paler) under the text column.
const BRIGHT = [
  { color: "#3f9a63", opacity: 0.5 },
  { color: "#f2b300", opacity: 0.6 },
  { color: "#ef8793", opacity: 0.5 },
  { color: "#5faee3", opacity: 0.55 },
];
// Bright / grey alternate like a chessboard over the whole screen (so left and right get the same
// amount of colour); letters that stand under the text column are paler.
const BRIGHT_NO_YELLOW = BRIGHT.filter((b) => b.color !== "#f2b300");
const YELLOW = { color: "#f2b300", opacity: 0.6 };
const deskTone = (x: number, bright: boolean, c: number, yellow = false) => {
  const grey = { color: "#bdbdbd", opacity: 0.4 };
  if (!bright) return grey;
  const b = yellow ? YELLOW : BRIGHT_NO_YELLOW[c % BRIGHT_NO_YELLOW.length]!;
  return x > 16 && x < 49 ? { ...b, opacity: b.opacity * 0.85 } : b;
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
    col,
    row,
    mobile: n % 2 === 0,
  };
}).concat(
  // extra letters in the free strips right of the phone and between text and phone
  [{ k: "Y", x: 51, y: 44, rot: -20, size: 3.2, col: 3, row: 2 }].map((l) => ({
    ...l,
    mobile: false,
  })),
);

const SPEED = 0.35; // the letters scroll slower than the page

type Placed = (typeof LETTERS)[number] & {
  tile: number;
  color: string;
  opacity: number;
};

/** One screen of letters per tile, mirrored on every second tile so the pattern does not repeat. */
const SMALL = 3.5; // letters up to this size may be yellow
const TILE0_LEFT = new Set([2, 7, 12, 14, 19, 25]);
const TILE0_RIGHT = new Set([5, 11, 17, 23]);

function placeLetters(tiles: number): Placed[] {
  const out: Placed[] = [];
  let counter = 0;
  let smallCount = 0;
  for (let t = 0; t < tiles; t++) {
    LETTERS.forEach((l, i) => {
      const x = t % 2 === 1 ? Math.max(0, Math.min(94, 96 - l.x)) : l.x;
      const y = l.y + (t % 2 === 1 ? 4 : 0);
      const col = t % 2 === 1 ? 5 - l.col : l.col;
      let bright = (col + l.row + t) % 2 === 0;
      // a little less colour overall: every fourth bright letter turns grey
      if (bright && (i * 7 + t * 3) % 4 === 0) bright = false;
      if (t === 0) {
        // First screen, balanced by hand: six bright letters on the left of the phone, five on the
        // right (the phone hides the middle), so the colour does not lean to either side.
        if (x < 52) bright = TILE0_LEFT.has(i);
        else if (x >= 83) bright = TILE0_RIGHT.has(i);
      }
      // yellow goes only to small letters (two of every three small bright ones)
      const small = l.size <= SMALL && bright && smallCount++ % 3 !== 2;
      const tn = deskTone(x, bright, counter, small);
      if (tn.color !== "#bdbdbd" && !small) counter += 1;
      out.push({ ...l, x, y, tile: t, ...tn });
    });
    if (t === 0) {
      // two more letters in the free strip right of the phone
      [
        { k: "Y", x: 91, y: 43, rot: 25, size: 3.2 },
        { k: "a", x: 86, y: 90, rot: -30, size: 2.8 },
      ].forEach((e, n) => {
        const tn = deskTone(e.x, n === 0, counter);
        if (n === 0) counter += 1;
        out.push({ ...e, col: 5, row: 2, mobile: false, tile: 0, ...tn });
      });
    }
  }
  return out;
}

function Letters() {
  const layer = useRef<HTMLDivElement>(null);
  const [tiles, setTiles] = useState(1);

  useEffect(() => {
    const measure = () => {
      const vh = window.innerHeight;
      const doc = document.documentElement.scrollHeight;
      setTiles(Math.max(1, Math.ceil(1 + (SPEED * (doc - vh)) / vh)));
    };
    const move = () => {
      if (layer.current) {
        layer.current.style.transform = `translate3d(0, ${-window.scrollY * SPEED}px, 0)`;
      }
    };
    measure();
    move();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", move);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const placed = useMemo(() => placeLetters(tiles), [tiles]);

  return (
    <div
      ref={layer}
      className="absolute inset-x-0 top-0 will-change-transform max-md:hidden"
    >
      {placed.map((l, i) => {
        const g = GLYPHS[l.k]!;
        const h = Math.round(l.size * 1.2 * 100) / 100;
        return (
          <svg
            key={i}
            viewBox={g.vb}
            className="absolute"
            style={{
              left: `${l.x}%`,
              top: `${Math.round((l.tile * 100 + l.y) * 100) / 100}svh`,
              color: l.color,
              opacity: l.opacity,
              height: `${h}rem`,
              width: `${Math.round(((h * g.w) / g.h) * 100) / 100}rem`,
              transform: `rotate(${l.rot}deg) scale(0.667)`,
            }}
            fill="currentColor"
            dangerouslySetInnerHTML={{ __html: g.html }}
          />
        );
      })}
    </div>
  );
}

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
      <Letters />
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
                color: mobileTone(i + 2, l.h / 1.2).color,
                opacity: mobileTone(i + 2, l.h / 1.2).opacity,
                left: `${l.x}%`,
                top: `${l.y}rem`,
                height: `${l.h}rem`,
                width: `${(l.h * g.w) / g.h}rem`,
                transform: `rotate(${l.rot}deg) scale(0.667)`,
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
                color: mobileTone(i + 5, l.size).color,
                opacity: mobileTone(i + 5, l.size).opacity,
                left: `${l.x}%`,
                top: `${l.y}rem`,
                height: `${h}rem`,
                width: `${Math.round(((h * g.w) / g.h) * 100) / 100}rem`,
                transform: `rotate(${l.rot}deg) scale(0.667)`,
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
