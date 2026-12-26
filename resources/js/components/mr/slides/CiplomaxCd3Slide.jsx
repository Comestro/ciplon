const BENEFITS = [
  {
    name: 'Alpha Lipoic Acid',
    desc: 'Provides antioxidant support and helps nerve health.',
  },
  {
    name: 'Benfotiamine',
    desc: 'Supports healthy nerve function and glucose metabolism.',
  },
  {
    name: 'Chromium',
    desc: 'Helps maintain healthy blood sugar levels.',
  },
  {
    name: 'Pyridoxine HCl',
    desc: 'Supports normal nerve function.',
  },
  {
    name: 'Folic Acid',
    desc: 'Supports red blood cell formation and nerve health.',
  },
  {
    name: 'Myo-Inositol',
    desc: 'Supports insulin sensitivity and metabolic health.',
  },
  {
    name: 'Mecobalamin',
    desc: 'Helps maintain nerve health and myelin formation.',
  },
  {
    name: 'Vitamin D3',
    desc: 'Supports calcium absorption and bone strength.',
  },
  {
    name: 'Calcium Carbonate',
    desc: 'Helps maintain strong bones and teeth.',
  },
];

const INDICATIONS = [
  'Diabetic Neuropathy',
  'Peripheral Neuropathy',
  'Nerve Health Support',
  'Nutritional Deficiencies',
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
      className="w-2.5 h-3.5 shrink-0 text-[#5b2a86]"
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

export default function CiplomaxCd3Slide({ boxImageUrl = '/images/diplomax_cd3.png' }) {
  return (
    <div className="relative w-full min-h-full flex-1 shrink-0 flex flex-col justify-between overflow-x-clip bg-gradient-to-br from-[#eef6fc] via-white to-[#f6f4fc] select-none">
      {/* Subtle geometric polygonal light facets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'radial-gradient(circle at 18% 72%, rgba(254, 240, 199, 0.45), transparent 42%), radial-gradient(circle at 82% 20%, rgba(219, 234, 254, 0.5), transparent 45%)',
        }}
      />

      {/* Top-Left Geometric Accent Ribbon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 120"
        className="pointer-events-none absolute top-0 left-0 w-24 sm:w-32 lg:w-40 h-auto z-10"
      >
        <polygon points="0,0 135,0 60,72 0,72" fill="#8b3f8c" opacity="0.88" />
        <polygon points="95,0 148,0 132,20 79,20" fill="#f3904f" />
        <polygon points="0,72 60,72 15,118 0,118" fill="#f3904f" opacity="0.92" />
        <polygon points="18,16 104,16 58,56 18,56" fill="#ffffff" opacity="0.22" />
      </svg>

      {/* Bottom-Right Geometric Accent Ribbon */}
      <svg
        aria-hidden="true"
        viewBox="0 0 160 95"
        className="pointer-events-none absolute bottom-2 right-0 w-20 sm:w-28 lg:w-32 h-auto z-10"
      >
        <polygon points="48,95 160,0 160,95" fill="#f3904f" opacity="0.95" />
        <polygon points="22,95 95,30 135,30 62,95" fill="#9c4295" opacity="0.85" />
      </svg>

      {/* Main Slide Content */}
      <div className="relative z-20 flex-1 flex flex-col justify-center px-3.5 sm:px-6 md:px-8 lg:px-14 pt-4 sm:pt-5 lg:pt-8 pb-4 sm:pb-5 lg:pb-6 space-y-2.5 sm:space-y-3 lg:space-y-4">
        {/* Top Header Block */}
        <div className="max-w-4xl mx-auto pl-6 sm:pl-10 lg:pl-10 space-y-0.5 sm:space-y-1">
          <p className="text-[13px] sm:text-base md:text-lg lg:text-2xl font-extrabold italic text-[#e31e24] tracking-tight leading-tight">
            Complete Nerve Care, Better Metabolic Health...
          </p>

          {/* Brand Wordmark + Orange Double Chevrons */}
          <div className="flex flex-wrap items-end gap-x-1.5 sm:gap-x-2.5 lg:gap-x-3">
            <div className="flex items-start leading-none">
              <span className="text-base sm:text-xl md:text-2xl lg:text-3xl font-serif font-bold text-[#2b2a29] mr-0.5 sm:mr-1 mt-0.5 sm:mt-1">
                &#8478;
              </span>
              <h1 className="text-[28px] sm:text-4xl md:text-[44px] lg:text-6xl xl:text-[66px] font-black italic tracking-tight text-[#333132] leading-[0.95]">
                CIPLOMAX CD3
              </h1>
              <sup className="text-[10px] sm:text-xs md:text-sm lg:text-base font-bold text-[#333132] ml-0.5 mt-1 sm:mt-1.5 lg:mt-2">
                TM
              </sup>
            </div>

            <div className="flex flex-col items-center leading-none pb-0.5">
              <svg
                aria-hidden="true"
                viewBox="0 0 110 64"
                className="w-10 sm:w-14 md:w-18 lg:w-24 h-auto"
              >
                <defs>
                  <linearGradient id="cd3Chev1" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#ef6c21" />
                    <stop offset="100%" stopColor="#f59a56" />
                  </linearGradient>
                  <linearGradient id="cd3Chev2" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#f6a66d" />
                    <stop offset="100%" stopColor="#fcc9a1" />
                  </linearGradient>
                </defs>
                <polygon points="4,4 28,4 54,32 28,60 4,60 30,32" fill="url(#cd3Chev1)" />
                <polygon points="48,4 72,4 98,32 72,60 48,60 74,32" fill="url(#cd3Chev2)" />
              </svg>
              <span className="text-[8px] sm:text-[10px] lg:text-xs font-extrabold tracking-widest text-[#333132] mt-0.5">
                TABLETS
              </span>
            </div>
          </div>

          {/* Composition Lines */}
          <div className="text-[9px] sm:text-[10px] md:text-[11px] lg:text-[13px] font-bold text-[#2b2a29] leading-snug pt-0.5">
            <p>
              Alpha Lipoic Acid 200mg+ Benfotiamine 150mg+ Chromium 200mcg+ Pyridoxine Hydrochloride 2mg+
            </p>
            <p>
              Folic Acid 1.5mg+ Myo-Inositol 100mg+Mecobalamin 1000mcg+ Vitamin D3 1000 IU+ Calcium Carbonate 500mg
            </p>
          </div>
        </div>

        {/* Center Highlight Banner */}
        <div className="flex justify-center pt-0.5 sm:pt-1">
          <div
            className="p-[2px] sm:p-[2.5px] max-w-2xl w-full sm:w-auto"
            style={{
              background: 'linear-gradient(90deg, #e34a2d 0%, #f59e0b 32%, #2f855a 68%, #9c4295 100%)',
              clipPath: 'polygon(2.5% 0%, 97.5% 0%, 100% 50%, 97.5% 100%, 2.5% 100%, 0% 50%)',
            }}
          >
            <div
              className="bg-gradient-to-r from-[#fff8e6] via-[#fffdf5] to-[#f8f3ff] px-4 sm:px-7 md:px-9 lg:px-10 py-1 sm:py-1.5 text-center"
              style={{
                clipPath: 'polygon(2.5% 0%, 97.5% 0%, 100% 50%, 97.5% 100%, 2.5% 100%, 0% 50%)',
              }}
            >
              <span className="text-[10px] sm:text-xs md:text-sm lg:text-lg font-black uppercase tracking-wide text-[#2b2a29]">
                Nourish Your Nerves, Support Your Health.
              </span>
            </div>
          </div>
        </div>

        {/* Main 2-Column Body */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-3.5 md:gap-4 lg:gap-5 items-end pt-0.5 sm:pt-1">
          {/* Left Half: Glowing Nerve, Neuron Inset & Runner Art */}
          <div className="sm:col-span-5 lg:col-span-6 relative flex items-center justify-center">
            <img
              src="/images/ciplomax_cd3_nerve_art.jpg"
              alt="Nerve care, neuron regeneration, and metabolic health illustration"
              className="w-full max-w-[300px] sm:max-w-full lg:max-w-xl h-auto object-contain rounded-xl mix-blend-multiply"
            />
          </div>

          {/* Right Half: Benefits Card + Effective In + Box Photo */}
          <div className="sm:col-span-7 lg:col-span-6 space-y-2.5 sm:space-y-3 lg:space-y-4">
            {/* Ingredient Benefits Box */}
            <div
              className="rounded-xl p-[2px] shadow-xs"
              style={{
                background: 'linear-gradient(135deg, #8b3f8c 0%, #c0588d 40%, #ef6c21 75%, #2f855a 100%)',
              }}
            >
              <ul className="bg-white/95 rounded-[10px] px-3 sm:px-3.5 md:px-4 lg:px-5 py-2 sm:py-2.5 lg:py-3.5 space-y-1 sm:space-y-1 lg:space-y-1.5">
                {BENEFITS.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-start text-[10px] sm:text-[10.5px] md:text-[11.5px] lg:text-[13px] leading-snug"
                  >
                    <TripleChevron />
                    <span>
                      <strong className="font-extrabold text-[#c83226]">{item.name} :</strong>{' '}
                      <span className="font-semibold text-[#232224]">{item.desc}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom Row: Effective In + Product Packshot */}
            <div className="grid grid-cols-2 sm:grid-cols-12 gap-2 sm:gap-2.5 lg:gap-3 items-end">
              {/* Effective In Badge + Dotted Bracket */}
              <div className="sm:col-span-6">
                <div className="relative pt-3 sm:pt-3.5">
                  <span className="absolute top-0 left-1.5 sm:left-2 inline-block px-3 sm:px-3.5 lg:px-4 py-0.5 sm:py-1 rounded-full bg-gradient-to-r from-[#7e3b8d] to-[#9b4ca3] text-white text-[10px] sm:text-xs lg:text-sm font-bold shadow-xs">
                    Effective In
                  </span>
                  <div className="rounded-bl-2xl border-l-2 border-b-2 border-dotted border-[#9b4ca3] pt-3.5 sm:pt-4 pb-1.5 sm:pb-2 pl-2.5 sm:pl-3 pr-1">
                    <ul className="space-y-1 sm:space-y-1.5">
                      {INDICATIONS.map((indication) => (
                        <li
                          key={indication}
                          className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] lg:text-[13px] font-bold text-[#2b2a29]"
                        >
                          <DottedArrow />
                          <span>{indication}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Actual CIPLOMAX CD3 Box Cutout */}
              <div className="sm:col-span-6 flex items-end justify-center sm:justify-end">
                <img
                  src={boxImageUrl}
                  alt="CIPLOMAX CD3 Tablets Pack"
                  className="w-36 sm:w-44 md:w-52 lg:w-60 h-auto object-contain drop-shadow-md"
                  onError={(e) => {
                    e.currentTarget.src = '/images/diplomax_cd3.png';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Orange-to-Purple Strip */}
      <div
        aria-hidden="true"
        className="relative z-20 h-2.5 w-full"
        style={{
          background: 'linear-gradient(90deg, #f3904f 0%, #f59a56 58%, #d45d79 86%, #9c4295 100%)',
        }}
      />
    </div>
  );
}
