import { useState } from 'react';
import { ZoomIn, X, CheckCircle2 } from 'lucide-react';

const PROOF_ITEMS = [
  {
    brand: "Dr. Reddy's",
    product: 'Zovanta-DSR',
    image: '/images/trust_dr_reddys_akums.jpg?v=2',
    plant: 'Pure & Cure Healthcare Pvt. Ltd. (Akums Group), Haridwar',
  },
  {
    brand: 'Macleods',
    product: 'Macleods Pharmaceuticals',
    image: '/images/trust_macleods_akums.jpg?v=2',
    plant: 'Pure & Cure Healthcare Pvt. Ltd. (Akums Group), Haridwar',
  },
  {
    brand: 'INTAS',
    product: 'Gabapin NT 300',
    image: '/images/trust_intas_akums.jpg?v=2',
    plant: 'Pure & Cure Healthcare Pvt. Ltd. (Akums Group), Haridwar',
  },
];

export default function ManufacturerTrustProof() {
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <section className="border-t border-slate-100 pt-8 mt-8">
      <div className="rounded-3xl bg-gradient-to-br from-[#0c2340] via-[#091c34] to-[#061324] p-4 sm:p-6 text-white border border-[#c59324]/30 shadow-xl">
        {/* Minimal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-5">
          <h3 className="text-base sm:text-xl font-bold tracking-tight text-white">
            Same Manufacturer as India&apos;s Top Brands
          </h3>

          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-xl px-2.5 py-1.5">
            <div className="bg-white rounded-md p-1 shrink-0">
              <img src="/images/akums_logo.png" alt="Akums" className="h-5 w-auto object-contain" />
            </div>
            <span className="text-[11px] font-bold text-[#dfad36]">Akums • Pure &amp; Cure</span>
          </div>
        </div>

        {/* 3 Clean Magnifier Wrapper Proof Cards */}
        <div className="flex md:grid md:grid-cols-3 gap-3.5 sm:gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-1 md:pb-0">
          {PROOF_ITEMS.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group w-[80vw] sm:w-[60vw] md:w-auto shrink-0 snap-center text-left rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#dfad36]/60 overflow-hidden transition-all duration-300 flex flex-col cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                <img
                  src={item.image}
                  alt={`${item.brand} manufactured by Pure & Cure Healthcare (Akums)`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/70 text-white text-[10px] font-semibold backdrop-blur-xs">
                  <ZoomIn className="w-3 h-3 text-[#dfad36]" />
                  <span>Zoom</span>
                </span>
              </div>

              <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-bold text-white group-hover:text-[#dfad36] transition-colors truncate">
                  {item.brand} <span className="text-slate-400 font-normal">• {item.product}</span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Screen Zoom Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#0c2340] rounded-2xl overflow-hidden border border-[#dfad36]/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <h4 className="text-sm font-bold text-white">
                {lightboxItem.brand} — {lightboxItem.product}
              </h4>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                aria-label="Close zoom preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.brand}
                className="w-full max-h-[75vh] object-contain"
              />
            </div>
            <div className="px-4 py-2.5 bg-[#071527] text-xs text-slate-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{lightboxItem.plant}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
