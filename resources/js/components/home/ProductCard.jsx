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
      className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#c59324] hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer p-3 sm:p-4"
    >
      <div>
        {categoryName && (
          <div className="pb-2 border-b border-slate-100">
            <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#c59324] block truncate">
              {categoryName}
            </span>
          </div>
        )}

        <div className="relative w-full h-28 sm:h-40 bg-gradient-to-b from-slate-50/50 via-white to-slate-50/30 rounded-xl flex items-center justify-center p-2 my-1.5 overflow-hidden">
          {imageUrl && !imgError ? (
            <img
              src={imageUrl}
              alt={brandName}
              onError={() => setImgError(true)}
              loading="lazy"
              className="max-h-full max-w-full object-contain filter drop-shadow-sm group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[#c59324] group-hover:scale-105 transition-transform duration-200">
              {getDosageIcon(dosageForm)}
            </div>
          )}
        </div>

        <div className="space-y-1 pt-1">
          <h3 className="text-sm sm:text-base font-bold text-[#0c2340] group-hover:text-[#c59324] transition-colors line-clamp-1">
            {brandName}
          </h3>
          {genericName ? (
            <p className="text-[11px] text-slate-500 font-medium line-clamp-1 leading-snug">
              {genericName}
            </p>
          ) : (
            <p className="text-[11px] text-slate-400 font-medium line-clamp-1">
              Clinical formulation
            </p>
          )}
        </div>
      </div>

      <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-semibold text-slate-500">
        <span className="truncate">{dosageForm}</span>
        <span className="text-[#c59324] inline-flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform shrink-0">
          <span>View</span>
          <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </Link>
  );
}
