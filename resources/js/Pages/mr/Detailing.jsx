import { useState, useEffect, useRef } from 'react';
import { Link } from '@inertiajs/react';
import {
  Play,
  GripVertical,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  CheckCircle2,
  ShieldCheck,
  Factory,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
  X,
  Stethoscope,
  Clock,
  FlaskConical,
  Award,
  Calendar
} from 'lucide-react';
import MRLayout from '../../layouts/MR/MRLayout';
import ManufacturerTrustProof from '../../components/common/ManufacturerTrustProof';
import ThreeSlideBackground from '../../components/mr/ThreeSlideBackground';
import toast from 'react-hot-toast';
import { resolveProductImageUrl } from '../../utils/media';

const AKUMS_PROOF_ITEMS = [
  {
    brand: "Dr. Reddy's",
    brandLogo: '/images/brand_dr_reddys.jpg',
    product: 'Zovanta-DSR',
    image: '/images/trust_dr_reddys_akums.jpg?v=3',
  },
  {
    brand: 'Macleods',
    brandLogo: '/images/brand_macleods.jpg',
    product: 'Macleods Pharmaceuticals',
    image: '/images/trust_macleods_akums.jpg?v=3',
  },
  {
    brand: 'INTAS',
    brandLogo: '/images/brand_intas.jpg',
    product: 'Gabapin NT 300',
    image: '/images/trust_intas_akums.jpg?v=3',
  },
];

