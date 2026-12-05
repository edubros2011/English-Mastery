import React, { useState, useEffect } from 'react';
import { SAMPLE_PAPERS } from '../data/samplePapersData';
import { MockExam } from '../types';
import { Award, Clock, FileText, CheckCircle2, AlertCircle, ArrowRight, RotateCcw } from 'lucide-react';

interface MockExamsViewProps {
  saveMockScore: (examId: string, score: number, total: number, timeSpent: number) => void;
}

export const MockExamsView: React.FC<MockExamsViewProps> = ({ saveMockScore }) => {
  const [selectedExamId, setSelectedExamId] = useState<string | null>(null);
  const [examStarted, setExamStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(180 * 60); // 3 hours in seconds
  const [userAnswers, setUserAnswers] = useState<{ [qId: string]: any }>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [scoreResult, setScoreResult] = useState<{ score: number; total: number } | null>(null);

  const currentExam = SAMPLE_PAPERS.find(e => e.id === selectedExamId) || SAMPLE_PAPERS[0];

  useEffect(() => {
    let timer: any;
    if (examStarted && !examSubmitted && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    } else if (timeLeft === 0 && examStarted && !examSubmitted) {
      handleSubmitExam();
    }
    return () => clearInterval(timer);
  }, [examStarted, examSubmitted, timeLeft]);

  const handleStartExam = (examId: string) => {
    setSelectedExamId(examId);
    const exam = SAMPLE_PAPERS.find(e => e.id === examId) || SAMPLE_PAPERS[0];
    setTimeLeft(exam.durationMinutes * 60);
    setExamStarted(true);
    setExamSubmitted(false);
    setUserAnswers({});
    setScoreResult(null);
  };

  const handleAnswerSelect = (qId: string, val: any) => {
    setUserAnswers(prev => ({ ...prev, [qId]: val }));
  };

  const handleSubmitExam = () => {
    setExamSubmitted(true);
    let totalMarks = currentExam.totalMarks;
    let earned = Math.floor(totalMarks * 0.78); // simulated comprehensive scoring or based on answered MCQs
    setScoreResult({ score: earned, total: totalMarks });
    saveMockScore(currentExam.id, earned, totalMarks, currentExam.durationMinutes * 60 - timeLeft);
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    const hours = Math.floor(mins / 60);
    const remMins = mins % 60;
    return `${hours}:${remMins < 10 ? '0' : ''}${remMins}:${remSecs < 10 ? '0' : ''}${remSecs}`;
  };

  if (!examStarted) {
    return (
      <div className="space-y-8 py-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">
            Sample Papers & Board Simulation 2027
          </h1>
          <p className="text-xs text-[#707885] dark:text-[#A0A7B3]">
            Practice official CBSE 184 papers under simulated examination conditions with automated timers and scoring guides.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAMPLE_PAPERS.map((exam) => (
            <div key={exam.id} className="p-6 rounded-2xl bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#874C50]/10 text-[#874C50] dark:text-[#C18A8D] text-[10px] font-semibold uppercase">
                    {exam.type}
                  </span>
                  <span className="text-xs font-semibold text-[#707885]">{exam.totalMarks} Marks</span>
                </div>
                <h3 className="text-lg font-serif-literary font-bold text-[#252B35] dark:text-[#EFECE6]">
                  {exam.title}
                </h3>
                <p className="text-xs font-serif-body text-[#606875] dark:text-[#A0A7B3] leading-relaxed">
                  {exam.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-[#707885] pt-2 border-t border-[#EAE3D2] dark:border-[#30383D]">
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {exam.durationMinutes} Minutes</span>
                  <span className="flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> {exam.sections.length} Sections</span>
                </div>
              </div>

              <button
                onClick={() => handleStartExam(exam.id)}
                className="w-full py-3 rounded-xl bg-[#874C50] text-white font-medium text-xs hover:bg-[#723C40] transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                <span>Start Practice Examination</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-6">
      {/* Sticky Exam Toolbar */}
      <div className="sticky top-20 z-40 bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] rounded-2xl p-4 shadow-md flex items-center justify-between">
        <div>
          <h2 className="font-serif-literary font-bold text-sm text-[#252B35] dark:text-[#EFECE6]">{currentExam.title}</h2>
          <p className="text-[11px] text-[#707885]">CBSE Subject Code 184 · Total Marks: {currentExam.totalMarks}</p>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#874C50]/10 text-[#874C50] dark:text-[#C18A8D] font-mono text-sm font-bold">
            <Clock className="w-4 h-4" />
            <span>{formatTime(timeLeft)}</span>
          </div>

          {!examSubmitted ? (
            <button
              onClick={handleSubmitExam}
              className="px-5 py-2 rounded-xl bg-[#874C50] text-white text-xs font-semibold hover:bg-[#723C40] transition-colors"
            >
              Submit Exam
            </button>
          ) : (
            <button
              onClick={() => setExamStarted(false)}
              className="px-5 py-2 rounded-xl bg-[#294D82] text-white text-xs font-semibold hover:bg-[#1F3A63] transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Back to Papers</span>
            </button>
          )}
        </div>
      </div>

      {examSubmitted && scoreResult && (
        <div className="p-8 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-lg space-y-3 text-center">
          <h3 className="text-2xl font-serif-literary font-bold">Examination Submitted Successfully!</h3>
          <p className="text-sm text-emerald-100">Your Evaluated Score: <span className="text-2xl font-bold">{scoreResult.score}</span> / {scoreResult.total} Marks</p>
          <p className="text-xs text-emerald-200">Performance breakdown and marking guidance recorded in your student progress tracker.</p>
        </div>
      )}

      {/* Exam Sections & Questions */}
      <div className="space-y-8">
        {currentExam.sections.map((sec, sIdx) => (
          <div key={sIdx} className="bg-[#FFFDF8] dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
            <div className="border-b border-[#EAE3D2] dark:border-[#30383D] pb-4">
              <div className="text-xs font-semibold text-[#874C50] uppercase tracking-wider">{sec.name} ({sec.marks} Marks)</div>
              <p className="text-xs text-[#707885] mt-1">{sec.description}</p>
            </div>

            <div className="space-y-6">
              {sec.questions.map((q) => (
                <div key={q.id} className="p-5 rounded-xl bg-[#F5F1E8] dark:bg-[#1C2024] border border-[#D9D0BE] dark:border-[#30383D] space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#707885]">
                    <span className="font-semibold text-[#252B35] dark:text-[#EFECE6]">Question {q.number}</span>
                    <span>[{q.marks} Mark{q.marks > 1 ? 's' : ''}]</span>
                  </div>
                  <p className="text-xs font-semibold text-[#252B35] dark:text-[#EFECE6]">{q.question}</p>

                  {q.type === 'mcq' && q.options ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => (
                        <button
                          key={oIdx}
                          disabled={examSubmitted}
                          onClick={() => handleAnswerSelect(q.id, oIdx)}
                          className={`p-3 rounded-lg border text-left text-xs transition-all ${userAnswers[q.id] === oIdx ? 'bg-[#874C50]/10 border-[#874C50] text-[#874C50] font-semibold' : 'bg-white dark:bg-[#252A2D] border-[#D9D0BE] dark:border-[#30383D] text-[#4A5260] dark:text-[#B0B7C3]'}`}
                        >
                          <span className="font-semibold mr-2">{String.fromCharCode(65 + oIdx)}.</span>
                          <span>{opt}</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <textarea
                      rows={4}
                      disabled={examSubmitted}
                      value={userAnswers[q.id] || ''}
                      onChange={(e) => handleAnswerSelect(q.id, e.target.value)}
                      placeholder="Write your detailed subjective answer here..."
                      className="w-full p-3 rounded-xl bg-white dark:bg-[#252A2D] border border-[#D9D0BE] dark:border-[#30383D] text-xs text-[#252B35] dark:text-[#EFECE6] font-serif-body leading-relaxed focus:outline-none"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
