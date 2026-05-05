"use client";

import { useState, useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PlanResult from "./components/PlanResult";

interface PlanParams {
  destination: string;
  startDate: string;
  endDate: string;
  petType: string;
  petSize: string;
  notes: string;
}

export default function Home() {
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [destination, setDestination] = useState("");
  const planRef = useRef<HTMLDivElement>(null);

  const handleGenerate = async (params: PlanParams) => {
    setDestination(params.destination);
    setPlan("");
    setLoading(true);

    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });

      if (!res.ok) throw new Error("일정 생성에 실패했습니다.");

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        setPlan((prev) => prev + decoder.decode(value, { stream: true }));
      }
    } catch (err) {
      setPlan(`오류가 발생했습니다. 잠시 후 다시 시도해주세요.\n\n${err}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />
      <Hero onGenerate={handleGenerate} loading={loading} />
      <div ref={planRef}>
        <PlanResult plan={plan} loading={loading} destination={destination} />
      </div>
      <Stats />
      <Features />
      <HowItWorks />
      <Destinations />
      <Testimonials />
      <CallToAction onStart={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
      <Footer />
    </div>
  );
}

function Stats() {
  const stats = [
    { value: "5,000+", label: "반려동물 동반 여행지" },
    { value: "2,000+", label: "반려동물 환영 숙소" },
    { value: "5만+", label: "행복한 집사들" },
    { value: "4.9★", label: "평균 만족도" },
  ];

  return (
    <section className="py-16 bg-emerald-600">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {stats.map((stat) => (
            <div key={stat.label}>
              <div className="text-4xl font-extrabold mb-1">{stat.value}</div>
              <div className="text-emerald-100 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      emoji: "🤖",
      title: "AI 맞춤 여행 일정",
      description:
        "반려동물의 종류와 크기를 고려해 AI가 최적의 일정을 자동으로 생성해드립니다. 숙소, 식당, 활동까지 한 번에.",
    },
    {
      emoji: "🏨",
      title: "반려동물 환영 숙소",
      description:
        "숨겨진 추가 요금 없이 반려동물을 진정으로 환영하는 검증된 호텔, 펜션, 캠핑장을 안내해드립니다.",
    },
    {
      emoji: "🍽️",
      title: "펫 프렌들리 식당 & 카페",
      description:
        "반려동물과 함께 입장 가능한 맛집과 카페를 여행지별로 큐레이션해드립니다.",
    },
    {
      emoji: "💉",
      title: "건강 & 여행 서류 안내",
      description:
        "예방접종, 건강증명서, 교통수단별 반려동물 탑승 규정을 최신 정보로 제공합니다.",
    },
    {
      emoji: "📋",
      title: "스마트 준비물 체크리스트",
      description:
        "반려동물 종류, 목적지 기후, 여행 기간에 맞춰 자동 생성되는 맞춤 짐 목록을 받아보세요.",
    },
    {
      emoji: "🏥",
      title: "응급 동물병원 안내",
      description:
        "여행지 근처 응급 동물병원을 즉시 찾을 수 있어 예상치 못한 상황에도 안심하고 여행할 수 있습니다.",
    },
  ];

  return (
    <section id="features" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
            반려동물 동반 여행, 이제 걱정 없이
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            계획부터 귀가까지, 반려동물과의 여정 모든 단계를 지원합니다.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-2xl border border-gray-100 hover:border-emerald-200 hover:shadow-md transition-all group"
            >
              <div className="text-4xl mb-4">{f.emoji}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors">
                {f.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      step: "01",
      emoji: "✏️",
      title: "여행 정보 입력",
      description: "여행지, 날짜, 반려동물 종류와 크기를 입력하세요. 특이사항이 있으면 추가로 적어주세요.",
    },
    {
      step: "02",
      emoji: "🤖",
      title: "AI 일정 자동 생성",
      description: "AI가 반려동물 친화 숙소, 식당, 활동을 포함한 맞춤 여행 일정을 실시간으로 생성합니다.",
    },
    {
      step: "03",
      emoji: "🎒",
      title: "반려동물과 출발!",
      description: "완성된 일정과 준비물 체크리스트를 들고 반려동물과 함께 신나는 여행을 떠나세요.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">이용 방법</h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            단 3단계로 완벽한 반려동물 동반 여행 일정을 만들어보세요.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          {steps.map((s, i) => (
            <div key={s.step} className="relative text-center">
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-px border-t-2 border-dashed border-emerald-200" />
              )}
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-emerald-50 text-4xl mb-6 shadow-sm">
                {s.emoji}
              </div>
              <div className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-2">
                Step {s.step}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Destinations() {
  const destinations = [
    { name: "제주도", region: "제주특별자치도", emoji: "🌊", tag: "섬 & 자연", color: "from-cyan-400 to-blue-600" },
    { name: "강릉", region: "강원도", emoji: "☕", tag: "바다 & 커피거리", color: "from-amber-400 to-orange-500" },
    { name: "가평", region: "경기도", emoji: "🏕️", tag: "계곡 & 캠핑", color: "from-emerald-400 to-teal-600" },
    { name: "부산", region: "부산광역시", emoji: "🌅", tag: "해변 & 도시", color: "from-rose-400 to-pink-600" },
    { name: "경주", region: "경상북도", emoji: "🏛️", tag: "역사 & 문화", color: "from-violet-400 to-purple-600" },
    { name: "여수", region: "전라남도", emoji: "🎆", tag: "야경 & 해산물", color: "from-sky-400 to-indigo-600" },
  ];

  return (
    <section id="destinations" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-2">인기 반려동물 동반 여행지</h2>
            <p className="text-gray-500 text-lg">집사들이 선택한 베스트 국내 여행지</p>
          </div>
          <button className="text-emerald-600 font-semibold text-sm hover:underline whitespace-nowrap">
            전체 여행지 보기 →
          </button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((d) => (
            <div
              key={d.name}
              className="group relative rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className={`bg-gradient-to-br ${d.color} h-48 flex items-end p-5`}>
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {d.tag}
                </div>
                <div>
                  <div className="text-white/80 text-sm font-medium flex items-center gap-1.5">
                    <span>{d.emoji}</span> {d.region}
                  </div>
                  <div className="text-white text-2xl font-extrabold">{d.name}</div>
                </div>
              </div>
              <div className="p-4 bg-white flex items-center justify-between">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s} className="text-amber-400 text-sm">★</span>
                  ))}
                  <span className="text-gray-400 text-sm ml-1">반려동물 친화</span>
                </div>
                <span className="text-emerald-600 text-sm font-semibold group-hover:translate-x-1 transition-transform inline-block">
                  일정 만들기 →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      quote:
        "제주도 여행 일정을 AI가 짜줬는데 정말 완벽했어요! 반려견과 함께 갈 수 있는 숙소, 카페, 산책로까지 모두 포함되어 있었어요.",
      name: "김지수",
      pet: "골든리트리버 집사",
      emoji: "🐕",
    },
    {
      quote:
        "고양이와 강릉 여행이 처음이라 걱정됐는데, AI 일정 덕분에 반려묘도 스트레스 없이 즐길 수 있었어요. 다음 여행도 꼭 쓸게요!",
      name: "박민준",
      pet: "러시안블루 집사",
      emoji: "🐈",
    },
    {
      quote:
        "부산 여행 중 갑자기 강아지가 아파서 당황했는데, 동물병원 안내 기능 덕분에 바로 찾을 수 있었어요. 정말 든든합니다.",
      name: "이서연",
      pet: "프렌치불독 집사",
      emoji: "🐾",
    },
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-4">집사들의 생생 후기</h2>
          <p className="text-gray-500 text-lg">반려동물과 함께 여행한 집사들의 이야기</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="text-3xl mb-4">{t.emoji}</div>
              <p className="text-gray-700 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div>
                <div className="font-bold text-gray-900">{t.name}</div>
                <div className="text-emerald-600 text-sm">{t.pet}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CallToAction({ onStart }: { onStart: () => void }) {
  return (
    <section className="py-24 px-6 bg-emerald-600">
      <div className="max-w-3xl mx-auto text-center text-white">
        <div className="text-5xl mb-6">🐾</div>
        <h2 className="text-4xl font-extrabold mb-4">반려동물과 특별한 여행을 떠날 준비됐나요?</h2>
        <p className="text-emerald-100 text-lg mb-10 max-w-xl mx-auto">
          5만 명 이상의 집사들이 선택한 반려동물 동반 여행 플래너. 지금 무료로 시작해보세요.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onStart}
            className="bg-white text-emerald-700 font-bold px-8 py-4 rounded-full hover:bg-emerald-50 transition-colors text-sm shadow-lg"
          >
            지금 일정 만들기 🤖
          </button>
          <button className="border-2 border-white/50 text-white font-bold px-8 py-4 rounded-full hover:bg-white/10 transition-colors text-sm">
            이용 방법 보기
          </button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🐾</span>
              <span className="text-white font-bold text-lg">멍냥트래블</span>
            </div>
            <p className="text-sm leading-relaxed">
              반려동물과 함께하는 모든 여행이 행복하고 안전할 수 있도록, 최선을 다해 도와드립니다.
            </p>
          </div>
          {[
            {
              title: "서비스",
              links: ["AI 일정 생성", "여행지 탐색", "숙소 검색", "식당 & 카페", "동물병원 찾기"],
            },
            {
              title: "회사",
              links: ["회사 소개", "블로그", "채용", "언론 보도"],
            },
            {
              title: "고객지원",
              links: ["자주 묻는 질문", "문의하기", "개인정보 처리방침", "이용약관"],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-semibold mb-4 text-sm">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm hover:text-emerald-400 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p>© 2026 멍냥트래블. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-emerald-400 transition-colors">인스타그램</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">유튜브</a>
            <a href="#" className="hover:text-emerald-400 transition-colors">카카오채널</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
