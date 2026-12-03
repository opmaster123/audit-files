import type { InterviewQuestion } from "./specializedInterviewTracksData";
import { GRC_QUESTIONS_PART_1 } from "./grcQuestionsDataPart1";
import { GRC_QUESTIONS_PART_2 } from "./grcQuestionsDataPart2";

export const GRC_100_QUESTIONS_DB: InterviewQuestion[] = [
  ...GRC_QUESTIONS_PART_1,
  ...GRC_QUESTIONS_PART_2
];
