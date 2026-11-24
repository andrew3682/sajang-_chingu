import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Check,
  HelpCircle,
  ShoppingBag,
  ArrowRight,
  ChevronDown,
  RefreshCw,
  PlusCircle,
  FileCheck2,
  AlertCircle,
  Layers,
  ArrowLeft
} from 'lucide-react';
import TopHeader from '../Common/TopHeader';

export default function InventoryResult() {
  const {
    inventoryItems,
    orderRecommendations,
    pendingReview,
    setPendingReview,
    handleApplyInventoryAndOrder,
    setInventoryStep,
    showToast
  } = useApp();

  const [confirmedName, setConfirmedName] = useState(pendingReview.nameMismatch.confirmed);
  const [confirmedQty, setConfirmedQty] = useState(pendingReview.quantityConfirm.selectedQty);

  const handleConfirmSubmit = () => {
    handleApplyInventoryAndOrder();
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <TopHeader
        title="AI 재고 및 발주 분석 결과"
        subtitle="Vision OCR & LLM 파싱 완료"
        showBack={true}
        onBack={() => setInventoryStep('upload')}
        rightAction={
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setInventoryStep('upload')}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition"
            >
              다른 자료 추가 등록
            </button>
            <button
              onClick={handleConfirmSubmit}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-500/20 transition flex items-center space-x-1.5"
            >
              <Check className="w-4 h-4" />
              <span>재고·발주 내역 전체 반영</span>
            </button>
          </div>
        }
      />

      {/* Success Notification Banner */}
      <div className="p-4 sm:p-5 rounded-3xl bg-emerald-50 border border-emerald-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center space-x-3.5">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm">
            <Check className="w-5 h-5 stroke-[3]" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-emerald-950">
              자료 1장 분석 완료 — 입고 수량 집계 및 행사 대비 발주 추천 완료
            </h4>
            <p className="text-xs text-emerald-700 mt-0.5">
              기존 매장 데이터베이스와 대조하여 품목을 자동 매칭하고 주말 마라톤 수요를 반영했습니다.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
            인식 정확도 99.2%
          </span>
        </div>
      </div>

      {/* Full-width Inventory Table Card */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-black text-slate-900">식자재 입고 및 재고 현황</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              등록된 영수증/명세서의 품목과 기존 잔여량이 통합된 상태입니다.
            </p>
          </div>
          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full self-start sm:self-auto">
            총 {inventoryItems.length}개 품목 인식됨
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider">
                <th className="py-3 px-3">품목명</th>
                <th className="py-3 px-3">이번 입고 수량</th>
                <th className="py-3 px-3">현재 잔여량</th>
                <th className="py-3 px-3">주말 예상 소비</th>
                <th className="py-3 px-3 text-right">상태</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
              {inventoryItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 transition">
                  <td className="py-3 px-3 font-bold text-slate-900 flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                    <span>{item.name}</span>
                  </td>
                  <td className="py-3 px-3 text-blue-600 font-bold text-sm">
                    {item.inbound}
                  </td>
                  <td className="py-3 px-3 font-semibold">
                    {item.remaining}
                  </td>
                  <td className="py-3 px-3 text-slate-500">
                    {item.id === 1 ? '19L (행사로 +35%)' : item.id === 2 ? '3.5kg (수요 급증)' : '적정 수준'}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${item.statusColor}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 2-Column Bottom Section: Left (AI Recommended Orders) & Right (Fuzzy Match Human Confirmation) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Order Recommendations */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-900">AI 추천 발주 목록</h3>
                  <p className="text-xs text-slate-400">주말 행사 및 폭염 대비 자동 계산</p>
                </div>
              </div>
              <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                원클릭 연동 가능
              </span>
            </div>

            <div className="space-y-3">
              {orderRecommendations.map((order) => (
                <div
                  key={order.id}
                  className="p-4 bg-slate-50 hover:bg-slate-100/80 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-slate-200/80 transition"
                >
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-slate-900">{order.name}</span>
                      <span className="text-xs text-blue-600 font-extrabold">({order.count})</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      예상가 {order.price} · 주 거래처 [{order.supplier}]
                    </p>
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center">
                    <span className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full ${order.tagColor}`}>
                      {order.tag}
                    </span>
                    <p className="text-[11px] text-slate-500 mt-1">3일 내 품절 주의</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-blue-50/70 rounded-2xl border border-blue-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <span className="text-slate-600 font-semibold">자동 정리된 발주 견적 총합</span>
              <span className="font-black text-sm text-blue-700">5종 41건 / 부가세 포함 ₩128,000</span>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Fuzzy Matching Confirmation Form */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl bg-amber-50/70 border border-amber-200 shadow-sm space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <HelpCircle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-black text-amber-950">AI 확인 필요 항목</h4>
                <p className="text-xs text-amber-800">모호한 명칭 또는 수량을 직접 확인해주세요</p>
              </div>
            </div>

            {/* Question 1: Product Name */}
            <div className="bg-white p-4 rounded-2xl border border-amber-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400">품목명 표준화 확인</span>
                <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">유사도 87%</span>
              </div>
              <p className="text-xs text-slate-500 line-through">
                영수증 원문: "{pendingReview.nameMismatch.raw}"
              </p>
              <div className="pt-1">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  매장 표준 품목으로 저장:
                </label>
                <input
                  type="text"
                  value={confirmedName}
                  onChange={(e) => setConfirmedName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                />
              </div>
            </div>

            {/* Question 2: Quantity */}
            <div className="bg-white p-4 rounded-2xl border border-amber-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-400">수량 확인</span>
                <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">수기 확인</span>
              </div>
              <p className="text-xs text-slate-500">
                인식 텍스트: "{pendingReview.quantityConfirm.raw}"
              </p>
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-bold text-slate-700">확정 입고 수량:</span>
                <select
                  value={confirmedQty}
                  onChange={(e) => setConfirmedQty(e.target.value)}
                  className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
                >
                  {[4, 5, 6, 7, 8, 10, 12].map(n => (
                    <option key={n} value={n}>{n}개 입고</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Confirm Button */}
            <button
              onClick={handleConfirmSubmit}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-2xl shadow-lg shadow-blue-500/25 transition active:scale-[0.98] flex items-center justify-center space-x-2"
            >
              <span>확인하고 재고·발주 내역에 반영</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
