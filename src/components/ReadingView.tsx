import React, { useState } from 'react';
import { SAMPLE_PASSAGES } from '../data/curriculumData';
import { FileText, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

export const ReadingView: React.FC = () => {
  const [selectedPassageId, setSelectedPassageId] = useState(SAMPLE_PASSAGES[0].id);
  const [answers, setAnswers] = useState<{ [qId: number]: number }>({});
  const [submitted, setSubmitted] = useState(false);

  const currentPassage = SAMPLE_PASSAGES.find(p => p.id === selectedPassageId) || SAMPLE_PASSAGES[0];

  const handleSelectOption = (qId: number, optIdx: number) => {
    setAnswers(prev => ({ ...prev, [qId]: optIdx }));
  };

  const calculateScore = () => {
    let score = 0;
    currentPassage.questions.forEach(q => {
      if (answers[q.id] === q.correctIndex) score++;
    });
    return score;
  };

  return (
    <div className="space-y-8 py-6">
      <div>
        <h1 className="text-2xl font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">
          Reading Comprehension Studio
        </h1>
        <p className="text-xs text-[#707885] dark:text-[#A0A7B3]">
          Discursive and Case-Based Factual Passages with Inference Questions & Vocabulary Analysis
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Passage Selector */}
        <div className="space-y-4">
          <h3 className="text-xs font-semibold text-[#707885] dark:text-[#A0A7B3] uppercase tracking-wider">
            Practice Passages
          </h3>
          <div className="space-y-2">
            {SAMPLE_PASSAGES.map(p => (
              <div
                key={p.id}
                onClick={() => { setSelectedPassageId(p.id); setAnswers({}); setSubmitted(false); }}
                className={`p-4 rounded-xl cursor-pointer transition-all border ${selectedPassageId === p.id ? 'bg-[#294D82] text-white border-[#294D82]' : 'bg-[#FFFDF8] dark:bg-[#252A2D] border-[#D9D0BE] dark:border-[#30383D] text-[#252B35] dark:text-[#EFECE6]'}`}
              >
                <div className="text-[10px] opacity-80 uppercase tracking-wide mb-1">{p.type} Passages</div>
                <h4 className="font-serif-literary font-bold text-sm line-clamp-1">{p.title}</h4>
                <p className="text-xs opacity-80 mt-1">Source: {p.source}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Passage Reading & Questions Panel */}
        <div className="lg:col-span-2 space-y-8 bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] rounded-2xl p-6 md:p-8 shadow-sm">
          <div>
            <div className="text-xs font-semibold text-[#294D82] dark:text-[#91ADD5] uppercase tracking-wider mb-1">
              {currentPassage.type.toUpperCase()} PASSAGE
            </div>
            <h2 className="text-xl md:text-2xl font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">
              {currentPassage.title}
            </h2>
            <p className="text-xs text-[#707885] mt-1">Source: {currentPassage.source}</p>
          </div>

          {/* Passage Text */}
          <div className="p-6 rounded-xl bg-[#F5F1E8] dark:bg-[#1C2024] border border-[#D9D0BE] dark:border-[#30383D] space-y-4">
            {currentPassage.passage.split('\n\n').map((para, idx) => (
              <p key={idx} className="text-sm font-serif-body text-[#353D4A] dark:text-[#D0D7E2] leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          {/* Questions */}
          <div className="space-y-6 pt-6 border-t border-[#EAE3D2] dark:border-[#30383D]">
            <div className="flex items-center justify-between">
              <h3 className="font-serif-literary font-bold text-base text-[#252B35] dark:text-[#EFECE6]">
                Comprehension Questions ({currentPassage.questions.length} Items)
              </h3>
              <button
                onClick={() => setSubmitted(true)}
                className="px-4 py-2 rounded-xl bg-[#294D82] text-white text-xs font-semibold hover:bg-[#1F3A63] transition-colors"
              >
                Submit Answers
              </button>
            </div>

            {submitted && (
              <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-xs text-blue-900 dark:text-blue-200 font-medium">
                Your Score: {calculateScore()} / {currentPassage.questions.length} correct. Review explanations below.
              </div>
            )}

            <div className="space-y-6">
              {currentPassage.questions.map((q, qIdx) => {
                const userAns = answers[q.id];
                const isCorrect = userAns === q.correctIndex;
                return (
                  <div key={q.id} className="p-5 rounded-xl bg-[#F5F1E8]/70 dark:bg-[#1C2024]/70 border border-[#D9D0BE] dark:border-[#30383D] space-y-3">
                    <p className="text-xs font-semibold text-[#252B35] dark:text-[#EFECE6]">
                      Q{qIdx+1}. {q.question}
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isChosen = userAns === oIdx;
                        let btnClass = "bg-white dark:bg-[#252A2D] border-[#D9D0BE] dark:border-[#30383D] text-[#4A5260] dark:text-[#B0B7C3]";
                        if (isChosen) {
                          btnClass = "bg-[#294D82]/10 border-[#294D82] text-[#294D82] font-semibold dark:text-[#91ADD5]";
                        }
                        if (submitted) {
                          if (oIdx === q.correctIndex) {
                            btnClass = "bg-emerald-500/10 border-emerald-500 text-emerald-700 dark:text-emerald-300 font-semibold";
                          } else if (isChosen && !isCorrect) {
                            btnClass = "bg-red-500/10 border-red-500 text-red-700 dark:text-red-300";
                          }
                        }
                        return (
                          <button
                            key={oIdx}
                            onClick={() => handleSelectOption(q.id, oIdx)}
                            className={`p-3 rounded-lg border text-left text-xs transition-all ${btnClass}`}
                          >
                            <span className="font-semibold mr-2">{String.fromCharCode(65 + oIdx)}.</span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {submitted && (
                      <p className="text-[11px] text-[#606875] dark:text-[#A0A7B3] pt-2 border-t border-[#EAE3D2] dark:border-[#30383D]">
                        <span className="font-semibold text-emerald-600">Explanation:</span> {q.explanation}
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
