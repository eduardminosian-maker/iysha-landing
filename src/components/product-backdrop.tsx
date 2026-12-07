// Background of the product page: white, with corner circles and big grey letters of the logo
// (same idea as the team-building poster). Fixed behind everything, never catches clicks.
const letter =
  "absolute select-none font-sans font-bold leading-none text-[#d2d2d2]";

export function ProductBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-white"
    >
      <div className="absolute -left-[4vmin] -top-[4vmin] size-[12vmin] md:-left-[3vmax] md:-top-[3vmax] md:size-[9vmax] rounded-full bg-[#111]" />
      <div className="absolute -right-[3vmin] top-[22vh] size-[6vmin] md:-right-[2vmax] md:top-[10vh] md:size-[5vmax] rounded-full bg-[#e5262f]" />
      <div className="absolute -bottom-[3vmax] -left-[6vmax] size-[18vmax] rounded-full bg-[#f4f4f4] shadow-[0_0_30px_rgba(0,0,0,0.06)]" />
      <div className="absolute -bottom-[9vmax] -right-[6vmax] size-[26vmax] rounded-full bg-[#e6e6e6]" />

      <span
        className={`${letter} left-[4%] top-[12%] text-[clamp(3.5rem,9vmax,7.5rem)]`}
      >
        i
      </span>
      <span
        className={`${letter} left-[84%] top-[44%] rotate-[-30deg] text-[clamp(3.5rem,9vmax,7.5rem)]`}
      >
        Y
      </span>
      <span
        className={`${letter} left-[30%] top-[88%] rotate-[18deg] text-[clamp(3.5rem,9vmax,7.5rem)]`}
      >
        S
      </span>
      <span
        className={`${letter} left-[14%] top-[82%] rotate-[-38deg] text-[clamp(3.5rem,9vmax,7.5rem)]`}
      >
        H
      </span>
      <span className="absolute left-[3%] top-[70%] rotate-[-14deg] select-none font-display text-[clamp(4rem,10vmax,8.5rem)] italic leading-none text-[#d2d2d2]">
        a
      </span>
    </div>
  );
}
