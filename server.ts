import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import {
  APPOINTMENT_STATUSES,
  type AppointmentStatus,
  CLINIC_LOCATIONS,
  PREFERRED_TIME_SLOTS,
  isValidEmail,
  normalizeAndValidatePhone,
} from './src/server/clinicConstants.ts';
import {
  claimInitialAdminPasscode,
  createAppointment,
  getAdminAuthStatus,
  listAppointments,
  updateAppointmentStatus,
  verifyAdminPasscode,
} from './src/server/appointmentsStore.ts';

const PORT = 3000;
const SESSION_SECRET =
  process.env.ADMIN_SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

function signSessionToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'clinic_admin',
      exp: Date.now() + SESSION_TTL_MS,
      nonce: crypto.randomBytes(8).toString('hex'),
    }),
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return false;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return false;

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return (
      decoded.role === 'clinic_admin' &&
      typeof decoded.exp === 'number' &&
      decoded.exp > Date.now()
    );
  } catch {
    return false;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  if (!verifySessionToken(token)) {
    res.status(401).json({ error: 'Session expired or invalid. Please sign in again.' });
    return;
  }
  next();
}

const SITEMAP_PATHS = [
  '/',
  '/about',
  '/doctors',
  '/treatments',
  '/dental-implants',
  '/resources',
  '/gallery',
  '/contact',
  '/treatments/single-tooth-dental-implants',
  '/treatments/multiple-dental-implants',
  '/treatments/full-mouth-dental-implants',
  '/treatments/all-on-4-dental-implants',
  '/treatments/wisdom-tooth-extraction',
  '/treatments/surgical-tooth-extraction',
  '/treatments/oral-and-maxillofacial-surgery',
  '/treatments/cleft-lip-and-palate-procedures',
  '/treatments/root-canal-treatment',
  '/treatments/dental-fillings',
  '/treatments/dental-crowns',
  '/treatments/dental-bridges',
  '/treatments/complete-and-partial-dentures',
  '/treatments/gum-disease-treatment',
  '/treatments/routine-dental-checkups',
  '/treatments/smile-makeovers',
  '/treatments/dental-veneers',
  '/treatments/professional-teeth-whitening',
  '/treatments/cosmetic-restorations',
  '/treatments/smile-design-consultation',
  '/treatments/traditional-braces',
  '/treatments/clear-aligners',
  '/treatments/teeth-alignment-consultation',
  '/treatments/oral-cancer-screening',
  '/treatments/oral-submucous-fibrosis-management',
  '/treatments/oral-lesion-evaluation',
  '/treatments/botox-treatments',
  '/treatments/dermal-fillers',
  '/treatments/childrens-dental-checkups',
  '/treatments/pediatric-dental-treatments',
  '/treatments/preventive-dental-care',
  '/resources/how-do-dental-implants-work',
  '/resources/when-should-you-consider-wisdom-tooth-removal',
  '/resources/root-canal-treatment-what-patients-should-know',
  '/resources/how-to-maintain-healthy-gums',
  '/resources/what-is-a-smile-makeover',
  '/resources/why-regular-dental-checkups-matter',
  '/resources/dental-care-tips-for-children',
];

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/appointments', async (req, res) => {
    try {
      const body = req.body ?? {};
      const patientName = typeof body.patient_name === 'string' ? body.patient_name.trim() : '';
      const rawPhone = typeof body.phone === 'string' ? body.phone.trim() : '';
      const email = typeof body.email === 'string' ? body.email.trim() : '';
      const clinicLocation =
        typeof body.clinic_location === 'string' ? body.clinic_location.trim() : '';
      const treatment = typeof body.treatment === 'string' ? body.treatment.trim() : '';
      const preferredDate =
        typeof body.preferred_date === 'string' ? body.preferred_date.trim() : '';
      const preferredTime =
        typeof body.preferred_time === 'string' ? body.preferred_time.trim() : '';
      const message = typeof body.message === 'string' ? body.message.trim().slice(0, 1000) : '';
      const consent = body.consent === true;

      if (patientName.length < 2 || patientName.length > 120) {
        res.status(400).json({ error: 'Please provide the patient full name (2–120 characters).' });
        return;
      }

      const phoneCheck = normalizeAndValidatePhone(rawPhone);
      if (!phoneCheck.valid) {
        res.status(400).json({ error: phoneCheck.error });
        return;
      }

      if (!isValidEmail(email)) {
        res.status(400).json({ error: 'Please provide a valid email address.' });
        return;
      }

      if (!(CLINIC_LOCATIONS as readonly string[]).includes(clinicLocation)) {
        res.status(400).json({ error: 'Please select a valid FLOSS Dental Janakpuri clinic location.' });
        return;
      }

      if (!treatment || treatment.length > 120) {
        res.status(400).json({ error: 'Please select the treatment or consultation required.' });
        return;
      }

      if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
        res.status(400).json({ error: 'Please choose a valid preferred appointment date.' });
        return;
      }

      const todayStr = new Date().toISOString().slice(0, 10);
      if (preferredDate < todayStr) {
        res.status(400).json({ error: 'Preferred appointment date cannot be in the past.' });
        return;
      }

      if (!(PREFERRED_TIME_SLOTS as readonly string[]).includes(preferredTime)) {
        res.status(400).json({ error: 'Please select a valid preferred appointment time slot.' });
        return;
      }

      if (!consent) {
        res.status(400).json({
          error: 'Please confirm privacy consent so our clinic team can contact you regarding your enquiry.',
        });
        return;
      }

      const created = await createAppointment({
        patient_name: patientName,
        phone: phoneCheck.normalized,
        email,
        clinic_location: clinicLocation,
        treatment,
        preferred_date: preferredDate,
        preferred_time: preferredTime,
        message,
      });

      res.status(201).json({
        id: created.id,
        reference_code: created.reference_code,
        status: created.status,
        clinic_location: created.clinic_location,
        preferred_date: created.preferred_date,
        preferred_time: created.preferred_time,
        created_at: created.created_at,
      });
    } catch (error) {
      console.error('Appointment submission failed:', error);
      res.status(500).json({
        error: 'We could not record your appointment request right now. Please call +91 88834 39111 directly.',
      });
    }
  });

  app.get('/api/admin/auth-status', async (_req, res) => {
    try {
      const status = await getAdminAuthStatus();
      res.json(status);
    } catch (error) {
      console.error('Failed to read admin status:', error);
      res.status(500).json({ error: 'Unable to check portal configuration.' });
    }
  });

  app.post('/api/admin/setup', async (req, res) => {
    try {
      const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
      if (passcode.length < 8 || passcode.length > 128) {
        res.status(400).json({ error: 'Passcode must be between 8 and 128 characters.' });
        return;
      }
      const claimed = await claimInitialAdminPasscode(passcode);
      if (!claimed) {
        res.status(409).json({
          error: 'Staff passcode is already configured. Please sign in with the existing passcode.',
        });
        return;
      }
      res.status(201).json({ token: signSessionToken(), source: 'claimed' });
    } catch (error) {
      console.error('Admin setup failed:', error);
      res.status(500).json({ error: 'Unable to save staff passcode.' });
    }
  });

  app.post('/api/admin/login', async (req, res) => {
    try {
      const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
      if (!passcode) {
        res.status(400).json({ error: 'Please enter the clinic staff passcode.' });
        return;
      }
      const status = await getAdminAuthStatus();
      if (!status.configured) {
        res.status(409).json({ error: 'Staff passcode has not been set yet.' });
        return;
      }
      const valid = await verifyAdminPasscode(passcode);
      if (!valid) {
        res.status(401).json({ error: 'Incorrect passcode. Please try again.' });
        return;
      }
      res.json({ token: signSessionToken(), source: status.source });
    } catch (error) {
      console.error('Admin login failed:', error);
      res.status(500).json({ error: 'Authentication failed.' });
    }
  });

  app.get('/api/admin/appointments', requireAdmin, async (req, res) => {
    try {
      const location = typeof req.query.location === 'string' ? req.query.location : undefined;
      const status = typeof req.query.status === 'string' ? req.query.status : undefined;
      const items = await listAppointments({ location, status });
      res.json({ appointments: items });
    } catch (error) {
      console.error('Failed to list appointments:', error);
      res.status(500).json({ error: 'Unable to load appointment enquiries.' });
    }
  });

  app.patch('/api/admin/appointments/:id', requireAdmin, async (req, res) => {
    try {
      const id = req.params.id;
      const status = req.body?.status;
      if (
        typeof status !== 'string' ||
        !(APPOINTMENT_STATUSES as readonly string[]).includes(status)
      ) {
        res.status(400).json({ error: 'Invalid appointment status.' });
        return;
      }
      const updated = await updateAppointmentStatus(id, status as AppointmentStatus);
      if (!updated) {
        res.status(404).json({ error: 'Appointment enquiry not found.' });
        return;
      }
      res.json({ appointment: updated });
    } catch (error) {
      console.error('Failed to update appointment:', error);
      res.status(500).json({ error: 'Unable to update appointment status.' });
    }
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl =
      process.env.APP_URL?.replace(/\/+$/, '') ||
      `${req.headers['x-forwarded-proto'] || req.protocol}://${req.get('host')}`;
    const today = new Date().toISOString().slice(0, 10);
    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...SITEMAP_PATHS.map(
        (route) =>
          `  <url><loc>${baseUrl}${route}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq></url>`,
      ),
      '</urlset>',
    ].join('\n');
    res.type('application/xml').send(xml);
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FLOSS Dental Janakpuri server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup error:', err);
  process.exit(1);
});
