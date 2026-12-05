import React, { useState } from 'react';
import { QUESTION_BANK } from '../data/questionBankData';
import { Search, Bookmark, Filter, FileText, CheckCircle2 } from 'lucide-react';

interface QuestionBankViewProps {
  toggleBookmark: (id: string) => void;
  bookmarkedIds: string[];
}

export const QuestionBankView: React.FC<QuestionBankViewProps> = ({ toggleBookmark, bookmarkedIds }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');

  const filteredQuestions = QUESTION_BANK.filter(q => {
    const matchesQuery = q.question.toLowerCase().includes(searchQuery.toLowerCase()) || q.chapterTitle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSection = selectedSection === 'all' || q.section === selectedSection;
    const matchesType = selectedType === 'all' || q.type === selectedType;
    return matchesQuery && matchesSection && matchesType;
  });

  return (
    <div className="space-y-8 py-6">
      <div>
        <h1 className="text-2xl font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">
          Searchable Question Bank
        </h1>
        <p className="text-xs text-[#707885] dark:text-[#A0A7B3]">
          Curated collection of NCERT questions, previous year board questions, and competency tasks.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] rounded-2xl p-6 shadow-sm space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#707885]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions by keyword, chapter, or concept..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#F5F1E8] dark:bg-[#1C2024] border border-[#D9D0BE] dark:border-[#30383D] text-xs text-[#252B35] dark:text-[#EFECE6] focus:outline-none focus:border-[#874C50]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#707885]">Section:</span>
            <select
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-[#F5F1E8] dark:bg-[#1C2024] border border-[#D9D0BE] dark:border-[#30383D] text-xs text-[#252B35] dark:text-[#EFECE6]"
            >
              <option value="all">All Sections</option>
              <option value="prose">Prose</option>
              <option value="poetry">Poetry</option>
              <option value="supplementary">Supplementary</option>
              <option value="grammar">Grammar</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#707885]">Type:</span>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-[#F5F1E8] dark:bg-[#1C2024] border border-[#D9D0BE] dark:border-[#30383D] text-xs text-[#252B35] dark:text-[#EFECE6]"
            >
              <option value="all">All Types</option>
              <option value="MCQ">MCQ</option>
              <option value="SA">Short Answer</option>
              <option value="LA">Long Answer</option>
              <option value="Competency">Competency</option>
            </select>
          </div>
        </div>
      </div>

      {/* Question Cards List */}
      <div className="space-y-4">
        {filteredQuestions.map((q) => {
          const isBookmarked = bookmarkedIds.includes(q.id);
          return (
            <div key={q.id} className="p-6 rounded-2xl bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#874C50]/10 text-[#874C50] dark:text-[#C18A8D] text-[10px] font-semibold uppercase">
                    {q.section} · {q.type} ({q.marks} Mark{q.marks > 1 ? 's' : ''})
                  </span>
                  {q.isPyq && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#294D82]/10 text-[#294D82] dark:text-[#91ADD5] text-[10px] font-semibold">
                      PYQ {q.pyqYear}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => toggleBookmark(q.id)}
                  className={`p-2 rounded-lg transition-colors ${isBookmarked ? 'text-amber-500 bg-amber-500/10' : 'text-[#707885] hover:bg-[#F5F1E8] dark:hover:bg-[#1C2024]'}`}
                  title={isBookmarked ? 'Remove Bookmark' : 'Bookmark Question'}
                >
                  <Bookmark className="w-4 h-4" />
                </button>
              </div>

              <h3 className="font-serif-literary font-bold text-sm text-[#252B35] dark:text-[#EFECE6]">
                {q.question}
              </h3>

              {q.options && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => (
                    <div key={oIdx} className="p-2.5 rounded-lg bg-[#F5F1E8] dark:bg-[#1C2024] text-xs text-[#4A5260] dark:text-[#B0B7C3]">
                      <span className="font-semibold mr-2">{String.fromCharCode(65 + oIdx)}.</span>
                      <span>{opt}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="p-4 rounded-xl bg-[#F5F1E8]/70 dark:bg-[#1C2024]/70 border border-[#EAE3D2] dark:border-[#30383D] space-y-1">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Answer:</p>
                <p className="text-xs font-serif-body text-[#353D4A] dark:text-[#D0D7E2]">{q.answer}</p>
                <p className="text-[11px] text-[#707885] pt-1 mt-1 border-t border-[#EAE3D2] dark:border-[#30383D]">
                  <span className="font-semibold">Explanation:</span> {q.explanation}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
