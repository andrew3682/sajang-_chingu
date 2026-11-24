import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, MessageCircle, ArrowRight } from 'lucide-react';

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
    <div className="flex flex-col p-6 sm:p-10 space-y-8">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-extrabold text-blue-600 bg-blue-100/70 px-3 py-1 rounded-full">
          01_로그인 / 온보딩
        </span>
        <span className="text-xs text-slate-400 font-semibold">1 / 4 단계</span>
      </div>

      {/* Hero Content */}
      <div className="flex flex-col items-center text-center py-4">
        {/* Animated App Character/Mascot Icon */}
        <div className="relative mb-6">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-blue-600 to-sky-400 p-0.5 shadow-xl shadow-blue-500/25 flex items-center justify-center">
            <div className="w-full h-full bg-white rounded-[22px] flex flex-col items-center justify-center p-3">
              {/* Cute AI Face */}
              <div className="flex items-center space-x-4 mb-2">
                <div className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-bounce"></div>
                <div className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
              </div>
              <div className="w-6 h-3 border-b-2 border-blue-600 rounded-full"></div>
            </div>
          </div>
          <div className="absolute -top-1 -right-1 bg-amber-400 text-white p-1 rounded-full shadow-md animate-pulse">
            <Sparkles className="w-4 h-4" />
          </div>
        </div>

        <p className="text-xs sm:text-sm font-bold text-blue-600 tracking-tight mb-2">
          개인 사업하는 소상공인 사장님을 위한
        </p>

        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight mb-3">
          사장님의 매장이<br />
          <span className="text-blue-600">더 잘될 수 있도록</span>
        </h2>

        <p className="text-xs sm:text-sm text-slate-500 max-w-sm leading-relaxed font-normal">
          날씨부터 재고, 마케팅까지 매일 먼저 분석해 준비하는<br />
          초지역 AI 비서 웹 대시보드에 오신 것을 환영합니다.
        </p>
      </div>

      {/* CTA Buttons */}
      <div className="space-y-3 pt-2">
        <button
          onClick={handleKakaoLogin}
          className="w-full flex items-center justify-center space-x-2.5 py-4 px-4 bg-[#FEE500] hover:bg-[#FDD835] text-[#191919] font-bold rounded-2xl shadow-sm transition active:scale-[0.99] text-sm"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
          <span>카카오톡으로 3초 만에 시작하기</span>
        </button>

        <button
          onClick={handleOtherLogin}
          className="w-full py-3.5 px-4 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-2xl border border-slate-200 shadow-sm transition active:scale-[0.99] text-xs"
        >
          휴대폰 번호 또는 이메일로 시작
        </button>
      </div>
    </div>
  );
}
