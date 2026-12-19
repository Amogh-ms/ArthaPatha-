import { z } from 'zod';
import { LESSONS } from '../src/data/lessons';
import { GLOSSARY_TERMS } from '../src/data/glossary';
import { SIMULATOR_TICKERS } from '../src/data/simulatorData';
import { MARKET_INDICES, MARKET_INDICES_INTRO, INDEX_ILLUSTRATIVE_EXAMPLE } from '../src/data/indicesData';
import { UI } from '../src/data/uiStrings';
import {
  BilingualStringSchema,
  LessonSchema,
  GlossaryTermSchema,
  SimulatorTickerSchema,
  UIStringsSchema,
} from '../src/data/schema';

function failWith(label: string, error: z.ZodError) {
  console.error(`\n[BILINGUAL GUARD FAILED] ${label}`);
  for (const issue of error.issues.slice(0, 15)) {
    console.error(`  - ${issue.path.join('.')}: ${issue.message}`);
  }
  process.exit(1);
}

const uiResult = UIStringsSchema.safeParse(UI);
if (!uiResult.success) failWith('UI Strings', uiResult.error);

const lessonsResult = z.array(LessonSchema).length(26).safeParse(LESSONS);
if (!lessonsResult.success) failWith('A–Z Lessons (26 required)', lessonsResult.error);

// Ensure literal A through Z coverage
const expectedLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const actualLetters = LESSONS.map((l) => l.letter).join('');
if (actualLetters !== expectedLetters.join('')) {
  console.error(`[BILINGUAL GUARD FAILED] Expected A–Z sequence, got: ${actualLetters}`);
  process.exit(1);
}

const glossaryResult = z.array(GlossaryTermSchema).min(150).safeParse(GLOSSARY_TERMS);
if (!glossaryResult.success) failWith('Glossary Terms (150+ required)', glossaryResult.error);

const glossaryIds = new Set(GLOSSARY_TERMS.map((g) => g.id));
for (const lesson of LESSONS) {
  for (const ref of lesson.glossaryTermIds) {
    if (!glossaryIds.has(ref)) {
      console.error(`[BILINGUAL GUARD FAILED] Lesson ${lesson.letter} references missing glossary ID: "${ref}"`);
      process.exit(1);
    }
  }
}

const simResult = z.array(SimulatorTickerSchema).min(6).safeParse(SIMULATOR_TICKERS);
if (!simResult.success) failWith('Simulator Tickers', simResult.error);

const indexItemSchema = z.object({
  id: z.string().min(1),
  name: BilingualStringSchema,
  exchange: z.string().min(1),
  constituents: z.number().int().positive(),
  baseYear: z.string().min(1),
  baseValue: z.string().min(1),
  methodology: BilingualStringSchema,
  history: BilingualStringSchema,
  calculationSteps: z.array(BilingualStringSchema).min(2),
  keyTakeaway: BilingualStringSchema,
  rebalanceNote: BilingualStringSchema,
  officialUrl: z.string().url(),
  officialLabel: z.string().min(1),
});
const indicesResult = z.array(indexItemSchema).length(3).safeParse(MARKET_INDICES);
if (!indicesResult.success) failWith('Market Indices', indicesResult.error);
const indicesIntroResult = z
  .object({
    title: BilingualStringSchema,
    subtitle: BilingualStringSchema,
    formulaHeading: BilingualStringSchema,
    formulaText: z.string().min(1),
    formulaNote: BilingualStringSchema,
  })
  .safeParse(MARKET_INDICES_INTRO);
if (!indicesIntroResult.success) failWith('Market Indices Intro', indicesIntroResult.error);
const indicesExResult = z
  .object({
    caption: BilingualStringSchema,
    rows: z.array(z.object({ name: BilingualStringSchema })).min(1),
    note: BilingualStringSchema,
  })
  .safeParse(INDEX_ILLUSTRATIVE_EXAMPLE);
if (!indicesExResult.success) failWith('Market Indices Example', indicesExResult.error);

console.log(
  `[BILINGUAL GUARD PASSED] ${LESSONS.length} A–Z lessons (${LESSONS.filter((l) => l.status === 'complete').length} complete, ${LESSONS.filter((l) => l.status === 'overview').length} overview) · ${GLOSSARY_TERMS.length} glossary terms · ${MARKET_INDICES.length} market indices · ${SIMULATOR_TICKERS.length} fictional tickers · ${Object.keys(UI).length} UI strings.`
);
