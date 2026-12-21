import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** 섹션 공통 틀: 여백 + 영문 필기체 제목 */
export function Section({
  id,
  title,
  children,
  divider = false,
  className = "",
}: {
  id: string;
  title?: string;
  children: ReactNode;
  /** 위쪽에 가는 구분선 */
  divider?: boolean;
  className?: string;
}) {
  return (
    <section id={id} className={`px-8 ${className}`}>
      {divider && <div className="h-px bg-line" />}
      <div className="py-20">
        {title && (
          <Reveal>
            <h2 className="mb-10 text-center font-script text-[40px] leading-[1.2]">{title}</h2>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}

/** 여러 줄 문구 */
export function Lines({ lines, className = "" }: { lines: string[]; className?: string }) {
  return (
    <p className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block">
          {line}
        </span>
      ))}
    </p>
  );
}
