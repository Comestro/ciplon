import { useState } from 'react';
import { ZoomIn, X, CheckCircle2 } from 'lucide-react';

const PROOF_ITEMS = [
  {
    brand: "Dr. Reddy's",
    brandLogo: '/images/brand_dr_reddys.jpg',
    product: 'Zovanta-DSR',
    image: '/images/trust_dr_reddys_akums.jpg?v=3',
    plant: 'Pure & Cure Healthcare Pvt. Ltd. (Akums Group), Haridwar',
  },
  {
    brand: 'Macleods',
    brandLogo: '/images/brand_macleods.jpg',
    product: 'Macleods Pharmaceuticals',
    image: '/images/trust_macleods_akums.jpg?v=3',
    plant: 'Pure & Cure Healthcare Pvt. Ltd. (Akums Group), Haridwar',
  },
  {
    brand: 'INTAS',
    brandLogo: '/images/brand_intas.jpg',
    product: 'Gabapin NT 300',
    image: '/images/trust_intas_akums.jpg?v=3',
    plant: 'Pure & Cure Healthcare Pvt. Ltd. (Akums Group), Haridwar',
  },
];

export default function ManufacturerTrustProof({ compact = false }) {
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <section className={compact ? '' : 'border-t border-slate-100 pt-6 mt-6'}>
      {/* Minimal Header — No Outer Box */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h3 className="text-sm sm:text-lg font-bold tracking-tight text-[#0c2340]">
          Same Manufacturer as India&apos;s Top Brands
        </h3>

        <div className="inline-flex items-center gap-2.5">
          <img src="/images/akums_logo.png" alt="Akums" className="h-8 sm:h-9 w-auto object-contain" />
          <span className="text-xs font-bold text-[#c59324]">Akums • Pure &amp; Cure</span>
        </div>
      </div>

      {/* 3 Clean Magnifier Wrapper Proof Items */}
      <div className="flex md:grid md:grid-cols-3 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-1 md:pb-0">
        {PROOF_ITEMS.map((item, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setLightboxItem(item)}
            className="group w-[80vw] sm:w-[60vw] md:w-auto shrink-0 snap-center text-left flex flex-col cursor-pointer"
          >
            <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80 group-hover:border-[#c59324] transition-colors">
              <img
                src={item.image}
                alt={`${item.brand} manufactured by Pure & Cure Healthcare (Akums)`}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/95 text-[#0c2340] border border-slate-200 text-[10px] font-semibold shadow-xs">
                <ZoomIn className="w-3 h-3 text-[#c59324]" />
                <span>Zoom</span>
              </span>
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2">
              <img
                src={item.brandLogo}
                alt={item.brand}
                className="h-6 sm:h-7 w-auto object-contain rounded"
              />
              <span className="text-xs font-semibold text-slate-600 group-hover:text-[#c59324] transition-colors truncate">
                {item.product}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Full-Screen Zoom Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
              <h4 className="text-sm font-bold text-[#0c2340]">
                {lightboxItem.brand} — {lightboxItem.product}
              </h4>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
                aria-label="Close zoom preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-slate-950 flex items-center justify-center">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.brand}
                className="w-full max-h-[75vh] object-contain"
              />
            </div>
            <div className="px-4 py-2.5 bg-slate-50 text-xs text-slate-700 flex items-center gap-2 border-t border-slate-100">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{lightboxItem.plant}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
