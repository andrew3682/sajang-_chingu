import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Home, 
  TrendingUp, 
  Package, 
  Sparkles, 
  Settings, 
  Store, 
  Bell, 
  CloudSun, 
  Menu, 
  X, 
  ChevronRight,
  ExternalLink,
  Layers,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export default function WebLayout({ children }) {
  const { 
    appMode, 
    setAppMode, 
    activeTab, 
    setActiveTab, 
    toastMessage, 
    storeProfile, 
    showToast,
    setInventoryStep,
    setMarketingStep
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  const navItems = [
    { id: 'home', label: '홈 대시보드', icon: Home, badge: null },
    { id: 'forecast', label: '매출 전망 분석', icon: TrendingUp, badge: 'AI 예측' },
    { id: 'inventory', label: 'AI 재고 관리', icon: Package, badge: '5건 권장', badgeColor: 'bg-amber-100 text-amber-700' },
    { id: 'marketing', label: 'AI 로컬 마케팅', icon: Sparkles, badge: '마라톤 특화', badgeColor: 'bg-blue-100 text-blue-700' },
    { id: 'more', label: '매장 관리 / 설정', icon: Settings, badge: null },
  ];

  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
  };

  const handleQuickUpload = () => {
    setInventoryStep('upload');
    setActiveTab('inventory');
    setMobileMenuOpen(false);
    showToast('AI 재고 및 거래명세서 등록 화면으로 이동합니다.');
  };

  const handleQuickMarketing = () => {
    setMarketingStep(1);
    setActiveTab('marketing');
    setMobileMenuOpen(false);
    showToast('AI 맞춤 마케팅 전략 화면으로 이동합니다.');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900 selection:bg-blue-600 selection:text-white">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="bg-slate-900/95 backdrop-blur-md text-white px-5 py-3 rounded-2xl shadow-2xl border border-slate-700/60 flex items-center space-x-3 text-sm font-semibold">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping shrink-0"></span>
            <span>{toastMessage}</span>
          </div>
        </div>
      )}

      {/* =========================================================================
          ONBOARDING MODE (Clean Centered Web View)
         ========================================================================= */}
      {appMode === 'onboarding' ? (
        <div className="w-full min-h-screen flex flex-col bg-gradient-to-b from-blue-50/50 via-slate-50 to-slate-100">
          {/* Top minimal bar for onboarding */}
          <header className="w-full bg-white/80 backdrop-blur-md border-b border-slate-200/80 px-6 py-4 sticky top-0 z-40">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-sky-500 flex items-center justify-center text-white font-black text-base shadow-md shadow-blue-500/20">
                  사
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-extrabold text-xl text-slate-900 tracking-tight">사장친구</span>
                    <span className="px-2 py-0.5 text-[11px] font-bold bg-blue-100 text-blue-700 rounded-md">웹 대시보드</span>
                  </div>
                  <p className="text-xs text-slate-500 hidden sm:block">소상공인을 위한 초지역 AI 비서</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => {
                    setAppMode('main');
                    showToast('메인 서비스 대시보드로 이동했습니다.');
                  }}
                  className="px-4 py-2 text-xs font-bold text-slate-700 hover:text-blue-600 hover:bg-slate-100 rounded-xl transition"
                >
                  온보딩 건너뛰고 대시보드 보기 →
                </button>
              </div>
            </div>
          </header>

          {/* Centered Onboarding Content with iPhone Mockup Frame */}
          <main className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:py-10">
            {/* Phone Device Outer Shell */}
            <div className="w-full max-w-[400px] bg-slate-900 rounded-[52px] p-3 shadow-2xl shadow-slate-900/30 border-4 border-slate-200/70 relative">
              {/* Phone Inner Bezel & Screen */}
              <div className="w-full bg-white rounded-[42px] overflow-hidden flex flex-col relative min-h-[740px] border border-slate-100">
                {/* Dynamic Island Pill */}
                <div className="w-full pt-3 pb-1 flex justify-center bg-white sticky top-0 z-30">
                  <div className="w-28 h-6 bg-black rounded-full flex items-center justify-between px-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-blue-950/60 border border-slate-800"></div>
                    <div className="w-2 h-2 rounded-full bg-slate-900"></div>
                  </div>
                </div>

                {/* Actual Screen Content */}
                <div className="flex-1 flex flex-col">
                  {children}
                </div>
              </div>
            </div>
          </main>
        </div>
      ) : (
        /* =========================================================================
            MAIN DASHBOARD MODE (Web Desktop Sidebar + Header + Content)
           ========================================================================= */
        <div className="w-full flex min-h-screen">
          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:flex flex-col w-64 xl:w-72 bg-white border-r border-slate-200 shrink-0 sticky top-0 h-screen z-30">
            {/* Sidebar Brand Header */}
            <div className="p-6 border-b border-slate-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-sky-500 flex items-center justify-center text-white font-black text-lg shadow-md shadow-blue-500/25">
                  사
                </div>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <h1 className="font-black text-xl text-slate-900 tracking-tight">사장친구</h1>
                    <span className="px-1.5 py-0.5 text-[10px] font-bold bg-blue-50 text-blue-600 rounded">AI Web</span>
                  </div>
                  <p className="text-xs text-slate-400 font-medium">초지역 매장 AI 비서</p>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons in Sidebar */}
            <div className="p-4 border-b border-slate-100 space-y-2">
              <button
                onClick={handleQuickUpload}
                className="w-full py-2.5 px-3.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl text-xs font-bold transition flex items-center justify-between group"
              >
                <div className="flex items-center space-x-2">
                  <Package className="w-4 h-4 text-blue-600" />
                  <span>자료/명세서 등록</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-blue-500 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                onClick={handleQuickMarketing}
                className="w-full py-2.5 px-3.5 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-xl text-xs font-bold transition flex items-center justify-between group"
              >
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>AI 마케팅 기획</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-amber-600 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto">
              <div className="px-3 pb-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                주요 서비스
              </div>
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-bold transition-all ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                      <span>{item.label}</span>
                    </div>

                    {item.badge && (
                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : item.badgeColor || 'bg-blue-50 text-blue-600'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Store Information & Mode Switcher at bottom of Sidebar */}
            <div className="p-4 border-t border-slate-100 bg-slate-50/60 space-y-3">
              <div className="p-3 bg-white rounded-2xl border border-slate-200/80 shadow-sm">
                <div className="flex items-center space-x-2.5">
                  <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0">
                    <Store className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-slate-900 truncate">
                      {storeProfile.storeName || '사장친구 카페'}
                    </h4>
                    <p className="text-[11px] text-slate-400 truncate">
                      {storeProfile.representativeName} 사장님 · {storeProfile.category}
                    </p>
                  </div>
                </div>
                <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px]">
                  <span className="flex items-center space-x-1 text-emerald-600 font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>초지역 데이터 연동 중</span>
                  </span>
                  <span className="text-slate-400">강남 테헤란로</span>
                </div>
              </div>

              {/* Toggle to Onboarding view */}
              <button
                onClick={() => {
                  setAppMode('onboarding');
                  showToast('온보딩 화면으로 전환되었습니다.');
                }}
                className="w-full py-2 px-3 text-xs font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition text-center flex items-center justify-center space-x-1.5 border border-slate-200 bg-white"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>온보딩(가입) 화면 보기</span>
              </button>
            </div>
          </aside>

          {/* Mobile Drawer Navigation (Small screens) */}
          {mobileMenuOpen && (
            <div className="fixed inset-0 z-50 lg:hidden flex">
              <div 
                className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
                onClick={() => setMobileMenuOpen(false)}
              ></div>
              <div className="relative w-72 max-w-[80vw] bg-white h-full shadow-2xl flex flex-col justify-between z-10">
                <div>
                  <div className="p-5 flex items-center justify-between border-b border-slate-100">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white font-black text-sm">
                        사
                      </div>
                      <span className="font-black text-lg text-slate-900">사장친구</span>
                    </div>
                    <button 
                      onClick={() => setMobileMenuOpen(false)}
                      className="p-1 rounded-lg text-slate-400 hover:text-slate-700"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  <nav className="p-4 space-y-1">
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => handleNavClick(item.id)}
                          className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-bold transition ${
                            isActive
                              ? 'bg-blue-600 text-white'
                              : 'text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            <Icon className="w-5 h-5" />
                            <span>{item.label}</span>
                          </div>
                          {item.badge && (
                            <span className={`text-[10px] px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-600'}`}>
                              {item.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                <div className="p-4 border-t border-slate-100 bg-slate-50">
                  <button
                    onClick={() => {
                      setAppMode('onboarding');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700"
                  >
                    온보딩 화면 보기
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Main Web Content Column */}
          <div className="flex-1 flex flex-col min-w-0 min-h-screen">
            {/* Global Web Header */}
            <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
              {/* Left: Mobile hamburger + Breadcrumbs / Title */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setMobileMenuOpen(true)}
                  className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition"
                  aria-label="메뉴 열기"
                >
                  <Menu className="w-6 h-6" />
                </button>

                <div>
                  <div className="flex items-center space-x-2 text-xs text-slate-400 font-semibold">
                    <span>사장친구 웹</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                    <span className="text-blue-600 font-bold">
                      {navItems.find(t => t.id === activeTab)?.label || '대시보드'}
                    </span>
                  </div>
                  <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight leading-tight">
                    {storeProfile.storeName || '사장친구 카페'}
                  </h2>
                </div>
              </div>

              {/* Right: Weather Widget + Quick Actions + Notifications + Profile */}
              <div className="flex items-center space-x-2 sm:space-x-4">
                {/* Real-time Weather Widget Pill */}
                <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-sky-50 border border-sky-100 text-sky-800 text-xs font-bold">
                  <CloudSun className="w-4 h-4 text-sky-600" />
                  <span>28°C 맑음</span>
                  <span className="text-slate-300">|</span>
                  <span className="text-sky-600 font-medium">강남구 테헤란로</span>
                </div>

                {/* Quick Action Button on Top Bar */}
                <button
                  onClick={handleQuickUpload}
                  className="hidden md:flex items-center space-x-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition shadow-sm"
                >
                  <Package className="w-3.5 h-3.5" />
                  <span>자료 등록</span>
                </button>

                {/* Notifications Bell */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setNotificationOpen(!notificationOpen);
                      showToast('알림: 이번 주말 강남 마라톤으로 아이스 음료 수요 35% 증가 전망!');
                    }}
                    className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition relative"
                    aria-label="알림"
                  >
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full ring-2 ring-white"></span>
                  </button>
                </div>

                {/* User Avatar */}
                <div className="flex items-center space-x-2 pl-1 sm:pl-2 border-l border-slate-200">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-black text-xs flex items-center justify-center shadow-sm">
                    {storeProfile.representativeName ? storeProfile.representativeName[0] : '김'}
                  </div>
                  <span className="hidden md:inline-block text-xs font-bold text-slate-800">
                    {storeProfile.representativeName} 사장님
                  </span>
                </div>
              </div>
            </header>

            {/* Page View Body */}
            <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
              {children}
            </main>
          </div>
        </div>
      )}
    </div>
  );
}
