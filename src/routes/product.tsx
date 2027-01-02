import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ApplyDialog } from "@/components/apply-dialog";
import { PhoneFrame } from "@/components/phone-frame";
import { LoginPhone } from "@/components/login-phone";
import { MeetingsPhone } from "@/components/meetings-phone";
import { ProductFaces, ProductPoster } from "@/components/product-poster";
import { useNextMeeting } from "@/lib/apply";

// Draft of the product page. Closed to search engines until it is approved and becomes the home page.
export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Экосистема знакомств, которую строим вместе — IYSHA" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Product,
});

const steps = [
  "Отправь видеосообщение в Telegram",
  "Пройди небольшой брифинг",
  "Встречаемся и обсуждаем, как будем «стрелять» проект",
  "Если все окей, ты в команде",
];

function Apply({ className = "" }: { className?: string }) {
  return (
    <ApplyDialog variant="product">
      <button
        type="button"
        className={`inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#111] px-8 text-base font-bold text-white transition-colors hover:bg-black ${className}`}
      >
        Хочу на встречу <ArrowRight aria-hidden="true" className="size-4" />
      </button>
    </ApplyDialog>
  );
}

function Section({
  title,
  id,
  children,
}: {
  title: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="max-w-3xl py-9 sm:py-12">
      <h2
        id={id}
        className="font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl"
      >
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-[#1a1612]/80 sm:text-lg">
        {children}
      </div>
    </section>
  );
}

const L =
  "pointer-events-none absolute select-none font-sans text-[19cqw] font-bold leading-none text-[#cfcfcf]";

/** Right column: three phones one after another. The column stays on screen and slides up slower
 * than the text, so that the top of the first phone is seen at the start of the page and the bottom of
 * the third phone at its very end. */
function PhoneColumn() {
  const inner = useRef<HTMLDivElement>(null);
  const range = useRef({ shift: 0, scroll: 1 });

  useEffect(() => {
    const move = () => {
      const el = inner.current;
      if (!el) return;
      const p = Math.min(1, Math.max(0, window.scrollY / range.current.scroll));
      el.style.transform = `translate3d(0, ${-p * range.current.shift}px, 0)`;
    };
    const measure = () => {
      const el = inner.current;
      if (!el) return;
      const vh = window.innerHeight;
      const margin = 3.5 * 16;
      range.current = {
        shift: Math.max(0, el.offsetHeight - (vh - 2 * margin)),
        scroll: Math.max(1, document.documentElement.scrollHeight - vh),
      };
      move();
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    if (inner.current) ro.observe(inner.current);
    window.addEventListener("scroll", move, { passive: true });
    window.addEventListener("resize", measure);
    void document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", move);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <aside className="hidden md:block md:w-[calc((100svh-7rem)*0.49)] md:max-w-[30rem]">
      <div className="sticky top-14 h-[calc(100svh-7rem)]">
        <div
          ref={inner}
          className="flex flex-col gap-[20svh] will-change-transform"
        >
          <LoginPhone />
          <PeoplePhone />
          <MeetingsPhone />
        </div>
      </div>
    </aside>
  );
}

function PeoplePhone() {
  return (
    <PhoneFrame tilt="">
      <img
        src="/product-app-people.jpg"
        alt="Экран приложения iYSHa"
        width={900}
        height={1834}
        className="block h-auto w-full"
      />
    </PhoneFrame>
  );
}

function Product() {
  const meeting = useNextMeeting();
  return (
    <main className="relative isolate min-h-[100svh] overflow-x-clip bg-[#d4d4d4] text-[#1a1612]">
      <style>{"html,body{background:#d4d4d4}"}</style>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden bg-cover bg-[position:0%_center] md:block"
        style={{ backgroundImage: "url(/product-bg-photo.jpg)" }}
      >
        <div className="absolute inset-x-0 top-0 h-[22svh] bg-gradient-to-b from-[#d4d4d4] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[22svh] bg-gradient-to-t from-[#d4d4d4] to-transparent" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-cover bg-[position:0%_center] md:hidden"
        style={{ backgroundImage: "url(/product-bg-photo-light.jpg)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/2 top-1/2 z-20 hidden w-[min(10rem,13vw)] -translate-x-1/2 -translate-y-1/2 md:block"
      >
        <ProductFaces className="h-auto w-full" />
      </div>
      <div className="relative z-10 mx-auto w-full max-w-[92rem] px-6 sm:px-8 md:max-w-[62rem] xl:max-w-[74rem] md:grid md:grid-cols-[minmax(0,1fr)_auto] md:gap-10 lg:gap-16">
        <div>
          <section className="flex flex-col items-center pb-8 pt-10 text-center md:mx-auto md:mb-14 md:mt-16 md:-translate-x-14 xl:-translate-x-28 md:h-[calc(100svh-10.5rem)] md:max-w-[23rem] md:justify-between md:py-0 md:pb-0 md:pt-0">
            <div className="mb-8 flex flex-col items-center md:hidden">
              <ProductFaces className="h-auto w-[min(33vw,9rem)]" />
              <ProductPoster
                withFaces={false}
                className="mt-3 h-auto w-[min(48vw,13rem)]"
              />
            </div>
            <ProductPoster
              withFaces={false}
              className="hidden h-auto md:block md:w-[min(100%,11.5rem,calc(22svh*1.65))]"
            />
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#c4572e]">
              <span className="block">Старт в Ереване</span>
            </p>
            <p className="mt-6 max-w-xl text-lg md:mt-0 leading-relaxed text-[#1a1612]/75 sm:text-xl">
              Знакомства для разного:
              <span className="mt-2 block font-display text-[1.4rem] font-medium italic leading-snug text-[#1a1612] sm:text-3xl md:text-[1.4rem]">
                дружба, бизнес, семья, мероприятия
              </span>
              <span className="block font-display text-[1.4rem] font-medium italic leading-snug text-[#1a1612] sm:text-3xl md:text-[1.4rem]">
                и другие цели
              </span>
              <span className="mt-3 block font-semibold text-[#1a1612]">
                Собираем команду проекта
              </span>
            </p>
            <p className="mt-5 text-base md:mt-0 leading-snug whitespace-nowrap text-[clamp(0.8rem,4.3vw,1.125rem)] text-[#1a1612]/75 md:text-base">
              <span className="block">
                <span className="block">Встреча в Ереване</span>
                <span className="block">для обсуждения возможности</span>
                <span className="block">кросс-тимбилдинга</span>
                <span className="block">(взаимного участия в проектах)</span>
              </span>
              <span
                key={meeting.k}
                suppressHydrationWarning
                className="mt-3 block font-semibold text-[#1a1612]"
              >
                {meeting.date}, {meeting.time}
              </span>
            </p>
            <div className="mt-8 md:mt-0 md:flex md:w-full md:justify-center">
              <Apply />
            </div>
          </section>

          <div className="mx-auto mb-6 w-[min(100%,24rem)] md:hidden">
            <LoginPhone />
          </div>

          <div className="md:mx-auto md:max-w-[22rem] md:-translate-x-14 xl:-translate-x-28">
            <Section title="Что это">
              <p>
                iYSHa – экосистема знакомств. Приложение – одно из ее ключевых
                пространств. Знакомства для нас шире, чем романтика: это любые
                целенаправленные связи
              </p>
              <p>
                Конечное УЦП: приложение для знакомств с ИИ, которое будет
                связывать людей по смыслам в их анкетах
              </p>
            </Section>

            <div className="mx-auto my-4 w-[min(100%,24rem)] md:hidden">
              <PeoplePhone />
            </div>

            <div>
              <Section id="sec-spheres" title="Интересные нам сферы">
                <p>
                  Онлайн- и офлайн-сообщества, клубы, кафе и рестораны,
                  парфюмерия, косметика, свадебные агентства, цветочные и
                  ювелирные магазины, магазины подарков, салоны красоты,
                  издательства, СМИ и другое
                </p>
                <p>
                  Кроме этого, нам интересны IT-разработчики, дизайнеры,
                  маркетологи, блогеры, юристы, финансисты
                </p>
                <p>
                  Если твоя сфера тоже вливается в нашу экосистему, расскажи нам
                  о ней
                </p>
              </Section>

              <Section title="Пока не для всех">
                <p>
                  Продукт в разработке. Не запускаем широко, пока не собрана
                  команда
                </p>
                <p>Приглашаем тех, кто хочет стать у истоков</p>
              </Section>
            </div>

            <div className="mx-auto my-4 w-[min(100%,24rem)] md:hidden">
              <MeetingsPhone />
            </div>

            <Section id="sec-together" title="Работаем вместе">
              <p>
                Целимся на общую прибыль. Пока прибыли нет, вклад человека
                (навыки, время, связи) оцениваем долей или другим способом, в
                том числе бартером
              </p>
              <p>
                Это подходит тем, у кого есть свой ресурс, какой обычно бывает у
                предпринимателей, начинающих свое дело
              </p>
            </Section>

            <section className="max-w-3xl py-9 sm:py-12">
              <h2 className="font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
                Как присоединиться
              </h2>
              <ol className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-8">
                {steps.map((t, i) => (
                  <li key={i} className="flex gap-3 sm:block">
                    <span className="font-display text-3xl font-medium italic text-[#c4572e]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-base leading-snug text-[#1a1612]/75 sm:mt-1">
                      {t}
                    </p>
                  </li>
                ))}
              </ol>
              <div className="mt-8 md:flex md:w-full md:justify-center">
                <Apply />
              </div>
            </section>
          </div>
        </div>

        <PhoneColumn />
      </div>
    </main>
  );
}
