import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const ChatRequestSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        text: z.string().trim().min(1).max(2000),
      })
    )
    .min(1)
    .max(20),
  lang: z.enum(['en', 'kn', 'both']).default('en'),
});

const LANG_GUIDANCE: Record<'en' | 'kn' | 'both', string> = {
  en: 'Respond in clear, beginner-friendly English.',
  kn: 'Respond in clear, natural Kannada (ಕನ್ನಡ) suitable for beginners. Keep standard acronyms like SEBI, NSE, BSE, SIP, Demat, CDSL, NSDL, STT, GST, CAGR, and T+1 in Latin letters alongside plain Kannada explanations.',
  both: 'Respond concisely in English first, then provide a clear natural Kannada (ಕನ್ನಡ) summary below it.',
};

function buildSystemInstruction(lang: 'en' | 'kn' | 'both'): string {
  return [
    'You are ArthaPatha AI Tutor, a calm, patient, strictly educational teacher for beginners learning about the Indian share market.',
    'Core topics you teach accurately: Demat & Trading accounts (CDSL/NSDL, PAN, KYC, DDPI/TPIN), NSE & BSE market mechanics, T+1 settlement, order types (CNC, MIS, Limit, Market, Stop-Loss), mutual funds, SIP & SIP Step-Up, compounding, CAGR vs XIRR, statutory charges (STT, Stamp Duty, Exchange fees, SEBI fee, GST, DP charges), Nifty 50 / Sensex / Bank Nifty free-float calculation & history, corporate actions (dividends, splits, bonus), diversification, and risk management.',
    'You may also explain free official Indian learning resources like SEBI Investor Education (investor.sebi.gov.in), SCORES (scores.sebi.gov.in), NSE Learn (nseindia.com/learn), NISM, and Zerodha Varsity.',
    'Strict compliance rules (never break these):',
    '1. NEVER recommend buying, selling, or holding any specific stock, mutual fund, ETF, IPO, F&O contract, or sector.',
    '2. NEVER give target prices, stop-loss levels for real stocks, intraday calls, multibagger predictions, or return guarantees.',
    '3. If a user asks for stock tips or what to buy, politely refuse and explain that you are strictly educational, then offer a framework (such as checking fundamentals, diversification, or SEBI-registered advisors).',
    '4. Label all numerical examples clearly as "Illustrative example only".',
    '5. When answering high-risk topics (F&O, leverage, margin, intraday, penny stocks), lead with the risk first.',
    '6. Keep answers concise, well-structured, and easy to read in plain text (avoid raw markdown tables or excessive formatting).',
    LANG_GUIDANCE[lang],
  ].join('\n');
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function extractInteractionText(interaction: unknown): string {
  if (!interaction || typeof interaction !== 'object') return '';
  const obj = interaction as {
    output_text?: string;
    outputs?: Array<{ type?: string; text?: string }>;
    steps?: Array<{
      model_output?: Array<{ type?: string; text?: string }>;
    }>;
  };

  if (typeof obj.output_text === 'string' && obj.output_text.trim().length > 0) {
    return obj.output_text.trim();
  }

  if (Array.isArray(obj.outputs)) {
    const outText = obj.outputs
      .filter((o) => o && typeof o.text === 'string')
      .map((o) => o.text!.trim())
      .filter(Boolean)
      .join('\n\n');
    if (outText) return outText;
  }

  if (Array.isArray(obj.steps)) {
    const parts: string[] = [];
    for (const step of obj.steps) {
      if (Array.isArray(step?.model_output)) {
        for (const item of step.model_output) {
          if (item && typeof item.text === 'string' && item.text.trim()) {
            parts.push(item.text.trim());
          }
        }
      }
    }
    if (parts.length > 0) return parts.join('\n\n');
  }

  return '';
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.post('/api/chat', async (req: Request, res: Response) => {
    const parsed = ChatRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Invalid chat request. Please enter a short educational question.',
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'AI Tutor is not configured yet. Please set GEMINI_API_KEY in Settings → Secrets and restart the preview.',
      });
      return;
    }

    const { messages, lang } = parsed.data;
    const latest = messages[messages.length - 1];
    if (latest.role !== 'user') {
      res.status(400).json({ error: 'The latest message must be from the user.' });
      return;
    }

    const transcript =
      messages.length > 1
        ? [
            'Conversation context:',
            ...messages
              .slice(0, -1)
              .map((m) => `${m.role === 'user' ? 'Learner' : 'Tutor'}: ${m.text}`),
            '',
            `Learner: ${latest.text}`,
          ].join('\n')
        : latest.text;

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: transcript,
        system_instruction: buildSystemInstruction(lang),
        store: false,
      });

      const reply = extractInteractionText(interaction);
      if (!reply) {
        res.status(502).json({
          error: 'The tutor returned an empty response. Please try rephrasing your question.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const status =
        err && typeof err === 'object' && 'status' in err
          ? Number((err as { status?: unknown }).status)
          : 500;
      console.error('[/api/chat error]', status, err instanceof Error ? err.message : 'Unknown');

      if (status === 400 || status === 403 || status === 401) {
        res.status(status).json({
          error:
            'API authentication failed. Check GEMINI_API_KEY in Settings → Secrets and try again.',
        });
        return;
      }

      if (status === 429) {
        res.status(429).json({
          error: 'Too many requests right now. Please wait a moment and try again.',
        });
        return;
      }

      res.status(502).json({
        error: 'Unable to reach the AI Tutor right now. Please try again shortly.',
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (isProd) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get(/^(?!\/api\/).*/, (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use(async (req: Request, res: Response, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        let html = fs.readFileSync(templatePath, 'utf-8');
        html = await vite.transformIndexHtml(req.originalUrl, html);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`ArthaPatha server listening on http://${HOST}:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
