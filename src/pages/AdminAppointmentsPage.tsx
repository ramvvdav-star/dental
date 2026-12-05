import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
} from 'lucide-react';
import {
  APPOINTMENT_STATUSES,
  type AppointmentRecord,
  type AppointmentStatus,
  CLINIC_LOCATIONS,
} from '../server/clinicConstants.ts';
import { usePageMeta } from '../utils/seo.ts';

interface AuthStatusResponse {
  configured: boolean;
  source: 'env' | 'claimed' | 'unclaimed';
}

const STATUS_LABEL: Record<AppointmentStatus, { text: string; tone: string }> = {
  pending: { text: 'Pending Review', tone: 'text-amber-800 bg-amber-50 border-amber-200' },
  contacted: { text: 'Contacted', tone: 'text-sky-800 bg-sky-50 border-sky-200' },
  completed: { text: 'Completed', tone: 'text-emerald-800 bg-emerald-50 border-emerald-200' },
  cancelled: { text: 'Cancelled', tone: 'text-slate-700 bg-slate-100 border-slate-200' },
};

export function AdminAppointmentsPage() {
  usePageMeta({
    title: 'Staff Appointments Portal | FLOSS Dental Janakpuri',
    description: 'Internal clinic appointment enquiry management portal.',
    canonicalPath: '/admin',
  });

  // Session token kept strictly in React memory (never persisted to browser storage)
  const [token, setToken] = useState<string | null>(null);
  const [authStatus, setAuthStatus] = useState<AuthStatusResponse | null>(null);
  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [authLoading, setAuthLoading] = useState(true);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [locationFilter, setLocationFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/auth-status')
      .then((res) => res.json())
      .then((data: AuthStatusResponse) => {
        if (active) setAuthStatus(data);
      })
      .catch(() => {
        if (active) setAuthError('Unable to reach server portal configuration.');
      })
      .finally(() => {
        if (active) setAuthLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const fetchAppointments = useCallback(
    async (authToken: string) => {
      setLoadingList(true);
      setListError(null);
      try {
        const params = new URLSearchParams();
        if (locationFilter !== 'all') params.set('location', locationFilter);
        if (statusFilter !== 'all') params.set('status', statusFilter);

        const res = await fetch(`/api/admin/appointments?${params.toString()}`, {
          headers: { Authorization: `Bearer ${authToken}` },
        });
        if (res.status === 401) {
          setToken(null);
          setAuthError('Your staff session expired. Please sign in again.');
          return;
        }
        const data = await res.json();
        if (!res.ok) {
          setListError(data.error || 'Unable to load appointments.');
          return;
        }
        setAppointments(data.appointments || []);
      } catch {
        setListError('Network error while loading appointment enquiries.');
      } finally {
        setLoadingList(false);
      }
    },
    [locationFilter, statusFilter],
  );

  useEffect(() => {
    if (token) {
      fetchAppointments(token);
    }
  }, [token, fetchAppointments]);

  const handleSetup = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passcode.length < 8) {
      setAuthError('Passcode must be at least 8 characters long.');
      return;
    }
    if (passcode !== confirmPasscode) {
      setAuthError('Passcodes do not match.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Setup failed.');
        return;
      }
      setToken(data.token);
      setAuthStatus({ configured: true, source: 'claimed' });
      setPasscode('');
      setConfirmPasscode('');
    } catch {
      setAuthError('Network error during initial portal setup.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || 'Sign in failed.');
        return;
      }
      setToken(data.token);
      setPasscode('');
    } catch {
      setAuthError('Network error while signing in.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleStatusChange = async (id: string, nextStatus: AppointmentStatus) => {
    if (!token) return;
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/appointments/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json();
      if (res.ok && data.appointment) {
        setAppointments((prev) =>
          prev.map((item) => (item.id === id ? data.appointment : item)),
        );
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const counts = useMemo(() => {
    return {
      total: appointments.length,
      pending: appointments.filter((a) => a.status === 'pending').length,
      contacted: appointments.filter((a) => a.status === 'contacted').length,
      completed: appointments.filter((a) => a.status === 'completed').length,
    };
  }, [appointments]);

  if (authLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-[#FAFBFC]">
        <Loader2 className="w-6 h-6 text-[#2A9D98] animate-spin" />
      </div>
    );
  }

  if (!token) {
    const isUnclaimed = authStatus?.configured === false;
    return (
      <div className="min-h-[75vh] bg-[#FAFBFC] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-[#263442]/12 rounded-2xl p-8 space-y-6">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-lg bg-[#142B45] text-white flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="font-[Manrope] text-2xl font-bold text-[#142B45]">
              {isUnclaimed ? 'Set Clinic Staff Passcode' : 'Staff Appointments Portal'}
            </h1>
            <p className="text-sm text-[#263442]/75 leading-relaxed">
              {isUnclaimed
                ? 'First-time setup: create a staff passcode (minimum 8 characters) to secure appointment enquiries, or set ADMIN_PASSCODE in server Secrets.'
                : 'Sign in with your clinic staff passcode to review and update patient appointment enquiries.'}
            </p>
          </div>

          {authError && (
            <div
              role="alert"
              className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-900"
            >
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={isUnclaimed ? handleSetup : handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="staff-passcode"
                className="block text-sm font-medium text-[#142B45] mb-1.5"
              >
                Staff Passcode
              </label>
              <input
                id="staff-passcode"
                type="password"
                required
                minLength={isUnclaimed ? 8 : 1}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAFBFC] border border-[#263442]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2A9D98]"
              />
            </div>

            {isUnclaimed && (
              <div>
                <label
                  htmlFor="staff-passcode-confirm"
                  className="block text-sm font-medium text-[#142B45] mb-1.5"
                >
                  Confirm Passcode
                </label>
                <input
                  id="staff-passcode-confirm"
                  type="password"
                  required
                  minLength={8}
                  value={confirmPasscode}
                  onChange={(e) => setConfirmPasscode(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAFBFC] border border-[#263442]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2A9D98]"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#142B45] hover:bg-[#1d3b5c] rounded-lg transition-colors disabled:opacity-60"
            >
              {authSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{isUnclaimed ? 'Save Passcode & Open Portal' : 'Sign In'}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-[#FAFBFC] py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#263442]/10 pb-6">
          <div>
            <p className="text-xs font-semibold text-[#2A9D98]">FLOSS Dental Janakpuri</p>
            <h1 className="font-[Manrope] text-2xl sm:text-3xl font-bold text-[#142B45]">
              Appointment Enquiries
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => fetchAppointments(token)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#142B45] bg-white border border-[#263442]/15 hover:bg-[#F1F5F7] rounded-lg transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => setToken(null)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#263442] bg-[#F1F5F7] hover:bg-[#e5edf1] rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Summary Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Shown', val: counts.total },
            { label: 'Pending Review', val: counts.pending },
            { label: 'Contacted', val: counts.contacted },
            { label: 'Completed', val: counts.completed },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-[#263442]/10 rounded-xl p-4 space-y-1"
            >
              <span className="text-xs text-[#263442]/70">{stat.label}</span>
              <div className="font-[Manrope] text-2xl font-bold text-[#142B45] tabular-nums">
                {stat.val}
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            aria-label="Filter by clinic location"
            className="px-3.5 py-2.5 text-sm bg-white border border-[#263442]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2A9D98]"
          >
            <option value="all">All Clinic Locations</option>
            {CLINIC_LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
            className="px-3.5 py-2.5 text-sm bg-white border border-[#263442]/15 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2A9D98]"
          >
            <option value="all">All Statuses</option>
            {APPOINTMENT_STATUSES.map((st) => (
              <option key={st} value={st}>
                {STATUS_LABEL[st].text}
              </option>
            ))}
          </select>
        </div>

        {listError && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-900">
            {listError}
          </div>
        )}

        {loadingList ? (
          <div className="py-12 flex justify-center">
            <Loader2 className="w-6 h-6 text-[#2A9D98] animate-spin" />
          </div>
        ) : appointments.length === 0 ? (
          <div className="bg-white border border-[#263442]/12 rounded-2xl p-10 text-center space-y-2">
            <CheckCircle2 className="w-7 h-7 text-[#2A9D98] mx-auto" />
            <p className="font-[Manrope] text-lg font-bold text-[#142B45]">
              No matching appointment enquiries
            </p>
            <p className="text-sm text-[#263442]/75">
              New submissions from the Contact &amp; Appointment form will appear here securely.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {appointments.map((appt) => {
              const statusMeta = STATUS_LABEL[appt.status] || STATUS_LABEL.pending;
              const digits = appt.phone.replace(/[^\d]/g, '');
              return (
                <div
                  key={appt.id}
                  className="bg-white border border-[#263442]/12 rounded-2xl p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#263442]/70">
                        <span className="font-mono tabular-nums font-medium text-[#142B45]">
                          {appt.reference_code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          Submitted {appt.created_at.slice(0, 10)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={`px-2 py-0.5 rounded border text-xs font-medium ${statusMeta.tone}`}
                        >
                          {statusMeta.text}
                        </span>
                      </div>
                      <h2 className="font-[Manrope] text-xl font-bold text-[#142B45]">
                        {appt.patient_name}
                      </h2>
                      <p className="text-sm font-medium text-[#2A9D98]">{appt.treatment}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {(['pending', 'contacted', 'completed', 'cancelled'] as const).map((st) => (
                        <button
                          key={st}
                          type="button"
                          disabled={updatingId === appt.id || appt.status === st}
                          onClick={() => handleStatusChange(appt.id, st)}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                            appt.status === st
                              ? 'bg-[#142B45] text-white border-[#142B45]'
                              : 'bg-[#FAFBFC] text-[#142B45] border-[#263442]/15 hover:bg-[#F1F5F7]'
                          } disabled:opacity-60`}
                        >
                          {STATUS_LABEL[st].text}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-3 border-t border-[#263442]/10 text-sm">
                    <div>
                      <span className="block text-xs text-[#263442]/65">Preferred Slot</span>
                      <span className="font-mono tabular-nums font-medium text-[#142B45]">
                        {appt.preferred_date} · {appt.preferred_time}
                      </span>
                    </div>
                    <div>
                      <span className="block text-xs text-[#263442]/65">Clinic Location</span>
                      <span className="text-[#263442]/90">{appt.clinic_location}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={`tel:${appt.phone.replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1.5 font-mono tabular-nums text-xs font-semibold text-[#142B45] hover:text-[#2A9D98]"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#2A9D98]" />
                        <span>{appt.phone}</span>
                      </a>
                      <a
                        href={`mailto:${appt.email}`}
                        className="inline-flex items-center gap-1.5 text-xs text-[#263442]/80 hover:text-[#142B45]"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#2A9D98]" />
                        <span>{appt.email}</span>
                      </a>
                      {digits && (
                        <a
                          href={`https://wa.me/${digits}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#2A9D98] hover:underline"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {appt.message && (
                    <div className="p-3 rounded-lg bg-[#F1F5F7] text-xs sm:text-sm text-[#263442]/85">
                      <span className="font-semibold text-[#142B45]">Patient Note: </span>
                      {appt.message}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
