import { useEffect, useRef, useState } from "react";
import { LuMic, LuSend, LuVolume2 } from "react-icons/lu";
import { getReply, personalities as source } from "../data/chatReplies";
import { useLanguage, useText } from "../i18n/language";
import { ui } from "../i18n/ui";

const HISTORY = 11;
const speechLang = { vi: "vi-VN", en: "en-US" };
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const canSpeak = "speechSynthesis" in window;

let nextId = 0;
const createMessage = (type, content, extra) => ({ id: nextId++, type, content, time: new Date(), ...extra });

const askAI = async (messages, style, lang, signal) => {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages, style, lang }),
    signal,
  });
  if (!response.ok) throw new Error(`/api/chat: ${response.status}`);
  return (await response.json()).reply;
};

const SmartChatbot = () => {
  const { lang } = useLanguage();
  const t = useText(ui.chat);
  const personalities = useText(source);
  // Lời chào không lưu nội dung để luôn hiện đúng ngôn ngữ đang chọn
  const [messages, setMessages] = useState(() => [createMessage("greeting")]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [personality, setPersonality] = useState("friendly");
  const listRef = useRef(null);
  const requestRef = useRef(null);

  useEffect(() => {
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, isTyping]);

  useEffect(
    () => () => {
      requestRef.current?.abort();
      if (canSpeak) window.speechSynthesis.cancel();
    },
    []
  );

  const send = async (text) => {
    const content = text.trim();
    if (!content || isTyping) return;
    const conversation = [...messages, createMessage("user", content, { lang })];
    setMessages(conversation);
    setInput("");
    setIsTyping(true);

    const request = new AbortController();
    requestRef.current = request;
    // Gửi kèm các lượt gần nhất để AI hiểu câu hỏi nối tiếp; bỏ lời chào và câu soạn sẵn
    const history = conversation
      .filter(({ type, prepared }) => type !== "greeting" && !prepared)
      .slice(-HISTORY)
      .map((message) => ({ role: message.type === "user" ? "user" : "assistant", content: message.content }));

    let answer;
    try {
      answer = createMessage("bot", await askAI(history, personality, lang, request.signal), { lang });
    } catch {
      if (request.signal.aborted) return;
      answer = createMessage("bot", getReply(content, personality, lang), { lang, prepared: true });
    }
    setMessages((prev) => [...prev, answer]);
    setIsTyping(false);
  };

  const startListening = () => {
    const recognition = new SpeechRecognition();
    recognition.lang = speechLang[lang];
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event) => setInput(event.results[0][0].transcript);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const speak = (text, textLang) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = speechLang[textLang];
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="panel mt-8 flex h-[70dvh] min-h-[32rem] flex-col overflow-hidden">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line px-4 py-3 sm:px-6">
        <span id="style-label" className="text-sm text-muted">{t.style}</span>
        <div role="group" aria-labelledby="style-label" className="flex flex-wrap gap-1">
          {Object.entries(personalities).map(([key, { name }]) => (
            <button
              key={key}
              type="button"
              aria-pressed={personality === key}
              onClick={() => setPersonality(key)}
              className={`min-h-10 rounded-full px-3 text-sm font-medium transition-colors ${
                personality === key ? "bg-accent text-on-accent" : "text-muted hover:bg-subtle hover:text-ink"
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={listRef}
        role="log"
        aria-label={t.log}
        tabIndex={0}
        className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6"
      >
        {messages.map(({ id, type, content = t.hello, lang: messageLang = lang, prepared, time }) => (
          <div key={id} className={`flex flex-col ${type === "user" ? "items-end" : "items-start"}`}>
            <p
              lang={messageLang}
              className={`max-w-[85%] whitespace-pre-wrap break-words rounded-3xl px-5 py-3 leading-relaxed sm:max-w-[65%] ${
                type === "user" ? "bg-ink text-canvas" : "bg-subtle"
              }`}
            >
              {content}
            </p>
            <div className="mt-1 flex items-center gap-1 text-xs tabular-nums text-muted">
              {time.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}
              {type !== "user" && canSpeak && (
                <button
                  type="button"
                  onClick={() => speak(content, messageLang)}
                  className="rounded-md p-2 text-sm transition-colors hover:bg-subtle hover:text-ink"
                  aria-label={t.readAloud}
                >
                  <LuVolume2 />
                </button>
              )}
              {prepared && <span>{t.prepared}</span>}
            </div>
          </div>
        ))}
        {isTyping && <p className="text-sm text-muted">{t.typing}</p>}
      </div>

      <div className="border-t border-line p-4 sm:px-6">
        <div className="mb-3 flex flex-wrap gap-2">
          {t.suggestions.map((text) => (
            <button
              key={text}
              type="button"
              onClick={() => send(text)}
              disabled={isTyping}
              className="min-h-10 rounded-full border border-line px-3 text-sm text-muted transition-colors hover:bg-subtle hover:text-ink disabled:opacity-50"
            >
              {text}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={1000}
            placeholder={t.placeholder}
            aria-label={t.question}
            className="field min-w-0 flex-1"
          />
          {SpeechRecognition && (
            <button
              type="button"
              onClick={startListening}
              disabled={isListening}
              className="btn-icon"
              aria-label={isListening ? t.listening : t.voice}
            >
              <LuMic />
            </button>
          )}
          <button type="submit" disabled={!input.trim() || isTyping} className="btn btn-primary h-12" aria-label={t.send}>
            <LuSend />
          </button>
        </form>
      </div>
    </div>
  );
};

export default SmartChatbot;
