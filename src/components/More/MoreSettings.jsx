import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Store,
  Settings,
  Bell,
  Database,
  HelpCircle,
  FileText,
  LogOut,
  ChevronRight,
  CheckCircle,
  Sparkles,
  Smartphone,
  ExternalLink,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import TopHeader from '../Common/TopHeader';

export default function MoreSettings() {
  const { storeProfile, setAppMode, setOnboardingStep, showToast } = useApp();
  const [alarmToggle, setAlarmToggle] = useState(true);
  const [aiAutoBriefing, setAiAutoBriefing] = useState(true);

  const handleRestartOnboarding = () => {
    setOnboardingStep(1);
    setAppMode('onboarding');
    showToast('온보딩 화면으로 전환되었습니다.');
  };

  return (
    <div className="space-y-6">
      <TopHeader
        title="매장 관리 및 환경설정"
        subtitle="기본 정보 및 AI 비서 작동 설정"
      />

      {/* Store Profile Banner Card */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 shadow-sm">
            <Store className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-xl font-black text-slate-900">
                {storeProfile.storeName || '사장친구 카페'}
              </h3>
              <span className="px-2.5 py-0.5 text-xs font-bold bg-blue-100 text-blue-700 rounded-md">
                영업 중
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              대표자: {storeProfile.representativeName} · 업종: {storeProfile.category} · 주소: {storeProfile.address}
            </p>
            <div className="flex items-center space-x-2 mt-2 text-xs text-emerald-600 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>초지역 날씨 및 행사 데이터 정상 연동 중</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => showToast('가게 기본 정보 수정 팝업을 엽니다.')}
          className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition self-start sm:self-auto shrink-0"
        >
          매장 정보 수정
        </button>
      </div>

      {/* Multi-Column Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Section 1: Store & Data Sync */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
          <h4 className="text-sm font-black text-slate-900 flex items-center space-x-2">
            <Database className="w-4 h-4 text-blue-600" />
            <span>가게 및 외부 데이터 연동</span>
          </h4>

          <div className="divide-y divide-slate-100 text-xs">
            <button
              onClick={() => showToast('기상청 및 지자체 축제 연동이 활성화되어 있습니다.')}
              className="w-full py-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition px-2 rounded-xl"
            >
              <div>
                <p className="font-bold text-slate-900">날씨 및 상권 축제 데이터</p>
                <p className="text-slate-400 text-[11px]">반경 500m 이내 유동인구 및 기상 실시간 수집</p>
              </div>
              <span className="text-emerald-600 font-bold">연결됨</span>
            </button>

            <button
              onClick={() => showToast('식자재 거래명세서 OCR 매칭 이력을 조회합니다.')}
              className="w-full py-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition px-2 rounded-xl"
            >
              <div>
                <p className="font-bold text-slate-900">식자재 재고/발주 수기 관리</p>
                <p className="text-slate-400 text-[11px]">누적 42건의 품목 데이터 보관 중</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              onClick={() => showToast('포스(POS) 및 배달앱 매출 연동 설정창입니다.')}
              className="w-full py-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition px-2 rounded-xl"
            >
              <div>
                <p className="font-bold text-slate-900">POS 매출 데이터 연동</p>
                <p className="text-slate-400 text-[11px]">일일 마감 매출 자동 수집 및 오차 보정</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Section 2: AI Assistant Settings */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
          <h4 className="text-sm font-black text-slate-900 flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>AI 비서 맞춤 설정</span>
          </h4>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl">
              <div>
                <p className="font-bold text-slate-900">매일 아침 8시 AI 장사 브리핑</p>
                <p className="text-slate-400 text-[11px]">당일 날씨, 주변 행사 및 추천 발주 알림</p>
              </div>
              <button
                onClick={() => {
                  setAiAutoBriefing(!aiAutoBriefing);
                  showToast(aiAutoBriefing ? '아침 브리핑이 비활성화되었습니다.' : '아침 브리핑이 활성화되었습니다.');
                }}
                className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${aiAutoBriefing ? 'bg-blue-600 justify-end' : 'bg-slate-300 justify-start'
                  }`}
              >
                <div className="bg-white w-4 h-4 rounded-full shadow-md"></div>
              </button>
            </div>

            <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl">
              <div>
                <p className="font-bold text-slate-900">재고 부족 선제 경고 알림</p>
                <p className="text-slate-400 text-[11px]">주말 예상 소비량 대비 2일 전 자동 경보</p>
              </div>
              <button
                onClick={() => {
                  setAlarmToggle(!alarmToggle);
                  showToast(alarmToggle ? '재고 경보가 꺼졌습니다.' : '재고 경보가 켜졌습니다.');
                }}
                className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${alarmToggle ? 'bg-blue-600 justify-end' : 'bg-slate-300 justify-start'
                  }`}
              >
                <div className="bg-white w-4 h-4 rounded-full shadow-md"></div>
              </button>
            </div>

            <button
              onClick={() => showToast('AI 비서 어투 및 맞춤 목표 설정 창을 엽니다.')}
              className="w-full py-3 flex items-center justify-between text-left hover:bg-slate-50 transition px-2 rounded-xl border border-slate-100"
            >
              <div>
                <p className="font-bold text-slate-900">AI 비서 어투 및 목표 설정</p>
                <p className="text-slate-400 text-[11px]">친근한 조언형 · 주간 목표 매출 400만원</p>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Section 3: App Mode & Support */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
          <h4 className="text-sm font-black text-slate-900 flex items-center space-x-2">
            <HelpCircle className="w-4 h-4 text-slate-600" />
            <span>고객지원 및 도움말</span>
          </h4>

          <div className="divide-y divide-slate-100 text-xs">
            <button
              onClick={() => showToast('자주 묻는 질문(FAQ) 페이지로 이동합니다.')}
              className="w-full py-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition px-2 rounded-xl"
            >
              <span className="font-bold text-slate-900">자주 묻는 질문 (FAQ)</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              onClick={() => showToast('카카오톡 1:1 상담 채널로 연결됩니다.')}
              className="w-full py-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition px-2 rounded-xl"
            >
              <span className="font-bold text-slate-900">1:1 고객센터 문의</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              onClick={() => showToast('서비스 이용약관 및 개인정보 처리방침입니다.')}
              className="w-full py-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition px-2 rounded-xl"
            >
              <span className="font-bold text-slate-900">서비스 이용약관</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Section 4: Onboarding Experience Reset */}
        <div className="p-6 rounded-3xl bg-slate-100/80 border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <span className="text-[11px] font-bold text-blue-600 bg-blue-100/70 px-2.5 py-0.5 rounded-full">
              온보딩 다시보기
            </span>
            <h4 className="text-sm font-black text-slate-900 mt-2">
              초기 회원가입 및 매장 등록 플로우
            </h4>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              사장친구의 최초 설정 경험(로그인, 매장정보 입력, 데이터 연동 동의)을 다시 확인하실 수 있습니다.
            </p>
          </div>

          <button
            onClick={handleRestartOnboarding}
            className="w-full py-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 rounded-2xl text-xs font-bold transition flex items-center justify-center space-x-1.5 shadow-sm"
          >
            <RotateCcw className="w-4 h-4 text-blue-600" />
            <span>온보딩(가입) 화면으로 전환하기</span>
          </button>
        </div>
      </div>
    </div>
  );
}
