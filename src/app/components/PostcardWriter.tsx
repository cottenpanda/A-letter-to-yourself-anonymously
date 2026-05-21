import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner";
import { X } from "lucide-react";
import { TornPaper } from "./TornPaper";
import Future1 from "../../imports/Future1";
import Future2 from "../../imports/Future2";
import Future3 from "../../imports/Future3";
import Future4 from "figma:asset/e64b9c91384dd8da85f317e53b9f902d0d65fe77.png";
import Flower1 from "../../imports/Flower1";
import Flower2 from "../../imports/Flower2";
import Flower3 from "../../imports/Flower3";

const MAX_CHARS = 300;

// ─── Envelope Illustrations ────────────────────────────────────────────────────

function PastEnvelope() {
  return (
    <svg width="260" height="174" viewBox="0 0 260 174" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="past-env-clip">
          <rect x="0" y="0" width="260" height="174" rx="10"/>
        </clipPath>
        <pattern id="airmail-pat" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="9" height="18" fill="#FF9E8F"/>
          <rect x="9" width="9" height="18" fill="#6FBBBE"/>
        </pattern>
      </defs>

      {/* Airmail stripe border */}
      <rect x="0" y="0" width="260" height="174" rx="10" fill="url(#airmail-pat)" clipPath="url(#past-env-clip)"/>
      {/* Inner cream paper */}
      <rect x="10" y="10" width="240" height="154" fill="#EEE0CA"/>

      {/* Flap fold — top triangle */}
      <polygon points="10,10 250,10 130,80" fill="#D8C3A0"/>
      <line x1="10" y1="10" x2="130" y2="80" stroke="#BEA47A" strokeWidth="0.9"/>
      <line x1="250" y1="10" x2="130" y2="80" stroke="#BEA47A" strokeWidth="0.9"/>

      {/* Bottom fold lines */}
      <line x1="10" y1="164" x2="130" y2="98" stroke="#BEA47A" strokeWidth="0.9"/>
      <line x1="250" y1="164" x2="130" y2="98" stroke="#BEA47A" strokeWidth="0.9"/>

      {/* Wavy address lines */}
      <path d="M70,104 Q80,101 90,104 Q100,107 110,104 Q120,101 130,104 Q140,107 150,104 Q160,101 170,104 Q180,107 190,104"
            stroke="#8B7355" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.55"/>
      <path d="M70,117 Q80,114 90,117 Q100,120 110,117 Q120,114 130,117 Q140,120 150,117 Q160,114 170,117"
            stroke="#8B7355" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.42"/>
      <path d="M70,130 Q80,127 90,130 Q100,133 110,130 Q120,127 130,130 Q140,133 150,130"
            stroke="#8B7355" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.30"/>

      {/* Vintage stamp — top right */}
      <rect x="200" y="17" width="40" height="48" rx="2" fill="#F7EDCC"/>
      <rect x="200" y="17" width="40" height="48" rx="2" fill="none" stroke="#E8303A" strokeWidth="1.5" strokeDasharray="3,2.5"/>
      <rect x="206" y="23" width="28" height="20" fill="#EFE0A8" rx="1" opacity="0.9"/>
      <line x1="206" y1="49" x2="237" y2="49" stroke="#D4B896" strokeWidth="0.8" opacity="0.7"/>
      <line x1="206" y1="54" x2="231" y2="54" stroke="#D4B896" strokeWidth="0.8" opacity="0.55"/>
    </svg>
  );
}

