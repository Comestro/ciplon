const SECTIONS_TOP = [
  {
    title: 'LYCOPENE',
    bullets: [
      { text: 'Powerful quencher of singlet oxygen, primary cause of skin aging' },
      { text: 'Improves appetite, promotes growth' },
      { text: 'Helps to fight physical & mental stress' },
      { text: 'Supports general health conditions during convalescence' },
    ],
  },
  {
    title: 'MULTIVITAMINS',
    bullets: [
      { text: 'Repair and strengthen muscle tissue to helps with greater mobility' },
      { text: 'Safe and easy way to reduce symptoms of chronic fatigue syndrome', sup: '1' },
      { text: 'Improves quality of life in patients with chronic fatigue', sup: '1' },
    ],
  },
];

const SECTIONS_BOTTOM = [
  {
    title: 'MINERALS',
    bullets: [
      { text: 'Supports the function and structure of the cells' },
      { text: 'Causes the activation of enzymes' },
    ],
  },
  {
    title: 'ANTIOXIDANT',
    bullets: [
      { text: 'Acts as a free-radical scavenger' },
      { text: 'Provides better health & improves exercise performance' },
    ],
  },
];

const INDICATIONS_COL_1 = [
  'STRESS',
  'DIABETES / OBESITY',
  'CHRONIC FATIGUE',
  'PROLONGED ILLNESS',
  'FATIGUE & WEAKNESS',
];

const INDICATIONS_COL_2 = [
  'AGEING',
  'MALE INFERTILITY',
  'OSTEOPOROSIS',
  'HEALTHY SKIN / PRE-ECLAMPSIA',
  'DEGENERATIVE DISEASES',
];

function RedArrowBullet() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 10"
      className="w-3.5 h-2.5 shrink-0 mt-[4px] mr-1.5"
      fill="none"
    >
      <path d="M1 5H13" stroke="#c83226" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="1.8 1.8" />
      <path d="M11 1.5L16.5 5L11 8.5V1.5Z" fill="#c83226" />
    </svg>
  );
}

function DottedPurpleArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 16"
      className="w-2.5 h-3.5 shrink-0 text-[#7b2d86]"
      fill="currentColor"
    >
      <circle cx="2" cy="2" r="1.15" />
      <circle cx="2" cy="5.5" r="1.15" />
      <circle cx="2" cy="9" r="1.15" />
      <circle cx="2" cy="12.5" r="1.15" />
      <circle cx="5.4" cy="4.2" r="1.15" />
      <circle cx="5.4" cy="7.7" r="1.15" />
      <circle cx="5.4" cy="11.2" r="1.15" />
      <circle cx="8.8" cy="7.7" r="1.15" />
    </svg>
  );
}

function SlantedRibbonHeading({ title }) {
  return (
    <div className="inline-flex items-stretch mb-1.5 sm:mb-2">
      <div
        className="bg-gradient-to-r from-[#7f2022] to-[#9b2c2e] text-white font-extrabold italic tracking-wide uppercase px-3 sm:px-4 py-0.5 sm:py-[3px] text-[11px] sm:text-xs md:text-[13px] lg:text-[15px] leading-tight shadow-2xs"
        style={{
          clipPath: 'polygon(0 0, calc(100% - 14px) 0, 100% 100%, 0 100%)',
          paddingRight: '1.35rem',
        }}
      >
        {title}
      </div>
      <div
        aria-hidden="true"
        className="w-3.5 sm:w-4 -ml-2.5 bg-gradient-to-b from-[#e4b856] to-[#c48d28]"
        style={{
          clipPath: 'polygon(0 0, 42% 0, 100% 100%, 58% 100%)',
        }}
      />
    </div>
  );
}

