
import React from 'react';

interface LockInStatusProps {
  startDate: string;
}

const LockInStatus: React.FC<LockInStatusProps> = ({ startDate }) => {
  const start = new Date(startDate);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  // Calculate recovery % (arbitrary cap at 90 days for 100%)
  const recoveryProgress = Math.min(100, Math.floor((diffDays / 90) * 100));

  return (
    <div className="border border-white/20 p-6 bg-black">
      <div className="text-xs text-zinc-500 mb-2 tracking-widest uppercase">STATUS: 稼働中</div>
      <h2 className="text-3xl font-bold tracking-tighter mb-4">
        DOPAMINE RESET DAY: {diffDays}
      </h2>
      
      <div className="space-y-2">
        <div className="flex justify-between text-[10px] uppercase tracking-tighter text-zinc-400">
          <span>神経系回復度 / NEURAL RECOVERY</span>
          <span>{recoveryProgress}%</span>
        </div>
        <div className="w-full bg-zinc-900 h-2 border border-white/10 overflow-hidden">
          <div 
            className="bg-white h-full transition-all duration-1000 ease-out"
            style={{ width: `${recoveryProgress}%` }}
          />
        </div>
        <div className="text-[9px] text-zinc-600 mt-1 uppercase italic">
          目標: 90日 (システム完全再起動)
        </div>
      </div>
    </div>
  );
};

export default LockInStatus;
