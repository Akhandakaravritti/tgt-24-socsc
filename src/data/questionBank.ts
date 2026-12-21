import { GS_QUESTIONS } from './questionsGS';
import { SST_MASTER_PART1 } from './questionsSSTMaster1';
import { SST_MASTER_PART2 } from './questionsSSTMaster2';
import { SST_PYQ_QUESTIONS } from './questionsSSTPYQ';
import { QuestionItem } from './types';

export const ALL_QUESTIONS: QuestionItem[] = [
  ...GS_QUESTIONS,
  ...SST_MASTER_PART1,
  ...SST_MASTER_PART2,
  ...SST_PYQ_QUESTIONS
].sort((a, b) => a.id - b.id);

export const MASTER_PROBABLE_PAPER: QuestionItem[] = ALL_QUESTIONS.filter(
  (q) => q.setType === 'probable_master'
);

export const PYQ_ARCHIVE: QuestionItem[] = ALL_QUESTIONS.filter(
  (q) => q.setType === 'pyq_archive'
);
