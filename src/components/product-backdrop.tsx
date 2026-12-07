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
      <div className="absolute -left-[9vmin] -top-[9vmin] size-[26vmin] md:-left-[9vmax] md:-top-[9vmax] md:size-[26vmax] rounded-full bg-[#111]" />
      <div className="absolute -right-[6vmin] top-[22vh] size-[14vmin] md:-right-[7vmax] md:top-[10vh] md:size-[14vmax] rounded-full bg-[#e5262f]" />
      <div className="absolute -bottom-[3vmax] -left-[6vmax] size-[18vmax] rounded-full bg-[#f4f4f4] shadow-[0_0_30px_rgba(0,0,0,0.06)]" />
      <div className="absolute -bottom-[9vmax] -right-[6vmax] size-[26vmax] rounded-full bg-[#e6e6e6]" />

      <span
        className={`${letter} left-[49%] top-[9%] text-[clamp(3.5rem,9vmax,7.5rem)]`}
      >
        i
      </span>
      <span
        className={`${letter} left-[84%] top-[44%] rotate-[-30deg] text-[clamp(3.5rem,9vmax,7.5rem)]`}
      >
        Y
      </span>
      <span
        className={`${letter} left-[78%] top-[80%] rotate-[18deg] text-[clamp(3.5rem,9vmax,7.5rem)]`}
      >
        S
      </span>
      <span
        className={`${letter} left-[14%] top-[78%] rotate-[-38deg] text-[clamp(3.5rem,9vmax,7.5rem)]`}
      >
        H
      </span>
      <span className="absolute left-[6%] top-[44%] rotate-[-14deg] select-none font-display text-[clamp(4rem,10vmax,8.5rem)] italic leading-none text-[#d2d2d2]">
        a
      </span>
    </div>
  );
}
