import React from 'react';

export default function Logo({ variant = 'dark', size = 'md' }) {
  const isLight = variant === 'light';
  const sealSize =
    size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11 sm:w-12 sm:h-12';

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3 shrink-0 select-none">
      <div
        className={`${sealSize} rounded-full overflow-hidden shrink-0 bg-[#FAF8F3] ring-1 ${
          isLight ? 'ring-[#C68B3C]/60' : 'ring-[#3B2314]/15'
        } shadow-xs flex items-center justify-center`}
      >
        <img
          src="/images/clayton-logo.jpg"
          alt="Clayton Bakery & Cafe emblem"
          className="w-full h-full object-cover scale-[1.22]"
        />
      </div>

      <div className="flex flex-col justify-center leading-none">
        <span
          className={`font-serif font-bold tracking-tight text-lg sm:text-xl whitespace-nowrap ${
            isLight ? 'text-[#FDFBF7]' : 'text-[#2A1A10]'
          }`}
        >
          Clayton Bakery
        </span>
        <span
          className={`text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] mt-1 whitespace-nowrap ${
            isLight ? 'text-[#E3B469]' : 'text-[#8C5A2B]'
          }`}
        >
          &amp; Cafe · Clayton, NC
        </span>
      </div>
    </div>
  );
}
