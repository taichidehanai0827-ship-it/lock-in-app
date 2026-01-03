
import React, { useState } from 'react';
import { JournalEntry } from '../types';

interface NightJournalProps {
  onSave: (entry: JournalEntry) => void;
}

const NightJournal: React.FC<NightJournalProps> = ({ onSave }) => {
  const [entry, setEntry] = useState({ gratitude: '', insight: '', plan: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!entry.gratitude && !entry.insight && !entry.plan) return;
    
    onSave({
      ...entry,
      date: new Date().toISOString()
    });
    setEntry({ gratitude: '', insight: '', plan: '' });
  };

  return (
    <div className="border border-white/20 p-6 bg-black">
      <div className="text-xs text-zinc-500 mb-4 tracking-widest uppercase">システムログ / NIGHT JOURNAL</div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-[10px] text-zinc-400 uppercase tracking-tighter block mb-1">01. 感謝 / GRATITUDE</label>
          <textarea 
            value={entry.gratitude}
            onChange={e => setEntry(prev => ({ ...prev, gratitude: e.target.value }))}
            className="w-full bg-black border border-white/10 p-2 text-xs text-white focus:outline-none focus:border-white/40 h-16 resize-none font-mono-jp"
            placeholder="今日感謝すべきこと..."
          />
        </div>
        <div>
          <label className="text-[10px] text-zinc-400 uppercase tracking-tighter block mb-1">02. 気づき / INSIGHT</label>
          <textarea 
            value={entry.insight}
            onChange={e => setEntry(prev => ({ ...prev, insight: e.target.value }))}
            className="w-full bg-black border border-white/10 p-2 text-xs text-white focus:outline-none focus:border-white/40 h-16 resize-none font-mono-jp"
            placeholder="得られた教訓や改善点..."
          />
        </div>
        <div>
          <label className="text-[10px] text-zinc-400 uppercase tracking-tighter block mb-1">03. 明日の計画 / PLAN</label>
          <textarea 
            value={entry.plan}
            onChange={e => setEntry(prev => ({ ...prev, plan: e.target.value }))}
            className="w-full bg-black border border-white/10 p-2 text-xs text-white focus:outline-none focus:border-white/40 h-16 resize-none font-mono-jp"
            placeholder="明日の最優先事項..."
          />
        </div>
        <button 
          type="submit"
          className="w-full py-3 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors"
        >
          記録をアーカイブ / ARCHIVE
        </button>
      </form>
    </div>
  );
};

export default NightJournal;
