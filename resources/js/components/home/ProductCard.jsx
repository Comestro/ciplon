import { useState } from 'react';
import { Link } from '@inertiajs/react';
import { Pill, FlaskConical, Droplet, ArrowRight, ShieldCheck } from 'lucide-react';
import { resolveProductImageUrl } from '../../utils/media';

export default function ProductCard({ product }) {
  const [imgError, setImgError] = useState(false);

  if (!product) return null;

  const productId = product.id || product.product_code || product.productCode || product.slug;
  const brandName = product.brandName || product.brand_name || 'Pharmaceutical Formulation';
  const genericName = product.genericName || product.generic_name || '';
  const dosageForm = product.dosageForm || product.dosage_form || 'Solid Oral';
  const strength = product.strength || '';
  const categoryName = product.category?.name || (typeof product.category === 'string' ? product.category : '') || product.therapeuticArea || '';

  const imageUrl = resolveProductImageUrl(product);

  const getDosageIcon = (form = '') => {
    const safeForm = String(form || '').toLowerCase();
    if (safeForm.includes('capsule')) {
      return (
        <svg className="w-6 h-6 text-[#c59324]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-45 12 12)" />
          <line x1="8" y1="8" x2="16" y2="16" />
        </svg>
      );
    }
    if (safeForm.includes('syrup') || safeForm.includes('liquid') || safeForm.includes('suspension')) {
      return <FlaskConical className="w-6 h-6 text-[#c59324]" />;
    }
    if (safeForm.includes('drop')) {
      return <Droplet className="w-6 h-6 text-[#c59324]" />;
    }
    return <Pill className="w-6 h-6 text-[#c59324]" />;
  };

  return (
    <Link
      href={`/products/${productId}`}
      className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#c59324] hover:shadow-lg hover:shadow-slate-200/50 transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer"
    >
      <div>
        <div className="relative w-full h-32 sm:h-52 md:h-56 bg-gradient-to-b from-slate-50/50 via-white to-slate-50/30 border-b border-slate-100 flex items-center justify-center p-2.5 sm:p-4">
          <span className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider bg-[#0c2340] text-white">
            {dosageForm}
          </span>

          {strength && (
            <span className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10 inline-flex items-center px-2 py-0.5 sm:px-2.5 rounded-full text-[10px] sm:text-[11px] font-semibold text-[#0c2340] bg-amber-50 border border-amber-200/70">
              {strength}
            </span>
          )}

          {imageUrl && !imgError ? (
            <img
              src={imageUrl}
              alt={brandName}
              onError={() => setImgError(true)}
              loading="lazy"
              className="max-h-full max-w-full object-contain filter drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-slate-50/50 p-3 sm:p-4">
              <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[#c59324] group-hover:scale-105 transition-transform duration-200">
                {getDosageIcon(dosageForm)}
              </div>
            </div>
          )}
        </div>

        <div className="p-3 sm:p-5">
          {categoryName && (
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#c59324] block mb-0.5 sm:mb-1 truncate">
              {categoryName}
            </span>
          )}
          <h3 className="text-sm sm:text-base font-bold text-[#0c2340] group-hover:text-[#c59324] transition-colors line-clamp-1">
            {brandName}
          </h3>
          {genericName ? (
            <p className="text-[11px] sm:text-xs text-slate-600 font-medium line-clamp-1 sm:line-clamp-2 mt-1 sm:mt-1.5 leading-relaxed sm:min-h-[2.5rem]">
              {genericName}
            </p>
          ) : (
            <p className="text-[11px] sm:text-xs text-slate-400 font-medium line-clamp-1 mt-1 sm:mt-1.5">
              Clinical formulation monograph
            </p>
          )}
        </div>
      </div>

      <div className="px-3 sm:px-5 pb-3 sm:pb-4 pt-0">
        <div className="pt-2.5 sm:pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span className="font-semibold text-slate-600 truncate flex items-center gap-1 sm:gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="text-[10px] sm:text-[11px]">WHO-GMP</span>
          </span>
          <span className="text-[#c59324] font-bold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform shrink-0 text-[11px] sm:text-xs">
            <span>Dossier</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
