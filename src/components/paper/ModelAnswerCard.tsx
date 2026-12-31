import React, { useState } from 'react';
import { BookOpen, CheckCircle, CheckCircle2, ChevronDown, ChevronUp, FileCheck2, Lightbulb, Lock, Unlock } from 'lucide-react';
import { modelAnswerService } from '../../services/modelAnswerService';
import type { ModelAnswer } from '../../services/modelAnswerService';
import { MathText } from '../ui/MathText';

// A single preference keeps every open solution in the same reading size.
const readerListeners = new Set<() => void>();
let largeText = false;
try { largeText = localStorage.getItem('pyq-reader') === 'large'; } catch { /* Storage disabled */ }

function subscribeReader(listener: () => void) {
  readerListeners.add(listener);
  return () => { readerListeners.delete(listener); };
}

function toggleReader() {
  largeText = !largeText;
  try { localStorage.setItem('pyq-reader', largeText ? 'large' : 'normal'); } catch { /* Session only */ }
  readerListeners.forEach(listener => listener());
}

interface ModelAnswerCardProps {
  questionId: string;
  questionText: string;
  marks?: string;
  options?: string[];
  subNumber?: string;
  selectedOptionIndex?: number | null;
  defaultExpanded?: boolean;
  isAttempted?: boolean;
  onReveal?: () => void;
}

