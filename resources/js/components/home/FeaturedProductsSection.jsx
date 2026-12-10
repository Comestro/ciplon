import { useState, useMemo } from 'react';
import { Link } from '@inertiajs/react';
import { ArrowRight, ShieldCheck, Pill, Eye, Sparkles } from 'lucide-react';
import Container from '../common/Container';
import { resolveProductImageUrl } from '../../utils/media';

export default function FeaturedProductsSection({ products = [], onOpenEnquiryModal }) {
  const [selectedFilter, setSelectedFilter] = useState('ALL');

  // Database products formatted for grid display
  const formattedItems = useMemo(() => {
    return (products || []).map((p, index) => {
      const imagePath = resolveProductImageUrl(p, '/images/pharma_product_boxes.jpg');

      return {
        id: p.id || p.slug || index,
        slug: p.slug || p.id,
        name: p.brand_name || p.name || 'Ciplon Formulation',
        image: imagePath,
        category: p.category?.name || 'Formulations',
        generic: p.generic_name || p.composition || 'Therapeutic formulation',
        dosageForm: p.dosage_form || 'Tablet / Capsule',
        strength: p.strength || 'Standard Dosage',
        description: p.short_description || p.description || 'WHO-GMP validated finished formulation.',
        isDatabase: true,
      };
    });
  }, [products]);

  // Unique categories for pills derived strictly from products
  const categoriesList = useMemo(() => {
    const set = new Set(['ALL']);
    (products || []).forEach((p) => {
      if (p.category?.name) set.add(p.category.name);
    });
    return Array.from(set);
  }, [products]);

  // Display items based on category filter
  const displayedItems = useMemo(() => {
    if (selectedFilter === 'ALL') {
      return formattedItems;
    }
    return formattedItems.filter((item) => item.category === selectedFilter);
  }, [formattedItems, selectedFilter]);

  return (
    <section id="products" className="pt-12 pb-10 sm:pt-16 sm:pb-12 bg-white border-b border-slate-100">
      <Container>
        {/* Section Header matching Intas: Bold Title + Accent Line */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#0c2340] uppercase">
            FEATURED PRODUCTS
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#c59324] to-[#dfad36] mx-auto mt-2 rounded-full" />
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto mt-3 leading-relaxed">
            WHO-GMP validated finished formulations manufactured with our certified partners Akums Drugs &amp; Pharmaceuticals Ltd. &amp; Walpar Wellness Pvt. Ltd.
          </p>
        </div>

        {/* Category Filter Pills (Flat & Clean, No Shadows) */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 mb-10 no-scrollbar">
          {categoriesList.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedFilter(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                selectedFilter === cat
                  ? 'bg-[#0c2340] text-white border border-[#0c2340]'
                  : 'bg-white text-slate-600 hover:text-[#c59324] hover:border-[#c59324] border border-slate-200'
              }`}
            >
              {cat === 'ALL' ? 'All Formulations' : cat}
            </button>
          ))}
        </div>

        {/* Product Cards Grid: Compact & Clean, Clickable to View Page (No Buttons) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 max-w-6xl mx-auto items-stretch">
          {displayedItems.map((item) => (
            <Link
              key={item.id}
              href={`/products/${item.slug || item.id}`}
              className="bg-white rounded-2xl border border-slate-200/90 hover:border-[#c59324] hover:shadow-md transition-all duration-300 flex flex-col justify-between group overflow-hidden p-3 sm:p-4 cursor-pointer"
            >
              <div>
                {/* Top Subtle Category */}
                <div className="flex items-center justify-between gap-1.5 pb-2 border-b border-slate-100">
                  <span className="font-bold text-[#c59324] uppercase tracking-wider text-[9px] sm:text-[10px] truncate">
                    {item.category}
                  </span>
                </div>

                {/* Compact Product Visual */}
                <div className="w-full h-28 sm:h-40 flex items-center justify-center p-2 my-1.5 bg-gradient-to-b from-slate-50/50 via-white to-slate-50/30 rounded-xl relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="max-h-full max-w-full object-contain filter drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                {/* Product Name & Salt */}
                <div className="space-y-1 pt-1">
                  <h3
                    className="text-sm sm:text-base font-bold text-[#0c2340] group-hover:text-[#c59324] transition-colors leading-tight tracking-tight line-clamp-1"
                    title={item.name}
                  >
                    {item.name}
                  </h3>

                  <p className="text-[11px] font-medium text-slate-500 leading-snug line-clamp-1">
                    {item.generic}
                  </p>
                </div>
              </div>

              {/* Minimal Footer Spec */}
              <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-semibold text-slate-500">
                <span className="truncate">{item.dosageForm}</span>
                <span className="text-[#c59324] inline-flex items-center gap-0.5 shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <span>View</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Global CTA Bar: Flat, Simple & Elegant (No Shadows) */}
        <div className="mt-8 sm:mt-10 text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-[#0c2340] hover:bg-[#c59324] text-white font-semibold text-xs sm:text-sm tracking-wider uppercase transition-colors cursor-pointer"
          >
            <span>Explore All Formulations</span>
            <ArrowRight className="w-4 h-4 text-[#dfad36]" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