function ShieldEmblem() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 140 145"
      className="w-16 sm:w-20 md:w-24 lg:w-28 xl:w-32 h-auto shrink-0 drop-shadow-sm"
    >
      <defs>
        <linearGradient id="vgGoldBorder" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3d47f" />
          <stop offset="50%" stopColor="#c9922d" />
          <stop offset="100%" stopColor="#f0ca6b" />
        </linearGradient>
        <linearGradient id="vgMaroonShield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b91c22" />
          <stop offset="100%" stopColor="#72181a" />
        </linearGradient>
        <linearGradient id="vgOrbit" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f4d883" />
          <stop offset="45%" stopColor="#c68d28" />
          <stop offset="100%" stopColor="#f2ce70" />
        </linearGradient>
      </defs>

      {/* Outer gold shield */}
      <path
        d="M70 8 L118 27 C118 76 101 112 70 135 C39 112 22 76 22 27 Z"
        fill="url(#vgGoldBorder)"
      />
      {/* Maroon accent bevel */}
      <path
        d="M70 13 L113 30 C113 74 98 107 70 129 C42 107 27 74 27 30 Z"
        fill="url(#vgMaroonShield)"
      />
      {/* White inner shield */}
      <path
        d="M70 20 L106 34 C106 72 93 101 70 120 C47 101 34 72 34 34 Z"
        fill="#ffffff"
      />
      {/* Joyful red person silhouette */}
      <circle cx="70" cy="52" r="9.5" fill="url(#vgMaroonShield)" />
      <path
        d="M44 45 C52 57 60 66 70 66 C80 66 88 57 96 45 C92 59 83 72 78 79 L70 112 L62 79 C57 72 48 59 44 45 Z"
        fill="url(#vgMaroonShield)"
      />
      {/* Sweeping golden orbit ring */}
      <path
        d="M18 77 C14 97 48 108 82 99 C114 91 129 73 121 61 C116 54 103 52 94 53 C106 54 114 60 113 67 C112 79 90 92 61 96 C36 99 20 89 24 76 Z"
        fill="url(#vgOrbit)"
      />
      <path
        d="M18 77 C19 69 26 63 34 59 C27 65 24 71 25 77 Z"
        fill="#e7bc55"
        opacity="0.7"
      />
    </svg>
  );
}

