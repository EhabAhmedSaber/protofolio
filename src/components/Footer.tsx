import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PERSONAL_INFO } from '../data/portfolioData';
import { sounds } from '../utils/sound';
import { GithubIcon, LinkedinIcon } from './Icons';
import { Heart, ArrowUp, Terminal, Sparkles } from 'lucide-react';

interface FooterProps {
  onToggleTerminal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onToggleTerminal }) => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    sounds.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-white/10 bg-[#07090e] text-slate-400 text-xs relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Brand & Copy */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center text-white font-mono font-bold text-xs">
            &lt;E/&gt;
          </div>
          <div>
            <div className="text-white font-bold text-sm">
              {t(PERSONAL_INFO.name, PERSONAL_INFO.nameAr)}
            </div>
            <div className="text-[11px] text-slate-500">
              © {new Date().getFullYear()} • Crafted with Flutter Clean Arch Passion & React 60 FPS UX
            </div>
          </div>
        </div>

        {/* Quick Links & Utilities */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              sounds.playPop();
              onToggleTerminal();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 hover:text-cyan-400 transition-colors"
          >
            <Terminal size={14} />
            <span className="font-mono text-[11px]">CLI Shell</span>
          </button>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-slate-900 border border-white/10 hover:text-white transition-colors"
            title="GitHub"
          >
            <GithubIcon size={15} />
          </a>

          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-slate-900 border border-white/10 hover:text-white transition-colors"
            title="LinkedIn"
          >
            <LinkedinIcon size={15} />
          </a>

          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg bg-slate-900 border border-white/10 hover:text-cyan-400 transition-colors"
            title="Back to Top"
          >
            <ArrowUp size={15} />
          </button>
        </div>

      </div>
    </footer>
  );
};
