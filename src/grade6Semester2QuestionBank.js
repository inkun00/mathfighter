import { GRADE_SIX_SEMESTER_TWO_RATIO_QUESTIONS } from './grade6Semester2RatioQuestions.js';
import { GRADE_SIX_SEMESTER_TWO_CIRCLE_QUESTIONS } from './grade6Semester2CircleQuestions.js';
import { GRADE_SIX_SEMESTER_TWO_SOLID_QUESTIONS } from './grade6Semester2SolidQuestions.js';

// Variants of all 80 items in the four Grade 6 Semester 2 final exams (units 4–6).
function buildUnitBank(area, rows) {
  const variantCounts = new Map();

  return rows.map(([sourceSet, sourceQuestion, text, answer, wrongAnswers]) => {
    const sourceId = `g6s2-set${sourceSet}-q${sourceQuestion}`;
    const variant = (variantCounts.get(sourceId) ?? 0) + 1;
    variantCounts.set(sourceId, variant);

    return {
      id: `${sourceId}-v${variant}`,
      curriculum: '6-2',
      area,
      sourceSet,
      sourceQuestion,
      text,
      answer,
      wrongAnswers
    };
  });
}

export const GRADE_SIX_SEMESTER_TWO_QUESTION_BANK = [
  ...buildUnitBank(4, GRADE_SIX_SEMESTER_TWO_RATIO_QUESTIONS),
  ...buildUnitBank(5, GRADE_SIX_SEMESTER_TWO_CIRCLE_QUESTIONS),
  ...buildUnitBank(6, GRADE_SIX_SEMESTER_TWO_SOLID_QUESTIONS)
];
