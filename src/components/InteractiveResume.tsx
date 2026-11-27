import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PERSONAL_INFO, EXPERIENCE_DATA, PROJECTS_DATA, SKILL_CATEGORIES, EDUCATION_DATA } from '../data/portfolioData';
import { sounds } from '../utils/sound';
import { GithubIcon } from './Icons';
import {
  Printer,
  Copy,
  Check,
  X,
  Mail,
  MapPin,
  ExternalLink,
  Phone,
  FileText,
  Download,
  Share2
} from 'lucide-react';

interface InteractiveResumeProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InteractiveResume: React.FC<InteractiveResumeProps> = ({ isOpen, onClose }) => {
  const { t, isRtl } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState<'visual' | 'ats'>('visual');

  if (!isOpen) return null;

  const handlePrint = () => {
    sounds.playPop();
    window.print();
  };

  const getAtsText = () => {
    return `
EHAB AHMED SABER
Senior Flutter & Mobile Application Engineer
Phone: ${PERSONAL_INFO.phoneFormatted} (${PERSONAL_INFO.phone})
Email: ${PERSONAL_INFO.email}
GitHub: ${PERSONAL_INFO.github}
LinkedIn: ${PERSONAL_INFO.linkedin}
Location: ${PERSONAL_INFO.location}

PROFESSIONAL SUMMARY
Senior Mobile Application Engineer specializing in Flutter & Dart with a proven track record of architecting scalable, offline-first applications utilizing Clean Architecture, BLoC/Cubit state management, and strict automated testing. Experienced in engineering complex enterprise solutions including government simulation platforms (Tamkeen: 10 public apps, 58 services) and real-time educational engines (Masar: <16ms LaTeX math processing).

CORE COMPETENCIES & TECHNICAL SKILLS
- Mobile & Framework: Flutter SDK 3.x, Dart 3.x, Android SDK, Platform Channels, Responsive Layouts.
- Architecture: Clean Architecture, Feature-First Design, SOLID Principles, Design Patterns, Dependency Injection (GetIt).
- State Management: BLoC, Cubit, Provider, Riverpod, Unidirectional Data Flow.
- Storage & Networking: Hive NoSQL (Offline-First), Dio HTTP Client, RESTful APIs, Firebase (Firestore, Auth, FCM), SharedPreferences.
- Quality & DevOps: BLoC Testing (bloc_test), Unit Testing (mocktail), Split-per-ABI APK optimization (~12MB builds), Git, CI/CD.

WORK EXPERIENCE

Senior Flutter Software Engineer | Independent & Enterprise Client Solutions (2023 - Present)
- Architected and delivered large-scale Flutter applications complying with Clean Architecture and strict test-driven methodologies.
- Engineered "Tamkeen", an inclusive government services simulation platform supporting 10 Saudi public applications across 58 interactive workflows.
- Pioneered "Masar", an educational mobile engine with instantaneous LaTeX mathematical formula rendering (<16ms) and resilient countdown state management.
- Reduced mobile memory footprint by 35% and achieved rock-solid 60 FPS transitions through smart repainting boundaries and stream optimization.
- Configured CI/CD split-per-ABI release pipelines cutting average APK sizes down to ~12MB.

Mobile Application Developer | Mobile Engineering Lab (2022 - 2023)
- Developed 8+ feature-rich mobile applications including e-commerce storefronts, cinema discovery apps, and task management solutions.
- Implemented offline-first architectures utilizing Hive NoSQL database, ensuring uninterrupted user productivity without internet connectivity.
- Integrated complex RESTful APIs with automated Dio interceptors, error fallback banners, and bearer token refreshing flows.
- Crafted interactive custom animations, page route transitions, and responsive layouts tailored for both smartphones and tablets.

FEATURED PROJECTS
- Tamkeen App: Digital inclusion platform with 10 simulated Saudi public apps & 58 interactive services, Rafiqi AI voice assistant, and Firebase Admin dashboard.
- Masar Educational App: Advanced e-learning platform with native LaTeX math formula renderer (<16ms), timed quizzes, and full Cubit test suites.
- Task Manager Pro: Production-ready offline-first application with Hive database, Dio networking, Mocktail testing, and split-per-ABI builds (~12MB).

EDUCATION
Bachelor of Computer Science - Faculty of Computers and Information, Minia University (Class of 2023)
Grade: Excellent with Honors (تقدير ممتاز مع مرتبة الشرف)
`.trim();
  };

