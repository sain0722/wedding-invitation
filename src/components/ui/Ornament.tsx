/**
 * 장식: 이 프로젝트를 위해 코드로 직접 그린 잎사귀 가지 문양입니다.
 * (외부 이미지·상용 템플릿 자산을 쓰지 않습니다.)
 */

type Point = [number, number];
type Curve = [Point, Point, Point, Point];

const r1 = (n: number) => Math.round(n * 10) / 10;

function pointAt([p0, p1, p2, p3]: Curve, t: number): { x: number; y: number; angle: number } {
  const u = 1 - t;
  const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
  const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
  const dx = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
  const dy = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
  return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
}

function curvePath([p0, p1, p2, p3]: Curve): string {
  return `M${p0[0]} ${p0[1]}C${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]} ${p3[0]} ${p3[1]}`;
}

/** 줄기(곡선)를 따라 잎을 번갈아 배치합니다. 줄기는 가운데에서 바깥으로 그립니다. */
function Branch({ curve, count, from, to }: { curve: Curve; count: number; from: number; to: number }) {
  const leaves = Array.from({ length: count }, (_, i) => {
    const k = count === 1 ? 0 : i / (count - 1);
    const t = 0.1 + k * 0.9;
    const { x, y, angle } = pointAt(curve, t);
    const length = from + (to - from) * k;
    const width = length * 0.3;
    const side = i % 2 === 0 ? -1 : 1;
    const d = `M0 0Q${r1(length * 0.45)} ${r1(-width)} ${r1(length)} 0Q${r1(length * 0.45)} ${r1(width)} 0 0Z`;
    return <path key={i} d={d} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(angle + side * 42)})`} />;
  });
  const tip = pointAt(curve, 1);
  return (
    <g>
      <path d={curvePath(curve)} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      {leaves}
      <circle cx={r1(tip.x)} cy={r1(tip.y)} r="2" />
    </g>
  );
}

function EmbossFilter({ id }: { id: string }) {
  return (
    <filter id={id} x="-10%" y="-10%" width="120%" height="130%">
      <feDropShadow dx="0.8" dy="1.6" stdDeviation="1.1" floodColor="#000" floodOpacity="0.2" />
      <feDropShadow dx="-0.7" dy="-0.9" stdDeviation="0.5" floodColor="#fff" floodOpacity="1" />
    </filter>
  );
}

/** 가로 띠 장식 (인트로 상단, 마무리 하단) */
export function Garland({ flip = false, className = "" }: { flip?: boolean; className?: string }) {
  const curve: Curve = [
    [176, 44],
    [132, 62],
    [84, 52],
    [30, 20],
  ];
  const inner: Curve = [
    [180, 30],
    [150, 28],
    [128, 18],
    [108, 6],
  ];
  const half = (
    <>
      <Branch curve={curve} count={13} from={21} to={10} />
      <Branch curve={inner} count={6} from={13} to={8} />
    </>
  );
  return (
    <svg
      viewBox="0 0 390 78"
      aria-hidden
      className={`block w-full text-[#fbfbf9] ${className}`}
      style={flip ? { transform: "scaleY(-1)" } : undefined}
      fill="currentColor"
    >
      <defs>
        <EmbossFilter id="garland-emboss" />
      </defs>
      <g filter="url(#garland-emboss)">
        {half}
        <g transform="translate(390 0) scale(-1 1)">{half}</g>
        <circle cx="195" cy="40" r="7.5" />
        <circle cx="195" cy="40" r="12.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </g>
    </svg>
  );
}

/** 작은 가지 장식 (인사말 제목 아래) */
export function Sprig({ className = "" }: { className?: string }) {
  const curve: Curve = [
    [40, 26],
    [32, 22],
    [18, 16],
    [4, 6],
  ];
  return (
    <svg viewBox="0 0 80 32" aria-hidden className={`mx-auto block text-[#c9c8c3] ${className}`} fill="currentColor">
      <Branch curve={curve} count={6} from={9} to={5} />
      <g transform="translate(80 0) scale(-1 1)">
        <Branch curve={curve} count={6} from={9} to={5} />
      </g>
    </svg>
  );
}

/** 봉투 덮개: 종이 덮개 + 가장자리 잎사귀 가지 + 가운데 이니셜 인장 */
export function EnvelopeFlap({ initials }: { initials: string }) {
  // 덮개 오른쪽 절반의 아래 가장자리
  const edge = "M0 0H390V252C332 272 252 438 195 468C138 438 58 272 0 252Z";
  const stem: Curve = [
    [213, 420],
    [256, 384],
    [318, 262],
    [370, 236],
  ];
  const half = <Branch curve={stem} count={15} from={22} to={10} />;
  return (
    <svg
      viewBox="0 0 390 480"
      aria-hidden
      className="block w-full overflow-visible text-[#fbfbf9]"
      style={{ filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.16))" }}
    >
      <defs>
        <EmbossFilter id="flap-emboss" />
        <filter id="flap-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" seed="11" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.07 0" />
        </filter>
        <clipPath id="flap-clip">
          <path d={edge} />
        </clipPath>
      </defs>
      <path d={edge} fill="#f3f3f1" />
      <rect width="390" height="480" filter="url(#flap-grain)" clipPath="url(#flap-clip)" />
      <g filter="url(#flap-emboss)" fill="currentColor">
        {half}
        <g transform="translate(390 0) scale(-1 1)">{half}</g>
        <circle cx="195" cy="416" r="24" />
      </g>
      <circle cx="195" cy="416" r="19" fill="none" stroke="#dcdbd6" strokeWidth="0.8" />
      <text
        x="195"
        y="421"
        textAnchor="middle"
        fontSize="13"
        letterSpacing="1.5"
        fill="#a3a29d"
        style={{ fontFamily: "var(--font-en-serif), serif" }}
      >
        {initials}
      </text>
    </svg>
  );
}
