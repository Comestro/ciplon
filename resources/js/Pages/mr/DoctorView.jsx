import { useState } from 'react';
import { Link } from '@inertiajs/react';
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Building2,
  Clock,
  Calendar,
  Cake,
  Heart,
  Pencil,
  Package,
  CalendarClock,
  Gift,
  Handshake,
  CheckCircle2,
  FileText,
  Target,
  Presentation,
} from 'lucide-react';
import MRLayout from '../../layouts/MR/MRLayout';

const TIER_LABELS = {
  core: { label: 'Core KOL', className: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  class_a: { label: 'Class A', className: 'bg-teal-50 text-teal-700 border-teal-200' },
  class_b: { label: 'Class B', className: 'bg-amber-50 text-amber-700 border-amber-200' },
  class_c: { label: 'Class C', className: 'bg-slate-100 text-slate-600 border-slate-200' },
};

const VISIT_STATUS_CLASSES = {
  completed: 'bg-emerald-50 text-emerald-700',
  scheduled: 'bg-sky-50 text-sky-700',
  missed: 'bg-rose-50 text-rose-700',
  cancelled: 'bg-slate-100 text-slate-500',
};

const POB_STATUS_CLASSES = {
  delivered: 'bg-emerald-50 text-emerald-700',
  dispatched: 'bg-sky-50 text-sky-700',
  verified: 'bg-violet-50 text-violet-700',
  submitted: 'bg-amber-50 text-amber-700',
};

const SCHEDULE_STATUS_CLASSES = {
  completed: 'bg-emerald-50 text-emerald-700',
  pending: 'bg-amber-50 text-amber-700',
  missed: 'bg-rose-50 text-rose-700',
  rescheduled: 'bg-sky-50 text-sky-700',
};

function formatDate(value) {
  if (!value) return null;
  const datePart = String(value).slice(0, 10);
  const d = new Date(`${datePart}T00:00:00`);
  if (Number.isNaN(d.getTime())) return datePart;
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function formatDayLabel(daysUntil) {
  if (daysUntil === null || daysUntil === undefined) return null;
  if (daysUntil === 0) return 'Today';
  if (daysUntil === 1) return 'Tomorrow';
  return `In ${daysUntil}d`;
}

function formatCurrency(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
}

export default function DoctorView({
  doctor,
  visits = [],
  pobOrders = [],
  samples = [],
  schedules = [],
  sponsorships = [],
  stats = {},
}) {
  const [activeTab, setActiveTab] = useState('overview');

  const tier = TIER_LABELS[doctor.tier] || TIER_LABELS.class_c;
  const initial = (doctor.name || 'D').replace(/^Dr\.?\s*/i, '').charAt(0).toUpperCase() || 'D';

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FileText },
    { id: 'visits', label: 'Visits', count: stats.total_visits || 0, icon: CalendarClock },
    { id: 'pob', label: 'POB Orders', count: stats.pob_count || 0, icon: Package },
    { id: 'samples', label: 'Samples', count: stats.samples_count || 0, icon: Gift },
    {
      id: 'more',
      label: 'Schedules & More',
      count: (schedules.length || 0) + (sponsorships.length || 0),
      icon: Handshake,
    },
  ];

  const latestVisit = visits[0] || null;

  return (
    <MRLayout title={doctor.name || 'Doctor Profile'}>
      <div className="space-y-4">
        {/* Back Link */}
        <Link
          href="/mr/doctors"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Doctors</span>
        </Link>

        {/* Profile Header */}
        <div className="bg-white rounded-xl border border-slate-200/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-slate-900 text-white font-bold text-lg flex items-center justify-center shrink-0">
              {initial}
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-slate-900 truncate">
                  {doctor.name}
                </h2>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${tier.className}`}>
                  {tier.label}
                </span>
                <span
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${
                    doctor.status === 'active'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {doctor.status}
                </span>
              </div>

              <p className="text-xs text-slate-500 mt-0.5 truncate">
                {doctor.specialization}
                {doctor.qualification ? ` · ${doctor.qualification}` : ''}
              </p>

              <p className="text-xs text-slate-600 mt-1 flex items-center gap-1.5 truncate">
                <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate">{doctor.clinic_hospital_name}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={`/mr/detailing?doctor_id=${doctor.id}`}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-medium transition-colors"
            >
              <Presentation className="w-3.5 h-3.5" />
              <span>Slides</span>
            </Link>
            {doctor.phone && (
              <a
                href={`tel:${doctor.phone.replace(/\s+/g, '')}`}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call</span>
              </a>
            )}
            <Link
              href={`/mr/doctors/${doctor.id}/edit`}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Edit</span>
            </Link>
          </div>
        </div>

        {/* Compact Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          <div className="bg-white rounded-xl border border-slate-200/80 px-3.5 py-2.5">
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider block">
              Visits (This Month)
            </span>
            <p className="text-base font-bold text-slate-900 mt-0.5">
              {stats.total_visits || 0}{' '}
              <span className="text-xs font-normal text-slate-400">
                ({stats.completed_this_month || 0}/{doctor.target_frequency_per_month || 0})
              </span>
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200/80 px-3.5 py-2.5">
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider block">
              POB Orders
            </span>
            <p className="text-base font-bold text-slate-900 mt-0.5">
              {stats.pob_count || 0}{' '}
              <span className="text-xs font-normal text-slate-400">
                ({formatCurrency(stats.pob_total_amount)})
              </span>
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200/80 px-3.5 py-2.5">
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider block">
              Samples Logged
            </span>
            <p className="text-base font-bold text-slate-900 mt-0.5">
              {stats.samples_count || 0}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200/80 px-3.5 py-2.5">
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider block">
              Pending Follow-ups
            </span>
            <p className="text-base font-bold text-slate-900 mt-0.5">
              {stats.schedules_pending || 0}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-200/70 text-slate-600'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/80 p-4 space-y-4">
              <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Contact &amp; Clinic Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] text-slate-400 block">Phone</span>
                    <span className="font-medium text-slate-800">{doctor.phone || '—'}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <span className="text-[11px] text-slate-400 block">Email</span>
                    <span className="font-medium text-slate-800 break-all">{doctor.email || '—'}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 sm:col-span-2">
                  <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] text-slate-400 block">Address &amp; Territory</span>
                    <span className="font-medium text-slate-800">
                      {[doctor.address, doctor.territory, doctor.city].filter(Boolean).join(', ') || '—'}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] text-slate-400 block">Visiting Hours</span>
                    <span className="font-medium text-slate-800">{doctor.visiting_hours || '—'}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] text-slate-400 block">Visiting Days</span>
                    <span className="font-medium text-slate-800">{doctor.visiting_days || '—'}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Target className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] text-slate-400 block">Target Frequency</span>
                    <span className="font-medium text-slate-800">
                      {doctor.target_frequency_per_month} visits / month
                    </span>
                  </div>
                </div>
              </div>

              {doctor.notes && (
                <div className="pt-3 border-t border-slate-100">
                  <span className="text-[11px] font-medium text-slate-400 block mb-1">
                    Detailing Notes
                  </span>
                  <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                    {doctor.notes}
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-4">
              {/* Special Dates */}
              <div className="bg-white rounded-xl border border-slate-200/80 p-4 space-y-3">
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Special Dates
                </h3>

                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-2 text-slate-600">
                    <Cake className="w-4 h-4 text-pink-500" />
                    <span>Birthday</span>
                  </span>
                  <div className="text-right">
                    <span className="font-medium text-slate-800 block">
                      {formatDate(doctor.birthday) || 'Not set'}
                    </span>
                    {doctor.birthday_days_until !== null && doctor.birthday_days_until !== undefined && (
                      <span className="text-[10px] text-pink-600 font-medium">
                        {formatDayLabel(doctor.birthday_days_until)}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 text-xs pt-2.5 border-t border-slate-100">
                  <span className="inline-flex items-center gap-2 text-slate-600">
                    <Heart className="w-4 h-4 text-rose-500" />
                    <span>Anniversary</span>
                  </span>
                  <div className="text-right">
                    <span className="font-medium text-slate-800 block">
                      {formatDate(doctor.anniversary) || 'Not set'}
                    </span>
                    {doctor.anniversary_days_until !== null && doctor.anniversary_days_until !== undefined && (
                      <span className="text-[10px] text-rose-600 font-medium">
                        {formatDayLabel(doctor.anniversary_days_until)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Latest Visit Snapshot */}
              <div className="bg-white rounded-xl border border-slate-200/80 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Last Visit
                  </h3>
                  {visits.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setActiveTab('visits')}
                      className="text-[11px] font-medium text-teal-700 hover:underline cursor-pointer"
                    >
                      View all
                    </button>
                  )}
                </div>

                {latestVisit ? (
                  <div className="text-xs space-y-1">
                    <p className="font-medium text-slate-800">
                      {formatDate(latestVisit.visit_date)}
                      {latestVisit.visit_time ? ` · ${latestVisit.visit_time}` : ''}
                    </p>
                    <p className="text-[11px] text-slate-500 capitalize">
                      {latestVisit.call_type?.replace('_', ' ') || 'Visit'} · {latestVisit.status}
                    </p>
                    {latestVisit.remarks && (
                      <p className="text-slate-600 pt-1 line-clamp-3">{latestVisit.remarks}</p>
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400">No visits recorded yet.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'visits' && (
          <div className="bg-white rounded-xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
            {visits.length === 0 ? (
              <p className="py-10 text-center text-xs text-slate-400">No visit history recorded for this doctor.</p>
            ) : (
              visits.map((visit) => (
                <div key={visit.id} className="p-3.5 sm:px-4 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-slate-900">
                        {formatDate(visit.visit_date)}
                      </span>
                      {visit.visit_time && <span className="text-slate-400">{visit.visit_time}</span>}
                      <span className="text-slate-400 capitalize">
                        · {visit.call_type?.replace('_', ' ') || 'Visit'}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${
                        VISIT_STATUS_CLASSES[visit.status] || 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {visit.status}
                    </span>
                  </div>

                  {Array.isArray(visit.products_detailed) && visit.products_detailed.length > 0 && (
                    <p className="text-xs text-slate-600">
                      <span className="text-slate-400">Detailed:</span>{' '}
                      {visit.products_detailed.join(', ')}
                    </p>
                  )}

                  {visit.samples_given && (
                    <p className="text-xs text-slate-600">
                      <span className="text-slate-400">Samples:</span> {visit.samples_given}
                    </p>
                  )}

                  {visit.doctor_feedback && (
                    <p className="text-xs text-slate-600">
                      <span className="text-slate-400">Feedback:</span>{' '}
                      <span className="capitalize">{visit.doctor_feedback.replace(/_/g, ' ')}</span>
                    </p>
                  )}

                  {visit.remarks && (
                    <p className="text-xs text-slate-500">{visit.remarks}</p>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'pob' && (
          <div className="bg-white rounded-xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
            {pobOrders.length === 0 ? (
              <p className="py-10 text-center text-xs text-slate-400">No POB orders linked to this doctor.</p>
            ) : (
              pobOrders.map((order) => (
                <div key={order.id} className="p-3.5 sm:px-4 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-slate-900">
                        {order.order_no}{' '}
                        <span className="font-normal text-slate-500">· {order.chemist_name}</span>
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {formatDate(order.created_at)} · {order.items_count} item(s)
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-bold text-slate-900">
                        {formatCurrency(order.total_amount)}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${
                          POB_STATUS_CLASSES[order.status] || 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                  {order.notes && <p className="text-xs text-slate-500">{order.notes}</p>}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'samples' && (
          <div className="bg-white rounded-xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
            {samples.length === 0 ? (
              <p className="py-10 text-center text-xs text-slate-400">No sample distributions recorded yet.</p>
            ) : (
              samples.map((sample) => (
                <div key={sample.id} className="p-3.5 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-medium text-slate-900">
                      {sample.samples_given}
                    </p>
                    {Array.isArray(sample.products_detailed) && sample.products_detailed.length > 0 && (
                      <p className="text-[11px] text-slate-400 truncate">
                        Detailed: {sample.products_detailed.join(', ')}
                      </p>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-500 shrink-0">
                    {formatDate(sample.visit_date)}
                  </span>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'more' && (
          <div className="space-y-4">
            <section className="space-y-1.5">
              <h3 className="px-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Schedules &amp; Follow-ups ({schedules.length})
              </h3>
              <div className="bg-white rounded-xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
                {schedules.length === 0 ? (
                  <p className="py-8 text-center text-xs text-slate-400">No scheduled calls or visits.</p>
                ) : (
                  schedules.map((sch) => (
                    <div key={sch.id} className="p-3.5 sm:px-4 space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-900">{sch.purpose}</span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${
                            SCHEDULE_STATUS_CLASSES[sch.status] || 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {sch.status}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 capitalize">
                        {formatDate(sch.scheduled_date)} · {sch.action_type} · {sch.priority} priority
                      </p>
                      {sch.outcome_note && (
                        <p className="text-xs text-slate-600 flex items-start gap-1.5 pt-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{sch.outcome_note}</span>
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </section>

            <section className="space-y-1.5">
              <h3 className="px-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Sponsorships ({sponsorships.length})
              </h3>
              <div className="bg-white rounded-xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
                {sponsorships.length === 0 ? (
                  <p className="py-8 text-center text-xs text-slate-400">No sponsorships recorded.</p>
                ) : (
                  sponsorships.map((sp) => (
                    <div key={sp.id} className="p-3.5 sm:px-4 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-slate-900">{sp.title}</p>
                        <p className="text-[11px] text-slate-400 capitalize">
                          {sp.type?.replace('_', ' ')}
                          {sp.event_date ? ` · ${formatDate(sp.event_date)}` : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900">
                          {formatCurrency(sp.amount)}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 capitalize">
                          {sp.status}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        )}
      </div>
    </MRLayout>
  );
}