export default function VitosGoldSlide({ boxImageUrl = '/images/vitos_gold.png' }) {
  return (
    <div
      className="relative w-full min-h-full flex-1 shrink-0 flex flex-col justify-between overflow-x-clip select-none"
      style={{
        background:
          'linear-gradient(155deg, #e7f3fa 0%, #f4f9fd 34%, #ffffff 62%, #f4f7ec 88%, #eef4e6 100%)',
      }}
    >
      {/* Subtle geometric polygonal light facets */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
      >
        <polygon points="0,0 320,0 140,290 0,190" fill="#dbeefa" opacity="0.55" />
        <polygon points="280,0 640,0 440,210" fill="#e6f2fa" opacity="0.45" />
        <polygon points="880,0 1200,0 1200,320 960,180" fill="#dceefb" opacity="0.45" />
        <polygon points="0,460 280,720 0,720" fill="#e5eed9" opacity="0.5" />
        <polygon points="860,720 1200,460 1200,720" fill="#f3ebd8" opacity="0.55" />
      </svg>

      {/* Top-Left Geometric Maroon & Gold Accent Ribbon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 120"
        className="pointer-events-none absolute top-0 left-0 w-24 sm:w-32 lg:w-40 h-auto z-10"
      >
        <polygon points="0,0 132,0 82,42 0,42" fill="#7f2022" opacity="0.92" />
        <polygon points="86,0 146,0 126,18 66,18" fill="#d6a23e" />
        <polygon points="0,42 82,42 22,102 0,102" fill="#d6a23e" opacity="0.9" />
        <polygon points="0,78 36,78 0,114" fill="#6b1f1e" opacity="0.95" />
        <polygon points="18,12 96,12 62,36 18,36" fill="#ffffff" opacity="0.14" />
      </svg>

      {/* Bottom-Right Geometric Maroon & Gold Accent Ribbon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 170 100"
        className="pointer-events-none absolute bottom-2 right-0 w-20 sm:w-28 lg:w-36 h-auto z-10"
      >
        <polygon points="55,100 170,0 170,100" fill="#6b1f1e" opacity="0.96" />
        <polygon points="18,100 112,18 148,18 54,100" fill="#d6a23e" opacity="0.94" />
        <polygon points="84,100 170,25 170,52 115,100" fill="#e5bf69" opacity="0.45" />
      </svg>

      {/* Main Slide Content */}
      <div className="relative z-20 flex-1 flex flex-col justify-center px-3.5 sm:px-6 md:px-8 lg:px-14 pt-4 sm:pt-5 lg:pt-7 pb-3 sm:pb-4 lg:pb-5 space-y-2 sm:space-y-2.5 lg:space-y-3">
        {/* Top Header Block */}
        <div className="max-w-5xl mx-auto w-full pl-6 sm:pl-10 lg:pl-12">
          <p className="text-[12px] sm:text-base md:text-lg lg:text-xl xl:text-[23px] font-extrabold italic text-[#2b2a29] tracking-tight leading-tight">
            Powerful Nutrition for a Healthier, Stronger Life...
          </p>

          {/* Wordmark Row + Shield Emblem */}
          <div className="flex items-center justify-between gap-2 sm:gap-4 mt-0.5">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline leading-none">
                <span className="text-base sm:text-xl md:text-2xl lg:text-3xl font-serif font-bold text-[#2b2a29] mr-1 sm:mr-1.5 self-start mt-1 sm:mt-2">
                  &#8478;
                </span>

                {/* "Vitos" with golden leaf sitting on dotless i */}
                <h1 className="text-[40px] sm:text-[54px] md:text-[68px] lg:text-[84px] xl:text-[96px] font-black tracking-tight leading-[0.88] text-[#7f2022] flex items-baseline">
                  <span>V</span>
                  <span className="relative inline-block">
                    <span>&#305;</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 36 30"
                      className="absolute -top-[0.14em] left-[0.02em] w-[0.52em] h-[0.44em] pointer-events-none"
                    >
                      <defs>
                        <linearGradient id="vgLeafGold" x1="0" y1="1" x2="1" y2="0">
                          <stop offset="0%" stopColor="#bd8526" />
                          <stop offset="55%" stopColor="#dfaf4b" />
                          <stop offset="100%" stopColor="#f2cf75" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M5 27 C4 12 16 4 33 2 C31 19 20 28 5 27 Z"
                        fill="url(#vgLeafGold)"
                      />
                      <path
                        d="M6 26 C14 17 22 10 31 4"
                        stroke="#9f6d1b"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        fill="none"
                        opacity="0.45"
                      />
                    </svg>
                  </span>
                  <span>tos</span>
                  <span className="font-semibold text-[#d6a23e] ml-2 sm:ml-3 lg:ml-4 relative inline-block">
                    Gold
                    {/* Subtle curved gold swoosh beneath Gold */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 220 22"
                      className="absolute -bottom-[0.18em] -left-[0.18em] w-[1.22em] h-[0.22em] pointer-events-none"
                    >
                      <defs>
                        <linearGradient id="vgSwoosh" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#d6a23e" stopOpacity="0.85" />
                          <stop offset="60%" stopColor="#e5be6a" stopOpacity="0.45" />
                          <stop offset="100%" stopColor="#f5e1b5" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M2 18 Q95 2 216 4 Q102 10 4 21 Z"
                        fill="url(#vgSwoosh)"
                      />
                    </svg>
                  </span>
                </h1>
              </div>

              {/* Composition Lines + CAPSULES aligned right */}
              <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-0.5 mt-1 sm:mt-1.5 pl-4 sm:pl-6 lg:pl-8 max-w-3xl">
                <div className="text-[9.5px] sm:text-[11px] md:text-[12.5px] lg:text-[14px] font-bold text-[#2b2a29] leading-snug">
                  <p>Lycopene, L-Lysine, Vitamin B12, Multivitamins,</p>
                  <p>Multiminerals &amp; Antioxidants</p>
                </div>
                <span className="text-[10px] sm:text-xs md:text-sm lg:text-base font-extrabold uppercase tracking-[0.14em] text-[#2b2a29] pt-0.5">
                  CAPSULES
                </span>
              </div>
            </div>

            {/* Right Shield Emblem */}
            <div className="hidden sm:flex items-center justify-center pr-1 lg:pr-2">
              <ShieldEmblem />
            </div>
          </div>
        </div>

        {/* Pointed-Hex Highlight Banner */}
        <div className="flex justify-center pt-0.5">
          <div
            className="p-[2px] sm:p-[2.5px] max-w-2xl w-full sm:w-auto"
            style={{
              background:
                'linear-gradient(90deg, #e0482d 0%, #f59e0b 32%, #4c9a3d 68%, #d64527 100%)',
              clipPath: 'polygon(2.5% 0%, 97.5% 0%, 100% 50%, 97.5% 100%, 2.5% 100%, 0% 50%)',
            }}
          >
            <div
              className="bg-gradient-to-r from-[#fff8e4] via-[#fffdf4] to-[#fff4df] px-4 sm:px-7 md:px-10 lg:px-12 py-1 sm:py-1.5 text-center"
              style={{
                clipPath: 'polygon(2.5% 0%, 97.5% 0%, 100% 50%, 97.5% 100%, 2.5% 100%, 0% 50%)',
              }}
            >
              <span className="text-[10.5px] sm:text-xs md:text-sm lg:text-[17px] font-black uppercase tracking-wider text-[#2b2a29]">
                COMPLETE NUTRITION, EVERYDAY VITALITY
              </span>
            </div>
          </div>
        </div>

        {/* Main 2-Column Body */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 lg:gap-6 items-end max-w-6xl mx-auto w-full pt-0.5">
          {/* LEFT HALF: Family Nutrition Illustration + Effective In */}
          <div className="sm:col-span-5 lg:col-span-6 flex flex-col justify-between space-y-2 sm:space-y-3">
            {/* Family Nutrition & Vitality Art */}
            <div className="relative flex items-center justify-center">
              <img
                src="/images/vitos_gold_art.jpg"
                alt="Healthy Indian family nutrition and vitality illustration"
                className="w-full max-w-[360px] sm:max-w-full lg:max-w-[540px] h-auto object-contain rounded-xl mix-blend-multiply"
              />
            </div>

            {/* Effective In Pill Badge + Dotted Bracket + 2-Column List */}
            <div className="relative pt-3 sm:pt-3.5 pl-0.5">
              <span className="absolute top-0 left-2 sm:left-3 inline-block px-3 sm:px-4 py-0.5 rounded-full bg-gradient-to-r from-[#8b2c91] to-[#6b2482] text-white text-[10px] sm:text-xs lg:text-[13px] font-bold shadow-xs z-10">
                Effective In
              </span>
              <div className="relative rounded-bl-2xl border-l-2 border-b-2 border-dotted border-[#8b2c91] pt-3.5 sm:pt-4 pb-2 pl-2.5 sm:pl-3.5 pr-2">
                <div className="grid grid-cols-2 gap-x-2 sm:gap-x-3 lg:gap-x-5">
                  <ul className="space-y-0.5 sm:space-y-1">
                    {INDICATIONS_COL_1.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-1 sm:gap-1.5 text-[8.5px] sm:text-[9.5px] md:text-[10.5px] lg:text-[12px] font-extrabold text-[#2b2a29] tracking-tight leading-tight"
                      >
                        <DottedPurpleArrow />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-0.5 sm:space-y-1">
                    {INDICATIONS_COL_2.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-1 sm:gap-1.5 text-[8.5px] sm:text-[9.5px] md:text-[10.5px] lg:text-[12px] font-extrabold text-[#2b2a29] tracking-tight leading-tight"
                      >
                        <DottedPurpleArrow />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Terminal square dot on bottom dotted line */}
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 bg-[#8b2c91] absolute -bottom-[4px] right-0"
                />
              </div>
            </div>
          </div>

          {/* RIGHT HALF: 4 Maroon Ribbon Sections + References + Product Packshot */}
          <div className="sm:col-span-7 lg:col-span-6 flex flex-col justify-between space-y-2.5 sm:space-y-3 lg:space-y-3.5">
            {/* Top 2 Sections: LYCOPENE & MULTIVITAMINS */}
            <div className="space-y-2.5 sm:space-y-3 lg:space-y-3.5">
              {SECTIONS_TOP.map((section) => (
                <div key={section.title}>
                  <SlantedRibbonHeading title={section.title} />
                  <ul className="space-y-1 sm:space-y-1.5 pl-0.5">
                    {section.bullets.map((b, idx) => (
                      <li
                        key={idx}
                        className="flex items-start text-[10px] sm:text-[11px] md:text-[12px] lg:text-[13.5px] font-bold text-[#232224] leading-snug"
                      >
                        <RedArrowBullet />
                        <span>
                          {b.text}
                          {b.sup && <sup className="text-[9px] font-extrabold ml-0.5">{b.sup}</sup>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom Row: MINERALS + ANTIOXIDANT + Reference Line on Left, Packshot on Right */}
            <div className="grid grid-cols-12 gap-2 sm:gap-3 items-end">
              <div className="col-span-7 sm:col-span-7 lg:col-span-7 space-y-2.5 sm:space-y-3">
                {SECTIONS_BOTTOM.map((section) => (
                  <div key={section.title}>
                    <SlantedRibbonHeading title={section.title} />
                    <ul className="space-y-1 sm:space-y-1.5 pl-0.5">
                      {section.bullets.map((b, idx) => (
                        <li
                          key={idx}
                          className="flex items-start text-[10px] sm:text-[11px] md:text-[12px] lg:text-[13.5px] font-bold text-[#232224] leading-snug"
                        >
                          <RedArrowBullet />
                          <span>{b.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {/* Muted Reference Line */}
                <p className="text-[7.5px] sm:text-[8.5px] lg:text-[9.5px] font-medium text-[#5c5a5a] pt-1 leading-tight">
                  1. Med Sci Monit. 2014; 20:47-53 &nbsp;&nbsp; 2. Front. Physiol. 2012; 3:46
                </p>
              </div>

              {/* Product Packshot Cutout */}
              <div className="col-span-5 sm:col-span-5 lg:col-span-5 flex items-end justify-end">
                <img
                  src="/images/vitos_gold.png?v=2"
                  alt="Vitos Gold Capsules Pack"
                  className="w-32 sm:w-40 md:w-44 lg:w-52 xl:w-56 h-auto object-contain drop-shadow-md"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Solid Deep Maroon Edge Bar */}
      <div
        aria-hidden="true"
        className="relative z-20 h-2.5 sm:h-3 w-full"
        style={{
          background: 'linear-gradient(90deg, #6b1f1e 0%, #6b1f1e 85%, #d6a23e 93%, #6b1f1e 100%)',
        }}
      />
    </div>
  );
}
