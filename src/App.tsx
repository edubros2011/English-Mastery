/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { NavigationTab, UserProgress } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { DashboardView } from './components/DashboardView';
import { LiteratureView } from './components/LiteratureView';
import { ReadingView } from './components/ReadingView';
import { GrammarView } from './components/GrammarView';
import { WritingView } from './components/WritingView';
import { PyqView } from './components/PyqView';
import { QuestionBankView } from './components/QuestionBankView';
import { MockExamsView } from './components/MockExamsView';
import { ProgressView } from './components/ProgressView';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavigationTab>('dashboard');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('auralit_theme') === 'dark';
  });

  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('auralit_progress');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {
      completedChapters: ['prose-1', 'poetry-1'],
      bookmarkedQuestions: ['qb-1', 'qb-3'],
      quizScores: [],
      mockScores: [
        { examId: 'paper-1', score: 68, total: 80, timeSpent: 5400, date: '2026-11-20' }
      ],
      grammarCompleted: ['tenses'],
      writingCompleted: ['formal-letter']
    };
  });

  useEffect(() => {
    localStorage.setItem('auralit_progress', JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('auralit_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('auralit_theme', 'light');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const markChapterComplete = (id: string) => {
    setProgress(prev => {
      if (prev.completedChapters.includes(id)) {
        return { ...prev, completedChapters: prev.completedChapters.filter(cId => cId !== id) };
      }
      return { ...prev, completedChapters: [...prev.completedChapters, id] };
    });
  };

  const toggleBookmark = (id: string) => {
    setProgress(prev => {
      if (prev.bookmarkedQuestions.includes(id)) {
        return { ...prev, bookmarkedQuestions: prev.bookmarkedQuestions.filter(bId => bId !== id) };
      }
      return { ...prev, bookmarkedQuestions: [...prev.bookmarkedQuestions, id] };
    });
  };

  const saveMockScore = (examId: string, score: number, total: number, timeSpent: number) => {
    setProgress(prev => ({
      ...prev,
      mockScores: [
        { examId, score, total, timeSpent, date: new Date().toISOString().split('T')[0] },
        ...prev.mockScores
      ]
    }));
  };

  const [activeLiteratureCategory, setActiveLiteratureCategory] = useState<'prose' | 'poetry' | 'supplementary'>('prose');
  const [selectedChapterId, setSelectedChapterId] = useState<string | undefined>();

  const selectChapter = (id: string) => {
    setSelectedChapterId(id);
    if (id.startsWith('prose')) setActiveLiteratureCategory('prose');
    else if (id.startsWith('poetry')) setActiveLiteratureCategory('poetry');
    else setActiveLiteratureCategory('supplementary');
  };

  return (
    <div className="min-h-screen flex flex-col literary-wallpaper text-[#252B35] dark:text-[#EFECE6] transition-colors">
      <Navbar
        currentTab={currentTab}
        setTab={setCurrentTab}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        {currentTab === 'dashboard' && (
          <DashboardView
            setTab={setCurrentTab}
            progress={progress}
            selectChapter={selectChapter}
          />
        )}

        {(currentTab === 'prose' || currentTab === 'poetry' || currentTab === 'supp') && (
          <LiteratureView
            initialChapterId={selectedChapterId}
            defaultCategory={currentTab === 'supp' ? 'supplementary' : currentTab === 'poetry' ? 'poetry' : 'prose'}
            markChapterComplete={markChapterComplete}
            completedChapters={progress.completedChapters}
          />
        )}

        {currentTab === 'reading' && <ReadingView />}
        {currentTab === 'grammar' && <GrammarView />}
        {currentTab === 'writing' && <WritingView />}
        {currentTab === 'pyq' && <PyqView />}
        {currentTab === 'questions' && (
          <QuestionBankView
            toggleBookmark={toggleBookmark}
            bookmarkedIds={progress.bookmarkedQuestions}
          />
        )}
        {currentTab === 'mock' && <MockExamsView saveMockScore={saveMockScore} />}
        {currentTab === 'progress' && <ProgressView progress={progress} />}
      </main>

      <Footer setTab={setCurrentTab} />
    </div>
  );
}
