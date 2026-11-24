import React from 'react';
import { useApp } from '../../context/AppContext';
import { Check, Store, Link2, Sparkles, ArrowRight } from 'lucide-react';

export default function Step04_Complete() {
  const { storeProfile, setAppMode, setActiveTab } = useApp();

  const handleGoToDashboard = () => {
    setAppMode('main');
    setActiveTab('home');
  };

  return (
    <div className="flex flex-col p-6 sm:p-10 space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
          설정 완료
        </span>
        <span className="text-xs font-semibold text-slate-400">4 / 4 단계</span>
      </div>

      {/* Main Success Content */}
      <div className="flex flex-col items-center text-center py-2">
        {/* Success Mascot Icon with Green Check */}
        <div className="relative mb-5">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-blue-600 to-sky-400 p-0.5 shadow-xl shadow-blue-500/25 flex items-center justify-center">
            <div className="w-full h-full bg-white rounded-[22px] flex flex-col items-center justify-center p-3">
              <div className="flex items-center space-x-3 mb-2">
                <div className="w-2.5 h-2.5 bg-blue-600 rounded-full"></div>
                <div className="w-2.5 h-2.5 bg-blue-600 rounded-full"></div>
              </div>
              <div className="w-5 h-2.5 border-b-2 border-blue-600 rounded-full"></div>
            </div>
          </div>
          {/* Green Check Badge */}
          <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1 rounded-full shadow-lg ring-4 ring-white">
            <Check className="w-4 h-4 stroke-[3]" />
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
          매장 맞춤 설정 완료!
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-sm leading-relaxed">
          {storeProfile.representativeName} 사장님의 매장을 위한<br />
          초지역 날씨, 행사, 재고 분석이 준비되었습니다.
        </p>
      </div>

      {/* Summary Card */}
      <div className="w-full bg-blue-50/60 rounded-2xl border border-blue-100 p-4 space-y-3">
        {/* Store Info */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
            <Store className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-bold text-slate-900 truncate">
              {storeProfile.storeName || '사장친구 카페'}
            </h4>
            <p className="text-xs text-slate-500 truncate">
              {storeProfile.category || '카페 · 음료'} · {storeProfile.address}
            </p>
          </div>
        </div>

        <div className="h-px bg-blue-100"></div>

        {/* Sync Services */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
            <Link2 className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900">데이터 연결 상태</h4>
            <p className="text-xs text-slate-500">
              실시간 기상청 날씨, 서울 마라톤 행사 일정 및 테헤란로 상권 데이터 연동
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="pt-2">
        <button
          onClick={handleGoToDashboard}
          className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/25 transition active:scale-[0.99] flex items-center justify-center space-x-2 text-sm"
        >
          <span>사장친구 웹 대시보드로 이동하기</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
