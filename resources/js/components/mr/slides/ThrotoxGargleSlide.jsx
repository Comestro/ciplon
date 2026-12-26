const SECTIONS = [
  {
    title: 'Chlorhexidine Gluconate',
    points: [
      'Helps reduce harmful oral bacteria.',
      'Supports gum health and prevents plaque formation.',
    ],
  },
  {
    title: 'Sodium Fluoride',
    points: [
      'Strengthens tooth enamel.',
      'Helps prevent dental cavities and tooth decay.',
    ],
  },
  {
    title: 'Zinc',
    points: [
      'Helps control bad breath.',
      'Supports oral hygiene and reduces plaque formation.',
    ],
  },
];

const INDICATIONS = [
  'Helps prevent plaque',
  'Gingivitis',
  'Bad breath and tooth decay while maintaining overall oral hygiene.',
];

const LEFT_BADGES = [
  {
    label: 'Antimicrobial\nProtection',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-white" fill="currentColor" aria-hidden="true">
        <path d="M12 2.5C9.4 2.5 8 4 6.6 4 4.8 4 3.5 5.4 3.5 7.7c0 2.7 1.1 5.4 1.8 8.3.4 1.8.8 4.4 2.1 4.4 1.2 0 1.4-2.8 2.6-2.8s1.4 2.8 2.6 2.8c1.3 0 1.7-2.6 2.1-4.4.7-2.9 1.8-5.6 1.8-8.3 0-2.3-1.3-3.7-3.1-3.7-1.4 0-2.8-1.5-5.4-1.5z" opacity="0.92" />
        <path d="M16.2 7.2a4.3 4.3 0 1 0 0 8.6 4.3 4.3 0 0 0 0-8.6zm1.8 5h-1.2v1.2a.6.6 0 1 1-1.2 0v-1.2h-1.2a.6.6 0 1 1 0-1.2h1.2V9.8a.6.6 0 1 1 1.2 0V11H18a.6.6 0 1 1 0 1.2z" fill="#6f7a85" />
      </svg>
    ),
  },
  {
    label: 'Helps Prevent\nCavities',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-white" fill="currentColor" aria-hidden="true">
        <path d="M12 3c-2.2 0-3.4 1.3-4.9 1.3C5.3 4.3 4 5.7 4 8c0 2.7 1.1 5.4 1.9 8.4.4 1.8.8 4.6 2.2 4.6 1.3 0 1.5-3.2 2.9-3.2s1.6 3.2 2.9 3.2c1.4 0 1.8-2.8 2.2-4.6.8-3 1.9-5.7 1.9-8.4 0-2.3-1.3-3.7-3.1-3.7C13.4 4.3 14.2 3 12 3z" opacity="0.95" />
        <path d="M15.8 6.8l.45 1.15 1.15.45-1.15.45-.45 1.15-.45-1.15-1.15-.45 1.15-.45.45-1.15z" fill="#6f7a85" />
      </svg>
    ),
  },
  {
    label: 'Maintains Healthy\nGums',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-white" fill="currentColor" aria-hidden="true">
        <path d="M11.6 4.8c-1.8 0-2.9 1.1-4.1 1.1-1.5 0-2.6 1.2-2.6 3.1 0 2.3.9 4.5 1.6 7 .3 1.5.7 3.8 1.8 3.8 1.1 0 1.2-2.6 2.4-2.6s1.3 2.6 2.4 2.6c1.1 0 1.5-2.3 1.8-3.8.7-2.5 1.6-4.7 1.6-7 0-1.9-1.1-3.1-2.6-3.1-1.2 0-2.3-1.1-4.1-1.1z" opacity="0.95" />
        <path d="M18 3.2l.55 1.45L20 5.2l-1.45.55L18 7.2l-.55-1.45L16 5.2l1.45-.55L18 3.2zm-12.6 4l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4.4-1z" />
      </svg>
    ),
  },
];

function DoubleChevron() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center text-[#555e67] font-black text-[12px] sm:text-[13px] leading-none tracking-[-2px] shrink-0 mt-[2px] mr-1.5"
    >
      <span className="opacity-65">&rsaquo;</span>
      <span>&rsaquo;</span>
    </span>
  );
}

function DottedArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 16"
      className="w-2.5 h-3.5 shrink-0 text-[#7d2f79] mt-[2px]"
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

function RibbonHeading({ title }) {
  return (
    <div
      className="inline-block bg-gradient-to-r from-[#00a6e6] via-[#00a3e0] to-[#0094d1] text-white font-extrabold text-[11.5px] sm:text-[12.5px] md:text-[13.5px] lg:text-[16.5px] leading-tight px-3.5 sm:px-4 lg:px-5 py-1 sm:py-[5px] shadow-xs tracking-tight"
      style={{
        clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 0 100%, 6px 50%)',
      }}
    >
      {title}
    </div>
  );
}

export default function ThrotoxGargleSlide({ boxImageUrl = '/images/throtox_gargle.png' }) {
  return (
    <div className="relative w-full min-h-full flex-1 shrink-0 flex flex-col justify-between overflow-x-clip bg-gradient-to-br from-[#eaf5fc] via-[#f8fcff] to-[#eef7e6] select-none">
      {/* Subtle airy polygonal light facets matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-75"
        style={{
          backgroundImage:
            'radial-gradient(circle at 14% 86%, rgba(217, 240, 206, 0.58), transparent 44%), radial-gradient(circle at 86% 18%, rgba(201, 228, 250, 0.55), transparent 46%), linear-gradient(128deg, rgba(255,255,255,0.65) 0%, rgba(226,243,253,0.25) 38%, rgba(255,255,255,0.55) 68%, rgba(228,243,218,0.42) 100%)',
        }}
      />

      {/* Subtle angular polygonal background planes */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-40"
      >
        <polygon points="0,0 380,0 130,270 0,185" fill="#d8ecf9" />
        <polygon points="880,0 1200,0 1200,260 980,180" fill="#d6ebf8" />
        <polygon points="0,560 440,680 180,720 0,720" fill="#dfefd6" />
        <polygon points="860,720 1200,480 1200,720" fill="#d9eed0" />
      </svg>

      {/* Top-Left Geometric Gray + Cyan-Blue Accent Ribbon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 190 125"
        className="pointer-events-none absolute top-0 left-0 w-24 sm:w-32 lg:w-40 h-auto z-10"
      >
        <polygon points="0,0 112,0 50,62 0,62" fill="#d7dde2" opacity="0.96" />
        <polygon points="108,0 148,0 128,20 88,20" fill="#00a6e6" opacity="0.95" />
        <polygon points="56,0 100,0 38,62 -6,62" fill="#b7bfc6" opacity="0.72" />
        <polygon points="0,62 46,62 0,108" fill="#00a6e6" opacity="0.95" />
        <polygon points="18,14 82,14 48,46 -2,46" fill="#edf2f6" opacity="0.6" />
      </svg>

      {/* Bottom-Right Geometric Cyan-Blue + Gray Accent Ribbon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 110"
        className="pointer-events-none absolute bottom-2 right-0 w-20 sm:w-28 lg:w-36 h-auto z-10"
      >
        <polygon points="98,110 180,26 180,110" fill="#00a6e6" opacity="0.96" />
        <polygon points="58,110 116,52 146,52 88,110" fill="#cfd5db" opacity="0.95" />
        <polygon points="18,110 72,58 102,58 48,110" fill="#b9c2ca" opacity="0.88" />
      </svg>

      {/* Main Slide Content */}
      <div className="relative z-20 flex-1 flex flex-col justify-center px-3.5 sm:px-6 md:px-8 lg:px-12 pt-4 sm:pt-5 lg:pt-6 pb-3 sm:pb-4 lg:pb-5 space-y-2 sm:space-y-2.5 lg:space-y-3">
        {/* Top Header Block */}
        <div className="w-full max-w-5xl mx-auto pl-6 sm:pl-10 lg:pl-14 space-y-0.5 sm:space-y-1">
          <p className="text-[12px] sm:text-base md:text-lg lg:text-[23px] font-extrabold text-[#231f20] tracking-tight leading-tight">
            Triple Action Protection for Healthy Teeth &amp; Gums...
          </p>

          {/* Brand Wordmark: ℞ THROTOX GARGLE + Gray Tooth Swoosh Curve */}
          <div className="relative flex items-start leading-none pt-0.5 w-fit max-w-full pr-6 sm:pr-10 md:pr-14 lg:pr-16">
            <span className="text-sm sm:text-xl md:text-2xl lg:text-3xl font-serif font-bold text-[#2b2a29] mr-1 sm:mr-1.5 mt-0.5 sm:mt-1 lg:mt-1.5 shrink-0">
              &#8478;
            </span>

            <div className="relative">
              {/* Sleek gray tooth-outline swoosh curve arching behind/right of GARGLE */}
              <svg
                aria-hidden="true"
                viewBox="0 0 210 155"
                className="pointer-events-none absolute -top-3 sm:-top-5 lg:-top-7 -right-5 sm:-right-9 md:-right-11 lg:-right-14 w-24 sm:w-32 md:w-40 lg:w-48 h-auto z-0"
                fill="none"
              >
                <path
                  d="M28 52 C26 18, 66 2, 102 22 C116 30, 128 30, 144 20 C178 2, 206 32, 198 68 C191 100, 166 130, 124 148"
                  stroke="#939598"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M124 148 C154 134, 178 106, 187 74 C194 46, 176 20, 148 29 C130 35, 114 37, 98 28"
                  stroke="#b8bdc2"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </svg>

              <h1 className="relative z-10 font-sans font-black tracking-[-0.02em] leading-[0.94] text-[26px] sm:text-[40px] md:text-[52px] lg:text-[68px] xl:text-[78px] text-[#00a3e0]">
                THROTOX GARGLE
              </h1>
            </div>
          </div>

          {/* Composition Line + MOUTH WASH */}
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 pr-1 sm:pr-6 lg:pr-12 pt-0.5">
            <p className="text-[8.5px] sm:text-[10.5px] md:text-[12px] lg:text-[14.5px] font-extrabold text-[#231f20] tracking-tight leading-snug">
              Chlorhexidine Gluconate 0.20%w/v+Sodium Fluoride 0.05%w/v+Zinc 0.09%w/v
            </p>
            <span className="text-[9.5px] sm:text-[11.5px] md:text-[13px] lg:text-[16px] font-black tracking-wide text-[#e31e24] uppercase">
              MOUTH WASH
            </span>
          </div>
        </div>

        {/* Pointed-Hex Highlight Banner */}
        <div className="flex justify-center pt-0.5 sm:pt-1">
          <div
            className="p-[2px] sm:p-[2.5px] w-full max-w-3xl sm:w-auto"
            style={{
              background:
                'linear-gradient(90deg, #ef5a29 0%, #f7941d 28%, #2e7d32 54%, #e53935 80%, #ef5a29 100%)',
              clipPath: 'polygon(2.5% 0%, 97.5% 0%, 100% 50%, 97.5% 100%, 2.5% 100%, 0% 50%)',
            }}
          >
            <div
              className="bg-gradient-to-r from-[#fff8dc] via-[#fffdf2] to-[#fff6d6] px-4 sm:px-8 md:px-10 lg:px-12 py-1 sm:py-1.5 text-center"
              style={{
                clipPath: 'polygon(2.5% 0%, 97.5% 0%, 100% 50%, 97.5% 100%, 2.5% 100%, 0% 50%)',
              }}
            >
              <span className="text-[9.5px] sm:text-xs md:text-sm lg:text-[18.5px] font-black uppercase tracking-wide text-[#231f20]">
                FIGHTS PLAQUE, STRENGTHENS TEETH &amp; FRESHENS BREATH.
              </span>
            </div>
          </div>
        </div>

        {/* Main 2-Column Body */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-3 md:gap-4 lg:gap-5 items-end pt-0.5 sm:pt-1">
          {/* Left Half: Dental Oral-Care Illustration + Overlapping Sky-Blue Pill Box */}
          <div className="sm:col-span-5 lg:col-span-6 relative flex items-center justify-center pb-4 sm:pb-6 lg:pb-8">
            <img
              src="/images/throtox_gargle_art.jpg"
              alt="Glossy tooth with protective shield, fresh mint leaves, water splash, and bacteria defense illustration"
              className="w-full max-w-[330px] sm:max-w-full lg:max-w-[580px] h-auto object-contain rounded-xl mix-blend-multiply"
            />

            {/* Soft sky-blue rounded bordered pill box overlapping bottom-right */}
            <div className="absolute right-0 bottom-0 sm:right-0 md:right-1 lg:right-2 w-[160px] sm:w-[155px] md:w-[175px] lg:w-[205px] rounded-xl border border-[#4ea8d8] bg-gradient-to-b from-[#d8f1fc]/95 via-[#c5ebfa]/95 to-[#b5e4f8]/95 px-2.5 sm:px-3 py-2 sm:py-2.5 shadow-sm space-y-1.5 sm:space-y-2 backdrop-blur-[1px]">
              {LEFT_BADGES.map((badge) => (
                <div key={badge.label} className="flex items-center gap-2 sm:gap-2.5">
                  <span className="w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9 rounded-full bg-[#6f7a85] flex items-center justify-center shrink-0 shadow-xs">
                    {badge.icon}
                  </span>
                  <span className="text-[9.5px] sm:text-[10px] md:text-[11px] lg:text-[12.5px] font-semibold text-[#1f2933] leading-tight whitespace-pre-line">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Half: 3 Pointed-Ribbon Sections + Effective In + Product Packshot */}
          <div className="sm:col-span-7 lg:col-span-6 grid grid-cols-12 gap-2 sm:gap-2.5 lg:gap-3 items-end">
            {/* Content Column */}
            <div className="col-span-8 sm:col-span-8 lg:col-span-8 flex flex-col justify-between space-y-2.5 sm:space-y-3 lg:space-y-4">
              {/* 3 Pointed-Ribbon Ingredient Sections */}
              <div className="space-y-2 sm:space-y-2.5 lg:space-y-3.5">
                {SECTIONS.map((section) => (
                  <div key={section.title} className="space-y-1">
                    <RibbonHeading title={section.title} />
                    <ul className="space-y-0.5 sm:space-y-1 pl-0.5">
                      {section.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start text-[9.5px] sm:text-[10.5px] md:text-[11.5px] lg:text-[13.5px] font-bold text-[#232224] leading-snug"
                        >
                          <DoubleChevron />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Effective In Badge + Dotted Purple Left/Bottom Bracket */}
              <div className="relative pt-2.5 sm:pt-3">
                <span className="absolute top-0 left-1.5 sm:left-2 inline-block px-3 sm:px-4 lg:px-5 py-0.5 sm:py-[3px] rounded-full bg-gradient-to-r from-[#8b3a86] to-[#a24899] text-white text-[10px] sm:text-xs md:text-[13px] lg:text-[15px] font-bold shadow-xs">
                  Effective In
                </span>
                <div className="relative rounded-bl-2xl border-l-2 border-b-2 border-dotted border-[#9b4ca3] pt-3.5 sm:pt-4 pb-1.5 sm:pb-2 pl-2.5 sm:pl-3 pr-1.5">
                  <ul className="space-y-0.5 sm:space-y-1">
                    {INDICATIONS.map((indication) => (
                      <li
                        key={indication}
                        className="flex items-start gap-1.5 sm:gap-2 text-[9.5px] sm:text-[10.5px] md:text-[11.5px] lg:text-[13.5px] font-extrabold text-[#231f20] leading-snug"
                      >
                        <DottedArrow />
                        <span>{indication}</span>
                      </li>
                    ))}
                  </ul>
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 -bottom-[5px] w-2 h-2 bg-[#8b3a86] rounded-[1px]"
                  />
                </div>
              </div>
            </div>

            {/* Far Right Bottom: Product Bottle Cutout */}
            <div className="col-span-4 sm:col-span-4 lg:col-span-4 flex items-end justify-center sm:justify-end">
              <img
                src="/images/throtox_gargle.png?v=2"
                alt="THROTOX GARGLE 100ml Mouth Wash Bottle"
                className="w-full max-w-[110px] sm:max-w-[130px] md:max-w-[155px] lg:max-w-[185px] h-auto object-contain drop-shadow-md"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Solid Bright Cyan-Blue Edge Bar */}
      <div
        aria-hidden="true"
        className="relative z-20 h-2.5 sm:h-3 w-full bg-[#00a6e6]"
      />
    </div>
  );
}
