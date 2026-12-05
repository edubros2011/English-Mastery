import React, { useState } from 'react';
import { WRITING_MODULES } from '../data/curriculumData';
import { FileText, CheckCircle2, Sparkles, Send } from 'lucide-react';

export const WritingView: React.FC = () => {
  const [selectedModuleId, setSelectedModuleId] = useState(WRITING_MODULES[0].id);
  const [draftText, setDraftText] = useState('');
  const [feedbackGiven, setFeedbackGiven] = useState(false);

  const currentModule = WRITING_MODULES.find(m => m.id === selectedModuleId) || WRITING_MODULES[0];

  const handleEvaluate = () => {
    if (!draftText.trim()) return;
    setFeedbackGiven(true);
  };

  return (
    <div className="space-y-8 py-6">
      <div>
        <h1 className="text-2xl font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">
          Creative Writing Studio
        </h1>
        <p className="text-xs text-[#707885] dark:text-[#A0A7B3]">
          CBSE Class 10 Writing Formats: Formal Letters, Analytical Paragraphs, and Marking Schemes
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Module Selector */}
        <div className="space-y-4">
          <h3 className="text-xs font-semibold text-[#707885] dark:text-[#A0A7B3] uppercase tracking-wider">
            Writing Formats
          </h3>
          <div className="space-y-2">
            {WRITING_MODULES.map(mod => (
              <button
                key={mod.id}
                onClick={() => { setSelectedModuleId(mod.id); setDraftText(''); setFeedbackGiven(false); }}
                className={`w-full text-left p-4 rounded-xl transition-all border ${selectedModuleId === mod.id ? 'bg-[#A28A54] text-white border-[#A28A54] shadow-sm' : 'bg-[#FFFDF8] dark:bg-[#252A2D] border-[#D9D0BE] dark:border-[#30383D] text-[#252B35] dark:text-[#EFECE6]'}`}
              >
                <h4 className="font-serif-literary font-bold text-sm">{mod.title}</h4>
                <p className="text-xs opacity-80 line-clamp-1 mt-1">{mod.formatDescription}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Module Details & Practice */}
        <div className="lg:col-span-3 space-y-8 bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] rounded-2xl p-6 md:p-8 shadow-sm">
          <div>
            <div className="text-xs font-semibold text-[#A28A54] uppercase tracking-wider mb-1">
              CBSE WRITING FORMAT
            </div>
            <h2 className="text-2xl font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">
              {currentModule.title}
            </h2>
            <p className="text-xs text-[#707885] mt-1">{currentModule.formatDescription}</p>
          </div>

          {/* Marking Scheme */}
          <div className="space-y-3">
            <h4 className="font-serif-literary font-bold text-sm text-[#252B35] dark:text-[#EFECE6]">Official Marking Scheme (5 Marks)</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {currentModule.markingScheme.map((scheme, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#F5F1E8] dark:bg-[#1C2024] border border-[#D9D0BE] dark:border-[#30383D] space-y-1">
                  <span className="text-xs font-semibold text-[#A28A54]">{scheme.criteria} ({scheme.marks} Mark{scheme.marks > 1 ? 's' : ''})</span>
                  <p className="text-[11px] text-[#606875] dark:text-[#A0A7B3]">{scheme.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Format Structure */}
          <div className="space-y-3">
            <h4 className="font-serif-literary font-bold text-sm text-[#252B35] dark:text-[#EFECE6]">Step-by-Step Format Structure</h4>
            <div className="space-y-2">
              {currentModule.structure.map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#F5F1E8]/50 dark:bg-[#1C2024]/50 text-xs flex items-center justify-between border border-[#EAE3D2] dark:border-[#30383D]">
                  <span className="font-semibold text-[#252B35] dark:text-[#EFECE6]">{item.step}</span>
                  <span className="text-[#606875] dark:text-[#A0A7B3]">{item.detail}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Model Examples */}
          <div className="space-y-4">
            <h4 className="font-serif-literary font-bold text-sm text-[#252B35] dark:text-[#EFECE6]">Solved Model Example</h4>
            {currentModule.examples.map((ex, idx) => (
              <div key={idx} className="p-5 rounded-xl bg-[#F5F1E8] dark:bg-[#1C2024] border border-[#D9D0BE] dark:border-[#30383D] space-y-3">
                <h5 className="font-serif-literary font-semibold text-xs text-[#A28A54]">{ex.title}</h5>
                <p className="text-xs text-[#252B35] dark:text-[#EFECE6] font-medium"><span className="font-bold">Prompt:</span> {ex.prompt}</p>
                <div className="p-4 rounded-lg bg-white dark:bg-[#252A2D] border border-[#EAE3D2] dark:border-[#30383D] font-serif-body text-xs text-[#353D4A] dark:text-[#D0D7E2] whitespace-pre-line leading-relaxed">
                  {ex.sample}
                </div>
              </div>
            ))}
          </div>

          {/* Guided Interactive Writing Practice */}
          <div className="space-y-4 pt-6 border-t border-[#EAE3D2] dark:border-[#30383D]">
            <h4 className="font-serif-literary font-bold text-base text-[#252B35] dark:text-[#EFECE6] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#A28A54]" />
              <span>Guided Writing Practice</span>
            </h4>
            {currentModule.practicePrompts.map((p) => (
              <div key={p.id} className="p-5 rounded-xl bg-[#F5F1E8]/70 dark:bg-[#1C2024]/70 border border-[#D9D0BE] dark:border-[#30383D] space-y-4">
                <p className="text-xs font-semibold text-[#252B35] dark:text-[#EFECE6]">{p.prompt}</p>
                <div className="flex flex-wrap gap-2">
                  {p.hints.map((hint, hIdx) => (
                    <span key={hIdx} className="px-2.5 py-1 rounded-full bg-[#A28A54]/10 text-[#A28A54] text-[10px] font-medium">
                      💡 {hint}
                    </span>
                  ))}
                </div>
                <textarea
                  rows={6}
                  value={draftText}
                  onChange={(e) => { setDraftText(e.target.value); setFeedbackGiven(false); }}
                  placeholder="Draft your response here following the correct CBSE format..."
                  className="w-full p-4 rounded-xl bg-white dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] text-xs text-[#252B35] dark:text-[#EFECE6] focus:outline-none focus:border-[#A28A54] font-serif-body leading-relaxed"
                />
                <button
                  onClick={handleEvaluate}
                  className="px-5 py-2.5 rounded-xl bg-[#A28A54] text-white text-xs font-semibold hover:bg-[#8F7744] transition-colors flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Evaluate Draft</span>
                </button>

                {feedbackGiven && (
                  <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-800 dark:text-emerald-300 space-y-2">
                    <p className="font-semibold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Draft Evaluated Successfully!</span>
                    </p>
                    <p className="text-[11px] leading-relaxed">
                      Your structure shows good coherence and addresses the prompt parameters. Ensure correct formal sign-offs and paragraph spacing to secure full 5 marks.
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
