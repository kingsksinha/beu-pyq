import React from 'react';
import { Clock, FileText, Hash, Info } from 'lucide-react';
import type { PaperDetail } from '../../types/paper';
import { curriculumService } from '../../services/curriculumService';
import { formatBTechYear } from '../../utils/formatters';

interface PaperHeaderProps {
  paper: PaperDetail;
}

export const PaperHeader: React.FC<PaperHeaderProps> = ({ paper }) => {
  const branchKey = curriculumService.detectBranch(paper.exam_code, paper.subject_code);
  const branchMeta = curriculumService.getMajorBranchMeta(branchKey);
  const revisedInfo = curriculumService.getRevisedSyllabusInfo(paper.exam_code, paper.subject_code);

  return (
    <div className="paper-header-card study-banner">
      <div className="text-xs font-semibold text-cyan-200">
        Bihar Engineering University, Patna
      </div>
      <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">
        {paper.subject_name}{paper.variant && " · " + paper.variant}
      </h1>
      <p className="text-sm mt-1 text-indigo-100">
        B.Tech {formatBTechYear(paper.semester)} · {branchMeta.shortName} · {paper.year}
          {(paper.source?.startsWith('https://www.beuconnect.in/pyq/') ||
            paper.source?.startsWith('https://raw.githubusercontent.com/Beuconnect/beu-pyq-pdfs/main/')) && (
            <a className="ml-2 text-xs underline underline-offset-2" href={paper.source} target="_blank" rel="noopener noreferrer">
              BEU Connect ↗
            </a>
          )}
      </p>
      {/* Revised Syllabus Notice */}
      {revisedInfo && (
        <div className="mt-3 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-100 flex items-center gap-2">
          <Info className="w-4 h-4 text-emerald-500 shrink-0" />
          <span>
            <strong className="font-bold">BEU 2024–2026 Revised Syllabus:</strong> This paper corresponds to Revised Course Code{' '}
            <strong className="font-mono underline">{revisedInfo.revisedCode}</strong> ({revisedInfo.name}).
          </span>
        </div>
      )}

      {/* Meta Specs Bar */}
      <div className="mt-4 pt-3 border-t border-white/20 flex flex-wrap items-center gap-3 sm:gap-7 text-xs font-semibold">
        <div className="flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-cyan-200" />
          <span>{paper.duration}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Hash className="w-4 h-4 text-cyan-200" />
          <span>{paper.exam_code}{paper.alternateCode && " / " + paper.alternateCode}</span>

        </div>
        <div className="flex items-center gap-1.5">
          <FileText className="w-4 h-4 text-cyan-200" />
          <span>{paper.full_marks} marks</span>
        </div>
      </div>
    </div>
  );
};
