"use client";

import { useState, type FormEvent } from "react";
import { invitation } from "@/config/invitation";
import { hasSupabase } from "@/lib/env";
import { getSupabase } from "@/lib/supabase";
import { Reveal } from "../ui/Reveal";
import { Lines, Section } from "../ui/Section";
import { toast } from "../ui/Toaster";
import { fieldClass, SetupNotice } from "./FormParts";

type Side = "groom" | "bride";
type Meal = "yes" | "no" | "undecided";

function Choice<T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: { value: T; label: string }[];
  value: T | null;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-[13px] font-normal text-ink-soft">{legend}</legend>
      <div className="flex gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className={`flex-1 border py-2.5 text-[14px] font-normal transition-colors ${
              value === option.value ? "border-ink bg-ink text-white" : "border-line bg-white/70 text-ink"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** 12. 참석 여부 */
export function Rsvp() {
  const { rsvp } = invitation;
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [side, setSide] = useState<Side | null>(null);
  const [attending, setAttending] = useState<"yes" | "no" | null>(null);
  const [count, setCount] = useState(1);
  const [meal, setMeal] = useState<Meal | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const coming = attending === "yes";

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const supabase = getSupabase();
    if (!supabase || sending) return;
    const trimmed = name.trim();
    if (!trimmed || !side || !attending || (coming && !meal)) {
      toast("빠진 항목이 있는지 확인해 주세요");
      return;
    }
    setSending(true);
    const { error } = await supabase.from("rsvp").insert({
      name: trimmed,
      side,
      attending: coming,
      guest_count: coming ? count : 0,
      meal: coming ? meal : "no",
    });
    setSending(false);
    if (error) {
      toast("전송하지 못했습니다. 잠시 후 다시 시도해 주세요.");
      return;
    }
    setDone(true);
  };

  return (
    <Section id="rsvp" title={rsvp.title}>
      <Reveal className="text-center">
        <Lines lines={rsvp.message} className="-mt-2 text-[15px] leading-[1.8]" />
        {!open && (
          <button type="button" onClick={() => setOpen(true)} className="mx-auto mt-8 flex flex-col items-center gap-2 text-[14.5px] font-normal">
            <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.1">
              <rect x="1.8" y="3.3" width="12.4" height="9.4" rx="1" />
              <path d="m2.2 4 5.8 4.6L13.8 4" />
            </svg>
            <span className="border-b border-ink pb-0.5">{rsvp.buttonLabel}</span>
          </button>
        )}
      </Reveal>

      {open && (
        <div className="fade-enter mt-9">
          {done ? (
            <p role="status" className="border border-line bg-white/60 px-4 py-8 text-center text-[14.5px] leading-[1.8]">
              소중한 답변 감사합니다.
              <br />
              {coming ? "예식장에서 반갑게 뵙겠습니다." : "마음만으로도 큰 힘이 됩니다."}
            </p>
          ) : (
            <form onSubmit={submit}>
              {!hasSupabase && <SetupNotice what="참석 여부 전달" />}
              <fieldset disabled={!hasSupabase || sending} className="space-y-5 disabled:opacity-50">
                <label className="block">
                  <span className="mb-2 block text-[13px] font-normal text-ink-soft">이름</span>
                  <input value={name} onChange={(e) => setName(e.target.value)} maxLength={20} autoComplete="name" placeholder="성함을 적어 주세요" className={fieldClass} />
                </label>
                <Choice<Side>
                  legend="어느 쪽 하객이신가요?"
                  value={side}
                  onChange={setSide}
                  options={[
                    { value: "groom", label: "신랑 측" },
                    { value: "bride", label: "신부 측" },
                  ]}
                />
                <Choice<"yes" | "no">
                  legend="참석 여부"
                  value={attending}
                  onChange={setAttending}
                  options={[
                    { value: "yes", label: "참석합니다" },
                    { value: "no", label: "참석이 어렵습니다" },
                  ]}
                />
                {coming && (
                  <>
                    <label className="block">
                      <span className="mb-2 block text-[13px] font-normal text-ink-soft">참석 인원 (본인 포함)</span>
                      <select value={count} onChange={(e) => setCount(Number(e.target.value))} className={`${fieldClass} appearance-none rounded-none`}>
                        {Array.from({ length: Math.max(1, rsvp.maxGuests) }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={n}>
                            {n}명
                          </option>
                        ))}
                      </select>
                    </label>
                    <Choice<Meal>
                      legend="식사 여부"
                      value={meal}
                      onChange={setMeal}
                      options={[
                        { value: "yes", label: "식사함" },
                        { value: "no", label: "식사 안 함" },
                        { value: "undecided", label: "미정" },
                      ]}
                    />
                  </>
                )}
                <button type="submit" className="w-full bg-ink py-3.5 text-[14.5px] font-normal text-white">
                  {sending ? "보내는 중…" : "전달하기"}
                </button>
              </fieldset>
            </form>
          )}
        </div>
      )}
    </Section>
  );
}