function FutureEnvelope() {
  return (
    <svg width="260" height="174" viewBox="0 0 260 174" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Main body */}
      <rect x="0.75" y="0.75" width="258.5" height="172.5" rx="9.5" fill="#FAFBFC" stroke="#D1D5DB" strokeWidth="1.5"/>

      {/* Flap fold — top triangle */}
      <polygon points="1,1 259,1 130,88" fill="#F3F4F6"/>
      <line x1="1" y1="1" x2="130" y2="88" stroke="#D1D5DB" strokeWidth="1"/>
      <line x1="259" y1="1" x2="130" y2="88" stroke="#D1D5DB" strokeWidth="1"/>

      {/* Bottom fold lines */}
      <line x1="1" y1="173" x2="130" y2="102" stroke="#D1D5DB" strokeWidth="1"/>
      <line x1="259" y1="173" x2="130" y2="102" stroke="#D1D5DB" strokeWidth="1"/>

      {/* Straight address lines */}
      <line x1="70" y1="116" x2="190" y2="116" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" opacity="0.55"/>
      <line x1="70" y1="129" x2="176" y2="129" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" opacity="0.40"/>
      <line x1="70" y1="142" x2="156" y2="142" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" opacity="0.28"/>

      {/* Modern stamp — top right */}
      <rect x="200" y="17" width="40" height="48" rx="2" fill="#F9FAFB" stroke="#9CA3AF" strokeWidth="1" strokeDasharray="3,2.5"/>
      <rect x="206" y="23" width="28" height="20" fill="#F3F4F6" rx="1"/>
      <line x1="206" y1="49" x2="237" y2="49" stroke="#D1D5DB" strokeWidth="0.8" opacity="0.7"/>
      <line x1="206" y1="54" x2="231" y2="54" stroke="#D1D5DB" strokeWidth="0.8" opacity="0.55"/>
    </svg>
  );
}

// ─── Paper Clip ────────────────────────────────────────────────────────────────

function PaperClip() {
  return (
    <div className="absolute pointer-events-none" style={{ top: "-12px", left: "62px", zIndex: 60 }}>
      <svg className="ml-[-17px] mr-[0px] mt-[-17px] mb-[0px] ml-[-18px] mr-[0px] mt-[-17px] mb-[0px] ml-[-19px] mr-[0px] mt-[-17px] mb-[0px] ml-[-20px] mr-[0px] mt-[-17px] mb-[0px] ml-[-21px] mr-[0px] mt-[-17px] mb-[0px] ml-[-22px] mr-[0px] mt-[-17px] mb-[0px] ml-[-23px] mr-[0px] mt-[-17px] mb-[0px] ml-[-24px] mr-[0px] mt-[-17px] mb-[0px] ml-[-25px] mr-[0px] mt-[-17px] mb-[0px] ml-[-26px] mr-[0px] mt-[-17px] mb-[0px] ml-[-27px] mr-[0px] mt-[-17px] mb-[0px] ml-[-28px] mr-[0px] mt-[-17px] mb-[0px] ml-[-29px] mr-[0px] mt-[-17px] mb-[0px] ml-[-30px] mr-[0px] mt-[-17px] mb-[0px] ml-[-31px] mr-[0px] mt-[-17px] mb-[0px] ml-[-32px] mr-[0px] mt-[-17px] mb-[0px] ml-[-33px] mr-[0px] mt-[-17px] mb-[0px] ml-[-34px] mr-[0px] mt-[-17px] mb-[0px] ml-[-35px] mr-[0px] mt-[-17px] mb-[0px] ml-[-36px] mr-[0px] mt-[-17px] mb-[0px] ml-[-37px] mr-[0px] mt-[-17px] mb-[0px] ml-[-38px] mr-[0px] mt-[-17px] mb-[0px] ml-[-39px] mr-[0px] mt-[-17px] mb-[0px] ml-[-40px] mr-[0px] mt-[-17px] mb-[0px] ml-[-41px] mr-[0px] mt-[-17px] mb-[0px]"
        width="28" height="84" viewBox="0 0 28 84" fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ filter: "drop-shadow(1px 2px 3px rgba(0,0,0,0.22))", transform: "rotate(-6deg)" }}
      >
        <path
          d="M20 28 C20 24.5 17 22 13.5 22 C10 22 7 24.5 7 28 L7 70 C7 75.5 10.5 79 14 79 C17.5 79 21 75.5 21 70 L21 38 C21 34.5 18.5 32 15 32 C11.5 32 9 34.5 9 38 L9 66"
          stroke="#9CA3AF" strokeWidth="2.8" strokeLinecap="round" fill="none"
        />
        <path
          d="M20 28 C20 24.5 17 22 13.5 22 C10 22 7 24.5 7 28 L7 70 C7 75.5 10.5 79 14 79 C17.5 79 21 75.5 21 70 L21 38 C21 34.5 18.5 32 15 32 C11.5 32 9 34.5 9 38 L9 66"
          stroke="rgba(255,255,255,0.35)" strokeWidth="1" strokeLinecap="round" fill="none"
        />
      </svg>
    </div>
  );
}

