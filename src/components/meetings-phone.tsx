import { ApplyDialog } from "@/components/apply-dialog";
import { useNextMeeting } from "@/lib/apply";

/**
 * App screenshot "Встречи". The date on it is replaced by the live one (next Sunday),
 * so the picture never goes out of date.
 */
export function MeetingsPhone({ className = "" }: { className?: string }) {
  const meeting = useNextMeeting();
  return (
    <div
      className={`overflow-hidden rounded-[2.4rem] border border-[#1a1612]/25 bg-white shadow-[0_18px_44px_-24px_rgba(26,22,18,0.35)] [container-type:inline-size] ${className}`}
    >
      <div className="relative">
        <img
          src="/product-app-meetings.jpg"
          alt=""
          width={900}
          height={1834}
          className="block h-auto w-full"
        />
        <div
          key={meeting.k}
          suppressHydrationWarning
          className="absolute left-[24.5%] top-[24%] flex h-[3%] w-[66%] items-center bg-white font-bold text-black"
          style={{ fontSize: "3.9cqw" }}
        >
          {meeting.weekday.charAt(0).toUpperCase() + meeting.weekday.slice(1)},{" "}
          {meeting.date}, {meeting.time}
        </div>
        <ApplyDialog variant="product">
          <button
            type="button"
            aria-label="Хочу на встречу"
            className="absolute left-[7.2%] top-[65%] h-[6.2%] w-[85.6%] cursor-pointer rounded-full transition-colors hover:bg-[#e5262f]/5 active:bg-[#e5262f]/10"
          />
        </ApplyDialog>
      </div>
    </div>
  );
}