export const ModelAnswerCard: React.FC<ModelAnswerCardProps> = ({
  questionId,
  questionText,
  marks,
  options,
  subNumber,
  selectedOptionIndex,
  defaultExpanded = false,
  isAttempted = true,
  onReveal
}) => {
  const large = React.useSyncExternalStore(subscribeReader, () => largeText);
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [manualUnlocked, setManualUnlocked] = useState(false);

  const modelAnswer: ModelAnswer = modelAnswerService.findModelAnswer(
    questionText,
    marks,
    options,
    subNumber,
    questionId
  );
  if (!modelAnswer.points.length) {
    return (
      <p className="text-xs text-slate-500 dark:text-slate-400 py-2">
        {!questionText.trim() ? 'Question text missing from this paper.' :
          options?.length ? 'Answer key unavailable. Excluded from scoring.' : 'Worked solution unavailable.'}
      </p>
    );
  }
  const isMcq = !!(modelAnswer.isMcq || (options && options.length > 0));
  const parsedMarksNum = marks ? parseInt(marks.replace(/[^0-9]/g, '') || (isMcq ? '2' : '7'), 10) : (isMcq ? 2 : 7);

  const unlocked = isAttempted || manualUnlocked;

  const handleToggle = () => {
    if (!unlocked) {
      // If locked, clicking expands to show unlock option or prompt
      setIsExpanded(prev => !prev);
      return;
    }
    setIsExpanded(prev => !prev);
  };

  const handleManualUnlock = (e: React.MouseEvent) => {
    e.stopPropagation();
    setManualUnlocked(true);
    setIsExpanded(true);
    if (onReveal) onReveal();
  };

  const confidence = modelAnswer.confidence || 'GENERATED';

  const cardBorder = !unlocked
    ? 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50'
    : confidence === 'VERIFIED'
    ? isMcq
      ? 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/30 dark:bg-slate-800/80'
      : 'border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/40 dark:bg-slate-800/80'
    : confidence === 'REVIEWED'
    ? 'border-sky-200 dark:border-sky-900/60 bg-sky-50/30 dark:bg-slate-800/80'
    : 'border-amber-200/80 dark:border-amber-900/40 bg-amber-50/20 dark:bg-slate-800/60';

  const iconBg = !unlocked
    ? 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
    : confidence === 'VERIFIED'
    ? isMcq ? 'bg-emerald-600 text-white' : 'bg-indigo-600 text-white'
    : confidence === 'REVIEWED'
    ? 'bg-sky-600 text-white'
    : 'bg-amber-600 text-white';

  const headerTitle = !unlocked
    ? (isMcq ? 'MCQ explanation' : `Study solution (${parsedMarksNum} Marks)`)
    : confidence === 'VERIFIED'
    ? (isMcq ? 'Official MCQ Answer Key & Analysis (2 Marks)' : `Official Model Answer & Marking Scheme (${parsedMarksNum} Marks)`)
    : confidence === 'REVIEWED'
    ? (isMcq ? 'MCQ explanation' : `Study solution (${parsedMarksNum} Marks)`)
    : (isMcq ? 'Suggested Option Analysis — Unverified (2 Marks)' : `Suggested Solution Outline — Unverified (${parsedMarksNum} Marks)`);

  const confidenceBadge = !unlocked ? (
    <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 shrink-0">
      <Lock className="w-3 h-3" />
      <span>Attempt to Unlock</span>
    </span>
  ) : confidence === 'VERIFIED' ? (
    <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shrink-0">
      <CheckCircle className="w-3 h-3" />
      <span>Official Key</span>
    </span>
  ) : confidence === 'REVIEWED' ? (
    <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 shrink-0">
      <CheckCircle className="w-3 h-3" />
      <span>{modelAnswer.citation ? 'Study guide' : 'Unverified'}</span>
    </span>
  ) : (
    <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20 shrink-0">
      <Lightbulb className="w-3 h-3" />
      <span>Suggested (Unverified)</span>
    </span>
  );

  return (
    <div className={`mt-3 rounded-2xl border transition overflow-hidden shadow-2xs ${cardBorder}`}>
      {/* Header / Toggle Button */}
      <button
        onClick={handleToggle}
        className="w-full px-3 sm:px-5 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3 text-left hover:bg-black/5 dark:hover:bg-white/5 transition select-none cursor-pointer"
      >
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
          <div className={`p-1.5 rounded-lg shrink-0 ${iconBg}`}>
            {unlocked ? (
              isMcq ? <CheckCircle2 className="w-4 h-4" /> : <FileCheck2 className="w-4 h-4" />
            ) : (
              <Lock className="w-4 h-4" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <span className={`text-xs sm:text-sm font-bold break-words leading-snug ${
                unlocked 
                  ? confidence === 'VERIFIED'
                    ? isMcq ? 'text-emerald-950 dark:text-emerald-200' : 'text-indigo-950 dark:text-indigo-200'
                    : confidence === 'REVIEWED'
                    ? 'text-sky-950 dark:text-sky-200'
                    : 'text-amber-950 dark:text-amber-200'
                  : 'text-slate-700 dark:text-slate-300'
              }`}>
                {headerTitle}
              </span>
              {confidenceBadge}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate sm:whitespace-normal">
              {unlocked ? modelAnswer.source : 'Attempt this question first to reveal solution'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {unlocked ? (
            <span className={`text-xs font-semibold hidden md:inline ${
              confidence === 'VERIFIED'
                ? isMcq ? 'text-emerald-600 dark:text-emerald-400' : 'text-indigo-600 dark:text-indigo-400'
                : confidence === 'REVIEWED'
                ? 'text-sky-600 dark:text-sky-400'
                : 'text-amber-600 dark:text-amber-400'
            }`}>
              {isExpanded ? 'Hide Solution' : isMcq ? 'View Key & Explanation' : 'View Solution & Steps'}
            </span>
          ) : (
            <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 hidden md:inline">
              {isExpanded ? 'Close' : 'Unlock Solution'}
            </span>
          )}
          <div className="p-1 rounded-lg text-slate-400">
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </div>
        </div>
      </button>

      {/* Locked Body Prompt (If user expands while locked) */}
      {!unlocked && isExpanded && (
        <div className="px-4 sm:px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 space-y-3 animate-in fade-in duration-200">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500 shrink-0">
              <Lock className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                Answer Key Locked During Practice
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                To maximize your exam recall, attempt this question first by choosing an MCQ option or marking it as practiced.
              </p>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={handleManualUnlock}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-slate-800 transition cursor-pointer"
            >
              <Unlock className="w-3.5 h-3.5" />
              <span>Reveal Solution Anyway</span>
            </button>
          </div>
        </div>
      )}

      {/* Expanded Solution Body (When Unlocked) */}
      {unlocked && isExpanded && (
        <div className="px-3.5 sm:px-6 pb-5 pt-2 border-t border-indigo-100 dark:border-indigo-950/80 space-y-3.5 animate-in fade-in duration-200">
          
          {/* Scored MCQ answer */}
          {isMcq && modelAnswer.citation && modelAnswer.correctOptionText && (
            <div className="p-3.5 sm:p-4 rounded-xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-800/60 shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Answer</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                  2 Marks
                </span>
              </div>
              <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 font-mono pl-1">
                <MathText text={modelAnswer.correctOptionText} inline />
              </div>

              {/* Real-time comparison with user's selected choice */}
              {selectedOptionIndex !== null && selectedOptionIndex !== undefined && options && options[selectedOptionIndex] && (
                <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs flex items-center gap-1.5 font-medium">
                  {(() => {
                    const userLetter = String.fromCharCode(97 + selectedOptionIndex); // 'a', 'b', 'c', 'd'
                    const correctLetter = (modelAnswer.correctOptionLetter || '').toLowerCase();
                    const isUserCorrect = userLetter === correctLetter;
                    return isUserCorrect ? (
                      <span className="text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5 flex-wrap">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>Your selection: <strong>({userLetter})</strong> <MathText text={options[selectedOptionIndex]} inline /> is correct!</span>
                      </span>
                    ) : (
                      <span className="text-amber-700 dark:text-amber-300 flex items-center gap-1.5 flex-wrap">
                        <span>Your selection was <strong>({userLetter})</strong>. Answer is <strong>{correctLetter ? `(${correctLetter})` : ''}</strong> {modelAnswer.correctOptionText && !correctLetter && <MathText text={modelAnswer.correctOptionText} inline />}.</span>
                      </span>
                    );
                  })()}
                </div>
              )}
            </div>
          )}

          {isMcq && !modelAnswer.citation && modelAnswer.correctOptionText && (
            <div className="text-sm">
              Unverified suggestion · Ungraded
              <MathText text={modelAnswer.correctOptionText} />
            </div>
          )}

          {/* Marks Distribution Banner (for non-MCQ or when specifically detailed) */}
          {!isMcq && modelAnswer.marksDistribution && (
            <div className="p-3 sm:p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-slate-800 text-xs text-indigo-900 dark:text-indigo-200 space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Suggested mark allocation</span>
              </div>
              <p className="text-xs font-mono font-medium text-slate-700 dark:text-slate-300 leading-relaxed break-words">
                {modelAnswer.marksDistribution}
              </p>
            </div>
          )}

          {/* Schematic Diagram if provided */}
          {modelAnswer.schematicSvg && (
            <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-slate-800 space-y-2">
              <div className="text-[11px] uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                <span>Illustrative circuit diagram</span>
              </div>
              <div
                className="overflow-x-auto flex justify-center py-2"
                dangerouslySetInnerHTML={{ __html: modelAnswer.schematicSvg }}
              />
            </div>
          )}

          {/* Key Formula Box */}
          {modelAnswer.keyFormula && (
            <div className="p-3.5 rounded-xl bg-slate-900 text-white dark:bg-slate-950 border border-slate-700 space-y-1">
              <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                Core Governing Formula / Condition
              </span>
              <div className="text-sm font-mono overflow-x-auto py-1">
                <MathText text={`$$${modelAnswer.keyFormula}$$`} />
              </div>
            </div>
          )}

          <button type="button" aria-pressed={large} onClick={toggleReader}
            className="print:hidden rounded-lg border border-indigo-300 dark:border-indigo-700 px-3 py-2 text-sm text-indigo-700 dark:text-indigo-300 cursor-pointer">
            {large ? 'Standard text' : 'Larger text'}
          </button>
          <div className="space-y-3">
            {modelAnswer.points.map((pt, idx) => (
              <div key={idx} className="space-y-1">
                <h5 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  <MathText text={pt.heading} inline />
                </h5>
                <div className={`${large ? "text-lg" : "text-sm sm:text-base"} max-w-[76ch] text-slate-700 dark:text-slate-300 leading-relaxed pl-2.5 border-l-2 ${
                  isMcq ? 'border-emerald-300 dark:border-emerald-600' : 'border-indigo-300 dark:border-indigo-600'
                }`}>
                  <MathText className="whitespace-pre-wrap" text={pt.body} />
                </div>
              </div>
            ))}
          </div>

          {modelAnswer.citation && (
            <a href={modelAnswer.citation.url} target="_blank" rel="noopener noreferrer"
              className="block text-xs text-indigo-700 dark:text-indigo-300 underline underline-offset-2">
              Reference · {modelAnswer.citation.label}
            </a>
          )}

          {/* Examiner Tip */}
          {modelAnswer.examTip && (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
              <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Study tip: </span>
                <MathText text={modelAnswer.examTip} inline />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
