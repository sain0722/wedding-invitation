"use client";

import { useCallback, useState } from "react";
import { invitation } from "@/config/invitation";
import type { Person } from "@/config/types";
import { Sheet } from "../ui/Sheet";

interface Contact {
  role: string;
  name: string;
  phone: string;
}

function contactsOf(person: Person, label: string): Contact[] {
  const list: Contact[] = [];
  if (person.phone) list.push({ role: label, name: person.name, phone: person.phone });
  if (person.father?.phone && !person.father.deceased)
    list.push({ role: `${label} 아버지`, name: person.father.name, phone: person.father.phone });
  if (person.mother?.phone && !person.mother.deceased)
    list.push({ role: `${label} 어머니`, name: person.mother.name, phone: person.mother.phone });
  return list;
}

const digits = (phone: string) => phone.replace(/[^\d+]/g, "");

function ContactList({ title, contacts }: { title: string; contacts: Contact[] }) {
  if (contacts.length === 0) return null;
  return (
    <div>
      <p className="mb-1 font-serif text-[13px] tracking-[0.2em] text-ink-faint uppercase">{title}</p>
      <ul>
        {contacts.map((c) => (
          <li key={c.role} className="flex items-center justify-between border-b border-line py-3">
            <span className="text-[14.5px]">
              <span className="mr-2 text-[12.5px] text-ink-faint">{c.role}</span>
              <span className="font-normal">{c.name}</span>
            </span>
            <span className="flex gap-2">
              <a
                href={`tel:${digits(c.phone)}`}
                aria-label={`${c.role} ${c.name}에게 전화`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line"
              >
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.1">
                  <path d="M3.2 2.2h2.3l1.1 2.9-1.4 1a7.3 7.3 0 0 0 4.7 4.7l1-1.4 2.9 1.1v2.3c0 .6-.5 1-1.1 1C7 13.5 2.5 9 2.2 3.3c0-.6.4-1.1 1-1.1Z" />
                </svg>
              </a>
              <a
                href={`sms:${digits(c.phone)}`}
                aria-label={`${c.role} ${c.name}에게 문자`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line"
              >
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.1">
                  <rect x="1.8" y="3.3" width="12.4" height="9.4" rx="1" />
                  <path d="m2.2 4 5.8 4.6L13.8 4" />
                </svg>
              </a>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 연락하기: 누르면 전화·문자 목록이 열립니다. */
export function ContactButton() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const { greeting, couple, groom, bride } = invitation;
  const groomContacts = contactsOf(groom, "신랑");
  const brideContacts = contactsOf(bride, "신부");
  if (groomContacts.length + brideContacts.length === 0) return null;

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="mx-auto mt-6 flex flex-col items-center gap-2 text-[14.5px] font-normal">
        <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.1">
          <path d="M3.2 2.2h2.3l1.1 2.9-1.4 1a7.3 7.3 0 0 0 4.7 4.7l1-1.4 2.9 1.1v2.3c0 .6-.5 1-1.1 1C7 13.5 2.5 9 2.2 3.3c0-.6.4-1.1 1-1.1Z" />
        </svg>
        <span className="border-b border-ink pb-0.5">{greeting.contactLabel}</span>
      </button>
      <Sheet open={open} onClose={close} title={greeting.contactLabel}>
        <div className="space-y-7">
          <ContactList title={couple.groomLabel} contacts={groomContacts} />
          <ContactList title={couple.brideLabel} contacts={brideContacts} />
        </div>
      </Sheet>
    </>
  );
}
