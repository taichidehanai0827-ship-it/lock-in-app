
import React, { useState, useEffect, useRef } from 'react';
import { SCHEDULER_ITEMS } from '../constants';

const Scheduler: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<number>(1200); // 20 minutes in seconds
  const [isActive, setIsActive] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (timerRef.current) window.clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(1200);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="border border-white/20 p-6 bg-black h-full flex flex-col">
      <div className="text-xs text-zinc-500 mb-4 tracking-widest uppercase">タイムライン / WINTER ARC TIMELINE</div>
      
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 mb-6 border-b border-white/5 pb-4">
        {SCHEDULER_ITEMS.map((item, idx) => (
          <div key={idx} className="flex items-center gap-4 text-xs">
            <span className="w-12 font-bold text-zinc-400">{item.time}</span>
            <div className="flex-1 border-b border-zinc-900 py-1 flex justify-between">
              <span className="font-mono-jp">{item.label}</span>
              <span className="text-[10px] text-zinc-600 bg-zinc-900 px-1">{item.offset}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto border border-white/10 p-4 bg-zinc-900/50">
        <div className="text-[10px] text-white/50 mb-2 tracking-widest uppercase">高速ルーティン / FAST ROUTINE (20:00)</div>
        <div className="text-4xl font-bold mb-4 tabular-nums text-center tracking-tighter">
          {formatTime(timeLeft)}
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button 
            onClick={toggleTimer}
            className={`py-2 text-[10px] uppercase font-bold border transition-colors ${isActive ? 'bg-white text-black border-white' : 'border-white/40 text-white hover:bg-white/10'}`}
          >
            {isActive ? '一時停止 / PAUSE' : '開始 / START'}
          </button>
          <button 
            onClick={resetTimer}
            className="py-2 text-[10px] uppercase font-bold border border-zinc-700 text-zinc-400 hover:text-white hover:border-white transition-colors"
          >
            リセット / RESET
          </button>
        </div>
      </div>
    </div>
  );
};

export default Scheduler;
