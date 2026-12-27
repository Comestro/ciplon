import { useState, useMemo } from 'react';
import { Link, router } from '@inertiajs/react';
import {
  ArrowLeft,
  Plus,
  Minus,
  Pencil,
  Search,
  X,
  Check,
  Loader2,
  Calendar,
  Pill,
  Gift,
  FileText,
  ChevronRight,
  Presentation,
} from 'lucide-react';
import DoctorSearchSelect from '../../components/mr/DoctorSearchSelect';

export default function DetailingPob({
  doctors = [],
  products = [],
  gifts = [],
  initialDoctorId = '',
  scheduleId = null,
  todayDate = '',
  existingVisit = null,
}) {
  const isEditing = Boolean(existingVisit?.id);

  // 'summary' | 'medicines' | 'inputs'
  const [screen, setScreen] = useState('summary');

  const [doctorList, setDoctorList] = useState(doctors);
  const [doctorId, setDoctorId] = useState(
    existingVisit?.doctor_id ? String(existingVisit.doctor_id) : initialDoctorId || ''
  );
  const [visitDate, setVisitDate] = useState(
    existingVisit?.visit_date || todayDate || new Date().toISOString().split('T')[0]
  );
  const [remarks, setRemarks] = useState(existingVisit?.remarks || '');
  const [nextVisitDate, setNextVisitDate] = useState(existingVisit?.next_visit_date || '');

  // Detailing / POB state
  const [noPob, setNoPob] = useState(Boolean(existingVisit?.no_pob));
  const [medicineEntries, setMedicineEntries] = useState(() => {
    const map = {};
    if (Array.isArray(existingVisit?.detailing_items)) {
      existingVisit.detailing_items.forEach((item) => {
        map[item.product_id] = {
          checked: true,
          sample_qty: item.sample_qty > 0 ? String(item.sample_qty) : '',
          pob_qty: item.pob_qty > 0 ? String(item.pob_qty) : '',
          rx_qty: item.rx_qty > 0 ? String(item.rx_qty) : '',
        };
      });
    }
    return map;
  });
  const [medSearch, setMedSearch] = useState('');
  const [medOnlySelected, setMedOnlySelected] = useState(false);

  // Input / Gifts state
  const [noInput, setNoInput] = useState(Boolean(existingVisit?.no_input));
  const [giftEntries, setGiftEntries] = useState(() => {
    const map = {};
    if (Array.isArray(existingVisit?.input_gifts)) {
      existingVisit.input_gifts.forEach((g) => {
        if (Number(g.qty) > 0) {
          map[g.gift_id] = String(g.qty);
        }
      });
    }
    return map;
  });
  const [giftSearch, setGiftSearch] = useState('');
  const [giftCategory, setGiftCategory] = useState('all');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleDoctorCreated = (newDoctor) => {
    setDoctorList((prev) => {
      if (prev.some((d) => String(d.id) === String(newDoctor.id))) return prev;
      return [...prev, newDoctor].sort((a, b) => a.name.localeCompare(b.name));
    });
  };

  // Medicine helpers
  const updateMedEntry = (productId, patch) => {
    setMedicineEntries((prev) => {
      const current = prev[productId] || { checked: false, sample_qty: '', pob_qty: '', rx_qty: '' };
      const updated = { ...current, ...patch };
      const hasQty =
        Number(updated.sample_qty) > 0 ||
        Number(updated.pob_qty) > 0 ||
        Number(updated.rx_qty) > 0;
      if (hasQty && !('checked' in patch)) {
        updated.checked = true;
      }
      return { ...prev, [productId]: updated };
    });
  };

  const removeMedicine = (productId) => {
    setMedicineEntries((prev) => {
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  };

  const selectedMedicines = useMemo(() => {
    return products
      .filter((p) => {
        const entry = medicineEntries[p.id];
        return (
          entry &&
          (entry.checked ||
            Number(entry.sample_qty) > 0 ||
            Number(entry.pob_qty) > 0 ||
            Number(entry.rx_qty) > 0)
        );
      })
      .map((p) => {
        const entry = medicineEntries[p.id];
        return {
          product_id: p.id,
          brand_name: p.brand_name,
          dosage_form: p.dosage_form,
          sample_qty: Number(entry.sample_qty) || 0,
          pob_qty: Number(entry.pob_qty) || 0,
          rx_qty: Number(entry.rx_qty) || 0,
        };
      });
  }, [products, medicineEntries]);

  const totals = useMemo(() => {
    return selectedMedicines.reduce(
      (acc, item) => ({
        sample: acc.sample + item.sample_qty,
        pob: acc.pob + item.pob_qty,
        rx: acc.rx + item.rx_qty,
      }),
      { sample: 0, pob: 0, rx: 0 }
    );
  }, [selectedMedicines]);

  const filteredProducts = useMemo(() => {
    const q = medSearch.trim().toLowerCase();
    return products.filter((p) => {
      if (medOnlySelected) {
        const entry = medicineEntries[p.id];
        const isSel =
          entry &&
          (entry.checked ||
            Number(entry.sample_qty) > 0 ||
            Number(entry.pob_qty) > 0 ||
            Number(entry.rx_qty) > 0);
        if (!isSel) return false;
      }
      if (!q) return true;
      return (
        p.brand_name?.toLowerCase().includes(q) ||
        p.dosage_form?.toLowerCase().includes(q) ||
        p.strength?.toLowerCase().includes(q)
      );
    });
  }, [products, medSearch, medOnlySelected, medicineEntries]);

  // Gift helpers
  const giftCategories = useMemo(() => {
    const cats = new Set(gifts.map((g) => g.category || 'Others'));
    return ['all', ...Array.from(cats).sort()];
  }, [gifts]);

  const stepGiftQty = (giftId, delta) => {
    setGiftEntries((prev) => {
      const current = Number(prev[giftId]) || 0;
      const next = Math.max(0, current + delta);
      if (next === 0) {
        const copy = { ...prev };
        delete copy[giftId];
        return copy;
      }
      return { ...prev, [giftId]: String(next) };
    });
  };

  const selectedGifts = useMemo(() => {
    return gifts
      .filter((g) => Number(giftEntries[g.id]) > 0)
      .map((g) => ({
        gift_id: g.id,
        name: g.name,
        category: g.category || 'Others',
        qty: Number(giftEntries[g.id]),
      }));
  }, [gifts, giftEntries]);

  const totalGiftQty = useMemo(
    () => selectedGifts.reduce((sum, g) => sum + g.qty, 0),
    [selectedGifts]
  );

  const filteredGifts = useMemo(() => {
    const q = giftSearch.trim().toLowerCase();
    return gifts.filter((g) => {
      const cat = g.category || 'Others';
      if (giftCategory !== 'all' && cat !== giftCategory) return false;
      if (!q) return true;
      return (
        g.name?.toLowerCase().includes(q) ||
        cat.toLowerCase().includes(q)
      );
    });
  }, [gifts, giftSearch, giftCategory]);

  const handleSubmit = () => {
    setError('');
    if (!doctorId) {
      setError('Please select a doctor to continue.');
      return;
    }

    setSubmitting(true);

    const payload = {
      doctor_id: Number(doctorId),
      schedule_id: scheduleId,
      visit_date: visitDate,
      no_pob: noPob,
      no_input: noInput,
      detailing_items: noPob ? [] : selectedMedicines,
      input_gifts: noInput ? [] : selectedGifts,
      remarks: remarks.trim() || null,
      next_visit_date: nextVisitDate || null,
    };

    const options = {
      onError: (errs) => {
        const first = Object.values(errs)[0];
        setError(first || 'Please check the entered details.');
      },
      onFinish: () => setSubmitting(false),
    };

    if (isEditing) {
      router.put(`/mr/detailing-pob/${existingVisit.id}`, payload, options);
    } else {
      router.post('/mr/detailing-pob', payload, options);
    }
  };

  // =========================================================================
  // PICKER 1: MEDICINES (SMPL / POB / RX) — NATIVE CIPLON UI
  // =========================================================================
  if (screen === 'medicines') {
    return (
      <div className="min-h-screen bg-[#f8f9fc] flex flex-col font-sans antialiased text-slate-800">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
          <div className="max-w-3xl mx-auto px-4 pt-3 pb-3 space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setScreen('summary')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back</span>
              </button>

              <div className="text-center min-w-0">
                <h1 className="text-sm font-bold text-slate-900">Select Medicines</h1>
                <p className="text-[11px] text-slate-400">
                  {selectedMedicines.length} selected of {products.length}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setMedOnlySelected((prev) => !prev)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                  medOnlySelected
                    ? 'bg-teal-700 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Selected
              </button>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={medSearch}
                onChange={(e) => setMedSearch(e.target.value)}
                placeholder="Search brand, form, or strength..."
                className="w-full pl-10 pr-9 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-slate-900"
              />
              {medSearch && (
                <button
                  type="button"
                  onClick={() => setMedSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-3 pb-28 space-y-2">
          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200/80 py-12 px-4 text-center space-y-1">
              <Pill className="w-6 h-6 text-slate-300 mx-auto" />
              <p className="text-xs font-medium text-slate-600">
                {medOnlySelected ? 'No medicines selected yet' : 'No matching medicines found'}
              </p>
            </div>
          ) : (
            filteredProducts.map((product) => {
              const entry = medicineEntries[product.id] || {
                checked: false,
                sample_qty: '',
                pob_qty: '',
                rx_qty: '',
              };
              const isActive =
                entry.checked ||
                Number(entry.sample_qty) > 0 ||
                Number(entry.pob_qty) > 0 ||
                Number(entry.rx_qty) > 0;

              return (
                <div
                  key={product.id}
                  className={`bg-white rounded-2xl border p-3 transition-all ${
                    isActive
                      ? 'border-teal-500/70 ring-1 ring-teal-500/15'
                      : 'border-slate-200/80'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    {/* Medicine Title + Toggle */}
                    <button
                      type="button"
                      onClick={() => updateMedEntry(product.id, { checked: !isActive })}
                      className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <span
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? 'bg-teal-700 border-teal-700 text-white'
                            : 'border-slate-300 bg-white'
                        }`}
                      >
                        {isActive && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                          {product.brand_name}
                        </p>
                        {(product.dosage_form || product.strength) && (
                          <p className="text-[11px] text-slate-400 truncate">
                            {[product.dosage_form, product.strength].filter(Boolean).join(' · ')}
                          </p>
                        )}
                      </div>
                    </button>

                    {/* Compact Labeled Qty Inputs */}
                    <div className="grid grid-cols-3 gap-2 sm:w-[230px] shrink-0">
                      <label className="block">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-teal-700 block mb-0.5 pl-1">
                          SMPL
                        </span>
                        <input
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          value={entry.sample_qty}
                          onChange={(e) =>
                            updateMedEntry(product.id, {
                              sample_qty: e.target.value.replace(/\D/g, ''),
                            })
                          }
                          placeholder="0"
                          className="w-full px-2 py-1.5 rounded-lg bg-slate-50 border border-slate-200 focus:bg-white focus:border-teal-600 text-xs font-semibold text-center text-slate-900 placeholder:text-slate-300 focus:outline-none"
                        />
                      </label>

                      <label className="block">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-slate-600 block mb-0.5 pl-1">
                          POB
                        </span>
                        <input
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          value={entry.pob_qty}
                          onChange={(e) =>
                            updateMedEntry(product.id, {
                              pob_qty: e.target.value.replace(/\D/g, ''),
                            })
                          }
                          placeholder="0"
                          className="w-full px-2 py-1.5 rounded-lg bg-slate-50 border border-slate-200 focus:bg-white focus:border-slate-900 text-xs font-semibold text-center text-slate-900 placeholder:text-slate-300 focus:outline-none"
                        />
                      </label>

                      <label className="block">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-violet-700 block mb-0.5 pl-1">
                          RX
                        </span>
                        <input
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          value={entry.rx_qty}
                          onChange={(e) =>
                            updateMedEntry(product.id, {
                              rx_qty: e.target.value.replace(/\D/g, ''),
                            })
                          }
                          placeholder="0"
                          className="w-full px-2 py-1.5 rounded-lg bg-slate-50 border border-slate-200 focus:bg-white focus:border-violet-600 text-xs font-semibold text-center text-slate-900 placeholder:text-slate-300 focus:outline-none"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </main>

        {/* Bottom Apply Bar */}
        <div className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
            <div className="text-xs text-slate-500 min-w-0">
              <span className="font-bold text-slate-900">{selectedMedicines.length}</span> meds
              {selectedMedicines.length > 0 && (
                <span className="hidden sm:inline text-slate-400">
                  {' '}· {totals.sample} SMPL · {totals.pob} POB · {totals.rx} RX
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setNoPob(false);
                setScreen('summary');
              }}
              className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold cursor-pointer shrink-0"
            >
              Apply Selection
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // PICKER 2: INPUT / GIFTS — CATEGORY PILLS & +/- STEPPER
  // =========================================================================
  if (screen === 'inputs') {
    return (
      <div className="min-h-screen bg-[#f8f9fc] flex flex-col font-sans antialiased text-slate-800">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
          <div className="max-w-3xl mx-auto px-4 pt-3 pb-2.5 space-y-2.5">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setScreen('summary')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back</span>
              </button>

              <div className="text-center min-w-0">
                <h1 className="text-sm font-bold text-slate-900">Gifts &amp; Inputs</h1>
                <p className="text-[11px] text-slate-400">
                  {selectedGifts.length} items · {totalGiftQty} total qty
                </p>
              </div>

              <span className="w-12" />
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={giftSearch}
                onChange={(e) => setGiftSearch(e.target.value)}
                placeholder="Search gift, card, pen, or visual aid..."
                className="w-full pl-10 pr-9 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-slate-900"
              />
              {giftSearch && (
                <button
                  type="button"
                  onClick={() => setGiftSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            {giftCategories.length > 2 && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {giftCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setGiftCategory(cat)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      giftCategory === cat
                        ? 'bg-violet-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat === 'all' ? 'All' : cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-3 pb-28 space-y-2">
          {filteredGifts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200/80 py-12 px-4 text-center space-y-1">
              <Gift className="w-6 h-6 text-slate-300 mx-auto" />
              <p className="text-xs font-medium text-slate-600">No gifts or inputs found</p>
              <p className="text-[11px] text-slate-400">
                Add items from Admin → Gifts &amp; Inputs.
              </p>
            </div>
          ) : (
            filteredGifts.map((gift) => {
              const qty = Number(giftEntries[gift.id]) || 0;
              const isSelected = qty > 0;

              return (
                <div
                  key={gift.id}
                  className={`bg-white rounded-2xl border px-3.5 py-3 flex items-center justify-between gap-3 transition-all ${
                    isSelected
                      ? 'border-violet-400 ring-1 ring-violet-500/15'
                      : 'border-slate-200/80'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate">
                      {gift.name}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">
                        {gift.category || 'Others'}
                      </span>
                      {gift.description && (
                        <span className="text-[11px] text-slate-400 truncate hidden sm:inline">
                          {gift.description}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Modern Stepper */}
                  <div className="flex items-center gap-1 shrink-0 bg-slate-50 border border-slate-200 rounded-xl p-1">
                    <button
                      type="button"
                      onClick={() => stepGiftQty(gift.id, -1)}
                      disabled={qty === 0}
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-600 hover:bg-white hover:shadow-2xs disabled:opacity-30 cursor-pointer"
                      aria-label={`Decrease ${gift.name}`}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>

                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={giftEntries[gift.id] ?? ''}
                      onChange={(e) => {
                        const clean = e.target.value.replace(/\D/g, '');
                        setGiftEntries((prev) => ({ ...prev, [gift.id]: clean }));
                      }}
                      placeholder="0"
                      className="w-10 text-center text-xs font-bold text-slate-900 bg-transparent focus:outline-none"
                    />

                    <button
                      type="button"
                      onClick={() => stepGiftQty(gift.id, 1)}
                      className="w-7 h-7 rounded-lg bg-slate-900 text-white hover:bg-slate-800 flex items-center justify-center cursor-pointer"
                      aria-label={`Increase ${gift.name}`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </main>

        {/* Bottom Apply Bar */}
        <div className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3">
          <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
            <div className="text-xs text-slate-500">
              <span className="font-bold text-slate-900">{selectedGifts.length}</span> items
              {totalGiftQty > 0 && <span className="text-slate-400"> · {totalGiftQty} qty</span>}
            </div>

            <button
              type="button"
              onClick={() => {
                setNoInput(false);
                setScreen('summary');
              }}
              className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold cursor-pointer shrink-0"
            >
              Apply Gifts
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // MAIN SUMMARY VIEW: NATIVE CIPLON DETAILING / POB & INPUT
  // =========================================================================
  return (
    <div className="min-h-screen bg-[#f8f9fc] flex flex-col font-sans antialiased text-slate-800">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-2xl mx-auto h-14 px-4 flex items-center justify-between gap-3">
          <Link
            href="/mr/visits"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Visits</span>
          </Link>

          <h1 className="text-sm font-bold text-slate-900">
            {isEditing ? 'Edit Detailing / POB' : 'Detailing / POB'}
          </h1>

          <div className="flex items-center gap-2">
            {doctorId && (
              <Link
                href={`/mr/detailing?doctor_id=${doctorId}`}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-50 text-teal-700 hover:bg-teal-100 border border-teal-200/70 text-xs font-semibold transition-colors"
                title="Open E-Detailing Slides"
              >
                <Presentation className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Slides</span>
              </Link>
            )}
            <label className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs text-slate-700">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <input
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className="bg-transparent text-xs font-medium text-slate-700 focus:outline-none"
              />
            </label>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-4 pb-28 space-y-3.5">
        {error && (
          <div className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700">
            {error}
          </div>
        )}

        {/* Doctor Selector */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-3.5 space-y-1.5">
          <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
            Doctor
          </span>
          <DoctorSearchSelect
            doctors={doctorList}
            value={doctorId}
            onChange={setDoctorId}
            onDoctorCreated={handleDoctorCreated}
            placeholder="Search & select doctor..."
            required
          />
        </div>

        {/* CARD 1: DETAILING / POB */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                <Pill className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-slate-900 leading-tight">
                  Detailing / POB
                </h2>
                <p className="text-[11px] text-slate-400">
                  {noPob
                    ? 'Marked as none'
                    : selectedMedicines.length > 0
                    ? `${selectedMedicines.length} medicine(s) added`
                    : 'Samples, POB & RX quantities'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setNoPob((prev) => !prev)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer shrink-0 ${
                noPob
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              No POB
            </button>
          </div>

          {!noPob && (
            <>
              {selectedMedicines.length > 0 && (
                <div className="space-y-2 pt-1">
                  {/* Live Totals Strip */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-xl bg-teal-50/70 px-3 py-2 text-center">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-teal-700 block">
                        Samples
                      </span>
                      <span className="text-sm font-bold text-teal-900">{totals.sample}</span>
                    </div>
                    <div className="rounded-xl bg-slate-100 px-3 py-2 text-center">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 block">
                        POB
                      </span>
                      <span className="text-sm font-bold text-slate-900">{totals.pob}</span>
                    </div>
                    <div className="rounded-xl bg-violet-50/70 px-3 py-2 text-center">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-violet-700 block">
                        RX
                      </span>
                      <span className="text-sm font-bold text-violet-900">{totals.rx}</span>
                    </div>
                  </div>

                  {/* Selected Rows */}
                  <div className="divide-y divide-slate-100 rounded-xl border border-slate-100 overflow-hidden">
                    {selectedMedicines.map((item) => (
                      <div
                        key={item.product_id}
                        className="px-3 py-2 flex items-center justify-between gap-2 text-xs bg-slate-50/50"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-slate-800 truncate">
                            {item.brand_name}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            S: <strong className="text-teal-700">{item.sample_qty}</strong> · P:{' '}
                            <strong className="text-slate-800">{item.pob_qty}</strong> · RX:{' '}
                            <strong className="text-violet-700">{item.rx_qty}</strong>
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeMedicine(item.product_id)}
                          className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                          aria-label={`Remove ${item.brand_name}`}
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => setScreen('medicines')}
                className="w-full py-2.5 px-3 rounded-xl border border-dashed border-slate-300 hover:border-teal-600 hover:bg-teal-50/40 text-xs font-semibold text-slate-700 hover:text-teal-800 transition-colors flex items-center justify-between cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5">
                  {selectedMedicines.length > 0 ? (
                    <>
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit Medicines</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Medicines</span>
                    </>
                  )}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            </>
          )}
        </div>

        {/* CARD 2: INPUT / GIFTS */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-violet-50 text-violet-700 flex items-center justify-center shrink-0">
                <Gift className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-slate-900 leading-tight">
                  Input / Gifts
                </h2>
                <p className="text-[11px] text-slate-400">
                  {noInput
                    ? 'Marked as none'
                    : selectedGifts.length > 0
                    ? `${selectedGifts.length} item(s) · ${totalGiftQty} qty`
                    : 'Pens, cards, visual aids & promotional gifts'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setNoInput((prev) => !prev)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer shrink-0 ${
                noInput
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              No Input
            </button>
          </div>

          {!noInput && (
            <>
              {selectedGifts.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedGifts.map((gift) => (
                    <span
                      key={gift.gift_id}
                      className="inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-full bg-violet-50 border border-violet-200/80 text-violet-900 text-xs font-medium"
                    >
                      <span>{gift.name}</span>
                      <span className="px-1.5 py-0.2 rounded-full bg-violet-600 text-white text-[10px] font-bold">
                        ×{gift.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setGiftEntries((prev) => {
                            const copy = { ...prev };
                            delete copy[gift.gift_id];
                            return copy;
                          })
                        }
                        className="p-0.5 rounded-full text-violet-400 hover:text-violet-900 cursor-pointer"
                        aria-label={`Remove ${gift.name}`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => setScreen('inputs')}
                className="w-full py-2.5 px-3 rounded-xl border border-dashed border-slate-300 hover:border-violet-600 hover:bg-violet-50/40 text-xs font-semibold text-slate-700 hover:text-violet-800 transition-colors flex items-center justify-between cursor-pointer"
              >
                <span className="inline-flex items-center gap-1.5">
                  {selectedGifts.length > 0 ? (
                    <>
                      <Pencil className="w-3.5 h-3.5" />
                      <span>Edit Gifts / Inputs</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Gifts / Inputs</span>
                    </>
                  )}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            </>
          )}
        </div>

        {/* Remarks & Next Visit Date */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
            <FileText className="w-4 h-4 text-slate-400" />
            <span>Notes &amp; Follow-up</span>
          </div>

          <textarea
            rows={2}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            placeholder="Doctor feedback, Rx commitment, or notes..."
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:border-slate-900 resize-none"
          />

          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="text-xs font-medium text-slate-500">Next Visit Date</span>
            <input
              type="date"
              value={nextVisitDate}
              onChange={(e) => setNextVisitDate(e.target.value)}
              className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 focus:bg-white focus:outline-none focus:border-slate-900"
            />
          </div>
        </div>
      </main>

      {/* Bottom Save Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-3">
        <div className="max-w-2xl mx-auto">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting || !doctorId}
            className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{submitting ? 'Saving...' : isEditing ? 'Update Detailing & POB' : 'Save Detailing & POB'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
