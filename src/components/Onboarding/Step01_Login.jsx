
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { supabase } from '../../lib/supabase';

export default function Step01_Login() {
  const { setOnboardingStep, showToast } = useApp();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authMode, setAuthMode] = useState('login');
  const [loading, setLoading] = useState(false);

  // 이메일 회원가입
  const handleSignUp = async () => {
    if (!email.trim() || !password.trim()) {
      showToast('이메일과 비밀번호를 입력해 주세요.');
      return;
    }

    if (password.length < 6) {
      showToast('비밀번호는 6자 이상 입력해 주세요.');
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password: password,
      });

      if (error) throw error;

      if (data.session) {
        showToast('회원가입이 완료되었습니다!');
        setOnboardingStep(2);
      } else {
        showToast('인증 메일을 확인한 후 로그인해 주세요.');
        setAuthMode('login');
      }
    } catch (error) {
      showToast(error.message || '회원가입에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  // 이메일 로그인
  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      showToast('이메일과 비밀번호를 입력해 주세요.');
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password,
      });

      if (error) throw error;

      if (data.session) {
        showToast('로그인되었습니다!');
        setOnboardingStep(2);
      }
    } catch (error) {
      showToast(error.message || '로그인에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  // 아직 구현하지 않은 카카오 로그인
  const handleKakaoLogin = () => {
    showToast('카카오톡 로그인은 아직 준비 중입니다.');
  };

  return (
    <div className="flex flex-col min-h-[640px] h-full justify-between px-6 py-6 sm:px-8 sm:py-8 select-none">

      {/* 상단 로고 */}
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
        <span className="text-base font-black tracking-tight text-slate-900">
          사장친구
        </span>
      </div>

      {/* 중앙 소개 영역 */}
      <div className="flex flex-col items-center text-center my-auto py-6">

        <div className="relative mb-6">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-[32px] bg-gradient-to-b from-[#3B82F6] to-[#1D4ED8] p-1 shadow-2xl shadow-blue-500/30 flex items-center justify-center">
            <div className="w-full h-full bg-white rounded-[28px] flex flex-col items-center justify-center shadow-inner">
              <div className="flex space-x-4 mb-2.5">
                <div className="w-2 h-2.5 bg-slate-800 rounded-full"></div>
                <div className="w-2 h-2.5 bg-slate-800 rounded-full"></div>
              </div>
              <div className="w-6 h-3 border-b-[2.5px] border-slate-800 rounded-full"></div>
            </div>
          </div>
        </div>

        <p className="text-sm font-bold text-blue-600 tracking-tight mb-2.5">
          개인 사업하는 사장님을 위한
        </p>

        <h1 className="text-2xl sm:text-[28px] font-black text-slate-900 leading-snug tracking-tight mb-3">
          사장님의 매장이<br />
          <span className="text-[#2563EB]">더 잘될 수 있도록</span>
        </h1>

        <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed">
          날씨부터 재고, 마케팅까지<br />
          매일 먼저 준비하는 AI 비서예요.
        </p>
      </div>

      {/* 로그인 및 회원가입 영역 */}
      <div className="space-y-3 pt-4">

        <div className="text-center mb-3">
          <p className="text-lg font-bold text-slate-900">
            {authMode === 'login' ? '이메일 로그인' : '이메일 회원가입'}
          </p>
          <p className="text-xs text-slate-400 mt-1">
            사장친구 서비스를 이용해 보세요.
          </p>
        </div>

        {/* 이메일 입력 */}
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="이메일 주소"
          autoComplete="email"
          className="w-full py-3.5 px-4 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500"
        />

        {/* 비밀번호 입력 */}
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="비밀번호 (6자 이상)"
          autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
          className="w-full py-3.5 px-4 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500"
        />

        {/* 로그인 / 회원가입 버튼 */}
        <button
          type="button"
          onClick={authMode === 'login' ? handleLogin : handleSignUp}
          disabled={loading}
          className="w-full py-4 px-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold rounded-2xl shadow-sm transition text-sm"
        >
          {loading
            ? '처리 중...'
            : authMode === 'login'
              ? '이메일로 로그인'
              : '회원가입하기'}
        </button>

        {/* 로그인 / 회원가입 전환 */}
        <button
          type="button"
          onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
          disabled={loading}
          className="w-full py-2 text-sm font-semibold text-blue-600"
        >
          {authMode === 'login'
            ? '아직 계정이 없으신가요? 회원가입'
            : '이미 계정이 있으신가요? 로그인'}
        </button>

        {/* 구분선 */}
        <div className="flex items-center gap-3 py-1">
          <div className="flex-1 h-px bg-slate-200"></div>
          <span className="text-xs text-slate-400">또는</span>
          <div className="flex-1 h-px bg-slate-200"></div>
        </div>

        {/* 카카오톡 버튼 - 아직 인증 미구현 */}
        <button
          onClick={handleKakaoLogin}
          type="button"
          className="w-full flex items-center justify-center space-x-2 py-4 px-4 bg-[#FEE500] hover:bg-[#FDD835] active:scale-[0.99] text-[#191919] font-bold rounded-2xl shadow-sm transition duration-150 text-sm"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12 3C6.477 3 2 6.477 2 10.767c0 2.766 1.83 5.19 4.606 6.55l-1.173 4.316a.5.5 0 0 0 .74.558l5.068-3.346c.25.016.503.024.759.024 5.523 0 10-3.477 10-7.767C22 6.477 17.523 3 12 3z" />
          </svg>
          <span className="tracking-tight">카카오톡으로 로그인</span>
        </button>

        <p className="text-center text-xs text-slate-400">
          카카오톡 로그인은 아직 준비 중입니다.
        </p>

      </div>
    </div>
  );
}
