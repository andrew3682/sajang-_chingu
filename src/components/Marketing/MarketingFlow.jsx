import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  MessageSquare, 
  Calendar, 
  ArrowRight, 
  Check, 
  Share2, 
  Instagram, 
  Copy, 
  ChevronRight,
  TrendingUp,
  Tag,
  Clock,
  Users,
  CheckCircle2,
  ExternalLink,
  Layers
} from 'lucide-react';
import TopHeader from '../Common/TopHeader';

export default function MarketingFlow() {
  const { 
    marketingStep, 
    setMarketingStep, 
    marketingTab, 
    setMarketingTab, 
    customGoalText, 
    setCustomGoalText,
    showToast 
  } = useApp();

  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [publishedChannel, setPublishedChannel] = useState(null);

  const steps = [
    { num: 1, label: '전략 추천' },
    { num: 2, label: '실행안 설정' },
    { num: 3, label: '콘텐츠 생성' },
    { num: 4, label: '채널 발행' },
  ];

  const handleShareInstagram = () => {
    setPublishedChannel('instagram');
    showToast('인스타그램 홍보 이미지와 문구가 클립보드에 복사되었습니다.');
  };

  const handleShareCarrot = () => {
    setPublishedChannel('carrot');
    showToast('당근마켓 비즈프로필 동네소식으로 등록되었습니다!');
  };

  const handleCopyLink = () => {
    setCopiedLink(true);
    showToast('프로모션 모바일 쿠폰 링크가 복사되었습니다.');
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyCaption = () => {
    setCopiedCaption(true);
    showToast('AI 홍보 문구가 클립보드에 복사되었습니다.');
    setTimeout(() => setCopiedCaption(false), 2000);
  };

  return (
    <div className="space-y-6">
      <TopHeader 
        title="AI 초지역 로컬 마케팅" 
        subtitle="상권 행사와 기온에 맞춘 4단계 자동화 솔루션"
        showBack={marketingStep > 1} 
        onBack={() => setMarketingStep(marketingStep - 1)}
        rightAction={
          <div className="text-xs text-slate-500 font-medium">
            단계: <strong className="text-blue-600">{marketingStep}/4</strong> {steps[marketingStep - 1].label}
          </div>
        }
      />

      {/* Horizontal Web Stepper Progress Bar */}
      <div className="p-4 sm:p-5 bg-white rounded-3xl border border-slate-200/80 shadow-sm">
        <div className="flex items-center justify-between max-w-3xl mx-auto">
          {steps.map((s, idx) => {
            const isActive = marketingStep === s.num;
            const isCompleted = marketingStep > s.num;

            return (
              <React.Fragment key={s.num}>
                <div 
                  onClick={() => s.num < marketingStep && setMarketingStep(s.num)}
                  className={`flex items-center space-x-2.5 cursor-pointer transition ${
                    isActive ? 'text-blue-600' : isCompleted ? 'text-slate-800' : 'text-slate-400'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 ring-4 ring-blue-100'
                        : isCompleted
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : s.num}
                  </div>
                  <span className={`text-xs sm:text-sm font-bold hidden sm:inline ${isActive ? 'text-blue-600' : ''}`}>
                    {s.label}
                  </span>
                </div>
                {idx < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-3 sm:mx-4 transition-colors ${
                    marketingStep > s.num ? 'bg-blue-600' : 'bg-slate-200'
                  }`}></div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* ---------------- STEP 1: 전략 추천 ---------------- */}
      {marketingStep === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in duration-200">
          {/* Left Column (7 cols): Selection & Strategy Card */}
          <div className="lg:col-span-7 space-y-4">
            {/* Mode Switch Tabs */}
            <div className="flex p-1.5 bg-slate-200/70 rounded-2xl text-xs font-bold max-w-sm">
              <button
                onClick={() => setMarketingTab('auto')}
                className={`flex-1 py-2 rounded-xl flex items-center justify-center space-x-1.5 transition-all ${
                  marketingTab === 'auto'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>AI 자동 추천</span>
              </button>
              <button
                onClick={() => setMarketingTab('custom')}
                className={`flex-1 py-2 rounded-xl flex items-center justify-center space-x-1.5 transition-all ${
                  marketingTab === 'custom'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>직접 고민 입력</span>
              </button>
            </div>

            {marketingTab === 'auto' ? (
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-blue-100 shadow-sm space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
                    실시간 상권 분석 최우선 추천
                  </span>
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    강남 마라톤 특화
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                    주말 마라톤 러너를 유입하는<br />
                    <span className="text-blue-600">오전 든든 모닝 세트 프로모션</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
                    내일 매장 250m 부근을 지나는 1.2만 명의 마라톤 참가자와 30°C의 더운 날씨에 최적화된 기획입니다.
                  </p>
                </div>

                {/* Evidence Points */}
                <div className="space-y-3 pt-2 border-t border-slate-100 text-xs">
                  <div className="p-3.5 bg-blue-50/60 rounded-2xl flex items-start space-x-3">
                    <TrendingUp className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-900">오전 시간대 매출 급상승 기회</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        오전 8시~11시 예상 유동인구 평소 대비 4배, 테이크아웃 수요 +120% 상승 전망
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 bg-sky-50/60 rounded-2xl flex items-start space-x-3">
                    <Sparkles className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-900">기온 30°C 폭염 최적 메뉴</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        러닝 직후 갈증 해소를 위한 아이스 아메리카노 + 간편 샌드위치 페어링 제안
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 bg-amber-50/60 rounded-2xl flex items-start space-x-3">
                    <Tag className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-900">명확한 혜택 타깃팅</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        마라톤 배번호표 지참자 및 응원객 대상 모닝 세트 1,000원 할인 쿠폰
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setMarketingStep(2)}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/25 transition active:scale-[0.98] flex items-center justify-center space-x-2"
                >
                  <span>이 전략으로 세부 실행안 구성하기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-5">
                <div>
                  <h3 className="text-lg font-black text-slate-900">어떤 목표나 고민이 있으신가요?</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    사장님의 매장 고민을 편하게 입력하시면 초지역 데이터와 결합해 전략을 제안합니다.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {['비 오는 날 매출', '오후 디저트 소진', '신규 단골 유치', '주말 테이크아웃 증대'].map((chip) => (
                    <button
                      key={chip}
                      onClick={() => setCustomGoalText(chip + '을 위한 프로모션')}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 rounded-full text-xs font-bold text-slate-600 transition"
                    >
                      #{chip}
                    </button>
                  ))}
                </div>

                <textarea
                  rows={4}
                  value={customGoalText}
                  onChange={(e) => setCustomGoalText(e.target.value)}
                  placeholder="예: 비 오는 평일 오후의 매출을 올리고 싶어요. 따뜻한 베이커리 메뉴와 함께 팔 수 있는 전략을 원해요."
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 leading-relaxed"
                />

                <button
                  onClick={() => {
                    if (!customGoalText) {
                      setCustomGoalText('비 오는 날 매출 증대 프로모션');
                    }
                    setMarketingStep(2);
                  }}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/25 transition active:scale-[0.98] flex items-center justify-center space-x-2"
                >
                  <span>맞춤 전략 생성하기</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Right Column (5 cols): Expected Marketing Impact Simulation */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-900 to-slate-900 text-white shadow-xl space-y-5">
              <div className="flex items-center space-x-2 text-indigo-300 text-xs font-bold">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>AI 프로모션 시뮬레이션</span>
              </div>

              <div>
                <p className="text-xs text-indigo-200">예상 프로모션 순매출 효과</p>
                <h4 className="text-3xl font-black text-white mt-1">+ ₩380,000</h4>
                <p className="text-xs text-emerald-400 mt-1 font-bold">비용 대비 전환 효율(ROI) 420%</p>
              </div>

              <div className="space-y-3 pt-3 border-t border-indigo-800 text-xs text-indigo-100">
                <div className="flex justify-between">
                  <span className="text-indigo-300">예상 도달 상권 주민:</span>
                  <span className="font-bold text-white">약 3,400명</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-indigo-300">신규 방문 전환 예상:</span>
                  <span className="font-bold text-white">약 110~140건</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-indigo-300">식자재 소진 기여:</span>
                  <span className="font-bold text-emerald-400">샌드위치 빵·우유 95% 소진</span>
                </div>
              </div>

              <div className="p-3.5 bg-white/10 rounded-2xl border border-white/10 text-xs leading-relaxed text-indigo-100">
                💡 단골 고객 등록 유도 링크를 쿠폰에 포함하여 이후 재방문율을 28% 추가 확보할 수 있습니다.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- STEP 2: 실행안 설정 ---------------- */}
      {marketingStep === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in duration-200">
          <div className="lg:col-span-8 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-6">
            <div>
              <span className="text-xs font-extrabold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                STEP 2 · 세부 실행 조건
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
                모닝 샌드위치 세트 1,000원 할인 프로모션
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                행사 시간대에 방문하는 러너와 주민들이 빠르고 부담 없이 선택할 수 있도록 혜택을 구성합니다.
              </p>
            </div>

            {/* Spec Card Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                <span className="text-slate-400 text-xs flex items-center space-x-1.5 font-bold">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span>진행 일시</span>
                </span>
                <p className="font-bold text-slate-900 text-sm">6월 15일(일) 오전 7:00 ~ 11:30</p>
                <p className="text-[11px] text-slate-500">마라톤 진행 시간대에 한정 적용</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                <span className="text-slate-400 text-xs flex items-center space-x-1.5 font-bold">
                  <Tag className="w-4 h-4 text-rose-600" />
                  <span>할인 혜택</span>
                </span>
                <p className="font-bold text-rose-600 text-sm">모닝 세트 1,000원 즉시 할인</p>
                <p className="text-[11px] text-slate-500">정상가 7,500원 → 6,500원</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                <span className="text-slate-400 text-xs flex items-center space-x-1.5 font-bold">
                  <Users className="w-4 h-4 text-emerald-600" />
                  <span>대상 타깃</span>
                </span>
                <p className="font-bold text-slate-900 text-sm">마라톤 참가자 및 인근 거주민</p>
                <p className="text-[11px] text-slate-500">배번호표 지참 또는 쿠폰 제시 시</p>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
                <span className="text-slate-400 text-xs flex items-center space-x-1.5 font-bold">
                  <Layers className="w-4 h-4 text-purple-600" />
                  <span>발행 채널</span>
                </span>
                <p className="font-bold text-slate-900 text-sm">인스타그램, 당근마켓 비즈프로필</p>
                <p className="text-[11px] text-slate-500">원클릭 다채널 동시 발행</p>
              </div>
            </div>

            <button
              onClick={() => setMarketingStep(3)}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/25 transition active:scale-[0.98] flex items-center justify-center space-x-2"
            >
              <span>이 조건으로 홍보 콘텐츠(배너/문구) 만들기</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-4 p-6 rounded-3xl bg-blue-50/70 border border-blue-200/80 space-y-4">
            <h4 className="text-sm font-black text-slate-900">💡 혜택 설계 팁</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              할인 금액이 1,000원인 경우 주문 결정 시간이 40% 단축되며, 객단가를 유지하면서 신규 고객 유입을 극대화할 수 있습니다.
            </p>
            <div className="p-3 bg-white rounded-2xl border border-blue-100 text-xs font-semibold text-blue-900">
              추천 메뉴: 햄치즈 샌드위치 + 아이스 아메리카노 세트
            </div>
          </div>
        </div>
      )}

      {/* ---------------- STEP 3: 콘텐츠 생성 ---------------- */}
      {marketingStep === 3 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-in fade-in duration-200">
          {/* Left Column (6 cols): AI Copywriting & Hashtags */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-extrabold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full">
                    AI 카피라이터
                  </span>
                  <h3 className="text-base font-black text-slate-900 mt-1">
                    인스타그램 & 당근마켓 맞춤 문구
                  </h3>
                </div>
                <button
                  onClick={handleCopyCaption}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 text-slate-700 rounded-xl text-xs font-bold transition flex items-center space-x-1"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedCaption ? '복사 완료!' : '문구 복사'}</span>
                </button>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 text-xs sm:text-sm text-slate-800 leading-relaxed font-medium space-y-3">
                <p>
                  "이번 주말 마라톤 완주하고, 시원하고 든든한 아침도 챙기세요! 🏃💨
                </p>
                <p>
                  테헤란로 사장친구 카페에서 열심히 달린 러너분들과 응원단 여러분을 위해<br />
                  <strong>모닝 샌드위치 세트 1,000원 특별 할인 혜택</strong>을 준비했습니다.
                </p>
                <p className="text-slate-500 text-xs">
                  ⏰ 6/15(일) 오전 7시 ~ 11시 30분<br />
                  📍 서울 강남구 테헤란로 123 (마라톤 코스 250m 앞)
                </p>
                <p className="text-blue-600 font-bold text-xs pt-1">
                  #강남마라톤 #테헤란로카페 #사장친구카페 #러너조식할인 #마라톤완주이벤트
                </p>
              </div>

              <button
                onClick={() => setMarketingStep(4)}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/25 transition active:scale-[0.98] flex items-center justify-center space-x-2"
              >
                <span>이 콘텐츠로 즉시 채널 발행하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column (6 cols): Visual Banner Preview Mock */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-3">
              <span className="text-xs font-bold text-slate-500">SNS 발행 카드 미리보기</span>

              {/* Instagram Style Card Banner */}
              <div className="rounded-3xl p-8 bg-gradient-to-br from-amber-300 via-rose-300 to-amber-100 border border-amber-200/90 shadow-md text-center relative overflow-hidden flex flex-col items-center justify-center min-h-[300px]">
                <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-bold text-slate-800">
                  사장친구 카페
                </div>

                <span className="text-xs font-extrabold text-amber-950 bg-white/80 px-3.5 py-1 rounded-full mb-3 shadow-sm inline-block">
                  🏃 2026 강남 마라톤 응원 특별 이벤트
                </span>

                <h4 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-snug">
                  달리기 전후, 든든하게!
                </h4>

                <div className="my-4 inline-block bg-rose-600 text-white font-black text-base px-5 py-2 rounded-2xl shadow-lg shadow-rose-600/30">
                  모닝 샌드위치 세트 1,000원 할인
                </div>

                <p className="text-xs font-bold text-slate-700">
                  6월 15일(일) 오전 7시 ~ 11시 30분 · 테헤란로 매장
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- STEP 4: 채널 발행 ---------------- */}
      {marketingStep === 4 && (
        <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-white border border-slate-200/80 shadow-xl space-y-6 text-center animate-in fade-in duration-200">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
            <Check className="w-8 h-8 stroke-[3]" />
          </div>

          <div>
            <h3 className="text-2xl font-black text-slate-900">
              홍보 배너와 문구가 모두 준비되었습니다!
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1.5 leading-relaxed">
              원하는 채널을 클릭하면 생성된 이미지와 홍보 문구가 자동으로 전달됩니다.
            </p>
          </div>

          {/* Social Channels List */}
          <div className="space-y-3 text-left">
            <button
              onClick={handleShareInstagram}
              className="w-full p-4 sm:p-5 rounded-2xl border border-rose-200 hover:border-rose-400 bg-rose-50/50 hover:bg-rose-50 flex items-center justify-between transition group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center shadow-md">
                  <Instagram className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">인스타그램 피드 & 스토리 발행</h4>
                  <p className="text-xs text-slate-500 mt-0.5">홍보 카드 이미지 다운로드 및 캡션 문구 자동 복사</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition" />
            </button>

            <button
              onClick={handleShareCarrot}
              className="w-full p-4 sm:p-5 rounded-2xl border border-orange-200 hover:border-orange-400 bg-orange-50/50 hover:bg-orange-50 flex items-center justify-between transition group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-[#ff6f0f] text-white flex items-center justify-center font-black text-sm shadow-md">
                  당근
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">당근마켓 비즈프로필 동네 소식 등록</h4>
                  <p className="text-xs text-slate-500 mt-0.5">역삼·테헤란로 반경 1.5km 주민 대상 쿠폰 소식 배포</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1 transition" />
            </button>
          </div>

          {/* Shareable Link */}
          <div className="pt-2">
            <button
              onClick={handleCopyLink}
              className="w-full py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-2xl transition flex items-center justify-center space-x-2"
            >
              <Copy className="w-4 h-4" />
              <span>{copiedLink ? '✓ 모바일 쿠폰 링크 복사 완료!' : '모바일 쿠폰 단축 링크 복사하기'}</span>
            </button>
          </div>

          <div className="pt-2">
            <button
              onClick={() => setMarketingStep(1)}
              className="text-xs font-bold text-blue-600 hover:text-blue-800 underline"
            >
              다른 마케팅 전략 새로 기획하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
