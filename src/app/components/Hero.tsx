"use client";

import { useEffect, useRef, useState } from "react";

type PetType = "강아지" | "고양이" | "새" | "기타";
type PetSize = "소형 (5kg 이하)" | "중형 (5~15kg)" | "대형 (15kg 이상)";

interface HeroProps {
  onGenerate: (params: {
    destination: string;
    startDate: string;
    endDate: string;
    petType: PetType;
    petSize: PetSize;
    notes: string;
  }) => void;
  loading: boolean;
}

export default function Hero({ onGenerate, loading }: HeroProps) {
  const bgRef = useRef<HTMLDivElement>(null);
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [petType, setPetType] = useState<PetType>("강아지");
  const [petSize, setPetSize] = useState<PetSize>("소형 (5kg 이하)");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = () => {
    if (!destination.trim() || !startDate || !endDate) return;
    onGenerate({ destination, startDate, endDate, petType, petSize, notes });
  };

  const isValid = destination.trim() && startDate && endDate && endDate >= startDate;

  return (
    <section className="relative pt-32 pb-24 px-6 min-h-[90vh] flex items-center overflow-hidden">
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform scale-110"
        style={{ backgroundImage: "url('/hero-bg.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-black/75" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-sm font-semibold px-4 py-1.5 rounded-full mb-6 border border-white/30">
            🇰🇷 한국 반려동물 동반 여행 플래너
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6 drop-shadow-lg">
            반려동물과 함께하는{" "}
            <span className="text-emerald-400">완벽한 여행</span>
          </h1>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            여행지와 날짜, 반려동물 정보를 입력하면 AI가 맞춤 여행 일정을 짜드립니다.
          </p>

          {/* Planner Form */}
          <div id="planner" className="bg-white rounded-3xl shadow-2xl p-6 max-w-2xl mx-auto text-left">
            {/* Destination */}
            <div className="mb-4">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">
                여행지
              </label>
              <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 focus-within:border-emerald-400 focus-within:bg-white transition-all">
                <span className="text-lg">📍</span>
                <input
                  type="text"
                  placeholder="제주도, 강릉, 부산, 경주..."
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none w-full"
                />
              </div>
            </div>

            {/* Date Range */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">
                  출발일
                </label>
                <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 focus-within:border-emerald-400 focus-within:bg-white transition-all">
                  <span className="text-lg">📅</span>
                  <input
                    type="date"
                    min={today}
                    value={startDate}
                    onChange={(e) => {
                      setStartDate(e.target.value);
                      if (endDate && e.target.value > endDate) setEndDate("");
                    }}
                    className="bg-transparent text-sm text-gray-800 outline-none w-full"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">
                  귀환일
                </label>
                <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 focus-within:border-emerald-400 focus-within:bg-white transition-all">
                  <span className="text-lg">📅</span>
                  <input
                    type="date"
                    min={startDate || today}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="bg-transparent text-sm text-gray-800 outline-none w-full"
                  />
                </div>
              </div>
            </div>

            {/* Pet Info */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">
                  반려동물 종류
                </label>
                <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 focus-within:border-emerald-400 focus-within:bg-white transition-all">
                  <span className="text-lg">🐾</span>
                  <select
                    value={petType}
                    onChange={(e) => setPetType(e.target.value as PetType)}
                    className="bg-transparent text-sm text-gray-800 outline-none w-full"
                  >
                    <option>강아지</option>
                    <option>고양이</option>
                    <option>새</option>
                    <option>기타</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">
                  크기
                </label>
                <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 focus-within:border-emerald-400 focus-within:bg-white transition-all">
                  <span className="text-lg">📏</span>
                  <select
                    value={petSize}
                    onChange={(e) => setPetSize(e.target.value as PetSize)}
                    className="bg-transparent text-sm text-gray-800 outline-none w-full"
                  >
                    <option>소형 (5kg 이하)</option>
                    <option>중형 (5~15kg)</option>
                    <option>대형 (15kg 이상)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Notes (optional) */}
            <div className="mb-5">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 block">
                특이사항 <span className="text-gray-400 font-normal normal-case">(선택)</span>
              </label>
              <div className="flex items-start gap-2 px-4 py-3 bg-gray-50 rounded-xl border border-gray-100 focus-within:border-emerald-400 focus-within:bg-white transition-all">
                <span className="text-lg mt-0.5">💬</span>
                <textarea
                  rows={2}
                  placeholder="알레르기, 건강 상태, 선호하는 활동 등을 입력해주세요"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="bg-transparent text-sm text-gray-800 placeholder-gray-400 outline-none w-full resize-none"
                />
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={!isValid || loading}
              className={`w-full py-4 rounded-2xl font-bold text-sm transition-all duration-300 ${
                isValid && !loading
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg hover:shadow-emerald-200 hover:shadow-xl"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="animate-spin">⏳</span> AI가 일정을 생성 중입니다...
                </span>
              ) : (
                "🤖 AI 여행 일정 생성하기"
              )}
            </button>
          </div>

          <p className="text-xs text-white/50 mt-4">
            5만 명 이상의 반려동물 집사들이 이용하는 서비스
          </p>
        </div>

        {/* Quick category pills */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { emoji: "🏨", label: "반려동물 환영 숙소" },
            { emoji: "🍽️", label: "펫 프렌들리 식당" },
            { emoji: "🌳", label: "공원 & 야외 활동" },
            { emoji: "🏥", label: "근처 동물병원 안내" },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-center hover:bg-white/20 transition-all cursor-pointer"
            >
              <div className="text-3xl mb-2">{item.emoji}</div>
              <div className="text-sm font-medium text-white">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
