import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { APPLY_URL } from "@/lib/apply";
import { track } from "@/lib/track";

// "Подать заявку" never goes straight to Telegram: first a short note on what the application has to be.
// Wrap the button that should open it: <ApplyDialog><button>…</button></ApplyDialog>
export function ApplyDialog({
  children,
  variant = "club",
}: {
  children: ReactNode;
  variant?: "club" | "product" | "access";
}) {
  const product = variant === "product";
  return (
    <Dialog onOpenChange={(open) => open && track("apply_open")}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent
        className={`w-[calc(100%-2rem)] max-w-md rounded-2xl border-[#1a1612]/15 p-6 text-[#1a1612] sm:p-8 ${product ? "bg-[#f1f1f1]" : "bg-[#f3ece1]"}`}
      >
        <DialogTitle className="font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
          {product ? "Давай знакомиться" : "Заявка – видеосообщением"}
        </DialogTitle>
        <DialogDescription asChild>
          <div className="space-y-3 text-[15px] leading-relaxed text-[#1a1612]/80 sm:text-base">
            <p>
              {product
                ? "Запиши короткое видеосообщение и отправь в Telegram"
                : "Заявку желательно отправлять видеосообщением в Telegram."}
            </p>
            {variant === "access" ? (
              <div className="space-y-1">
                <p>Расскажи в нем:</p>
                <p>кто ты и чем занимаешься</p>
                <p>
                  какие знакомства ищешь (дружба, бизнес, семья, мероприятия или
                  другое)
                </p>
                <p>что для тебя важно в людях рядом</p>
                <p>
                  <span className="text-[#c4572e]">или</span> можешь
                  заинтересовать нас любым другим способом
                </p>
              </div>
            ) : variant === "product" ? (
              <div className="space-y-3">
                <p>Расскажи в нем:</p>
                {[
                  "кто ты и чем занимаешься",
                  "что тебя заинтересовало в проекте",
                  "с какими людьми хотел(-а) бы познакомиться и о чем поговорить",
                ].map((t) => (
                  <p key={t} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="text-xl leading-snug text-[#c4572e]"
                    >
                      ✦
                    </span>
                    <span>{t}</span>
                  </p>
                ))}
              </div>
            ) : (
              <>
                <div className="space-y-1">
                  <p>Расскажи в нем:</p>
                  <p>
                    <span className="text-[#c4572e]">или</span>: какой проект
                    хочешь запустить и что уже сделал(-а) для этого
                  </p>
                  <p>
                    <span className="text-[#c4572e]">или</span>: в команду
                    какого проекта хотел(-а) бы попасть и в какой роли
                    (желательно с указанием бизнес-сегмента)
                  </p>
                  <p>
                    <span className="text-[#c4572e]">или</span>: кто ты, каких
                    людей ищешь и для чего
                  </p>
                </div>
                <p>
                  Внимание! Дай относительно емкий ответ хотя бы на один из этих
                  трех вопросов. От этого тоже зависит, пригласят ли тебя на
                  встречу.
                </p>
              </>
            )}
          </div>
        </DialogDescription>
        <a
          href={APPLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("apply_click")}
          className={`mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-base font-bold transition-colors hover:bg-black ${product ? "bg-[#111] text-white" : "bg-[#1a1612] text-[#f3ece1]"}`}
        >
          Подать заявку <ArrowRight aria-hidden="true" className="size-4" />
        </a>
      </DialogContent>
    </Dialog>
  );
}
