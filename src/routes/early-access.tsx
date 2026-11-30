import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ApplyDialog } from "@/components/apply-dialog";
import { WordMural } from "@/components/word-mural";

// Draft of the early access page for ordinary people. Closed to search engines until it is approved.
export const Route = createFileRoute("/early-access")({
  head: () => ({
    meta: [
      { title: "Ранний доступ — IYSHA" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: EarlyAccess,
});

const steps = [
  "Отправь видеосообщение в Telegram",
  "Мы смотрим заявки и отвечаем лично",
  "Если подходишь, открываем доступ. Если сейчас нет, напишем, когда откроется следующая группа",
];

function Apply({ className = "" }: { className?: string }) {
  return (
    <ApplyDialog variant="access">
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

function EarlyAccess() {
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
              Ранний доступ
              <span className="max-md:hidden"> · </span>
              <span className="max-md:block">Старт в Ереване</span>
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.6rem,8vw,4.6rem)] font-medium leading-[0.98] tracking-tight md:text-[clamp(2.6rem,4.6vw,4.4rem)]">
              Стань одним из первых в{" "}
              <em className="font-medium text-[#c4572e]">iYSHa</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#1a1612]/75 sm:text-xl">
              Мы собираем первую группу людей для знакомств: дружба, бизнес,
              семья и другие цели
            </p>
            <div className="mt-8">
              <Apply />
            </div>
          </div>
          <div className="mt-10 w-[min(100%,24rem)] md:mt-0 md:w-[calc((100svh-7.5rem)*0.49)] md:max-w-[30rem]">
            <div className="overflow-hidden rounded-[2.4rem] border border-[#1a1612]/25 bg-white shadow-[0_18px_44px_-24px_rgba(26,22,18,0.35)]">
              <img
                src="/early-access-app.jpg"
                alt="Экран приложения iYSHa"
                width={900}
                height={1834}
                className="block h-auto w-full"
              />
            </div>
          </div>
        </section>

        <div className="max-w-3xl">
          <Section title="Как это устроено">
            <p>
              Приложение пока в закрытом запуске. Мы принимаем людей небольшими
              группами, чтобы у каждого с первого дня было с кем знакомиться.
            </p>
            <p>
              Ты присылаешь видеозаявку, и мы смотрим, подходишь ли ты в первую
              группу. Критерий один: интересно ли тебе знакомиться и быть
              активным.
            </p>
          </Section>

          <Section title="Что важно знать заранее">
            <p>
              Ты будешь одним из первых. Людей в приложении пока совсем немного,
              и первое время новые анкеты будут появляться не каждый день.
            </p>
            <p>
              Мы не хотим обещать то, чего еще нет. Зато первые участники сами
              определяют, какими будут знакомства здесь.
            </p>
          </Section>

          <Section title="Что ты получаешь">
            <p>
              Ранний доступ к приложению, возможность влиять на то, каким оно
              станет, и уведомления о новых людях и сообщениях.
            </p>
          </Section>

          <section className="py-9 sm:py-12">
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

          <footer className="flex flex-col pb-12 pt-6 text-center md:text-left">
            <Link
              to="/product"
              className="inline-flex min-h-12 items-center justify-center px-4 text-sm text-[#1a1612]/70 underline underline-offset-4 hover:text-[#1a1612] md:justify-start md:pl-0"
            >
              Хочу строить продукт вместе
            </Link>
            <Link
              to="/"
              className="inline-flex min-h-12 items-center justify-center px-4 text-sm text-[#1a1612]/70 underline underline-offset-4 hover:text-[#1a1612] md:justify-start md:pl-0"
            >
              Комьюнити предпринимателей
            </Link>
          </footer>
        </div>
      </div>
    </main>
  );
}
