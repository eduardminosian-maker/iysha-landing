import type { ReactNode } from "react";

/**
 * Makes a screenshot look like a real phone held in a hand: black body with a metal edge,
 * side buttons, a soft glass reflection, a natural tilt and a soft shadow.
 * Clicks inside still work (the tilt is only a visual transform).
 */
export function PhoneFrame({
  children,
  tilt,
  className = "",
}: {
  children: ReactNode;
  /** tailwind transform classes, e.g. "[transform:rotateY(-14deg)_rotateZ(3deg)]" */
  tilt: string;
  className?: string;
}) {
  return (
    <div className={`w-full [perspective:1500px] ${className}`}>
      <div
        className={`relative w-full [transform-style:preserve-3d] drop-shadow-[0_30px_32px_rgba(20,18,16,0.28)] ${tilt}`}
      >
        {/* side buttons */}
        <span className="absolute -left-[0.9%] top-[14%] h-[3.2%] w-[1.6%] rounded-l-sm bg-[#3a3a40]" />
        <span className="absolute -left-[0.9%] top-[20%] h-[6%] w-[1.6%] rounded-l-sm bg-[#3a3a40]" />
        <span className="absolute -left-[0.9%] top-[28%] h-[6%] w-[1.6%] rounded-l-sm bg-[#3a3a40]" />
        <span className="absolute -right-[0.9%] top-[24%] h-[10%] w-[1.6%] rounded-r-sm bg-[#3a3a40]" />
        {/* metal edge + black body */}
        <div className="relative rounded-[2.9rem] bg-gradient-to-br from-[#d9d9de] via-[#8b8b92] to-[#c9c9ce] p-[2px]">
          <div className="rounded-[2.85rem] bg-[#0d0d10] p-[2.6%]">
            <div className="relative overflow-hidden rounded-[2.2rem] bg-white [container-type:inline-size]">
              {children}
            </div>
          </div>
          {/* glass reflection */}
          <div className="pointer-events-none absolute inset-[2px] rounded-[2.85rem] bg-[linear-gradient(115deg,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.06)_22%,transparent_38%)]" />
        </div>
      </div>
    </div>
  );
}
