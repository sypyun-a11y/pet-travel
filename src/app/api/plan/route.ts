import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

export async function POST(req: Request) {
  const { destination, startDate, endDate, petType, petSize, notes } = await req.json();

  if (!destination || !startDate || !endDate || !petType) {
    return new Response("필수 정보가 누락되었습니다.", { status: 400 });
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  const nights = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const days = nights + 1;

  const formatDate = (d: Date) =>
    `${d.getMonth() + 1}월 ${d.getDate()}일`;

  const prompt = `당신은 한국 반려동물 동반 여행 전문 플래너입니다. 아래 정보를 바탕으로 친절하고 실용적인 여행 일정을 한국어로 작성해주세요.

**여행 정보**
- 여행지: ${destination}
- 여행 기간: ${formatDate(start)} ~ ${formatDate(end)} (${nights}박 ${days}일)
- 반려동물 종류: ${petType}
- 반려동물 크기: ${petSize}
${notes ? `- 특이사항: ${notes}` : ""}

다음 형식을 정확히 따라 작성해주세요. 마크다운 형식으로 작성하며, 실제로 존재하는 장소를 위주로 구체적인 이름과 함께 추천해주세요.

---

## 🗺️ ${destination} ${days}일 반려동물 동반 여행 플랜

### ✨ 이번 여행 하이라이트
이번 여행에서 기대할 수 있는 핵심 포인트 3가지를 간략히 소개해주세요.

---

### 📅 날짜별 상세 일정

${Array.from({ length: days }, (_, i) => {
  const d = new Date(start);
  d.setDate(d.getDate() + i);
  return `#### DAY ${i + 1} · ${formatDate(d)}
**🌅 오전**
- 활동 1
- 활동 2

**☀️ 오후**
- 활동 1
- 활동 2

**🌙 저녁**
- 저녁 식사 추천
- 숙소 체크인 또는 귀환 준비`;
}).join("\n\n")}

---

### 🏨 추천 숙소 (반려동물 환영)
${petType}와 함께 투숙 가능한 숙소 3곳을 추천해주세요. 각 숙소의 특징, 대략적인 가격대, 반려동물 정책을 함께 적어주세요.

---

### 🍽️ 추천 식당 & 카페 (펫 프렌들리)
반려동물 동반 입장이 가능한 식당과 카페 5곳을 추천해주세요.

---

### 🎒 ${petType} 여행 준비물 체크리스트
필수 준비물 목록을 체크리스트 형식으로 작성해주세요.

---

### ⚠️ ${petType} 여행 시 주의사항
${petSize} ${petType}의 특성을 고려한 주의사항 및 팁을 알려주세요.

---

### 🏥 여행지 동물병원 안내
${destination} 지역의 동물병원을 찾는 방법과 응급 상황 시 대처법을 알려주세요.`;

  const stream = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 3000,
    stream: true,
    messages: [{ role: "user", content: prompt }],
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      for await (const event of stream) {
        if (
          event.type === "content_block_delta" &&
          event.delta.type === "text_delta"
        ) {
          controller.enqueue(encoder.encode(event.delta.text));
        }
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
