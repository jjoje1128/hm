import type { Thing } from "@/data/things";

function Frame({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 640 360"
      className="h-auto w-full rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-sky-50 dark:border-slate-700 dark:from-slate-900 dark:to-slate-950"
      role="img"
      aria-label={title}
    >
      <defs>
        <marker
          id="arrow"
          markerWidth="8"
          markerHeight="8"
          refX="6"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L8,3 L0,6 Z" className="fill-teal-600 dark:fill-teal-400" />
        </marker>
      </defs>
      <text
        x="320"
        y="28"
        textAnchor="middle"
        className="fill-slate-700 text-[14px] font-semibold dark:fill-slate-200"
      >
        {title}
      </text>
      {children}
    </svg>
  );
}

function Callouts({
  captions,
  positions,
}: {
  captions: [string, string, string];
  positions: Array<{ x: number; y: number }>;
}) {
  return (
    <g>
      {captions.map((c, i) => {
        const p = positions[i];
        return (
          <g key={i}>
            <circle
              cx={p.x}
              cy={p.y}
              r="11"
              className="fill-teal-600 dark:fill-teal-500"
            />
            <text
              x={p.x}
              y={p.y + 4}
              textAnchor="middle"
              className="fill-white text-[11px] font-bold"
            >
              {i + 1}
            </text>
            <text
              x={p.x + 16}
              y={p.y + 4}
              className="fill-slate-700 text-[11px] dark:fill-slate-200"
            >
              {c.length > 22 ? `${c.slice(0, 22)}…` : c}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function Diagram({ thing }: { thing: Thing }) {
  const { figure, captions, name } = thing;

  switch (figure) {
    case "heat-pump":
      return (
        <Frame title={`${name} 구조 도해`}>
          <rect x="60" y="70" width="200" height="160" rx="12" className="fill-sky-100 stroke-sky-500 dark:fill-sky-950" strokeWidth="2" />
          <text x="160" y="155" textAnchor="middle" className="fill-sky-800 text-[13px] dark:fill-sky-200">실내 / 증발</text>
          <rect x="380" y="70" width="200" height="160" rx="12" className="fill-orange-100 stroke-orange-500 dark:fill-orange-950" strokeWidth="2" />
          <text x="480" y="155" textAnchor="middle" className="fill-orange-800 text-[13px] dark:fill-orange-200">실외 / 응축</text>
          <path d="M260 110 H380" className="stroke-orange-500" strokeWidth="3" markerEnd="url(#arrow)" />
          <path d="M380 190 H260" className="stroke-sky-500" strokeWidth="3" markerEnd="url(#arrow)" />
          <Callouts captions={captions} positions={[{ x: 90, y: 300 }, { x: 250, y: 300 }, { x: 430, y: 300 }]} />
        </Frame>
      );
    case "microwave":
      return (
        <Frame title={`${name} 구조 도해`}>
          <rect x="120" y="60" width="400" height="200" rx="16" className="fill-slate-200 stroke-slate-500 dark:fill-slate-800" strokeWidth="3" />
          <rect x="150" y="90" width="260" height="140" rx="8" className="fill-slate-800" />
          <rect x="430" y="100" width="60" height="120" rx="6" className="fill-slate-400" />
          <path d="M170 130 Q 220 100 280 130 T 390 130" fill="none" className="stroke-amber-300" strokeWidth="2" strokeDasharray="6 4" />
          <path d="M170 170 Q 220 140 280 170 T 390 170" fill="none" className="stroke-amber-300" strokeWidth="2" strokeDasharray="6 4" />
          <circle cx="230" cy="160" r="8" className="fill-sky-400" />
          <circle cx="300" cy="150" r="8" className="fill-sky-400" />
          <circle cx="340" cy="175" r="8" className="fill-sky-400" />
          <Callouts captions={captions} positions={[{ x: 80, y: 300 }, { x: 260, y: 300 }, { x: 440, y: 300 }]} />
        </Frame>
      );
    case "battery":
      return (
        <Frame title={`${name} 구조 도해`}>
          <rect x="100" y="80" width="440" height="160" rx="16" className="fill-slate-200 stroke-slate-500 dark:fill-slate-800" strokeWidth="3" />
          <rect x="120" y="100" width="120" height="120" rx="8" className="fill-slate-600" />
          <text x="180" y="165" textAnchor="middle" className="fill-white text-[12px]">음극</text>
          <rect x="400" y="100" width="120" height="120" rx="8" className="fill-teal-600" />
          <text x="460" y="165" textAnchor="middle" className="fill-white text-[12px]">양극</text>
          <rect x="300" y="110" width="20" height="100" rx="4" className="fill-amber-300" />
          <path d="M200 160 H400" className="stroke-lime-500" strokeWidth="3" strokeDasharray="8 6" markerEnd="url(#arrow)" />
          <Callouts captions={captions} positions={[{ x: 80, y: 300 }, { x: 260, y: 300 }, { x: 440, y: 300 }]} />
        </Frame>
      );
    case "transistor":
      return (
        <Frame title={`${name} 구조 도해`}>
          <rect x="80" y="180" width="480" height="60" rx="8" className="fill-slate-300 dark:fill-slate-700" />
          <rect x="120" y="140" width="90" height="60" rx="6" className="fill-sky-500" />
          <text x="165" y="175" textAnchor="middle" className="fill-white text-[12px]">소스</text>
          <rect x="430" y="140" width="90" height="60" rx="6" className="fill-teal-500" />
          <text x="475" y="175" textAnchor="middle" className="fill-white text-[12px]">드레인</text>
          <rect x="270" y="90" width="100" height="24" rx="4" className="fill-amber-400" />
          <text x="320" y="80" textAnchor="middle" className="fill-slate-700 text-[12px] dark:fill-slate-200">게이트</text>
          <rect x="230" y="155" width="180" height="12" rx="3" className="fill-lime-400" />
          <Callouts captions={captions} positions={[{ x: 90, y: 300 }, { x: 270, y: 300 }, { x: 450, y: 300 }]} />
        </Frame>
      );
    case "touch":
      return (
        <Frame title={`${name} 구조 도해`}>
          <rect x="140" y="70" width="360" height="180" rx="18" className="fill-slate-800 stroke-slate-500" strokeWidth="3" />
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={`v${i}`} x1={160 + i * 50} y1="90" x2={160 + i * 50} y2="230" className="stroke-teal-400/40" />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <line key={`h${i}`} x1="160" y1={100 + i * 30} x2="480" y2={100 + i * 30} className="stroke-sky-400/40" />
          ))}
          <circle cx="300" cy="150" r="22" className="fill-amber-300/40 stroke-amber-400" strokeWidth="2" />
          <Callouts captions={captions} positions={[{ x: 80, y: 300 }, { x: 260, y: 300 }, { x: 450, y: 300 }]} />
        </Frame>
      );
    case "wing":
      return (
        <Frame title={`${name} 구조 도해`}>
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M40 ${90 + i * 35} C 180 ${80 + i * 35}, 280 ${70 + i * 35}, 560 ${95 + i * 35}`} fill="none" className="stroke-sky-400" strokeWidth="2" strokeDasharray="8 6" />
          ))}
          <ellipse cx="300" cy="160" rx="120" ry="28" className="fill-slate-400 stroke-slate-600" strokeWidth="2" transform="rotate(-8 300 160)" />
          <line x1="300" y1="160" x2="300" y2="70" className="stroke-teal-600" strokeWidth="4" markerEnd="url(#arrow)" />
          <text x="320" y="100" className="fill-teal-700 text-[12px] font-semibold dark:fill-teal-300">양력</text>
          <Callouts captions={captions} positions={[{ x: 80, y: 300 }, { x: 260, y: 300 }, { x: 450, y: 300 }]} />
        </Frame>
      );
    case "rocket":
      return (
        <Frame title={`${name} 구조 도해`}>
          <path d="M320 50 L360 120 L360 220 L280 220 L280 120 Z" className="fill-slate-300 stroke-slate-600 dark:fill-slate-600" strokeWidth="2" />
          <rect x="290" y="130" width="60" height="50" className="fill-orange-300/80" />
          <text x="320" y="160" textAnchor="middle" className="fill-orange-900 text-[11px]">연소</text>
          <path d="M290 220 L320 300 L350 220 Z" className="fill-orange-500" />
          <path d="M300 300 L290 340" className="stroke-orange-400" strokeWidth="3" />
          <path d="M320 300 L320 345" className="stroke-amber-400" strokeWidth="3" />
          <path d="M340 300 L350 340" className="stroke-orange-400" strokeWidth="3" />
          <line x1="320" y1="100" x2="320" y2="40" className="stroke-teal-600" strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="340" y="55" className="fill-teal-700 text-[12px] dark:fill-teal-300">추력</text>
          <Callouts captions={captions} positions={[{ x: 70, y: 290 }, { x: 250, y: 290 }, { x: 430, y: 290 }]} />
        </Frame>
      );
    case "satellite":
      return (
        <Frame title={`${name} 구조 도해`}>
          <circle cx="320" cy="200" r="55" className="fill-sky-600" />
          <text x="320" y="205" textAnchor="middle" className="fill-white text-[12px]">지구</text>
          <ellipse cx="320" cy="200" rx="220" ry="90" fill="none" className="stroke-teal-500" strokeWidth="2" strokeDasharray="6 5" />
          <rect x="480" y="140" width="40" height="28" rx="4" className="fill-slate-400" />
          <rect x="455" y="148" width="25" height="12" className="fill-sky-300" />
          <rect x="520" y="148" width="25" height="12" className="fill-sky-300" />
          <Callouts captions={captions} positions={[{ x: 70, y: 310 }, { x: 250, y: 310 }, { x: 430, y: 310 }]} />
        </Frame>
      );
    case "firearm":
      return (
        <Frame title={`${name} — 압력과 운동 (교육용 도해)`}>
          <rect x="80" y="130" width="420" height="36" rx="6" className="fill-slate-400 dark:fill-slate-600" />
          <rect x="80" y="130" width="70" height="36" rx="6" className="fill-orange-400" />
          <text x="115" y="153" textAnchor="middle" className="fill-orange-950 text-[10px]">약실</text>
          <circle cx="200" cy="148" r="10" className="fill-slate-700" />
          <text x="200" y="120" textAnchor="middle" className="fill-slate-600 text-[11px] dark:fill-slate-300">탄자</text>
          <path d="M220 148 H480" className="stroke-teal-600" strokeWidth="3" markerEnd="url(#arrow)" strokeDasharray="6 4" />
          <text x="350" y="130" className="fill-teal-700 text-[11px] dark:fill-teal-300">고압 가스 →</text>
          <text x="320" y="210" textAnchor="middle" className="fill-slate-500 text-[11px] dark:fill-slate-400">
            밀폐 공간의 압력 상승이 물체를 가속하는 물리 예시
          </text>
          <Callouts captions={captions} positions={[{ x: 70, y: 300 }, { x: 250, y: 300 }, { x: 430, y: 300 }]} />
        </Frame>
      );
    case "power-strip":
      return (
        <Frame title={`${name} 구조 도해`}>
          <rect x="80" y="100" width="480" height="100" rx="16" className="fill-slate-200 stroke-slate-500 dark:fill-slate-800" strokeWidth="2" />
          <rect x="40" y="130" width="50" height="40" rx="6" className="fill-slate-500" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={140 + i * 90} y="125" width="50" height="50" rx="6" className="fill-slate-700 stroke-teal-400" strokeWidth="2" />
          ))}
          <path d="M90 150 H140" className="stroke-amber-500" strokeWidth="3" />
          <Callouts captions={captions} positions={[{ x: 70, y: 280 }, { x: 250, y: 280 }, { x: 430, y: 280 }]} />
        </Frame>
      );
    case "engine":
      return (
        <Frame title={`${name} 구조 도해`}>
          <rect x="200" y="70" width="240" height="180" rx="10" className="fill-slate-300 stroke-slate-600 dark:fill-slate-700" strokeWidth="2" />
          <rect x="250" y="100" width="140" height="90" rx="6" className="fill-slate-500" />
          <rect x="290" y="110" width="60" height="50" className="fill-orange-400/80" />
          <line x1="320" y1="160" x2="320" y2="230" className="stroke-slate-700" strokeWidth="6" />
          <circle cx="320" cy="250" r="28" className="fill-teal-500/40 stroke-teal-600" strokeWidth="3" />
          <Callouts captions={captions} positions={[{ x: 70, y: 310 }, { x: 250, y: 310 }, { x: 430, y: 310 }]} />
        </Frame>
      );
    case "solar":
      return (
        <Frame title={`${name} 구조 도해`}>
          <circle cx="90" cy="80" r="28" className="fill-amber-300" />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <rect key={`${r}-${c}`} x={180 + c * 70} y={90 + r * 40} width="60" height="32" rx="3" className="fill-blue-700/70 stroke-sky-300" strokeWidth="1" />
            )),
          )}
          <Callouts captions={captions} positions={[{ x: 70, y: 300 }, { x: 250, y: 300 }, { x: 430, y: 300 }]} />
        </Frame>
      );
    case "wind":
      return (
        <Frame title={`${name} 구조 도해`}>
          <rect x="300" y="160" width="16" height="140" className="fill-slate-500" />
          <ellipse cx="308" cy="100" rx="18" ry="70" className="fill-teal-500/80" transform="rotate(0 308 120)" />
          <ellipse cx="308" cy="100" rx="18" ry="70" className="fill-teal-500/60" transform="rotate(120 308 120)" />
          <ellipse cx="308" cy="100" rx="18" ry="70" className="fill-teal-500/60" transform="rotate(240 308 120)" />
          <path d="M40 120 C120 100 180 140 250 120" fill="none" className="stroke-sky-400" strokeWidth="2" strokeDasharray="6 4" />
          <Callouts captions={captions} positions={[{ x: 70, y: 300 }, { x: 250, y: 300 }, { x: 430, y: 300 }]} />
        </Frame>
      );
    case "radio":
      return (
        <Frame title={`${name} 구조 도해`}>
          <rect x="260" y="180" width="120" height="70" rx="10" className="fill-slate-400 dark:fill-slate-600" />
          <line x1="320" y1="180" x2="320" y2="90" className="stroke-slate-600" strokeWidth="4" />
          <circle cx="320" cy="80" r="10" className="fill-teal-500" />
          {[1, 2, 3].map((i) => (
            <path key={i} d={`M ${320 - 40 * i} ${90 - 10 * i} A ${50 * i} ${30 * i} 0 0 1 ${320 + 40 * i} ${90 - 10 * i}`} fill="none" className="stroke-teal-500" strokeWidth="2" opacity={0.4 + i * 0.15} />
          ))}
          <Callouts captions={captions} positions={[{ x: 70, y: 300 }, { x: 250, y: 300 }, { x: 430, y: 300 }]} />
        </Frame>
      );
    case "photosynthesis":
      return (
        <Frame title={`${name} 원리 도해`}>
          <circle cx="90" cy="80" r="26" className="fill-amber-300" />
          <ellipse cx="320" cy="170" rx="90" ry="50" className="fill-emerald-400/80 stroke-emerald-700" strokeWidth="2" />
          <text x="320" y="175" textAnchor="middle" className="fill-emerald-950 text-[12px] font-semibold">엽록체</text>
          <path d="M120 90 L230 150" className="stroke-amber-500" strokeWidth="3" markerEnd="url(#arrow)" />
          <text x="140" y="130" className="fill-slate-600 text-[11px] dark:fill-slate-300">빛</text>
          <path d="M200 230 L260 190" className="stroke-sky-500" strokeWidth="2" markerEnd="url(#arrow)" />
          <text x="175" y="250" className="fill-sky-700 text-[11px]">CO₂·물</text>
          <path d="M380 150 L480 100" className="stroke-teal-600" strokeWidth="2" markerEnd="url(#arrow)" />
          <text x="430" y="90" className="fill-teal-700 text-[11px]">당·산소</text>
          <Callouts captions={captions} positions={[{ x: 70, y: 300 }, { x: 250, y: 300 }, { x: 430, y: 300 }]} />
        </Frame>
      );
    case "earthquake":
      return (
        <Frame title={`${name} 원리 도해`}>
          <rect x="40" y="200" width="560" height="40" className="fill-amber-200 dark:fill-amber-900" />
          <path d="M40 200 L200 120 L360 200 L520 90 L600 200" fill="none" className="stroke-slate-600" strokeWidth="4" />
          <line x1="300" y1="200" x2="340" y2="140" className="stroke-rose-500" strokeWidth="4" />
          <circle cx="320" cy="170" r="10" className="fill-rose-600" />
          <text x="335" y="165" className="fill-rose-700 text-[11px] font-semibold dark:fill-rose-300">진원</text>
          {[1, 2, 3].map((i) => (
            <circle key={i} cx="320" cy="170" r={20 + i * 28} fill="none" className="stroke-rose-400/50" strokeWidth="2" />
          ))}
          <Callouts captions={captions} positions={[{ x: 70, y: 300 }, { x: 250, y: 300 }, { x: 430, y: 300 }]} />
        </Frame>
      );
    case "volcano":
      return (
        <Frame title={`${name} 원리 도해`}>
          <path d="M120 260 L280 80 L440 260 Z" className="fill-stone-400 stroke-stone-600" strokeWidth="2" />
          <ellipse cx="280" cy="250" rx="50" ry="20" className="fill-orange-500/80" />
          <path d="M260 250 L270 120 L290 120 L300 250" className="fill-orange-400/70" />
          <circle cx="280" cy="70" r="18" className="fill-orange-500" />
          <path d="M260 50 Q280 20 300 50" fill="none" className="stroke-slate-500" strokeWidth="3" />
          <Callouts captions={captions} positions={[{ x: 70, y: 310 }, { x: 250, y: 310 }, { x: 430, y: 310 }]} />
        </Frame>
      );
    case "watercycle":
      return (
        <Frame title={`${name} 원리 도해`}>
          <ellipse cx="160" cy="230" rx="100" ry="40" className="fill-sky-400/70" />
          <text x="160" y="235" textAnchor="middle" className="fill-sky-950 text-[11px]">바다</text>
          <path d="M160 190 C180 120 260 90 320 100" fill="none" className="stroke-sky-500" strokeWidth="3" markerEnd="url(#arrow)" />
          <ellipse cx="380" cy="90" rx="70" ry="28" className="fill-slate-300 dark:fill-slate-600" />
          <text x="380" y="95" textAnchor="middle" className="fill-slate-700 text-[11px] dark:fill-slate-200">구름</text>
          <path d="M400 120 L420 180" className="stroke-sky-600" strokeWidth="2" markerEnd="url(#arrow)" />
          <path d="M420 200 C360 220 280 230 220 230" fill="none" className="stroke-teal-600" strokeWidth="3" markerEnd="url(#arrow)" />
          <Callouts captions={captions} positions={[{ x: 70, y: 300 }, { x: 250, y: 300 }, { x: 430, y: 300 }]} />
        </Frame>
      );
    case "atom":
      return (
        <Frame title={`${name} 원리 도해`}>
          <circle cx="320" cy="160" r="22" className="fill-rose-500" />
          <text x="320" y="165" textAnchor="middle" className="fill-white text-[10px] font-bold">핵</text>
          <ellipse cx="320" cy="160" rx="120" ry="50" fill="none" className="stroke-sky-500" strokeWidth="2" />
          <ellipse cx="320" cy="160" rx="80" ry="100" fill="none" className="stroke-teal-500" strokeWidth="2" transform="rotate(40 320 160)" />
          <circle cx="440" cy="160" r="8" className="fill-sky-400" />
          <circle cx="280" cy="70" r="8" className="fill-teal-400" />
          <Callouts captions={captions} positions={[{ x: 70, y: 300 }, { x: 250, y: 300 }, { x: 430, y: 300 }]} />
        </Frame>
      );
    case "dna":
      return (
        <Frame title={`${name} 원리 도해`}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <circle cx={200 + i * 40} cy={100 + (i % 2) * 40} r="10" className="fill-teal-500" />
              <circle cx={200 + i * 40} cy={220 - (i % 2) * 40} r="10" className="fill-amber-500" />
              <line x1={200 + i * 40} y1={100 + (i % 2) * 40} x2={200 + i * 40} y2={220 - (i % 2) * 40} className="stroke-slate-400" strokeWidth="2" />
            </g>
          ))}
          <path d="M190 100 C260 40 360 40 450 100" fill="none" className="stroke-teal-600" strokeWidth="3" />
          <path d="M190 220 C260 280 360 280 450 220" fill="none" className="stroke-amber-600" strokeWidth="3" />
          <Callouts captions={captions} positions={[{ x: 70, y: 310 }, { x: 250, y: 310 }, { x: 430, y: 310 }]} />
        </Frame>
      );
    case "plates":
      return (
        <Frame title={`${name} 원리 도해`}>
          <rect x="60" y="140" width="200" height="70" rx="8" className="fill-amber-200 stroke-amber-700 dark:fill-amber-900" strokeWidth="2" />
          <rect x="280" y="130" width="200" height="70" rx="8" className="fill-orange-200 stroke-orange-700 dark:fill-orange-900" strokeWidth="2" />
          <path d="M250 175 H290" className="stroke-rose-500" strokeWidth="3" markerEnd="url(#arrow)" />
          <path d="M160 240 C200 280 360 280 420 240" fill="none" className="stroke-stone-500" strokeWidth="3" strokeDasharray="6 4" />
          <text x="320" y="270" textAnchor="middle" className="fill-stone-600 text-[11px] dark:fill-stone-300">맨틀 대류</text>
          <Callouts captions={captions} positions={[{ x: 70, y: 310 }, { x: 250, y: 310 }, { x: 430, y: 310 }]} />
        </Frame>
      );
    case "greenhouse":
      return (
        <Frame title={`${name} 원리 도해`}>
          <circle cx="100" cy="80" r="24" className="fill-amber-300" />
          <rect x="180" y="200" width="320" height="40" className="fill-emerald-600/70" />
          <path d="M130 100 L300 200" className="stroke-amber-500" strokeWidth="3" markerEnd="url(#arrow)" />
          <path d="M340 200 L340 120" className="stroke-orange-500" strokeWidth="3" markerEnd="url(#arrow)" />
          <path d="M360 130 C400 90 480 90 520 130" fill="none" className="stroke-rose-400" strokeWidth="3" />
          <path d="M400 140 L380 190" className="stroke-rose-500" strokeWidth="2" markerEnd="url(#arrow)" />
          <Callouts captions={captions} positions={[{ x: 70, y: 300 }, { x: 250, y: 300 }, { x: 430, y: 300 }]} />
        </Frame>
      );
    case "respiration":
    case "membrane":
    case "enzyme":
    case "circulation":
    case "neuron":
    case "digestion":
    case "foodchain":
    case "osmosis":
    case "bond":
    case "acidbase":
    case "redox":
    case "water":
    case "dissolve":
    case "combustion":
    case "catalyst":
    case "electrolysis":
    case "polymer":
    case "tsunami":
    case "seasons":
    case "tide":
    case "rockcycle":
    case "atmosphere":
    case "front":
    case "geomagnetic":
      return (
        <Frame title={`${name} 원리 도해`}>
          <rect x="100" y="70" width="440" height="170" rx="20" className="fill-white/80 stroke-teal-500 dark:fill-slate-800" strokeWidth="2" />
          <circle cx="200" cy="155" r="40" className="fill-teal-100 stroke-teal-600 dark:fill-teal-950" strokeWidth="2" />
          <text x="200" y="160" textAnchor="middle" className="fill-teal-800 text-[13px] font-bold dark:fill-teal-200">1</text>
          <circle cx="320" cy="155" r="40" className="fill-sky-100 stroke-sky-600 dark:fill-sky-950" strokeWidth="2" />
          <text x="320" y="160" textAnchor="middle" className="fill-sky-800 text-[13px] font-bold dark:fill-sky-200">2</text>
          <circle cx="440" cy="155" r="40" className="fill-amber-100 stroke-amber-600 dark:fill-amber-950" strokeWidth="2" />
          <text x="440" y="160" textAnchor="middle" className="fill-amber-800 text-[13px] font-bold dark:fill-amber-200">3</text>
          <path d="M240 155 H280" className="stroke-slate-400" strokeWidth="2" markerEnd="url(#arrow)" />
          <path d="M360 155 H400" className="stroke-slate-400" strokeWidth="2" markerEnd="url(#arrow)" />
          <Callouts captions={captions} positions={[{ x: 70, y: 300 }, { x: 250, y: 300 }, { x: 430, y: 300 }]} />
        </Frame>
      );
    default:
      return (
        <Frame title={`${name} 원리 도해`}>
          <rect x="120" y="70" width="400" height="170" rx="20" className="fill-white/80 stroke-teal-500 dark:fill-slate-800" strokeWidth="2" />
          <circle cx="220" cy="155" r="36" className="fill-teal-100 stroke-teal-600 dark:fill-teal-950" strokeWidth="2" />
          <text x="220" y="160" textAnchor="middle" className="fill-teal-800 text-[12px] font-bold dark:fill-teal-200">1</text>
          <circle cx="320" cy="155" r="36" className="fill-sky-100 stroke-sky-600 dark:fill-sky-950" strokeWidth="2" />
          <text x="320" y="160" textAnchor="middle" className="fill-sky-800 text-[12px] font-bold dark:fill-sky-200">2</text>
          <circle cx="420" cy="155" r="36" className="fill-amber-100 stroke-amber-600 dark:fill-amber-950" strokeWidth="2" />
          <text x="420" y="160" textAnchor="middle" className="fill-amber-800 text-[12px] font-bold dark:fill-amber-200">3</text>
          <path d="M256 155 H284" className="stroke-slate-400" strokeWidth="2" markerEnd="url(#arrow)" />
          <path d="M356 155 H384" className="stroke-slate-400" strokeWidth="2" markerEnd="url(#arrow)" />
          <Callouts captions={captions} positions={[{ x: 70, y: 300 }, { x: 250, y: 300 }, { x: 430, y: 300 }]} />
        </Frame>
      );
  }
}

export default function PrincipleFigure({ thing }: { thing: Thing }) {
  return (
    <figure className="space-y-3">
      <Diagram thing={thing} />
      <figcaption className="grid gap-2 sm:grid-cols-3">
        {thing.captions.map((c, i) => (
          <p
            key={i}
            className="rounded-xl border border-slate-200/80 bg-white/70 px-3 py-2 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300"
          >
            <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-teal-600 text-xs font-bold text-white">
              {i + 1}
            </span>
            {c}
          </p>
        ))}
      </figcaption>
    </figure>
  );
}
