import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ApplyDialog } from "@/components/apply-dialog";
import { MeetingsPhone } from "@/components/meetings-phone";
import { WordMural } from "@/components/word-mural";

// Draft of the early access page for ordinary people. Closed to search engines until it is approved.
export const Route = createFileRoute("/early-access")({
  head: () => ({
    meta: [
      { title: "Живые знакомства в Ереване — IYSHA" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: EarlyAccess,
});

const steps = [
  "Отправь видеосообщение в Telegram",
  "Мы смотрим и отвечаем лично",
  "Если все получилось, открываем тебе доступ. Если пока нет, напишем, когда откроем",
];

function Apply({ className = "" }: { className?: string }) {
  return (
    <ApplyDialog variant="access">
      <button
        type="button"
        className={`inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-[#1a1612] px-8 text-base font-bold text-[#f3ece1] transition-colors hover:bg-black ${className}`}
      >
        Хочу в приложение <ArrowRight aria-hidden="true" className="size-4" />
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
        <header className="flex justify-center pb-4 pt-8 md:absolute md:inset-x-0 md:top-0">
          <img
            src="/iysha-logo-line.svg?v=1"
            alt="IYSHA"
            width={420}
            height={110}
            className="block h-auto w-40"
          />
        </header>

        <section className="flex flex-col items-center py-8 text-center md:grid md:min-h-[100svh] md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-14 md:py-0 md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <img
              src="/logo-faces.svg"
              alt=""
              aria-hidden="true"
              className="mb-4 h-[clamp(3.5rem,10vh,6rem)] w-auto md:-ml-2"
            />
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#c4572e]">
              Приложение для знакомств
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.6rem,8vw,4.6rem)] font-medium leading-[0.98] tracking-tight md:text-[clamp(2.6rem,4.6vw,4.4rem)]">
              Живые знакомства{" "}
              <em className="font-medium text-[#c4572e]">в&nbsp;Ереване</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#1a1612]/75 sm:text-xl">
              Дружба, бизнес, семья, мероприятия и другие цели. Приложение
              только запускается, и ты можешь зайти в него одним из первых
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
          <div className="max-w-3xl">
            <Section title="Как попасть в приложение">
              <p>
                Приложение только запускается, поэтому мы приглашаем людей
                постепенно, по заявкам.
              </p>
              <p>
                Ты присылаешь видеосообщение, мы смотрим и отвечаем лично. Если
                сейчас не получится, напишем, когда откроем доступ. Доступ
                откроем точно!
              </p>
            </Section>

            <Section title="Что стоит знать заранее">
              <p>
                Ты будешь среди первых, поэтому людей пока совсем немного, и
                новые анкеты появляются не каждый день.
              </p>
              <p>
                Мы не обещаем того, чего еще нет. Зато мы не раскручиваем
                приложение с помощью фейков, как это делают некоторые
                нечистоплотные сервисы. А от первых людей зависит, какими будут
                знакомства здесь.
              </p>
            </Section>

            <div className="mx-auto my-4 w-[min(100%,24rem)] md:hidden">
              <MeetingsPhone />
            </div>

            <Section title="Что тебя ждет">
              <p>
                Доступ к приложению одним из первых, возможность влиять на то,
                каким оно станет, и уведомления о новых людях и сообщениях.
              </p>
            </Section>

            <section className="py-9 sm:py-12">
              <h2 className="font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
                Три шага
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
