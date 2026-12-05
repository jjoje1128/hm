// 화면에 고정된 배경 일러스트. position: fixed라 스크롤해도 그대로 있고, iOS에서도 동작합니다.
export default function BackgroundArt() {
  return (
    <div aria-hidden className="bg-art pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* 원자 */}
        <g transform="translate(150 150)">
          <ellipse rx="70" ry="26" />
          <ellipse rx="70" ry="26" transform="rotate(60)" />
          <ellipse rx="70" ry="26" transform="rotate(-60)" />
          <circle r="8" fill="currentColor" />
        </g>
        {/* 고리 행성과 별 */}
        <g transform="translate(1270 140)">
          <circle r="44" />
          <ellipse rx="86" ry="18" transform="rotate(-18)" />
          <path d="M-120 70l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" />
          <path d="M80 -70l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" />
        </g>
        {/* 전구 */}
        <g transform="translate(1300 470)">
          <path d="M-30 10a40 40 0 1 1 60 0c-10 10-12 18-12 28h-36c0-10-2-18-12-28z" />
          <path d="M-16 52h32M-12 64h24" />
          <path d="M-8 30l8-22 8 22" />
          <path d="M-70 -40l-18-10M70 -40l18-10M0 -70v-20" />
        </g>
        {/* 비커 */}
        <g transform="translate(120 560)">
          <path d="M-20 -70v50l-40 70a10 10 0 0 0 9 15h102a10 10 0 0 0 9-15l-40-70v-50" />
          <path d="M-30 -70h60" />
          <path d="M-42 30h84" />
          <circle cx="-10" cy="45" r="5" />
          <circle cx="14" cy="38" r="3" />
          <circle cx="0" cy="-95" r="6" />
          <circle cx="14" cy="-118" r="4" />
        </g>
        {/* 톱니바퀴 */}
        <g transform="translate(420 800)">
          <circle r="34" />
          <circle r="12" />
          <path d="M0 -50v14M0 50v-14M-50 0h14M50 0h-14M-35 -35l10 10M35 35l-10-10M-35 35l10-10M35 -35l-10 10" strokeWidth="9" />
        </g>
        {/* 자석과 자기력선 */}
        <g transform="translate(1080 770)">
          <path d="M-40 -40v40a40 40 0 0 0 80 0v-40h-22v40a18 18 0 0 1-36 0v-40z" />
          <path d="M-40 -28h22M18 -28h22" />
          <path d="M-60 -50c-40-40 160-40 120 0" strokeDasharray="4 8" />
        </g>
        {/* 사인파 */}
        <path d="M560 70c30-40 60-40 90 0s60 40 90 0 60-40 90 0" />
        {/* DNA */}
        <g transform="translate(760 820)">
          <path d="M-120 0c30-40 60-40 90 0s60 40 90 0 60-40 90 0" />
          <path d="M-120 0c30 40 60 40 90 0s60-40 90 0 60 40 90 0" />
          <path d="M-97 -22v44M-52 -22v44M-7 -22v44M38 -22v44M83 -22v44" strokeDasharray="3 6" />
        </g>
        {/* 종이비행기 */}
        <g transform="translate(980 260) rotate(-12)">
          <path d="M-50 0l100-40-30 80-20-30z" />
          <path d="M50 -40l-50 50" />
          <path d="M-70 30c-40 10-60 30-90 20" strokeDasharray="4 10" />
        </g>
        {/* 프리즘 */}
        <g transform="translate(330 330)">
          <path d="M0 -46l46 80h-92z" />
          <path d="M-110 10l90 2" />
          <path d="M22 4l90 -24M24 10l90 -6M26 16l90 14" />
        </g>
      </svg>
    </div>
  );
}
