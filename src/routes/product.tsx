import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ApplyDialog } from "@/components/apply-dialog";
import { PhoneFrame } from "@/components/phone-frame";
import { LoginPhone } from "@/components/login-phone";
import { MeetingsPhone } from "@/components/meetings-phone";
import { MobileDecor, ProductBackdrop } from "@/components/product-backdrop";
import { ProductPoster } from "@/components/product-poster";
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
        Подать заявку <ArrowRight aria-hidden="true" className="size-4" />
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

/** Right column: phone 1 on the first screen; phones 2 and 3 start level with the headings
 * «Интересные нам сферы» and «Работаем вместе» (measured, so it holds on any screen). */
function PhoneColumn() {
  const asideRef = useRef<HTMLElement>(null);
  const [tops, setTops] = useState<[number, number] | null>(null);

  useEffect(() => {
    const calc = () => {
      const aside = asideRef.current;
      const a = document.getElementById("sec-spheres");
      const b = document.getElementById("sec-together");
      if (!aside || !a || !b) return;
      const base = aside.getBoundingClientRect().top;
      setTops([
        Math.round(a.getBoundingClientRect().top - base),
        Math.round(b.getBoundingClientRect().top - base),
      ]);
    };
    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(document.body);
    window.addEventListener("resize", calc);
    void document.fonts?.ready.then(calc);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", calc);
    };
  }, []);

  const slot = (top: number | undefined) => ({
    top: top ?? 0,
    visibility: top === undefined ? ("hidden" as const) : ("visible" as const),
  });

  return (
    <aside
      ref={asideRef}
      className="relative hidden md:block md:w-[calc((100svh-7rem)*0.49)] md:max-w-[30rem]"
    >
      <div className="flex md:h-[100svh] md:items-center">
        <LoginPhone />
      </div>
      <div className="absolute inset-x-0" style={slot(tops?.[0])}>
        <PeoplePhone />
      </div>
      <div className="absolute inset-x-0" style={slot(tops?.[1])}>
        <MeetingsPhone />
      </div>
    </aside>
  );
}

function PeoplePhone() {
  return (
    <PhoneFrame tilt="[transform:rotateY(12deg)_rotateX(3deg)_rotateZ(-2.5deg)]">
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
    <main className="relative isolate min-h-[100svh] overflow-x-clip bg-white text-[#1a1612]">
      <ProductBackdrop />
      <MobileDecor />
      <div className="relative z-10 mx-auto w-full max-w-[92rem] px-6 sm:px-8 md:max-w-[62rem] md:grid md:grid-cols-[minmax(0,1fr)_auto] md:gap-10 lg:gap-16">
        <div>
          <section className="flex flex-col items-center pb-8 pt-10 text-center md:h-[100svh] md:justify-between md:py-[10svh]">
            <ProductPoster className="mb-8 h-auto w-[min(70%,19rem)] md:mb-0 md:w-[min(100%,16rem,calc(25svh*1.05))]" />
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#c4572e]">
              <span className="block">Комьюнити продукта</span>
              <span className="block">Старт в Ереване</span>
            </p>
            <p className="mt-6 max-w-xl text-lg md:mt-0 leading-relaxed text-[#1a1612]/75 sm:text-xl">
              Знакомства для разного: дружба, бизнес, семья, мероприятия и
              другие цели
              <span className="mt-3 block font-semibold text-[#1a1612]">
                Собираем команду проекта
              </span>
            </p>
            <p className="mt-5 text-base md:mt-0 leading-snug text-[#1a1612]/75 sm:text-lg">
              <span className="block">
                Ближайшая встреча в Ереване для обсуждения продукта и
                тимбилдинга
              </span>
              <span
                key={meeting.k}
                suppressHydrationWarning
                className="block font-semibold text-[#1a1612]"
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

          <div className="md:mx-auto md:max-w-md">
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

            <div className="md:flex md:min-h-[calc(100svh-2rem)] md:flex-col md:justify-between">
              <Section id="sec-spheres" title="Интересные нам сферы">
                <p>
                  Онлайн- и офлайн-сообщества, кафе и рестораны, парфюмерия,
                  косметика, клубы, свадебные агентства, цветочные и ювелирные
                  магазины, магазины подарков, салоны красоты, издательства, СМИ
                  и другое
                </p>
                <p>
                  Если твоя сфера тоже вливается в нашу экосистему, расскажи нам
                  о ней
                </p>
              </Section>

              <Section title="Пока не для всех">
                <p>
                  Продукт на раннем этапе. Не запускаем широко, пока не собрана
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

            <Section title="Кого ищем">
              <p>
                Тех, кто хочет создавать продукт и пользоваться им:
                разработчиков, дизайнеров, маркетологов, блогеров, рестораторов;
                владельцев кафе, цветочных и ювелирных магазинов, магазинов
                подарков и салонов красоты; предпринимателей из мира парфюмерии
                и косметики; основателей онлайн- и офлайн-сообществ, клубов,
                свадебных агентств, издательств и СМИ, и просто тех, кто умеет
                собирать вокруг себя людей и строить сообщества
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
