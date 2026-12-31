import './study.css';
import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowRight, 
  LayoutGrid,
  Award, 
  Bookmark, 
  CheckCircle2, 
  Circle, 
  FileText, 
  Flame, 
  RotateCcw, 
  Trophy, 
  X, 
  XCircle 
} from 'lucide-react';
import { MathText } from '../components/ui/MathText';
import { QuestionDiagram } from '../components/ui/QuestionDiagram';
import { StarFrequency } from '../components/ui/StarFrequency';
import { ModelAnswerCard } from '../components/paper/ModelAnswerCard';
import { answerKeyService } from '../services/answerKeyService';
import { dataService } from '../services/dataService';
import { storageService } from '../services/storageService';
import type { PaperDetail, SubQuestion } from '../types/paper';
import { resolveSubQuestionMarks, resolveSubQuestionMarksNum } from '../utils/formatters';

interface FlatPracticeItem {
  id: string;
  questionNumber: number;
  questionTitle: string;
  marks?: string;
  sub: SubQuestion;
  subIndex: number;
  totalSubQuestions: number;
}

// Only sourced, unambiguous choices are graded.
// No pseudo-random hashing or unverified guessing is permitted.

export const PracticeModePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return <PracticeMode key={id} id={id} />;
};

const PracticeMode: React.FC<{ id?: string }> = ({ id }) => {

  const [paper, setPaper] = useState<PaperDetail | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [highYieldOnly, setHighYieldOnly] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [descriptiveSolved, setDescriptiveSolved] = useState<Record<string, boolean>>({});
  const [revisionList, setRevisionList] = useState<string[]>([]);
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(() => new Set(storageService.getQuestionBookmarks().map(b => b.questionId).filter((bid): bid is string => Boolean(bid))));
  const [showScoreModal, setShowScoreModal] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load paper and log to recently viewed history immediately
  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    dataService.getPaperDetail(id).then(data => {
      if (cancelled) return;
      if (!data) {
        setLoading(false);
        return;
      }
      setPaper(data);
      // Log to history immediately so Recent History works!
      storageService.addHistory({
        paperId: data.id,
        subject_code: data.subject_code,
        subject_name: data.subject_name,
        semester: data.semester,
        year: data.year,
        exam_code: data.exam_code
      });
      setRevisionList(storageService.getRevisionList());
      setBookmarkedIds(new Set(storageService.getQuestionBookmarks().map(b => b.questionId).filter((bid): bid is string => Boolean(bid))));
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, [id]);

  // Flatten questions into practice cards
  const allItems: FlatPracticeItem[] = useMemo(() => {
    if (!paper) return [];
    const flat: FlatPracticeItem[] = [];
    paper.questions.forEach(q => {
      const totalSubs = q.subQuestions.length;
      q.subQuestions.forEach((sub, subIdx) => {
        if (!sub.text.trim()) return;
        flat.push({
          id: sub.id,
          questionNumber: q.number,
          questionTitle: q.title,
          marks: q.marks,
          sub,
          subIndex: subIdx,
          totalSubQuestions: totalSubs
        });
      });
    });
    return flat;
  }, [paper]);

  // Apply high yield filter if active
  const activeItems = useMemo(() => {
    if (!highYieldOnly) return allItems;
    return allItems.filter(item => item.sub.freq >= 3);
  }, [allItems, highYieldOnly]);

  const safeIndex = activeItems.length > 0
    ? (currentIndex >= activeItems.length ? 0 : Math.max(0, currentIndex))
    : 0;

  const currentItem = activeItems[safeIndex];

  const handleToggleHighYield = () => {
    setHighYieldOnly(prev => !prev);
    setCurrentIndex(0);
  };

  const jumpDialog = React.useRef<HTMLDialogElement>(null);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [safeIndex]);

  const handleNext = () => {
    if (safeIndex < activeItems.length - 1) {
      setCurrentIndex(safeIndex + 1);
    }
  };

  const handlePrev = () => {
    if (safeIndex > 0) {
      setCurrentIndex(safeIndex - 1);
    }
  };

  useEffect(() => {
    const navigateQuestions = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
          document.querySelector('[role="dialog"], dialog[open]') ||
          (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]'))) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const step = event.key === 'ArrowRight' ? 1 : -1;
      setCurrentIndex(i => Math.max(0, Math.min(activeItems.length - 1, i + step)));
    };
    if (showScoreModal || !activeItems.length) return;
    window.addEventListener('keydown', navigateQuestions);
    return () => window.removeEventListener('keydown', navigateQuestions);
  }, [activeItems.length, showScoreModal]);

  const handleOptionSelect = (optIndex: number) => {
    if (!currentItem) return;
    setUserAnswers(prev => {
      if (prev[currentItem.id] !== undefined) return prev;
      return {
        ...prev,
        [currentItem.id]: optIndex
      };
    });
  };

  const handleToggleDescriptive = () => {
    if (!currentItem) return;
    setDescriptiveSolved(prev => ({
      ...prev,
      [currentItem.id]: !prev[currentItem.id]
    }));
  };

  const handleToggleRevision = () => {
    if (!currentItem) return;
    storageService.toggleRevisionMark(currentItem.id);
    setRevisionList(storageService.getRevisionList());
  };

  const handleToggleBookmark = () => {
    if (!currentItem || !paper) return;
    storageService.toggleQuestionBookmark({
      paperId: paper.id,
      title: `${paper.subject_name} Q.${currentItem.questionNumber}(${currentItem.sub.subNumber})`,
      subject_code: paper.subject_code,
      subject_name: paper.subject_name,
      semester: paper.semester,
      year: paper.year,
      exam_code: paper.exam_code,
      questionId: currentItem.id,
      questionNumber: currentItem.questionNumber,
      questionText: currentItem.sub.text
    });
    setBookmarkedIds(new Set(storageService.getQuestionBookmarks().map(b => b.questionId).filter((bid): bid is string => Boolean(bid))));
  };

  // --- Score Calculation ---
  const scoreStats = useMemo(() => {
    let mcqTotal = 0;
    let mcqAttempted = 0;
    let mcqCorrect = 0;
    let descTotal = 0;
    let descSolved = 0;
    let totalMarksEarned = 0;
    let totalPossibleMarks = 0;

    activeItems.forEach(item => {
      const isMcq = !!(item.sub.options && item.sub.options.length > 0);
      const questionMarks = resolveSubQuestionMarksNum(
        item.questionNumber,
        item.subIndex,
        item.totalSubQuestions,
        item.sub.marks,
        item.marks,
        isMcq,
        item.questionTitle
      );
      if (!isMcq) totalPossibleMarks += questionMarks;

      if (isMcq) {
        mcqTotal++;
        const chosen = userAnswers[item.id];
        const key = answerKeyService.resolveAnswerKey(item.id, item.sub.options, item.sub.text, item.sub.subNumber);
        if (key) totalPossibleMarks += questionMarks;
        if (key && chosen !== undefined) {
          mcqAttempted++;
          if (chosen === key.correctOptionIndex) {
            mcqCorrect++;
            totalMarksEarned += questionMarks;
          }
        }
      } else {
        descTotal++;
        if (descriptiveSolved[item.id]) {
          descSolved++;
          totalMarksEarned += questionMarks;
        }
      }
    });

    const activeIds = new Set(activeItems.map(i => i.id));
    const attemptedMcqCount = Object.keys(userAnswers).filter(id => activeIds.has(id)).length;
    const attemptedDescCount = Object.keys(descriptiveSolved).filter(id => descriptiveSolved[id] && activeIds.has(id)).length;
    const totalAttempted = attemptedMcqCount + attemptedDescCount;

    const accuracy = mcqAttempted > 0
      ? Math.round((mcqCorrect / mcqAttempted) * 100)
      : null;

    const percentage = totalPossibleMarks > 0
      ? Math.round((totalMarksEarned / totalPossibleMarks) * 100)
      : 0;

    return {
      totalItems: activeItems.length,
      totalAttempted,
      mcqTotal,
      mcqAttempted,
      mcqCorrect,
      descTotal,
      descSolved,
      totalMarksEarned,
      totalPossibleMarks,
      accuracy,
      percentage
    };
  }, [activeItems, userAnswers, descriptiveSolved]);

  const handleSubmitAndShowScore = () => {
    if (paper && scoreStats.totalAttempted > 0) {
      storageService.savePracticeScore({
        paperId: paper.id,
        subject_name: paper.subject_name,
        semester: paper.semester,
        year: paper.year,
        marksEarned: scoreStats.totalMarksEarned,
        possibleMarks: scoreStats.totalPossibleMarks,
        percentage: scoreStats.percentage,
        accuracy: scoreStats.accuracy,
        attemptedCount: scoreStats.totalAttempted,
        totalItems: scoreStats.totalItems
      });
    }
    setShowScoreModal(true);
  };

  const handleResetSession = () => {
    if (window.confirm('Reset all answers and restart practice session?')) {
      setUserAnswers({});
      setDescriptiveSolved({});
      setCurrentIndex(0);
      setShowScoreModal(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-slate-400">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!paper || allItems.length === 0) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="text-xl font-bold">{paper ? 'No practice questions available' : 'Could not load this paper'}</h2>
        <Link to="/papers" className="text-indigo-600 dark:text-indigo-400 underline">Browse papers</Link>
      </div>
    );
  }

  if (activeItems.length === 0 || !currentItem) {
    return (
      <div className="py-20 text-center space-y-4">
        <FileText className="w-12 h-12 mx-auto text-slate-500" />
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">No Questions in Practice Pool</h2>
        <p className="text-sm text-slate-500">
          {highYieldOnly ? 'No questions in this paper meet the ≥3★ repeat frequency threshold.' : 'No questions found.'}
        </p>
        <button
          onClick={() => {
            setHighYieldOnly(false);
            setCurrentIndex(0);
          }}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 text-xs font-bold transition shadow-md shadow-indigo-500/20 cursor-pointer"
        >
          Reset to All Questions
        </button>
      </div>
    );
  }

  const isRevisionMarked = revisionList.includes(currentItem.id);
  const isBookmarked = bookmarkedIds.has(currentItem.id);
  const isMcq = !!(currentItem.sub.options && currentItem.sub.options.length > 0);
  const selectedOption = userAnswers[currentItem.id];
  const isSolved = isMcq ? selectedOption !== undefined : !!descriptiveSolved[currentItem.id];
  const progressPercent = Math.round(scoreStats.totalAttempted / activeItems.length * 100);
  const navigatorGrid = (
      <div className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Questions
          </span>
          <span className="text-[11px] text-slate-400 font-mono">
            {scoreStats.totalAttempted} Attempted
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {activeItems.map((item, idx) => {
            const isCurrent = idx === safeIndex;
            const itemIsMcq = item.sub.options && item.sub.options.length > 0;
            const chosen = userAnswers[item.id];
            const isDescDone = descriptiveSolved[item.id];
            const isDone = itemIsMcq ? chosen !== undefined : isDescDone;
            const isRev = revisionList.includes(item.id);

            let btnStyle = 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700';

            if (isCurrent) {
              btnStyle = 'bg-indigo-600 text-white ring-2 ring-indigo-400';
            } else if (itemIsMcq && chosen !== undefined) {
              const gradedKey = answerKeyService.resolveAnswerKey(item.id, item.sub.options, item.sub.text, item.sub.subNumber);
              if (gradedKey !== null) {
                const isCorr = chosen === gradedKey.correctOptionIndex;
                btnStyle = isCorr
                  ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                  : 'bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30';
              } else {
                btnStyle = 'bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30';
              }
            } else if (isDone) {
              btnStyle = 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30';
            } else if (isRev) {
              btnStyle = 'bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30';
            }

            return (
              <button
                key={item.id}
                onClick={() => { jumpDialog.current?.close(); setCurrentIndex(idx); }}
                className={`w-10 h-10 rounded-lg text-xs font-mono font-bold flex items-center justify-center transition ${btnStyle}`}
                title={`Jump to Q.${item.questionNumber}(${item.sub.subNumber})`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>
  );

  return (
    <div className="practice-session max-w-4xl mx-auto space-y-3 sm:space-y-5">
      <div className="session-tools flex items-center justify-between">
          <Link
            to={`/paper/${paper.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Paper</span>
          </Link>
        <div className="flex items-center gap-2">
          {/* High Yield Toggle */}
          <button
            aria-pressed={highYieldOnly} aria-label="High-yield questions" onClick={handleToggleHighYield}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition ${
              highYieldOnly
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-500'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-300'
            }`}
          >
            <Flame className="w-3.5 h-3.5 fill-rose-500/30" />
            <span className="hidden sm:inline">High-Yield</span> (≥3★)
          </button>

          {/* Submit Practice & View Score Button */}
          <button
            onClick={handleSubmitAndShowScore}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-500/20 transition cursor-pointer shrink-0"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span><span className="hidden sm:inline">Submit & </span>View Score</span>
          </button>
        </div>
      </div>


      <section className="study-banner">
        <div className="attempt-ring" role="progressbar" aria-label="Practice completed" aria-valuenow={progressPercent}>
          <svg viewBox="0 0 48 48" fill="none" strokeWidth="4" aria-hidden="true">
            <circle cx="24" cy="24" r="21" stroke="#ffffff30" />
            <circle cx="24" cy="24" r="21" stroke="#67e8f9" pathLength="100"
              strokeDasharray="100" strokeDashoffset={100 - progressPercent} />
          </svg>
          {progressPercent}%
        </div>
        <div className="text-xs font-semibold text-cyan-200 tracking-wide">Practice · {paper.year}</div>
        <h1 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight">{paper.subject_name}</h1>
        <div className="clear-both flex flex-wrap justify-between gap-2 pt-4 text-xs font-semibold tabular-nums">
          <span>Q.{safeIndex + 1} of {activeItems.length}</span>
          <span>{scoreStats.totalAttempted} attempted</span>
          <span>{scoreStats.totalMarksEarned}/{scoreStats.totalPossibleMarks} marks</span>
        </div>
        <div className="mt-2 rounded-full h-1.5 bg-white/20 overflow-hidden">
          <div className="bg-cyan-300 h-full rounded-full transition-all" style={{ width: progressPercent + '%' }} />
        </div>
      </section>
      {/* Main Question Card (Clean Slate Midnight Theme) */}
      <div className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-8 shadow-xs space-y-4 sm:space-y-6 max-w-full overflow-hidden">
        {/* Question Header & Star Frequency */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800/80">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 text-xs font-bold rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-mono border border-indigo-200 dark:border-indigo-800/80">
                Q.{currentItem.questionNumber} ({currentItem.sub.subNumber})
              </span>
              {(() => {
                const accurateMarks = resolveSubQuestionMarks(
                  currentItem.questionNumber,
                  currentItem.subIndex,
                  currentItem.totalSubQuestions,
                  currentItem.sub.marks,
                  currentItem.marks,
                  isMcq,
                  currentItem.questionTitle
                );
                return (
                  <span className="px-2 py-0.5 text-xs font-mono font-medium rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                    [{accurateMarks}]
                  </span>
                );
              })()}
              {currentItem.sub.freq > 1 && (
                <StarFrequency freq={currentItem.sub.freq} stars={currentItem.sub.stars} showLabel size="sm" />
              )}
            </div>

            {currentItem.questionTitle && currentItem.questionTitle.trim() !== '' && (
              <p className="text-xs text-slate-400">
                Section: <MathText text={currentItem.questionTitle} inline className="font-medium text-slate-600 dark:text-slate-300" />
              </p>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={handleToggleRevision}
              className={`p-2 rounded-xl border transition ${
                isRevisionMarked
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-500'
                  : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
              title={isRevisionMarked ? 'Marked for revision' : 'Mark for revision'}
            >
              <CheckCircle2 className={`w-4 h-4 ${isRevisionMarked ? 'fill-amber-500/20' : ''}`} />
            </button>

            <button
              onClick={handleToggleBookmark}
              className={`p-2 rounded-xl border transition ${
                isBookmarked
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-500'
                  : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
              }`}
              title={isBookmarked ? 'Remove question bookmark' : 'Bookmark question'}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Question Text */}
        <div className="text-[17px] sm:text-lg leading-relaxed text-slate-900 dark:text-slate-100">
          <MathText question text={currentItem.sub.text} />
        </div>

        {/* Question Diagram / Image Notice */}
        <QuestionDiagram figure={currentItem.sub.figure} images={currentItem.sub.images} questionText={currentItem.sub.text} />

        {/* MCQ Option Choices with Answer Feedback */}
        {isMcq && currentItem.sub.options && (() => {
          const key = answerKeyService.resolveAnswerKey(
            currentItem.id,
            currentItem.sub.options,
            currentItem.sub.text,
            currentItem.sub.subNumber
          );
          const hasAnswered = selectedOption !== undefined;
          const isCorrect = key !== null && selectedOption === key.correctOptionIndex;

          return (
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
                <span>Select Your Option:</span>
                {hasAnswered && (
                  key !== null ? (
                    <span className={isCorrect ? 'text-emerald-500 font-bold' : 'text-rose-500 font-bold'}>
                      {isCorrect ? '✓ Correct option' : `✗ Incorrect Option · Correct: (${String.fromCharCode(97 + key.correctOptionIndex)})`}
                    </span>
                  ) : (
                    <span className="text-amber-500 font-medium normal-case">
                      Answer recorded • Ungraded
                    </span>
                  )
                )}
              </div>

              <div className="space-y-2">
                {currentItem.sub.options.map((opt, optIdx) => {
                  const letter = String.fromCharCode(97 + optIdx);
                  const isSelected = selectedOption === optIdx;
                  const isOptionKey = key !== null && optIdx === key.correctOptionIndex;

                  let optionStyle = 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-indigo-400 dark:hover:border-indigo-600';

                  if (hasAnswered) {
                    if (key !== null) {
                      if (isSelected && isOptionKey) {
                        optionStyle = 'bg-emerald-500/10 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-semibold ring-1 ring-emerald-500';
                      } else if (isSelected && !isOptionKey) {
                        optionStyle = 'bg-rose-500/10 border-rose-500 text-rose-700 dark:text-rose-300 font-semibold ring-1 ring-rose-500';
                      } else if (!isSelected && isOptionKey) {
                        optionStyle = 'bg-emerald-500/10 border-emerald-500/60 text-emerald-600 dark:text-emerald-400 font-semibold ring-1 ring-emerald-500/40';
                      }
                    } else {
                      if (isSelected) {
                        optionStyle = 'bg-indigo-500/10 border-indigo-500 text-indigo-700 dark:text-indigo-300 font-semibold ring-1 ring-indigo-500';
                      }
                    }
                  }

                  const badgeLabel = (() => {
                    if (!hasAnswered) return letter;
                    if (key !== null) {
                      if (isOptionKey) return '✓';
                      if (isSelected && !isOptionKey) return '✗';
                    }
                    return letter;
                  })();

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      aria-pressed={isSelected} disabled={hasAnswered}
                      onClick={() => handleOptionSelect(optIdx)}
                      className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border text-base transition ${hasAnswered ? 'cursor-default' : 'cursor-pointer'} ${optionStyle}`}
                    >
                      <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-mono text-xs font-semibold shrink-0 ${
                        hasAnswered && key !== null && isOptionKey
                          ? 'bg-emerald-500 text-white'
                          : hasAnswered && key !== null && isSelected && !isOptionKey
                          ? 'bg-rose-500 text-white'
                          : isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}>
                        {badgeLabel}
                      </span>
                      <MathText text={opt} inline className="flex-1 mt-0.5" />
                    </button>
                  );
                })}
              </div>

              {hasAnswered && key === null && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-600 dark:text-amber-400">
                  Note: No supported key is available for grading. Your response is recorded without penalization.
                </div>
              )}
            </div>
          );
        })()}

        {/* Descriptive Question Solved Toggle & Working Notice */}
        {!isMcq && (() => {
          const itemMarks = resolveSubQuestionMarksNum(
            currentItem.questionNumber,
            currentItem.subIndex,
            currentItem.totalSubQuestions,
            currentItem.sub.marks,
            currentItem.marks,
            false,
            currentItem.questionTitle
          );
          return (
            <div className="pt-2 space-y-2.5">
              <p className="text-xs text-slate-500 dark:text-slate-400 italic flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                <span>I'm currently working on adding detailed answer keys for descriptive questions; they will be displayed soon.</span>
              </p>
              <button
                onClick={handleToggleDescriptive}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition ${
                  isSolved
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                    : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-slate-400'
                }`}
              >
                {isSolved ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <Circle className="w-4 h-4 text-slate-400" />}
                <span>{isSolved ? `Marked as Solved (+${itemMarks} Marks)` : `Mark as Solved (+${itemMarks} Marks)`}</span>
              </button>
            </div>
          );
        })()}

        {/* Study solution */}
        <div className="pt-4 mt-2 border-t border-slate-100 dark:border-slate-800/80 w-full min-w-0">
          {(() => {
            const resolvedMarks = resolveSubQuestionMarks(
              currentItem.questionNumber,
              currentItem.subIndex,
              currentItem.totalSubQuestions,
              currentItem.sub.marks,
              currentItem.marks,
              isMcq,
              currentItem.questionTitle
            );
            return (
              <ModelAnswerCard
                questionId={currentItem.id}
                questionText={currentItem.sub.text}
                marks={resolvedMarks}
                options={currentItem.sub.options}
                subNumber={currentItem.sub.subNumber}
                selectedOptionIndex={userAnswers[currentItem.id] !== undefined ? userAnswers[currentItem.id] : null}
                isAttempted={isSolved}
              />
            );
          })()}
        </div>
      </div>

      {/* Navigation Buttons Row */}
      <div className="hidden lg:flex items-center justify-between gap-4">
        <button
          title="Previous question (←)" onClick={handlePrev}
          disabled={safeIndex === 0}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-xs cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous</span>
        </button>

        {/* Center Submit Button if at the last question */}
        {safeIndex === activeItems.length - 1 ? (
          <button
            onClick={handleSubmitAndShowScore}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md transition cursor-pointer"
          >
            <Trophy className="w-4 h-4" />
            <span>Finish & Submit Test</span>
          </button>
        ) : (
          <span className="text-xs text-slate-400 font-mono">
            {safeIndex + 1} / {activeItems.length}
          </span>
        )}

        <button
          title="Next question (→)" onClick={handleNext}
          disabled={safeIndex === activeItems.length - 1}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed transition shadow-md shadow-indigo-500/20 cursor-pointer"
        >
          <span>Next</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>


      <div className="hidden lg:block">{navigatorGrid}</div>
      <div className="practice-dock lg:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-3 gap-2 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-700">
        <button onClick={handlePrev} disabled={!safeIndex} className="bg-slate-100 dark:bg-slate-800 disabled:opacity-50">
          <ArrowLeft size={17} /> Prev
        </button>
        <button onClick={() => jumpDialog.current?.showModal()} aria-label="Jump to question">
          <LayoutGrid size={17} /> {safeIndex + 1}/{activeItems.length}
        </button>
        {safeIndex === activeItems.length - 1 ?
          <button className="bg-indigo-600 text-white" onClick={handleSubmitAndShowScore}>Finish</button> :
          <button className="bg-indigo-600 text-white" onClick={handleNext}>Next <ArrowRight size={17} /></button>}
      </div>
      <dialog ref={jumpDialog} aria-label="Questions" className="m-auto bg-white dark:bg-slate-900 dark:text-white w-11/12 max-w-md max-h-[80dvh] rounded-2xl backdrop:bg-slate-950/60">
        <div className="sticky top-0 flex justify-end bg-white dark:bg-slate-900">
          <button className="p-3" aria-label="Close" onClick={() => jumpDialog.current?.close()}><X size={20} /></button>
        </div>
        {navigatorGrid}
      </dialog>
      {/* --- SUBMIT SCORE CARD MODAL --- */}
      {showScoreModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
          <div 
            className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold">
                <Trophy className="w-5 h-5 text-amber-500" />
                <span>Practice Session Scorecard</span>
              </div>
              <button
                onClick={() => setShowScoreModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scorecard Body */}
            <div className="p-6 space-y-6 overflow-y-auto max-h-[75vh]">
              {/* Score Display Card */}
              <div className="p-6 rounded-2xl bg-slate-900 dark:bg-slate-950 text-white border border-slate-800 text-center space-y-2 shadow-sm">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Total Score Earned
                </p>
                <div className="text-4xl sm:text-5xl font-black font-mono tracking-tight text-emerald-400">
                  {scoreStats.totalMarksEarned} <span className="text-xl text-slate-400">/ {scoreStats.totalPossibleMarks} Marks</span>
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 dark:bg-slate-800/80 text-slate-200 mt-2">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span>
                    {scoreStats.totalPossibleMarks === 0 ? 'No graded questions' : scoreStats.percentage >= 80 ? 'Outstanding Performance!' : scoreStats.percentage >= 50 ? 'Good effort' : 'Needs Revision'}
                  </span>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                  <p className="text-[11px] font-bold text-slate-400 uppercase">Attempted</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white font-mono mt-0.5">
                    {scoreStats.totalAttempted} / {scoreStats.totalItems}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                  <p className="text-[11px] font-bold text-slate-400 uppercase">Correct MCQs</p>
                  <p className="text-lg font-bold text-emerald-500 font-mono mt-0.5">
                    {scoreStats.mcqCorrect} / {scoreStats.mcqAttempted}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 col-span-2 sm:col-span-1">
                  <p className="text-[11px] font-bold text-slate-400 uppercase">Graded MCQ accuracy</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white font-mono mt-0.5">
                    {scoreStats.accuracy !== null ? `${scoreStats.accuracy}%` : 'N/A'}
                  </p>
                </div>
              </div>

              {/* Question By Question Summary */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Question Review:
                </p>
                <div className="divide-y divide-slate-100 dark:divide-slate-800/50 max-h-48 overflow-y-auto pr-1">
                  {activeItems.map((item, idx) => {
                    const itemIsMcq = item.sub.options && item.sub.options.length > 0;
                    const chosen = userAnswers[item.id];
                    const key = itemIsMcq ? answerKeyService.resolveAnswerKey(item.id, item.sub.options, item.sub.text, item.sub.subNumber) : null;
                    const isDesc = descriptiveSolved[item.id];

                    return (
                      <div
                        key={item.id}
                        onClick={() => {
                          setCurrentIndex(idx);
                          setShowScoreModal(false);
                        }}
                        className="py-2.5 px-2 flex items-center justify-between text-xs rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/50 cursor-pointer transition"
                      >
                        <span className="font-medium text-slate-700 dark:text-slate-300 truncate max-w-[220px]">
                          Q.{item.questionNumber}({item.sub.subNumber}): <MathText text={item.sub.text.slice(0, 40) + '...'} inline />
                        </span>

                        <span className="shrink-0 flex items-center gap-1 font-mono font-semibold">
                          {itemIsMcq ? (
                            chosen !== undefined ? (
                              key !== null ? (
                                chosen === key.correctOptionIndex ? (
                                  <span className="text-emerald-500 flex items-center gap-1">
                                    <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                                  </span>
                                ) : (
                                  <span className="text-rose-500 flex items-center gap-1">
                                    <XCircle className="w-3.5 h-3.5" /> Incorrect
                                  </span>
                                )
                              ) : (
                                <span className="text-amber-500 flex items-center gap-1">
                                  Recorded
                                </span>
                              )
                            ) : (
                              <span className="text-slate-400">Skipped</span>
                            )
                          ) : isDesc ? (
                            <span className="text-emerald-500 flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5" /> Solved
                            </span>
                          ) : (
                            <span className="text-slate-400">Unsolved</span>
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Modal Actions Footer */}
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-950/80 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                <span>BEU Academic Practice Session</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleResetSession}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restart</span>
                </button>

                <button
                  onClick={() => setShowScoreModal(false)}
                  className="px-5 py-2 text-xs font-bold rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition shadow-md shadow-indigo-500/20"
                >
                  Review Questions
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
