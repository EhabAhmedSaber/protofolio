import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PERSONAL_INFO } from '../data/portfolioData';
import { sounds } from '../utils/sound';
import { PhoneSimulator } from './PhoneSimulator';
import { GithubIcon, LinkedinIcon } from './Icons';
import {
  FileText,
  Sparkles,
  ArrowRight,
  Mail,
  CheckCircle,
  Code2,
  Terminal,
  Zap,
  Shield,
  Layers
} from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
  onExploreProjects: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onExploreProjects }) => {
  const { t, isRtl } = useLanguage();

  return (
    <section className="relative min-h-screen pt-28 pb-20 flex items-center justify-center overflow-hidden">
      {/* Dynamic Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-600/15 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 w-[28rem] h-[28rem] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Bio & Impact Pitch */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-start">
            
            {/* Circular Profile Avatar + Availability Tag */}
            <div className="flex flex-col items-center lg:items-start gap-4">
              <div className="relative group">
                <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-cyan-400 via-sky-500 to-indigo-500 opacity-60 blur-md group-hover:opacity-90 transition-opacity duration-500 animate-pulse-glow" />
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full p-[3px] bg-gradient-to-tr from-cyan-400 via-sky-500 to-indigo-500 shadow-xl shadow-cyan-500/25">
                  <div className="w-full h-full rounded-full bg-[#07090e] p-[3px]">
                    <div className="w-full h-full rounded-full overflow-hidden">
                      <img
                        src="./profile.jpg?v=2"
                        alt="Ehab Ahmed Saber"
                        className="w-full h-full object-cover object-[50%_22%] scale-[1.45] origin-[50%_26%] transition-transform duration-500 group-hover:scale-[1.52]"
                      />
                    </div>
                  </div>
                </div>
                <span
                  className="absolute bottom-1.5 right-1.5 w-5 h-5 rounded-full bg-emerald-400 border-[3px] border-[#07090e] shadow-md shadow-emerald-500/50"
                  title={t('Available for work', 'متاح للعمل')}
                />
              </div>

              {/* Live Availability Tag */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold backdrop-blur-md shadow-md shadow-cyan-950/40">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{t('Available for Senior Flutter Developer Roles & Projects', 'متاح للعمل والتوظيف كمطور فلاتر أول (Senior Flutter Developer)')}</span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.2]">
              {t("Hi, I'm ", "أهلاً، أنا ")}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400">
                {t("Ehab Ahmed", "إيهاب أحمد")}
              </span> <br />
              <span className="text-white font-extrabold text-3xl sm:text-4xl lg:text-5xl">
                {t("Senior Flutter Developer", "Senior Flutter Developer")}
              </span>
            </h1>

            {/* Sub-tagline */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
              {t(
                "Passionate Senior Flutter Developer building high-performance, modern cross-platform mobile apps for Android & iOS using Clean Architecture, MVVM, and versatile State Management (BLoC, Provider, Riverpod, GetX).",
                "مطور تطبيقات فلاتر أول (Senior Flutter Developer) متخصص في بناء وتطوير تطبيقات أندرويد و iOS حديثة وعالية الأداء، بمعمارية Clean Architecture ونمط MVVM ومختلف حلول إدارة الحالة (BLoC, Provider, Riverpod, GetX)."
              )}
            </p>

            {/* Key Engineering Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
              {[
                { label: 'MVVM & Clean Architecture', icon: <Layers size={13} className="text-cyan-400" /> },
                { label: 'BLoC • Provider • Riverpod • GetX', icon: <Zap size={13} className="text-amber-400" /> },
                { label: 'Offline-First & Local Storage', icon: <Shield size={13} className="text-emerald-400" /> },
                { label: 'REST APIs & Firebase', icon: <Code2 size={13} className="text-indigo-400" /> }
              ].map((badge, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900/60 border border-white/10 text-xs font-medium text-slate-300"
                >
                  {badge.icon}
                  <span>{badge.label}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-4">
              <button
                onClick={() => {
                  sounds.playPop();
                  onOpenResume();
                }}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-cyan-600/30 hover:shadow-cyan-500/50 transition-all duration-300 transform active:scale-95"
              >
                <FileText size={18} />
                <span>{t('Explore Interactive CV / Resume', 'عرض السيرة الذاتية التفاعلية')}</span>
              </button>

              <button
                onClick={() => {
                  sounds.playClick();
                  onExploreProjects();
                }}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white border border-white/15 hover:border-cyan-500/40 font-semibold text-sm transition-all duration-300"
              >
                <span>{t('View Production Apps', 'استكشاف المشاريع والتطبيقات')}</span>
                <ArrowRight size={16} className={`transition-transform group-hover:translate-x-1 ${isRtl ? 'rotate-180' : ''}`} />
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sounds.playClick()}
                  aria-label="GitHub Profile"
                  title="GitHub"
                  className="p-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 border border-white/15 hover:border-cyan-500/40 transition-all duration-300"
                >
                  <GithubIcon size={18} />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => sounds.playClick()}
                  aria-label="LinkedIn Profile"
                  title="LinkedIn"
                  className="p-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 border border-white/15 hover:border-cyan-500/40 transition-all duration-300"
                >
                  <LinkedinIcon size={18} />
                </a>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/10 text-left">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 font-mono">
                  {PERSONAL_INFO.completedProjects}
                </div>
                <div className="text-xs text-slate-400 font-medium">{t('Git Repos & Apps', 'مستودعات وتطبيقات')}</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 font-mono">
                  {PERSONAL_INFO.framerateScore}
                </div>
                <div className="text-xs text-slate-400 font-medium">{t('Fluid Frame Rate', 'نعومة العرض')}</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400 font-mono">
                  {PERSONAL_INFO.cleanCodeScore}
                </div>
                <div className="text-xs text-slate-400 font-medium">{t('Clean Arch Rigor', 'التزام Clean Arch')}</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400 font-mono">
                  {PERSONAL_INFO.yearsExperience}
                </div>
                <div className="text-xs text-slate-400 font-medium">{t('Years Fluttering', 'سنوات من الخبرة')}</div>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Phone Simulator */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="w-full">
              <div className="text-center mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-[11px] font-mono">
                  <Sparkles size={12} className="animate-spin" />
                  {t('Live Interactive Device Preview • Click to Test!', 'محاكي تفاعلي حي • اضغط وجرّب الأنظمة!')}
                </span>
              </div>
              <PhoneSimulator />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
