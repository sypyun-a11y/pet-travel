"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md py-3"
          : "bg-white/90 backdrop-blur-md border-b border-gray-100 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🐾</span>
          <span className={`font-bold text-gray-900 transition-all duration-300 ${scrolled ? "text-lg" : "text-xl"}`}>
            멍냥트래블
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#planner" className="hover:text-emerald-600 transition-colors">일정 만들기</a>
          <a href="#destinations" className="hover:text-emerald-600 transition-colors">여행지</a>
          <a href="#features" className="hover:text-emerald-600 transition-colors">서비스 소개</a>
          <a href="#how-it-works" className="hover:text-emerald-600 transition-colors">이용 방법</a>
        </div>
        <div className="flex items-center gap-3">
          <button className="hidden md:block text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
            로그인
          </button>
          <button
            className={`bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-full transition-all duration-300 ${
              scrolled ? "text-xs px-3 py-1.5" : "text-sm px-4 py-2"
            }`}
          >
            무료 시작하기
          </button>
        </div>
      </div>
    </nav>
  );
}