export default function Detailing({ products = [], doctors = [], company = {}, greeting = null }) {
  // Setup State
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [orderedProducts, setOrderedProducts] = useState([]);
  const [selectedProductIds, setSelectedProductIds] = useState(new Set());
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Drag and drop state
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);

  // Slideshow Presentation State
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [timeGreeting, setTimeGreeting] = useState('Good Day');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setTimeGreeting('Good Morning');
    } else if (hour < 17) {
      setTimeGreeting('Good Afternoon');
    } else {
      setTimeGreeting('Good Evening');
    }
  }, [isPlaying]);

  // Touch Swipe Gesture Tracking
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchDeltaX = useRef(0);

  // Initialize ordered products from database props
  useEffect(() => {
    if (products && products.length > 0) {
      setOrderedProducts(products);
      setSelectedProductIds(new Set(products.map((p) => p.id)));
    }
  }, [products]);

  // Selected Doctor details
  const selectedDoctor = doctors.find((d) => String(d.id) === String(selectedDoctorId));

  // Products included in the presentation based on selection
  const includedProducts = orderedProducts.filter((p) => selectedProductIds.has(p.id));

  // Slides:
  // Slide 0: Time-Based Doctor Greeting
  // Slide 1: Company Logo & Brand Intro
  // Slide 2: Manufacturing Facility #1 (Pure & Cure Healthcare - Subsidiary of Akums)
  // Slide 3: Manufacturing Facility #2 (Walpar Wellness)
  // Slide 4 ... N+3: Product Slides (arranged order)
  // Final Slide: Recap
  const pairedProducts = includedProducts.length > 0 ? includedProducts : orderedProducts;

  const hasGreeting = Boolean(greeting?.enabled && greeting?.message?.trim());
  const slides = [
    {
      type: 'greeting',
      id: 'slide-greeting',
      message: hasGreeting ? greeting.message.trim() : null,
      logo_url: greeting?.logo_url || null,
    },
    { type: 'brand_intro', id: 'slide-brand' },
    ...AKUMS_PROOF_ITEMS.map((proof, idx) => ({
      type: 'manufacturing_akums_pair',
      id: `slide-mfg-akums-${idx}`,
      proof,
      product: pairedProducts.length > 0 ? pairedProducts[idx % pairedProducts.length] : null,
    })),
    { type: 'manufacturing_competitors', id: 'slide-mfg' },
    ...includedProducts.map((p) => ({ type: 'product', id: `prod-${p.id}`, data: p })),
    { type: 'recap', id: 'slide-recap' },
  ];

  const totalSlides = slides.length;

  // Toggle individual product selection
  const handleToggleProduct = (id) => {
    setSelectedProductIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        if (next.size === 1) {
          toast.error('Keep at least one product selected.');
          return prev;
        }
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Move product up/down
  const handleMoveProduct = (index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= orderedProducts.length) return;

    setOrderedProducts((prev) => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[targetIndex];
      next[targetIndex] = temp;
      return next;
    });
  };

  // Drag and Drop Handlers
  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    if (e.target) {
      e.target.style.opacity = '0.5';
    }
  };

  const handleDragEnd = (e) => {
    if (e.target) {
      e.target.style.opacity = '1';
    }
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDrop = (e, targetIndex) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) return;

    setOrderedProducts((prev) => {
      const next = [...prev];
      const draggedItem = next.splice(draggedIndex, 1)[0];
      next.splice(targetIndex, 0, draggedItem);
      return next;
    });

    setDraggedIndex(null);
    setDragOverIndex(null);
    toast.success('Slide order updated');
  };

  // Reset to original database order
  const handleResetOrder = () => {
    setOrderedProducts([...products]);
    setSelectedProductIds(new Set(products.map((p) => p.id)));
    toast.success('Restored default order');
  };

  // Launch Presentation
  const handleStartPresentation = () => {
    if (includedProducts.length === 0) {
      toast.error('Select at least one product.');
      return;
    }
    setCurrentSlideIndex(0);
    setIsPlaying(true);
  };

  // Exit Presentation
  const handleExitPresentation = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setIsPlaying(false);
  };

  // Toggle Fullscreen
  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  // Slide Navigation
  const goToNextSlide = () => {
    if (currentSlideIndex < totalSlides - 1) {
      setCurrentSlideIndex((prev) => prev + 1);
    }
  };

  const goToPrevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex((prev) => prev - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    if (!isPlaying) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        goToNextSlide();
      } else if (e.key === 'ArrowLeft') {
        goToPrevSlide();
      } else if (e.key === 'Escape') {
        handleExitPresentation();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, currentSlideIndex, totalSlides]);

  // Touch Swipe Gesture Detection for Mobile / Tablet
  const handleTouchStart = (e) => {
    if (!isPlaying) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchDeltaX.current = 0;
  };

  const handleTouchMove = (e) => {
    if (!isPlaying) return;
    const currentX = e.touches[0].clientX;
    touchDeltaX.current = currentX - touchStartX.current;
  };

  const handleTouchEnd = () => {
    if (!isPlaying) return;
    const threshold = 40;
    if (touchDeltaX.current < -threshold) {
      goToNextSlide();
    } else if (touchDeltaX.current > threshold) {
      goToPrevSlide();
    }
    touchDeltaX.current = 0;
  };

  // Categories list
  const categoriesList = ['all', ...new Set(products.map((p) => p.category?.name).filter(Boolean))];

  const filteredOrderedProducts = orderedProducts.filter((product) => {
    if (categoryFilter === 'all') return true;
    return product.category?.name === categoryFilter;
  });

  const logoUrl = company?.logo_url || company?.logo || '/images/ciplon_logo.png';

  return (
    <MRLayout title="Doctor Slide Show">
      <div className="space-y-4 pb-12">

        {/* 1. TOP BAR: Simple, Flat, No Shadow */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Doctor Slide Show
              </h1>
              <p className="text-xs text-slate-500">
                Sort medicines for doctor, then start presentation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <select
                value={selectedDoctorId}
                onChange={(e) => setSelectedDoctorId(e.target.value)}
                className="py-2 px-3 bg-slate-50/50 border border-slate-200/80 rounded-xl text-xs text-slate-800 font-medium focus:outline-none focus:ring-1 focus:ring-slate-900 cursor-pointer"
              >
                <option value="">General Physician</option>
                {doctors.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name} {doc.specialization ? `(${doc.specialization})` : ''}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleStartPresentation}
                className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs shadow-xs transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white text-white" />
                <span>Start Slideshow ({totalSlides} Slides)</span>
              </button>
            </div>
          </div>
        </div>

        {/* 2. COMPACT OPENING SLIDES INDICATOR: Flat, Minimal Text */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div className="bg-white rounded-lg border border-slate-200 px-3.5 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center">
                1
              </span>
              <span className="font-semibold text-slate-800">Slide 1: Brand Logo &amp; Heritage</span>
            </div>
            <img
              src={logoUrl}
              alt="Ciplon Logo"
              className="h-5 w-auto object-contain opacity-80"
              onError={(e) => {
                e.currentTarget.src = '/images/ciplon_logo.png';
              }}
            />
          </div>

          <div className="bg-white rounded-lg border border-slate-200 px-3.5 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center">
                2
              </span>
              <span className="font-semibold text-slate-800">Slide 3: Pure &amp; Cure (Akums Drugs)</span>
            </div>
            <img
              src="/images/akums_logo.png"
              alt="Akums Logo"
              className="h-5 w-auto object-contain"
            />
          </div>

          <div className="bg-white rounded-lg border border-slate-200 px-3.5 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-6 h-6 rounded bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center">
                3
              </span>
              <span className="font-semibold text-slate-800">Slide 4: Walpar Wellness (WHO-GMP)</span>
            </div>
            <img
              src="/images/walpar_logo.png"
              alt="Walpar Logo"
              className="h-5 w-auto object-contain"
            />
          </div>
        </div>

        {/* 3. MEDICINE SLIDES HEADER & FILTER */}
        <div className="flex items-center justify-between pt-1">
          <div className="text-xs font-semibold text-slate-700">
            Medicine Slides ({includedProducts.length} selected)
          </div>

          <div className="flex items-center gap-2 text-xs">
            {categoriesList.length > 2 && (
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="py-1 px-2.5 bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none cursor-pointer"
              >
                {categoriesList.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
            )}

            <button
              type="button"
              onClick={handleResetOrder}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-slate-900 cursor-pointer"
              title="Reset order"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* 4. PRODUCT CARDS: Simple, Flat, No Shadows, Clean Text */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredOrderedProducts.map((product) => {
            const actualIndex = orderedProducts.findIndex((p) => p.id === product.id);
            const isIncluded = selectedProductIds.has(product.id);
            const slideNumber = actualIndex + 4; // #1 is brand, #2 is Walpar, #3 is Pure & Cure (Akums)
            const isBeingDragged = draggedIndex === actualIndex;
            const isDragTarget = dragOverIndex === actualIndex;

            const imageUrl = resolveProductImageUrl(product, '/images/ciplon_d.png');

            return (
              <div
                key={product.id}
                draggable
                onDragStart={(e) => handleDragStart(e, actualIndex)}
                onDragEnd={handleDragEnd}
                onDragOver={(e) => handleDragOver(e, actualIndex)}
                onDrop={(e) => handleDrop(e, actualIndex)}
                className={`rounded-xl bg-white border p-3 select-none transition-colors ${
                  isBeingDragged
                    ? 'opacity-40 border-dashed border-slate-400'
                    : isDragTarget
                    ? 'border-slate-800 bg-slate-50'
                    : isIncluded
                    ? 'border-slate-200 hover:border-slate-300'
                    : 'border-slate-200 bg-slate-50/70 opacity-50'
                }`}
              >
                {/* Header: Slide Number + Move Arrows + Drag handle */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <span className="w-6 h-6 rounded bg-slate-100 text-slate-800 font-bold text-xs flex items-center justify-center">
                    {slideNumber}
                  </span>

                  <div className="flex items-center gap-1 text-slate-400">
                    <button
                      type="button"
                      onClick={() => handleMoveProduct(actualIndex, -1)}
                      disabled={actualIndex === 0}
                      className="p-1 rounded hover:text-slate-800 disabled:opacity-20 cursor-pointer"
                      title="Move up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveProduct(actualIndex, 1)}
                      disabled={actualIndex === orderedProducts.length - 1}
                      className="p-1 rounded hover:text-slate-800 disabled:opacity-20 cursor-pointer"
                      title="Move down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <span className="cursor-grab hover:text-slate-800 px-0.5">
                      <GripVertical className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                {/* Body: Product Image + Brand & Salt (Clean, Simple) */}
                <div className="py-2.5 flex items-center gap-3">
                  <div className="w-14 h-14 rounded-lg bg-slate-50 border border-slate-100 p-1 flex items-center justify-center shrink-0">
                    <img
                      src={imageUrl}
                      alt={product.brand_name}
                      className="max-h-full max-w-full object-contain"
                      onError={(e) => {
                        e.currentTarget.src = '/images/ciplon_d.png';
                      }}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-slate-900 truncate">
                      {product.brand_name}
                    </h4>
                    <p className="text-xs text-slate-500 truncate mt-0.5" title={product.generic_name}>
                      {product.generic_name}
                    </p>
                  </div>
                </div>

                {/* Footer: Checkbox only */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600">
                    <input
                      type="checkbox"
                      checked={isIncluded}
                      onChange={() => handleToggleProduct(product.id)}
                      className="w-3.5 h-3.5 rounded text-slate-900 focus:ring-0 cursor-pointer"
                    />
                    <span>{isIncluded ? 'Included' : 'Skip'}</span>
                  </label>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* ===================================================================== */}
      {/* FULLSCREEN PRESENTATION MODE (WHITE BACKGROUND, NO SHADOW, MINIMAL)  */}
      {/* ===================================================================== */}
      {isPlaying && (
        <div
          className="fixed inset-0 z-50 bg-white text-slate-900 flex flex-col select-none overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Three.js 3D Animated Molecular Background */}
          <ThreeSlideBackground slideIndex={currentSlideIndex} />

          {/* Top Bar: Clean, Flat, Border Only */}
          <div className="relative z-10 h-13 px-4 sm:px-6 border-b border-slate-200 flex items-center justify-between shrink-0 bg-white/85 backdrop-blur-xs">
            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-mono font-bold text-xs border border-slate-200">
                {currentSlideIndex + 1} / {totalSlides}
              </span>
              <span className="text-xs text-slate-600 hidden sm:inline font-medium">
                {selectedDoctor ? `Dr. ${selectedDoctor.name}` : 'Doctor Detailing'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleFullscreen}
                className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                title="Fullscreen"
              >
                {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={handleExitPresentation}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Exit</span>
              </button>
            </div>
          </div>

          {/* Simple Progress line */}
          <div className="h-0.5 bg-slate-100 w-full relative shrink-0">
            <div
              className="h-full bg-slate-800 transition-all duration-200"
              style={{ width: `${((currentSlideIndex + 1) / totalSlides) * 100}%` }}
            />
          </div>

          {/* SLIDE CANVAS: Full Screen Width, Spacious, Complete Details */}
          <div className="relative z-10 flex-1 overflow-y-auto p-4 sm:p-8 lg:p-12 flex items-center justify-center">
            <div className="w-full max-w-6xl">

              {/* ------------------------------------------------------------- */}
              {/* SLIDE 1: TIME-BASED DOCTOR GREETING                           */}
              {/* ------------------------------------------------------------- */}
              {slides[currentSlideIndex].type === 'greeting' && (
                <div className="py-12 sm:py-20 text-center space-y-6 max-w-3xl mx-auto">
                  <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200/70 text-[#c59324] flex items-center justify-center mx-auto">
                    <Stethoscope className="w-8 h-8 stroke-[1.8]" />
                  </div>

                  <div className="space-y-3">
                    <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#c59324]">
                      {timeGreeting}
                    </span>
                    <h1 className="text-4xl sm:text-6xl font-extrabold text-[#0c2340] tracking-tight leading-tight">
                      Hello {selectedDoctor ? `Dr. ${selectedDoctor.name}` : 'Doctor'}!
                    </h1>
                    {selectedDoctor?.specialization && (
                      <p className="text-sm sm:text-base font-medium text-slate-500">
                        {selectedDoctor.specialization}
                        {selectedDoctor.clinic_hospital_name ? ` • ${selectedDoctor.clinic_hospital_name}` : ''}
                      </p>
                    )}
                  </div>

                  <p className="text-sm sm:text-base text-slate-500 max-w-md mx-auto leading-relaxed">
                    {slides[currentSlideIndex].message || "Thank you for your valuable time. Let's explore Ciplon Pharma's WHO-GMP validated formulations."}
                  </p>
                </div>
              )}

              {/* ------------------------------------------------------------- */}
              {/* SLIDE 2: COMPANY LOGO & BRAND (Minimal, Elegant, Big Logo)    */}
              {/* ------------------------------------------------------------- */}
              {slides[currentSlideIndex].type === 'brand_intro' && (
                <div className="py-6 sm:py-10 text-center space-y-6 max-w-4xl mx-auto">
                  {/* Company Logo (Extra Large, Crisp, Borderless) */}
                  <div className="flex items-center justify-center">
                    <img
                      src={logoUrl}
                      alt={company?.name || 'Ciplon Pharma'}
                      className="h-44 sm:h-64 lg:h-72 w-auto object-contain"
                      onError={(e) => {
                        e.currentTarget.src = '/images/ciplon_logo.png';
                      }}
                    />
                  </div>

                  <p className="text-base sm:text-xl font-medium text-slate-600 tracking-wide">
                    Science Into Smiles
                  </p>

                  {/* Verified Badges & Official Licensing Below Logo */}
                  <div className="pt-4 border-t border-slate-100 max-w-2xl mx-auto space-y-3">
                    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs font-semibold">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/70">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>ISO 9001:2015 Certified</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-[#0c2340] border border-amber-200/70">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#c59324]" />
                        <span>WHO-GMP Partnered</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 text-slate-700 border border-slate-200/80">
                        <Award className="w-3.5 h-3.5 text-[#c59324]" />
                        <span>FSSAI: {company?.fssai_lic_no || '10426340000172'}</span>
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[11px] sm:text-xs text-slate-600">
                      <span>
                        <strong className="text-[#0c2340]">DL No:</strong>{' '}
                        <span className="font-mono">{company?.drug_license_no || 'WLF20B2026BR003829, WLF21B2026BR003792'}</span>
                      </span>
                      <span className="hidden sm:inline text-slate-300">•</span>
                      <span>
                        <strong className="text-[#0c2340]">GST No:</strong>{' '}
                        <span className="font-mono font-semibold text-[#c59324]">{company?.gst_tax_id || '10AANCC6406L1ZH'}</span>
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* ------------------------------------------------------------- */}
              {/* SLIDE 2: MANUFACTURING PARTNER #1 - WALPAR WELLNESS           */}
              {/* ------------------------------------------------------------- */}
              {slides[currentSlideIndex].type === 'manufacturing_competitors' && (
                <div className="py-6 sm:py-12 max-w-2xl mx-auto text-center space-y-7">
                  <div className="flex items-center justify-center">
                    <img
                      src="/images/walpar_logo.png"
                      alt="Walpar Wellness Pvt. Ltd."
                      className="h-40 sm:h-52 lg:h-56 w-auto object-contain"
                    />
                  </div>

                  <p className="text-xs sm:text-sm text-slate-500 max-w-lg mx-auto leading-relaxed">
                    Plot No. 2/A &amp; 06, Opp. Sabarmati Gas Station, Khatraj, Kalol, Gandhinagar, Gujarat – 382721
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/70 text-xs font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>WHO-GMP &amp; ISO 9001:2015</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-50 text-slate-700 border border-slate-200/80 text-xs font-semibold">
                      <span>Class 10,000 Cleanrooms</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-50 text-[#0c2340] border border-amber-200/70 text-xs font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#c59324]" />
                      <span>HEPA Integrated</span>
                    </span>
                  </div>
                </div>
              )}

              {/* ------------------------------------------------------------- */}
              {/* SLIDE 3..5: 1 BRAND PROOF + 1 CIPLON PRODUCT PER SLIDE        */}
              {/* ------------------------------------------------------------- */}
              {slides[currentSlideIndex].type === 'manufacturing_akums_pair' && (
                (() => {
                  const { proof, product: ciplonProd } = slides[currentSlideIndex];
                  const ciplonImg = ciplonProd ? resolveProductImageUrl(ciplonProd, '/images/ciplon_d.png') : '/images/ciplon_d.png';

                  return (
                    <div className="py-2 sm:py-4 w-full space-y-5">
                      {/* Slim Shared Manufacturer Banner */}
                      <div className="flex flex-wrap items-center justify-center gap-3 pb-3 border-b border-slate-100 text-center">
                        <img
                          src="/images/akums_logo.png"
                          alt="Akums Drugs & Pharmaceuticals Ltd."
                          className="h-10 sm:h-12 w-auto object-contain"
                        />
                        <span className="text-xs sm:text-sm font-semibold text-slate-600">
                          Same Manufacturer:{' '}
                          <strong className="text-[#0c2340]">Pure &amp; Cure Healthcare Pvt. Ltd.</strong>{' '}
                          <span className="text-[#c59324] font-bold">(Akums Group)</span>
                        </span>
                      </div>

                      {/* 2-Column 1-on-1 Comparison: Top Brand Wrapper Proof vs Ciplon Product */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
                        {/* Left: Original Top Brand Wrapper Zoom Proof */}
                        <div className="space-y-3">
                          <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80">
                            <img
                              src={proof.image}
                              alt={`${proof.brand} manufactured by Pure & Cure Healthcare (Akums)`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex items-center justify-between px-1">
                            <img
                              src={proof.brandLogo}
                              alt={proof.brand}
                              className="h-7 sm:h-8 w-auto object-contain rounded"
                            />
                            <span className="text-xs sm:text-sm font-bold text-slate-700">
                              {proof.product}
                            </span>
                          </div>
                        </div>

                        {/* Right: Ciplon's Own Product from Same Manufacturer */}
                        {ciplonProd && (
                          <div className="space-y-3">
                            <div className="aspect-[4/3] w-full rounded-2xl bg-slate-50/70 border border-amber-200/60 p-5 sm:p-8 flex items-center justify-center">
                              <img
                                src={ciplonImg}
                                alt={ciplonProd.brand_name}
                                className="max-h-full max-w-full object-contain"
                                onError={(e) => {
                                  e.currentTarget.src = '/images/ciplon_d.png';
                                }}
                              />
                            </div>
                            <div className="flex items-center justify-between gap-3 px-1">
                              <div className="min-w-0">
                                <h3 className="text-lg sm:text-2xl font-extrabold text-[#0c2340] truncate">
                                  {ciplonProd.brand_name}
                                </h3>
                                <p className="text-xs text-slate-500 truncate">
                                  {ciplonProd.compositions && ciplonProd.compositions.length > 0
                                    ? ciplonProd.compositions.map((c) => `${c.ingredient_name} ${c.strength}${c.unit || 'mg'}`).join(' + ')
                                    : ciplonProd.generic_name}
                                </p>
                              </div>
                              <img
                                src={logoUrl}
                                alt="Ciplon Pharma"
                                className="h-8 sm:h-10 w-auto object-contain shrink-0"
                                onError={(e) => {
                                  e.currentTarget.src = '/images/ciplon_logo.png';
                                }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })()
              )}

              {/* ------------------------------------------------------------- */}
              {/* SLIDE 4...N: PRODUCT SLIDE (Minimal, Clean, Large Image & Text)*/}
              {/* ------------------------------------------------------------- */}
              {slides[currentSlideIndex].type === 'product' && (
                (() => {
                  const prod = slides[currentSlideIndex].data;
                  const imageUrl = resolveProductImageUrl(prod, '/images/ciplon_d.png');

                  return (
                    <div className="py-2 sm:py-6">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">

                        {/* LEFT COLUMN: EXTRA LARGE PRODUCT PACK IMAGE (Clean, Borderless, No shadow) */}
                        <div className="lg:col-span-6 flex flex-col items-center justify-center space-y-4">
                          <div className="w-full h-80 sm:h-[430px] lg:h-[490px] rounded-3xl bg-slate-50/60 p-6 sm:p-10 flex items-center justify-center">
                            <img
                              src={imageUrl}
                              alt={prod.brand_name}
                              className="max-h-full max-w-full object-contain"
                              onError={(e) => {
                                e.currentTarget.src = '/images/ciplon_d.png';
                              }}
                            />
                          </div>

                          <div className="flex items-center gap-2 flex-wrap justify-center">
                            <span className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-900 text-white">
                              {prod.dosage_form || 'Formulation'}
                            </span>
                            {prod.packaging_type && (
                              <span className="px-4 py-1.5 rounded-full text-xs font-semibold text-slate-700 bg-slate-100">
                                {prod.packaging_type}
                              </span>
                            )}
                            {prod.sku && (
                              <span className="px-3.5 py-1.5 rounded-full text-[11px] font-mono font-medium text-slate-500 bg-slate-50">
                                SKU: {prod.sku}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* RIGHT COLUMN: BRAND NAME, + + SALT & CONCISE DETAILS */}
                        <div className="lg:col-span-6 space-y-5">
                          {/* 1. Category, Brand Name & Dosage Form */}
                          <div className="space-y-1.5">
                            <span className="text-xs font-bold text-[#c59324] uppercase tracking-widest block">
                              {prod.category?.name || 'Therapeutic Formulation'}
                            </span>
                            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0c2340] tracking-tight leading-tight">
                              {prod.brand_name}
                            </h1>
                          </div>

                          {/* 2. Salt / Composition in Clean + + Format */}
                          <div className="py-3.5 border-y border-slate-100">
                            {prod.compositions && prod.compositions.length > 0 ? (
                              <p className="text-sm sm:text-lg font-bold text-[#0c2340] leading-relaxed">
                                {prod.compositions.map((comp, idx) => (
                                  <span key={comp.id || idx}>
                                    <span>{comp.ingredient_name}</span>{' '}
                                    <span className="text-[#c59324] font-extrabold">
                                      {comp.strength}{comp.unit || 'mg'}
                                    </span>
                                    {idx < prod.compositions.length - 1 && (
                                      <span className="text-slate-400 font-bold mx-2">+</span>
                                    )}
                                  </span>
                                ))}
                              </p>
                            ) : (
                              <p className="text-sm sm:text-lg font-bold text-[#0c2340] leading-relaxed">
                                {prod.generic_name}
                              </p>
                            )}
                          </div>

                          {/* 3. Concise Indications & Dosage (Flat, Less Text) */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                            <div>
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                                Indications
                              </span>
                              <p className="text-slate-600 leading-relaxed line-clamp-3">
                                {prod.indications || 'Primary and secondary targeted clinical therapy.'}
                              </p>
                            </div>

                            <div>
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                                Dosage
                              </span>
                              <p className="text-slate-600 leading-relaxed line-clamp-3">
                                {prod.directions || 'As prescribed by physician or healthcare specialist.'}
                              </p>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })()
              )}

              {/* ------------------------------------------------------------- */}
              {/* SLIDE CLOSING: RECAP (Minimal, Elegant, Clean)                */}
              {/* ------------------------------------------------------------- */}
              {slides[currentSlideIndex].type === 'recap' && (
                <div className="py-8 sm:py-16 text-center space-y-8 max-w-3xl mx-auto">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 stroke-[2]" />
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight">
                      Thank You{selectedDoctor ? `, Dr. ${selectedDoctor.name}` : ''}
                    </h2>
                    <p className="text-base text-slate-500">
                      Formulation detailing session successfully concluded.
                    </p>
                  </div>

                  {/* Medicines pills */}
                  <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                    {includedProducts.map((p) => (
                      <span
                        key={p.id}
                        className="px-4 py-2 rounded-full bg-slate-100 text-xs text-slate-800 font-semibold"
                      >
                        {p.brand_name}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                    <Link
                      href="/mr/visits"
                      className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs transition-colors cursor-pointer"
                    >
                      Log Field Visit &amp; Samples
                    </Link>

                    <button
                      type="button"
                      onClick={() => setCurrentSlideIndex(0)}
                      className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium cursor-pointer"
                    >
                      Restart Slideshow
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Bottom Bar: Flat, Simple Previous / Next Buttons */}
          <div className="relative z-10 h-14 px-4 sm:px-6 border-t border-slate-200 flex items-center justify-between shrink-0 bg-white/85 backdrop-blur-xs">
            <button
              type="button"
              onClick={goToPrevSlide}
              disabled={currentSlideIndex === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-slate-200/80 text-slate-700 hover:bg-slate-50 disabled:opacity-30 disabled:pointer-events-none text-xs font-medium cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <span className="text-[11px] text-slate-400">
              Swipe or tap Next &rarr;
            </span>

            <button
              type="button"
              onClick={goToNextSlide}
              disabled={currentSlideIndex === totalSlides - 1}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white disabled:opacity-30 disabled:pointer-events-none text-xs font-medium cursor-pointer shadow-xs"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}

    </MRLayout>
  );
}
