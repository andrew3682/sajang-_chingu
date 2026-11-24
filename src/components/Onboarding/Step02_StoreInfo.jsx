import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, MapPin, ChevronDown, ArrowRight } from 'lucide-react';

export default function Step02_StoreInfo() {
  const { setOnboardingStep, storeProfile, setStoreProfile, showToast } = useApp();
  const [formData, setFormData] = useState({
    representativeName: storeProfile.representativeName || '김사장',
    storeName: storeProfile.storeName || '사장친구 카페',
    category: storeProfile.category || '카페·음료',
    address: storeProfile.address || '서울시 강남구 테헤란로 123',
  });

  const categories = ['카페·음료', '베이커리·디저트', '일반음식점(한식/중식/일식/양식)', '주점·호프', '패스트푸드', '소매·기타'];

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
    <div className="flex flex-col p-6 sm:p-10 space-y-6">
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={() => setOnboardingStep(1)}
            className="p-1 -ml-1 text-slate-500 hover:text-slate-900 transition flex items-center space-x-1"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="text-xs font-bold">이전</span>
          </button>
          <span className="text-xs font-semibold text-slate-400">2 / 4 단계</span>
        </div>

        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full">
          매장 프로필 등록
        </span>
        <h2 className="text-2xl font-black text-slate-900 leading-snug mt-2">
          매장 기본 정보를 알려주세요
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          초지역 날씨와 상권 축제 분석을 위해 꼭 필요한 정보만 여쭤볼게요.
        </p>
      </div>

      {/* Form Inputs */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            대표자명
          </label>
          <input
            type="text"
            value={formData.representativeName}
            onChange={(e) => setFormData({ ...formData, representativeName: e.target.value })}
            placeholder="대표자명을 입력하세요"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            매장 상호명
          </label>
          <input
            type="text"
            value={formData.storeName}
            onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
            placeholder="예: 사장친구 카페 테헤란점"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            업종 분류
          </label>
          <div className="relative">
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition pr-10"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-3.5 pointer-events-none" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            매장 도로명 주소 (상권 분석 기준지)
          </label>
          <div className="relative">
            <input
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="예: 서울시 강남구 테헤란로 123"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition pr-10"
            />
            <MapPin className="w-4 h-4 text-blue-600 absolute right-3.5 top-3.5 pointer-events-none" />
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/25 transition active:scale-[0.99] flex items-center justify-center space-x-2 text-sm"
          >
            <span>다음 단계 (데이터 연동)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
