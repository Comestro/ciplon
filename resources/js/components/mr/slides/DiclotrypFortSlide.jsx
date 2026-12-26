const INGREDIENTS = [
  {
    name: 'TRYPSIN',
    points: [
      'Minimizes Necrosis and Scar Formation',
      "Fasten's The Healing Process",
      'Acts As A Fibrinolytic Agent',
    ],
  },
  {
    name: 'BROMELAIN',
    points: [
      'Decreases acute responses to inflammatory stimuli',
      'Decreases Neutrophil Migration',
    ],
  },
  {
    name: 'DICLOFENAC SODIUM',
    points: [
      'Faster action due to potassium salt',
      'Minimum gastric irritation due to enteric coating',
      'Safe for Cardiac Patients',
    ],
  },
  {
    name: 'RUTOSIDE TRIHYDRATE',
    points: [
      'Reduces Oedema',
      'Inhibits Platelet Aggregation',
    ],
  },
];

const INDICATIONS = [
  'Osteoarthritis',
  'Fractures And Dislocations',
  'Post Surgical Inflammation',
  'Rheumatoid Arthritis',
  'Trauma / Sports Injuries',
];

function TripleChevron() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center text-[#d8432e] font-black text-[11px] leading-none tracking-[-2px] shrink-0 mt-[3px] mr-1.5"
    >
      <span className="opacity-45">&rsaquo;</span>
      <span className="opacity-75">&rsaquo;</span>
      <span>&rsaquo;</span>
    </span>
  );
}

function DottedArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 16"
      className="w-2.5 h-3.5 shrink-0 text-[#7a4b94]"
      fill="currentColor"
    >
      <circle cx="2" cy="2" r="1.2" />
      <circle cx="2" cy="5.5" r="1.2" />
      <circle cx="2" cy="9" r="1.2" />
      <circle cx="2" cy="12.5" r="1.2" />
      <circle cx="5.5" cy="4.2" r="1.2" />
      <circle cx="5.5" cy="7.7" r="1.2" />
      <circle cx="5.5" cy="11.2" r="1.2" />
      <circle cx="9" cy="7.7" r="1.2" />
    </svg>
  );
}

