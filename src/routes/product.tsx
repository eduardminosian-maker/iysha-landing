import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { ApplyDialog } from "@/components/apply-dialog";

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
  "Знакомимся и обсуждаем, как ты можешь вложиться в продукт",
  "Если подходим друг другу, ты в команде",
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
    <section className="border-t border-[#1a1612]/15 py-9 sm:py-12">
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
  return (
    <main className="relative min-h-[100svh] overflow-x-hidden bg-[#f3ece1] text-[#1a1612]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none overflow-hidden"
      >
        <div className="absolute -left-[9vw] -top-[14vh] size-[26vmin] rounded-full bg-[#3b402d]" />
        <div className="absolute -right-[10vw] -top-[14vh] size-[42vmin] rounded-full bg-[#e3d6c4]" />
        <svg
          className="absolute inset-0 size-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M62 -2 C 69 8, 83 8, 90 -2"
            stroke="#c4572e"
            strokeWidth="1.3"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 sm:px-12">
        <header className="flex justify-center pb-4 pt-8">
          <img
            src="/iysha-logo-line.svg?v=1"
            alt="IYSHA"
            width={420}
            height={110}
            className="block h-auto w-40"
          />
        </header>

        <section className="grid items-center gap-10 py-8 md:grid-cols-[1.15fr_0.85fr] md:py-14">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#c4572e]">
              Продуктовое комьюнити
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.6rem,8vw,5.2rem)] font-medium leading-[0.98] tracking-tight">
              Сервис знакомств, который мы строим{" "}
              <em className="font-medium text-[#c4572e]">вместе</em>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#1a1612]/75 sm:text-xl">
              Знакомства в широком смысле: деловые, дружеские, романтические.
              Сейчас мы собираем команду, которая создает его с нуля.
            </p>
            <div className="mt-8">
              <Apply />
            </div>
          </div>
          <div className="mx-auto w-full max-w-[17rem] md:max-w-xs">
            <div className="overflow-hidden rounded-[2.4rem] border-[6px] border-[#1a1612] bg-white shadow-[0_24px_60px_-20px_rgba(26,22,18,0.45)]">
              <img
                src="/product-app-people.jpg"
                alt="Экран приложения iYSHa"
                width={720}
                height={1270}
                className="block h-auto w-full"
              />
            </div>
          </div>
        </section>

        <Section title="Что это">
          <p>
            iYSHa – приложение для знакомств. Знакомство для нас шире, чем
            свидания: это любая встреча людей, из которой может что-то
            получиться. Партнерство, дружба или близкие отношения.
          </p>
        </Section>

        <Section title="Почему пока не для всех">
          <p>
            Продукт на раннем этапе. Мы не запускаем его для широкой публики,
            пока не собрана команда, которая будет строить его вместе с нами.
          </p>
          <p>
            Поэтому это не реклама для будущих пользователей, а приглашение для
            тех, кто хочет стоять у истоков.
          </p>
        </Section>

        <Section title="Как мы работаем вместе">
          <p>
            Мы зарабатываем вместе, из общей прибыли. Прямой оплаты за работу
            нет: это не наем исполнителей, а совместное дело.
          </p>
          <p>
            Вклад человека (навыки, время, связи) оценивается долей, начиная с
            микродолей, или другим способом, о котором договариваемся лично, в
            том числе бартером.
          </p>
        </Section>

        <Section title="Кого мы ищем">
          <p>
            Тех, кто хочет создавать продукт, а не просто пользоваться им:
            разработчиков, дизайнеров, людей из маркетинга, сообщества, права,
            финансов и других направлений.
          </p>
          <p>Если не уверен(-а), подходишь ли ты, все равно напиши.</p>
        </Section>

        <section className="border-t border-[#1a1612]/15 py-9 sm:py-12">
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

        <footer className="border-t border-[#1a1612]/15 pb-12 pt-6 text-center">
          <Link
            to="/"
            className="inline-flex min-h-12 items-center px-4 text-sm text-[#1a1612]/70 underline underline-offset-4 hover:text-[#1a1612]"
          >
            Комьюнити предпринимателей
          </Link>
        </footer>
      </div>
    </main>
  );
}
