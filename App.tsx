
import React, { useState, useEffect } from 'react';
import LockInStatus from './components/LockInStatus';
import EvolutionRadar from './components/EvolutionRadar';
import Scheduler from './components/Scheduler';
import NightJournal from './components/NightJournal';
import FooterQuote from './components/FooterQuote';
import { AppState, Task, JournalEntry } from './types';
import { INITIAL_TASKS } from './constants';

const LOCAL_STORAGE_KEY = 'lockin_app_state';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    return {
      lockInStartDate: new Date(new Date().setDate(new Date().getDate() - 12)).toISOString(), 
      tasks: INITIAL_TASKS,
      journal: [],
      lastResetTime: null,
    };
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const toggleTask = (id: string) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    }));
  };

  const handleSaveJournal = (entry: JournalEntry) => {
    setState(prev => ({
      ...prev,
      journal: [entry, ...prev.journal]
    }));
    // Localized feedback
    console.log("SYSTEM: ログが正常にアーカイブされました。");
  };

  const handleResetLockIn = () => {
    if (confirm("警告: ロックイン状態をリセットすると回復データが初期化されます。続行しますか？")) {
      setState(prev => ({
        ...prev,
        lockInStartDate: new Date().toISOString()
      }));
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col font-mono-jp">
      {/* Header Bar */}
      <header className="border-b border-white/10 px-6 py-4 flex justify-between items-center bg-black/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-white animate-pulse"></div>
          <h1 className="text-xl font-bold tracking-[0.2em] uppercase">LOCK-IN</h1>
        </div>
        <div className="hidden sm:flex gap-6 text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
          <div className="flex gap-2 items-center">
            <span className="text-zinc-700">COORD:</span>
            <span>WINTER-ARC-25</span>
          </div>
          <div className="flex gap-2 items-center">
            <span className="text-zinc-700">OS:</span>
            <span>V 3.2.0-JP</span>
          </div>
        </div>
      </header>

      <main className="flex-1 p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto w-full">
        
        {/* Left Column: Status & Evolution */}
        <div className="lg:col-span-4 space-y-6">
          <LockInStatus startDate={state.lockInStartDate} />
          
          <EvolutionRadar tasks={state.tasks} />

          <div className="border border-white/20 p-6 bg-black">
            <div className="text-xs text-zinc-500 mb-4 tracking-widest uppercase">プロトコル・チェックリスト / CHECKLIST</div>
            <div className="space-y-2">
              {state.tasks.map(task => (
                <button
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className={`w-full text-left p-3 text-[10px] border transition-all flex items-center justify-between ${
                    task.completed 
                      ? 'bg-white text-black border-white' 
                      : 'border-white/10 text-zinc-400 hover:border-white/40'
                  }`}
                >
                  <span className="uppercase font-bold tracking-widest">{task.label}</span>
                  {task.completed && <span className="text-[8px] font-bold">[完了]</span>}
                </button>
              ))}
            </div>
            <button 
              onClick={handleResetLockIn}
              className="mt-6 w-full text-[9px] text-zinc-700 hover:text-red-600 transition-colors uppercase tracking-[0.3em] font-bold"
            >
              緊急ロックイン・リセット
            </button>
          </div>
        </div>

        {/* Center Column: Scheduler */}
        <div className="lg:col-span-4">
          <Scheduler />
        </div>

        {/* Right Column: Journal & History */}
        <div className="lg:col-span-4 space-y-6">
          <NightJournal onSave={handleSaveJournal} />
          
          <div className="border border-white/20 p-6 bg-black">
            <div className="text-xs text-zinc-500 mb-4 tracking-widest uppercase">アーカイブ履歴 / LOGS</div>
            <div className="max-h-[300px] overflow-y-auto space-y-3 pr-2">
              {state.journal.length === 0 ? (
                <div className="text-[10px] text-zinc-700 uppercase italic">ログはまだ存在しません。</div>
              ) : (
                state.journal.map((j, idx) => (
                  <div key={idx} className="border-l-2 border-zinc-800 pl-3 py-1">
                    <div className="text-[9px] text-zinc-500 mb-1">{new Date(j.date).toLocaleDateString()}</div>
                    <div className="text-[10px] text-white truncate opacity-80">{j.insight || "記録済み"}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </main>

      <FooterQuote />
    </div>
  );
};

export default App;
