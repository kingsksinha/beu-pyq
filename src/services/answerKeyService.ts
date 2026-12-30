export type AnswerConfidence = 'VERIFIED' | 'REVIEWED' | 'GENERATED';

import { modelAnswerService } from './modelAnswerService';

export interface AnswerKey {
  questionId: string;
  correctOptionIndex: number; // 0-based index matching options array
  confidence: AnswerConfidence;
  source: string;
  verified: boolean;
  explanation?: string;
}

export const answerKeyService = {
  resolveAnswerKey(questionId: string, options?: string[], questionText?: string, subNumber?: string): AnswerKey | null {
    if (!questionId || !questionText || !options?.length) return null;
    const model = modelAnswerService.findModelAnswer(questionText, undefined, options, subNumber, questionId);
    if (!model.citation || !model.correctOptionLetter || model.confidence !== 'REVIEWED') return null;
    return {
      questionId,
      correctOptionIndex: model.correctOptionLetter.charCodeAt(0) - 97,
      confidence: model.confidence,
      source: model.source,
      verified: false,
      explanation: model.points[0].body
    };
  }
};
