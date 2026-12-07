// Background of the product page: white, small corner circles (as in the team-building poster) and,
// on wide screens, two tidy rows of faint words above and below the text. Fixed, never catches clicks.
const top = [
  { t: "Мечты", k: "s" },
  { t: "ДРУЖБА", k: "c" },
  { t: "Доверие", k: "s" },
];
const bottom = [
  { t: "СМЫСЛЫ", k: "c" },
  { t: "Бизнес", k: "s" },
  { t: "ВСТРЕЧИ", k: "c" },
];

function Row({ items, y }: { items: { t: string; k: string }[]; y: string }) {
  return (
    <div
      className="absolute left-[30%] right-[34%] hidden items-baseline justify-between md:flex"
      style={{ top: y }}
    >
      {items.map((w, i) => (
        <span
          key={w.t}
          className={`select-none whitespace-nowrap leading-none ${
            w.k === "s"
              ? "font-script text-[3rem] text-[#c4572e]/35"
              : "font-sans text-[1.2rem] font-bold tracking-[0.3em] text-[#9a9a9a]/45"
          }`}
          style={{ transform: `rotate(${i % 2 ? 6 : -6}deg)` }}
        >
          {w.t}
        </span>
      ))}
    </div>
  );
}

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
      <Row items={top} y="9%" />
      <Row items={bottom} y="88%" />
    </div>
  );
}
