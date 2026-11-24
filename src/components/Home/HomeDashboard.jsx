import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  CloudSun, 
  TrendingUp, 
  Calendar, 
  MapPin, 
  AlertCircle, 
  ChevronRight, 
  Camera, 
  Sparkles, 
  Users, 
  ShoppingBag,
  ArrowUpRight,
  Package,
  Clock,
  ArrowRight
} from 'lucide-react';
import TopHeader from '../Common/TopHeader';

export default function HomeDashboard() {
  const { storeProfile, setActiveTab, setInventoryStep, setMarketingStep, showToast } = useApp();

  const handleGoForecast = () => {
    setActiveTab('forecast');
  };

  const handleQuickInventory = () => {
    setInventoryStep('upload');
    setActiveTab('inventory');
  };

  const handleQuickMarketing = () => {
    setMarketingStep(1);
    setActiveTab('marketing');
  };

  return (
    <div className="space-y-6">
      {/* Top Welcome & Summary Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2">
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-400 mb-1">
            <span>2026년 6월 14일 토요일</span>
            <span>•</span>
            <span className="text-emerald-600 flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>초지역 AI 분석 활성화</span>
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
            좋은 아침이에요, {storeProfile.representativeName || '김사장'}님! ☕
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            오늘 매장 주변 행사와 기온 변화를 반영한 AI 운영 브리핑입니다.
          </p>
        </div>

        {/* Quick Top Actions */}
        <div className="flex items-center space-x-2.5">
          <button
            onClick={handleQuickInventory}
            className="flex items-center space-x-2 px-4 py-2.5 bg-white border border-slate-200/90 hover:border-blue-400 text-slate-800 rounded-xl text-xs font-bold shadow-sm hover:shadow transition"
          >
            <Camera className="w-4 h-4 text-blue-600" />
            <span>재고 사진 등록</span>
          </button>

          <button
            onClick={handleQuickMarketing}
            className="flex items-center space-x-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-500/20 transition"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>마케팅 실행하기</span>
          </button>
        </div>
      </div>

      {/* KPI 4-Card Overview Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: 7-Day Forecast */}
        <div 
          onClick={handleGoForecast}
          className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-blue-300 hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500">7일 예상 매출</span>
            <span className="text-[11px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
              +24% ↑
            </span>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-slate-900">₩4,280,000</span>
          </div>
          <p className="text-xs text-slate-400 mt-1 flex items-center space-x-1">
            <span>주말 피크 타임 집중</span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </p>
        </div>

        {/* KPI 2: Real-time Weather */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500">실시간 상권 날씨</span>
            <span className="text-[11px] font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded-full">
              맑음
            </span>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-slate-900">28°C</span>
            <span className="text-xs text-slate-400 font-medium">최고 31° / 최저 22°</span>
          </div>
          <p className="text-xs text-sky-600 font-semibold mt-1">
            아이스 음료 수요 +35% 급증 예상
          </p>
        </div>

        {/* KPI 3: Inventory Alerts */}
        <div 
          onClick={handleQuickInventory}
          className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-amber-300 hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500">재고 주의/부족</span>
            <span className="text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
              5건 관리 필요
            </span>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-slate-900">우유, 원두 등</span>
          </div>
          <p className="text-xs text-amber-600 font-semibold mt-1 flex items-center space-x-1">
            <span>추천 발주 품목 확인</span>
            <ChevronRight className="w-3.5 h-3.5 text-amber-600 group-hover:translate-x-0.5 transition-transform" />
          </p>
        </div>

        {/* KPI 4: Local Event */}
        <div 
          onClick={handleQuickMarketing}
          className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:border-indigo-300 hover:shadow-md transition cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500">주변 대형 행사</span>
            <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full">
              D-1
            </span>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-xl font-black text-slate-900 truncate">강남 마라톤 대회</span>
          </div>
          <p className="text-xs text-indigo-600 font-semibold mt-1 flex items-center space-x-1">
            <span>오전 유동인구 1.2만명 ↑</span>
            <ChevronRight className="w-3.5 h-3.5 text-indigo-600 group-hover:translate-x-0.5 transition-transform" />
          </p>
        </div>
      </div>

      {/* Main Grid: Left (Forecast & Factors) + Right (Actions & Weather Details) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (8 cols): AI Forecast & Influence Factors */}
        <div className="lg:col-span-8 space-y-6">
          {/* AI Sales Forecast Card */}
          <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 text-white shadow-xl shadow-blue-500/15 relative overflow-hidden">
            {/* Background glowing orbs */}
            <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-sky-400/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div className="flex items-center space-x-2 text-blue-100 text-xs font-semibold">
                  <span className="p-1.5 bg-white/15 rounded-lg">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                  </span>
                  <span className="text-sm font-bold text-white">AI 초지역 7일 장사 전망</span>
                </div>
                <button
                  onClick={handleGoForecast}
                  className="inline-flex items-center space-x-1 text-xs font-bold text-blue-100 hover:text-white bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-xl backdrop-blur-sm transition self-start sm:self-auto"
                >
                  <span>상세 분석 캘린더</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs text-blue-200">앞으로 7일간 예상 매출 총액</p>
                  <h3 className="text-3xl sm:text-4xl font-black tracking-tight mt-1 text-white">
                    ₩4,280,000
                  </h3>
                </div>
                <div className="sm:text-right">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-400 text-slate-900 shadow-sm">
                    지난주 대비 +24% (₩830,000 증가 전망)
                  </span>
                </div>
              </div>

              {/* AI Briefing Box */}
              <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 mb-6 text-sm text-blue-50 leading-relaxed font-normal">
                <p className="flex items-start space-x-2">
                  <span className="text-amber-300 font-bold shrink-0">💡 AI 인사이트:</span>
                  <span>
                    내일(일) 오전 8시부터 매장 앞 250m 구간을 통과하는 <strong>강남 마라톤 대회</strong>와 최고 30°C의 <strong>맑은 날씨</strong> 영향으로 주말 오전 시간대 매출이 평소보다 약 <strong>120% 급상승</strong>할 것으로 분석됩니다.
                  </span>
                </p>
              </div>

              {/* Weekly Trend Bar Chart */}
              <div>
                <div className="flex items-center justify-between text-xs text-blue-200 mb-2">
                  <span>요일별 예상 매출 추이</span>
                  <span className="text-[11px] text-amber-300 font-bold">★ 일요일 피크 데이 (92만원)</span>
                </div>
                <div className="flex items-end justify-between h-24 pt-3 border-t border-white/20 gap-3">
                  {[
                    { day: '6/14 토', h: '80%', val: '78만', peak: true },
                    { day: '6/15 일', h: '100%', val: '92만', peak: true },
                    { day: '6/16 월', h: '45%', val: '45만' },
                    { day: '6/17 화', h: '48%', val: '48만' },
                    { day: '6/18 수', h: '50%', val: '50만' },
                    { day: '6/19 목', h: '55%', val: '55만' },
                    { day: '6/20 금', h: '62%', val: '60만' },
                  ].map((bar, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group/bar">
                      <span className={`text-[10px] mb-1.5 transition-all ${bar.peak ? 'text-amber-300 font-extrabold scale-105' : 'text-blue-200 opacity-80'}`}>
                        {bar.val}
                      </span>
                      <div 
                        className={`w-full rounded-t-lg transition-all duration-500 ${
                          bar.peak ? 'bg-gradient-to-t from-amber-400 to-amber-300 shadow-lg shadow-amber-400/30' : 'bg-white/50 hover:bg-white/70'
                        }`}
                        style={{ height: bar.h }}
                      ></div>
                      <span className={`text-[11px] mt-2 font-medium ${bar.peak ? 'text-amber-300 font-black' : 'text-blue-100'}`}>
                        {bar.day}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Real-time Influence Factors (2 Cards Grid) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-sm font-bold text-slate-700 flex items-center space-x-1.5">
                <span>실시간 외부 영향 요인 정밀 감지</span>
                <span className="text-[11px] font-normal text-slate-400">(매장 반경 500m 분석)</span>
              </h3>
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                실시간 연동 완료
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Event 1: Marathon */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-start space-x-3.5 hover:border-slate-300 transition">
                <div className="w-10 h-10 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Calendar className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-extrabold px-2 py-0.5 bg-orange-100 text-orange-700 rounded-md">
                      지역 축제/행사
                    </span>
                    <span className="text-xs font-bold text-slate-900 truncate">강남 마라톤 대회</span>
                  </div>
                  <p className="text-xs font-medium text-slate-700 mt-1">
                    내일(일) 08:00 ~ 11:30
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                    매장 앞 250m 지점 통과 예정이며, 약 12,000명의 러너 및 관람객 유동인구가 집중됩니다.
                  </p>
                </div>
              </div>

              {/* Event 2: Weather */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm flex items-start space-x-3.5 hover:border-slate-300 transition">
                <div className="w-10 h-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 mt-0.5">
                  <CloudSun className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-extrabold px-2 py-0.5 bg-sky-100 text-sky-700 rounded-md">
                      기상 환경 요인
                    </span>
                    <span className="text-xs font-bold text-slate-900 truncate">주말 폭염 및 맑음 (최고 30°C)</span>
                  </div>
                  <p className="text-xs font-medium text-slate-700 mt-1">
                    낮 최고 기온 30~31°C 지속
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                    더운 날씨로 인해 테이크아웃 아이스 아메리카노, 과일 에이드 및 수박주스 수요가 +35% 급증할 전망입니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): AI Action Proposals & Quick Tools */}
        <div className="lg:col-span-4 space-y-6">
          {/* AI Operational Proposals Card */}
          <div className="p-5 sm:p-6 rounded-3xl bg-blue-50/80 border border-blue-200/70 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold text-blue-700 bg-blue-100 px-2.5 py-0.5 rounded-full">
                  AI 선제 운영 솔루션
                </span>
                <h3 className="text-base font-black text-slate-900 mt-1.5">
                  주말 매출 피크 대비 체크리스트
                </h3>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              기회 손실과 품절 사태를 방지하기 위해 지금 바로 준비할 항목들입니다.
            </p>

            <div className="space-y-2.5">
              {/* Proposal 1: Inventory Order */}
              <div className="p-3.5 bg-white rounded-2xl border border-blue-100 shadow-sm flex items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">식자재 발주 필요</p>
                    <p className="text-[11px] text-slate-500">우유 4L, 원두 1kg, 과일청 2병</p>
                  </div>
                </div>
                <button 
                  onClick={handleQuickInventory}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition shrink-0"
                >
                  발주하기
                </button>
              </div>

              {/* Proposal 2: Staffing */}
              <div className="p-3.5 bg-white rounded-2xl border border-blue-100 shadow-sm flex items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">인력 보강 추천</p>
                    <p className="text-[11px] text-slate-500">일요일 11~15시 알바 1명 조율</p>
                  </div>
                </div>
                <button 
                  onClick={handleGoForecast}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition shrink-0"
                >
                  일정 확인
                </button>
              </div>

              {/* Proposal 3: Marketing Promotion */}
              <div className="p-3.5 bg-white rounded-2xl border border-blue-100 shadow-sm flex items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">모닝 세트 마케팅</p>
                    <p className="text-[11px] text-slate-500">마라톤 러너 대상 SNS 홍보</p>
                  </div>
                </div>
                <button 
                  onClick={handleQuickMarketing}
                  className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-sm transition shrink-0"
                >
                  기획 보기
                </button>
              </div>
            </div>

            <button
              onClick={handleGoForecast}
              className="w-full flex items-center justify-center space-x-1.5 py-2.5 text-xs font-bold text-blue-600 hover:text-blue-800 transition pt-2"
            >
              <span>매출 전망 전체 리포트 보기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Quick Action Cards Grid (Web style) */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleQuickInventory}
              className="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-blue-400 hover:shadow-md shadow-sm text-left transition group"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3 group-hover:bg-blue-600 group-hover:text-white transition">
                <Camera className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-slate-900">AI 재고 관리</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">명세서 한 장으로 자동 정리</p>
            </button>

            <button
              onClick={handleQuickMarketing}
              className="p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-amber-400 hover:shadow-md shadow-sm text-left transition group"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-3 group-hover:bg-amber-500 group-hover:text-white transition">
                <Sparkles className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-slate-900">초지역 마케팅</h4>
              <p className="text-[11px] text-slate-400 mt-0.5">배너·카피 즉시 발행</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
