import React from 'react';
import { useApp } from '../../context/AppContext';
import { Check, Store, Link2, ArrowRight } from 'lucide-react';

export default function Step04_Complete() {
  const { storeProfile, setAppMode, setActiveTab } = useApp();

  const handleGoToDashboard = () => {
    setAppMode('main');
    setActiveTab('home');
  };

  return (
    <div className="flex flex-col min-h-[640px] h-full justify-between px-6 py-6 sm:px-8 sm:py-8 select-none">
      <div>
        {/* Top Header */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
            설정 완료
          </span>
          <span className="text-xs font-semibold text-slate-400">4 / 4 단계</span>
        </div>

        {/* Main Success Content */}
        <div className="flex flex-col items-center text-center py-4">
          {/* Success Mascot Icon with Green Check */}
          <div className="relative mb-5">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#3B82F6] to-[#1D4ED8] p-0.5 shadow-xl shadow-blue-500/25 flex items-center justify-center">
              <div className="w-full h-full bg-white rounded-[22px] flex flex-col items-center justify-center p-3">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-2 h-2.5 bg-slate-800 rounded-full"></div>
                  <div className="w-2 h-2.5 bg-slate-800 rounded-full"></div>
                </div>
                <div className="w-5 h-2.5 border-b-2 border-slate-800 rounded-full"></div>
              </div>
            </div>
            {/* Green Check Badge */}
            <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-1 rounded-full shadow-lg ring-4 ring-white">
              <Check className="w-4 h-4 stroke-[3]" />
            </div>
          </div>

          <h2 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">
            매장 맞춤 설정 완료!
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed">
            <span className="text-slate-800 font-bold">{storeProfile.representativeName} 사장님</span>의 매장을 위한<br />
            초지역 날씨, 상권 행사, 재고 분석이 준비되었습니다.
          </p>
        </div>

        {/* Summary Card */}
        <div className="w-full bg-blue-50/70 rounded-2xl border border-blue-100 p-4 space-y-3.5 mt-2">
          {/* Store Info */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
              <Store className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                {storeProfile.storeName || '사장친구 카페'}
              </h4>
              <p className="text-[11px] sm:text-xs text-slate-500 truncate mt-0.5">
                {storeProfile.category || '카페 · 음료'} · {storeProfile.address}
              </p>
            </div>
          </div>

          <div className="h-px bg-blue-100/80"></div>

          {/* Sync Services */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
              <Link2 className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-slate-900">데이터 연결 완료</h4>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                실시간 기상청 날씨, 행사 일정 및 상권 데이터 연동
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Button */}
      <div className="pt-6">
        <button
          onClick={handleGoToDashboard}
          type="button"
          className="w-full py-4 bg-[#2563EB] hover:bg-blue-700 active:scale-[0.99] text-white font-bold rounded-2xl shadow-lg shadow-blue-500/25 transition flex items-center justify-center space-x-2 text-sm tracking-tight"
        >
          <span>사장친구 웹 대시보드로 이동하기</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
