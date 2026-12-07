// Background of the product page: white, small corner circles and faint words scattered around
// (the poster letters i Y S H a live around the title itself, see product.tsx). Fixed, never catches clicks.
type W = {
  t: string;
  x: number;
  y: number;
  r: number;
  k: "s" | "c";
  sz: number;
  m?: boolean;
};

const words: W[] = [
  { t: "Мечты", x: 30, y: 8, r: -8, k: "s", sz: 2.4 },
  { t: "ДРУЖБА", x: 52, y: 14, r: -12, k: "c", sz: 1.2 },
  { t: "Доверие", x: 40, y: 88, r: -7, k: "s", sz: 2.4 },
  { t: "СМЫСЛЫ", x: 18, y: 17, r: 10, k: "c", sz: 1.2 },
  { t: "Бизнес", x: 56, y: 90, r: -5, k: "s", sz: 2.6 },
  { t: "ЛЮДИ", x: 88, y: 8, r: 8, k: "c", sz: 1.3 },
  { t: "Together", x: 52, y: 70, r: -9, k: "s", sz: 2.4 },
  { t: "ВСТРЕЧИ", x: 58, y: 22, r: 14, k: "c", sz: 1.2 },
  { t: "СВЯЗИ", x: 90, y: 94, r: 6, k: "c", sz: 1.1 },
  { t: "ЦЕННОСТИ", x: 6, y: 92, r: 10, k: "c", sz: 1.0 },
  { t: "ЭНЕРГИЯ", x: 8, y: 6, r: -6, k: "c", sz: 1.0, m: true },
  { t: "Любовь", x: 50, y: 5, r: -6, k: "s", sz: 2.2 },
];

export function ProductBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-white"
    >
      <div className="absolute -left-[4vmin] -top-[4vmin] size-[12vmin] rounded-full bg-[#111] md:-left-[3vmax] md:-top-[3vmax] md:size-[9vmax]" />
      <div className="absolute -right-[3vmin] top-[22vh] size-[6vmin] rounded-full bg-[#e5262f] md:-right-[2vmax] md:top-[10vh] md:size-[5vmax]" />
      <div className="absolute -bottom-[3vmax] -left-[6vmax] size-[16vmax] rounded-full bg-[#f4f4f4] shadow-[0_0_30px_rgba(0,0,0,0.06)]" />
      <div className="absolute -bottom-[9vmax] -right-[6vmax] size-[24vmax] rounded-full bg-[#ececec]" />
      {words.map((w) => (
        <span
          key={w.t}
          className={`absolute select-none whitespace-nowrap leading-none ${w.m ? "" : "max-md:hidden"} ${
            w.k === "s"
              ? "font-script text-[#c4572e]/30"
              : "font-sans font-bold tracking-[0.3em] text-[#9a9a9a]/35"
          }`}
          style={{
            left: `${w.x}%`,
            top: `${w.y}%`,
            fontSize: `${w.sz * 1.6}rem`,
            transform: `rotate(${w.r}deg)`,
          }}
        >
          {w.t}
        </span>
      ))}
    </div>
  );
}
