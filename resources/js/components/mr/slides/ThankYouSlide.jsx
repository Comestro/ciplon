import { Link } from '@inertiajs/react';
import { ClipboardCheck, RotateCcw } from 'lucide-react';

export default function ThankYouSlide({ onRestart }) {
  return (
    <div className="relative w-full min-h-full flex-1 shrink-0 flex flex-col justify-between overflow-x-clip select-none bg-[#213358]">
      {/* Full-bleed 50/50 split */}
      <div className="grid grid-cols-1 sm:grid-cols-2 flex-1 w-full min-h-full">
        {/* =============================================================== */}
        {/* LEFT HALF — Deep Navy Blue (#213358)                            */}
        {/* =============================================================== */}
        <div className="relative flex flex-col items-center justify-between px-6 sm:px-8 lg:px-12 py-8 sm:py-9 lg:py-12 bg-[#213358] text-white overflow-x-clip">
          {/* Very subtle ambient glow behind ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[34%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 rounded-full opacity-20"
            style={{
              background:
                'radial-gradient(circle, rgba(160, 196, 255, 0.35) 0%, rgba(33, 51, 88, 0) 68%)',
            }}
          />

          {/* Top spacer for vertical balance */}
          <div className="hidden sm:block h-2 lg:h-4" aria-hidden="true" />

          {/* Center Stack: Circular 3-Segment Ring + Thank You Typography */}
          <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-md mx-auto my-auto space-y-5 sm:space-y-6 lg:space-y-7">
            {/* Circular 3-Segment White Arrow Ring + Hands Photo */}
            <div className="relative w-[240px] h-[240px] sm:w-[250px] sm:h-[250px] md:w-[280px] md:h-[280px] lg:w-[330px] lg:h-[330px] flex items-center justify-center shrink-0">
              {/* Crisp SVG 3-Segment Ring with Curved Labels */}
              <svg
                viewBox="0 0 360 360"
                className="absolute inset-0 w-full h-full drop-shadow-sm"
                role="img"
                aria-label="Dedication, Compassion, Innovation"
              >
                <defs>
                  {/* Top-Right arc for DEDICATION (clockwise) */}
                  <path
                    id="tyArcDedication"
                    d="M 180,44 A 136,136 0 0,1 304,132"
                  />
                  {/* Bottom-Right arc for COMPASSION (left-to-right upright along bottom) */}
                  <path
                    id="tyArcCompassion"
                    d="M 102,299 A 142,142 0 0,0 286,274"
                  />
                  {/* Left arc for INNOVATION (bottom-to-top clockwise) */}
                  <path
                    id="tyArcInnovation"
                    d="M 52,226 A 136,136 0 0,1 74,90"
                  />
                </defs>

                {/* Smooth White Circular Ring */}
                <circle
                  cx="180"
                  cy="180"
                  r="136"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="42"
                />

                {/* Subtle inner bevel ring line */}
                <circle
                  cx="180"
                  cy="180"
                  r="115"
                  fill="none"
                  stroke="rgba(33, 51, 88, 0.08)"
                  strokeWidth="1.5"
                />

                {/* Subtle outer rim ring */}
                <circle
                  cx="180"
                  cy="180"
                  r="157"
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.35)"
                  strokeWidth="1"
                />

                {/* 3 Subtle Light-Gray Chevron Dividers Between Segments */}
                {/* Divider 1: Top-Left (~10:30 o'clock, pointing clockwise up-right) */}
                <g transform="rotate(-48 180 180)">
                  <polyline
                    points="160,64 182,44 160,24"
                    fill="none"
                    stroke="#d5dbe5"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Divider 2: Right (~3:00 o'clock, pointing clockwise down) */}
                <g transform="rotate(92 180 180)">
                  <polyline
                    points="160,64 182,44 160,24"
                    fill="none"
                    stroke="#d5dbe5"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Divider 3: Bottom-Left (~7:00 o'clock, pointing clockwise up-left) */}
                <g transform="rotate(206 180 180)">
                  <polyline
                    points="160,64 182,44 160,24"
                    fill="none"
                    stroke="#d5dbe5"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Curved Segment Labels */}
                <text
                  fill="#1e2d4d"
                  fontSize="16"
                  fontWeight="800"
                  letterSpacing="2.2"
                  style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
                >
                  <textPath
                    href="#tyArcDedication"
                    startOffset="50%"
                    textAnchor="middle"
                  >
                    DEDICATION
                  </textPath>
                </text>

                <text
                  fill="#1e2d4d"
                  fontSize="16"
                  fontWeight="800"
                  letterSpacing="2.1"
                  style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
                >
                  <textPath
                    href="#tyArcCompassion"
                    startOffset="50%"
                    textAnchor="middle"
                  >
                    COMPASSION
                  </textPath>
                </text>

                <text
                  fill="#1e2d4d"
                  fontSize="16"
                  fontWeight="800"
                  letterSpacing="2.1"
                  style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
                >
                  <textPath
                    href="#tyArcInnovation"
                    startOffset="46%"
                    textAnchor="middle"
                  >
                    INNOVATION
                  </textPath>
                </text>
              </svg>

              {/* Inner Circular Caring Hands Photo */}
              <div className="relative w-[56%] h-[56%] rounded-full overflow-hidden bg-white ring-[10px] sm:ring-[12px] lg:ring-[14px] ring-[#213358] shadow-inner">
                <img
                  src="/images/thank_you_hands.jpg"
                  alt="Compassionate caring hands"
                  className="w-full h-full object-cover object-center scale-105"
                />
              </div>
            </div>

            {/* Thank You Headline Stack */}
            <div className="text-center space-y-1 sm:space-y-1.5">
              <h1 className="text-[32px] sm:text-[34px] md:text-[40px] lg:text-[48px] font-black uppercase tracking-[0.04em] text-white leading-none">
                THANK YOU
              </h1>
              <p className="text-[22px] sm:text-[24px] md:text-[28px] lg:text-[34px] font-light uppercase tracking-[0.14em] text-white/95 leading-tight">
                FOR
              </p>
              <p className="font-serif italic font-semibold text-[18px] sm:text-[18px] md:text-[21px] lg:text-[25px] text-white/95 tracking-wide pt-0.5">
                Sparing Your Valuable Time
              </p>
            </div>

            {/* Minimal Subtle Action Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <Link
                href="/mr/visits"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white/90 hover:text-white text-[11px] sm:text-xs font-medium tracking-wide transition-colors cursor-pointer"
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                <span>Log Visit</span>
              </Link>

              <button
                type="button"
                onClick={onRestart}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/20 bg-transparent hover:bg-white/12 text-white/75 hover:text-white text-[11px] sm:text-xs font-medium tracking-wide transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restart</span>
              </button>
            </div>
          </div>

          {/* Bottom Center: Pure White Ciplon Logo */}
          <div className="relative z-10 pt-6 sm:pt-4 flex items-center justify-center">
            <img
              src="/images/ciplon_logo.png"
              alt="Ciplon Pharma Pvt. Ltd."
              className="h-10 sm:h-11 lg:h-14 w-auto object-contain brightness-0 invert opacity-95"
            />
          </div>
        </div>

        {/* =============================================================== */}
        {/* RIGHT HALF — Bright Airy Sky-Blue / White Gradient              */}
        {/* =============================================================== */}
        <div
          className="relative flex flex-col justify-between min-h-[460px] sm:min-h-full overflow-x-clip overflow-y-clip"
          style={{
            background:
              'radial-gradient(circle at 46% 38%, #ffffff 0%, #f2faff 48%, #d2eefc 84%, #bde4fa 100%)',
          }}
        >
          {/* Subtle light-blue medical cross watermark behind top-left logo */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="pointer-events-none absolute top-0 left-10 sm:left-14 lg:left-20 w-24 sm:w-28 lg:w-36 h-auto opacity-30 z-0"
          >
            <path
              d="M42 0 H78 V38 H116 V74 H78 V112 H42 V74 H4 V38 H42 Z"
              fill="#b8e2f8"
            />
          </svg>

          {/* Subtle curved sky-blue arc accent at top-right */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 120"
            className="pointer-events-none absolute top-0 right-0 w-48 sm:w-64 lg:w-80 h-auto z-0 opacity-50"
          >
            <path
              d="M 0,0 C 90,42 210,72 360,54 L 360,0 Z"
              fill="#c2e7fa"
            />
            <path
              d="M 40,0 C 120,48 230,82 360,68"
              fill="none"
              stroke="#9ad4f5"
              strokeWidth="2"
            />
          </svg>

          {/* Subtle soft bokeh circles for airy lifestyle warmth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[30%] left-[7%] w-10 h-10 rounded-full bg-white/65 blur-[2px] z-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[38%] left-[12%] w-6 h-6 rounded-full bg-white/55 blur-[1px] z-0"
          />

          {/* Top-Left: Full-Color Ciplon Pharma Logo */}
          <div className="relative z-20 px-5 sm:px-7 lg:px-10 pt-5 sm:pt-6 lg:pt-8">
            <img
              src="/images/ciplon_logo.png"
              alt="Ciplon Pharma Pvt. Ltd."
              className="h-12 sm:h-14 md:h-16 lg:h-[76px] w-auto object-contain"
            />
          </div>

          {/* Main Smiling Indian Family Portrait */}
          <div className="relative z-10 flex-1 flex items-end justify-center px-3 sm:px-4 lg:px-6 -mt-6 sm:-mt-8 pb-20 sm:pb-24 lg:pb-28">
            <img
              src="/images/thank_you_family.jpg"
              alt="Smiling happy Indian family"
              className="w-full max-w-[390px] sm:max-w-[430px] md:max-w-[470px] lg:max-w-[540px] max-h-[62vh] object-contain object-bottom rounded-t-3xl mix-blend-multiply"
              style={{
                maskImage:
                  'radial-gradient(ellipse 88% 92% at 50% 48%, #000 72%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 88% 92% at 50% 48%, #000 72%, transparent 100%)',
              }}
            />
          </div>

          {/* Layered Sweeping Gold (#b89144) + Deep Navy (#213358) Wave Ribbons */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 420"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-[64%] sm:h-[68%] lg:h-[72%] z-20"
          >
            <defs>
              <linearGradient id="tyGoldWave" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9f7a32" />
                <stop offset="48%" stopColor="#c9a558" />
                <stop offset="100%" stopColor="#b0883c" />
              </linearGradient>
              <linearGradient id="tyWhiteCurve" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ebf7fe" />
                <stop offset="45%" stopColor="#f8fdff" />
                <stop offset="100%" stopColor="#eef9ff" />
              </linearGradient>
            </defs>

            {/* Primary Deep Navy Wave Sweeping Up Right Edge */}
            <path
              d="M 0,295 C 165,305 335,280 465,165 C 535,103 576,42 600,0 L 600,420 L 0,420 Z"
              fill="#213358"
            />

            {/* Subtle soft translucent wave accent above the gold line */}
            <path
              d="M 0,283 C 175,293 340,262 465,148 C 532,87 572,28 600,0 L 600,26 C 568,72 528,125 462,182 C 335,290 165,310 0,296 Z"
              fill="#ffffff"
              opacity="0.72"
            />

            {/* Metallic Gold Sweeping Ribbon */}
            <path
              d="M 48,292 C 210,294 378,258 498,136 C 550,82 582,30 600,0 L 600,26 C 578,66 544,116 492,166 C 370,278 205,302 48,292 Z"
              fill="url(#tyGoldWave)"
            />

            {/* Bottom-Right White-Tinted Curved Stage for Closing Tagline */}
            <path
              d="M 118,420 C 110,360 155,316 250,292 C 350,266 472,256 600,256 L 600,420 Z"
              fill="url(#tyWhiteCurve)"
            />

            {/* Delicate Diagonal Sheen Stripes inside White Stage */}
            <path
              d="M 122,420 C 160,362 230,330 330,312 L 420,420 Z"
              fill="#d9effa"
              opacity="0.45"
            />
            <path
              d="M 225,420 C 260,378 320,350 400,334 L 480,420 Z"
              fill="#ffffff"
              opacity="0.6"
            />
          </svg>

          {/* Bottom-Right Multi-Color Stylized Tagline */}
          <div className="absolute bottom-4 sm:bottom-5 lg:bottom-7 right-5 sm:right-7 lg:right-10 z-30 text-right select-none">
            <div className="inline-block text-left leading-[1.05]">
              {/* Line 1: Together for a Healthier, */}
              <div className="relative flex items-baseline gap-1.5 sm:gap-2">
                <span className="font-extrabold italic text-[26px] sm:text-[26px] md:text-[32px] lg:text-[40px] tracking-tight text-[#1c4a8a]">
                  Together
                </span>
                <span className="font-semibold italic text-[13px] sm:text-[13px] md:text-[15px] lg:text-[19px] text-[#1c3560]">
                  for a
                </span>
                <span className="relative font-extrabold italic text-[24px] sm:text-[24px] md:text-[30px] lg:text-[38px] tracking-tight text-[#198a50]">
                  Healthier,
                  {/* Subtle curved green accent above Healthier, */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 120 14"
                    className="pointer-events-none absolute -top-2 sm:-top-2.5 left-1 w-[88%] h-3"
                  >
                    <path
                      d="M 4,11 Q 56,1 114,8"
                      fill="none"
                      stroke="#60b85c"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </div>

              {/* Line 2: Happier Tomorrow. */}
              <div className="relative flex items-baseline gap-1.5 sm:gap-2 pl-2 sm:pl-3 -mt-0.5">
                <span className="font-extrabold italic text-[28px] sm:text-[28px] md:text-[34px] lg:text-[42px] tracking-tight text-[#e05136]">
                  Happier
                </span>
                <span className="relative font-extrabold italic text-[26px] sm:text-[26px] md:text-[32px] lg:text-[40px] tracking-tight text-[#1c3560]">
                  Tomorrow.
                  {/* Subtle curved green underline beneath Tomorrow. */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 150 14"
                    className="pointer-events-none absolute -bottom-1.5 sm:-bottom-2 left-0 w-full h-3"
                  >
                    <path
                      d="M 2,10 Q 74,0 146,9"
                      fill="none"
                      stroke="#2b9d5b"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