// ─── PostcardWriter ────────────────────────────────────────────────────────────

export function PostcardWriter({
  onSend,
  onClose,
}: {
  onSend: (content: string, age: number, type: "younger" | "future") => void;
  onClose: () => void;
}) {
  const [letterType, setLetterType] = useState<"younger" | "future">("younger");
  const [age, setAge] = useState("");
  const [content, setContent] = useState("");
  const [phase, setPhase] = useState<"writing" | "sent">("writing");
  // Pick a future watermark once on mount — 0=Plants, 1=Alien, 2=Astronaut, 3=House
  const futureVariant = useRef(Math.floor(Math.random() * 4)).current;
  // Pick a flower watermark once on mount — 0=Flower1, 1=Flower2, 2=Flower3
  const flowerVariant = useRef(Math.floor(Math.random() * 3)).current;

  const remaining = MAX_CHARS - content.length;
  const isReady = content.trim().length > 0 && age !== "" && parseInt(age) > 0;

  const handleSend = () => {
    const n = parseInt(age);
    if (!content.trim()) { toast.error("Write something first"); return; }
    if (!age || n < 1 || n > 120) { toast.error("Enter a valid age"); return; }
    onSend(content, n, letterType);
    setPhase("sent");
  };

  const isVintage = letterType === "younger";
  const LINE_SPACING = 32;
  const LINE_COUNT = 9;

  // ── Sent confirmation ──────────────────────────────────────────────────────
  if (phase === "sent") {
    return (
      <motion.div
        key="sent"
        initial={{ opacity: 0, scale: 0.88, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.88, y: 20 }}
        transition={{ type: "spring", damping: 22, stiffness: 160 }}
        className="flex flex-col items-center justify-center gap-9"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Floating envelope */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ filter: "drop-shadow(0 14px 32px rgba(0,0,0,0.38))" }}
        >
          {letterType === "younger" ? <PastEnvelope /> : <FutureEnvelope />}
        </motion.div>

        {/* Message */}
        <div className="text-center space-y-2">
          <p
            className="text-[26px] font-light text-white"
            style={{ fontFamily: "system-ui, sans-serif" }}
          >
            Note sealed &amp; sent.
          </p>
          <p
            className="text-sm text-gray-300"
            style={{ fontFamily: "system-ui, sans-serif" }}
          >
            A stranger will find this. Your words matter.
          </p>
        </div>

        {/* Done */}
        <button
          onClick={onClose}
          className="text-[10px] uppercase tracking-[0.25em] border border-white/40 text-white/80 hover:border-white hover:text-white px-8 py-2.5 transition-all"
          style={{ fontFamily: "system-ui, sans-serif" }}
        >
          Done
        </button>
      </motion.div>
    );
  }

  // ── Writing phase ──────────────────────────────────────────────────────────
  return (
    <motion.div
      key="writing"
      initial={{ opacity: 0, scale: 0.88, rotateX: -12 }}
      animate={{ opacity: 1, scale: 1, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.88, rotateX: 12 }}
      transition={{ type: "spring", damping: 20, stiffness: 150 }}
      className="relative w-full"
      style={{ maxWidth: 680, filter: "drop-shadow(0 22px 44px rgba(0,0,0,0.42))", perspective: "1000px" }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Paper clip */}
      <PaperClip />

      {/* Letter paper */}
      <TornPaper variant={isVintage ? "vintage" : "modern"}>
        <div style={{ padding: "56px 72px 48px 72px" }}>

          {/* ── Watermark layer ── */}
          <div
            aria-hidden="true"
            style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}
          >
            {/* Past me → botanical flower, bottom-right corner */}
            {isVintage && (() => {
              const flowers = [
                // Flower1
                <>
                  <div style={{ position: "absolute", bottom: -40, right: -30, width: 300, height: 480, opacity: 0.36, mixBlendMode: "multiply", transform: "rotate(6deg)", transformOrigin: "bottom right", filter: "saturate(0.4) contrast(0.78) brightness(1.08) sepia(15%)" }}>
                    <Flower1 />
                  </div>
                  <div style={{ position: "absolute", bottom: -20, right: 80, width: 200, height: 280, opacity: 0.10, mixBlendMode: "multiply", transform: "rotate(-8deg)", transformOrigin: "bottom right", filter: "saturate(0.3) contrast(0.7) sepia(20%)" }}>
                    <Flower3 />
                  </div>
                </>,
                // Flower2
                <>
                  <div style={{ position: "absolute", bottom: -30, right: -50, width: 420, height: 380, opacity: 0.38, mixBlendMode: "multiply", transform: "rotate(8deg)", transformOrigin: "bottom right", filter: "saturate(0.5) contrast(0.8) brightness(1.1)" }}>
                    <Flower2 />
                  </div>
                  <div style={{ position: "absolute", bottom: 40, right: 80, width: 180, height: 260, opacity: 0.10, mixBlendMode: "multiply", transform: "rotate(-6deg)", transformOrigin: "bottom right", filter: "saturate(0.3) contrast(0.7) sepia(15%)" }}>
                    <Flower1 />
                  </div>
                </>,
                // Flower3
                <>
                  <div style={{ position: "absolute", bottom: -40, right: -20, width: 260, height: 420, opacity: 0.35, mixBlendMode: "multiply", transform: "rotate(5deg)", transformOrigin: "bottom right", filter: "saturate(0.35) contrast(0.75) brightness(1.15) sepia(20%)" }}>
                    <Flower3 />
                  </div>
                  <div style={{ position: "absolute", bottom: 10, right: 100, width: 190, height: 260, opacity: 0.10, mixBlendMode: "multiply", transform: "rotate(-9deg)", transformOrigin: "bottom right", filter: "saturate(0.3) contrast(0.7) sepia(18%)" }}>
                    <Flower2 />
                  </div>
                </>,
              ];
              return <>{flowers[flowerVariant]}</>;
            })()}

            {/* Future me → illustration, centered */}
            {!isVintage && (() => {
              if (futureVariant === 3) {
                // House (Future4 — PNG)
                return (
                  <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: 520, height: 520, opacity: 0.07, mixBlendMode: "multiply", filter: "sepia(35%) contrast(0.78)" }}>
                    <img src={Future4} alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                  </div>
                );
              }
              if (futureVariant === 2) {
                // Astronaut (Future3) — landscape 529×377, must NOT be square-boxed
                return (
                  <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: 560, height: 399, opacity: 0.07, mixBlendMode: "multiply", filter: "sepia(35%) contrast(0.78)" }}>
                    <Future3 />
                  </div>
                );
              }
              const FutureIllustration = futureVariant === 0 ? Future1 : Future2;
              return (
                <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: 620, height: 620, opacity: 0.07, mixBlendMode: "multiply", filter: "sepia(35%) contrast(0.78)" }}>
                  <FutureIllustration />
                </div>
              );
            })()}
          </div>

          {/* Close button */}
          <button
            onClick={onClose}
            className={`absolute top-4 right-4 transition-colors z-20 flex items-center justify-center w-7 h-7 rounded-full hover:bg-black/10 ${isVintage ? "text-gray-900" : "text-gray-400 hover:text-gray-900"}`}
          >
            <X className="w-4 h-4" />
          </button>

          {/* ── Header row: recipient + type toggle ── */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-baseline gap-2">
              <span
                className={`text-[9px] uppercase tracking-[0.3em] ${isVintage ? "text-amber-900/60" : "text-gray-400"}`}
                style={{ fontFamily: "system-ui, sans-serif" }}
              >
                To
              </span>
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="??"
                min="1"
                max="120"
                autoFocus
                style={{ fontFamily: "'Fuzzy Bubbles', cursive" }}
                className={`w-12 text-2xl font-light bg-transparent outline-none text-gray-900 transition-colors text-center pb-0.5 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${isVintage ? "border-b border-amber-900/30 focus:border-amber-900/70 placeholder:text-amber-900/35" : "border-b border-gray-300 focus:border-gray-600 placeholder:text-gray-400"}`}
              />
              <span
                className={`text-xs ${isVintage ? "text-amber-900/60" : "text-gray-400"}`}
                style={{ fontFamily: "system-ui, sans-serif" }}
              >
                yr old me
              </span>
            </div>

            {/* Past / Future pill toggle */}
            <div className="flex gap-1.5">
              {(["younger", "future"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setLetterType(t)}
                  className={`text-[9px] uppercase tracking-[0.2em] px-3 py-1.5 transition-all border ${
                    letterType === t
                      ? "border-gray-800 bg-gray-900 text-white"
                      : isVintage
                        ? "border-amber-900/30 text-amber-900/55 hover:border-amber-900/60 hover:text-amber-900/80"
                        : "border-gray-300 text-gray-400 hover:border-gray-500 hover:text-gray-600"
                  }`}
                  style={{ fontFamily: "system-ui, sans-serif" }}
                >
                  {t === "younger" ? "Past me" : "Future me"}
                </button>
              ))}
            </div>
          </div>

          {/* ── Thin rule ── */}
          <div
            className="mb-8"
            style={{ borderTop: isVintage ? "1px solid rgba(139,100,50,0.28)" : "1px solid rgba(229,226,221,0.8)" }}
          />

          {/* ── Salutation ── */}
          <p
            className={`text-base italic mb-5 ${isVintage ? "text-amber-950/70" : "text-gray-400"}`}
            style={{ fontFamily: "'Fuzzy Bubbles', cursive" }}
          >
            Dear {age || "??"}-year-old {letterType === "future" ? "future " : ""}me,
          </p>

          {/* ── Writing area with ruled lines ── */}
          <div className="relative" style={{ minHeight: LINE_COUNT * LINE_SPACING + 8 }}>
            {/* Ruled lines */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              {Array.from({ length: LINE_COUNT }).map((_, i) => (
                <div
                  key={i}
                  className="absolute left-0 right-0"
                  style={{
                    top: (i + 1) * LINE_SPACING,
                    height: "1px",
                    background: isVintage
                      ? "rgba(139, 115, 85, 0.12)"
                      : "rgba(0, 0, 0, 0.06)",
                  }}
                />
              ))}
            </div>

            <textarea
              value={content}
              onChange={(e) => {
                if (e.target.value.length <= MAX_CHARS) setContent(e.target.value);
              }}
              placeholder="Say the one thing that matters most..."
              style={{
                fontFamily: "'Fuzzy Bubbles', cursive",
                lineHeight: `${LINE_SPACING}px`,
                paddingTop: "4px",
                background: "transparent",
              }}
              className={`relative z-10 w-full resize-none border-0 focus:outline-none focus:ring-0 text-gray-900 text-sm ${isVintage ? "placeholder:text-amber-900/40" : "placeholder:text-gray-300"}`}
              rows={LINE_COUNT}
            />
          </div>

          {/* ── Footer: counter + send ── */}
          <div
            className="flex items-center justify-between pt-4 mx-[0px] my-[24px]"
            style={{ borderTop: isVintage ? "1px solid rgba(139,100,50,0.28)" : "1px solid rgba(0,0,0,0.08)" }}
          >
            {/* Circular char counter */}
            <div className="flex items-center gap-2">
              <svg width="28" height="28" viewBox="0 0 28 28">
                <circle cx="14" cy="14" r="11" fill="none" stroke={isVintage ? "rgba(139,100,50,0.25)" : "#E5E2DD"} strokeWidth="2" />
                <circle
                  cx="14" cy="14" r="11"
                  fill="none"
                  stroke={remaining < 50 ? (remaining < 20 ? "#C85A54" : "#E6A817") : (isVintage ? "#7C5533" : "#374151")}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 11}`}
                  strokeDashoffset={`${2 * Math.PI * 11 * (1 - (MAX_CHARS - remaining) / MAX_CHARS)}`}
                  transform="rotate(-90 14 14)"
                  style={{ transition: "stroke-dashoffset 0.2s, stroke 0.3s" }}
                />
              </svg>
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={remaining}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.15 }}
                  className={`text-[11px] tabular-nums ${remaining < 20 ? "text-red-500" : isVintage ? "text-amber-900/65" : "text-gray-400"}`}
                  style={{ fontFamily: "system-ui, sans-serif" }}
                >
                  {remaining}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Send button */}
            <button
              onClick={handleSend}
              disabled={!isReady}
              className="text-[10px] uppercase tracking-[0.2em] border-2 border-gray-900 px-6 py-2.5 hover:bg-gray-900 hover:text-white transition-all disabled:opacity-25 disabled:pointer-events-none"
              style={{ fontFamily: "system-ui, sans-serif" }}
            >
              Send
            </button>
          </div>

        </div>
      </TornPaper>
    </motion.div>
  );
}