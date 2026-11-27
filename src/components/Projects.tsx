import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types';
import { sounds } from '../utils/sound';
import { GithubIcon } from './Icons';
import {
  ExternalLink,
  Layers,
  Sparkles,
  CheckCircle2,
  X,
  Code2,
  ShieldCheck,
  GraduationCap,
  CheckSquare,
  Film,
  ShoppingBag,
  Smartphone
} from 'lucide-react';

interface ProjectsProps {
  onSelectProject?: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = () => {
  const { t, isRtl } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = [
    { id: 'All', label: t('All Projects', 'جميع المشاريع') },
    { id: 'Enterprise & Gov', label: t('Gov & Enterprise', 'حكومي وخدمي') },
    { id: 'AI & Educational', label: t('AI & E-Learning', 'تعليمي وذكاء اصطناعي') },
    { id: 'Clean Architecture', label: t('Clean Architecture', 'معمارية نظيفة') },
    { id: 'E-Commerce', label: t('E-Commerce', 'متاجر وتسوق') },
  ];

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  const getProjectIcon = (name: string) => {
    switch (name) {
      case 'ShieldCheck': return <ShieldCheck className="text-cyan-400" size={24} />;
      case 'GraduationCap': return <GraduationCap className="text-purple-400" size={24} />;
      case 'CheckSquare': return <CheckSquare className="text-emerald-400" size={24} />;
      case 'Film': return <Film className="text-rose-400" size={24} />;
      case 'ShoppingBag': return <ShoppingBag className="text-amber-400" size={24} />;
      default: return <Smartphone className="text-sky-400" size={24} />;
    }
  };

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
            <Sparkles size={14} />
            <span>{t('Production Showcase', 'معرض المشاريع والإنتاج')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t('Masterpiece Mobile Applications', 'تطبيقات الجوال الرائدة والتجارب الحقيقية')}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {t(
              'Engineered with Flutter, Clean Architecture, responsive UI, offline caching with Hive, and robust automated testing.',
              'مبنية بإطار عمل Flutter، معمارية Clean Architecture، كاش محلي مع Hive، واختبارات آلية تضمن استقرار 100%.'
            )}
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  sounds.playClick();
                  setSelectedCategory(cat.id);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white border-cyan-400 shadow-lg shadow-cyan-600/30'
                    : 'bg-slate-900/60 text-slate-400 border-white/5 hover:border-white/20 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group relative bg-[#0c101d] rounded-3xl border border-white/10 hover:border-cyan-500/40 transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1.5 shadow-xl hover:shadow-2xl hover:shadow-cyan-950/40"
            >
              {/* Card Header Gradient Banner */}
              <div className={`h-3 bg-gradient-to-r ${project.gradient}`} />

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                {/* Top Details */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-2xl bg-slate-900 border border-white/10 group-hover:scale-110 transition-transform">
                      {getProjectIcon(project.iconName)}
                    </div>
                    {project.featured && (
                      <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px] font-bold uppercase tracking-wider">
                        Featured App
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {t(project.title, project.titleAr)}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3">
                    {t(project.shortDesc, project.shortDescAr)}
                  </p>
                </div>

                {/* Key Metrics Chips */}
                <div className="grid grid-cols-3 gap-2 py-2 px-3 rounded-xl bg-slate-900/70 border border-white/5 text-center">
                  {project.metrics.map((m, idx) => (
                    <div key={idx}>
                      <div className="text-xs font-mono font-bold text-cyan-300">{m.value}</div>
                      <div className="text-[9px] text-slate-400 truncate">{t(m.label, m.labelAr)}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 4).map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-900 text-slate-300 border border-white/5 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Card Action Buttons */}
                <div className="pt-2 flex items-center justify-between border-t border-white/5">
                  <button
                    onClick={() => {
                      sounds.playPop();
                      setActiveModalProject(project);
                    }}
                    className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 group/btn"
                  >
                    <span>{t('Deep Dive & Features', 'تفاصيل وميزات المشروع')}</span>
                    <span className="transform group-hover/btn:translate-x-1 transition-transform">→</span>
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => sounds.playClick()}
                    className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/10 transition-colors"
                    title="View GitHub Repository"
                  >
                    <GithubIcon size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Project Deep Dive Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-2xl bg-[#0c101d] rounded-3xl border border-cyan-500/30 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            
            {/* Modal Header */}
            <div className={`p-6 bg-gradient-to-r ${activeModalProject.gradient} text-white relative`}>
              <button
                onClick={() => {
                  sounds.playClick();
                  setActiveModalProject(null);
                }}
                className="absolute top-5 right-5 p-2 rounded-full bg-black/40 hover:bg-black/70 text-white transition-colors"
              >
                <X size={18} />
              </button>
              <div className="inline-block px-2.5 py-1 rounded-lg bg-black/30 backdrop-blur-md text-[11px] font-mono mb-2">
                {activeModalProject.category}
              </div>
              <h3 className="text-2xl font-black">
                {t(activeModalProject.title, activeModalProject.titleAr)}
              </h3>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-slate-300">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-1.5 font-mono">
                  {t('Overview & Engineering Impact', 'نظرة عامة والأثر الهندسي')}
                </h4>
                <p className="text-sm leading-relaxed text-slate-300">
                  {t(activeModalProject.fullDesc, activeModalProject.fullDescAr)}
                </p>
              </div>

              {/* Key Features Bullet Points */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2 font-mono">
                  {t('Core Capabilities & Highlights', 'أبرز القدرات والميزات التقنية')}
                </h4>
                <ul className="space-y-2">
                  {(t(
                    activeModalProject.features.join('|||'),
                    activeModalProject.featuresAr.join('|||')
                  ).split('|||')).map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <CheckCircle2 size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Full Tags */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 mb-2 font-mono">
                  {t('Technology Stack', 'حزمة التقنيات المستخدمة')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-xl bg-slate-900 border border-white/10 text-xs font-mono text-cyan-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-slate-900/80 border-t border-white/10 flex items-center justify-between">
              <a
                href={activeModalProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold text-xs shadow-md transition-all"
              >
                <GithubIcon size={16} />
                <span>{t('View Source on GitHub', 'مشاهدة الكود على GitHub')}</span>
              </a>

              <button
                onClick={() => setActiveModalProject(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
              >
                {t('Close', 'إغلاق')}
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