export default function DiclotrypFortSlide({ boxImageUrl = '/images/diclotryp_fort.png' }) {
  return (
    <div className="relative w-full min-h-full flex-1 shrink-0 flex flex-col justify-between overflow-x-clip bg-gradient-to-br from-[#e7f2fb] via-[#f8fbfd] to-[#ebf5e3] select-none">
      {/* Subtle geometric polygonal light facets matching reference background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-75"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 88%, rgba(212, 237, 198, 0.55), transparent 45%), radial-gradient(circle at 86% 18%, rgba(203, 226, 248, 0.55), transparent 46%), linear-gradient(125deg, rgba(255,255,255,0.6) 0%, rgba(235,244,252,0.2) 38%, rgba(255,255,255,0.5) 64%, rgba(218,236,214,0.35) 100%)',
        }}
      />

      {/* Subtle angular polygonal sheen planes */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-40"
      >
        <polygon points="0,0 360,0 140,260 0,180" fill="#dbeaf7" />
        <polygon points="920,0 1200,0 1200,260 1000,190" fill="#d4e5f5" />
        <polygon points="0,560 440,680 180,720 0,720" fill="#dcecd4" />
        <polygon points="820,720 1200,480 1200,720" fill="#d6e8cf" />
      </svg>

      {/* Top-Left Geometric Purple Accent Ribbon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 190 125"
        className="pointer-events-none absolute top-0 left-0 w-24 sm:w-32 lg:w-40 h-auto z-10"
      >
        <polygon points="0,0 155,0 138,16 62,16 0,78" fill="#8d629c" opacity="0.92" />
        <polygon points="0,78 62,16 96,16 0,112" fill="#6b467d" opacity="0.88" />
        <polygon points="0,112 46,66 64,66 18,112" fill="#513462" opacity="0.9" />
        <polygon points="18,46 68,46 56,60 6,60" fill="#b78cc2" opacity="0.95" />
      </svg>

      {/* Bottom-Right Geometric Purple/Pink Accent Ribbon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 110"
        className="pointer-events-none absolute bottom-2 right-0 w-20 sm:w-28 lg:w-36 h-auto z-10"
      >
        <polygon points="95,110 180,18 180,110" fill="#543866" opacity="0.95" />
        <polygon points="56,110 116,52 146,52 86,110" fill="#c77ca3" opacity="0.92" />
        <polygon points="18,110 72,58 102,58 48,110" fill="#8a5496" opacity="0.9" />
      </svg>

      {/* Main Slide Content */}
      <div className="relative z-20 flex-1 flex flex-col justify-center px-3.5 sm:px-6 md:px-8 lg:px-12 pt-4 sm:pt-5 lg:pt-7 pb-3 sm:pb-4 lg:pb-5 space-y-2 sm:space-y-2.5 lg:space-y-3">
        {/* Top Header Block */}
        <div className="w-full max-w-5xl mx-auto pl-6 sm:pl-10 lg:pl-14 space-y-0.5 sm:space-y-1">
          <p className="text-[12px] sm:text-base md:text-lg lg:text-[26px] font-extrabold text-[#2b2c68] tracking-tight leading-tight">
            Multi-Targeted Relief from Inflammation...
          </p>

          {/* Brand Wordmark: Rx DICLOTRYP-FORT™ */}
          <div className="flex items-start leading-none pt-0.5">
            <span className="text-sm sm:text-xl md:text-2xl lg:text-3xl font-serif font-bold text-[#2b2a29] mr-1 sm:mr-1.5 mt-0.5 sm:mt-1 lg:mt-2">
              &#8478;
            </span>
            <h1 className="font-serif font-black tracking-[0.02em] leading-[0.9] text-[26px] sm:text-[42px] md:text-[54px] lg:text-[72px] xl:text-[84px]">
              <span className="text-[#7a5a8c]">DICLOTRYP-</span>
              <span className="text-[#7c7d82]">FORT</span>
            </h1>
            <sup className="text-[9px] sm:text-xs md:text-sm lg:text-lg font-bold text-[#2b2a29] ml-0.5 sm:ml-1 mt-1 sm:mt-2 lg:mt-3">
              TM
            </sup>
          </div>

          {/* Composition Line + TABLETS */}
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 pr-1 sm:pr-6 lg:pr-12 pt-0.5">
            <p className="text-[8.5px] sm:text-[10.5px] md:text-[12px] lg:text-[15px] font-bold text-[#232224] tracking-tight leading-snug">
              Trypsin BP 48mg+ Bromelain 90mg+ Rutoside Trihydrate 100mg+ Diclofenac Sodium 50mg
            </p>
            <span className="text-[8.5px] sm:text-[10.5px] md:text-[12px] lg:text-[15px] font-extrabold tracking-wide text-[#232224] uppercase">
              TABLETS
            </span>
          </div>
        </div>

        {/* Pointed-Hex Highlight Banner */}
        <div className="flex justify-center pt-0.5 sm:pt-1">
          <div
            className="p-[2px] sm:p-[2.5px] w-full max-w-3xl sm:w-auto"
            style={{
              background:
                'linear-gradient(90deg, #e04d2f 0%, #f18d2f 26%, #2f7d4d 54%, #9c4295 82%, #e04d2f 100%)',
              clipPath: 'polygon(2.5% 0%, 97.5% 0%, 100% 50%, 97.5% 100%, 2.5% 100%, 0% 50%)',
            }}
          >
            <div
              className="bg-gradient-to-r from-[#fff8dc] via-[#fffdf0] to-[#fff5d8] px-4 sm:px-8 md:px-10 lg:px-14 py-1 sm:py-1.5 text-center"
              style={{
                clipPath: 'polygon(2.5% 0%, 97.5% 0%, 100% 50%, 97.5% 100%, 2.5% 100%, 0% 50%)',
              }}
            >
              <span className="text-[9.5px] sm:text-xs md:text-sm lg:text-[19px] font-black uppercase tracking-wide text-[#232224]">
                Advanced Relief From Pain, Swelling &amp; Inflammation
              </span>
            </div>
          </div>
        </div>

        {/* Main 2-Column Body */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-3.5 md:gap-4 lg:gap-6 items-end pt-0.5 sm:pt-1">
          {/* Left Half: Active Woman + 3 Glowing X-Ray Joint Insets */}
          <div className="sm:col-span-5 lg:col-span-6 relative flex items-center justify-center">
            <img
              src="/images/diclotryp_fort_art.jpg"
              alt="Active woman moving freely with glowing knee, shoulder, and lumbar spine relief insets"
              className="w-full max-w-[340px] sm:max-w-full lg:max-w-2xl h-auto object-contain rounded-xl mix-blend-multiply"
            />
          </div>

          {/* Right Half: 2x2 Ingredient Grid + Bottom Effective In & Packshot */}
          <div className="sm:col-span-7 lg:col-span-6 flex flex-col justify-between space-y-3 sm:space-y-4 lg:space-y-5">
            {/* 2x2 Ingredient Grid */}
            <div className="grid grid-cols-2 gap-x-2.5 sm:gap-x-4 lg:gap-x-6 gap-y-2.5 sm:gap-y-3.5 lg:gap-y-5">
              {INGREDIENTS.map((ingredient) => (
                <div key={ingredient.name} className="space-y-1 sm:space-y-1.5">
                  <h2 className="inline-block text-[11px] sm:text-xs md:text-sm lg:text-[18px] font-black uppercase tracking-tight text-[#27387d] border-b-2 border-[#27387d]/80 pb-0.5 leading-tight">
                    {ingredient.name}
                  </h2>
                  <ul className="space-y-0.5 sm:space-y-1 pt-0.5">
                    {ingredient.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start text-[9.5px] sm:text-[10.5px] md:text-[11.5px] lg:text-[13px] font-bold text-[#262527] leading-snug"
                      >
                        <TripleChevron />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom Row: Effective In + Real Product Packshot (always 2 cols side-by-side) */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:gap-4 items-end pt-1">
              {/* Effective In Badge + Dotted Bracket */}
              <div className="relative pt-3 sm:pt-3.5">
                <span className="absolute top-0 left-1.5 sm:left-2 inline-block px-3 sm:px-4 lg:px-5 py-0.5 sm:py-1 rounded-full bg-gradient-to-r from-[#7e3b8d] to-[#9b4ca3] text-white text-[10px] sm:text-xs md:text-sm lg:text-base font-bold shadow-xs">
                  Effective In
                </span>
                <div className="relative rounded-bl-2xl border-l-2 border-b-2 border-dotted border-[#9b4ca3] pt-3.5 sm:pt-4 pb-1.5 sm:pb-2 pl-2.5 sm:pl-3 pr-1">
                  <ul className="space-y-0.5 sm:space-y-1">
                    {INDICATIONS.map((indication) => (
                      <li
                        key={indication}
                        className="flex items-center gap-1.5 sm:gap-2 text-[9.5px] sm:text-[11px] md:text-xs lg:text-[14px] font-extrabold text-[#2b2a29] leading-snug"
                      >
                        <DottedArrow />
                        <span>{indication}</span>
                      </li>
                    ))}
                  </ul>
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 -bottom-[5px] w-2 h-2 bg-[#7e3b8d] rounded-[1px]"
                  />
                </div>
              </div>

              {/* Actual DICLOTRYP-FORT Box Cutout */}
              <div className="flex items-end justify-center sm:justify-end">
                <img
                  src={boxImageUrl}
                  alt="DICLOTRYP-FORT Tablets Pack"
                  className="w-32 sm:w-44 md:w-52 lg:w-64 h-auto object-contain drop-shadow-md"
                  onError={(e) => {
                    e.currentTarget.src = '/images/diclotryp_fort.png';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Solid Purple Edge Bar */}
      <div
        aria-hidden="true"
        className="relative z-20 h-2.5 sm:h-3 w-full"
        style={{
          background: 'linear-gradient(90deg, #a66cb0 0%, #8a5496 60%, #6b3e7c 100%)',
        }}
      />
    </div>
  );
}
