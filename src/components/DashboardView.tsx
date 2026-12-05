import React from 'react';
import { NavigationTab, UserProgress } from '../types';
import { BookOpen, Award, FileText, CheckCircle2, ArrowRight, Sparkles, BookMarked, Clock, Zap } from 'lucide-react';
import { PROSE_CHAPTERS, POETRY_CHAPTERS, SUPPLEMENTARY_CHAPTERS } from '../data/curriculumData';

interface DashboardViewProps {
  setTab: (tab: NavigationTab) => void;
  progress: UserProgress;
  selectChapter: (id: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ setTab, progress, selectChapter }) => {
  const totalChaptersCount = PROSE_CHAPTERS.length + POETRY_CHAPTERS.length + SUPPLEMENTARY_CHAPTERS.length;
  const completedCount = progress.completedChapters.length;
  const completionPercentage = Math.round((completedCount / totalChaptersCount) * 100) || 12;

  return (
    <div className="space-y-12 py-6">
      {/* Hero Banner */}
      <section className="relative rounded-2xl bg-gradient-to-r from-[#294D82] to-[#1F3A63] text-[#FFFDF8] p-8 md:p-12 overflow-hidden shadow-lg">
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-12 translate-y-12 pointer-events-none">
          <BookOpen className="w-96 h-96 text-white" />
        </div>
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-xs font-medium text-amber-200">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CBSE 2027 Board Examination Studio (Subject Code 184)</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif-literary font-bold tracking-tight leading-tight">
            Master Class 10 English with Literary Excellence
          </h1>
          <p className="text-sm md:text-base text-blue-100 font-serif-body leading-relaxed">
            Your comprehensive digital folio featuring NCERT-aligned prose and poetry analysis, previous 10-year question frequency trends, grammar masterclasses, and board simulation papers.
          </p>
          <div className="pt-2 flex flex-wrap gap-4">
            <button
              onClick={() => setTab('prose')}
              className="px-6 py-3 rounded-xl bg-[#874C50] text-white font-medium text-sm hover:bg-[#723C40] transition-all shadow-sm flex items-center gap-2"
            >
              <span>Explore Literature</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTab('mock')}
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-medium text-sm transition-all border border-white/20"
            >
              Take Board Simulation
            </button>
          </div>
        </div>
      </section>

      {/* Quick Stats Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-2xl bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#707885] dark:text-[#A0A7B3]">Syllabus Progress</p>
            <h3 className="text-2xl font-bold font-serif-literary text-[#252B35] dark:text-[#EFECE6] mt-1">
              {completionPercentage}%
            </h3>
            <p className="text-xs text-[#874C50] dark:text-[#C18A8D] mt-1">{completedCount} of {totalChaptersCount} chapters mastered</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#874C50]/10 text-[#874C50] flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#707885] dark:text-[#A0A7B3]">Mock Exams Taken</p>
            <h3 className="text-2xl font-bold font-serif-literary text-[#252B35] dark:text-[#EFECE6] mt-1">
              {progress.mockScores.length} Completed
            </h3>
            <p className="text-xs text-[#294D82] dark:text-[#91ADD5] mt-1">Avg Score: {progress.mockScores.length ? Math.round(progress.mockScores.reduce((acc, cur) => acc + (cur.score/cur.total)*100, 0) / progress.mockScores.length) : 0}%</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#294D82]/10 text-[#294D82] dark:text-[#91ADD5] flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#707885] dark:text-[#A0A7B3]">Question Bank</p>
            <h3 className="text-2xl font-bold font-serif-literary text-[#252B35] dark:text-[#EFECE6] mt-1">
              500+ Qs
            </h3>
            <p className="text-xs text-[#47776B] dark:text-[#86AA97] mt-1">PYQs & Competency</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#47776B]/10 text-[#47776B] dark:text-[#86AA97] flex items-center justify-center">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#707885] dark:text-[#A0A7B3]">Saved Bookmarks</p>
            <h3 className="text-2xl font-bold font-serif-literary text-[#252B35] dark:text-[#EFECE6] mt-1">
              {progress.bookmarkedQuestions.length} Items
            </h3>
            <p className="text-xs text-[#A28A54] mt-1">Quick revision ready</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-[#A28A54]/10 text-[#A28A54] flex items-center justify-center">
            <BookMarked className="w-6 h-6" />
          </div>
        </div>
      </section>

      {/* Continue Learning & Categories */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">
              Featured Learning Modules
            </h2>
            <button 
              onClick={() => setTab('prose')}
              className="text-xs font-medium text-[#874C50] hover:underline flex items-center gap-1"
            >
              <span>View all chapters</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROSE_CHAPTERS.map((ch) => (
              <div 
                key={ch.id}
                onClick={() => { selectChapter(ch.id); setTab('prose'); }}
                className="p-5 rounded-2xl bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] hover:border-[#874C50] transition-all cursor-pointer group shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#707885] dark:text-[#A0A7B3] mb-2">
                    <span>First Flight · Prose {ch.number}</span>
                    <span className="px-2 py-0.5 rounded bg-[#874C50]/10 text-[#874C50] dark:text-[#C18A8D] font-medium">Chapter</span>
                  </div>
                  <h3 className="text-base font-bold font-serif-literary text-[#252B35] dark:text-[#EFECE6] group-hover:text-[#874C50] transition-colors">
                    {ch.title}
                  </h3>
                  <p className="text-xs text-[#606875] dark:text-[#A0A7B3] mt-2 line-clamp-2">
                    {ch.overview}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-[#EAE3D2] dark:border-[#30383D] flex items-center justify-between text-xs text-[#707885]">
                  <span>By {ch.author}</span>
                  <span className="text-[#874C50] font-medium flex items-center gap-1">Read notes <ArrowRight className="w-3 h-3" /></span>
                </div>
              </div>
            ))}

            {POETRY_CHAPTERS.map((po) => (
              <div 
                key={po.id}
                onClick={() => { selectChapter(po.id); setTab('poetry'); }}
                className="p-5 rounded-2xl bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] hover:border-[#496A9B] transition-all cursor-pointer group shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#707885] dark:text-[#A0A7B3] mb-2">
                    <span>First Flight · Poetry {po.number}</span>
                    <span className="px-2 py-0.5 rounded bg-[#496A9B]/10 text-[#496A9B] dark:text-[#91ADD5] font-medium">Poem</span>
                  </div>
                  <h3 className="text-base font-bold font-serif-literary text-[#252B35] dark:text-[#EFECE6] group-hover:text-[#496A9B] transition-colors">
                    {po.title}
                  </h3>
                  <p className="text-xs text-[#606875] dark:text-[#A0A7B3] mt-2 line-clamp-2">
                    {po.overview}
                  </p>
                </div>
                <div className="mt-4 pt-4 border-t border-[#EAE3D2] dark:border-[#30383D] flex items-center justify-between text-xs text-[#707885]">
                  <span>By {po.author}</span>
                  <span className="text-[#496A9B] font-medium flex items-center gap-1">Explore stanza <ArrowRight className="w-3 h-3" /></span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] shadow-sm space-y-4">
            <h3 className="font-serif-literary font-bold text-base text-[#252B35] dark:text-[#EFECE6] flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#A28A54]" />
              <span>CBSE 2027 Examination Updates</span>
            </h3>
            <div className="space-y-3 text-xs text-[#606875] dark:text-[#A0A7B3]">
              <div className="p-3 rounded-xl bg-[#F5F1E8] dark:bg-[#16191D] border border-[#EAE3D2] dark:border-[#30383D]">
                <p className="font-semibold text-[#252B35] dark:text-[#EFECE6] mb-1">Competency-Based Weightage</p>
                <p>Board exams for 2027 feature 50% competency-focused items including case-based questions and real-world inference tasks.</p>
              </div>
              <div className="p-3 rounded-xl bg-[#F5F1E8] dark:bg-[#16191D] border border-[#EAE3D2] dark:border-[#30383D]">
                <p className="font-semibold text-[#252B35] dark:text-[#EFECE6] mb-1">Subject Code 184 Format</p>
                <p>Strict adherence to Section A (Reading), Section B (Grammar & Writing), and Section C (Literature).</p>
              </div>
            </div>
            <button
              onClick={() => setTab('pyq')}
              className="w-full py-2.5 rounded-xl bg-[#A28A54]/10 hover:bg-[#A28A54]/20 text-[#A28A54] font-medium text-xs transition-colors text-center block"
            >
              View 10-Year PYQ Analysis
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] shadow-sm space-y-4">
            <h3 className="font-serif-literary font-bold text-base text-[#252B35] dark:text-[#EFECE6] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#294D82]" />
              <span>Quick Practice Access</span>
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => setTab('grammar')}
                className="p-3 rounded-xl bg-[#F5F1E8] dark:bg-[#16191D] hover:border-[#47776B] border border-transparent text-left transition-all"
              >
                <p className="font-semibold text-xs text-[#252B35] dark:text-[#EFECE6]">Grammar</p>
                <p className="text-[10px] text-[#707885] mt-0.5">Tenses & Modals</p>
              </button>
              <button 
                onClick={() => setTab('writing')}
                className="p-3 rounded-xl bg-[#F5F1E8] dark:bg-[#16191D] hover:border-[#A28A54] border border-transparent text-left transition-all"
              >
                <p className="font-semibold text-xs text-[#252B35] dark:text-[#EFECE6]">Writing</p>
                <p className="text-[10px] text-[#707885] mt-0.5">Formal Letters</p>
              </button>
              <button 
                onClick={() => setTab('reading')}
                className="p-3 rounded-xl bg-[#F5F1E8] dark:bg-[#16191D] hover:border-[#294D82] border border-transparent text-left transition-all"
              >
                <p className="font-semibold text-xs text-[#252B35] dark:text-[#EFECE6]">Reading</p>
                <p className="text-[10px] text-[#707885] mt-0.5">Passages</p>
              </button>
              <button 
                onClick={() => setTab('questions')}
                className="p-3 rounded-xl bg-[#F5F1E8] dark:bg-[#16191D] hover:border-[#874C50] border border-transparent text-left transition-all"
              >
                <p className="font-semibold text-xs text-[#252B35] dark:text-[#EFECE6]">Question Bank</p>
                <p className="text-[10px] text-[#707885] mt-0.5">Search Qs</p>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