  const handleCopyAts = () => {
    sounds.playSuccess();
    navigator.clipboard.writeText(getAtsText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
      {/* Modal Container */}
      <div className="relative w-full max-w-4xl bg-[#0d121f] text-slate-100 rounded-3xl border border-cyan-500/30 shadow-2xl overflow-hidden max-h-[94vh] flex flex-col">
        
        {/* Top Control Bar (Hidden in Print) */}
        <div className="px-6 py-4 bg-slate-900 border-b border-white/10 flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-cyan-600/20 text-cyan-400 border border-cyan-500/30">
              <FileText size={18} />
            </div>
            <div>
              <h3 className="font-bold text-white text-base">
                {t('Curriculum Vitae (CV) / Resume', 'السيرة الذاتية المهنية (CV)')}
              </h3>
              <p className="text-[11px] text-slate-400">
                {t('Executive Print-Ready & ATS-Optimized Formats', 'صيغة تنفيذية جاهزة للطباعة ولأنظمة التوظيف ATS')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View Mode Toggle */}
            <div className="flex p-1 rounded-xl bg-slate-800 border border-white/5 text-xs font-semibold">
              <button
                onClick={() => {
                  sounds.playClick();
                  setViewMode('visual');
                }}
                className={`px-3 py-1 rounded-lg transition-all ${
                  viewMode === 'visual' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {t('Visual CV', 'العرض المنسق')}
              </button>
              <button
                onClick={() => {
                  sounds.playClick();
                  setViewMode('ats');
                }}
                className={`px-3 py-1 rounded-lg transition-all ${
                  viewMode === 'ats' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {t('ATS Text', 'نص ATS')}
              </button>
            </div>

            {/* Print / Save PDF Button */}
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white text-xs font-semibold shadow-md transition-all"
              title="Print or Save as PDF"
            >
              <Printer size={15} />
              <span className="hidden sm:inline">{t('Print / Save PDF', 'طباعة / حفظ PDF')}</span>
            </button>

            {/* Copy ATS Text Button */}
            <button
              onClick={handleCopyAts}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-white/10 transition-all"
              title="Copy ATS Text"
            >
              {copied ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
              <span className="hidden sm:inline">
                {copied ? t('Copied!', 'تم النسخ!') : t('Copy ATS', 'نسخ ATS')}
              </span>
            </button>

            {/* Close Button */}
            <button
              onClick={() => {
                sounds.playClick();
                onClose();
              }}
              className="p-1.5 rounded-xl bg-slate-800 hover:bg-rose-900/60 text-slate-400 hover:text-rose-200 border border-white/10 transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-[#090d16]">
          {viewMode === 'ats' ? (
            <div className="p-4 rounded-2xl bg-black border border-white/10 font-mono text-xs sm:text-sm text-cyan-300 whitespace-pre-wrap leading-relaxed select-all">
              {getAtsText()}
            </div>
          ) : (
            /* Printable Clean Visual CV */
            <div id="printable-resume" className="space-y-8 bg-white text-slate-900 p-8 sm:p-12 rounded-2xl shadow-xl max-w-3xl mx-auto">
              
              {/* CV Header */}
              <div className="border-b-2 border-slate-900 pb-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-black tracking-tight text-slate-900 uppercase">
                    {PERSONAL_INFO.name}
                  </h1>
                  <h2 className="text-base font-bold text-sky-800 mt-1">
                    {PERSONAL_INFO.role}
                  </h2>
                  <p className="text-xs text-slate-600 mt-1">
                    {PERSONAL_INFO.location}
                  </p>
                </div>

                <div className="text-xs font-mono text-slate-700 space-y-1 sm:text-right">
                  <div>
                    <a href={`tel:${PERSONAL_INFO.phone}`} className="text-sky-700 font-bold hover:underline">
                      {PERSONAL_INFO.phoneFormatted}
                    </a>
                  </div>
                  <div>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="text-sky-700 hover:underline">
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                  <div>
                    <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="text-sky-700 hover:underline">
                      github.com/EhabAhmedSaber
                    </a>
                  </div>
                  <div>
                    <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="text-sky-700 hover:underline">
                      linkedin.com/in/ehab-ahmed-saber
                    </a>
                  </div>
                </div>
              </div>

              {/* Executive Summary */}
              <div className="space-y-2">
                <h3 className="text-xs font-black tracking-wider uppercase text-slate-900 border-b border-slate-300 pb-1">
                  Executive Professional Summary
                </h3>
                <p className="text-xs leading-relaxed text-slate-700">
                  {PERSONAL_INFO.tagline}
                  {' '}Accomplished Senior Mobile Application Engineer with demonstrated expertise delivering production Flutter apps conforming to strict Clean Architecture, BLoC/Cubit unidirectional state flows, offline-first caching via Hive, and split-per-abi APK optimization. Proven track record leading the architecture of high-impact government simulation platforms (Tamkeen) and latency-critical mathematical engines (Masar).
                </p>
              </div>

              {/* Skills Matrix */}
              <div className="space-y-2">
                <h3 className="text-xs font-black tracking-wider uppercase text-slate-900 border-b border-slate-300 pb-1">
                  Technical Competencies & Tooling
                </h3>
                <div className="text-xs space-y-1.5 text-slate-700">
                  <div>
                    <strong className="text-slate-900">Mobile & Framework:</strong> Flutter SDK 3.x, Dart 3.x, Android SDK, Platform Channels, Custom Animations, Slivers, Responsive Layouts.
                  </div>
                  <div>
                    <strong className="text-slate-900">Architecture & Patterns:</strong> Clean Architecture (Presentation, Domain, Data), Feature-First Modularity, SOLID Principles, Repository Pattern, Dependency Injection (GetIt/Injectable).
                  </div>
                  <div>
                    <strong className="text-slate-900">State Management:</strong> flutter_bloc, Cubit, Provider, Riverpod, RxDart, Unidirectional Reactive Streams.
                  </div>
                  <div>
                    <strong className="text-slate-900">Storage & Networking:</strong> Hive NoSQL Database (Offline-First), Dio HTTP Client, RESTful APIs, JWT Refresh Interceptors, Firebase (Firestore, Auth, Cloud Storage, FCM).
                  </div>
                  <div>
                    <strong className="text-slate-900">Quality & DevOps:</strong> Unit Testing, BLoC Testing (bloc_test), Mocktail, Split-per-ABI Optimization (~12MB APKs), Git, CI/CD Pipelines.
                  </div>
                </div>
              </div>

              {/* Work Experience */}
              <div className="space-y-4">
                <h3 className="text-xs font-black tracking-wider uppercase text-slate-900 border-b border-slate-300 pb-1">
                  Professional Experience
                </h3>

                {EXPERIENCE_DATA.map((exp, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between items-baseline">
                      <h4 className="text-xs font-bold text-slate-900">
                        {exp.role} — <span className="font-semibold text-slate-700">{exp.company}</span>
                      </h4>
                      <span className="text-[11px] font-mono text-slate-600">{exp.period}</span>
                    </div>
                    <ul className="list-disc list-inside text-xs space-y-1 text-slate-700 leading-relaxed">
                      {exp.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Key Projects */}
              <div className="space-y-3">
                <h3 className="text-xs font-black tracking-wider uppercase text-slate-900 border-b border-slate-300 pb-1">
                  Selected Featured Projects
                </h3>

                <div className="space-y-2 text-xs">
                  <div>
                    <strong className="text-slate-900">Tamkeen App (Saudi Gov & Public Services Simulation):</strong>{' '}
                    <span className="text-slate-700">
                      Simulates 10 major governmental & public applications across 58 interactive workflows. Features Rafiqi AI voice assistant, Firestore real-time administrative dashboard, and feature-first Clean Architecture.
                    </span>
                  </div>
                  <div>
                    <strong className="text-slate-900">Masar Educational Application:</strong>{' '}
                    <span className="text-slate-700">
                      High school and university e-learning platform with native LaTeX math/physics equation rendering (&lt;16ms), state-preserved timed exam countdowns, and automated Cubit test suites.
                    </span>
                  </div>
                  <div>
                    <strong className="text-slate-900">Task Manager Pro (Clean Arch & Hive):</strong>{' '}
                    <span className="text-slate-700">
                      Enterprise offline-first task application utilizing Hive NoSQL local caching, Dio HTTP interceptors, comprehensive mocktail unit testing, and split-per-abi compilation producing lightweight 12MB APKs.
                    </span>
                  </div>
                </div>
              </div>

              {/* Education */}
              <div className="space-y-2">
                <h3 className="text-xs font-black tracking-wider uppercase text-slate-900 border-b border-slate-300 pb-1">
                  Education & Honors
                </h3>
                <div className="flex justify-between items-baseline text-xs">
                  <div>
                    <strong className="text-slate-900">{EDUCATION_DATA.degree}</strong>
                    <div className="text-slate-600">{EDUCATION_DATA.university}</div>
                  </div>
                  <div className="text-right font-mono text-slate-600">
                    <div>{EDUCATION_DATA.period}</div>
                    <div className="font-bold text-emerald-800">{EDUCATION_DATA.grade}</div>
                  </div>
                </div>
              </div>

            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-900 border-t border-white/10 flex items-center justify-between no-print text-xs">
          <span className="text-slate-400">
            {t('Tip: Click "Print / Save PDF" to download a clean, ATS-friendly document.', 'ملاحظة: اضغط على "طباعة / حفظ PDF" لحفظ نسخة نظيفة مطابقة لمعايير ATS.')}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold transition-colors"
          >
            {t('Done', 'إغلاق')}
          </button>
        </div>

      </div>
    </div>
  );
};
