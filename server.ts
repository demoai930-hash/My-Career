import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import express, {NextFunction, Request, Response} from 'express';
import {GoogleGenAI, ThinkingLevel} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(__dirname, 'data');
const OVERRIDES_FILE = path.join(DATA_DIR, 'admin-overrides.json');
const ADMIN_CONFIG_FILE = path.join(DATA_DIR, 'admin-config.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, {recursive: true});
}

// In-memory active admin sessions (token -> expiry timestamp)
const adminSessions = new Map<string, number>();
const SESSION_TTL_MS = 1000 * 60 * 60 * 4; // 4 hours

function hashPasscode(passcode: string, salt: string): string {
  return crypto.scryptSync(passcode, salt, 64).toString('hex');
}

function getStoredAdminHash(): {salt: string; hash: string} | null {
  try {
    if (fs.existsSync(ADMIN_CONFIG_FILE)) {
      const raw = fs.readFileSync(ADMIN_CONFIG_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as {salt?: string; hash?: string};
      if (parsed.salt && parsed.hash) {
        return {salt: parsed.salt, hash: parsed.hash};
      }
    }
  } catch {
    // Ignore malformed config file
  }
  return null;
}

function isAdminConfigured(): boolean {
  const envCode = process.env.ADMIN_ACCESS_CODE;
  if (envCode && envCode !== 'CONFIGURE_IN_SECRETS' && envCode.trim().length >= 6) {
    return true;
  }
  return getStoredAdminHash() !== null;
}

function verifyAdminPasscode(candidate: string): boolean {
  const envCode = process.env.ADMIN_ACCESS_CODE;
  if (envCode && envCode !== 'CONFIGURE_IN_SECRETS' && envCode.trim().length >= 6) {
    const a = Buffer.from(candidate);
    const b = Buffer.from(envCode);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }
  const stored = getStoredAdminHash();
  if (!stored) return false;
  const candidateHash = hashPasscode(candidate, stored.salt);
  const a = Buffer.from(candidateHash, 'hex');
  const b = Buffer.from(stored.hash, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function isValidAdminToken(token: string | undefined): boolean {
  if (!token) return false;
  const expiry = adminSessions.get(token);
  if (!expiry) return false;
  if (Date.now() > expiry) {
    adminSessions.delete(token);
    return false;
  }
  return true;
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : undefined;
  if (!isValidAdminToken(token)) {
    res.status(401).json({error: 'Administrator authentication required.'});
    return;
  }
  next();
}

interface CatalogOverrides {
  customCareers: Array<Record<string, unknown>>;
  careerEdits: Record<string, Record<string, unknown>>;
  customExams: Array<{
    id: string;
    name: string;
    category: string;
    eligibility: string;
    officialUrl: string;
    verified: boolean;
  }>;
  updatedAt: string;
}

function readOverrides(): CatalogOverrides {
  try {
    if (fs.existsSync(OVERRIDES_FILE)) {
      const raw = fs.readFileSync(OVERRIDES_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<CatalogOverrides>;
      return {
        customCareers: Array.isArray(parsed.customCareers) ? parsed.customCareers : [],
        careerEdits:
          parsed.careerEdits && typeof parsed.careerEdits === 'object' ? parsed.careerEdits : {},
        customExams: Array.isArray(parsed.customExams) ? parsed.customExams : [],
        updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
      };
    }
  } catch {
    // Fallback to empty overrides
  }
  return {
    customCareers: [],
    careerEdits: {},
    customExams: [],
    updatedAt: new Date().toISOString(),
  };
}

function writeOverrides(data: CatalogOverrides): void {
  fs.writeFileSync(OVERRIDES_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

function hasValidGeminiKey(): boolean {
  const key = process.env.GEMINI_API_KEY;
  return Boolean(key && key.trim().length > 10 && key !== 'MY_GEMINI_API_KEY');
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '1mb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      geminiConfigured: hasValidGeminiKey(),
      adminConfigured: isAdminConfigured(),
    });
  });

  app.post('/api/mentor', async (req: Request, res: Response) => {
    const body = req.body as {
      message?: unknown;
      language?: unknown;
      history?: unknown;
    };

    const message = typeof body.message === 'string' ? body.message.trim() : '';
    const language =
      body.language === 'hi' || body.language === 'pa' || body.language === 'en'
        ? body.language
        : 'en';

    if (!message || message.length > 2000) {
      res.status(400).json({error: 'Please enter a valid question (1–2000 characters).'});
      return;
    }

    if (!hasValidGeminiKey()) {
      res.json({
        mode: 'offline-guide-required',
        geminiAvailable: false,
        message:
          'Live Gemini AI service is not configured on this server. Using verified offline Career Knowledge Guide.',
      });
      return;
    }

    const languageNames: Record<'en' | 'hi' | 'pa', string> = {
      en: 'English',
      hi: 'Hindi (in Devanagari script, simple and clear for Class 10/12 Indian students)',
      pa: 'Punjabi (in Gurmukhi script, simple and clear for Class 10/12 Indian students)',
    };

    const systemInstruction = `You are the Career Margdarshak AI Mentor inside "Career Margdarshak AI" (developed & founded by Somesh Agnihotri) for students in India, especially after Class 10 and Class 12.

STRICT RULES:
1. Respond ENTIRELY in ${languageNames[language]}.
2. Ground your guidance in official Indian education boards and national/state pathways (CBSE, ICSE, State Boards, NTA exams like NEET-UG, JEE Main/Advanced, CUET-UG, CLAT, UPSC CSE, State PCS, NDA, CDS, ICAI CA, NATA, ICAR, UGC).
3. NEVER invent exam dates, registration deadlines, age-limit relaxations, reservation rules, or cutoff marks. If asked for current-year dates or exact eligibility notifications, explicitly tell the student to verify on the official conducting authority website (e.g., nta.ac.in, upsc.gov.in, consortiumofnlus.ac.in, nmc.org.in, scholarships.gov.in).
4. Structure answers clearly with concise bullet points: recommended stream/subjects, entrance path, degree options, and official portal to verify. Keep the response practical, encouraging, and under 280 words.`;

    const rawHistory = Array.isArray(body.history) ? body.history.slice(-6) : [];
    const formattedHistory = rawHistory
      .filter(
        (item): item is {role: 'user' | 'model'; text: string} =>
          Boolean(
            item &&
              typeof item === 'object' &&
              (item.role === 'user' || item.role === 'model') &&
              typeof item.text === 'string'
          )
      )
      .map((item) => ({
        role: item.role,
        parts: [{text: item.text.slice(0, 1200)}],
      }));

    try {
      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: [
          ...formattedHistory,
          {role: 'user', parts: [{text: message}]},
        ],
        config: {
          systemInstruction,
          thinkingConfig: {thinkingLevel: ThinkingLevel.LOW},
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({error: 'No response generated by the AI mentor. Please try again.'});
        return;
      }

      res.json({
        mode: 'gemini',
        geminiAvailable: true,
        reply: replyText,
      });
    } catch (err: unknown) {
      const errMessage = err instanceof Error ? err.message : 'Unable to reach Gemini AI service.';
      const status =
        errMessage.includes('403') || errMessage.includes('PERMISSION_DENIED')
          ? 403
          : errMessage.includes('429') || errMessage.includes('RESOURCE_EXHAUSTED')
            ? 429
            : 502;
      res.status(status).json({
        error: errMessage,
        geminiAvailable: true,
      });
    }
  });

  // Public read of catalog overrides so admin updates reflect for students
  app.get('/api/catalog-overrides', (_req: Request, res: Response) => {
    res.json(readOverrides());
  });

  // Admin auth status
  app.get('/api/admin/status', (req: Request, res: Response) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : undefined;
    res.json({
      configured: isAdminConfigured(),
      authenticated: isValidAdminToken(token),
    });
  });

  // First-time Admin setup when ADMIN_ACCESS_CODE env var is not configured
  app.post('/api/admin/setup', (req: Request, res: Response) => {
    if (isAdminConfigured()) {
      res.status(409).json({error: 'Administrator passcode is already configured.'});
      return;
    }
    const {passcode} = req.body as {passcode?: unknown};
    if (typeof passcode !== 'string' || passcode.trim().length < 6) {
      res.status(400).json({error: 'Passcode must be at least 6 characters long.'});
      return;
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = hashPasscode(passcode.trim(), salt);
    fs.writeFileSync(ADMIN_CONFIG_FILE, JSON.stringify({salt, hash}, null, 2), 'utf-8');

    const token = crypto.randomBytes(32).toString('hex');
    adminSessions.set(token, Date.now() + SESSION_TTL_MS);
    res.json({token, configured: true});
  });

  app.post('/api/admin/login', (req: Request, res: Response) => {
    if (!isAdminConfigured()) {
      res.status(400).json({error: 'Administrator passcode is not configured yet.'});
      return;
    }
    const {passcode} = req.body as {passcode?: unknown};
    if (typeof passcode !== 'string' || !verifyAdminPasscode(passcode.trim())) {
      res.status(401).json({error: 'Invalid administrator passcode.'});
      return;
    }
    const token = crypto.randomBytes(32).toString('hex');
    adminSessions.set(token, Date.now() + SESSION_TTL_MS);
    res.json({token});
  });

  app.post('/api/admin/logout', (req: Request, res: Response) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : undefined;
    if (token) adminSessions.delete(token);
    res.json({ok: true});
  });

  // Protected Admin CRUD routes
  app.post('/api/admin/overrides', requireAdmin, (req: Request, res: Response) => {
    const body = req.body as Partial<CatalogOverrides>;
    const current = readOverrides();
    const next: CatalogOverrides = {
      customCareers: Array.isArray(body.customCareers) ? body.customCareers : current.customCareers,
      careerEdits:
        body.careerEdits && typeof body.careerEdits === 'object'
          ? body.careerEdits
          : current.careerEdits,
      customExams: Array.isArray(body.customExams) ? body.customExams : current.customExams,
      updatedAt: new Date().toISOString(),
    };
    writeOverrides(next);
    res.json(next);
  });

  // Vite dev middleware vs production static serve
  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Career Margdarshak AI running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
