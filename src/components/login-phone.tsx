import { useEffect, useState } from "react";

// Same examples and the same order as on the sign-in screen of the app: personal, business, personal…
const EXAMPLES = [
  "Ищу женщину, с которой захочу создать семью",
  "Ищу мастера в бригаду, ремонт квартир",
  "Ищу партнёра по теннису",
  "Ищу кофаундера для онлайн-школы",
  "Хочу встретить мужчину, с которым будет спокойно и интересно",
  "20 лет работаю мастером, ищу хорошую работу",
  "Переехала в Ереван, хочу найти друзей",
  "Ищу инвестора для своей кофейни",
  "Ищу компанию для походов в горы",
  "Ищу дизайнера для своего проекта",
];

/** A short word never stays alone at the end of a line */
const glue = (text: string) =>
  text.replace(
    /(^|\s)(а|в|и|к|о|с|у|я|во|до|за|из|на|не|но|об|от|по|со|для|без|при|про)\s/gi,
    "$1$2 ",
  );

/**
 * Picture of the app's sign-in screen with the live changing phrase on top (the phrase of the
 * picture itself is painted out). Nothing on it is a button: it is only a picture.
 */
export function LoginPhone({ className = "" }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(true);

  useEffect(() => {
    let swap = 0;
    const timer = window.setInterval(() => {
      setShown(false);
      swap = window.setTimeout(() => {
        setIndex((i) => (i + 1) % EXAMPLES.length);
        setShown(true);
      }, 1300);
    }, 5200);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(swap);
    };
  }, []);

  return (
    <div
      className={`w-full overflow-hidden rounded-[2.4rem] border border-[#1a1612]/25 bg-white shadow-[0_18px_44px_-24px_rgba(26,22,18,0.35)] [container-type:inline-size] ${className}`}
    >
      <div className="relative select-none">
        <img
          src="/product-app-login.jpg"
          alt="Экран входа в приложение iYSHa"
          width={900}
          height={1834}
          className="pointer-events-none block h-auto w-full"
        />
        <div
          className="pointer-events-none absolute inset-x-[4%] top-[28.2%] flex h-[7.4%] items-center justify-center text-center"
          style={{ fontSize: "4.5cqw" }}
        >
          <span
            key={index}
            className={`block font-semibold leading-snug transition-opacity duration-[1100ms] ease-in-out ${shown ? "opacity-100" : "opacity-0"}`}
          >
            <span className="vivid-text">«{glue(EXAMPLES[index]!)}»</span>
          </span>
        </div>
      </div>
    </div>
  );
}
