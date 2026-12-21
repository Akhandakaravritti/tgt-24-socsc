import { SST_MODULES_PART1 } from './studyNotesSSTPart1';
import { SST_MODULES_PART2 } from './studyNotesSSTPart2';
import { StudyModule } from './types';

export const MATH_STUDY_MODULES: StudyModule[] = [
  ...SST_MODULES_PART1,
  ...SST_MODULES_PART2
];
