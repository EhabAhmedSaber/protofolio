import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { EXPERIENCE_DATA, EDUCATION_DATA } from '../data/portfolioData';
import { Briefcase, GraduationCap, CheckCircle2, Calendar, MapPin, Award } from 'lucide-react';

export const ExperienceTimeline: React.FC = () => {
  const { t, isRtl } = useLanguage();

  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
            <Briefcase size={14} />
            <span>{t('Career Milestones', 'المسيرة المهنية والتعليم')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t('Professional Journey & Proven Track Record', 'سجل الإنجازات المهنية والمسار الأكاديمي')}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {t(
              'A consistent history of engineering resilient mobile architectures, leading mission-critical features, and delivering under rigorous quality benchmarks.',
              'مسيرة متواصلة في بناء تطبيقات قوية وعالية الأداء، وإدارة ميزات معقدة بجودة وكفاءة هندسية عالية.'
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Work Experience (Left 8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-cyan-600/20 text-cyan-400 border border-cyan-500/30">
                <Briefcase size={18} />
              </div>
              <span>{t('Work Experience', 'الخبرات العملية')}</span>
            </h3>

            <div className="relative border-l-2 border-white/10 ml-4 pl-6 space-y-10">
              {EXPERIENCE_DATA.map((exp, idx) => (
                <div key={idx} className="relative group">
                  {/* Glowing Node on Timeline */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-cyan-500 border-4 border-[#07090e] group-hover:scale-125 transition-transform shadow-md shadow-cyan-500/50" />

                  <div className="p-6 rounded-2xl bg-[#0c101d] border border-white/10 hover:border-cyan-500/30 transition-all space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                          {t(exp.role, exp.roleAr)}
                        </h4>
                        <div className="text-sm font-semibold text-cyan-300">
                          {t(exp.company, exp.companyAr)}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
                        <span className="flex items-center gap-1 bg-slate-900 px-2.5 py-1 rounded-lg border border-white/5">
                          <Calendar size={12} className="text-cyan-400" />
                          <span>{t(exp.period, exp.periodAr)}</span>
                        </span>
                        <span className="flex items-center gap-1 bg-slate-900 px-2.5 py-1 rounded-lg border border-white/5">
                          <MapPin size={12} className="text-indigo-400" />
                          <span>{t(exp.location, exp.locationAr)}</span>
                        </span>
                      </div>
                    </div>

                    {/* Bullet Points */}
                    <ul className="space-y-2">
                      {(t(exp.bullets.join('|||'), exp.bulletsAr.join('|||')).split('|||')).map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                          <CheckCircle2 size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technologies Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                      {exp.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-0.5 rounded-lg bg-slate-900 border border-white/5 text-[11px] font-mono text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Qualifications (Right 4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
                <GraduationCap size={18} />
              </div>
              <span>{t('Education & Honors', 'التعليم الأكاديمي')}</span>
            </h3>

            <div className="p-6 rounded-2xl bg-[#0c101d] border border-purple-500/30 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 font-mono text-[11px]">
                  {t(EDUCATION_DATA.period, EDUCATION_DATA.periodAr)}
                </span>
                <span className="flex items-center gap-1 text-emerald-400 text-xs font-bold">
                  <Award size={14} />
                  <span>{t(EDUCATION_DATA.grade, EDUCATION_DATA.gradeAr)}</span>
                </span>
              </div>

              <h4 className="text-base font-bold text-white leading-snug">
                {t(EDUCATION_DATA.degree, EDUCATION_DATA.degreeAr)}
              </h4>

              <div className="text-xs font-semibold text-purple-300">
                {t(EDUCATION_DATA.university, EDUCATION_DATA.universityAr)}
              </div>

              <p className="text-xs text-slate-400 leading-relaxed border-t border-white/5 pt-3">
                {t(EDUCATION_DATA.details, EDUCATION_DATA.detailsAr)}
              </p>
            </div>

            {/* Quick Contact Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-950/60 to-slate-900 border border-cyan-500/20 space-y-3">
              <div className="text-sm font-bold text-white">
                {t('Need full credential verification?', 'هل تحتاج للاطلاع على الشهادات والاعتمادات؟')}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {t(
                  'Diplomas, graduation projects, and enterprise references are available upon formal interview request.',
                  'الشهادات الجامعية ووثائق مشروعات التخرج وتوصيات العملاء متاحة فور طلب المقابلة.'
                )}
              </p>
              <a
                href="#contact"
                className="inline-block text-xs font-bold text-cyan-400 hover:text-cyan-300 underline"
              >
                {t('Request Credentials →', 'طلب المستندات →')}
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
