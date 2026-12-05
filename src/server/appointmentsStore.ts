import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {
  APPOINTMENT_STATUSES,
  type AppointmentRecord,
  type AppointmentStatus,
} from './clinicConstants.ts';

const DATA_DIR = process.env.VERCEL
  ? path.join(os.tmpdir(), 'floss-dental-data')
  : path.resolve(process.cwd(), 'data');
const APPOINTMENTS_FILE = path.join(DATA_DIR, 'appointments.json');
const ADMIN_CREDENTIAL_FILE = path.join(DATA_DIR, 'admin.json');

interface StoredAdminCredential {
  salt: string;
  hash: string;
  createdAt: string;
}

function getSupabaseConfig(): { url: string; serviceKey: string } | null {
  const url = process.env.SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) return null;
  return { url: url.replace(/\/+$/, ''), serviceKey };
}

async function ensureDataDir(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readLocalAppointments(): Promise<AppointmentRecord[]> {
  try {
    const raw = await fs.readFile(APPOINTMENTS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err: unknown) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === 'ENOENT') return [];
    throw err;
  }
}

async function writeLocalAppointments(items: AppointmentRecord[]): Promise<void> {
  await ensureDataDir();
  const tmpFile = `${APPOINTMENTS_FILE}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(items, null, 2), 'utf8');
  await fs.rename(tmpFile, APPOINTMENTS_FILE);
}

export interface CreateAppointmentInput {
  patient_name: string;
  phone: string;
  email: string;
  clinic_location: string;
  treatment: string;
  preferred_date: string;
  preferred_time: string;
  message: string;
}

export async function createAppointment(
  input: CreateAppointmentInput,
): Promise<AppointmentRecord> {
  const record: AppointmentRecord = {
    id: crypto.randomUUID(),
    reference_code: `FD-${Date.now().toString(36).toUpperCase()}-${crypto
      .randomBytes(2)
      .toString('hex')
      .toUpperCase()}`,
    patient_name: input.patient_name,
    phone: input.phone,
    email: input.email,
    clinic_location: input.clinic_location,
    treatment: input.treatment,
    preferred_date: input.preferred_date,
    preferred_time: input.preferred_time,
    message: input.message,
    status: 'pending',
    created_at: new Date().toISOString(),
  };

  const supabase = getSupabaseConfig();
  if (supabase) {
    const res = await fetch(`${supabase.url}/rest/v1/appointments`, {
      method: 'POST',
      headers: {
        apikey: supabase.serviceKey,
        Authorization: `Bearer ${supabase.serviceKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify(record),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`Supabase insert failed (${res.status}): ${detail}`);
    }
    const inserted = (await res.json()) as AppointmentRecord[];
    return inserted[0] ?? record;
  }

  const existing = await readLocalAppointments();
  existing.unshift(record);
  await writeLocalAppointments(existing);
  return record;
}

export async function listAppointments(filters?: {
  location?: string;
  status?: string;
}): Promise<AppointmentRecord[]> {
  const supabase = getSupabaseConfig();
  let items: AppointmentRecord[];

  if (supabase) {
    const params = new URLSearchParams({
      select: '*',
      order: 'created_at.desc',
      limit: '250',
    });
    if (filters?.location && filters.location !== 'all') {
      params.append('clinic_location', `eq.${filters.location}`);
    }
    if (
      filters?.status &&
      filters.status !== 'all' &&
      (APPOINTMENT_STATUSES as readonly string[]).includes(filters.status)
    ) {
      params.append('status', `eq.${filters.status}`);
    }
    const res = await fetch(`${supabase.url}/rest/v1/appointments?${params.toString()}`, {
      headers: {
        apikey: supabase.serviceKey,
        Authorization: `Bearer ${supabase.serviceKey}`,
      },
    });
    if (!res.ok) {
      throw new Error(`Supabase query failed (${res.status})`);
    }
    items = (await res.json()) as AppointmentRecord[];
    return items;
  }

  items = await readLocalAppointments();
  return items
    .filter((item) => {
      if (filters?.location && filters.location !== 'all' && item.clinic_location !== filters.location) {
        return false;
      }
      if (filters?.status && filters.status !== 'all' && item.status !== filters.status) {
        return false;
      }
      return true;
    })
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus,
): Promise<AppointmentRecord | null> {
  const supabase = getSupabaseConfig();
  if (supabase) {
    const res = await fetch(
      `${supabase.url}/rest/v1/appointments?id=eq.${encodeURIComponent(id)}`,
      {
        method: 'PATCH',
        headers: {
          apikey: supabase.serviceKey,
          Authorization: `Bearer ${supabase.serviceKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=representation',
        },
        body: JSON.stringify({ status }),
      },
    );
    if (!res.ok) {
      throw new Error(`Supabase update failed (${res.status})`);
    }
    const updated = (await res.json()) as AppointmentRecord[];
    return updated[0] ?? null;
  }

  const existing = await readLocalAppointments();
  const index = existing.findIndex((item) => item.id === id);
  if (index === -1) return null;
  const updated: AppointmentRecord = { ...existing[index], status };
  existing[index] = updated;
  await writeLocalAppointments(existing);
  return updated;
}

async function readClaimedAdmin(): Promise<StoredAdminCredential | null> {
  try {
    const raw = await fs.readFile(ADMIN_CREDENTIAL_FILE, 'utf8');
    const parsed = JSON.parse(raw) as StoredAdminCredential;
    if (parsed?.salt && parsed?.hash) return parsed;
    return null;
  } catch (err: unknown) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === 'ENOENT') return null;
    throw err;
  }
}

export async function getAdminAuthStatus(): Promise<{
  configured: boolean;
  source: 'env' | 'claimed' | 'unclaimed';
}> {
  const envPass = process.env.ADMIN_PASSCODE?.trim();
  if (envPass) {
    return { configured: true, source: 'env' };
  }
  const claimed = await readClaimedAdmin();
  if (claimed) {
    return { configured: true, source: 'claimed' };
  }
  return { configured: false, source: 'unclaimed' };
}

export async function claimInitialAdminPasscode(passcode: string): Promise<boolean> {
  const envPass = process.env.ADMIN_PASSCODE?.trim();
  if (envPass) return false;

  const existing = await readClaimedAdmin();
  if (existing) return false;

  await ensureDataDir();
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(passcode, salt, 64).toString('hex');
  const payload: StoredAdminCredential = {
    salt,
    hash,
    createdAt: new Date().toISOString(),
  };

  try {
    await fs.writeFile(ADMIN_CREDENTIAL_FILE, JSON.stringify(payload, null, 2), {
      encoding: 'utf8',
      flag: 'wx',
    });
    return true;
  } catch (err: unknown) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === 'EEXIST') return false;
    throw err;
  }
}

export async function verifyAdminPasscode(passcode: string): Promise<boolean> {
  const envPass = process.env.ADMIN_PASSCODE?.trim();
  if (envPass) {
    const a = crypto.createHash('sha256').update(passcode).digest();
    const b = crypto.createHash('sha256').update(envPass).digest();
    return crypto.timingSafeEqual(a, b);
  }

  const claimed = await readClaimedAdmin();
  if (!claimed) return false;

  const derived = crypto.scryptSync(passcode, claimed.salt, 64);
  const expected = Buffer.from(claimed.hash, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}
