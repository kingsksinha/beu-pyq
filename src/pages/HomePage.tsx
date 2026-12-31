import './dashboard.css';
import { Atom, CircuitBoard, Cog, Network, FileText } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  BookOpen, 
  Clock, 
  Flame, 
  Heart,
  Printer,
  Trophy,
} from 'lucide-react';
import { PaperCard } from '../components/paper/PaperCard';
import { dataService } from '../services/dataService';
import { storageService } from '../services/storageService';
import { formatBTechYear } from '../utils/formatters';
import { MAJOR_BRANCHES } from '../services/curriculumService';
import type { HistoryItem, PaperCatalogItem, PlatformStats } from '../types/paper';

export const HomePage: React.FC = () => {
  const [stats, setStats] = useState<PlatformStats | null>(null);
  const [recentUploads, setRecentUploads] = useState<PaperCatalogItem[]>([]);
  const [history, setHistory] = useState<HistoryItem[]>(() => storageService.getHistory().slice(0, 4));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      dataService.getStats(),
      dataService.getCatalog()
    ]).then(([statsData, catalog]) => {
      setStats(statsData);
      const latest = [...catalog]
        .sort((a, b) => {
          const yearDiff = (parseInt(b.year, 10) || 0) - (parseInt(a.year, 10) || 0);
          if (yearDiff !== 0) return yearDiff;
          return (b.semester || 0) - (a.semester || 0);
        })
        .slice(0, 6);
      setRecentUploads(latest);
      setHistory(storageService.getHistory().slice(0, 4));
      setLoading(false);
    });

    const refreshHistory = () => {
      setHistory(storageService.getHistory().slice(0, 4));
    };
    window.addEventListener('beu-history-updated', refreshHistory);
    window.addEventListener('focus', refreshHistory);
    return () => {
      window.removeEventListener('beu-history-updated', refreshHistory);
      window.removeEventListener('focus', refreshHistory);
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24 text-slate-400">
        <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const yearCards = [
    { yearNum: 1, name: 'Foundation', desc: 'Physics, Chemistry, Maths-1 & 2, BEE, Workshop, English', papers: stats?.semesterDistribution['1'] || 106 },
    { yearNum: 2, name: 'Core subjects', desc: 'DSA, Digital Electronics, Solid Mechanics, Thermodynamics, Maths-3', papers: stats?.semesterDistribution['2'] || 139 },
    { yearNum: 3, name: 'Advanced subjects', desc: 'OS, DBMS, Steel Structures, Fluid Machinery, Power Systems', papers: stats?.semesterDistribution['3'] || 150 },
    { yearNum: 4, name: 'Specializations', desc: 'Machine Learning, Cloud Computing, Transportation, Projects', papers: stats?.semesterDistribution['4'] || 113 },
  ];

  return (
    <div className="space-y-7 pb-6">
      <section className="vault-hero relative isolate overflow-hidden rounded-3xl bg-[#17265e] text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-50"
          style={{backgroundImage: 'linear-gradient(90deg,#16245f,transparent),linear-gradient(#93c5fd22 1px,transparent 1px),linear-gradient(90deg,#93c5fd22 1px,transparent 1px)',backgroundSize:'100% 100%,26px 26px,26px 26px'}} />
        <img src={import.meta.env.BASE_URL + 'drawing.svg'} alt="" className="absolute -z-10 right-[1%] top-1/2 -translate-y-1/2 w-[40%] max-h-[93%] vault-figure" />
        <div className="vault-copy p-5 sm:p-9 lg:p-10 md:w-[64%]">
          <p className="text-xs text-cyan-200 font-semibold tracking-wide">Bihar Engineering University · B.Tech</p>
          <h1 className="mt-3 text-3xl sm:text-4xl xl:text-5xl font-bold tracking-tight leading-[1.12]">Previous year papers</h1>
          <p className="mt-4 leading-relaxed text-indigo-100 text-sm sm:text-base">{stats?.totalPapers} papers across {stats?.totalSubjects} subjects, from 2012 to 2026.</p>
          <div className="vault-actions flex flex-wrap items-center gap-3 mt-6">
            <Link to="/papers" className="inline-flex items-center gap-3 rounded-xl bg-cyan-200 hover:bg-cyan-100 text-indigo-950 font-semibold text-sm px-5 py-3">Browse papers <ArrowRight size={17}/></Link>
            <Link to={history.length ? '/paper/' + history[0].paperId : '/subjects'} className="inline-flex items-center gap-2 rounded-xl border border-indigo-300/50 hover:bg-white/10 px-4 py-3 text-sm font-semibold">
              <BookOpen size={17}/>{history.length ? 'Resume reading' : 'Browse subjects'}
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          RECENTLY VIEWED PAPERS (Reactive)
         ========================================================================= */}
      {history.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>Recently Viewed</span>
              </h2>
            </div>
            <Link
              to="/history"
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              View Full History
            </Link>
          </div>

          <div className="vault-history grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
            {history.map(item => (
              <Link
                key={item.paperId}
                to={`/paper/${item.paperId}`}
                className="p-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500 transition flex gap-3 items-center shadow-xs"
              >
                <FileText size={34} className="rounded-lg p-2 shrink-0 bg-indigo-500/10 text-indigo-500 dark:text-indigo-300"/>
                <div className="min-w-0">
                <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                  Sem {item.semester} · {item.year}
                </div>
                <h4 className="font-semibold text-xs text-slate-900 dark:text-slate-100 truncate mt-1">
                  {item.subject_name}
                </h4></div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* =========================================================================
          B.TECH YEAR CATALOGS
         ========================================================================= */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Browse by year</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Choose your B.Tech year to see subjects and papers.</p>
          </div>
          <Link
            to="/semesters"
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            <span>All years</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
          {yearCards.map(s => (
            <Link
              key={s.yearNum}
              to={`/semesters?sem=${s.yearNum}`}
              className="vault-year group p-3 sm:p-5 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500 transition shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap gap-1 items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {formatBTechYear(s.yearNum)}
                  </span>
                  <span className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700">
                    {s.papers} Papers
                  </span>
                </div>
                <div className="vault-art" aria-hidden="true">
                  {React.createElement([Atom, CircuitBoard, Cog, Network][s.yearNum - 1], { strokeWidth: 1.25 })}
                  <span>0{s.yearNum}</span>
                </div>
                <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                  {s.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 hidden sm:line-clamp-2">
                  {s.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                <span>View subjects</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition text-indigo-500" />
              </div>
            </Link>
          ))}
        </div>
      </section>
      {/* =========================================================================
          KEY STUDY ACCELERATORS: Practice Mode, High Yield Radar, Model Answers
         ========================================================================= */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {/* Accelerator 1 */}
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4 hover:border-indigo-400 dark:hover:border-indigo-600 transition group">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 dark:bg-indigo-400/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
              <Trophy className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
              Interactive Practice Mode
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Test your recall on authentic questions. Interactive MCQ evaluation, real-time score calculation, and verified answer keys that unlock upon attempting.
            </p>
          </div>
          <Link
            to="/papers?sort=newest"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 group-hover:underline"
          >
            <span>Launch Practice Session</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
          </Link>
        </div>

        {/* Accelerator 2 */}
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4 hover:border-rose-400 dark:hover:border-rose-600 transition group">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/10 dark:bg-rose-400/10 text-rose-600 dark:text-rose-400 flex items-center justify-center font-bold">
              <Flame className="w-6 h-6 fill-rose-500/20" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-rose-600 dark:group-hover:text-rose-400 transition">
              High-Yield Repeat Radar
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Filter questions by star repetition frequency (1★ to 6+★). Use past patterns to plan your revision.
            </p>
          </div>
          <Link
            to="/papers?high_yield=true"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 group-hover:underline"
          >
            <span>Filter High-Yield (≥3★)</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
          </Link>
        </div>

        {/* Accelerator 3 */}
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col justify-between space-y-4 hover:border-emerald-400 dark:hover:border-emerald-600 transition group">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 dark:bg-emerald-400/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <Printer className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition">
              Print or save as PDF
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              High-resolution print stylesheet formatted for A4 examination printouts with clean university headers.
            </p>
          </div>
          <Link
            to="/papers"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 group-hover:underline"
          >
            <span>Browse Printable Papers</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
          </Link>
        </div>
      </section>

      {/* =========================================================================
          OFFICIAL BEU ENGINEERING DEPARTMENTS & BRANCHES
         ========================================================================= */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Engineering Departments & Branches</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Official Bihar Engineering University department catalogs and branch archives</p>
          </div>
          <Link
            to="/papers"
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            <span>Browse All Branches</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {MAJOR_BRANCHES.map(b => (
            <Link
              key={b.key}
              to={`/papers?branch=${b.key}`}
              className="group p-4 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500 transition shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap gap-1 items-center justify-between mb-2">
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded-md border ${b.badgeBg} ${b.badgeText} ${b.badgeBorder}`}>
                    Prefix {b.prefix}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">BEU</span>
                </div>
                <h3 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition line-clamp-1">
                  {b.shortName}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                  {b.label}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                <span>View Papers</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =========================================================================
          HIGH YIELD ENGINEERING SUBJECTS
         ========================================================================= */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Subjects with the most papers</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Ranked by the number of papers in the archive</p>
          </div>
          <Link
            to="/subjects"
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            <span>All {stats?.totalSubjects ?? 125} Subjects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {stats?.topSubjects.slice(0, 6).map(subj => (
            <Link
              key={subj.code}
              to={`/papers?subject=${subj.code}`}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-500 transition flex items-center justify-between gap-3 shadow-xs"
            >
              <div className="min-w-0">
                <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">
                  {subj.name}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Code: <code className="font-mono">{subj.code}</code> · {subj.paperCount} Papers · {subj.totalSubquestions} Qs
                </p>
              </div>

              {subj.maxFreq >= 4 && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500 border border-rose-500/20 shrink-0">
                  <Flame className="w-3 h-3 fill-rose-500/30" />
                  <span>{subj.maxFreq}x Repeat</span>
                </span>
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* =========================================================================
          RECENT EXAMINATION PAPERS (2025-2026)
         ========================================================================= */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Recent Examination Papers</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Latest BEU examination papers from the archive</p>
          </div>
          <Link
            to="/papers?sort=newest"
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            <span>View All Papers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentUploads.map(paper => (
            <PaperCard key={paper.id} paper={paper} />
          ))}
        </div>
      </section>

      {/* =========================================================================
          DASHBOARD CREATOR SPOTLIGHT: Dedicated Credit Card for ME FBi
         ========================================================================= */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 text-white p-5 sm:p-8 border border-indigo-500/30 shadow-xl">
        <div className="flex flex-col md:flex-row items-center md:items-center justify-between gap-6 relative z-10">
          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 sm:gap-5 w-full md:w-auto">
            {/* FBi Avatar: Large & Prominent Circular Profile */}
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 shrink-0">
              <div className="w-full h-full rounded-full overflow-hidden ring-4 ring-indigo-400/50 dark:ring-indigo-500/50 shadow-xl shadow-indigo-500/30 bg-slate-900">
                <img
                  src="/fbi_avatar.jpg"
                  alt="FBi - Creator & Platform Architect"
                  className="w-full h-full object-cover scale-110 hover:scale-115 transition duration-300"
                />
              </div>
              <div
                className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-950 shadow-sm"
                title="Active Platform Lead"
              />
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-indigo-400">
                  Creator & Platform Architect
                </span>
                <span className="px-2 py-0.5 text-[10px] font-extrabold rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center gap-1">
                  <Heart className="w-3 h-3 fill-rose-500" />
                  <span>Lead Developer</span>
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight mt-1.5">
                Designed & Engineered with Passion by FBi
              </h3>
              <p className="text-sm sm:text-base text-slate-300 mt-2 font-medium leading-relaxed">
                Was getting bored, and this is the result of boredom.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-3 shrink-0 w-full md:w-auto pt-2 md:pt-0 border-t border-indigo-500/20 md:border-t-0">
            <Link
              to="/papers"
              className="text-center px-4 py-2.5 rounded-xl text-xs font-bold bg-white text-slate-950 hover:bg-slate-100 transition shadow-sm"
            >
              Start Studying
            </Link>
            <div className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold bg-indigo-600/20 text-indigo-300 border border-indigo-500/40 text-center">
              <span>By Love By FBi</span>
              <span className="text-rose-400 animate-pulse">❤️</span>
            </div>
          </div>
        </div>

        {/* Ambient Corner Flare */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* =========================================================================
          PLATFORM FOOTER: Dedicated FBi Signature & Verification
         ========================================================================= */}
      <footer className="pt-8 pb-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
        <div className="flex items-center gap-2">
          <span>Bihar Engineering University (BEU) PYQ Archive</span>
          <span>•</span>
          <span>{stats?.totalPapers ?? 508} Papers (2012–2026)</span>
        </div>
        <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
          <span>Crafted with</span>
          <span className="text-rose-500 animate-pulse">❤️</span>
          <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent font-extrabold">By Love By FBi</span>
        </div>
      </footer>
    </div>
  );
};
