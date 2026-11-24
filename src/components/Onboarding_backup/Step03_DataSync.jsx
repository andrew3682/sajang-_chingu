import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, CloudSun, MapPin, ChevronDown, Check, ArrowRight } from 'lucide-react';

export default function Step03_DataSync() {
  const { setOnboardingStep, storeProfile, setStoreProfile, showToast } = useApp();
  const [weatherSync, setWeatherSync] = useState(storeProfile.weatherConnected);
  const [locationSync, setLocationSync] = useState(storeProfile.locationConnected);
  const [showDetails, setShowDetails] = useState(false);

  const handleNext = () => {
    setStoreProfile(prev => ({
      ...prev,
      weatherConnected: weatherSync,
      locationConnected: locationSync
    }));
    showToast('선택한 데이터 연동이 완료되었습니다.');
    setOnboardingStep(4);
  };

  return (
    <div className="flex flex-col p-6 sm:p-10 space-y-6">
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={() => setOnboardingStep(2)}
            className="p-1 -ml-1 text-slate-500 hover:text-slate-900 transition flex items-center space-x-1"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="text-xs font-bold">이전</span>
          </button>
          <span className="text-xs font-semibold text-slate-400">3 / 4 단계</span>
        </div>

        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full">
          데이터 연동 설정
        </span>
        <h2 className="text-2xl font-black text-slate-900 leading-snug mt-2">
          어떤 외부 데이터를 연결할까요?
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          초지역 데이터를 연결할수록 AI의 매출 예측과 발주 추천 정확도가 높아집니다.
        </p>
      </div>

      {/* Sync Toggle Cards */}
      <div className="space-y-3">
        {/* Weather & Local Data */}
        <div className="p-4 rounded-2xl border border-slate-200/90 bg-white shadow-sm flex items-center justify-between">
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600 shrink-0">
              <CloudSun className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">날씨 · 상권 축제 데이터</h4>
              <p className="text-xs text-slate-500 mt-0.5">기상청 실시간 예보 및 지자체 문화 행사/마라톤 일정</p>
            </div>
          </div>
          {/* Toggle Switch */}
          <button
            onClick={() => setWeatherSync(!weatherSync)}
            className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ease-in-out shrink-0 ${weatherSync ? 'bg-blue-600 justify-end' : 'bg-slate-200 justify-start'
              }`}
          >
            <div className="bg-white w-4 h-4 rounded-full shadow-md"></div>
          </button>
        </div>

        {/* Store Location Info */}
        <div className="p-4 rounded-2xl border border-slate-200/90 bg-white shadow-sm flex items-center justify-between">
          <div className="flex items-center space-x-3.5">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500 shrink-0">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">매장 정밀 위치 정보</h4>
              <p className="text-xs text-slate-500 mt-0.5">반경 500m 이내 유동인구 밀도 및 이동 동선 분석</p>
            </div>
          </div>
          {/* Toggle Switch */}
          <button
            onClick={() => setLocationSync(!locationSync)}
            className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ease-in-out shrink-0 ${locationSync ? 'bg-blue-600 justify-end' : 'bg-slate-200 justify-start'
              }`}
          >
            <div className="bg-white w-4 h-4 rounded-full shadow-md"></div>
          </button>
        </div>
      </div>

      {/* Details Accordion */}
      <div className="text-center pt-1">
        <button
          type="button"
          onClick={() => setShowDetails(!showDetails)}
          className="inline-flex items-center space-x-1 text-xs text-slate-500 hover:text-slate-800"
        >
          <span>연동 권한은 설정에서 언제든 끄고 켤 수 있습니다</span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showDetails ? 'rotate-180' : ''}`} />
        </button>

        {showDetails && (
          <div className="mt-3 p-4 bg-slate-50 rounded-2xl text-left text-xs text-slate-500 leading-relaxed border border-slate-200/60 animate-in fade-in">
            개인정보 보호법에 따라 매장 주소 데이터는 외부로 전송되지 않고 안전하게 암호화 처리되며, 상권 분석 목적으로만 제한 활용됩니다.
          </div>
        )}
      </div>

      <div className="pt-2">
        <button
          onClick={handleNext}
          className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/25 transition active:scale-[0.99] flex items-center justify-center space-x-2 text-sm"
        >
          <span>연동 완료하고 대시보드 준비하기</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
