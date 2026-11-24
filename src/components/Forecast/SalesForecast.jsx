import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ChevronLeft,
  Calendar as CalendarIcon,
  TrendingUp,
  CheckCircle2,
  Users,
  ShoppingBag,
  Sparkles,
  ChevronRight,
  ArrowRight,
  Info
} from 'lucide-react';
import TopHeader from '../Common/TopHeader';

export default function SalesForecast() {
  const { setActiveTab, setInventoryStep, showToast } = useApp();
  const [selectedRange, setSelectedRange] = useState('7일'); // '7일' | '14일' | '30일'
  const [selectedDates, setSelectedDates] = useState({ start: 14, end: 20 });

  const daysOfWeek = ['일', '월', '화', '수', '목', '금', '토'];
  const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1);

  const handleDateClick = (day) => {
    setSelectedDates({ start: day, end: Math.min(day + 6, 30) });
    showToast(`${day}일부터 7일간의 분석 기간이 선택되었습니다.`);
  };

  const handleOrderRedirect = () => {
    setInventoryStep('result');
    setActiveTab('inventory');
    showToast('AI 추천 발주 목록으로 이동했습니다.');
  };

  return (
    <div className="space-y-6">
      {/* Page Title & Breadcrumb Header */}
      <TopHeader
        title="AI 매출 전망 분석"
        subtitle="초지역 외부 변수 기반 예측"
        rightAction={
          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-500 font-medium hidden sm:inline">예측 주기: 매일 새벽 5시 갱신</span>
            <button
              onClick={() => showToast('최신 기상청 및 상권 데이터로 재분석되었습니다.')}
              className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition"
            >
              새로고침
            </button>
          </div>
        }
      />

      {/* Main Web Grid Layout: Left Calendar/Period Controller & Right Analytics View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (5 cols): Date Range Selector & Interactive Calendar */}
        <div className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-5">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-base font-black text-slate-900 flex items-center space-x-2">
                  <CalendarIcon className="w-4 h-4 text-blue-600" />
                  <span>분석 기간 선택</span>
                </h3>
                <span className="text-xs font-bold text-slate-400">2026년 6월</span>
              </div>
              <p className="text-xs text-slate-500">
                원하는 분석 기간을 선택하면 외부 행사와 날씨를 반영해 매출을 재산출합니다.
              </p>
            </div>

            {/* Quick Range Selector Tabs */}
            <div className="flex bg-slate-100 p-1 rounded-2xl text-xs font-bold">
              {['7일', '14일', '30일'].map((range) => (
                <button
                  key={range}
                  onClick={() => {
                    setSelectedRange(range);
                    const length = range === '7일' ? 6 : range === '14일' ? 13 : 29;
                    setSelectedDates({ start: 14, end: Math.min(14 + length, 30) });
                  }}
                  className={`flex-1 py-2 rounded-xl transition-all ${selectedRange === range
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                    }`}
                >
                  {range} 분석
                </button>
              ))}
            </div>

            {/* Calendar Grid Container */}
            <div className="pt-2">
              <div className="grid grid-cols-7 text-center text-xs font-bold text-slate-400 mb-2">
                {daysOfWeek.map((d, i) => (
                  <span key={i} className={i === 0 ? 'text-red-500' : i === 6 ? 'text-blue-500' : ''}>
                    {d}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-y-1.5 text-center text-xs">
                {calendarDays.map((day) => {
                  const isSelected = day >= selectedDates.start && day <= selectedDates.end;
                  const isStart = day === selectedDates.start;
                  const isEnd = day === selectedDates.end;

                  return (
                    <button
                      key={day}
                      onClick={() => handleDateClick(day)}
                      className={`h-9 flex items-center justify-center font-medium transition-all relative ${isSelected
                          ? 'bg-blue-50 text-blue-700 font-bold'
                          : 'text-slate-700 hover:bg-slate-100'
                        } ${isStart ? 'rounded-l-2xl bg-blue-600 text-white font-extrabold shadow-sm' : ''} ${isEnd ? 'rounded-r-2xl bg-blue-600 text-white font-extrabold shadow-sm' : ''
                        }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Period Badge */}
            <div className="p-3 bg-blue-50/70 rounded-2xl border border-blue-100 flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                <span className="text-slate-600">선택 기간:</span>
                <strong className="text-blue-700 font-bold">
                  6월 {selectedDates.start}일 ~ 6월 {selectedDates.end}일 ({selectedRange})
                </strong>
              </div>
            </div>

            <button
              onClick={() => showToast('선택한 기간의 AI 분석이 업데이트되었습니다.')}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-2xl shadow-md shadow-blue-500/20 transition active:scale-[0.98]"
            >
              선택 기간 AI 재분석 실행
            </button>
          </div>

          {/* AI Accuracy Note */}
          <div className="p-4 rounded-2xl bg-slate-100/80 border border-slate-200/60 text-xs text-slate-500 space-y-1">
            <p className="font-bold text-slate-700 flex items-center space-x-1.5">
              <Info className="w-3.5 h-3.5 text-blue-600" />
              <span>AI 예측 정확도 지표</span>
            </p>
            <p className="text-[11px] leading-relaxed">
              최근 30일간 실매출 대비 AI 예측 오차율은 <strong>8.4%</strong>로 매우 높은 정확도를 유지하고 있습니다.
            </p>
          </div>
        </div>

        {/* Right Column (7 cols): Forecast Metrics, Chart, Factors & Action */}
        <div className="lg:col-span-7 space-y-5">
          {/* Revenue Analytics Overview Box */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs text-slate-400 font-medium">
                  6월 {selectedDates.start}일 ~ {selectedDates.end}일 예상 분석
                </p>
                <div className="flex items-baseline space-x-3 mt-1">
                  <span className="text-3xl font-black text-slate-900 tracking-tight">
                    ₩4,280,000
                  </span>
                  <span className="text-xs font-extrabold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-100">
                    직전 기간 대비 +24% ↑
                  </span>
                </div>
              </div>

              <div className="flex space-x-3 text-right">
                <div className="p-2.5 bg-slate-50 rounded-xl">
                  <p className="text-[11px] text-slate-400">일평균 예상</p>
                  <p className="text-sm font-bold text-slate-800">₩611,400</p>
                </div>
                <div className="p-2.5 bg-amber-50 rounded-xl">
                  <p className="text-[11px] text-amber-600">피크 데이</p>
                  <p className="text-sm font-bold text-amber-800">일요일 (92만)</p>
                </div>
              </div>
            </div>

            {/* Daily Bar Chart */}
            <div className="pt-2">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-2 font-medium">
                <span>일별 예상 매출 분포</span>
                <span className="text-[11px] text-rose-500 font-bold">빨간색: 매출 급증 예상일</span>
              </div>
              <div className="flex items-end justify-between h-36 gap-2 sm:gap-3 p-4 bg-slate-50/70 rounded-2xl border border-slate-100">
                {[
                  { label: '14일(토)', val: '80만', h: '80%', highlight: true },
                  { label: '15일(일)', val: '95만', h: '95%', highlight: true },
                  { label: '16일(월)', val: '45만', h: '45%' },
                  { label: '17일(화)', val: '48만', h: '48%' },
                  { label: '18일(수)', val: '52만', h: '52%' },
                  { label: '19일(목)', val: '55만', h: '55%' },
                  { label: '20일(금)', val: '53만', h: '53%' },
                ].map((item, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group">
                    <span className="text-[10px] text-slate-400 mb-1 font-semibold group-hover:text-blue-600 transition">
                      {item.val}
                    </span>
                    <div
                      className={`w-full rounded-t-lg transition-all duration-300 ${item.highlight
                          ? 'bg-gradient-to-t from-rose-500 to-red-400 shadow-md shadow-rose-400/20'
                          : 'bg-slate-200 group-hover:bg-slate-300'
                        }`}
                      style={{ height: item.h }}
                    ></div>
                    <span className={`text-[11px] mt-2 whitespace-nowrap ${item.highlight ? 'font-bold text-rose-600' : 'text-slate-500'}`}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Factors Impacting Revenue */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800 flex items-center space-x-2">
                <span>핵심 매출 변동 요인 분석</span>
              </h3>
              <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>3개 요인 복합 작용</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-3.5 bg-orange-50/50 rounded-2xl border border-orange-100 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-orange-100 text-orange-700 rounded-md">
                    행사 영향
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 mt-2">강남 마라톤 대회</h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                    15일 매장 앞 250m 부근 통과 / 예상 1만 명 유동인구 증가
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-orange-100 text-[10px] text-orange-700 font-bold">
                  영향도: 매출 +65%
                </div>
              </div>

              <div className="p-3.5 bg-sky-50/50 rounded-2xl border border-sky-100 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-sky-100 text-sky-700 rounded-md">
                    날씨 영향
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 mt-2">맑고 더운 주말</h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                    최고 30°C 예상 / 아이스 커피 및 청량음료 매출 집중
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-sky-100 text-[10px] text-sky-700 font-bold">
                  영향도: 매출 +35%
                </div>
              </div>

              <div className="p-3.5 bg-emerald-50/50 rounded-2xl border border-emerald-100 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-md">
                    상권 영향
                  </span>
                  <h4 className="text-xs font-bold text-slate-900 mt-2">점심 유동인구 증가</h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                    평소 대비 15% 증가 / 12시~14시 피크 타임 예상
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-emerald-100 text-[10px] text-emerald-700 font-bold">
                  영향도: 매출 +15%
                </div>
              </div>
            </div>
          </div>

          {/* AI Action Suggestions Box */}
          <div className="p-6 rounded-3xl bg-blue-50/70 border border-blue-200/80 shadow-sm space-y-4">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600"></span>
              <h4 className="text-sm font-black text-slate-900">AI 선제 대응 권장 조치</h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-4 bg-white rounded-2xl border border-blue-100 shadow-sm flex flex-col justify-between space-y-3">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-blue-100 text-blue-700 rounded-md">
                    재고 및 발주
                  </span>
                  <h5 className="text-xs font-bold text-slate-900 mt-1.5">원재료 선제 추가 발주</h5>
                  <p className="text-[11px] text-slate-500 mt-0.5">우유 4L, 원두 1kg, 과일 시럽 2L 추천</p>
                </div>
                <button
                  onClick={handleOrderRedirect}
                  className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm transition active:scale-[0.98] flex items-center justify-center space-x-1"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>발주 추천 목록 보기</span>
                </button>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-blue-100 shadow-sm flex flex-col justify-between space-y-3">
                <div>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md">
                    인력 계획
                  </span>
                  <h5 className="text-xs font-bold text-slate-900 mt-1.5">주말 피크 타임 인력 보강</h5>
                  <p className="text-[11px] text-slate-500 mt-0.5">토/일요일 12~15시 아르바이트 1명 추가 조율</p>
                </div>
                <button
                  onClick={() => showToast('매장 캘린더 일정에 파트타이머 추가 요청이 메모되었습니다.')}
                  className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition active:scale-[0.98] flex items-center justify-center space-x-1"
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>일정 확인 및 메모</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
