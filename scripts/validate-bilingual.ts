import { z } from 'zod';
import { LESSONS } from '../src/data/lessons';
import { GLOSSARY_TERMS } from '../src/data/glossary';
import { SIMULATOR_TICKERS } from '../src/data/simulatorData';
import { UI } from '../src/data/uiStrings';
import {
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

console.log(
  `[BILINGUAL GUARD PASSED] ${LESSONS.length} A–Z lessons (${LESSONS.filter((l) => l.status === 'complete').length} complete, ${LESSONS.filter((l) => l.status === 'overview').length} overview) · ${GLOSSARY_TERMS.length} glossary terms · ${SIMULATOR_TICKERS.length} fictional tickers · ${Object.keys(UI).length} UI strings.`
);
