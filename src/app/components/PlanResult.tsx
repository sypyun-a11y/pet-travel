"use client";

import { useEffect, useRef } from "react";

interface PlanResultProps {
  plan: string;
  loading: boolean;
  destination: string;
}

export default function PlanResult({ plan, loading, destination }: PlanResultProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if ((loading || plan) && containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [loading, plan]);

  if (!loading && !plan) return null;

  return (
    <section ref={containerRef} className="py-16 px-6 bg-gradient-to-br from-emerald-50 to-teal-50 min-h-64">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white text-lg">
            🤖
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">
              {destination ? `${destination} 여행 일정` : "AI 여행 일정"}
            </h2>
            <p className="text-sm text-emerald-600 font-medium">
              {loading ? "AI가 맞춤 일정을 생성하고 있습니다..." : "일정 생성 완료 ✓"}
            </p>
          </div>
          {!loading && plan && (
            <button
              onClick={() => {
                navigator.clipboard.writeText(plan);
              }}
              className="ml-auto text-xs text-gray-500 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-white hover:text-emerald-600 hover:border-emerald-300 transition-all"
            >
              📋 복사하기
            </button>
          )}
        </div>

        <div className="bg-white rounded-3xl shadow-sm p-8 prose prose-sm prose-emerald max-w-none">
          {loading && !plan && (
            <div className="flex items-center gap-3 text-gray-400 py-8">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
              <span className="text-sm">일정을 생성하고 있습니다...</span>
            </div>
          )}
          {plan && <MarkdownRenderer content={plan} />}
          {loading && plan && (
            <span className="inline-block w-0.5 h-4 bg-emerald-500 animate-pulse ml-0.5 align-middle" />
          )}
        </div>
      </div>
    </section>
  );
}

function MarkdownRenderer({ content }: { content: string }) {
  const lines = content.split("\n");

  return (
    <div className="space-y-1 leading-relaxed text-gray-800 text-sm">
      {lines.map((line, i) => {
        if (line.startsWith("## ")) {
          return (
            <h2 key={i} className="text-2xl font-extrabold text-gray-900 mt-8 mb-3 first:mt-0">
              {line.replace(/^## /, "")}
            </h2>
          );
        }
        if (line.startsWith("### ")) {
          return (
            <h3 key={i} className="text-lg font-bold text-emerald-700 mt-6 mb-2">
              {line.replace(/^### /, "")}
            </h3>
          );
        }
        if (line.startsWith("#### ")) {
          return (
            <h4 key={i} className="text-base font-bold text-gray-800 mt-4 mb-1.5">
              {line.replace(/^#### /, "")}
            </h4>
          );
        }
        if (line.startsWith("**") && line.endsWith("**") && line.length > 4) {
          return (
            <p key={i} className="font-bold text-gray-700 mt-3 mb-1">
              {line.replace(/\*\*/g, "")}
            </p>
          );
        }
        if (line.startsWith("- ") || line.startsWith("* ")) {
          return (
            <div key={i} className="flex gap-2 ml-2">
              <span className="text-emerald-500 mt-0.5 flex-shrink-0">•</span>
              <span>{renderInline(line.replace(/^[-*] /, ""))}</span>
            </div>
          );
        }
        if (/^\d+\./.test(line)) {
          const match = line.match(/^(\d+)\. (.+)/);
          if (match) {
            return (
              <div key={i} className="flex gap-2 ml-2">
                <span className="text-emerald-600 font-bold flex-shrink-0 w-5">{match[1]}.</span>
                <span>{renderInline(match[2])}</span>
              </div>
            );
          }
        }
        if (line.startsWith("---")) {
          return <hr key={i} className="my-6 border-gray-100" />;
        }
        if (line.trim() === "") {
          return <div key={i} className="h-2" />;
        }
        return (
          <p key={i} className="text-gray-700">
            {renderInline(line)}
          </p>
        );
      })}
    </div>
  );
}

function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i} className="font-semibold text-gray-900">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}
