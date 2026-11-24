import React, { useRef } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Camera,
  Upload,
  HelpCircle,
  ArrowRight,
  CheckCircle,
  AlertTriangle,
  AlertCircle,
  Loader2,
  FileText,
  Sparkles,
  Info,
  Check,
  ListFilter
} from 'lucide-react';
import TopHeader from '../Common/TopHeader';

export default function InventoryUpload() {
  const { handleSimulateUpload, isAnalyzing, inventorySummary, showToast, setInventoryStep } = useApp();
  const fileInputRef = useRef(null);

  const onFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleSimulateUpload(e.target.files[0]);
    }
  };

  const triggerUpload = () => {
    handleSimulateUpload();
  };

  return (
    <div className="space-y-6">
      <TopHeader
        title="AI 재고 및 발주 관리"
        subtitle="사진 한 장으로 간편 정리"
        rightAction={
          <button
            onClick={() => setInventoryStep('result')}
            className="flex items-center space-x-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition"
          >
            <span>최근 분석 결과 보기</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        }
      />

      {/* Main 2-Column Web Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (7 cols): Upload Dropzone & Guide */}
        <div className="lg:col-span-7 space-y-5">
          <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-extrabold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">
                  Vision AI OCR 탑재
                </span>
                <h3 className="text-lg font-black text-slate-900 mt-1.5">
                  거래명세서 또는 매장 진열대 등록
                </h3>
              </div>
              <button
                onClick={() => showToast('영수증, 세금계산서, 수기 간이영수증, 진열대 사진을 모두 인식합니다.')}
                className="text-xs font-bold text-slate-400 hover:text-blue-600 flex items-center space-x-1"
              >
                <HelpCircle className="w-4 h-4" />
                <span>지원 서식 안내</span>
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
              매일 들어오는 영수증, 거래명세서, 재고표 또는 진열대 사진을 올려주세요.<br className="hidden sm:inline" />
              AI가 품목명, 입고 수량, 단가를 자동으로 읽어 기존 데이터와 동기화합니다.
            </p>

            {/* Drag and Drop Zone */}
            <div
              onClick={triggerUpload}
              className="border-2 border-dashed border-blue-200 hover:border-blue-500 bg-blue-50/40 hover:bg-blue-50/70 rounded-3xl p-8 sm:p-12 flex flex-col items-center justify-center cursor-pointer transition active:scale-[0.99] group text-center"
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={onFileChange}
                accept="image/*"
                className="hidden"
              />

              {isAnalyzing ? (
                <div className="flex flex-col items-center py-6">
                  <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
                  <p className="text-base font-bold text-slate-900">AI가 문서를 정밀 분석하고 있어요...</p>
                  <p className="text-xs text-slate-400 mt-1.5">
                    품목명 표준화 매칭 및 주말 수요 기반 발주량 산출 중
                  </p>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center mb-4 shadow-lg shadow-blue-500/25 group-hover:scale-110 transition">
                    <Camera className="w-8 h-8" />
                  </div>
                  <h4 className="text-base font-bold text-slate-900 mb-1">
                    사진을 끌어다 놓거나 클릭하여 업로드
                  </h4>
                  <p className="text-xs text-slate-500 max-w-sm mb-4">
                    스마트폰으로 찍은 사진, 스캔 파일, 전자세금계산서 PDF 지원
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerUpload();
                    }}
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-500/20 transition"
                  >
                    파일 선택 또는 시뮬레이션 분석 시작
                  </button>
                  <span className="text-[11px] text-slate-400 mt-3">
                    지원 포맷: JPG, PNG, PDF, TIFF (최대 20MB)
                  </span>
                </div>
              )}
            </div>

            {/* Feature Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs font-bold text-slate-800">품목 자동 매칭</p>
                <p className="text-[11px] text-slate-500 mt-0.5">상호마다 다른 품목명 자동 표준화</p>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs font-bold text-slate-800">재고 실시간 합산</p>
                <p className="text-[11px] text-slate-500 mt-0.5">기존 잔여량과 즉시 연동 계산</p>
              </div>
              <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs font-bold text-slate-800">행사 맞춤 발주</p>
                <p className="text-[11px] text-slate-500 mt-0.5">주말 날씨와 행사에 맞춰 발주량 제안</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Current Inventory Summary & Status */}
        <div className="lg:col-span-5 space-y-5">
          {/* Current Inventory Summary Card */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-black text-slate-900">현재 매장 재고 현황</h3>
                <p className="text-xs text-slate-400 mt-0.5">{inventorySummary.lastUpdated}</p>
              </div>
              <button
                onClick={() => setInventoryStep('result')}
                className="text-xs font-bold text-blue-600 hover:text-blue-800"
              >
                상세 목록 →
              </button>
            </div>

            {/* 3 Metric Cards */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                <div className="flex items-center justify-center space-x-1 text-emerald-600 mb-1">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-xs font-bold">정상</span>
                </div>
                <p className="text-2xl font-black text-slate-900">{inventorySummary.normal}</p>
                <span className="text-[10px] text-slate-400">품목 유지</span>
              </div>

              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-100">
                <div className="flex items-center justify-center space-x-1 text-amber-600 mb-1">
                  <AlertTriangle className="w-4 h-4" />
                  <span className="text-xs font-bold">주의</span>
                </div>
                <p className="text-2xl font-black text-slate-900">{inventorySummary.caution}</p>
                <span className="text-[10px] text-amber-700 font-medium">잔여량 임박</span>
              </div>

              <div className="p-4 rounded-2xl bg-red-50/70 border border-red-100">
                <div className="flex items-center justify-center space-x-1 text-red-600 mb-1">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-xs font-bold">부족</span>
                </div>
                <p className="text-2xl font-black text-slate-900">{inventorySummary.warning}</p>
                <span className="text-[10px] text-red-600 font-bold">즉시 발주 필요</span>
              </div>
            </div>

            {/* Urgent Items List Preview */}
            <div className="space-y-2 pt-1 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-700">관리 필요 핵심 품목</p>

              <div className="p-3 bg-red-50/60 rounded-xl border border-red-100 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-900">우유(멸균 1L)</span>
                  <p className="text-[11px] text-slate-500">현재 잔여 7L / 주말 권장 19L</p>
                </div>
                <span className="px-2 py-0.5 bg-red-100 text-red-700 font-bold text-[10px] rounded-md">
                  부족 (12L 발주 권장)
                </span>
              </div>

              <div className="p-3 bg-amber-50/60 rounded-xl border border-amber-100 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-slate-900">시그니처 원두</span>
                  <p className="text-[11px] text-slate-500">현재 잔여 1.5kg / 주말 권장 3.5kg</p>
                </div>
                <span className="px-2 py-0.5 bg-amber-100 text-amber-700 font-bold text-[10px] rounded-md">
                  주의 (2kg 발주 권장)
                </span>
              </div>
            </div>

            <button
              onClick={() => setInventoryStep('result')}
              className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-2xl shadow-sm transition active:scale-[0.98] flex items-center justify-center space-x-1.5"
            >
              <span>AI 분석 결과 및 추천 발주 확인</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
