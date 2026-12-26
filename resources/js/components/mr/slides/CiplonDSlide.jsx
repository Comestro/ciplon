const INGREDIENTS = [
  {
    name: 'ESOMEPRAZOLE',
    points: [
      'Reduces excess stomach acid production.',
      'Helps relieve acidity, heartburn & acid reflux.',
    ],
  },
  {
    name: 'DOMPERIDONE',
    points: [
      'Improves gastric emptying and stomach movement.',
      'Helps relieve nausea, vomiting & bloating.',
    ],
  },
];

const INDICATIONS = [
  'GERD,',
  'Acidity',
  'Heartburn',
  'Nausea & Vomiting',
];

function TripleChevron() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center text-[#d81f2a] font-black text-[11px] sm:text-xs leading-none tracking-[-2px] shrink-0 mt-[3px] mr-1.5"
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
      className="w-2.5 h-3.5 shrink-0 text-[#7d3b8e]"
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

export default function CiplonDSlide({ boxImageUrl = '/images/ciplon_d.png' }) {
  return (
    <div className="relative w-full min-h-full flex-1 shrink-0 flex flex-col justify-between overflow-x-clip bg-gradient-to-br from-[#e6f3fa] via-[#f9fcfd] to-[#edf6ea] select-none">
      {/* Soft icy-blue to mint/cream radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 90%, rgba(215, 240, 205, 0.65), transparent 46%), radial-gradient(circle at 88% 14%, rgba(204, 229, 248, 0.58), transparent 45%), linear-gradient(125deg, rgba(255,255,255,0.58) 0%, rgba(232,244,252,0.18) 40%, rgba(255,255,255,0.52) 65%, rgba(220,239,214,0.38) 100%)',
        }}
      />

      {/* Subtle angular polygonal background facets */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 720"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-45"
      >
        <polygon points="0,0 380,0 130,270 0,180" fill="#d9eaf6" />
        <polygon points="900,0 1200,0 1200,260 980,190" fill="#d4e7f5" />
        <polygon points="0,540 430,680 170,720 0,720" fill="#dfeed6" />
        <polygon points="780,720 1200,470 1200,720" fill="#d5ead1" />
        <polygon points="480,0 740,0 600,190" fill="#e9f4fa" opacity="0.6" />
      </svg>

      {/* Top-Left Geometric Teal/Mint Accent Ribbon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 190 120"
        className="pointer-events-none absolute top-0 left-0 w-24 sm:w-32 lg:w-40 h-auto z-10"
      >
        <polygon points="0,0 140,0 56,82 0,82" fill="#14696d" opacity="0.95" />
        <polygon points="46,0 108,0 24,82 0,82 0,46" fill="#46ae85" opacity="0.9" />
        <polygon points="100,0 156,0 142,16 86,16" fill="#14696d" opacity="0.92" />
        <polygon points="0,82 38,82 0,120" fill="#14696d" opacity="0.95" />
        <polygon points="16,42 74,42 48,66 16,66" fill="#d7f2e5" opacity="0.82" />
      </svg>

      {/* Bottom-Right Geometric Teal/Mint Accent Ribbon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 170 95"
        className="pointer-events-none absolute bottom-2 right-0 w-20 sm:w-28 lg:w-36 h-auto z-10"
      >
        <polygon points="62,95 170,0 170,95" fill="#14696d" opacity="0.96" />
        <polygon points="28,95 102,28 140,28 66,95" fill="#45ab84" opacity="0.9" />
        <polygon points="0,95 54,48 84,48 30,95" fill="#9ed8be" opacity="0.72" />
      </svg>

      {/* Main Slide Content */}
      <div className="relative z-20 flex-1 flex flex-col justify-center px-3.5 sm:px-6 md:px-8 lg:px-14 pt-4 sm:pt-5 lg:pt-7 pb-3 sm:pb-4 lg:pb-5 space-y-2.5 sm:space-y-3 lg:space-y-3.5">
        {/* Top Header Block */}
        <div className="w-full max-w-4xl mx-auto pl-6 sm:pl-10 lg:pl-6 space-y-0.5 sm:space-y-1">
          {/* Tagline */}
          <p className="text-[12px] sm:text-base md:text-lg lg:text-2xl font-extrabold text-[#d81f2a] tracking-tight leading-tight">
            Dual Action for Fast Acid Relief &amp; Lasting Gastric Comfort...
          </p>

          {/* Wordmark + Composition stacked cleanly to share width */}
          <div className="w-fit max-w-full">
            <div className="flex items-start leading-none pt-0.5">
              <span
                className="text-base sm:text-xl md:text-2xl lg:text-3xl font-serif font-bold text-[#2b2a29] mr-0.5 sm:mr-1 mt-0.5 sm:mt-1.5"
                aria-hidden="true"
              >
                &#8478;
              </span>
              <h1 className="text-[36px] sm:text-6xl md:text-[72px] lg:text-[92px] xl:text-[106px] font-black tracking-tight leading-[0.86] uppercase">
                <span className="text-[#14696d]">CIPLON</span>
                <span className="text-[#e4c328]">-D</span>
              </h1>
              <sup className="text-[10px] sm:text-xs md:text-sm lg:text-lg font-bold text-[#2b2a29] ml-0.5 mt-1 sm:mt-2 lg:mt-2.5">
                TM
              </sup>
            </div>

            {/* Composition line directly below wordmark */}
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 pt-1 sm:pt-1.5 pl-4 sm:pl-6 md:pl-7 text-[10px] sm:text-xs md:text-[13px] lg:text-[15px] font-extrabold text-[#232224]">
              <span>Esomeprazole 40mg (EC)+ Domperidone 30mg (SR)</span>
              <span className="tracking-wide uppercase">CAPSULES</span>
            </div>
          </div>
        </div>

        {/* Pointed-Hex Highlight Banner */}
        <div className="flex justify-center pt-0.5 sm:pt-1">
          <div
            className="p-[2px] sm:p-[2.5px] max-w-3xl w-full sm:w-auto"
            style={{
              background:
                'linear-gradient(90deg, #e0472a 0%, #ef6c21 22%, #6d8538 50%, #e07b26 78%, #d83d29 100%)',
              clipPath: 'polygon(2.2% 0%, 97.8% 0%, 100% 50%, 97.8% 100%, 2.2% 100%, 0% 50%)',
            }}
          >
            <div
              className="bg-gradient-to-r from-[#fff8e4] via-[#fffdf6] to-[#fff6df] px-4 sm:px-8 md:px-10 lg:px-12 py-1 sm:py-1.5 text-center"
              style={{
                clipPath: 'polygon(2.2% 0%, 97.8% 0%, 100% 50%, 97.8% 100%, 2.2% 100%, 0% 50%)',
              }}
            >
              <span className="text-[9.5px] sm:text-xs md:text-sm lg:text-lg font-black uppercase tracking-wide text-[#232224]">
                SOOTHE ACIDITY, CONTROL REFLUX, RESTORE DIGESTIVE COMFORT.
              </span>
            </div>
          </div>
        </div>

        {/* Main 2-Column Body */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 lg:gap-6 items-end pt-0.5 sm:pt-1">
          {/* Left Half: Translucent Torso & Bubbling Acid Stomach Art */}
          <div className="sm:col-span-6 relative flex items-center justify-center">
            <img
              src="/images/ciplon_d_art.jpg"
              alt="Gastrointestinal acid relief and protective cooling stomach illustration"
              className="w-full max-w-[320px] sm:max-w-full lg:max-w-[540px] h-auto object-contain rounded-xl mix-blend-multiply"
            />
          </div>

          {/* Right Half: Ingredient Sections + Effective In + Box Packshot */}
          <div className="sm:col-span-6 space-y-2.5 sm:space-y-3 lg:space-y-4">
            {/* Slanted Deep-Teal Ribbon Ingredient Blocks */}
            <div className="space-y-2.5 sm:space-y-3 lg:space-y-3.5">
              {INGREDIENTS.map((item) => (
                <div key={item.name} className="space-y-1">
                  <div className="inline-block">
                    <div
                      className="bg-gradient-to-r from-[#14696d] via-[#177276] to-[#1a7b7f] text-white font-black uppercase tracking-wider text-[11px] sm:text-xs md:text-sm lg:text-[15px] pl-2.5 sm:pl-3 pr-5 sm:pr-7 py-0.5 sm:py-1 shadow-xs"
                      style={{
                        clipPath: 'polygon(0 0, 100% 0, 91% 100%, 0 100%)',
                      }}
                    >
                      {item.name}
                    </div>
                  </div>
                  <ul className="space-y-0.5 sm:space-y-1 pl-0.5">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start text-[11px] sm:text-xs md:text-[13px] lg:text-[15px] font-semibold text-[#232224] leading-snug"
                      >
                        <TripleChevron />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom Row: Effective In + Real Product Box Cutout */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 items-end pt-1 sm:pt-2">
              {/* Effective In Badge + Dotted Bracket */}
              <div className="relative pt-3 sm:pt-3.5">
                <span className="absolute top-0 left-1.5 sm:left-2 inline-block px-3 sm:px-4 lg:px-5 py-0.5 sm:py-1 rounded-full bg-gradient-to-r from-[#8b2b8c] to-[#a8429e] text-white text-[10px] sm:text-xs lg:text-sm font-bold shadow-xs">
                  Effective In
                </span>
                <div className="relative rounded-bl-2xl border-l-2 border-b-2 border-dotted border-[#9b4ca3] pt-3.5 sm:pt-4 pb-1.5 sm:pb-2 pl-2.5 sm:pl-3 pr-2">
                  <ul className="space-y-1 sm:space-y-1.5">
                    {INDICATIONS.map((indication) => (
                      <li
                        key={indication}
                        className="flex items-center gap-1.5 sm:gap-2 text-[10.5px] sm:text-xs lg:text-[14px] font-bold text-[#2b2a29]"
                      >
                        <DottedArrow />
                        <span>{indication}</span>
                      </li>
                    ))}
                  </ul>
                  {/* Subtle purple terminal dot on the bottom dotted bracket */}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-[4px] right-0 w-1.5 h-1.5 rounded-full bg-[#8b2b8c]"
                  />
                </div>
              </div>

              {/* Actual CIPLON-D Transparent Box Cutout */}
              <div className="flex items-end justify-center sm:justify-end">
                <img
                  src={boxImageUrl}
                  alt="CIPLON-D Capsules Pack"
                  className="w-36 sm:w-44 md:w-52 lg:w-64 h-auto object-contain drop-shadow-md"
                  onError={(e) => {
                    e.currentTarget.src = '/images/ciplon_d.png';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Solid Deep Teal Edge Bar with Subtle Mint Accent */}
      <div
        aria-hidden="true"
        className="relative z-20 h-2.5 sm:h-3 w-full bg-[#14696d] overflow-hidden"
      >
        <div
          className="absolute right-0 top-0 h-full w-24 sm:w-32 bg-[#45ab84]"
          style={{ clipPath: 'polygon(18% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
        />
      </div>
    </div>
  );
}
