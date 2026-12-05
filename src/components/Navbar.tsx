import React from 'react';
import { NavigationTab } from '../types';
import { BookOpen, Moon, Sun, Award, Bookmark, BarChart2 } from 'lucide-react';

interface NavbarProps {
  currentTab: NavigationTab;
  setTab: (tab: NavigationTab) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTab, setTab, darkMode, toggleDarkMode }) => {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between gap-8 px-6 py-4 bg-[#F5F1E8]/90 dark:bg-[#1C2024]/90 backdrop-blur-md border-b border-[#D9D0BE] dark:border-[#2D3338] transition-colors">
      {/* Zone 1: Single text element wordmark */}
      <div 
        onClick={() => setTab('dashboard')} 
        className="flex items-center gap-2.5 cursor-pointer group"
      >
        <div className="w-9 h-9 rounded-lg bg-[#874C50] text-[#FFFDF8] flex items-center justify-center font-serif-literary font-bold text-sm shadow-sm">
          184
        </div>
        <div>
          <span className="text-lg font-bold tracking-tight text-[#252B35] dark:text-[#EFECE6] font-serif-literary whitespace-nowrap shrink-0 group-hover:text-[#874C50] transition-colors">
            CBSE English 184
          </span>
          <span className="hidden sm:inline-block ml-2 text-xs font-medium text-[#707885] dark:text-[#9BA1AE] tracking-wide">
            Class 10 2027
          </span>
        </div>
      </div>

      {/* Zone 2: 4-5 clean single-line text navigation links */}
      <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#4A5260] dark:text-[#B0B7C3]">
        <button 
          onClick={() => setTab('dashboard')} 
          className={`hover:text-[#874C50] dark:hover:text-[#D0B477] transition-colors whitespace-nowrap shrink-0 ${currentTab === 'dashboard' ? 'text-[#874C50] dark:text-[#D0B477] font-semibold' : ''}`}
        >
          Dashboard
        </button>
        <button 
          onClick={() => setTab('prose')} 
          className={`hover:text-[#874C50] dark:hover:text-[#D0B477] transition-colors whitespace-nowrap shrink-0 ${currentTab === 'prose' ? 'text-[#874C50] dark:text-[#D0B477] font-semibold' : ''}`}
        >
          First Flight (Prose)
        </button>
        <button 
          onClick={() => setTab('poetry')} 
          className={`hover:text-[#874C50] dark:hover:text-[#D0B477] transition-colors whitespace-nowrap shrink-0 ${currentTab === 'poetry' ? 'text-[#874C50] dark:text-[#D0B477] font-semibold' : ''}`}
        >
          Poetry
        </button>
        <button 
          onClick={() => setTab('grammar')} 
          className={`hover:text-[#874C50] dark:hover:text-[#D0B477] transition-colors whitespace-nowrap shrink-0 ${currentTab === 'grammar' ? 'text-[#874C50] dark:text-[#D0B477] font-semibold' : ''}`}
        >
          Grammar Masterclass
        </button>
        <button 
          onClick={() => setTab('mock')} 
          className={`hover:text-[#874C50] dark:hover:text-[#D0B477] transition-colors whitespace-nowrap shrink-0 ${currentTab === 'mock' ? 'text-[#874C50] dark:text-[#D0B477] font-semibold' : ''}`}
        >
          Mock Exams
        </button>
      </nav>

      {/* Zone 3: 1 primary action / theme toggle */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          onClick={() => setTab('pyq')}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#294D82] dark:text-[#91ADD5] bg-[#294D82]/10 dark:bg-[#91ADD5]/10 rounded-lg hover:bg-[#294D82]/20 transition-colors"
          title="Previous 10-Year CBSE Question Analysis"
        >
          <Award className="w-3.5 h-3.5" />
          <span>PYQ Trends</span>
        </button>

        <button
          onClick={toggleDarkMode}
          aria-label="Toggle Theme"
          className="p-2 rounded-lg bg-[#EAE3D2] dark:bg-[#2D3338] text-[#252B35] dark:text-[#EFECE6] hover:bg-[#D9D0BE] dark:hover:bg-[#394148] transition-colors"
        >
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <button
          onClick={() => setTab('mock')}
          className="px-4 py-2 text-xs font-semibold text-white bg-[#874C50] rounded-lg hover:bg-[#723C40] transition-colors whitespace-nowrap shrink-0 shadow-sm"
        >
          Start Board Test
        </button>
      </div>
    </header>
  );
};
