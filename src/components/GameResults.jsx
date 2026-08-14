import React, { useState } from 'react';
import { LottoBall } from './LottoBall';
import { Sparkles, Copy, Check, Dices, Share2 } from 'lucide-react';

export function GameResults({ games, onGenerate, fixedCount = 0, excludedCount = 0 }) {
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedGameId, setCopiedGameId] = useState(null);

  const handleCopyAll = () => {
    if (!games || games.length === 0) return;

    const formattedText = games
      .map((g) => `[게임 ${g.id}] ${g.numbers.map((n) => String(n).padStart(2, '0')).join(', ')}`)
      .join('\n');

    navigator.clipboard.writeText(formattedText);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2500);
  };

  const handleCopySingle = (game) => {
    const formattedText = `[게임 ${game.id}] ${game.numbers
      .map((n) => String(n).padStart(2, '0'))
      .join(', ')}`;
    navigator.clipboard.writeText(formattedText);
    setCopiedGameId(game.id);
    setTimeout(() => setCopiedGameId(null), 2500);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl backdrop-blur space-y-6">
      {/* Top Generator Button Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-gradient-to-r from-amber-950/40 via-amber-900/30 to-amber-950/40 border border-amber-500/30 rounded-xl">
        <div>
          <h3 className="text-lg font-extrabold text-amber-300 flex items-center gap-2">
            <Dices className="w-5 h-5 text-amber-400" /> 통계 기반 가중치 5게임 자동 추출
          </h3>
          <p className="text-xs text-amber-200/80 mt-1">
            출현 빈도 가중치 확률 기반 + 고정({fixedCount}개) & 제외({excludedCount}개) 번호 자동 적용
          </p>
        </div>

        <button
          type="button"
          onClick={onGenerate}
          className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black rounded-xl shadow-lg hover:shadow-amber-500/20 active:scale-95 transition-all flex items-center justify-center gap-2 text-base cursor-pointer group"
        >
          <Sparkles className="w-5 h-5 fill-slate-950 text-slate-950 group-hover:rotate-12 transition-transform" />
          <span>5게임 번호 생성하기</span>
        </button>
      </div>

      {/* Generated Games List */}
      {games && games.length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-semibold text-slate-400">
              생성된 번호 조합 (A ~ E 5세트, 오름차순 정렬)
            </span>

            <button
              onClick={handleCopyAll}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition border ${
                copiedAll
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border-slate-700'
              }`}
            >
              {copiedAll ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" /> 5게임 전체 복사 완료!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-amber-400" /> 전체 5게임 복사
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {games.map((game) => (
              <div
                key={game.id}
                className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 bg-slate-950/80 border border-slate-800/90 rounded-xl hover:border-amber-500/30 transition group"
              >
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <span className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center font-extrabold text-sm shadow-inner">
                    {game.id}
                  </span>
                  <span className="text-xs font-bold text-slate-400 hidden xs:inline">게임</span>

                  <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto py-1">
                    {game.numbers.map((num, idx) => (
                      <LottoBall key={idx} number={num} size="md" />
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopySingle(game)}
                  className="w-full sm:w-auto flex items-center justify-center gap-1 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg text-xs font-semibold border border-slate-800 transition"
                  title="이 게임 조합 복사"
                >
                  {copiedGameId === game.id ? (
                    <span className="text-emerald-400 flex items-center gap-1">
                      <Check className="w-3 h-3" /> 복사됨
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-slate-400 hover:text-slate-200">
                      <Copy className="w-3 h-3" /> 복사
                    </span>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-8 text-center bg-slate-950/40 rounded-xl border border-dashed border-slate-800">
          <Dices className="w-10 h-10 text-slate-600 mx-auto mb-2" />
          <p className="text-slate-400 font-medium text-sm">
            아직 생성된 번호가 없습니다. [5게임 번호 생성하기] 버튼을 클릭하세요.
          </p>
        </div>
      )}
    </div>
  );
}

export default GameResults;
