import React, { useState, useRef, useEffect } from 'react';
import { sounds } from '../utils/sound';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS_DATA } from '../data/portfolioData';

interface TerminalEasterEggProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResume: () => void;
}

export const TerminalEasterEgg: React.FC<TerminalEasterEggProps> = ({
  isOpen,
  onClose,
  onOpenResume,
}) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<string[]>([
    'Ehab Ahmed Saber - Flutter Developer Shell v3.1',
    'Type "help" to view available developer commands, or "skills", "projects", "cv".',
    '--------------------------------------------------'
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, history]);

  if (!isOpen) return null;

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    sounds.playClick();
    const newHistory = [...history, `$ ${inputVal}`];

    switch (cmd) {
      case 'help':
        newHistory.push(
          'Available commands:',
          '  help        - Show this manual',
          '  skills      - Print technical competencies',
          '  projects    - List featured mobile applications',
          '  cv / resume - Launch printable Executive CV',
          '  arch        - Print Clean Architecture rules',
          '  contact     - Display contact channels',
          '  clear       - Clear shell console',
          '  matrix      - Secret developer trivia'
        );
        break;
      case 'skills':
        newHistory.push(
          'Technical Matrix:',
          '  [Core]        Flutter 3.x (98%), Dart 3.x (95%), Android Native SDK (85%)',
          '  [Arch]        Clean Architecture (98%), SOLID (95%), Design Patterns (92%)',
          '  [State]       BLoC & Cubit (98%), Provider (92%), Riverpod (88%)',
          '  [Storage]     Hive NoSQL (95%), Dio HTTP (96%), Firebase Firestore (92%)',
          '  [Performance] Split-per-ABI (95%), bloc_test & mocktail (92%)'
        );
        break;
      case 'projects':
        newHistory.push('Featured Applications:');
        PROJECTS_DATA.forEach((p) => {
          newHistory.push(`  * ${p.title} - ${p.category} (${p.githubUrl})`);
        });
        break;
      case 'cv':
      case 'resume':
        newHistory.push('Opening interactive executive resume...');
        onOpenResume();
        break;
      case 'arch':
        newHistory.push(
          'Clean Architecture Layer Separation:',
          '  1. Presentation Layer -> UI Widgets + Cubit/BLoC state',
          '  2. Domain Layer       -> Pure Dart Entities + UseCases (Zero external dependencies)',
          '  3. Data Layer         -> Repositories, Dio HTTP & Hive NoSQL local boxes'
        );
        break;
      case 'contact':
        newHistory.push(
          `Email:    ${PERSONAL_INFO.email}`,
          `GitHub:   ${PERSONAL_INFO.github}`,
          `LinkedIn: ${PERSONAL_INFO.linkedin}`,
          `Location: ${PERSONAL_INFO.location}`
        );
        break;
      case 'clear':
        setHistory([]);
        setInputVal('');
        return;
      case 'matrix':
        newHistory.push(
          'Wake up, Neo...',
          'The Matrix has you.',
          'Follow the white rabbit -> Flutter at 60 FPS is the real superpower.'
        );
        break;
      default:
        newHistory.push(`Command not recognized: "${cmd}". Type "help" for valid commands.`);
    }

    setHistory(newHistory);
    setInputVal('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-lg shadow-2xl rounded-2xl overflow-hidden border border-cyan-500/40 bg-[#070b13] text-cyan-300 font-mono text-xs animate-fadeIn">
      {/* Terminal Title Bar */}
      <div className="px-4 py-2.5 bg-slate-900 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TerminalIcon size={14} className="text-cyan-400" />
          <span className="font-bold text-white text-[11px]">ehab@flutter-node:~</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="p-1 rounded hover:bg-white/10 text-slate-400 hover:text-white"
          >
            <X size={15} />
          </button>
        </div>
      </div>

      {/* Terminal Console Area */}
      <div className="p-4 h-64 overflow-y-auto space-y-1.5 bg-black/90 selection:bg-cyan-500 selection:text-black">
        {history.map((line, i) => (
          <div key={i} className="leading-relaxed">
            {line}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Terminal Prompt Form */}
      <form onSubmit={handleCommand} className="flex items-center px-4 py-2 bg-slate-950 border-t border-white/10">
        <span className="text-cyan-400 mr-2 font-bold">&gt;</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="type help, skills, projects..."
          className="flex-1 bg-transparent text-cyan-200 outline-none placeholder:text-slate-600 text-xs"
        />
        <button type="submit" className="text-cyan-400 hover:text-white ml-2">
          <CornerDownLeft size={14} />
        </button>
      </form>
    </div>
  );
};
