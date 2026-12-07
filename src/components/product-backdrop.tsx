import { GLYPHS } from "./product-glyphs";

// Background of the product page: white, small corner circles (as in the team-building poster) and
// the logo letters i Y S H a scattered all over, pale, so the text stays readable. Fixed, never catches clicks.
const KEYS = ["i", "Y", "S", "H", "a"];

// Fixed "random" layout (same on every render): a jittered grid of 4 columns x 5 rows.
const LETTERS = Array.from({ length: 20 }, (_, n) => {
  const col = n % 4;
  const row = Math.floor(n / 4);
  const r = (m: number) => {
    const v = Math.sin((n + 1) * 12.9898 * m) * 43758.5453;
    return v - Math.floor(v);
  };
  return {
    k: KEYS[(n * 3 + row) % 5]!,
    x: col * 25 + 3 + r(1) * 17,
    y: row * 20 + 2 + r(2) * 12,
    rot: Math.round(-50 + r(3) * 100),
    size: 2.6 + r(4) * 2.2,
    mobile: n % 2 === 0,
  };
});

export function ProductBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-white"
    >
      <div className="absolute -left-[17vw] -top-[11vw] size-[35vw] rounded-full bg-[#111] md:-left-[3vmax] md:-top-[3vmax] md:size-[9vmax]" />
      <div className="absolute -right-[4vw] top-[13vw] size-[19vw] rounded-full bg-[#e5262f] md:-right-[2vmax] md:top-[10vh] md:size-[5vmax]" />
      <div className="absolute -bottom-[14vw] -left-[16vw] size-[34vw] rounded-full bg-[#f6f6f6] shadow-[0_0_30px_rgba(0,0,0,0.07)] md:-bottom-[3vmax] md:-left-[6vmax] md:size-[16vmax]" />
      <div className="absolute -bottom-[34vw] -right-[22vw] size-[70vw] rounded-full bg-[#e6e6e6] md:-bottom-[9vmax] md:-right-[6vmax] md:size-[24vmax]" />
      {LETTERS.map((l, i) => {
        const g = GLYPHS[l.k]!;
        const h = l.size * 1.2;
        return (
          <svg
            key={i}
            viewBox={g.vb}
            className={`absolute text-[#bdbdbd] opacity-40 ${l.mobile ? "" : "max-md:hidden"} ${l.x < 30 && l.y > 22 && l.y < 78 ? "md:hidden" : ""}`}
            style={{
              left: `${l.x}%`,
              top: `${l.y}%`,
              height: `${h}rem`,
              width: `${(h * g.w) / g.h}rem`,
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
