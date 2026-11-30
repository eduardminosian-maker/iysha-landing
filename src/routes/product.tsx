import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ApplyDialog } from "@/components/apply-dialog";
import { WordMural } from "@/components/word-mural";
import { useNextMeeting } from "@/lib/apply";

// Draft of the product page. Closed to search engines until it is approved and becomes the home page.
export const Route = createFileRoute("/product")({
  head: () => ({
    meta: [
      { title: "Сервис знакомств, который мы строим вместе — IYSHA" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: Product,
});

const steps = [
  "Отправь видеосообщение в Telegram",
  "Знакомимся и обсуждаем, как мы можем помочь друг другу",
  "Если все окей, ты в команде",
];

function Apply({ className = "" }: { className?: string }) {
  return (
    <ApplyDialog variant="product">
      <button
        type="button"
        className={`inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#1a1612] px-8 text-base font-bold text-[#f3ece1] transition-colors hover:bg-black ${className}`}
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
    <main className="relative isolate min-h-[100svh] bg-[#f3ece1] text-[#1a1612]">
      <WordMural variant="product" />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 sm:px-10">
        <header className="flex justify-center pb-4 pt-8">
          <img
            src="/iysha-logo-line.svg?v=1"
            alt="IYSHA"
            width={420}
            height={110}
            className="block h-auto w-40"
          />
        </header>

        <section className="flex flex-col items-center py-8 text-center md:grid md:min-h-[calc(100svh-6.5rem)] md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-14 md:py-4 md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <img
              src="/logo-faces.svg"
              alt=""
              aria-hidden="true"
              className="mb-4 h-[clamp(3.5rem,10vh,6rem)] w-auto md:-ml-2"
            />
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#c4572e]">
              Комьюнити продукта
              <span className="max-md:hidden"> · </span>
              <span className="max-md:block">Старт в Ереване</span>
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.6rem,8vw,4.6rem)] md:text-[clamp(2.6rem,4.6vw,4.4rem)] font-medium leading-[0.98] tracking-tight">
              Сервис знакомств, который мы строим{" "}
              <em className="font-medium text-[#c4572e]">вместе</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#1a1612]/75 sm:text-xl">
              Знакомства для разного: дружба, бизнес, семья и другие цели.
              Сейчас мы собираем команду проекта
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
          <div className="mt-10 w-[min(100%,24rem)] md:mt-0 md:w-[calc((100svh-7.5rem)*0.49)] md:max-w-[30rem]">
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
                iYSHa – экосистема знакомств. Приложение – один из ее ключевых
                продуктов. Знакомства для нас шире, чем романтика: это любые
                встречи людей, из которых может что-то получиться
              </p>
            </Section>

            <Section title="Почему пока не для всех">
              <p>
                Продукт на раннем этапе. Мы не запускаем его для широкой
                публики, пока не собрана команда, которая будет строить его
                вместе с нами.
              </p>
              <p>
                Поэтому это не реклама для будущих пользователей, а приглашение
                для тех, кто хочет стоять у истоков.
              </p>
            </Section>

            <Section title="Работаем вместе">
              <p>
                Мы нацелены на общую прибыль. Прямой оплаты за работу нет: это
                не наем исполнителей, а совместное дело.
              </p>
              <p>
                Вклад человека (навыки, время, связи) оценивается долей, начиная
                с микродолей, или другим способом, о котором договариваемся
                лично, в том числе бартером.
              </p>
            </Section>

            <Section title="Кого мы ищем">
              <p>
                Тех, кто хочет создавать продукт, а не просто пользоваться им:
                разработчиков, дизайнеров, маркетологов, а также тех, кто умеет
                собирать вокруг себя людей и строить сообщества
              </p>
            </Section>

            <section className="max-w-3xl py-9 sm:py-12">
              <h2 className="font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
                Как присоединиться
              </h2>
              <ol className="mt-6 grid gap-5 sm:grid-cols-3 sm:gap-8">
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

            <footer className="max-w-3xl pb-12 pt-6 text-center md:text-left">
              <Link
                to="/"
                className="inline-flex min-h-12 items-center px-4 text-sm text-[#1a1612]/70 underline underline-offset-4 hover:text-[#1a1612]"
              >
                Комьюнити предпринимателей
              </Link>
            </footer>
          </div>
          <aside
            aria-hidden="true"
            className="hidden md:block md:w-[calc((100svh-7.5rem)*0.49)] md:max-w-[30rem] md:pt-[16rem]"
          >
            <div className="sticky top-[3.75rem] overflow-hidden rounded-[2.4rem] border border-[#1a1612]/25 bg-white shadow-[0_18px_44px_-24px_rgba(26,22,18,0.35)] [container-type:inline-size]">
              <div className="relative">
                <img
                  src="/product-app-meetings.jpg"
                  alt=""
                  width={900}
                  height={1834}
                  className="block h-auto w-full"
                />
                {/* The date in the screenshot is replaced by the live one, so it never goes out of date */}
                <div
                  key={meeting.k}
                  suppressHydrationWarning
                  className="absolute left-[24.5%] top-[24%] flex h-[3%] w-[66%] items-center bg-white font-bold text-black"
                  style={{ fontSize: "3.9cqw" }}
                >
                  {meeting.weekday.charAt(0).toUpperCase() +
                    meeting.weekday.slice(1)}
                  , {meeting.date}, {meeting.time}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
