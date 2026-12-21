"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { invitation } from "@/config/invitation";
import { hasSupabase } from "@/lib/env";
import { getSupabase, type GuestbookEntry } from "@/lib/supabase";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";
import { Sheet } from "../ui/Sheet";
import { toast } from "../ui/Toaster";
import { fieldClass, SetupNotice } from "./FormParts";

const NAME_MAX = 20;
const MESSAGE_MAX = 300;

function formatDate(iso: string) {
  const d = new Date(iso);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

/** 최근 편지 목록. 실패하면 null */
async function fetchEntries(): Promise<GuestbookEntry[] | null> {
  const supabase = getSupabase();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("guestbook")
    .select("id, name, message, created_at")
    .order("created_at", { ascending: false })
    .limit(200);
  return error ? null : data;
}

function Letters() {
  const [entries, setEntries] = useState<GuestbookEntry[] | null>(null);
  const [error, setError] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const apply = useCallback((result: GuestbookEntry[] | null) => {
    setError(result === null);
    if (result) setEntries(result);
  }, []);

  useEffect(() => {
    let cancelled = false;
    void fetchEntries().then((result) => {
      if (!cancelled) apply(result);
    });
    return () => {
      cancelled = true;
    };
  }, [apply]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const supabase = getSupabase();
    if (!supabase || sending) return;
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) {
      toast("이름과 축하 글을 모두 적어 주세요");
      return;
    }
    setSending(true);
    const { error: err } = await supabase.from("guestbook").insert({ name: trimmedName, message: trimmedMessage });
    setSending(false);
    if (err) {
      toast("전송하지 못했습니다. 잠시 후 다시 시도해 주세요.");
      return;
    }
    setName("");
    setMessage("");
    toast("축하 편지가 전해졌습니다");
    apply(await fetchEntries());
  };

  return (
    <div>
      {!hasSupabase && <SetupNotice what="방명록" />}

      <form onSubmit={submit} className="space-y-3">
        <fieldset disabled={!hasSupabase || sending} className="space-y-3 disabled:opacity-50">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={NAME_MAX}
            placeholder="이름"
            aria-label="이름"
            autoComplete="name"
            className={fieldClass}
          />
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={MESSAGE_MAX}
            rows={4}
            placeholder="축하의 마음을 남겨 주세요"
            aria-label="축하 글"
            className={`${fieldClass} resize-none`}
          />
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-ink-faint">
              {message.length} / {MESSAGE_MAX}
            </span>
            <button type="submit" className="bg-ink px-6 py-2.5 text-[13.5px] font-normal text-white">
              {sending ? "보내는 중…" : "편지 남기기"}
            </button>
          </div>
        </fieldset>
      </form>

      <div className="mt-8 border-t border-line pt-2">
        {!hasSupabase ? (
          <p className="py-8 text-center text-[13.5px] text-ink-faint">아직 편지를 받을 수 없습니다.</p>
        ) : error ? (
          <p className="py-8 text-center text-[13.5px] text-ink-faint">편지를 불러오지 못했습니다.</p>
        ) : entries === null ? (
          <p className="py-8 text-center text-[13.5px] text-ink-faint">편지를 불러오는 중…</p>
        ) : entries.length === 0 ? (
          <p className="py-8 text-center text-[13.5px] text-ink-faint">첫 번째 축하 편지를 남겨 주세요.</p>
        ) : (
          <ul className="divide-y divide-line">
            {entries.map((entry) => (
              <li key={entry.id} className="py-4">
                <p className="text-[14.5px] leading-[1.75] whitespace-pre-wrap">{entry.message}</p>
                <p className="mt-2 text-[12.5px] text-ink-faint">
                  <span className="font-normal text-ink-soft">{entry.name}</span> · {formatDate(entry.created_at)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/** 11. 방명록: 봉투를 누르면 편지 목록과 작성 폼이 열립니다. */
export function Guestbook() {
  const { guestbook } = invitation;
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <Section id="guestbook" title={guestbook.title} divider>
      <Reveal className="text-center">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="축하 편지 열기"
          className="group relative mx-auto mt-2 block aspect-[5/3] w-[76%] bg-[#e9e8e4] shadow-[0_14px_22px_-12px_rgba(0,0,0,0.4)] transition-transform duration-300 active:scale-[0.98]"
        >
          {/* 봉투 덮개 */}
          <span className="absolute inset-x-0 top-0 block h-[42%] bg-[#eeede9] shadow-[0_2px_3px_rgba(0,0,0,0.14)]" />
          <span className="absolute inset-x-0 top-[13%] block font-serif text-[13px] font-medium tracking-[0.22em]">
            {guestbook.envelopeTitle}
          </span>
          <span className="absolute inset-x-0 top-[26%] block font-serif text-[10.5px] text-ink-soft italic">
            {guestbook.envelopeSubtitle}
          </span>
          <span className="absolute inset-x-0 bottom-[8%] block font-serif text-[8.5px] tracking-[0.2em] text-ink-soft">
            {guestbook.envelopeFooter}
          </span>
        </button>
        <p className="mt-7 text-[12.5px] text-ink-faint">{guestbook.hint}</p>
      </Reveal>

      <Sheet open={open} onClose={close} title="축하 편지">
        <Letters />
      </Sheet>
    </Section>
  );
}
