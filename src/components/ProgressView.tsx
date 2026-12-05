import React from 'react';
import { UserProgress } from '../types';
import { Award, CheckCircle2, Bookmark, FileText, BarChart2 } from 'lucide-react';
import { PROSE_CHAPTERS, POETRY_CHAPTERS, SUPPLEMENTARY_CHAPTERS } from '../data/curriculumData';
import { QUESTION_BANK } from '../data/questionBankData';

interface ProgressViewProps {
  progress: UserProgress;
}

export const ProgressView: React.FC<ProgressViewProps> = ({ progress }) => {
  const totalChapters = PROSE_CHAPTERS.length + POETRY_CHAPTERS.length + SUPPLEMENTARY_CHAPTERS.length;
  const completedCount = progress.completedChapters.length;
  const completionPct = Math.round((completedCount / totalChapters) * 100);

  const bookmarkedItems = QUESTION_BANK.filter(q => progress.bookmarkedQuestions.includes(q.id));

  return (
    <div className="space-y-8 py-6">
      <div>
        <h1 className="text-2xl font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">
          Student Progress & Analytics Dashboard
        </h1>
        <p className="text-xs text-[#707885] dark:text-[#A0A7B3]">
          Track your chapter mastery, quiz performance, mock examination scores, and saved bookmarked questions.
        </p>
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] shadow-sm space-y-3">
          <p className="text-xs font-medium text-[#707885]">Overall Syllabus Completion</p>
          <h3 className="text-3xl font-bold font-serif-literary text-[#252B35] dark:text-[#EFECE6]">{completionPct}%</h3>
          <div className="w-full bg-[#EAE3D2] dark:bg-[#30383D] h-2 rounded-full overflow-hidden">
            <div className="bg-[#874C50] h-full transition-all duration-500" style={{ width: `${completionPct}%` }}></div>
          </div>
          <p className="text-xs text-[#707885]">{completedCount} of {totalChapters} chapters completed</p>
        </div>

        <div className="p-6 rounded-2xl bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] shadow-sm space-y-2">
          <p className="text-xs font-medium text-[#707885]">Mock Exams Taken</p>
          <h3 className="text-3xl font-bold font-serif-literary text-[#252B35] dark:text-[#EFECE6]">{progress.mockScores.length}</h3>
          <p className="text-xs text-[#294D82] dark:text-[#91ADD5]">Board simulations recorded</p>
        </div>

        <div className="p-6 rounded-2xl bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] shadow-sm space-y-2">
          <p className="text-xs font-medium text-[#707885]">Saved Bookmarks</p>
          <h3 className="text-3xl font-bold font-serif-literary text-[#252B35] dark:text-[#EFECE6]">{progress.bookmarkedQuestions.length}</h3>
          <p className="text-xs text-[#A28A54]">Important revision questions</p>
        </div>
      </div>

      {/* Mock Exam History */}
      <div className="bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
        <h3 className="text-lg font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">
          Mock Examination History
        </h3>

        {progress.mockScores.length === 0 ? (
          <p className="text-xs text-[#707885] py-4">No mock exams taken yet. Start a board simulation to see your performance history here.</p>
        ) : (
          <div className="space-y-3">
            {progress.mockScores.map((ms, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#F5F1E8] dark:bg-[#1C2024] border border-[#D9D0BE] dark:border-[#30383D] flex items-center justify-between text-xs">
                <div>
                  <p className="font-semibold text-[#252B35] dark:text-[#EFECE6]">Exam ID: {ms.examId}</p>
                  <p className="text-[#707885]">Date: {ms.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#874C50] text-sm">{ms.score} / {ms.total} Marks</p>
                  <p className="text-[10px] text-[#707885]">Time: {Math.round(ms.timeSpent / 60)} mins</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bookmarked Questions */}
      <div className="bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
        <h3 className="text-lg font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">
          Bookmarked Questions for Revision
        </h3>

        {bookmarkedItems.length === 0 ? (
          <p className="text-xs text-[#707885] py-4">No bookmarked questions yet. Click the bookmark icon on any question in the Question Bank to save it here.</p>
        ) : (
          <div className="space-y-4">
            {bookmarkedItems.map((bq) => (
              <div key={bq.id} className="p-4 rounded-xl bg-[#F5F1E8] dark:bg-[#1C2024] border border-[#D9D0BE] dark:border-[#30383D] space-y-2">
                <span className="px-2 py-0.5 rounded bg-[#874C50]/10 text-[#874C50] text-[10px] font-semibold">{bq.chapterTitle}</span>
                <p className="text-xs font-semibold text-[#252B35] dark:text-[#EFECE6]">{bq.question}</p>
                <p className="text-xs text-[#606875] dark:text-[#A0A7B3]"><span className="font-semibold">Answer:</span> {bq.answer}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
