import { ApplyDialog } from "@/components/apply-dialog";
import { PhoneFrame } from "@/components/phone-frame";
import { useNextMeeting } from "@/lib/apply";

/**
 * App screenshot "Встречи". The date on it is replaced by the live one (next Sunday),
 * so the picture never goes out of date.
 */
export function MeetingsPhone({ className = "" }: { className?: string }) {
  const meeting = useNextMeeting();
  return (
    <PhoneFrame
      className={className}
      tilt="[transform:rotateY(-10deg)_rotateX(2deg)_rotateZ(2deg)]"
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
          className="absolute left-[24.5%] top-[23.8%] flex h-[3.2%] w-[70%] items-center bg-white font-bold text-black"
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
    </PhoneFrame>
  );
}
