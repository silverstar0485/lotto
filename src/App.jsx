import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { StatsSection } from './components/StatsSection';
import { NumberSelector } from './components/NumberSelector';
import { GameResults } from './components/GameResults';
import { generateWeightedLottoGames } from './utils/weightedSampling';
import { Dices, Sparkles, RefreshCw, AlertCircle, ShieldCheck } from 'lucide-react';

export function App() {
  const [statsData, setStatsData] = useState(null);
  const [selectedRounds, setSelectedRounds] = useState(30);
  const [isLoadingStats, setIsLoadingStats] = useState(true);

  const [fixedNumbers, setFixedNumbers] = useState([]);
  const [excludedNumbers, setExcludedNumbers] = useState([]);
  const [generatedGames, setGeneratedGames] = useState([]);
  const [errorMsg, setErrorMsg] = useState(null);

  // Fetch stats from backend Express API proxy
  const fetchStats = async () => {
    setIsLoadingStats(true);
    setErrorMsg(null);
    try {
      const res = await axios.get(`/api/lotto/stats?rounds=${selectedRounds}`);
      if (res.data && res.data.success) {
        setStatsData(res.data);
      } else {
        setErrorMsg('통계 데이터를 불러오지 못했습니다.');
      }
    } catch (err) {
      console.error('API call error:', err);
      // Fallback mock statistics if backend server is starting up or offline
      setErrorMsg('백엔드 프록시 서버 연결을 확인 중입니다.');
    } finally {
      setIsLoadingStats(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [selectedRounds]);

  // Handle generating 5 games
  const handleGenerate = () => {
    setErrorMsg(null);
    try {
      const frequencies = statsData?.frequencies || {};
      const games = generateWeightedLottoGames(frequencies, fixedNumbers, excludedNumbers, 1);
      setGeneratedGames(games);
    } catch (err) {
      setErrorMsg(err.message || '번호 생성 중 오류가 발생했습니다.');
    }
  };

  // Initial auto-generation once stats are loaded
  useEffect(() => {
    if (statsData && generatedGames.length === 0) {
      handleGenerate();
    }
  }, [statsData]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      {/* Top Header */}
      <header className="border-b border-slate-800/80 bg-slate-900/60 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 flex items-center justify-center font-black text-xl shadow-lg shadow-amber-500/20">
              🎰
            </div>
            <div>
              <h1 className="text-lg font-black text-white tracking-tight flex items-center gap-2">
                스마트 로또 6/45
                <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full">
                  통계 가중치 엔진
                </span>
              </h1>
              <p className="text-xs text-slate-400">
                동행복권 최근 당첨 통계 기반 + 가중치 확률 추첨 알고리즘
              </p>
            </div>
          </div>

          <button
            onClick={fetchStats}
            disabled={isLoadingStats}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl border border-slate-700 transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingStats ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">통계 동기화</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8 flex-1 w-full">
        {/* Error Alert if any */}
        {errorMsg && (
          <div className="bg-rose-950/60 border border-rose-500/40 text-rose-300 p-4 rounded-xl flex items-center justify-between text-sm shadow-lg">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
            <button
              onClick={() => setErrorMsg(null)}
              className="text-xs text-rose-400 underline ml-4 hover:text-rose-200"
            >
              닫기
            </button>
          </div>
        )}

        {/* 1. Results Generator Section (Placed prominently at top or second) */}
        <section>
          <GameResults
            games={generatedGames}
            onGenerate={handleGenerate}
            fixedCount={fixedNumbers.length}
            excludedCount={excludedNumbers.length}
          />
        </section>

        {/* 2. Number Tuning (Fixed / Excluded Settings) */}
        <section>
          <NumberSelector
            fixedNumbers={fixedNumbers}
            setFixedNumbers={setFixedNumbers}
            excludedNumbers={excludedNumbers}
            setExcludedNumbers={setExcludedNumbers}
          />
        </section>

        {/* 3. Realtime DHLottery Stats & Heatmap */}
        <section>
          <StatsSection
            statsData={statsData}
            selectedRounds={selectedRounds}
            setSelectedRounds={setSelectedRounds}
            isLoading={isLoadingStats}
            onRefresh={fetchStats}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-900/40 py-6 text-center text-xs text-slate-500 space-y-1">
        <p className="flex items-center justify-center gap-1">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>본 서비스는 동행복권 공공 데이터를 기반으로 가중치 통계 알고리즘을 제공합니다.</span>
        </p>
        <p>© 2026 Smart Lotto Generator. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
