import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { sounds } from '../utils/sound';
import {
  Layers,
  Code2,
  CheckCircle2,
  ArrowDown,
  Database,
  Cpu,
  Smartphone,
  ShieldAlert,
  Sparkles,
  Server
} from 'lucide-react';

export const ArchitectureVisualizer: React.FC = () => {
  const { t } = useLanguage();
  const [activeLayer, setActiveLayer] = useState<'presentation' | 'domain' | 'data'>('domain');

  const layersInfo = {
    presentation: {
      title: 'Presentation Layer (UI & BLoC/Cubit)',
      titleAr: 'طبقة العرض (واجهة المستخدم وإدارة الحالة)',
      color: 'from-blue-600 to-cyan-500',
      borderColor: 'border-cyan-500/40',
      description:
        'Contains pure UI Widgets, Responsive Screens, and Cubit/BLoC state handlers. UI only talks to Domain UseCases and reacts to emitted states. Zero direct coupling with APIs or databases.',
      descriptionAr:
        'تحتوي على واجهات المستخدم والتفاعلات وإدارة الحالة عبر BLoC/Cubit. الواجهة لا تتصل أبداً مباشرة بالإنترنت أو قواعد البيانات بل تستدعي الـ UseCases وتستقبل الحالات المحدثة فقط.',
      components: [
        'Flutter Custom Widgets & Pages',
        'BLoC & Cubit State Emitters',
        'Route Guards & Animations',
        'Material 3 & Cupertino Theming'
      ],
      codeSnippet: `// Presentation: BLoC / Cubit State Dispatch
class TaskCubit extends Cubit<TaskState> {
  final GetTasksUseCase getTasksUseCase;
  TaskCubit(this.getTasksUseCase) : super(TaskInitial());

  Future<void> fetchTasks() async {
    emit(TaskLoading());
    final result = await getTasksUseCase();
    result.fold(
      (failure) => emit(TaskError(failure.message)),
      (tasks) => emit(TaskLoaded(tasks)),
    );
  }
}`
    },
    domain: {
      title: 'Domain Layer (Heart of the Application)',
      titleAr: 'طبقة الأعمال (قلب النظام وقواعد العمل المستقلة)',
      color: 'from-purple-600 to-indigo-500',
      borderColor: 'border-purple-500/40',
      description:
        'The core business rules containing pure Dart Entities, Use Cases, and Repository Interfaces. 100% independent of any framework, Flutter widgets, or third-party packages.',
      descriptionAr:
        'تمثل قواعد العمل الأساسية المستقلة تماماً بلغة Dart الصافية: الكيانات (Entities)، حالات الاستخدام (Use Cases)، وعقود المستودعات (Repository Interfaces). لا تعتمد على Flutter أو أي مكتبة خارجية.',
      components: [
        'Entities (Pure Dart Business Models)',
        'Use Cases (Single Responsibility Actions)',
        'Repository Interfaces (Inversion of Control)',
        'Failure & Exception Abstractions'
      ],
      codeSnippet: `// Domain: Pure Use Case & Abstract Contract
abstract class TaskRepository {
  Future<Either<Failure, List<TaskEntity>>> getTasks();
}

class GetTasksUseCase {
  final TaskRepository repository;
  GetTasksUseCase(this.repository);

  Future<Either<Failure, List<TaskEntity>>> call() {
    return repository.getTasks();
  }
}`
    },
    data: {
      title: 'Data Layer (Network, Hive DB & Caching)',
      titleAr: 'طبقة البيانات (الاتصال بالشبكة، التخزين المحلي والمزامنة)',
      color: 'from-emerald-600 to-teal-500',
      borderColor: 'border-emerald-500/40',
      description:
        'Implements the Domain contracts. Coordinates remote REST APIs via Dio, local binary storage using Hive, data serialization/deserialization, and offline caching logic.',
      descriptionAr:
        'تنفيذ العقود المحددة في طبقة الـ Domain. تتولى الاتصال بالسيرفر عبر Dio مع معالجة التوكنات، والتخزين المحلي فائق السرعة عبر Hive NoSQL، وتحويل البيانات من وإلى JSON.',
      components: [
        'Remote Data Sources (Dio HTTP Client)',
        'Local Data Sources (Hive NoSQL Box)',
        'Data Models (from/to JSON Serialization)',
        'Repository Implementation & Network Guard'
      ],
      codeSnippet: `// Data: Hive Local Box + Remote API Sync
class TaskRepositoryImpl implements TaskRepository {
  final TaskRemoteDataSource remote;
  final TaskLocalDataSource local; // Hive Cache

  TaskRepositoryImpl({required this.remote, required this.local});

  @override
  Future<Either<Failure, List<TaskEntity>>> getTasks() async {
    try {
      if (await NetworkInfo.isConnected) {
        final remoteTasks = await remote.getTasks();
        await local.cacheTasks(remoteTasks);
        return Right(remoteTasks);
      }
      return Right(await local.getCachedTasks());
    } catch (e) {
      return Left(ServerFailure(e.toString()));
    }
  }
}`
    }
  };

  const current = layersInfo[activeLayer];

  return (
    <section id="architecture" className="py-24 relative overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-950/20 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 text-xs font-semibold">
            <Layers size={14} />
            <span>{t('Architecture Standards', 'معايير الهندسة البرمجية')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t('Clean Architecture, MVVM & Modular Design', 'معمارية كود نظيفة Clean Architecture ونمط MVVM وتصميم معياري')}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {t(
              'Click each architectural tier below to inspect its data flow, decoupling guarantees, and enterprise Dart implementation.',
              'اضغط على كل طبقة معمارية أدناه لاستكشاف تدفق البيانات، ضمانات فصل الاعتماديات، ونموذج الكود بلغة Dart.'
            )}
          </p>
        </div>

        {/* Interactive Architecture Diagram */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Layer Selection Stack */}
          <div className="lg:col-span-5 space-y-3">
            {[
              { id: 'presentation', name: 'Presentation Layer', nameAr: 'طبقة العرض والواجهات', icon: <Smartphone className="text-cyan-400" size={18} /> },
              { id: 'domain', name: 'Domain Layer (Core Rules)', nameAr: 'طبقة الأعمال المستقلة', icon: <Cpu className="text-purple-400" size={18} /> },
              { id: 'data', name: 'Data Layer (APIs & Hive DB)', nameAr: 'طبقة البيانات والتخزين', icon: <Database className="text-emerald-400" size={18} /> }
            ].map((layer, idx) => {
              const isSelected = activeLayer === layer.id;
              return (
                <div key={layer.id} className="relative">
                  <button
                    onClick={() => {
                      sounds.playPop();
                      setActiveLayer(layer.id as 'presentation' | 'domain' | 'data');
                    }}
                    className={`w-full p-4 rounded-2xl text-left transition-all duration-300 flex items-center justify-between border ${
                      isSelected
                        ? 'bg-slate-900/95 border-cyan-400 shadow-xl shadow-cyan-950/40 ring-1 ring-cyan-400'
                        : 'bg-slate-900/50 border-white/10 hover:border-white/20 hover:bg-slate-900/80'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-slate-800 border border-white/5">
                        {layer.icon}
                      </div>
                      <div>
                        <div className="font-bold text-white text-sm">
                          {t(layer.name, layer.nameAr)}
                        </div>
                        <div className="text-xs text-slate-400">
                          {idx === 0 && t('Widgets, State Flow & Routing', 'الواجهات، تدفق الحالات والتنقل')}
                          {idx === 1 && t('Pure Entities & Use Cases', 'الكيانات وحالات الاستخدام المستقلة')}
                          {idx === 2 && t('Dio Client, Hive Cache & Models', 'الشبكات، الكاش وقواعد البيانات')}
                        </div>
                      </div>
                    </div>
                    {isSelected && (
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                    )}
                  </button>

                  {idx < 2 && (
                    <div className="flex justify-center my-1 text-slate-600">
                      <ArrowDown size={16} />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Zero Technical Debt Guarantee Box */}
            <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/20 text-xs text-cyan-200/90 space-y-1">
              <div className="flex items-center gap-2 font-bold text-cyan-300">
                <Sparkles size={14} />
                <span>{t('Zero Framework Coupling Guarantee', 'ضمان استقلالية الكود وقابلية الاختبار 100%')}</span>
              </div>
              <p className="leading-relaxed">
                {t(
                  'Domain layer contains zero flutter dependencies, allowing 100% offline unit-testability and seamless replacement of UI or backend technologies without rewriting business rules.',
                  'طبقة الـ Domain لا تحتوي على أي كود من فلاتر، مما يتيح اختبارها برمجياً بنسبة 100% واستبدال واجهات المستخدم أو السيرفرات في أي وقت دون المساس بمنطق العمل.'
                )}
              </p>
            </div>
          </div>

          {/* Layer Code & Component Explorer */}
          <div className="lg:col-span-7 bg-[#0b0f19] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
            
            {/* Explorer Header */}
            <div className="px-5 py-3.5 bg-slate-900/80 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono text-xs text-slate-400 ml-2">
                  {t(current.title, current.titleAr)}
                </span>
              </div>
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-slate-800 text-cyan-400 border border-cyan-500/20">
                Dart 3.x
              </span>
            </div>

            {/* Layer Details */}
            <div className="p-5 space-y-4">
              <p className="text-sm text-slate-300 leading-relaxed">
                {t(current.description, current.descriptionAr)}
              </p>

              {/* Components List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {current.components.map((comp, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-xs text-slate-300 bg-slate-900/70 px-3 py-2 rounded-xl border border-white/5"
                  >
                    <CheckCircle2 size={14} className="text-cyan-400 shrink-0" />
                    <span>{comp}</span>
                  </div>
                ))}
              </div>

              {/* Code Snippet Box */}
              <div className="relative rounded-xl overflow-hidden border border-white/10 bg-[#07090e]">
                <pre className="p-4 text-xs font-mono text-cyan-300 overflow-x-auto leading-relaxed">
                  <code>{current.codeSnippet}</code>
                </pre>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
