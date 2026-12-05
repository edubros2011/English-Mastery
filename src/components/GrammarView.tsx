import React, { useState } from 'react';
import { GRAMMAR_TOPICS } from '../data/curriculumData';
import { BookText, CheckCircle2, AlertCircle } from 'lucide-react';

export const GrammarView: React.FC = () => {
  const [selectedTopicId, setSelectedTopicId] = useState(GRAMMAR_TOPICS[0].id);
  const [exerciseAnswers, setExerciseAnswers] = useState<{ [exId: number]: string }>({});
  const [checked, setChecked] = useState(false);

  const currentTopic = GRAMMAR_TOPICS.find(t => t.id === selectedTopicId) || GRAMMAR_TOPICS[0];

  const handleAnswerChange = (exId: number, val: string) => {
    setExerciseAnswers(prev => ({ ...prev, [exId]: val }));
  };

  return (
    <div className="space-y-8 py-6">
      <div>
        <h1 className="text-2xl font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">
          Grammar Masterclass Studio
        </h1>
        <p className="text-xs text-[#707885] dark:text-[#A0A7B3]">
          CBSE Class 10 Prescribed Topics: Tenses, Modals, Subject-Verb Concord, Determiners, and Reported Speech
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Topic List */}
        <div className="space-y-4">
          <h3 className="text-xs font-semibold text-[#707885] dark:text-[#A0A7B3] uppercase tracking-wider">
            Grammar Topics
          </h3>
          <div className="space-y-2">
            {GRAMMAR_TOPICS.map(topic => (
              <button
                key={topic.id}
                onClick={() => { setSelectedTopicId(topic.id); setExerciseAnswers({}); setChecked(false); }}
                className={`w-full text-left p-4 rounded-xl transition-all border ${selectedTopicId === topic.id ? 'bg-[#47776B] text-white border-[#47776B] shadow-sm' : 'bg-[#FFFDF8] dark:bg-[#252A2D] border-[#D9D0BE] dark:border-[#30383D] text-[#252B35] dark:text-[#EFECE6]'}`}
              >
                <h4 className="font-serif-literary font-bold text-sm">{topic.title}</h4>
                <p className="text-xs opacity-80 line-clamp-1 mt-1">{topic.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Topic Content & Exercises */}
        <div className="lg:col-span-3 space-y-8 bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] rounded-2xl p-6 md:p-8 shadow-sm">
          <div>
            <div className="text-xs font-semibold text-[#47776B] uppercase tracking-wider mb-1">
              CBSE SYLLABUS TOPIC
            </div>
            <h2 className="text-2xl font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">
              {currentTopic.title}
            </h2>
            <p className="text-xs text-[#707885] mt-1">{currentTopic.description}</p>
          </div>

          {/* Concept Explanation */}
          <div className="p-5 rounded-xl bg-[#F5F1E8] dark:bg-[#1C2024] border border-[#D9D0BE] dark:border-[#30383D] space-y-2">
            <h4 className="font-serif-literary font-bold text-sm text-[#252B35] dark:text-[#EFECE6]">Concept Summary</h4>
            <p className="text-xs font-serif-body text-[#4A5260] dark:text-[#B0B7C3] leading-relaxed">
              {currentTopic.concept}
            </p>
          </div>

          {/* Rules */}
          <div className="space-y-3">
            <h4 className="font-serif-literary font-bold text-sm text-[#252B35] dark:text-[#EFECE6]">Core Rules & Guidelines</h4>
            <ul className="space-y-2">
              {currentTopic.rules.map((rule, idx) => (
                <li key={idx} className="text-xs p-3 rounded-xl bg-[#F5F1E8]/50 dark:bg-[#1C2024]/50 text-[#4A5260] dark:text-[#B0B7C3] flex items-start gap-2">
                  <span className="w-4 h-4 rounded-full bg-[#47776B]/10 text-[#47776B] flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">{idx+1}</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Examples */}
          <div className="space-y-3">
            <h4 className="font-serif-literary font-bold text-sm text-[#252B35] dark:text-[#EFECE6]">Examples & Corrections</h4>
            <div className="space-y-3">
              {currentTopic.examples.map((ex, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-[#F5F1E8] dark:bg-[#1C2024] border border-[#D9D0BE] dark:border-[#30383D] space-y-2">
                  {ex.incorrect && (
                    <p className="text-xs text-red-600 dark:text-red-400 line-through">Incorrect: {ex.incorrect}</p>
                  )}
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Correct: {ex.correct}</p>
                  <p className="text-[11px] text-[#707885]">Explanation: {ex.explanation}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Exercises */}
          <div className="space-y-6 pt-6 border-t border-[#EAE3D2] dark:border-[#30383D]">
            <div className="flex items-center justify-between">
              <h4 className="font-serif-literary font-bold text-base text-[#252B35] dark:text-[#EFECE6]">
                Practice Exercise
              </h4>
              <button
                onClick={() => setChecked(true)}
                className="px-4 py-2 rounded-xl bg-[#47776B] text-white text-xs font-semibold hover:bg-[#395F55] transition-colors"
              >
                Verify Answers
              </button>
            </div>

            <div className="space-y-6">
              {currentTopic.exercises.map((ex) => {
                const userAns = exerciseAnswers[ex.id] || '';
                const isCorrect = userAns.trim().toLowerCase() === ex.correctAnswer.trim().toLowerCase();
                return (
                  <div key={ex.id} className="p-5 rounded-xl bg-[#F5F1E8]/70 dark:bg-[#1C2024]/70 border border-[#D9D0BE] dark:border-[#30383D] space-y-3">
                    <p className="text-xs font-semibold text-[#252B35] dark:text-[#EFECE6]">
                      Q{ex.id}. {ex.question}
                    </p>
                    <input
                      type="text"
                      value={userAns}
                      onChange={(e) => handleAnswerChange(ex.id, e.target.value)}
                      placeholder="Type your answer here..."
                      className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] text-xs text-[#252B35] dark:text-[#EFECE6] focus:outline-none focus:border-[#47776B]"
                    />
                    {checked && (
                      <div className={`text-xs p-3 rounded-lg flex items-center gap-2 ${isCorrect ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300' : 'bg-red-500/10 text-red-700 dark:text-red-300'}`}>
                        {isCorrect ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
                        <div>
                          <p className="font-semibold">{isCorrect ? 'Correct!' : `Expected: ${ex.correctAnswer}`}</p>
                          <p className="text-[11px] opacity-90 mt-0.5">{ex.explanation}</p>
                        </div>
                      </div>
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
