import type { BilingualString, LanguageMode, Lesson } from '../data/schema';
import { GLOSSARY_BY_ID } from '../data/glossary';

function fmtBi(text: BilingualString, lang: LanguageMode): string {
  if (lang === 'en') return text.en;
  if (lang === 'kn') return text.kn;
  return `${text.en}\n${text.kn}`;
}

function fmtBiInline(text: BilingualString, lang: LanguageMode): string {
  if (lang === 'en') return text.en;
  if (lang === 'kn') return text.kn;
  return `${text.en} | ${text.kn}`;
}

/**
 * Generates a structured, offline-friendly plain-text study summary
 * respecting the active reading language (en | kn | both) and checklist progress.
 */
export function buildLessonTextSummary(
  lesson: Lesson,
  lang: LanguageMode,
  checkedItems: Record<string, boolean>
): string {
  const lines: string[] = [];
  const hr = '='.repeat(68);
  const sub = '-'.repeat(68);

  lines.push(hr);
  lines.push(`ARTHAPATHA — MODULE ${lesson.letter} OF Z`);
  lines.push(fmtBi(lesson.title, lang));
  lines.push(fmtBi(lesson.subtitle, lang));
  lines.push(
    `Status: ${lesson.status === 'complete' ? 'Complete 10-Block Lesson' : 'Core Overview (Draft)'} | Level: ${lesson.level} | Read Time: ${lesson.readMinutes} min`
  );
  lines.push(`Language Mode: ${lang === 'both' ? 'English + Kannada' : lang === 'kn' ? 'Kannada' : 'English'}`);
  lines.push(hr);
  lines.push('');

  // 1. Core Concept
  lines.push('1. CORE CONCEPT');
  lines.push(sub);
  lines.push(fmtBi(lesson.concept.summary, lang));
  lines.push('');
  for (const p of lesson.concept.paragraphs) {
    lines.push(fmtBi(p, lang));
    lines.push('');
  }
  lines.push('Key Takeaway:');
  lines.push(fmtBi(lesson.concept.keyTakeaway, lang));
  lines.push('');

  // 2. Indian Market Mechanics
  lines.push('2. INDIAN MARKET MECHANICS');
  lines.push(sub);
  lines.push(fmtBi(lesson.indianMechanics.summary, lang));
  lines.push('');
  lesson.indianMechanics.points.forEach((pt, idx) => {
    lines.push(`${idx + 1}. ${fmtBi(pt, lang)}`);
  });
  lines.push('');

  // 3. Worked Example Table
  lines.push('3. WORKED EXAMPLE TABLE (Illustrative Example Only)');
  lines.push(sub);
  lines.push(fmtBi(lesson.workedExample.caption, lang));
  lines.push('');
  lines.push(lesson.workedExample.headers.map((h) => fmtBiInline(h, lang)).join('  |  '));
  lines.push('-'.repeat(40));
  for (const row of lesson.workedExample.rows) {
    lines.push(row.map((cell) => fmtBiInline(cell, lang)).join('  |  '));
  }
  lines.push('');
  lines.push(`Note: ${fmtBi(lesson.workedExample.note, lang)}`);
  lines.push('');

  // 4. Step-by-Step Guide
  lines.push('4. STEP-BY-STEP GUIDE');
  lines.push(sub);
  for (const step of lesson.stepByStep) {
    lines.push(`Step ${String(step.step).padStart(2, '0')}: ${fmtBiInline(step.title, lang)}`);
    lines.push(`   ${fmtBi(step.detail, lang)}`);
    lines.push('');
  }

  // 5. Common Mistakes
  lines.push('5. COMMON MISTAKES & THEIR COST');
  lines.push(sub);
  lesson.commonMistakes.forEach((m, idx) => {
    lines.push(`Mistake ${idx + 1}: ${fmtBiInline(m.mistake, lang)}`);
    lines.push(`   Likely Cost: ${fmtBiInline(m.cost, lang)}`);
    lines.push(`   Safer Habit: ${fmtBiInline(m.fix, lang)}`);
    lines.push('');
  });

  // 6. Risk-First Check
  lines.push('6. RISK-FIRST CHECK');
  lines.push(sub);
  lines.push(fmtBi(lesson.riskFirst.headline, lang));
  lines.push('');
  for (const w of lesson.riskFirst.warnings) {
    lines.push(`* ${fmtBi(w, lang)}`);
  }
  lines.push('');

  // 7. Practical Checklist
  lines.push('7. PRACTICAL ACTION CHECKLIST');
  lines.push(sub);
  lesson.checklist.forEach((item, idx) => {
    const done = Boolean(checkedItems[`${lesson.letter}:${idx}`]);
    lines.push(`[${done ? 'x' : ' '}] ${fmtBiInline(item, lang)}`);
  });
  lines.push('');

  // 8. Glossary Terms
  lines.push('8. KEY GLOSSARY TERMS');
  lines.push(sub);
  for (const termId of lesson.glossaryTermIds) {
    const g = GLOSSARY_BY_ID[termId];
    if (!g) continue;
    lines.push(`- ${fmtBiInline(g.term, lang)}`);
    lines.push(`  ${fmtBiInline(g.definition, lang)}`);
  }
  lines.push('');

  // 9. Quiz & Answer Key
  lines.push('9. QUICK UNDERSTANDING QUIZ & ANSWER KEY');
  lines.push(sub);
  lesson.quiz.forEach((q, qIdx) => {
    lines.push(`Q${qIdx + 1}. ${fmtBi(q.question, lang)}`);
    q.options.forEach((opt, oIdx) => {
      const label = String.fromCharCode(65 + oIdx);
      lines.push(`   ${label}) ${fmtBiInline(opt, lang)}`);
    });
    const correctLabel = String.fromCharCode(65 + q.correctIndex);
    lines.push(`   Answer: ${correctLabel} — ${fmtBiInline(q.explanation, lang)}`);
    lines.push('');
  });

  // 10. Official Sources
  lines.push('10. OFFICIAL SOURCES & FURTHER READING');
  lines.push(sub);
  for (const src of lesson.sources) {
    lines.push(`- ${fmtBiInline(src.label, lang)} (${src.publisher})`);
    lines.push(`  ${src.url}`);
  }
  lines.push('');

  // Disclaimer
  lines.push(hr);
  lines.push('EDUCATIONAL DISCLAIMER:');
  lines.push(
    'ArthaPatha is strictly an educational resource. Nothing in this summary is investment advice, a stock tip, a target price, or a return guarantee. All worked examples are static illustrative figures only.'
  );
  lines.push('SEBI Investor Education: https://investor.sebi.gov.in');
  lines.push('SEBI SCORES Grievance Portal: https://scores.sebi.gov.in');
  lines.push(hr);

  return lines.join('\n');
}

export function downloadLessonTextSummary(
  lesson: Lesson,
  lang: LanguageMode,
  checkedItems: Record<string, boolean>
): string {
  const content = buildLessonTextSummary(lesson, lang, checkedItems);
  // Prepend UTF-8 BOM so Kannada text displays cleanly in desktop editors like Notepad.
  const blob = new Blob([`\uFEFF${content}`], { type: 'text/plain;charset=utf-8' });
  const suffix = lang === 'both' ? 'bilingual' : lang;
  const filename = `ArthaPatha-Module-${lesson.letter}-${suffix}.txt`;

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);

  return filename;
}
