import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { sounds } from '../utils/sound';
import {
  Smartphone,
  CheckCircle2,
  Clock,
  Sparkles,
  Wifi,
  BatteryCharging,
  ChevronRight,
  BookOpen,
  Send,
  RefreshCw,
  Award,
  Layers,
  Heart
} from 'lucide-react';

export const PhoneSimulator: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'tamkeen' | 'masar' | 'tasks'>('tamkeen');
  
  // Interactive mini states inside the phone
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [quizAnswered, setQuizAnswered] = useState<number | null>(null);
  const [tasksList, setTasksList] = useState([
    { id: 1, title: 'Clean Architecture UseCase review', done: true },
    { id: 2, title: 'Optimize Hive box caching', done: false },
    { id: 3, title: 'Split-per-ABI build verification', done: false }
  ]);
  const [timerCount, setTimerCount] = useState(45);

  const toggleTask = (id: number) => {
    sounds.playClick();
    setTasksList(prev =>
      prev.map(item => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[370px] select-none">
      {/* Glow Halo behind the phone */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-cyan-600/30 via-blue-600/25 to-indigo-600/30 rounded-[48px] blur-2xl -z-10 animate-pulse-glow" />

      {/* Modern Phone Chassis */}
      <div className="relative bg-[#0b0f19] border-[6px] border-[#1e293b] rounded-[44px] shadow-2xl shadow-cyan-900/30 overflow-hidden text-slate-100 flex flex-col h-[650px] transition-transform duration-500 hover:rotate-1">
        
        {/* Dynamic Island / Notch */}
        <div className="relative pt-3 px-5 pb-2 flex items-center justify-between text-[11px] font-mono text-slate-400 bg-[#0e1322] border-b border-white/5">
          <span>9:41</span>
          <div className="absolute left-1/2 -translate-x-1/2 top-2 w-28 h-4 bg-black rounded-full flex items-center justify-end px-2 space-x-1">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
          </div>
          <div className="flex items-center gap-1.5">
            <Wifi size={12} className="text-cyan-400" />
            <span className="text-[10px] text-cyan-400 font-bold">5G</span>
            <BatteryCharging size={13} className="text-emerald-400" />
          </div>
        </div>

        {/* App Switcher Tabs inside Phone */}
        <div className="grid grid-cols-3 bg-[#111728] p-1.5 border-b border-white/10 text-[11px] font-semibold text-center">
          <button
            onClick={() => {
              sounds.playClick();
              setActiveTab('tamkeen');
            }}
            className={`py-1.5 rounded-lg transition-all ${
              activeTab === 'tamkeen'
                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Tamkeen
          </button>
          <button
            onClick={() => {
              sounds.playClick();
              setActiveTab('masar');
            }}
            className={`py-1.5 rounded-lg transition-all ${
              activeTab === 'masar'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Masar Math
          </button>
          <button
            onClick={() => {
              sounds.playClick();
              setActiveTab('tasks');
            }}
            className={`py-1.5 rounded-lg transition-all ${
              activeTab === 'tasks'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Task Hive
          </button>
        </div>

        {/* Simulated Screen Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-[#0e1424] to-[#080b12] text-xs">
          
          {/* TAB 1: TAMKEEN APP SIMULATOR */}
          {activeTab === 'tamkeen' && (
            <div className="space-y-3.5 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                    <Sparkles size={14} className="text-cyan-400" />
                    <span>تطبيق تمكين | Tamkeen</span>
                  </h4>
                  <p className="text-[10px] text-cyan-300/80">المحاكاة الحكومية والذكاء الاصطناعي</p>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[9px] text-cyan-300 font-mono">
                  58 Services
                </span>
              </div>

              {/* Rafiqi Voice/Chat AI Card */}
              <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-950/80 to-slate-900 border border-cyan-500/20 shadow-md">
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 font-bold text-xs shrink-0">
                    🤖
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-cyan-300">رفيقي الذكي (Rafiqi AI)</span>
                    <p className="text-[10px] text-slate-300 mt-0.5 leading-relaxed">
                      "مرحباً بك! اختر الخدمة التي تريد محاكاتها، وسأرشدك خطوة بخطوة بالصوت والنص."
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive Service Simulation Grid */}
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold text-slate-300">اختر محاكاة تفاعلية:</span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { name: 'نفاذ الوطني', sub: 'قبول طلب بالبصمة', icon: '🛡️' },
                    { name: 'توكلنا', sub: 'تجديد رخصة قيادة', icon: '🚗' },
                    { name: 'أبشر', sub: 'إصدار سجل الأسرة', icon: '📑' },
                    { name: 'ناجز', sub: 'جلسة تقاضي مرئية', icon: '⚖️' },
                  ].map((srv, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        sounds.playClick();
                        setSelectedService(srv.name);
                      }}
                      className={`p-2.5 rounded-xl text-right transition-all border ${
                        selectedService === srv.name
                          ? 'bg-cyan-500/20 border-cyan-400 shadow-md text-white'
                          : 'bg-slate-900/70 border-white/5 hover:border-cyan-500/40 text-slate-300'
                      }`}
                    >
                      <div className="text-base mb-1">{srv.icon}</div>
                      <div className="font-bold text-[11px]">{srv.name}</div>
                      <div className="text-[9px] text-slate-400 truncate">{srv.sub}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Simulation Result feedback */}
              {selectedService && (
                <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-200 text-[10px] flex items-center justify-between animate-fadeIn">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                    <span>تم تشغيل محاكاة <strong>{selectedService}</strong> الآمنة 100%!</span>
                  </div>
                  <button
                    onClick={() => {
                      sounds.playPop();
                      setSelectedService(null);
                    }}
                    className="underline text-[9px] hover:text-white"
                  >
                    إلغاء
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: MASAR APP SIMULATOR */}
          {activeTab === 'masar' && (
            <div className="space-y-3.5 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                    <BookOpen size={14} className="text-purple-400" />
                    <span>مسار | Masar Math Engine</span>
                  </h4>
                  <p className="text-[10px] text-purple-300/80">معالجة صيغ LaTeX الرياضية والامتحانات</p>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-amber-300 font-mono bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                  <Clock size={11} />
                  <span>00:{timerCount < 10 ? `0${timerCount}` : timerCount}</span>
                </div>
              </div>

              {/* LaTeX Question Card */}
              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-purple-950/70 to-slate-900 border border-purple-500/30 shadow-md space-y-2">
                <span className="text-[10px] font-semibold text-purple-300 uppercase tracking-wider">
                  Question #3 · Calculus & Vectors
                </span>
                <div className="p-3 bg-black/40 rounded-xl border border-white/5 font-mono text-cyan-300 text-[12px] text-center">
                  ∫ (3x² + 2x - 5) dx = ?
                </div>
                <p className="text-[10px] text-slate-300 text-center">
                  Calculated via native LaTeX rendering engine (&lt;16ms latency)
                </p>
              </div>

              {/* Multiple Choice Answers */}
              <div className="space-y-2">
                {[
                  { id: 1, text: 'x³ + x² - 5x + C', correct: true },
                  { id: 2, text: '6x + 2 + C', correct: false },
                  { id: 3, text: '3x³ + 2x² - 5 + C', correct: false },
                ].map((option) => (
                  <button
                    key={option.id}
                    onClick={() => {
                      if (option.correct) sounds.playSuccess();
                      else sounds.playClick();
                      setQuizAnswered(option.id);
                    }}
                    className={`w-full p-2.5 rounded-xl text-left font-mono text-[11px] transition-all flex items-center justify-between border ${
                      quizAnswered === option.id
                        ? option.correct
                          ? 'bg-emerald-950/80 border-emerald-400 text-emerald-200'
                          : 'bg-rose-950/80 border-rose-400 text-rose-200'
                        : 'bg-slate-900/60 border-white/5 hover:border-purple-500/30 text-slate-200'
                    }`}
                  >
                    <span>{option.text}</span>
                    {quizAnswered === option.id && (
                      <span>{option.correct ? '✓ Correct!' : '✗ Incorrect'}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: TASK MANAGER (CLEAN ARCH + HIVE) */}
          {activeTab === 'tasks' && (
            <div className="space-y-3.5 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                    <Layers size={14} className="text-emerald-400" />
                    <span>Task Manager | Clean Arch</span>
                  </h4>
                  <p className="text-[10px] text-emerald-300/80">Offline Hive DB & BLoC state</p>
                </div>
                <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono">
                  Offline Ready
                </span>
              </div>

              {/* Interactive Task Checkboxes */}
              <div className="space-y-2">
                {tasksList.map((t) => (
                  <div
                    key={t.id}
                    onClick={() => toggleTask(t.id)}
                    className="p-3 rounded-xl bg-slate-900/80 border border-white/5 hover:border-emerald-500/30 flex items-center justify-between cursor-pointer transition-all"
                  >
                    <span
                      className={`text-[11px] font-medium transition-all ${
                        t.done ? 'line-through text-slate-500' : 'text-slate-200'
                      }`}
                    >
                      {t.title}
                    </span>
                    <div
                      className={`w-5 h-5 rounded-lg flex items-center justify-center transition-all ${
                        t.done
                          ? 'bg-emerald-500 text-black shadow-md shadow-emerald-500/40'
                          : 'border border-slate-600 bg-slate-800'
                      }`}
                    >
                      {t.done && <CheckCircle2 size={13} className="stroke-[3]" />}
                    </div>
                  </div>
                ))}
              </div>

              {/* Real-time Hive Persistence Metric */}
              <div className="p-3 rounded-xl bg-slate-950 border border-white/10 text-[10px] space-y-1">
                <div className="flex justify-between text-slate-400">
                  <span>Hive Storage Sync</span>
                  <span className="text-emerald-400 font-mono">Instant (0.4ms)</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-400 h-full w-[100%] rounded-full" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Phone Bottom Home Bar */}
        <div className="py-2.5 bg-[#0e1322] border-t border-white/5 flex justify-center items-center">
          <div className="w-32 h-1 bg-slate-600 rounded-full hover:bg-slate-400 transition-colors cursor-pointer" />
        </div>
      </div>
    </div>
  );
};
