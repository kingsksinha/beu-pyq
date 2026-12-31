import './study.css';
import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, 
  Bookmark, 
  Check, 
  Copy, 
  Download,
  FileText, 
  ChevronDown,
  PlayCircle, 
  Printer 
} from 'lucide-react';
import { PaperHeader } from '../components/paper/PaperHeader';
import { QuestionItem } from '../components/paper/QuestionItem';
import { dataService } from '../services/dataService';
import { storageService } from '../services/storageService';
import { downloadPaperOfflineHtml } from '../utils/paperDownloader';
import { formatBTechYear } from '../utils/formatters';
import type { PaperCatalogItem, PaperDetail } from '../types/paper';

export const PaperDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return <PaperDetail key={id} id={id} />;
};

const PaperDetail: React.FC<{ id?: string }> = ({ id }) => {
  const navigate = useNavigate();
  const { hash } = useLocation();
  const questionId = hash.slice(1);

  const [expanded, setExpanded] = useState(false);
  const [paper, setPaper] = useState<PaperDetail | null>(null);
  const [relatedPapers, setRelatedPapers] = useState<PaperCatalogItem[]>([]);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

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
      setIsBookmarked(storageService.isPaperBookmarked(data.id));

      // Record to history
      storageService.addHistory({
        paperId: data.id,
        subject_code: data.subject_code,
        subject_name: data.subject_name,
        semester: data.semester,
        year: data.year,
        exam_code: data.exam_code
      });

      // Find related papers (same subject other years, or same semester)
      dataService.getCatalog().then(catalog => {
        if (cancelled) return;
        const related = catalog
          .filter(p => p.id !== data.id && (p.subject_code === data.subject_code || p.semester === data.semester))
          .sort((a, b) => {
            // prioritize same subject
            if (a.subject_code === data.subject_code && b.subject_code !== data.subject_code) return -1;
            if (b.subject_code === data.subject_code && a.subject_code !== data.subject_code) return 1;
            return parseInt(b.year, 10) - parseInt(a.year, 10);
          })
          .slice(0, 4);
        setRelatedPapers(related);
        setLoading(false);
      });
    });
    return () => { cancelled = true; };
  }, [id]);

  useEffect(() => {
    if (loading || !paper) return;
    const target = questionId && document.getElementById(questionId);
    if (target) target.scrollIntoView({ block: 'center' });
    else window.scrollTo(0, 0);
  }, [loading, paper, questionId]);

  const handleBookmarkToggle = () => {
    if (!paper) return;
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
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    if (paper) {
      const origTitle = document.title;
      document.title = `${paper.subject_name}_${paper.year}_BEU_PYQ`;
      window.print();
      setTimeout(() => {
        document.title = origTitle;
      }, 1500);
    } else {
      window.print();
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-slate-400">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!paper) {
    return (
      <div className="py-20 text-center space-y-4">
        <FileText className="w-12 h-12 mx-auto text-slate-400" />
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Question Paper Not Found</h2>
        <p className="text-sm text-slate-500">The requested paper ID does not exist in the archive.</p>
        <button
          onClick={() => navigate('/papers')}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 text-xs font-bold transition shadow-md shadow-indigo-500/20"
        >
          Back to All Papers
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-28 sm:pb-16">
      {/* Printable Area Wrapper */}
      <div id="printable-paper" className="study-paper space-y-3 sm:space-y-5">
        {/* Navigation Breadcrumb & Actions Bar (Hidden during print) */}
        <div className="paper-tools print:hidden flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-slate-200 dark:border-slate-800">
          <button
            aria-label="Back" onClick={() => window.history.state?.idx > 0 ? navigate(-1) : navigate('/papers', { replace: true })}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {/* Practice Mode Button */}
            <Link
              to={`/practice/${paper.id}`}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-xs transition"
            >
              <PlayCircle className="w-4 h-4 shrink-0" />
              <span>Practice</span>
            </Link>

            {/* Download Offline Paper Button */}
            <button
              onClick={() => downloadPaperOfflineHtml(paper)}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 transition cursor-pointer"
              title="Download Complete Paper (Offline HTML & Printable)"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>Download</span>
            </button>

            {/* Print / Download PDF */}
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition cursor-pointer"
              title="Print or Save as A4 PDF"
            >
              <Printer className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Print / A4 PDF</span>
              <span className="sm:hidden">Print</span>
            </button>

            {/* Bookmark button */}
            <button
              onClick={handleBookmarkToggle}
              className={`p-1.5 sm:p-2 rounded-xl border transition cursor-pointer ${
                isBookmarked
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-500'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
              title={isBookmarked ? 'Bookmarked' : 'Bookmark paper'}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            {/* Copy shareable link */}
            <button
              onClick={handleCopyLink}
              className="p-1.5 sm:p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition cursor-pointer"
              title="Copy shareable link"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Dedicated Print Top Header */}
        <div className="print:flex hidden items-center justify-between text-[9pt] font-semibold text-black pb-2 mb-3 border-b border-black">
          <span>Bihar Engineering University Examination Archive</span>
          <span>By Love By FBi ❤️</span>
        </div>

        {/* Paper Main Header */}
        <PaperHeader paper={paper} />


        {paper.instructions && paper.instructions.length > 0 && (
          <div className="paper-instructions-card rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <button aria-expanded={expanded} onClick={() => setExpanded(!expanded)}
              className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold">
              Exam instructions
              <ChevronDown size={18} className={expanded ? 'rotate-180' : ''} />
            </button>
            <div className={expanded ? 'px-4 pb-4' : 'hidden print:block'}>
            <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-1">
              {paper.instructions.map((inst, idx) => (
                <li key={idx} className="marker:font-semibold marker:text-indigo-400">
                  {inst}
                </li>
              ))}
            </ol>

            </div>
          </div>
        )}
        <QuestionRail paper={paper} />
        {/* Question Blocks List */}
        <div className="space-y-6">
          {paper.questions.map(q => (
            <QuestionItem
              key={q.id}
              highlightSubQuestionId={questionId}
              question={q}
              paperId={paper.id}
              paperInfo={{
                subject_code: paper.subject_code,
                subject_name: paper.subject_name,
                semester: paper.semester,
                year: paper.year,
                exam_code: paper.exam_code
              }}
            />
          ))}
        </div>

        {/* Printable & Screen Archive Stamp with "By Love By FBi" */}
        <div className="print-fbi-footer mt-8 pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
          <div className="flex items-center gap-1.5 font-medium">
            <span>Bihar Engineering University (BEU) PYQ Archive</span>
            <span className="hidden sm:inline">•</span>
            <span className="text-slate-400">Code: {paper.exam_code}</span>
          </div>
          <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
            <span>By Love By FBi</span>
            <span className="text-rose-500">❤️</span>
          </div>
        </div>
      </div>

      {/* Related Papers Section (Hidden in Print) */}
      {relatedPapers.length > 0 && (
        <div className="print:hidden pt-8 border-t border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Related Question Papers
            </h3>
            <Link
              to={`/papers?subject=${paper.subject_code}`}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              View all {paper.subject_name} papers
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {relatedPapers.map(rel => (
              <Link
                key={rel.id}
                to={`/paper/${rel.id}`}
                className="p-4 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-slate-600 transition block shadow-xs"
              >
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono mb-1">
                  <span>{formatBTechYear(rel.semester)}</span>
                  <span>{rel.year}</span>
                </div>
                <h4 className="font-semibold text-xs text-slate-900 dark:text-white truncate">
                  {rel.subject_name}
                </h4>
                <p className="text-[11px] text-slate-500 mt-1">
                  Code: {rel.exam_code} · {rel.question_count} Qs
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

function QuestionRail({ paper }: { paper: PaperDetail }) {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const blocks = paper.questions.map(q => document.getElementById('exam-question-' + q.number));
    const update = () => {
      let index = 0;
      blocks.forEach((block, i) => {
        if (block && block.getBoundingClientRect().top <= 150) index = i;
      });
      setCurrent(index);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [paper]);
  return (
    <nav aria-label="Jump to question" className="question-rail print:hidden sticky top-16 z-20 flex gap-1 p-1 overflow-x-auto rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm">
      {paper.questions.map((q, i) => (
        <button key={q.id} aria-current={current === i ? 'step' : undefined}
          aria-label={'Question ' + q.number}
          className="grow min-w-8 h-10 rounded-lg font-semibold text-sm hover:bg-indigo-100 dark:hover:bg-indigo-950"
          onClick={() => document.getElementById('exam-question-' + q.number)?.scrollIntoView({ behavior: 'instant' })}>
          {q.number}
        </button>
      ))}
    </nav>
  );
}
