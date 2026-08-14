import React, { useState } from 'react';
import { LottoBall } from './LottoBall';
import { ShieldAlert, Pin, Trash2, HelpCircle, CheckCircle2 } from 'lucide-react';

export function NumberSelector({
  fixedNumbers,
  setFixedNumbers,
  excludedNumbers,
  setExcludedNumbers,
}) {
  // Active selection mode: 'fixed' or 'excluded'
  const [activeMode, setActiveMode] = useState('excluded');

  const toggleNumber = (num) => {
    if (activeMode === 'fixed') {
      // If number is currently in excluded list, remove it from excluded first
      if (excludedNumbers.includes(num)) {
        setExcludedNumbers(excludedNumbers.filter((n) => n !== num));
      }

      if (fixedNumbers.includes(num)) {
        setFixedNumbers(fixedNumbers.filter((n) => n !== num));
      } else {
        if (fixedNumbers.length >= 5) {
          alert('고정 번호는 최대 5개까지 선택 가능합니다.');
          return;
        }
        setFixedNumbers([...fixedNumbers, num].sort((a, b) => a - b));
      }
    } else {
      // Excluded mode
      if (fixedNumbers.includes(num)) {
        setFixedNumbers(fixedNumbers.filter((n) => n !== num));
      }

      if (excludedNumbers.includes(num)) {
        setExcludedNumbers(excludedNumbers.filter((n) => n !== num));
      } else {
        if (excludedNumbers.length >= 10) {
          alert('제외 번호는 최대 10개까지 선택 가능합니다.');
          return;
        }
        setExcludedNumbers([...excludedNumbers, num].sort((a, b) => a - b));
      }
    }
  };

  const clearFixed = () => setFixedNumbers([]);
  const clearExcluded = () => setExcludedNumbers([]);
  const clearAll = () => {
    setFixedNumbers([]);
    setExcludedNumbers([]);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl backdrop-blur space-y-5">
      {/* Header & Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span>번호 설정 튜닝 (고정 & 제외 번호)</span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            자신만의 전략으로 고정할 번호와 제외할 번호를 직접 지정하세요.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={clearAll}
            disabled={fixedNumbers.length === 0 && excludedNumbers.length === 0}
            className="flex items-center gap-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:hover:bg-slate-800 text-xs font-semibold text-slate-300 rounded-xl transition border border-slate-700"
          >
            <Trash2 className="w-3.5 h-3.5" /> 전체 초기화
          </button>
        </div>
      </div>

      {/* Mode Selector Tabs */}
      <div className="grid grid-cols-2 gap-3">
        {/* Excluded Mode Tab */}
        <button
          type="button"
          onClick={() => setActiveMode('excluded')}
          className={`flex items-center justify-between p-3.5 rounded-xl border transition text-left ${
            activeMode === 'excluded'
              ? 'bg-rose-950/40 border-rose-500/50 ring-2 ring-rose-500/20 text-white shadow-lg'
              : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`p-2 rounded-lg ${
                activeMode === 'excluded'
                  ? 'bg-rose-500/20 text-rose-400'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold flex items-center gap-1.5">
                제외 번호 설정
                <span className="text-[10px] font-normal px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  {excludedNumbers.length} / 10
                </span>
              </div>
              <p className="text-[11px] text-slate-400">추첨 대상에서 완전히 제거</p>
            </div>
          </div>

          {excludedNumbers.length > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                clearExcluded();
              }}
              className="text-slate-400 hover:text-rose-400 p-1"
              title="제외 번호 초기화"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </button>

        {/* Fixed Mode Tab */}
        <button
          type="button"
          onClick={() => setActiveMode('fixed')}
          className={`flex items-center justify-between p-3.5 rounded-xl border transition text-left ${
            activeMode === 'fixed'
              ? 'bg-emerald-950/40 border-emerald-500/50 ring-2 ring-emerald-500/20 text-white shadow-lg'
              : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`p-2 rounded-lg ${
                activeMode === 'fixed'
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              <Pin className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold flex items-center gap-1.5">
                고정 번호 설정
                <span className="text-[10px] font-normal px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {fixedNumbers.length} / 5
                </span>
              </div>
              <p className="text-[11px] text-slate-400">모든 세트에 100% 필수 포함</p>
            </div>
          </div>

          {fixedNumbers.length > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                clearFixed();
              }}
              className="text-slate-400 hover:text-emerald-400 p-1"
              title="고정 번호 초기화"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </button>
      </div>

      {/* Selected Summary Chips */}
      <div className="bg-slate-950/80 rounded-xl p-3 border border-slate-800 text-xs space-y-2">
        <div className="flex items-center gap-2 flex-wrap min-h-[28px]">
          <span className="text-slate-400 font-semibold flex items-center gap-1">
            <Pin className="w-3.5 h-3.5 text-emerald-400" /> 고정 ({fixedNumbers.length}):
          </span>
          {fixedNumbers.length === 0 ? (
            <span className="text-slate-600 italic">없음</span>
          ) : (
            fixedNumbers.map((num) => (
              <span
                key={num}
                onClick={() => toggleNumber(num)}
                className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-500/20 text-emerald-300 font-bold rounded-lg border border-emerald-500/30 cursor-pointer hover:bg-rose-500/20 hover:text-rose-300 hover:border-rose-500/30 transition"
                title="클릭하여 해제"
              >
                {num} &times;
              </span>
            ))
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap min-h-[28px] border-t border-slate-900 pt-2">
          <span className="text-slate-400 font-semibold flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-400" /> 제외 ({excludedNumbers.length}):
          </span>
          {excludedNumbers.length === 0 ? (
            <span className="text-slate-600 italic">없음</span>
          ) : (
            excludedNumbers.map((num) => (
              <span
                key={num}
                onClick={() => toggleNumber(num)}
                className="inline-flex items-center gap-1 px-2 py-0.5 bg-rose-500/20 text-rose-300 font-bold rounded-lg border border-rose-500/30 cursor-pointer hover:bg-slate-700 transition"
                title="클릭하여 해제"
              >
                {num} &times;
              </span>
            ))
          )}
        </div>
      </div>

      {/* Grid of 1-45 Lotto Balls */}
      <div>
        <div className="flex items-center justify-between text-xs text-slate-400 mb-2 px-1">
          <span>
            현재 선택 모드:{' '}
            <strong
              className={activeMode === 'excluded' ? 'text-rose-400 font-bold' : 'text-emerald-400 font-bold'}
            >
              {activeMode === 'excluded' ? '제외 번호 클릭 지정 모드' : '고정 번호 클릭 지정 모드'}
            </strong>
          </span>
          <span className="text-[11px] text-slate-500">클릭 시 지정/해제 토글</span>
        </div>

        <div className="grid grid-cols-5 sm:grid-cols-9 gap-2.5 p-4 bg-slate-950/80 rounded-xl border border-slate-800 justify-items-center">
          {Array.from({ length: 45 }, (_, i) => i + 1).map((num) => {
            const isFixed = fixedNumbers.includes(num);
            const isExcluded = excludedNumbers.includes(num);
            return (
              <LottoBall
                key={num}
                number={num}
                size="md"
                isFixed={isFixed}
                isExcluded={isExcluded}
                onClick={toggleNumber}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default NumberSelector;
