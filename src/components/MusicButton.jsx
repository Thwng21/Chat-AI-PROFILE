import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LuPause, LuPlay } from "react-icons/lu";
import { useText } from "../i18n/language";
import { ui } from "../i18n/ui";

// Đổi bài: thay mã nằm sau "watch?v=" trên đường dẫn YouTube
const VIDEO_ID = "6rVMXI8av5k";
const VOLUME = 50;
const BLOCKED_AFTER = 5000;

let apiPromise;
const loadYouTube = () => {
  apiPromise ??= new Promise((resolve, reject) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT);
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.onerror = () => {
      apiPromise = undefined;
      script.remove();
      reject(new Error("YouTube"));
    };
    document.head.append(script);
  });
  return apiPromise;
};

const MusicButton = () => {
  const t = useText(ui.music);
  const [status, setStatus] = useState("idle"); // idle | loading | playing | paused | error
  const [blocked, setBlocked] = useState(false);
  const hostRef = useRef(null);
  const playerRef = useRef(null);
  const timerRef = useRef(0);
  const playing = status === "playing";
  const visible = status !== "idle" && status !== "paused";
  // Điện thoại chỉ phát nhạc, không hiện khung video. Khung chỉ hiện khi có lỗi,
  // hoặc khi trình duyệt chặn tự phát và khách phải tự chạm vào video.
  const visibleOnPhone = status === "error" || (blocked && status === "loading");

  useEffect(
    () => () => {
      clearTimeout(timerRef.current);
      playerRef.current?.destroy?.();
      playerRef.current = null;
    },
    []
  );

  // Chỉ tải YouTube khi bấm nút lần đầu, để trang mở nhanh
  const start = async () => {
    setStatus("loading");
    try {
      const YT = await loadYouTube();
      if (!hostRef.current || playerRef.current) return;
      const target = document.createElement("div");
      hostRef.current.replaceChildren(target);
      playerRef.current = new YT.Player(target, {
        host: "https://www.youtube-nocookie.com",
        videoId: VIDEO_ID,
        width: "100%",
        height: "100%",
        playerVars: { autoplay: 1, loop: 1, playlist: VIDEO_ID, playsinline: 1, rel: 0 },
        events: {
          onReady: ({ target: player }) => {
            player.setVolume(VOLUME);
            player.playVideo();
            timerRef.current = setTimeout(() => setBlocked(true), BLOCKED_AFTER);
          },
          onStateChange: ({ data }) => {
            if (data === YT.PlayerState.PLAYING) {
              clearTimeout(timerRef.current);
              setBlocked(false);
              setStatus("playing");
            }
            if (data === YT.PlayerState.PAUSED) setStatus("paused");
          },
          onError: () => {
            clearTimeout(timerRef.current);
            playerRef.current?.destroy();
            playerRef.current = null;
            setStatus("error");
          },
        },
      });
    } catch {
      setStatus("error");
    }
  };

  const toggle = () => {
    const player = playerRef.current;
    if (!player) return status === "loading" ? undefined : start();
    if (playing) player.pauseVideo?.();
    else player.playVideo?.();
  };

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? t.pause : t.play}
        title={playing ? t.pause : t.play}
        className={`btn-icon ${playing ? "bg-accent text-on-accent hover:bg-accent hover:text-on-accent" : ""} ${
          status === "loading" ? "animate-pulse" : ""
        }`}
      >
        {playing ? <LuPause className="fill-current" /> : <LuPlay className="translate-x-px fill-current" />}
      </button>
      {createPortal(
        <div
          role="region"
          aria-label={t.player}
          className={`fixed bottom-28 right-4 z-30 h-[12.5rem] w-64 overflow-hidden rounded-[1.75rem] border-4 border-accent bg-black text-white shadow-2xl transition-[opacity,transform,visibility] duration-500 ease-out ${
            visible ? "" : "invisible translate-y-8 opacity-0"
          } ${visibleOnPhone ? "" : "phone:invisible phone:opacity-0"}`}
        >
          <div ref={hostRef} className="h-full w-full" hidden={status === "error"} />
          {status === "error" && (
            <p role="alert" className="flex h-full flex-col items-center justify-center gap-3 p-5 text-center text-sm leading-relaxed">
              {t.error}
              <a
                href={`https://www.youtube.com/watch?v=${VIDEO_ID}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent underline underline-offset-4"
              >
                {t.open}
              </a>
            </p>
          )}
        </div>,
        document.body
      )}
    </>
  );
};

export default MusicButton;
