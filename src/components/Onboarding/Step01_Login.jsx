import React from 'react';
import { useApp } from '../../context/AppContext';

export default function Step01_Login() {
  const { setOnboardingStep, showToast } = useApp();

  const handleKakaoLogin = () => {
    showToast('카카오 계정으로 간편 인증되었습니다.');
    setOnboardingStep(2);
  };

  const handleOtherLogin = () => {
    showToast('간편 휴대폰 인증으로 계속합니다.');
    setOnboardingStep(2);
  };

  return (
    <div className="flex flex-col min-h-[640px] h-full justify-between px-6 py-6 sm:px-8 sm:py-8 select-none">
      {/* Top Header Logo */}
      <div className="flex items-center space-x-2 pt-1">
        <div className="w-7 h-7 rounded-xl bg-gradient-to-b from-blue-500 to-blue-600 flex items-center justify-center shadow-sm shadow-blue-500/20">
          <div className="w-5 h-5 bg-white rounded-lg flex flex-col items-center justify-center p-0.5">
            <div className="flex space-x-1.5 mb-0.5">
              <span className="w-1 h-1 rounded-full bg-blue-600"></span>
              <span className="w-1 h-1 rounded-full bg-blue-600"></span>
            </div>
            <div className="w-2.5 h-1 border-b-[1.5px] border-blue-600 rounded-full"></div>
          </div>
        </div>
        <span className="text-base font-black tracking-tight text-slate-900">사장친구</span>
      </div>

      {/* Center Hero Area */}
      <div className="flex flex-col items-center text-center my-auto py-8">
        {/* Blue Mascot Icon Badge */}
        <div className="relative mb-8">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-[32px] bg-gradient-to-b from-[#3B82F6] to-[#1D4ED8] p-1 shadow-2xl shadow-blue-500/30 flex items-center justify-center">
            <div className="w-full h-full bg-white rounded-[28px] flex flex-col items-center justify-center shadow-inner">
              {/* Cute Mascot Face */}
              <div className="flex space-x-4 mb-2.5">
                <div className="w-2 h-2.5 bg-slate-800 rounded-full"></div>
                <div className="w-2 h-2.5 bg-slate-800 rounded-full"></div>
              </div>
              <div className="w-6 h-3 border-b-[2.5px] border-slate-800 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Catchphrase & Subtitle */}
        <p className="text-sm font-bold text-blue-600 tracking-tight mb-2.5">
          개인 사업하는 사장님을 위한
        </p>

        <h1 className="text-2xl sm:text-[28px] font-black text-slate-900 leading-snug tracking-tight mb-4">
          사장님의 매장이<br />
          <span className="text-[#2563EB]">더 잘될 수 있도록</span>
        </h1>

        <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed max-w-xs">
          날씨부터 재고, 마케팅까지<br />
          매일 먼저 준비하는 AI 비서예요.
        </p>
      </div>

      {/* Bottom Login Buttons */}
      <div className="space-y-3 pt-4">
        {/* Kakao Login Button */}
        <button
          onClick={handleKakaoLogin}
          type="button"
          className="w-full flex items-center justify-center space-x-2 py-4 px-4 bg-[#FEE500] hover:bg-[#FDD835] active:scale-[0.99] text-[#191919] font-bold rounded-2xl shadow-sm transition duration-150 text-sm"
        >
          {/* Kakao Talk Speech Bubble Icon */}
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12 3C6.477 3 2 6.477 2 10.767c0 2.766 1.83 5.19 4.606 6.55l-1.173 4.316a.5.5 0 0 0 .74.558l5.068-3.346c.25.016.503.024.759.024 5.523 0 10-3.477 10-7.767C22 6.477 17.523 3 12 3z" />
          </svg>
          <span className="tracking-tight">카카오톡으로 로그인</span>
        </button>

        {/* Other Method Button */}
        <button
          onClick={handleOtherLogin}
          type="button"
          className="w-full py-4 px-4 bg-white hover:bg-slate-50 active:scale-[0.99] text-slate-700 font-bold rounded-2xl border border-slate-200/90 shadow-sm transition duration-150 text-sm tracking-tight"
        >
          다른 방법으로 로그인
        </button>
      </div>
    </div>
  );
}
