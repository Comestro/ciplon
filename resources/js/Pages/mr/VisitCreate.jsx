import { useState, useMemo } from 'react';
import { Link, router } from '@inertiajs/react';
import {
  ArrowLeft,
  PhoneCall,
  Stethoscope,
  Search,
  MapPin,
  Building2,
  Phone,
  Users,
  Check,
  X,
  Calendar,
  ChevronRight,
  Clock,
  Loader2,
} from 'lucide-react';
import DoctorSearchSelect from '../../components/mr/DoctorSearchSelect';

const TIER_LABELS = {
  core: { label: 'Core KOL', className: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  class_a: { label: 'Class A', className: 'bg-teal-50 text-teal-700 border-teal-200' },
  class_b: { label: 'Class B', className: 'bg-amber-50 text-amber-700 border-amber-200' },
  class_c: { label: 'Class C', className: 'bg-slate-100 text-slate-600 border-slate-200' },
};

function formatLastVisited(value) {
  if (!value) return 'Never visited';
  const datePart = String(value).slice(0, 10);
  const d = new Date(`${datePart}T00:00:00`);
  if (Number.isNaN(d.getTime())) return datePart;
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function VisitCreate({
  doctors = [],
  colleagues = [],
  todayDate = '',
  initialActionType = null,
  schedule = null,
}) {
  const isEdit = Boolean(schedule);
  const [step, setStep] = useState(isEdit ? 3 : initialActionType ? 2 : 1);
  const [doctorList, setDoctorList] = useState(doctors);
  const [actionType, setActionType] = useState(schedule?.action_type || initialActionType || ''); // 'call' | 'visit'
  const [contactMode, setContactMode] = useState(
    schedule ? (schedule.doctor_id ? 'doctor' : 'other') : 'doctor'
  ); // 'doctor' | 'other'
  const [selectedDoctor, setSelectedDoctor] = useState(
    schedule?.doctor ||
      (schedule?.doctor_id
        ? doctors.find((d) => String(d.id) === String(schedule.doctor_id)) || null
        : null)
  );
  const [customContactName, setCustomContactName] = useState(schedule?.custom_contact_name || '');
  const [customContactType, setCustomContactType] = useState(
    schedule && !schedule.doctor_id ? schedule.contact_type || 'chemist' : 'chemist'
  );
  const [doctorSearch, setDoctorSearch] = useState('');
  const [workWithIds, setWorkWithIds] = useState(
    Array.isArray(schedule?.work_with) ? schedule.work_with.map(Number) : []
  );
  const [workWithSearch, setWorkWithSearch] = useState('');
  const [showWorkWithList, setShowWorkWithList] = useState(false);
  const [scheduledDate, setScheduledDate] = useState(
    schedule?.scheduled_date || todayDate || new Date().toISOString().split('T')[0]
  );
  const [priority, setPriority] = useState(schedule?.priority || 'normal');
  const [status, setStatus] = useState(schedule?.status || 'pending');
  const [remarks, setRemarks] = useState(schedule?.notes || '');
  const [outcomeNote, setOutcomeNote] = useState(schedule?.outcome_note || '');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const isCall = actionType === 'call';

  const filteredDoctors = useMemo(() => {
    const q = doctorSearch.trim().toLowerCase();
    if (!q) return doctorList;
    return doctorList.filter(
      (doc) =>
        doc.name?.toLowerCase().includes(q) ||
        doc.clinic_hospital_name?.toLowerCase().includes(q) ||
        doc.territory?.toLowerCase().includes(q) ||
        doc.city?.toLowerCase().includes(q) ||
        doc.specialization?.toLowerCase().includes(q) ||
        doc.phone?.toLowerCase().includes(q)
    );
  }, [doctorList, doctorSearch]);

  const handleDoctorCreated = (newDoctor) => {
    setDoctorList((prev) => {
      if (prev.some((d) => String(d.id) === String(newDoctor.id))) return prev;
      return [...prev, { ...newDoctor, last_visited_at: null }].sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    });
  };

  const filteredColleagues = useMemo(() => {
    const q = workWithSearch.trim().toLowerCase();
    if (!q) return colleagues;
    return colleagues.filter(
      (c) =>
        c.name?.toLowerCase().includes(q) ||
        c.role?.toLowerCase().includes(q) ||
        c.email?.toLowerCase().includes(q)
    );
  }, [colleagues, workWithSearch]);

  const selectedColleagues = useMemo(
    () => colleagues.filter((c) => workWithIds.includes(c.id)),
    [colleagues, workWithIds]
  );

  const toggleWorkWith = (id) => {
    setWorkWithIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectActivity = (type) => {
    setActionType(type);
    setError('');
  };

  const handleSelectDoctor = (doc) => {
    setSelectedDoctor(doc);
    setContactMode('doctor');
    setError('');
  };

  const handleNextStep = () => {
    setError('');
    if (step === 1) {
      if (!actionType) {
        setError('Please select an activity type to continue.');
        return;
      }
      setStep(2);
      return;
    }

    if (step === 2) {
      if (contactMode === 'doctor' && !selectedDoctor) {
        setError(`Please select a doctor to ${isCall ? 'call' : 'visit'}.`);
        return;
      }
      if (contactMode === 'other' && !customContactName.trim()) {
        setError('Please enter a clinic, chemist, or contact name.');
        return;
      }
      setStep(3);
    }
  };

  const handleContinueOther = (e) => {
    e.preventDefault();
    if (!customContactName.trim()) {
      setError('Please enter a clinic, chemist, or contact name.');
      return;
    }
    setSelectedDoctor(null);
    setContactMode('other');
    setError('');
    setStep(3);
  };

  const handleBack = () => {
    setError('');
    if (!isEdit && step > 1) {
      setStep((prev) => prev - 1);
    } else {
      router.visit('/mr/visits');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!actionType) {
      setStep(1);
      return;
    }

    if (contactMode === 'doctor' && !selectedDoctor) {
      setStep(2);
      return;
    }

    if (contactMode === 'other' && !customContactName.trim()) {
      setStep(2);
      return;
    }

    setSubmitting(true);

    const purpose = isEdit
      ? schedule.purpose || (isCall ? 'Phone Call Follow-up' : 'Clinic Visit')
      : isCall
      ? 'Phone Call Follow-up'
      : 'Clinic Visit';

    if (isEdit) {
      router.put(
        `/mr/schedule/${schedule.id}`,
        {
          action_type: actionType,
          contact_type: contactMode === 'doctor' ? 'doctor' : customContactType,
          doctor_id: contactMode === 'doctor' ? selectedDoctor.id : null,
          custom_contact_name: contactMode === 'other' ? customContactName.trim() : null,
          scheduled_date: scheduledDate,
          priority,
          status,
          purpose,
          notes: remarks.trim() || null,
          outcome_note: outcomeNote.trim() || null,
          work_with: workWithIds.length > 0 ? workWithIds : null,
        },
        {
          onError: (errors) => {
            const firstError = Object.values(errors)[0];
            setError(firstError || 'Could not update activity. Please check the fields.');
          },
          onFinish: () => {
            setSubmitting(false);
          },
        }
      );
      return;
    }

    router.post(
      '/mr/schedule',
      {
        action_type: actionType,
        contact_type: contactMode === 'doctor' ? 'doctor' : customContactType,
        doctor_id: contactMode === 'doctor' ? selectedDoctor.id : null,
        custom_contact_name: contactMode === 'other' ? customContactName.trim() : null,
        scheduled_date: scheduledDate,
        priority: 'normal',
        purpose,
        notes: remarks.trim() || null,
        work_with: workWithIds.length > 0 ? workWithIds : null,
        redirect_to: contactMode === 'doctor' ? 'detailing-pob' : '/mr/visits',
      },
      {
        onError: (errors) => {
          const firstError = Object.values(errors)[0];
          setError(firstError || 'Could not create activity. Please check the fields.');
        },
        onFinish: () => {
          setSubmitting(false);
        },
      }
    );
  };

  const stepTitle = isEdit
    ? isCall
      ? 'Edit Phone Call'
      : 'Edit Clinic Visit'
    : step === 1
    ? 'Activity Type'
    : step === 2
    ? isCall
      ? 'Who to Call?'
      : 'Who to Visit?'
    : isCall
    ? 'Call Details'
    : 'Visit Details';

  return (
    <div className="min-h-screen bg-[#f8f9fc] flex flex-col font-sans antialiased text-slate-800">
      {/* Sticky Full-Screen Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200/80">
        <div className="max-w-2xl mx-auto h-14 px-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">{!isEdit && step > 1 ? 'Back' : 'Visits'}</span>
          </button>

          <div className="text-center min-w-0">
            <h1 className="text-sm font-bold text-slate-900 truncate">{stepTitle}</h1>
            <p className="text-[11px] text-slate-400">
              {isEdit ? 'Update details' : `Step ${step} of 3`}
            </p>
          </div>

          <Link
            href="/mr/visits"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            title="Close"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </Link>
        </div>

        {/* Step Progress Bar */}
        {!isEdit && (
          <div className="h-1 bg-slate-100 w-full">
            <div
              className="h-full bg-slate-900 transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-5 pb-28">
        {error && (
          <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700">
            {error}
          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* STEP 1: ACTIVITY TYPE (PHONE CALL OR CLINIC VISIT)                */}
        {/* ----------------------------------------------------------------- */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-slate-900">What would you like to log?</h2>
              <p className="text-xs text-slate-500">
                Choose the activity type to continue.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => handleSelectActivity('visit')}
                className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer flex sm:flex-col items-center sm:items-start gap-4 bg-white ${
                  actionType === 'visit'
                    ? 'border-slate-900 shadow-sm ring-2 ring-slate-900/10'
                    : 'border-slate-200 hover:border-slate-400'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900">Clinic Visit</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    In-person visit to a doctor or clinic
                  </p>
                </div>
                <span
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    actionType === 'visit'
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {actionType === 'visit' && <Check className="w-3 h-3" />}
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectActivity('call')}
                className={`p-5 rounded-2xl border-2 text-left transition-all cursor-pointer flex sm:flex-col items-center sm:items-start gap-4 bg-white ${
                  actionType === 'call'
                    ? 'border-slate-900 shadow-sm ring-2 ring-slate-900/10'
                    : 'border-slate-200 hover:border-slate-400'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                  <PhoneCall className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900">Phone Call</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Quick follow-up or check-in call
                  </p>
                </div>
                <span
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    actionType === 'call'
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  {actionType === 'call' && <Check className="w-3 h-3" />}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* STEP 2: SELECT DOCTOR OR CLINIC (WITH SEARCH AT TOP)              */}
        {/* ----------------------------------------------------------------- */}
        {step === 2 && (
          <div className="space-y-3">
            {/* Search & Mode Toggle */}
            <div className="sticky top-[60px] z-20 bg-[#f8f9fc] pt-1 pb-2 space-y-2.5">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={doctorSearch}
                  onChange={(e) => setDoctorSearch(e.target.value)}
                  placeholder={`Search doctor, clinic, area or specialty to ${isCall ? 'call' : 'visit'}...`}
                  className="w-full pl-10 pr-9 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900 shadow-2xs"
                />
                {doctorSearch && (
                  <button
                    type="button"
                    onClick={() => setDoctorSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setContactMode('doctor')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    contactMode === 'doctor'
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Doctors ({filteredDoctors.length})
                </button>
                <button
                  type="button"
                  onClick={() => setContactMode('other')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    contactMode === 'other'
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  Clinic / Chemist / Other
                </button>
              </div>
            </div>

            {contactMode === 'doctor' ? (
              filteredDoctors.length === 0 ? (
                <div className="bg-white rounded-2xl border border-slate-200 py-10 px-4 text-center space-y-2">
                  <p className="text-sm font-medium text-slate-700">No doctors found</p>
                  <p className="text-xs text-slate-400">
                    Try a different search term or add a clinic/chemist manually.
                  </p>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
                  {filteredDoctors.map((doc) => {
                    const tier = TIER_LABELS[doc.tier] || TIER_LABELS.class_c;
                    const isSelected = selectedDoctor?.id === doc.id;
                    return (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => handleSelectDoctor(doc)}
                        className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-slate-900/5'
                            : 'hover:bg-slate-50 active:bg-slate-100'
                        }`}
                      >
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex items-center gap-2 min-w-0">
                            <p className="text-sm font-semibold text-slate-900 truncate">
                              {doc.name}
                            </p>
                            <span
                              className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full border shrink-0 ${tier.className}`}
                            >
                              {tier.label}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 truncate">
                            {doc.clinic_hospital_name}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-slate-400 pt-0.5">
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {[doc.territory, doc.city].filter(Boolean).join(', ') || '—'}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {formatLastVisited(doc.last_visited_at)}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'bg-slate-900 border-slate-900 text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )
            ) : (
              <form
                onSubmit={handleContinueOther}
                className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Contact Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={customContactName}
                    onChange={(e) => setCustomContactName(e.target.value)}
                    placeholder="e.g. Apollo Pharmacy / City Hospital"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Type
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'chemist', label: 'Chemist' },
                      { id: 'hospital', label: 'Hospital' },
                      { id: 'stockist', label: 'Stockist' },
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setCustomContactType(t.id)}
                        className={`py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          customContactType === t.id
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
                >
                  Continue
                </button>
              </form>
            )}
          </div>
        )}

        {/* ----------------------------------------------------------------- */}
        {/* STEP 3: DOCTOR DETAILS, WORK WITH (MULTISELECT) & REMARKS         */}
        {/* ----------------------------------------------------------------- */}
        {step === 3 && (
          <form id="visit-create-form" onSubmit={handleSubmit} className="space-y-4">
            {/* Activity Badge + Date */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              {isEdit ? (
                <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setActionType('visit')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      actionType === 'visit'
                        ? 'bg-white text-teal-700 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Stethoscope className="w-3.5 h-3.5" />
                    <span>Visit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActionType('call')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      actionType === 'call'
                        ? 'bg-white text-sky-700 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Call</span>
                  </button>
                </div>
              ) : (
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                    isCall
                      ? 'bg-sky-50 text-sky-700 border border-sky-200'
                      : 'bg-teal-50 text-teal-700 border border-teal-200'
                  }`}
                >
                  {isCall ? <PhoneCall className="w-3.5 h-3.5" /> : <Stethoscope className="w-3.5 h-3.5" />}
                  <span>{isCall ? 'Phone Call' : 'Clinic Visit'}</span>
                </span>
              )}

              <label className="inline-flex items-center gap-1.5 bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs text-slate-700">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <input
                  type="date"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="focus:outline-none text-xs font-medium bg-transparent"
                  required
                />
              </label>
            </div>

            {/* Selected Doctor / Contact Details Card */}
            {selectedDoctor ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="flex-1 min-w-0">
                    <DoctorSearchSelect
                      doctors={doctorList}
                      value={String(selectedDoctor.id)}
                      onChange={(docId) => {
                        const found = doctorList.find((d) => String(d.id) === String(docId));
                        if (found) setSelectedDoctor(found);
                      }}
                      onDoctorCreated={handleDoctorCreated}
                      placeholder="Search & switch doctor..."
                    />
                  </div>
                  {selectedDoctor.phone && (
                    <a
                      href={`tel:${selectedDoctor.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-medium shrink-0"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Call</span>
                    </a>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100 text-xs">
                  <div>
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Area
                    </span>
                    <span className="font-medium text-slate-800 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="truncate">
                        {[selectedDoctor.territory, selectedDoctor.city].filter(Boolean).join(', ') || '—'}
                      </span>
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Class
                    </span>
                    <span
                      className={`inline-block mt-0.5 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                        (TIER_LABELS[selectedDoctor.tier] || TIER_LABELS.class_c).className
                      }`}
                    >
                      {(TIER_LABELS[selectedDoctor.tier] || TIER_LABELS.class_c).label}
                    </span>
                  </div>

                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider block">
                      Last Visited
                    </span>
                    <span className="font-medium text-slate-800 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                      <span>{formatLastVisited(selectedDoctor.last_visited_at)}</span>
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5 text-xs text-slate-600">
                  <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{selectedDoctor.clinic_hospital_name}</span>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-base font-bold text-slate-900 truncate">
                    {customContactName}
                  </h2>
                  <p className="text-xs text-slate-500 capitalize mt-0.5">
                    {customContactType}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Change
                </button>
              </div>
            )}

            {/* Work With (Multiselect) */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-slate-400" />
                  <span>Work With</span>
                </label>
                <span className="text-[11px] text-slate-400">Optional · multi-select</span>
              </div>

              {/* Selected Colleague Chips */}
              {selectedColleagues.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {selectedColleagues.map((colleague) => (
                    <span
                      key={colleague.id}
                      className="inline-flex items-center gap-1 pl-2.5 pr-1.5 py-1 rounded-full bg-slate-900 text-white text-xs font-medium"
                    >
                      <span>{colleague.name}</span>
                      <button
                        type="button"
                        onClick={() => toggleWorkWith(colleague.id)}
                        className="p-0.5 rounded-full hover:bg-white/20 cursor-pointer"
                        aria-label={`Remove ${colleague.name}`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Search / Toggle List */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={workWithSearch}
                  onFocus={() => setShowWorkWithList(true)}
                  onChange={(e) => {
                    setWorkWithSearch(e.target.value);
                    setShowWorkWithList(true);
                  }}
                  placeholder={
                    colleagues.length > 0
                      ? 'Select colleagues who visited with you...'
                      : 'No other team members available'
                  }
                  disabled={colleagues.length === 0}
                  className="w-full pl-8 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-slate-900 disabled:opacity-60"
                />
              </div>

              {showWorkWithList && colleagues.length > 0 && (
                <div className="max-h-44 overflow-y-auto rounded-xl border border-slate-200 divide-y divide-slate-100">
                  {filteredColleagues.length === 0 ? (
                    <p className="py-4 text-center text-xs text-slate-400">No matches found.</p>
                  ) : (
                    filteredColleagues.map((colleague) => {
                      const isSelected = workWithIds.includes(colleague.id);
                      return (
                        <button
                          key={colleague.id}
                          type="button"
                          onClick={() => toggleWorkWith(colleague.id)}
                          className={`w-full px-3 py-2 text-left flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            isSelected ? 'bg-slate-50' : 'hover:bg-slate-50'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-slate-900 truncate">
                              {colleague.name}
                            </p>
                            <p className="text-[10px] text-slate-400 capitalize truncate">
                              {(colleague.role || 'Staff').replace('_', ' ')}
                            </p>
                          </div>
                          <span
                            className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'bg-slate-900 border-slate-900 text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3" />}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              )}
            </div>

            {/* Status & Priority (Edit Mode) */}
            {isEdit && (
              <div className="bg-white rounded-2xl border border-slate-200 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-800 mb-1.5">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:bg-white focus:outline-none focus:border-slate-900 cursor-pointer"
                  >
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                    <option value="missed">Missed</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-800 mb-1.5">Priority</label>
                  <div className="flex items-center gap-1.5">
                    {['high', 'normal', 'low'].map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPriority(p)}
                        className={`flex-1 py-2 rounded-xl border font-semibold capitalize text-xs transition-colors cursor-pointer ${
                          priority === p
                            ? p === 'high'
                              ? 'bg-rose-50 border-rose-300 text-rose-700'
                              : 'bg-slate-900 border-slate-900 text-white'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Remarks */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
              <label className="block text-xs font-bold text-slate-800">
                Remarks
              </label>
              <textarea
                rows={4}
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Add any discussion notes, doctor feedback, or follow-up remarks..."
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-slate-900 resize-none"
              />
            </div>

            {isEdit && status === 'completed' && (
              <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
                <label className="block text-xs font-bold text-slate-800">
                  Outcome Note
                </label>
                <textarea
                  rows={2}
                  value={outcomeNote}
                  onChange={(e) => setOutcomeNote(e.target.value)}
                  placeholder="Summary of call/visit outcome..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-slate-900 resize-none"
                />
              </div>
            )}
          </form>
        )}
      </main>

      {/* Sticky Bottom Navigation / Submit Bar */}
      <div className="fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-xs border-t border-slate-200 px-4 py-3">
        <div className="max-w-2xl mx-auto">
          {step < 3 ? (
            <button
              key="btn-continue"
              type="button"
              onClick={handleNextStep}
              disabled={
                (step === 1 && !actionType) ||
                (step === 2 && contactMode === 'doctor' && !selectedDoctor) ||
                (step === 2 && contactMode === 'other' && !customContactName.trim())
              }
              className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Continue</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              key="btn-submit"
              type="button"
              onClick={handleSubmit}
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {submitting
                  ? 'Saving...'
                  : isEdit
                  ? 'Save Changes'
                  : isCall
                  ? 'Create Phone Call'
                  : 'Create Clinic Visit'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
