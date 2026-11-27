import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { sounds } from '../utils/sound';
import {
  Cpu,
  Smartphone,
  Layers,
  Database,
  Activity,
  CheckCircle2,
  Sparkles,
  Zap
} from 'lucide-react';

export const Skills: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smartphone': return <Smartphone className="text-cyan-400" size={18} />;
      case 'Layers': return <Layers className="text-purple-400" size={18} />;
      case 'Cpu': return <Cpu className="text-amber-400" size={18} />;
      case 'Database': return <Database className="text-emerald-400" size={18} />;
      case 'Activity': return <Activity className="text-rose-400" size={18} />;
      default: return <Zap className="text-cyan-400" size={18} />;
    }
  };

  const currentCategory = SKILL_CATEGORIES[activeTab];

  return (
    <section id="skills" className="py-24 relative bg-[#07090e]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
            <Zap size={14} />
            <span>{t('Core Competencies', 'المهارات التقنية والخبرات')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t('Production-Proven Technical Mastery', 'إتقان تقني شامل ومثبت في بيئات الإنتاج')}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {t(
              'A granular matrix of frameworks, architectures, testing frameworks, and databases applied in real-world mobile applications.',
              'مصفوفة تفصيلية للأطر المعمارية، وإدارة الحالة، واختبارات البرمجيات، والتقنيات السحابية المطبقة عملياً.'
            )}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => {
                sounds.playClick();
                setActiveTab(idx);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                activeTab === idx
                  ? 'bg-slate-900 border-cyan-400 text-white shadow-lg shadow-cyan-950/50 ring-1 ring-cyan-400'
                  : 'bg-slate-900/40 text-slate-400 border-white/5 hover:border-white/20 hover:text-white'
              }`}
            >
              {getCategoryIcon(cat.icon)}
              <span>{t(cat.title, cat.titleAr)}</span>
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentCategory.skills.map((skill, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl bg-[#0c101d] border transition-all duration-300 hover:border-cyan-500/40 shadow-lg space-y-3 ${
                skill.highlight ? 'border-cyan-500/30 ring-1 ring-cyan-500/20' : 'border-white/10'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-white text-base">{skill.name}</h4>
                  {skill.highlight && (
                    <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px] font-mono font-bold">
                      Top Mastery
                    </span>
                  )}
                </div>
                <span className="font-mono text-xs font-bold text-cyan-400">
                  {skill.level}%
                </span>
              </div>

              {/* Progress Bar with neon gradient */}
              <div className="w-full bg-slate-800/80 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-400 h-full rounded-full transition-all duration-1000"
                  style={{ width: `${skill.level}%` }}
                />
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">
                {t(skill.description, skill.descriptionAr)}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Tech Badges Carousel/Row */}
        <div className="mt-14 p-6 rounded-3xl bg-slate-900/40 border border-white/5 flex flex-wrap items-center justify-around gap-6 text-slate-400 text-xs font-mono">
          <div className="flex items-center gap-2 text-cyan-300">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>Dart 3.x Records & Isolates</span>
          </div>
          <div className="flex items-center gap-2 text-purple-300">
            <span className="w-2 h-2 rounded-full bg-purple-400" />
            <span>flutter_bloc Unidirectional Flow</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Hive Fast Binary Local Caching</span>
          </div>
          <div className="flex items-center gap-2 text-amber-300">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>Dio Interceptor & JWT Refresh</span>
          </div>
        </div>

      </div>
    </section>
  );
};
