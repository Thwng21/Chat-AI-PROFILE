// Hàm chạy phía máy chủ (Vercel Function): mỗi lần gọi cộng 1 lượt xem rồi trả về tổng số.
// Số đếm lưu ở Abacus (miễn phí). Gọi qua đây nên dịch vụ đó không thấy địa chỉ IP của khách.
const COUNTER_URL = "https://abacus.jasoncameron.dev";
const COUNTER_KEY = "c8968d25782c19bacfedd3b06/views";

export async function POST(request) {
  const origin = URL.parse(request.headers.get("origin") ?? "");
  if (!origin || origin.host !== request.headers.get("host")) return Response.json({ error: "forbidden" }, { status: 403 });

  // Chạy thử trên máy thì chỉ đọc, không làm tăng số thật
  const action = origin.hostname === "localhost" ? "get" : "hit";
  try {
    const response = await fetch(`${COUNTER_URL}/${action}/${COUNTER_KEY}`, { signal: AbortSignal.timeout(5000) });
    const { value } = await response.json();
    if (!response.ok || !Number.isInteger(value)) throw new Error(`status ${response.status}`);
    return Response.json({ value });
  } catch (error) {
    console.error("Abacus:", error.message);
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
}
