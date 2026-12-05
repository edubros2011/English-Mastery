import React, { useState } from 'react';
import { Chapter } from '../types';
import { PROSE_CHAPTERS, POETRY_CHAPTERS, SUPPLEMENTARY_CHAPTERS } from '../data/curriculumData';
import { BookOpen, Sparkles, CheckCircle, HelpCircle, Award, Bookmark, ArrowLeft, ChevronRight, BookText } from 'lucide-react';

interface LiteratureViewProps {
  initialChapterId?: string;
  defaultCategory?: 'prose' | 'poetry' | 'supplementary';
  markChapterComplete: (id: string) => void;
  completedChapters: string[];
}

export const LiteratureView: React.FC<LiteratureViewProps> = ({ 
  initialChapterId, 
  defaultCategory = 'prose',
  markChapterComplete,
  completedChapters
}) => {
  const [category, setCategory] = useState<'prose' | 'poetry' | 'supplementary'>(defaultCategory);
  const [selectedId, setSelectedId] = useState<string | null>(initialChapterId || (category === 'prose' ? PROSE_CHAPTERS[0].id : category === 'poetry' ? POETRY_CHAPTERS[0].id : SUPPLEMENTARY_CHAPTERS[0].id));
  const [quizAnswers, setQuizAnswers] = useState<{ [key: number]: number }>({});
  const [showResults, setShowResults] = useState(false);

  const currentList = category === 'prose' ? PROSE_CHAPTERS : category === 'poetry' ? POETRY_CHAPTERS : SUPPLEMENTARY_CHAPTERS;
  const currentChapter = currentList.find(c => c.id === selectedId) || currentList[0];
  const isCompleted = completedChapters.includes(currentChapter.id);

  const handleSelectCategory = (cat: 'prose' | 'poetry' | 'supplementary') => {
    setCategory(cat);
    const list = cat === 'prose' ? PROSE_CHAPTERS : cat === 'poetry' ? POETRY_CHAPTERS : SUPPLEMENTARY_CHAPTERS;
    setSelectedId(list[0].id);
    setQuizAnswers({});
    setShowResults(false);
  };

  const handleQuizOption = (questionId: number, optionIdx: number) => {
    setQuizAnswers(prev => ({ ...prev, [questionId]: optionIdx }));
  };

  return (
    <div className="space-y-8 py-6">
      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D9D0BE] dark:border-[#2D3338] pb-4">
        <div>
          <h1 className="text-2xl font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">
            Literature Learning Studio
          </h1>
          <p className="text-xs text-[#707885] dark:text-[#A0A7B3]">
            NCERT Class 10 First Flight & Footprints Without Feet Comprehensive Curriculum
          </p>
        </div>

        <div className="flex items-center gap-1 bg-[#EAE3D2] dark:bg-[#252A2D] p-1 rounded-xl">
          <button
            onClick={() => handleSelectCategory('prose')}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${category === 'prose' ? 'bg-[#FFFDF8] dark:bg-[#30383D] text-[#874C50] shadow-sm font-semibold' : 'text-[#606875] dark:text-[#A0A7B3]'}`}
          >
            Prose ({PROSE_CHAPTERS.length})
          </button>
          <button
            onClick={() => handleSelectCategory('poetry')}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${category === 'poetry' ? 'bg-[#FFFDF8] dark:bg-[#30383D] text-[#496A9B] shadow-sm font-semibold' : 'text-[#606875] dark:text-[#A0A7B3]'}`}
          >
            Poetry ({POETRY_CHAPTERS.length})
          </button>
          <button
            onClick={() => handleSelectCategory('supplementary')}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${category === 'supplementary' ? 'bg-[#FFFDF8] dark:bg-[#30383D] text-[#47776B] shadow-sm font-semibold' : 'text-[#606875] dark:text-[#A0A7B3]'}`}
          >
            Supplementary ({SUPPLEMENTARY_CHAPTERS.length})
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Chapter List Sidebar */}
        <div className="lg:col-span-1 space-y-3">
          <h3 className="text-xs font-semibold text-[#707885] dark:text-[#A0A7B3] uppercase tracking-wider px-2">
            Prescribed Chapters
          </h3>
          <div className="space-y-1.5 max-h-[700px] overflow-y-auto pr-1">
            {currentList.map((ch) => {
              const active = ch.id === currentChapter.id;
              const completed = completedChapters.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  onClick={() => { setSelectedId(ch.id); setQuizAnswers({}); setShowResults(false); }}
                  className={`w-full text-left p-3.5 rounded-xl transition-all flex items-center justify-between ${active ? 'bg-[#874C50] text-white shadow-sm font-medium' : 'bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] text-[#252B35] dark:text-[#EFECE6] hover:border-[#874C50]'}`}
                >
                  <div className="space-y-0.5">
                    <div className="text-[10px] opacity-80 uppercase tracking-wide">
                      {category === 'poetry' ? `Poem ${ch.number}` : `Chapter ${ch.number}`}
                    </div>
                    <div className="text-xs font-bold font-serif-literary line-clamp-1">
                      {ch.title}
                    </div>
                  </div>
                  {completed && (
                    <CheckCircle className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-emerald-600'}`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Chapter Detail Content */}
        <div className="lg:col-span-3 space-y-8 bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] rounded-2xl p-6 md:p-10 shadow-sm">
          {/* Header & Mark Complete */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EAE3D2] dark:border-[#30383D] pb-6">
            <div>
              <div className="text-xs font-semibold text-[#874C50] dark:text-[#C18A8D] uppercase tracking-wider mb-1">
                {category.toUpperCase()} · By {currentChapter.author}
              </div>
              <h2 className="text-2xl md:text-3xl font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">
                {currentChapter.number}. {currentChapter.title}
              </h2>
            </div>

            <button
              onClick={() => markChapterComplete(currentChapter.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${isCompleted ? 'bg-emerald-600 text-white' : 'bg-[#EAE3D2] dark:bg-[#30383D] text-[#252B35] dark:text-[#EFECE6] hover:bg-[#D9D0BE]'}`}
            >
              <CheckCircle className="w-4 h-4" />
              <span>{isCompleted ? 'Mastered & Completed' : 'Mark as Completed'}</span>
            </button>
          </div>

          {/* Overview & Context */}
          <div className="space-y-4">
            <div className="p-5 rounded-xl bg-[#F5F1E8] dark:bg-[#1C2024] border border-[#D9D0BE] dark:border-[#30383D]">
              <h4 className="font-serif-literary font-bold text-sm text-[#252B35] dark:text-[#EFECE6] mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#874C50]" />
                <span>Chapter Overview & Context</span>
              </h4>
              <p className="text-sm font-serif-body text-[#4A5260] dark:text-[#B0B7C3] leading-relaxed">
                {currentChapter.overview} {currentChapter.context}
              </p>
            </div>

            {/* Learning Objectives */}
            <div>
              <h4 className="font-serif-literary font-semibold text-sm text-[#252B35] dark:text-[#EFECE6] mb-2">
                Key Learning Objectives
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentChapter.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#606875] dark:text-[#A0A7B3] p-3 rounded-xl bg-[#F5F1E8]/50 dark:bg-[#1C2024]/50">
                    <span className="w-4 h-4 rounded-full bg-[#874C50]/10 text-[#874C50] flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">{idx+1}</span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Detailed Explanation */}
          <div className="space-y-4">
            <h3 className="text-lg font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6] border-b border-[#EAE3D2] dark:border-[#30383D] pb-2">
              Detailed Summary & Interpretation
            </h3>
            <p className="text-sm font-serif-body text-[#353D4A] dark:text-[#D0D7E2] leading-relaxed whitespace-pre-line">
              {currentChapter.explanation}
            </p>
          </div>

          {/* Stanza or Paragraph breakdown */}
          <div className="space-y-4">
            <h3 className="text-lg font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6] border-b border-[#EAE3D2] dark:border-[#30383D] pb-2">
              Paragraph / Stanza Interpretations
            </h3>
            <div className="space-y-4">
              {currentChapter.stanzaOrParagraphs.map((item, idx) => (
                <div key={idx} className="p-5 rounded-xl border border-[#D9D0BE] dark:border-[#30383D] bg-[#F5F1E8]/30 dark:bg-[#1C2024]/30 space-y-2">
                  <h5 className="font-serif-literary font-semibold text-xs text-[#874C50] dark:text-[#C18A8D]">{item.heading}</h5>
                  <p className="text-xs font-serif-body text-[#4A5260] dark:text-[#B0B7C3] whitespace-pre-line leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Vocabulary */}
          <div className="space-y-4">
            <h3 className="text-lg font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6] border-b border-[#EAE3D2] dark:border-[#30383D] pb-2">
              Important Vocabulary
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentChapter.vocabulary.map((vocab, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#F5F1E8] dark:bg-[#1C2024] border border-[#EAE3D2] dark:border-[#30383D]">
                  <span className="font-semibold text-xs text-[#252B35] dark:text-[#EFECE6]">{vocab.word}: </span>
                  <span className="text-xs text-[#606875] dark:text-[#A0A7B3]">{vocab.meaning}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Themes and Character Analysis */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-base font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">Core Themes</h3>
              <ul className="space-y-2">
                {currentChapter.themes.map((theme, idx) => (
                  <li key={idx} className="text-xs p-3 rounded-xl bg-[#F5F1E8] dark:bg-[#1C2024] text-[#4A5260] dark:text-[#B0B7C3] font-medium flex items-center gap-2">
                    <ChevronRight className="w-3.5 h-3.5 text-[#874C50]" />
                    <span>{theme}</span>
                  </li>
                ))}
              </ul>
            </div>

            {currentChapter.characterAnalysis && (
              <div className="space-y-3">
                <h3 className="text-base font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">Character Analysis</h3>
                <div className="space-y-3">
                  {currentChapter.characterAnalysis.map((char, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-[#F5F1E8] dark:bg-[#1C2024] border border-[#EAE3D2] dark:border-[#30383D] space-y-1">
                      <p className="font-semibold text-xs text-[#874C50] dark:text-[#C18A8D]">{char.name}</p>
                      <p className="text-[11px] text-[#606875] dark:text-[#A0A7B3]">{char.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* NCERT & PYQs */}
          <div className="space-y-6 pt-4 border-t border-[#EAE3D2] dark:border-[#30383D]">
            <h3 className="text-lg font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">
              NCERT Questions & Previous Year Questions (PYQs)
            </h3>
            
            <div className="space-y-4">
              {currentChapter.ncertQuestions.map((q, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#F5F1E8]/70 dark:bg-[#1C2024]/70 border border-[#D9D0BE] dark:border-[#30383D] space-y-2">
                  <p className="text-xs font-semibold text-[#252B35] dark:text-[#EFECE6]">Q{idx+1}. {q.question}</p>
                  <p className="text-xs font-serif-body text-[#505865] dark:text-[#A0A7B3] bg-white dark:bg-[#252A2D] p-3 rounded-lg border border-[#EAE3D2] dark:border-[#30383D]">
                    <span className="font-semibold text-[#874C50] mr-1">Answer:</span> {q.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Chapter Quick Self-Assessment MCQs */}
          <div className="space-y-6 pt-6 border-t border-[#EAE3D2] dark:border-[#30383D]">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">
                Chapter Self-Assessment (5 MCQs)
              </h3>
              <button
                onClick={() => setShowResults(true)}
                className="px-3.5 py-1.5 rounded-lg bg-[#294D82] text-white text-xs font-medium hover:bg-[#1F3A63] transition-colors"
              >
                Check Answers
              </button>
            </div>

            <div className="space-y-6">
              {currentChapter.mcqs.map((mcq, idx) => {
                const selected = quizAnswers[mcq.id];
                const isCorrect = selected === mcq.correctIndex;
                return (
                  <div key={mcq.id} className="p-4 rounded-xl bg-[#F5F1E8] dark:bg-[#1C2024] border border-[#D9D0BE] dark:border-[#30383D] space-y-3">
                    <p className="text-xs font-semibold text-[#252B35] dark:text-[#EFECE6]">
                      {idx+1}. {mcq.question}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {mcq.options.map((opt, oIdx) => {
                        const isChosen = selected === oIdx;
                        let btnStyle = "bg-white dark:bg-[#252A2D] border-[#D9D0BE] dark:border-[#30383D] text-[#4A5260] dark:text-[#B0B7C3]";
                        if (isChosen) {
                          btnStyle = "bg-[#294D82]/10 border-[#294D82] text-[#294D82] font-semibold dark:text-[#91ADD5]";
                        }
                        if (showResults) {
                          if (oIdx === mcq.correctIndex) {
                            btnStyle = "bg-emerald-500/10 border-emerald-500 text-emerald-700 dark:text-emerald-400 font-semibold";
                          } else if (isChosen && !isCorrect) {
                            btnStyle = "bg-red-500/10 border-red-500 text-red-700 dark:text-red-400";
                          }
                        }
                        return (
                          <button
                            key={oIdx}
                            onClick={() => handleQuizOption(mcq.id, oIdx)}
                            className={`p-3 rounded-lg border text-left text-xs transition-all ${btnStyle}`}
                          >
                            <span className="font-semibold mr-2">{String.fromCharCode(65 + oIdx)}.</span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {showResults && (
                      <p className="text-[11px] text-[#606875] dark:text-[#A0A7B3] pt-2 border-t border-[#EAE3D2] dark:border-[#30383D]">
                        <span className="font-semibold text-emerald-600">Explanation:</span> {mcq.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
