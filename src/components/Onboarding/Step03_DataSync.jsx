import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, CloudRain, MapPin, Link2 } from 'lucide-react';

export default function Step03_DataSync() {
  const { setOnboardingStep, storeProfile, setStoreProfile, showToast, setAppMode, setActiveTab } = useApp();
  const [weatherSync, setWeatherSync] = useState(
    storeProfile.weatherConnected !== undefined ? storeProfile.weatherConnected : true
  );
  const [locationSync, setLocationSync] = useState(
    storeProfile.locationConnected !== undefined ? storeProfile.locationConnected : true
  );

  const handleStart = () => {
    setStoreProfile(prev => ({
      ...prev,
      weatherConnected: weatherSync,
      locationConnected: locationSync
    }));
    showToast('선택한 데이터가 안전하게 연동되었습니다.');
    // Move to completion screen or main dashboard
    setOnboardingStep(4);
  };

  return (
    <div className="flex flex-col min-h-[640px] h-full justify-between px-6 py-6 sm:px-8 sm:py-8 select-none">
      <div>
        {/* Top Circular Back Button */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => setOnboardingStep(2)}
            className="w-9 h-9 rounded-full bg-slate-100/90 hover:bg-slate-200 active:scale-95 flex items-center justify-center text-slate-700 transition"
            aria-label="이전 단계"
          >
            <ChevronLeft className="w-5 h-5 -ml-0.5" />
          </button>
        </div>

        {/* Section Heading */}
        <div className="space-y-1 mb-8">
          <span className="text-xs font-bold text-blue-600 tracking-tight">
            데이터 연결
          </span>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            어떤 데이터를 연결할까요?
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-medium">
            연결할수록 AI가 더 정확해져요.
          </p>
        </div>

        {/* Connection Toggle Cards List */}
        <div className="space-y-3.5">
          {/* Card 1: Weather & Regional Data */}
          <div className="p-4 rounded-2xl border border-slate-200/80 bg-white shadow-sm flex items-center justify-between transition hover:border-slate-300">
            <div className="flex items-center space-x-3.5">
              <div className="w-11 h-11 rounded-2xl bg-blue-50/90 flex items-center justify-center text-blue-600 shrink-0">
                <CloudRain className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">날씨 · 지역 데이터</h4>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">날씨 · 행사 · 유동인구 정보</p>
              </div>
            </div>

            {/* Toggle Switch */}
            <button
              type="button"
              onClick={() => setWeatherSync(!weatherSync)}
              className={`w-12 h-6 flex items-center rounded-full p-0.5 transition-colors duration-200 ease-in-out shrink-0 ${
                weatherSync ? 'bg-[#2563EB] justify-end' : 'bg-slate-200 justify-start'
              }`}
              aria-label="날씨 지역 데이터 연결 토글"
            >
              <div className="bg-white w-5 h-5 rounded-full shadow-md"></div>
            </button>
          </div>

          {/* Card 2: Store Location Info */}
          <div className="p-4 rounded-2xl border border-slate-200/80 bg-white shadow-sm flex items-center justify-between transition hover:border-slate-300">
            <div className="flex items-center space-x-3.5">
              <div className="w-11 h-11 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">매장 위치 정보</h4>
                <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">위치 기반 맞춤 서비스</p>
              </div>
            </div>

            {/* Toggle Switch */}
            <button
              type="button"
              onClick={() => setLocationSync(!locationSync)}
              className={`w-12 h-6 flex items-center rounded-full p-0.5 transition-colors duration-200 ease-in-out shrink-0 ${
                locationSync ? 'bg-[#2563EB] justify-end' : 'bg-slate-200 justify-start'
              }`}
              aria-label="매장 위치 정보 연결 토글"
            >
              <div className="bg-white w-5 h-5 rounded-full shadow-md"></div>
            </button>
          </div>
        </div>

        {/* Security / Encryption Notice */}
        <div className="flex items-center justify-center space-x-1.5 text-slate-400 text-xs mt-8">
          <Link2 className="w-3.5 h-3.5 text-slate-400" />
          <span>연결 정보는 안전하게 암호화돼요.</span>
        </div>
      </div>

      {/* Bottom Start Button */}
      <div className="pt-6">
        <button
          onClick={handleStart}
          type="button"
          className="w-full py-4 bg-[#2563EB] hover:bg-blue-700 active:scale-[0.99] text-white font-bold rounded-2xl shadow-lg shadow-blue-500/25 transition flex items-center justify-center space-x-1.5 text-sm tracking-tight"
        >
          <span>연결하고 시작하기</span>
          <span className="text-base font-normal">→</span>
        </button>
      </div>
    </div>
  );
}
