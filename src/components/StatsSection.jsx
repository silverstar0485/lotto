import React from 'react';
import { LottoBall } from './LottoBall';
import { Flame, Snowflake, BarChart3, RefreshCw, Trophy, Calendar } from 'lucide-react';

export function StatsSection({
  statsData,
  selectedRounds,
  setSelectedRounds,
  isLoading,
  onRefresh,
}) {
  if (isLoading) {
    return (
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-8 text-center backdrop-blur shadow-xl animate-pulse">
        <RefreshCw className="w-8 h-8 text-amber-400 animate-spin mx-auto mb-3" />
        <p className="text-slate-300 font-medium">최신 동행복권 당첨 통계 데이터를 불러오는 중...</p>
      </div>
    );
  }

  if (!statsData) {
    return (
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 text-center">
        <p className="text-rose-400">통계 데이터를 불러오지 못했습니다.</p>
        <button
          onClick={onRefresh}
          className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium transition"
        >
          <RefreshCw className="w-4 h-4" /> 다시 시도
        </button>
      </div>
    );
  }

  const { latestDraw, latestRound, totalRoundsAnalyzed, frequencies, hotNumbers, coldNumbers } =
    statsData;

  // Max count for frequency bar width calculation
  const maxCount = Math.max(...Object.values(frequencies || { 1: 1 }));

  return (
    <div className="space-y-6">
      {/* Top Banner: Latest Winning Round Info */}
      <div className="bg-gradient-to-r from-amber-950/40 via-slate-900 to-indigo-950/40 border border-amber-500/20 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/30">
              최신 당첨 회차
            </span>
            <h2 className="text-xl font-black text-white tracking-tight">제 {latestRound} 회</h2>
          </div>

          {latestDraw?.drwNoDate && (
            <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-700">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>{latestDraw.drwNoDate} 추첨</span>
            </div>
          )}
        </div>

        {/* Winner numbers display */}
        {latestDraw?.numbers && (
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3 my-2">
            {latestDraw.numbers.map((num, idx) => (
              <LottoBall key={idx} number={num} size="lg" />
            ))}
            <span className="text-2xl text-slate-500 font-bold px-1">+</span>
            <div className="relative">
              <LottoBall number={latestDraw.bonusNo} size="lg" />
              <span className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[10px] font-bold text-amber-400 whitespace-nowrap">
                보너스
              </span>
            </div>
          </div>
        )}

        {latestDraw?.firstWinamnt > 0 && (
          <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1 text-amber-300 font-semibold">
              <Trophy className="w-4 h-4" /> 1등 당첨금 (1인당)
            </span>
            <span className="font-mono text-sm font-bold text-emerald-400">
              {(latestDraw.firstWinamnt / 100000000).toFixed(1)} 억원
              <span className="text-slate-400 text-xs font-normal ml-1">
                ({latestDraw.firstPrzwnerCo}명)
              </span>
            </span>
          </div>
        )}
      </div>

      {/* Control bar & Hot/Cold stats */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold text-white">번호별 출현 빈도 통계</h3>
            <span className="text-xs text-slate-400 bg-slate-800 px-2.5 py-0.5 rounded-full border border-slate-700">
              최근 {totalRoundsAnalyzed}회 분석
            </span>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 p-1 rounded-xl border border-slate-800">
            {[20, 30, 50].map((r) => (
              <button
                key={r}
                onClick={() => setSelectedRounds(r)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition ${
                  selectedRounds === r
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                최근 {r}회
              </button>
            ))}
            <button
              onClick={onRefresh}
              title="데이터 새로고침"
              className="p-1 text-slate-400 hover:text-amber-400 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Hot / Cold Top Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Hot Numbers */}
          <div className="bg-gradient-to-br from-rose-950/30 to-amber-950/20 border border-rose-500/20 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3 text-rose-400 text-xs font-bold uppercase tracking-wider">
              <Flame className="w-4 h-4 fill-rose-500 text-rose-500" />
              <span>HOT NUMBERS (최다 출현 TOP 5)</span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {hotNumbers.slice(0, 5).map((item) => (
                <div key={item.number} className="flex flex-col items-center gap-1">
                  <LottoBall number={item.number} size="md" />
                  <span className="text-[10px] font-mono text-rose-300 font-semibold">
                    {item.count}회
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Cold Numbers */}
          <div className="bg-gradient-to-br from-cyan-950/30 to-slate-900 border border-cyan-500/20 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3 text-cyan-400 text-xs font-bold uppercase tracking-wider">
              <Snowflake className="w-4 h-4 text-cyan-400" />
              <span>COLD NUMBERS (최저 출현 TOP 5)</span>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {coldNumbers.slice(0, 5).map((item) => (
                <div key={item.number} className="flex flex-col items-center gap-1">
                  <LottoBall number={item.number} size="md" />
                  <span className="text-[10px] font-mono text-cyan-300 font-semibold">
                    {item.count}회
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Heatmap Grid 1 to 45 */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs text-slate-400 px-1">
            <span>전체 1~45 번호별 출현 횟수 히트맵</span>
            <span className="text-[11px] text-slate-500">
              * 가중치 알고리즘: 출현 횟수 + Base Weight
            </span>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-9 gap-2 p-3 bg-slate-950/60 rounded-xl border border-slate-800">
            {Array.from({ length: 45 }, (_, i) => i + 1).map((num) => {
              const count = frequencies[num] || 0;
              const ratio = maxCount > 0 ? (count / maxCount) * 100 : 0;
              return (
                <div
                  key={num}
                  className="flex flex-col items-center p-1.5 rounded-lg bg-slate-900/80 border border-slate-800/80 hover:border-amber-500/40 transition group"
                >
                  <LottoBall number={num} size="sm" />
                  <span className="text-[10px] font-mono text-slate-300 font-bold mt-1">
                    {count}회
                  </span>
                  {/* Visual mini bar indicator */}
                  <div className="w-full bg-slate-800 h-1 rounded-full mt-1 overflow-hidden">
                    <div
                      className="bg-amber-400 h-full transition-all duration-300 group-hover:bg-amber-300"
                      style={{ width: `${ratio}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatsSection;
