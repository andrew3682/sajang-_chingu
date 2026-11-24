import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, ChevronDown, MapPin } from 'lucide-react';

export default function Step02_StoreInfo() {
  const { setOnboardingStep, storeProfile, setStoreProfile, showToast } = useApp();
  const [formData, setFormData] = useState({
    representativeName: storeProfile.representativeName || '김사장',
    storeName: storeProfile.storeName || '사장친구 카페',
    category: storeProfile.category || '카페 · 음료',
    address: storeProfile.address || '서울시 강남구 테헤란로 123',
  });

  const categories = ['카페 · 음료', '베이커리 · 디저트', '일반음식점', '주점 · 호프', '패스트푸드', '소매 · 기타'];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.representativeName || !formData.storeName || !formData.address) {
      showToast('모든 항목을 입력해주세요.');
      return;
    }
    setStoreProfile(prev => ({ ...prev, ...formData }));
    setOnboardingStep(3);
  };

  return (
    <div className="flex flex-col min-h-[640px] h-full justify-between px-6 py-6 sm:px-8 sm:py-8 select-none">
      <div>
        {/* Top Circular Back Button */}
        <div className="mb-6">
          <button
            type="button"
            onClick={() => setOnboardingStep(1)}
            className="w-9 h-9 rounded-full bg-slate-100/90 hover:bg-slate-200 active:scale-95 flex items-center justify-center text-slate-700 transition"
            aria-label="이전 단계"
          >
            <ChevronLeft className="w-5 h-5 -ml-0.5" />
          </button>
        </div>

        {/* Section Heading */}
        <div className="space-y-1 mb-6">
          <span className="text-xs font-bold text-blue-600 tracking-tight">
            매장 프로필
          </span>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            매장 정보를 알려주세요
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-medium">
            꼭 필요한 정보만 간단히 여쭤볼게요.
          </p>
        </div>

        {/* Input Form */}
        <form id="store-form" onSubmit={handleSubmit} className="space-y-4">
          {/* Representative Name */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              대표자명
            </label>
            <input
              type="text"
              value={formData.representativeName}
              onChange={(e) => setFormData({ ...formData, representativeName: e.target.value })}
              placeholder="대표자명을 입력하세요"
              className="w-full px-4 py-3.5 bg-[#F8FAFC] border border-slate-200/90 rounded-2xl text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
            />
          </div>

          {/* Store Name */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              매장 이름
            </label>
            <input
              type="text"
              value={formData.storeName}
              onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
              placeholder="매장 이름을 입력하세요"
              className="w-full px-4 py-3.5 bg-[#F8FAFC] border border-slate-200/90 rounded-2xl text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              업종
            </label>
            <div className="relative">
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3.5 bg-[#F8FAFC] border border-slate-200/90 rounded-2xl text-sm font-semibold text-slate-800 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition pr-10 cursor-pointer"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-500 absolute right-4 top-4 pointer-events-none" />
            </div>
          </div>

          {/* Store Address */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              매장 주소
            </label>
            <div className="relative">
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="매장 도로명 주소를 입력하세요"
                className="w-full px-4 py-3.5 bg-[#F8FAFC] border border-slate-200/90 rounded-2xl text-sm font-semibold text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition pr-11"
              />
              <div className="absolute right-3.5 top-3.5 w-6 h-6 flex items-center justify-center text-blue-600 pointer-events-none">
                <MapPin className="w-4 h-4 stroke-[2.2]" />
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Bottom Submit Button */}
      <div className="pt-6">
        <button
          type="submit"
          form="store-form"
          className="w-full py-4 bg-[#2563EB] hover:bg-blue-700 active:scale-[0.99] text-white font-bold rounded-2xl shadow-lg shadow-blue-500/25 transition flex items-center justify-center space-x-1.5 text-sm tracking-tight"
        >
          <span>다음</span>
          <span className="text-base font-normal">→</span>
        </button>
      </div>
    </div>
  );
}
