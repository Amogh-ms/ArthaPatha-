import { z } from 'zod';

/**
 * Every user-facing string MUST carry non-empty English (`en`) and Kannada (`kn`) values.
 * The build-time script (`scripts/validate-bilingual.ts`) runs these schemas across all data files.
 */
export const BilingualStringSchema = z.object({
  en: z.string().trim().min(1, 'English string cannot be empty'),
  kn: z.string().trim().min(1, 'Kannada string (ಕನ್ನಡ) cannot be empty'),
});

export type BilingualString = z.infer<typeof BilingualStringSchema>;

export type LanguageMode = 'en' | 'kn' | 'both';

export const LessonStatusSchema = z.enum(['complete', 'overview']);
export type LessonStatus = z.infer<typeof LessonStatusSchema>;

export const WorkedExampleTableSchema = z.object({
  caption: BilingualStringSchema,
  headers: z.array(BilingualStringSchema).min(2),
  rows: z.array(z.array(BilingualStringSchema).min(2)).min(1),
  note: BilingualStringSchema,
});

export const StepItemSchema = z.object({
  step: z.number().int().positive(),
  title: BilingualStringSchema,
  detail: BilingualStringSchema,
});

export const MistakeItemSchema = z.object({
  mistake: BilingualStringSchema,
  cost: BilingualStringSchema,
  fix: BilingualStringSchema,
});

export const QuizQuestionSchema = z.object({
  id: z.string().min(1),
  question: BilingualStringSchema,
  options: z.array(BilingualStringSchema).length(4),
  correctIndex: z.number().int().min(0).max(3),
  explanation: BilingualStringSchema,
});

export const SourceLinkSchema = z.object({
  label: BilingualStringSchema,
  url: z.string().url(),
  publisher: z.string().min(1),
});

export const LessonSchema = z.object({
  letter: z.string().length(1),
  slug: z.string().min(1),
  status: LessonStatusSchema,
  readMinutes: z.number().int().positive(),
  level: z.enum(['beginner', 'intermediate', 'advanced']),
  title: BilingualStringSchema,
  subtitle: BilingualStringSchema,
  syllabusPoints: z.array(BilingualStringSchema).min(3),
  // 10-Block Lesson Template
  concept: z.object({
    summary: BilingualStringSchema,
    paragraphs: z.array(BilingualStringSchema).min(1),
    keyTakeaway: BilingualStringSchema,
  }),
  indianMechanics: z.object({
    summary: BilingualStringSchema,
    points: z.array(BilingualStringSchema).min(2),
  }),
  workedExample: WorkedExampleTableSchema,
  stepByStep: z.array(StepItemSchema).min(3),
  commonMistakes: z.array(MistakeItemSchema).min(2),
  riskFirst: z.object({
    headline: BilingualStringSchema,
    warnings: z.array(BilingualStringSchema).min(2),
  }),
  checklist: z.array(BilingualStringSchema).min(3),
  glossaryTermIds: z.array(z.string().min(1)).min(2),
  quiz: z.array(QuizQuestionSchema).min(2),
  sources: z.array(SourceLinkSchema).min(2),
});

export type Lesson = z.infer<typeof LessonSchema>;
export type QuizQuestion = z.infer<typeof QuizQuestionSchema>;

export const GlossaryCategorySchema = z.enum([
  'basics',
  'accounts',
  'orders',
  'valuation',
  'charts',
  'corporate',
  'derivatives',
  'mutual_funds',
  'regulation',
  'risk',
  'tax',
]);

export type GlossaryCategory = z.infer<typeof GlossaryCategorySchema>;

export const GlossaryTermSchema = z.object({
  id: z.string().min(1),
  letter: z.string().length(1),
  category: GlossaryCategorySchema,
  isCoreTerm: z.boolean().default(false),
  term: BilingualStringSchema,
  definition: BilingualStringSchema,
  example: BilingualStringSchema,
});

export type GlossaryTerm = z.infer<typeof GlossaryTermSchema>;

export const SimulatorTickerSchema = z.object({
  symbol: z.string().min(2),
  name: BilingualStringSchema,
  sector: BilingualStringSchema,
  basePrice: z.number().positive(),
  lotHint: z.string().min(1),
  peRatioIllustrative: z.number().positive(),
  dividendYieldIllustrative: z.number().nonnegative(),
  summary: BilingualStringSchema,
  // Static deterministic daily series (Day 0 to Day 29)
  priceSeries: z.array(z.number().positive()).length(30),
});

export type SimulatorTicker = z.infer<typeof SimulatorTickerSchema>;

export const UIStringsSchema = z.record(z.string(), BilingualStringSchema);
