import { useState, useMemo } from 'react';
import { Link, router } from '@inertiajs/react';
import { Cake, Heart, Phone, Search } from 'lucide-react';
import MRLayout from '../../layouts/MR/MRLayout';

const RANGE_OPTIONS = [
  { label: '7 days', value: 7 },
  { label: '30 days', value: 30 },
  { label: '60 days', value: 60 },
  { label: '90 days', value: 90 },
  { label: '1 year', value: 365 },
];

export default function DoctorCelebrations({
  events = [],
  selectedDays = 30,
}) {
  const [typeFilter, setTypeFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const handleRangeChange = (days) => {
    router.get('/mr/celebrations', { days }, { preserveState: true, preserveScroll: true });
  };

  const filteredEvents = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return events.filter((item) => {
      if (typeFilter !== 'all' && item.type !== typeFilter) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        item.doctor_name?.toLowerCase().includes(query) ||
        item.clinic_hospital_name?.toLowerCase().includes(query)
      );
    });
  }, [events, typeFilter, searchTerm]);

  const todayEvents = useMemo(
    () => filteredEvents.filter((item) => item.days_until === 0),
    [filteredEvents]
  );

  const upcomingEvents = useMemo(
    () => filteredEvents.filter((item) => item.days_until > 0),
    [filteredEvents]
  );

  const formatCountdown = (daysUntil) => {
    if (daysUntil === 0) return 'Today';
    if (daysUntil === 1) return 'Tomorrow';
    return `${daysUntil}d`;
  };

  const renderEventRow = (event) => {
    const isBirthday = event.type === 'birthday';
    const isToday = event.days_until === 0;

    return (
      <div
        key={event.id}
        className={`px-3.5 py-2.5 flex items-center justify-between gap-3 transition-colors hover:bg-slate-50/80 ${
          isToday ? 'bg-rose-50/30' : ''
        }`}
      >
        <Link
          href={`/mr/doctors/${event.doctor_id}`}
          className="flex items-center gap-2.5 min-w-0 flex-1 group"
        >
          {isBirthday ? (
            <Cake className="w-4 h-4 text-pink-500 shrink-0" />
          ) : (
            <Heart className="w-4 h-4 text-rose-500 shrink-0" />
          )}

          <div className="min-w-0">
            <p className="text-sm font-medium text-slate-900 truncate group-hover:text-teal-700 transition-colors">
              {event.doctor_name}
            </p>
            <p className="text-[11px] text-slate-400 truncate">
              {event.clinic_hospital_name}
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden sm:inline text-xs text-slate-500">
            {event.display_date}
          </span>

          <span
            className={`text-[11px] font-medium px-2 py-0.5 rounded-md ${
              isToday
                ? 'bg-rose-100 text-rose-700'
                : event.days_until <= 7
                ? 'bg-amber-50 text-amber-700'
                : 'bg-slate-100 text-slate-500'
            }`}
          >
            {event.days_until <= 1 ? (
              formatCountdown(event.days_until)
            ) : (
              <>
                <span className="sm:hidden">{event.display_date}</span>
                <span className="hidden sm:inline">{formatCountdown(event.days_until)}</span>
              </>
            )}
          </span>

          {event.phone && (
            <a
              href={`tel:${event.phone.replace(/\s+/g, '')}`}
              title="Call"
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    );
  };

  return (
    <MRLayout title="Celebrations">
      <div className="space-y-4">
        {/* Minimal Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {[
              { id: 'all', label: 'All' },
              { id: 'birthday', label: 'Birthdays' },
              { id: 'anniversary', label: 'Anniversaries' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTypeFilter(tab.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  typeFilter === tab.id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                {tab.label}
              </button>
            ))}

            <select
              value={selectedDays}
              onChange={(e) => handleRangeChange(Number(e.target.value))}
              className="ml-1 px-2 py-1 rounded-lg bg-white border border-slate-200 text-xs text-slate-600 focus:outline-none focus:border-slate-400"
            >
              {RANGE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="relative w-full sm:w-52">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search doctor or clinic..."
              className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-slate-400"
            />
          </div>
        </div>

        {/* Empty State */}
        {filteredEvents.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200/80 py-10 px-4 text-center">
            <p className="text-xs text-slate-500">
              No upcoming birthdays or anniversaries in the next {selectedDays} days.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Today Section */}
            {todayEvents.length > 0 && (
              <section className="space-y-1.5">
                <h3 className="px-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Today ({todayEvents.length})
                </h3>
                <div className="bg-white rounded-xl border border-rose-200/80 divide-y divide-rose-100/70 overflow-hidden">
                  {todayEvents.map(renderEventRow)}
                </div>
              </section>
            )}

            {/* Upcoming Section */}
            {upcomingEvents.length > 0 && (
              <section className="space-y-1.5">
                <h3 className="px-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Upcoming ({upcomingEvents.length})
                </h3>
                <div className="bg-white rounded-xl border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
                  {upcomingEvents.map(renderEventRow)}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </MRLayout>
  );
}
