import React from 'react';

/**
 * Returns exact ball color class according to Korean Lotto standards
 */
export function getBallColorClass(num) {
  if (num >= 1 && num <= 10) return 'ball-yellow';
  if (num >= 11 && num <= 20) return 'ball-blue';
  if (num >= 21 && num <= 30) return 'ball-red';
  if (num >= 31 && num <= 40) return 'ball-gray';
  if (num >= 41 && num <= 45) return 'ball-green';
  return 'ball-gray';
}

export function LottoBall({ number, size = 'md', isFixed = false, isExcluded = false, count = null, onClick = null, selected = false, mode = null }) {
  const colorClass = getBallColorClass(number);

  const sizeClasses = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-10 h-10 text-sm font-bold',
    lg: 'w-12 h-12 text-base font-extrabold',
    xl: 'w-14 h-14 text-lg font-black',
  };

  const isClickable = typeof onClick === 'function';

  return (
    <button
      type="button"
      onClick={isClickable ? () => onClick(number) : undefined}
      disabled={!isClickable}
      className={`
        relative rounded-full flex items-center justify-center transition-all duration-200 select-none
        ${sizeClasses[size] || sizeClasses.md}
        ${isExcluded ? 'ball-disabled opacity-40 line-through scale-90' : colorClass}
        ${isFixed ? 'ring-4 ring-emerald-400 ring-offset-2 ring-offset-slate-900 scale-105 z-10' : ''}
        ${selected && !isFixed && !isExcluded ? 'ring-2 ring-amber-400 scale-105 z-10' : ''}
        ${isClickable ? 'hover:scale-110 hover:shadow-lg cursor-pointer active:scale-95' : 'cursor-default'}
      `}
      title={`번호 ${number}${isFixed ? ' (고정)' : ''}${isExcluded ? ' (제외)' : ''}`}
    >
      <span className="drop-shadow-sm">{number}</span>

      {/* Badges for selector state */}
      {isFixed && (
        <span className="absolute -top-1 -right-1 bg-emerald-500 text-slate-950 font-black text-[9px] px-1 rounded-full border border-slate-900 shadow">
          고정
        </span>
      )}
      {isExcluded && (
        <span className="absolute -top-1 -right-1 bg-rose-600 text-white font-bold text-[9px] px-1 rounded-full border border-slate-900 shadow">
          제외
        </span>
      )}

      {/* Frequency count subscript if present */}
      {count !== null && (
        <span className="absolute -bottom-1 bg-slate-900/90 text-amber-300 font-mono text-[9px] px-1 rounded border border-slate-700">
          {count}회
        </span>
      )}
    </button>
  );
}

export default LottoBall;
