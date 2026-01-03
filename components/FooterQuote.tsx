
import React, { useState, useEffect } from 'react';
import { WARRIOR_QUOTES } from '../constants';

const FooterQuote: React.FC = () => {
  const [quote, setQuote] = useState('');

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * WARRIOR_QUOTES.length);
    setQuote(WARRIOR_QUOTES[randomIndex]);
  }, []);

  return (
    <div className="w-full border-t border-white/10 py-4 px-6 bg-black flex justify-center items-center overflow-hidden">
      <div className="flex gap-4 items-center">
        <span className="text-zinc-700 text-[10px] tracking-widest uppercase shrink-0">Philosophy //</span>
        <p className="text-[11px] text-zinc-400 tracking-wider text-center">
          {quote}
        </p>
      </div>
    </div>
  );
};

export default FooterQuote;
