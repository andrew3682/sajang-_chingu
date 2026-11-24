import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  // Navigation State: 'onboarding' | 'main'
  const [appMode, setAppMode] = useState('main'); // default to 'main' so user immediately sees the rich dashboard, can easily toggle to 'onboarding'
  const [onboardingStep, setOnboardingStep] = useState(1); // 1, 2, 3, 4
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'forecast' | 'inventory' | 'marketing' | 'more'

  // Store Profile State
  const [storeProfile, setStoreProfile] = useState({
    representativeName: '김사장',
    storeName: '사장친구 카페',
    category: '카페·음료',
    address: '서울시 강남구 테헤란로 123',
    weatherConnected: true,
    locationConnected: true,
  });

  // Inventory State
  const [inventoryStep, setInventoryStep] = useState('upload'); // 'upload' | 'result'
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [inventorySummary, setInventorySummary] = useState({
    normal: 28,
    caution: 3,
    warning: 2,
    lastUpdated: '오늘 09:24 기준'
  });

  const [inventoryItems, setInventoryItems] = useState([
    { id: 1, name: '우유(멸균)', inbound: '+12L', remaining: '7L', status: '부족', statusColor: 'bg-red-50 text-red-600 border-red-200' },
    { id: 2, name: '원두', inbound: '+5kg', remaining: '1.5kg', status: '주의', statusColor: 'bg-amber-50 text-amber-600 border-amber-200' },
    { id: 3, name: '바닐라시럽', inbound: '+20병', remaining: '31개', status: '충분', statusColor: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
    { id: 4, name: '테이크아웃 컵', inbound: '+500개', remaining: '1000개', status: '과다', statusColor: 'bg-slate-100 text-slate-600 border-slate-200' },
  ]);

  const [orderRecommendations, setOrderRecommendations] = useState([
    { id: 1, name: '우유 1L', count: '12개', price: '32,000원', supplier: '서울우유', tag: '행사 대비 추천', tagColor: 'bg-blue-50 text-blue-600' },
    { id: 2, name: '원두 1kg', count: '2개', price: '120,000원', supplier: '카라멜빈', tag: '3일 내 부족 예상', tagColor: 'bg-amber-50 text-amber-600' },
  ]);

  const [pendingReview, setPendingReview] = useState({
    nameMismatch: {
      raw: '수박청/밀크티 1000ml',
      suggested: '수박청(과일청) 1L',
      confirmed: '수박청(과일청) 1L'
    },
    quantityConfirm: {
      raw: '카카오톡 증명서에서 연결데이터 - 대용량 72%',
      selectedQty: '6'
    }
  });

  // Marketing State
  const [marketingStep, setMarketingStep] = useState(1); // 1: 전략추천, 2: 실행안, 3: 콘텐츠, 4: 채널발행
  const [marketingTab, setMarketingTab] = useState('auto'); // 'auto' | 'custom'
  const [customGoalText, setCustomGoalText] = useState('');
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishedSuccess, setPublishedSuccess] = useState(null); // 'instagram' | 'carrot' | 'link'

  // Toast notification state
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Trigger simulate upload & OCR
  const handleSimulateUpload = (file = null) => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setInventoryStep('result');
      showToast('AI가 사진 분석을 완료했습니다!');
    }, 1200);
  };

  const handleApplyInventoryAndOrder = () => {
    showToast('재고 및 발주 내역이 성공적으로 반영되었습니다.');
    setInventoryStep('upload');
  };

  return (
    <AppContext.Provider
      value={{
        appMode,
        setAppMode,
        onboardingStep,
        setOnboardingStep,
        activeTab,
        setActiveTab,
        storeProfile,
        setStoreProfile,
        inventoryStep,
        setInventoryStep,
        isAnalyzing,
        inventorySummary,
        inventoryItems,
        orderRecommendations,
        pendingReview,
        setPendingReview,
        handleSimulateUpload,
        handleApplyInventoryAndOrder,
        marketingStep,
        setMarketingStep,
        marketingTab,
        setMarketingTab,
        customGoalText,
        setCustomGoalText,
        isPublishing,
        setIsPublishing,
        publishedSuccess,
        setPublishedSuccess,
        toastMessage,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
