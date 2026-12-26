import { useState, useRef, useEffect, useMemo } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { ChevronDown, Plus, Search, X, Check, Loader2 } from 'lucide-react';

const SPECIALTY_OPTIONS = [
  'General Medicine',
  'Cardiology',
  'Diabetology',
  'Orthopedics',
  'Pediatrics',
  'Pulmonology',
  'Gynecology',
  'Dermatology',
  'Neurology',
  'Gastroenterology',
  'ENT',
  'Ophthalmology',
];

const INITIAL_QUICK_FORM = {
  name: '',
  specialization: 'General Medicine',
  clinic_hospital_name: '',
  territory: '',
  phone: '',
  tier: 'class_a',
  target_frequency_per_month: 2,
};

export default function DoctorSearchSelect({
  doctors = [],
  value = '',
  onChange,
  onDoctorCreated,
  placeholder = 'Select Doctor...',
  required = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [isQuickCreateOpen, setIsQuickCreateOpen] = useState(false);
  const [quickForm, setQuickForm] = useState(INITIAL_QUICK_FORM);
  const [creating, setCreating] = useState(false);
  const [quickErrors, setQuickErrors] = useState({});

  const wrapperRef = useRef(null);
  const searchInputRef = useRef(null);

  const selectedDoctor = useMemo(
    () => doctors.find((d) => String(d.id) === String(value)) || null,
    [doctors, value]
  );

  const filteredDoctors = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return doctors;
    return doctors.filter(
      (d) =>
        d.name?.toLowerCase().includes(q) ||
        d.specialization?.toLowerCase().includes(q) ||
        d.clinic_hospital_name?.toLowerCase().includes(q) ||
        d.territory?.toLowerCase().includes(q) ||
        d.phone?.toLowerCase().includes(q)
    );
  }, [doctors, query]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  const handleSelect = (doc) => {
    onChange(String(doc.id));
    setIsOpen(false);
    setQuery('');
  };

  const handleQuickCreateSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCreating(true);
    setQuickErrors({});

    try {
      const res = await axios.post('/api/v1/mr/doctors', quickForm);
      if (res.data?.success && res.data?.data) {
        const created = res.data.data;
        toast.success(`${created.name} added to your directory.`);
        if (typeof onDoctorCreated === 'function') {
          onDoctorCreated(created);
        }
        onChange(String(created.id));
        setIsQuickCreateOpen(false);
        setQuickForm(INITIAL_QUICK_FORM);
        setIsOpen(false);
        setQuery('');
      }
    } catch (err) {
      if (err.response?.status === 422 && err.response?.data?.errors) {
        setQuickErrors(err.response.data.errors);
      } else {
        toast.error(err.response?.data?.message || 'Could not create doctor.');
      }
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="flex items-center gap-2" ref={wrapperRef}>
      {/* Hidden required input for native form validation */}
      {required && (
        <input
          type="text"
          value={value || ''}
          onChange={() => {}}
          required
          tabIndex={-1}
          aria-hidden="true"
          className="sr-only"
        />
      )}

      {/* Searchable Dropdown */}
      <div className="relative flex-1 min-w-0">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="w-full bg-white border border-slate-200/80 hover:border-slate-300 rounded-xl px-3 py-2 text-xs text-left flex items-center justify-between gap-2 focus:outline-none focus:ring-1 focus:ring-slate-900 focus:border-slate-900 cursor-pointer"
        >
          <span className={`truncate ${selectedDoctor ? 'text-slate-900 font-medium' : 'text-slate-400'}`}>
            {selectedDoctor
              ? `${selectedDoctor.name} (${selectedDoctor.specialization})`
              : placeholder}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute left-0 right-0 mt-1.5 z-50 bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden">
            {/* Search Input */}
            <div className="p-2 border-b border-slate-100 bg-slate-50/70">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search name, specialty, clinic..."
                  className="w-full pl-8 pr-7 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-slate-400"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>

            {/* Options List */}
            <div className="max-h-52 overflow-y-auto divide-y divide-slate-50">
              {filteredDoctors.length === 0 ? (
                <div className="py-5 px-3 text-center space-y-2">
                  <p className="text-[11px] text-slate-400">No matching doctors found.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuickForm((prev) => ({ ...prev, name: query.trim() }));
                      setIsQuickCreateOpen(true);
                      setIsOpen(false);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-medium cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add {query.trim() ? `"${query.trim()}"` : 'New Doctor'}</span>
                  </button>
                </div>
              ) : (
                filteredDoctors.map((doc) => {
                  const isSelected = String(doc.id) === String(value);
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => handleSelect(doc)}
                      className={`w-full px-3 py-2 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        isSelected ? 'bg-slate-100' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-900 truncate">{doc.name}</p>
                        <p className="text-[10px] text-slate-400 truncate">
                          {doc.specialization}
                          {doc.clinic_hospital_name ? ` · ${doc.clinic_hospital_name}` : ''}
                        </p>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-teal-600 shrink-0" />}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      {/* Quick Create Doctor (+) Button */}
      <button
        type="button"
        onClick={() => {
          setQuickErrors({});
          setQuickForm((prev) => ({ ...INITIAL_QUICK_FORM, name: query.trim() || prev.name }));
          setIsQuickCreateOpen(true);
          setIsOpen(false);
        }}
        title="Quick add doctor"
        aria-label="Quick add doctor"
        className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-900 hover:border-slate-900 text-slate-600 hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
      >
        <Plus className="w-4 h-4" />
      </button>

      {/* Quick Create Doctor Modal */}
      {isQuickCreateOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsQuickCreateOpen(false);
          }}
        >
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-md p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Quick Add Doctor</h3>
              <button
                type="button"
                onClick={() => setIsQuickCreateOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleQuickCreateSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-medium text-slate-700 mb-1">
                  Doctor Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={quickForm.name}
                  onChange={(e) => setQuickForm({ ...quickForm, name: e.target.value })}
                  placeholder="e.g. Dr. Ramesh Sharma"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-slate-900"
                />
                {quickErrors.name && (
                  <p className="text-[11px] text-rose-600 mt-0.5">{quickErrors.name[0]}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    Specialization <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={quickForm.specialization}
                    onChange={(e) => setQuickForm({ ...quickForm, specialization: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-slate-900"
                  >
                    {SPECIALTY_OPTIONS.map((sp) => (
                      <option key={sp} value={sp}>
                        {sp}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    Phone <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={quickForm.phone}
                    onChange={(e) => setQuickForm({ ...quickForm, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-slate-900"
                  />
                  {quickErrors.phone && (
                    <p className="text-[11px] text-rose-600 mt-0.5">{quickErrors.phone[0]}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-700 mb-1">
                  Clinic / Hospital <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={quickForm.clinic_hospital_name}
                  onChange={(e) =>
                    setQuickForm({ ...quickForm, clinic_hospital_name: e.target.value })
                  }
                  placeholder="e.g. City Care Clinic"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-slate-900"
                />
                {quickErrors.clinic_hospital_name && (
                  <p className="text-[11px] text-rose-600 mt-0.5">
                    {quickErrors.clinic_hospital_name[0]}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">
                    Territory <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={quickForm.territory}
                    onChange={(e) => setQuickForm({ ...quickForm, territory: e.target.value })}
                    placeholder="e.g. South Zone"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-slate-900"
                  />
                  {quickErrors.territory && (
                    <p className="text-[11px] text-rose-600 mt-0.5">{quickErrors.territory[0]}</p>
                  )}
                </div>

                <div>
                  <label className="block font-medium text-slate-700 mb-1">Tier</label>
                  <select
                    value={quickForm.tier}
                    onChange={(e) => setQuickForm({ ...quickForm, tier: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:border-slate-900"
                  >
                    <option value="core">Core KOL</option>
                    <option value="class_a">Class A</option>
                    <option value="class_b">Class B</option>
                    <option value="class_c">Class C</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsQuickCreateOpen(false)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white font-semibold cursor-pointer"
                >
                  {creating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{creating ? 'Adding...' : 'Save & Select'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
