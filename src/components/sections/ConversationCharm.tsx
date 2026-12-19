"use client";
import { useEffect, useRef, useState } from "react";
import { RefreshCw, Copy, Share2 } from "lucide-react";
import { conversationPrompts } from "@/content/conversationPrompts";
import { Y_PATH } from "@/components/art/YMark";
import { gsap } from "@/lib/animation";
import { copyText, createDeck } from "@/lib/utilities";

export function ConversationCharm({ color = "#FF571B" }: { color?: string }) {
  const card = useRef<HTMLDivElement>(null);
  const hang = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [qi, setQi] = useState(0);
  const deck = useRef<ReturnType<typeof createDeck> | null>(null);
  const draw = () => (deck.current ??= createDeck(conversationPrompts.length)).next();
  const [status, setStatus] = useState("");
  const [canShare, setCanShare] = useState(false);
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    setCanShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
    setQi(draw()); // random first question on every visit
    if (!hang.current || reduced()) return;
    const t = gsap.to(hang.current, { rotate: 5, duration: 2.2, ease: "sine.inOut", yoyo: true, repeat: -1, transformOrigin: "50% 0%" });
    return () => { t.kill(); };
  }, []);

  const flip = () => {
    if (flipped) return;
    setStatus("");
    if (reduced()) { setFlipped(true); gsap.set(card.current, { rotateY: 180 }); return; }
    gsap.timeline()
      .to(hang.current, { rotate: -16, duration: 0.25, ease: "power2.out" })
      .to(hang.current, { rotate: 0, duration: 0.9, ease: "elastic.out(1, .4)" })
      .to(card.current, { scale: 1.05, z: 30, duration: 0.35, ease: "power2.out" }, 0.15)
      .to(card.current, { rotateY: 180, duration: 0.7, ease: "power3.inOut", onStart: () => setFlipped(true) }, 0.3)
      .to(card.current, { scale: 1, z: 0, duration: 0.4, ease: "power2.out" }, 0.85);
  };

  const another = () => {
    setStatus("");
    const next = draw();
    if (reduced()) { setQi(next); return; }
    gsap.timeline()
      .to(card.current, { rotateY: 270, duration: 0.3, ease: "power2.in", onComplete: () => setQi(next) })
      .set(card.current, { rotateY: 90 })
      .to(card.current, { rotateY: 180, duration: 0.45, ease: "power3.out" });
  };

  const q = conversationPrompts[qi];
  const shareText = `${q}\n\nA question from a Y charm. Y × GuiltFree, Creek Walk, Karachi.`;

  const copy = async () => {
    const ok = await copyText(q);
    setStatus(ok ? "Question copied." : "Couldn't copy. Select the question and copy it manually.");
  };
  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ text: shareText });
        setStatus("Shared.");
      } catch (e) {
        if ((e as Error).name !== "AbortError") setStatus("Sharing didn't work. Try copying instead.");
      }
      return;
    }
    const ok = await copyText(shareText);
    setStatus(ok ? "Copied. Paste it to a friend." : "Couldn't copy. Select the question and copy it manually.");
  };

  return (
    <div className="charm-ui">
      <div className="charm-hang" ref={hang}>
        <span className="charm-cord" aria-hidden />
        <span className="charm-ring" aria-hidden />
        <div className="charm-scene">
          <div className="charm-card" ref={card}>
            <button type="button" className="charm-face charm-front" onClick={flip} aria-label="Tap the charm to reveal a conversation starter" tabIndex={flipped ? -1 : 0} aria-hidden={flipped}>
              <svg viewBox="-4 -4 112 112" aria-hidden>
                <path d={Y_PATH} fill="#160F0C" transform="translate(5 5)" />
                <path d={Y_PATH} fill={color} stroke="#160F0C" strokeWidth="2.6" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="charm-face charm-back" aria-hidden={!flipped}>
              <svg viewBox="0 0 100 100" className="charm-back-y" aria-hidden>
                <path d={Y_PATH} fill="currentColor" />
              </svg>
              <p className="charm-q" aria-live="polite">{q}</p>
            </div>
          </div>
        </div>
      </div>
      {!flipped ? (
        <p className="charm-hint serif-i">Tap the charm.</p>
      ) : (
        <div className="charm-actions">
          <button type="button" className="chip-btn" onClick={another}><RefreshCw size={16} aria-hidden /> Another question</button>
          <button type="button" className="chip-btn" onClick={copy}><Copy size={16} aria-hidden /> Copy question</button>
          <button type="button" className="chip-btn" onClick={share}><Share2 size={16} aria-hidden /> {canShare ? "Share with a friend" : "Copy to share"}</button>
        </div>
      )}
      <p className="charm-status" role="status">{status}</p>
    </div>
  );
}
