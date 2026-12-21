import { invitation } from "@/config/invitation";
import { Accordion } from "../ui/Accordion";
import { Reveal } from "../ui/Reveal";
import { Lines, Section } from "../ui/Section";
import { CopyButton } from "./CopyButton";

/** 10. 마음 전하실 곳 */
export function Accounts() {
  const { accounts } = invitation;
  const groups = accounts.groups.filter((g) => g.accounts.length > 0);
  if (groups.length === 0) return null;

  return (
    <Section id="accounts" title={accounts.title} divider>
      <Reveal>
        <Lines lines={accounts.message} className="-mt-3 text-center text-[15px] leading-[1.8]" />
      </Reveal>
      <Reveal className="mt-12 space-y-4">
        {groups.map((group) => (
          <Accordion key={group.label} label={group.label} variant="box">
            <ul className="divide-y divide-line border-t border-line">
              {group.accounts.map((account) => (
                <li key={`${account.bank}-${account.number}`} className="flex items-center justify-between gap-3 py-3.5">
                  <div className="min-w-0 text-[13.5px] leading-[1.6]">
                    <p className="text-ink-faint">
                      {account.role} <span className="ml-1 font-normal text-ink">{account.holder}</span>
                    </p>
                    <p className="select-all">
                      {account.bank} {account.number}
                    </p>
                  </div>
                  <CopyButton
                    text={`${account.bank} ${account.number}`}
                    message="계좌번호가 복사되었습니다"
                    className="shrink-0 border border-ink/50 bg-paper px-3 py-1.5 text-[12.5px] font-normal"
                  >
                    복사
                  </CopyButton>
                </li>
              ))}
            </ul>
          </Accordion>
        ))}
      </Reveal>
    </Section>
  );
}
