import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ApplyDialog } from "@/components/apply-dialog";
import { MeetingsPhone } from "@/components/meetings-phone";
import { ProductBackdrop } from "@/components/product-backdrop";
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
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="max-w-3xl py-9 sm:py-12">
      <h2 className="font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-[#1a1612]/80 sm:text-lg">
        {children}
      </div>
    </section>
  );
}

function Product() {
  const meeting = useNextMeeting();
  return (
    <main className="relative isolate min-h-[100svh] bg-white text-[#1a1612]">
      <ProductBackdrop />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10">
        <section className="flex flex-col items-center pb-8 pt-24 text-center md:grid md:min-h-[100svh] md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-14 md:py-0">
          <div className="relative flex flex-col items-center text-center">
            <img
              src="/logo-faces.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[2.5rem] -z-10 h-[clamp(11rem,30vh,22rem)] w-auto -translate-x-1/2 opacity-[0.13]"
            />
            <h1 className="font-display text-[clamp(2.9rem,10vw,4.6rem)] font-medium leading-[1.02] tracking-tight md:text-[clamp(2.9rem,5.2vw,5rem)]">
              Экосистема
              <br />
              знакомств
            </h1>
            <img
              src="/iysha-logo-line.svg?v=1"
              alt="iYSHa"
              width={420}
              height={110}
              className="mt-3 block h-auto w-[min(70%,17rem)] md:w-[min(70%,21rem)]"
            />
            <span
              aria-hidden="true"
              className="mt-8 block h-px w-16 bg-[#1a1612]/30"
            />
            <p className="mt-6 text-sm font-bold uppercase tracking-[0.32em] text-[#c4572e] sm:text-base">
              Комьюнити продукта
              <span className="max-md:hidden"> · </span>
              <span className="max-md:block">Старт в Ереване</span>
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#1a1612]/75 sm:text-xl">
              Знакомства для разного: дружба, бизнес, семья, мероприятия и
              другие цели
              <span className="mt-3 block font-semibold text-[#1a1612]">
                Собираем команду проекта
              </span>
            </p>
            <p className="mt-5 text-base leading-snug text-[#1a1612]/75 sm:text-lg">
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
            <div className="mt-8">
              <Apply />
            </div>
          </div>
          <div className="mt-10 w-[min(100%,24rem)] md:mt-0 md:w-[calc((100svh-7rem)*0.49)] md:max-w-[30rem]">
            <div className="overflow-hidden rounded-[2.4rem] border border-[#1a1612]/25 bg-white shadow-[0_18px_44px_-24px_rgba(26,22,18,0.35)]">
              <img
                src="/product-app-people.jpg"
                alt="Экран приложения iYSHa"
                width={900}
                height={1834}
                className="block h-auto w-full"
              />
            </div>
          </div>
        </section>

        <div className="md:grid md:grid-cols-[minmax(0,1fr)_auto] md:gap-14">
          <div>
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

            <Section title="Сферы экосистемы">
              <p>
                Клубы, соцсети, кафе, рестораны, парфюмерия, косметика,
                свадебные агентства, издательства, СМИ
              </p>
              <p>
                Если видишь, что твоя сфера тоже может влиться в нашу
                экосистему, расскажи нам о ней
              </p>
            </Section>

            <Section title="Пока не для всех">
              <p>
                Продукт на раннем этапе. Не запускаем широко, пока не собрана
                команда
              </p>
              <p>Приглашаем тех, кто хочет стать у истоков</p>
            </Section>

            <div className="mx-auto my-4 w-[min(100%,24rem)] md:hidden">
              <MeetingsPhone />
            </div>

            <Section title="Работаем вместе">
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
                разработчиков, дизайнеров, маркетологов, блогеров, рестораторов,
                а также тех, кто умеет собирать вокруг себя людей и строить
                сообщества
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
              <div className="mt-8">
                <Apply />
              </div>
            </section>
          </div>
          <aside
            aria-hidden="true"
            className="hidden md:block md:w-[calc((100svh-7rem)*0.49)] md:max-w-[30rem] md:pt-[16rem]"
          >
            <MeetingsPhone className="sticky top-[3.5rem]" />
          </aside>
        </div>
      </div>
    </main>
  );
}
