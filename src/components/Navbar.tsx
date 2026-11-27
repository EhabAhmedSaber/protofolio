import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme, ColorTheme } from '../context/ThemeContext';
import { sounds } from '../utils/sound';
import {
  Layers,
  FileText,
  Volume2,
  VolumeX,
  Languages,
  Menu,
  X,
  Terminal,
  Send,
  Sparkles,
  Palette
} from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
  onToggleTerminal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onToggleTerminal }) => {
  const { lang, setLang, t, isRtl } = useLanguage();
  const { theme, setTheme, themeConfig } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(sounds.enabled);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cycleTheme = () => {
    sounds.playPop();
    const order: ColorTheme[] = ['cyber', 'emerald', 'sunset'];
    const nextIdx = (order.indexOf(theme) + 1) % order.length;
    setTheme(order[nextIdx]);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const next = !soundEnabled;
    sounds.enabled = next;
    setSoundEnabled(next);
    if (next) sounds.playPop();
  };

  const navLinks = [
    { href: '#projects', label: t('Projects', 'المشاريع') },
    { href: '#architecture', label: t('Architecture', 'الهندسة المعمارية') },
    { href: '#skills', label: t('Skills', 'المهارات') },
    { href: '#experience', label: t('Experience', 'الخبرات') },
    { href: '#contact', label: t('Contact', 'تواصل معي') },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-[#07090e]/85 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/40'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          onClick={() => sounds.playClick()}
          className="flex items-center gap-2 group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center p-[2px] shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-300">
            <div className="w-full h-full bg-[#0a0d14] rounded-[10px] flex items-center justify-center">
              <span className="font-mono font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 text-lg">
                &lt;E/&gt;
              </span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-white text-base tracking-tight group-hover:text-cyan-400 transition-colors">
              {t('Ehab Ahmed', 'إيهاب أحمد')}
            </span>
            <span className="text-[10px] font-mono text-cyan-400 font-semibold tracking-wider uppercase">
              Flutter Engineer
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 px-3 py-1.5 rounded-full bg-slate-900/60 border border-white/10 backdrop-blur-md">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => sounds.playClick()}
              className="px-3.5 py-1.5 text-xs lg:text-sm font-medium text-slate-300 hover:text-cyan-400 hover:bg-white/5 rounded-full transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Action Icons & Buttons */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Color Theme Switcher */}
          <button
            onClick={cycleTheme}
            aria-label="Toggle Color Theme"
            title={`Switch Theme (Current: ${themeConfig.name})`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/60 hover:bg-slate-700/60 text-slate-300 hover:text-white border border-white/10 transition-colors"
          >
            <Palette size={15} style={{ color: themeConfig.accentColor }} />
            <span className="text-xs font-mono font-bold" style={{ color: themeConfig.accentColor }}>
              {t(themeConfig.name, themeConfig.nameAr)}
            </span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            aria-label="Toggle Sound"
            title={soundEnabled ? 'Mute Sound Effects' : 'Enable Sound Effects'}
            className="p-2 rounded-xl bg-slate-800/60 hover:bg-slate-700/60 text-slate-300 hover:text-cyan-400 border border-white/10 transition-colors"
          >
            {soundEnabled ? <Volume2 size={17} /> : <VolumeX size={17} />}
          </button>

          {/* Terminal Launcher */}
          <button
            onClick={() => {
              sounds.playPop();
              onToggleTerminal();
            }}
            title="Open Interactive Terminal"
            className="p-2 rounded-xl bg-slate-800/60 hover:bg-slate-700/60 text-slate-300 hover:text-cyan-400 border border-white/10 transition-colors"
          >
            <Terminal size={17} />
          </button>

          {/* Language Toggle */}
          <button
            onClick={() => {
              sounds.playClick();
              setLang(lang === 'en' ? 'ar' : 'en');
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-800/60 hover:bg-slate-700/60 text-slate-300 hover:text-cyan-400 border border-white/10 transition-colors"
          >
            <Languages size={15} />
            <span>{lang === 'en' ? 'العربية' : 'English'}</span>
          </button>

          {/* Interactive CV Button */}
          <button
            onClick={() => {
              sounds.playPop();
              onOpenResume();
            }}
            className="flex items-center gap-2 px-4 py-2 text-xs lg:text-sm font-semibold rounded-xl bg-gradient-to-r from-blue-600 via-cyan-600 to-sky-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-lg shadow-cyan-600/25 hover:shadow-cyan-500/40 transition-all duration-300 transform active:scale-95"
          >
            <FileText size={16} />
            <span>{t('View CV / Resume', 'استعراض السيرة الذاتية')}</span>
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={() => {
              sounds.playPop();
              onOpenResume();
            }}
            className="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-cyan-600 text-white"
          >
            {t('CV', 'السيرة')}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-slate-800/80 text-slate-200 border border-white/10"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden px-4 pt-3 pb-6 bg-[#0a0d14]/95 backdrop-blur-2xl border-b border-white/10 space-y-3 animate-fadeIn">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  sounds.playClick();
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-2 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/5 hover:text-cyan-400"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center justify-between">
            <button
              onClick={() => {
                setLang(lang === 'en' ? 'ar' : 'en');
                setMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 text-xs font-semibold px-3 py-2 rounded-lg bg-slate-800 text-slate-200"
            >
              <Languages size={15} />
              <span>{lang === 'en' ? 'عربي' : 'English'}</span>
            </button>

            <button
              onClick={toggleSound}
              className="p-2 rounded-lg bg-slate-800 text-slate-200"
            >
              {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

            <button
              onClick={() => {
                onToggleTerminal();
                setMobileMenuOpen(false);
              }}
              className="p-2 rounded-lg bg-slate-800 text-slate-200"
            >
              <Terminal size={16} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
