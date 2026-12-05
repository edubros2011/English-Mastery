import React from 'react';
import { NavigationTab } from '../types';

interface FooterProps {
  setTab: (tab: NavigationTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ setTab }) => {
  return (
    <footer className="mt-20 border-t border-[#D9D0BE] dark:border-[#2D3338] bg-[#EFECE6]/50 dark:bg-[#16191D] py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded bg-[#874C50] text-white flex items-center justify-center font-serif-literary font-bold text-xs">
              184
            </div>
            <span className="font-serif-literary font-bold text-lg text-[#252B35] dark:text-[#EFECE6]">
              CBSE English 184
            </span>
          </div>
          <p className="text-xs text-[#606875] dark:text-[#A0A7B3] leading-relaxed">
            The premier CBSE Class 10 English Language and Literature (184) study studio for the 2026–27 academic session and 2027 board examinations.
          </p>
        </div>

        <div>
          <h4 className="font-serif-literary font-semibold text-sm text-[#252B35] dark:text-[#EFECE6] mb-3">
            Literature Curriculum
          </h4>
          <ul className="space-y-2 text-xs text-[#606875] dark:text-[#A0A7B3]">
            <li><button onClick={() => setTab('prose')} className="hover:text-[#874C50]">First Flight — Prose</button></li>
            <li><button onClick={() => setTab('poetry')} className="hover:text-[#874C50]">First Flight — Poetry</button></li>
            <li><button onClick={() => setTab('supp')} className="hover:text-[#874C50]">Footprints Without Feet</button></li>
            <li><button onClick={() => setTab('questions')} className="hover:text-[#874C50]">Searchable Question Bank</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif-literary font-semibold text-sm text-[#252B35] dark:text-[#EFECE6] mb-3">
            Skills & Practice
          </h4>
          <ul className="space-y-2 text-xs text-[#606875] dark:text-[#A0A7B3]">
            <li><button onClick={() => setTab('reading')} className="hover:text-[#874C50]">Reading Comprehension</button></li>
            <li><button onClick={() => setTab('grammar')} className="hover:text-[#874C50]">Grammar Masterclass</button></li>
            <li><button onClick={() => setTab('writing')} className="hover:text-[#874C50]">Creative Writing Skills</button></li>
            <li><button onClick={() => setTab('pyq')} className="hover:text-[#874C50]">Previous 10-Year PYQ Trends</button></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif-literary font-semibold text-sm text-[#252B35] dark:text-[#EFECE6] mb-3">
            Board Preparation
          </h4>
          <ul className="space-y-2 text-xs text-[#606875] dark:text-[#A0A7B3]">
            <li><button onClick={() => setTab('mock')} className="hover:text-[#874C50]">Paper 1: Foundation Practice</button></li>
            <li><button onClick={() => setTab('mock')} className="hover:text-[#874C50]">Paper 2: Competency Practice</button></li>
            <li><button onClick={() => setTab('mock')} className="hover:text-[#874C50]">Paper 3: Board Simulation 2027</button></li>
            <li><button onClick={() => setTab('progress')} className="hover:text-[#874C50]">Student Progress Tracker</button></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-[#D9D0BE] dark:border-[#2D3338] flex flex-col sm:flex-row items-center justify-between text-xs text-[#707885] dark:text-[#9097A3]">
        <p>© 2027 CBSE English 184 Academic Publishing & Educational Studio. All rights reserved.</p>
        <p className="mt-2 sm:mt-0">CBSE Subject Code 184 • NCERT Aligned Curriculum</p>
      </div>
    </footer>
  );
};
