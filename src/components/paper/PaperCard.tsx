import { SubjectIcon } from '../ui/SubjectIcon';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Bookmark, 
  Clock, 
  ExternalLink, 
  FileText, 
  HelpCircle, 
  PlayCircle 
} from 'lucide-react';
import { storageService } from '../../services/storageService';
import { curriculumService } from '../../services/curriculumService';
import type { PaperCatalogItem } from '../../types/paper';
import { StarFrequency } from '../ui/StarFrequency';
import { formatBTechYear } from '../../utils/formatters';

function Difficulty({ paper }: { paper: PaperCatalogItem }) {
  const key = 'beu_difficulty_' + paper.id;
  const [level, setLevel] = useState(() => {
    try { return localStorage.getItem(key) || ''; } catch { return ''; }
  });
  return (
    <select aria-label={'My difficulty for ' + paper.subject_name + ' ' + paper.year}
      className="difficulty" data-level={level} value={level}
      onChange={event => {
        const value = event.target.value;
        setLevel(value);
        try {
          if (value) localStorage.setItem(key, value);
          else localStorage.removeItem(key);
        } catch { /* Private browsing may restrict storage. */ }
      }}>
      <option value="">My difficulty</option>
      <option>Easy</option>
      <option>Medium</option>
      <option>Hard</option>
    </select>
  );
}

interface PaperCardProps {
  compact?: boolean;
  paper: PaperCatalogItem;
  onBookmarkChange?: () => void;
}

export const PaperCard: React.FC<PaperCardProps> = ({ paper, onBookmarkChange, compact }) => {
  const [isBookmarked, setIsBookmarked] = useState(() => storageService.isPaperBookmarked(paper.id));

  const branchKey = paper.branch || curriculumService.detectBranch(paper.exam_code, paper.subject_code);
  const branchMeta = curriculumService.getMajorBranchMeta(branchKey);
  const revisedInfo = curriculumService.getRevisedSyllabusInfo(paper.exam_code, paper.subject_code);

  const recordHistory = () => {
    storageService.addHistory({
      paperId: paper.id,
      subject_code: paper.subject_code,
      subject_name: paper.subject_name,
      semester: paper.semester,
      year: paper.year,
      exam_code: paper.exam_code
    });
  };

  const handleBookmarkToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = storageService.togglePaperBookmark({
      paperId: paper.id,
      title: `${paper.subject_name} (${paper.year})`,
      subject_code: paper.subject_code,
      subject_name: paper.subject_name,
      semester: paper.semester,
      year: paper.year,
      exam_code: paper.exam_code
    });
    setIsBookmarked(added);
    if (onBookmarkChange) onBookmarkChange();
  };

  if (compact) return (
    <article className="paper-row flex items-center gap-2 sm:gap-4 bg-white dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-slate-800 px-3 sm:px-5 py-3">
      <SubjectIcon name={paper.subject_name} />
      <span className="font-mono text-sm font-semibold text-indigo-700 dark:text-indigo-300">{paper.year}</span>
      <Link className="min-w-0 flex-1" to={`/paper/${paper.id}`} onClick={recordHistory}>
        <h3 className="text-sm sm:text-base font-semibold dark:text-white">{paper.subject_name}{paper.variant && " · " + paper.variant}</h3>
        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{paper.exam_code}{paper.alternateCode && ' / ' + paper.alternateCode} · {branchMeta.shortName} · {formatBTechYear(paper.semester)}<span className="hidden sm:inline"> · {paper.question_count} questions</span></p>
      </Link>
      <button type="button" className="cursor-pointer p-2 text-indigo-600 dark:text-indigo-300" aria-pressed={isBookmarked} aria-label={`Bookmark ${paper.subject_name} ${paper.year}`} onClick={handleBookmarkToggle}>
        <Bookmark size={18} fill={isBookmarked ? 'currentColor' : 'none'} />
      </button>
      <Link to={`/practice/${paper.id}`} onClick={recordHistory} className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-500" aria-label={`Practice ${paper.subject_name}`}>
        <PlayCircle size={17}/><span className="hidden sm:inline">Practice</span>
      </Link>
    </article>
  );

  return (
    <div className="paper-tile group relative bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800/90 hover:border-slate-400 dark:hover:border-slate-600 rounded-2xl p-4 sm:p-5 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between max-w-full overflow-hidden">
      <div>
        {/* Top Badges */}
        <div className="flex items-start justify-between gap-2 mb-2.5 sm:mb-3">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0 flex-1">
            <span className="px-2 py-0.5 text-[11px] font-semibold rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/80">
              {formatBTechYear(paper.semester)}
            </span>
            <span
              className={`px-2 py-0.5 text-[10px] font-bold rounded-md border ${branchMeta.badgeBg} ${branchMeta.badgeText} ${branchMeta.badgeBorder}`}
            >
              {branchMeta.shortName}
            </span>
            <span className="px-2 py-0.5 text-[11px] font-mono font-medium rounded-md bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700/80">
              {paper.year}
            </span>
            <span className="px-2 py-0.5 text-[11px] font-mono text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/40 rounded border border-slate-200 dark:border-slate-800">
              Code: {paper.exam_code}{paper.alternateCode && " / " + paper.alternateCode}
            </span>
            {revisedInfo && (
              <span className="px-1.5 py-0.5 text-[9px] font-bold font-mono rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800" title={`For 2024-2026 students, revised course code is ${revisedInfo.revisedCode}`}>
                Rev. {revisedInfo.revisedCode}
              </span>
            )}
          </div>

          <button
            aria-pressed={isBookmarked} onClick={handleBookmarkToggle}
            className={`p-1.5 rounded-lg border transition shrink-0 cursor-pointer ${
              isBookmarked
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-500'
                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 border-transparent hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title={isBookmarked ? 'Remove bookmark' : 'Bookmark paper'}
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Paper Title */}
        <Link to={`/paper/${paper.id}`} onClick={recordHistory} className="flex items-center gap-3">
          <SubjectIcon name={paper.subject_name} />
          <h3 className="font-semibold text-sm sm:text-base text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition line-clamp-2 break-words">
            {paper.subject_name}{paper.variant && " · " + paper.variant}
          </h3>
        </Link>

        {/* Meta details */}
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5 min-w-0">
            <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{paper.duration}</span>
          </div>
          <div className="flex items-center gap-1.5 min-w-0">
            <FileText className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">Full Marks: {paper.full_marks}</span>
          </div>
          <div className="flex items-center gap-1.5 min-w-0 sm:col-span-2">
            <HelpCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{paper.question_count} Questions ({paper.total_subquestions} items)</span>
          </div>
          <div className="flex flex-wrap gap-2 items-center justify-between sm:col-span-2">
            <Difficulty key={paper.id} paper={paper} />
          {paper.max_freq > 1 && (
            <div className="sm:col-span-2">
              <StarFrequency freq={paper.max_freq} size="sm" />
            </div>
          )}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-4 sm:mt-5 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
        <Link
          to={`/paper/${paper.id}`}
          onClick={recordHistory}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
        >
          <span>View Paper</span>
          <ExternalLink className="w-3 h-3" />
        </Link>

        <Link
          to={`/practice/${paper.id}`}
          onClick={recordHistory}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition shadow-2xs"
        >
          <PlayCircle className="w-3.5 h-3.5" />
          <span>Practice</span>
        </Link>
      </div>
    </div>
  );
};
