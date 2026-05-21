import { useState, useEffect, useMemo } from "react";
import { ArrowLeft, X } from "lucide-react";
import { Link, useSearchParams } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Letter } from "../data/letters";
import { useLetters } from "../context/LettersContext";
import { TornPaper } from "../components/TornPaper";
import { HeartIcon, HugIcon, StrengthIcon, LightIcon } from "../components/reaction-icons";
import { PostcardWriter } from "../components/PostcardWriter";
import FuturePlants from "../../imports/Future1";
import FutureAlien from "../../imports/Future2";
import FutureAstronaut from "../../imports/Future3";
import Flower1 from "../../imports/Flower1";
import Flower2 from "../../imports/Flower2";
import Flower3 from "../../imports/Flower3";



// ─── Envelope Card ────────────────────────────────────────────────────────────

// Postmark stamp showing date/time in a circular cancellation style
function PostmarkStamp({ date, variant }: { date: Date; variant: "vintage" | "modern" }) {
  const month = date.toLocaleString("en-US", { month: "short" }).toUpperCase();
  const day   = String(date.getDate()).padStart(2, "0");
  const year  = date.getFullYear();
  const time  = date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });

  const isVintage = variant === "vintage";
  const ring  = isVintage ? "rgba(120, 90, 50, 0.45)"  : "rgba(100, 110, 120, 0.38)";
  const ink   = isVintage ? "rgba(100, 72, 38, 0.82)"  : "rgba(70, 80, 92, 0.78)";
  const size  = 58;

  return (
    <div style={{ width: size, height: size, flexShrink: 0, position: "relative" }}>
      {/* Outer ring */}
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `2px solid ${ring}` }} />
      {/* Inner ring */}
      <div style={{ position: "absolute", top: 5, left: 5, right: 5, bottom: 5, borderRadius: "50%", border: `1px solid ${ring}` }} />
      {/* Date text stack */}
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: 0,
      }}>
        {/* Month */}
        <span style={{
          fontFamily: "system-ui, sans-serif", fontSize: "7px",
          letterSpacing: "0.18em", color: ink, lineHeight: 1.1,
          textTransform: "uppercase", fontWeight: 600,
        }}>{month}</span>
        {/* Separator line */}
        <div style={{ width: 20, height: "1px", background: ring, margin: "2px 0" }} />
        {/* Day */}
        <span style={{
          fontFamily: "system-ui, sans-serif", fontSize: "15px",
          fontWeight: 700, color: ink, lineHeight: 1,
        }}>{day}</span>
        {/* Separator line */}
        <div style={{ width: 20, height: "1px", background: ring, margin: "2px 0" }} />
        {/* Year */}
        <span style={{
          fontFamily: "system-ui, sans-serif", fontSize: "7px",
          letterSpacing: "0.12em", color: ink, lineHeight: 1.1,
        }}>{year}</span>
        {/* Time */}
        <span style={{
          fontFamily: "system-ui, sans-serif", fontSize: "6px",
          letterSpacing: "0.08em", color: ink, lineHeight: 1.2, opacity: 0.75,
        }}>{time}</span>
      </div>
    </div>
  );
}

function EnvelopeCard({
  letter,
  tilt,
  index,
  onTagClick,
  onOpen,
  isNew,
}: {
  letter: Letter;
  tilt: number;
  index: number;
  onTagClick: (tag: string) => void;
  onOpen: (letter: Letter) => void;
  isNew?: boolean;
}) {
  const isToYoungerSelf = letter.ageWritingTo < letter.currentAge;

  const handleTagClick = (tag: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onTagClick(tag);
  };

  // Vintage airmail envelope for letters to younger self
  if (isToYoungerSelf) {
    return (
      <motion.div
        initial={{ opacity: 0, y: isNew ? -30 : 24, scale: isNew ? 0.92 : 1 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={isNew ? { type: "spring", damping: 18, stiffness: 200 } : { delay: index * 0.045, duration: 0.4 }}
      >
        <div
          onClick={() => onOpen(letter)}
          className="relative cursor-pointer hover:scale-[1.02] transition-transform duration-300"
          style={{
            transform: `rotate(${tilt}deg)`,
            borderRadius: "16px",
            background: "#E8D5BD",
            boxShadow: isNew ? "0 6px 24px rgba(0,0,0,0.18)" : "0 2px 8px rgba(0,0,0,0.08)",
            padding: "10px",
            width: "320px",
            height: "200px",
          }}
        >
          {/* Airmail stripes border frame */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ borderRadius: "16px", padding: "10px", background: `repeating-linear-gradient(45deg, #FF9E8F 0px, #FF9E8F 8px, #6FBBBE 8px, #6FBBBE 16px, #FF9E8F 16px, #FF9E8F 24px, #6FBBBE 24px, #6FBBBE 32px) 0 0 / 100% 10px no-repeat, repeating-linear-gradient(45deg, #FF9E8F 0px, #FF9E8F 8px, #6FBBBE 8px, #6FBBBE 16px, #FF9E8F 16px, #FF9E8F 24px, #6FBBBE 24px, #6FBBBE 32px) 0 100% / 100% 10px no-repeat, repeating-linear-gradient(135deg, #FF9E8F 0px, #FF9E8F 8px, #6FBBBE 8px, #6FBBBE 16px, #FF9E8F 16px, #FF9E8F 24px, #6FBBBE 24px, #6FBBBE 32px) 0 0 / 10px 100% no-repeat, repeating-linear-gradient(135deg, #FF9E8F 0px, #FF9E8F 8px, #6FBBBE 8px, #6FBBBE 16px, #FF9E8F 16px, #FF9E8F 24px, #6FBBBE 24px, #6FBBBE 32px) 100% 0 / 10px 100% no-repeat` }}>
            <div className="w-full h-full" style={{ background: "#F5EFE7" }} />
          </div>
          {/* Content */}
          <div className="relative z-10 h-full flex flex-col justify-between" style={{ padding: "12px 16px" }}>
            <div className="flex justify-between items-start">
              {/* Wavy address lines */}
              <svg width="64" height="22" viewBox="0 0 64 22" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginTop: "6px" }}>
                <path d="M0,3 Q6,1 12,3 Q18,5 24,3 Q30,1 36,3 Q42,5 48,3" stroke="rgba(139,115,85,0.45)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                <path d="M0,11 Q7,9 14,11 Q21,13 28,11 Q35,9 42,11 Q49,13 56,11" stroke="rgba(139,115,85,0.45)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
                <path d="M0,19 Q5.5,17 11,19 Q16.5,21 22,19 Q27.5,17 33,19 Q38.5,21 44,19" stroke="rgba(139,115,85,0.45)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
              </svg>
              <PostmarkStamp date={letter.createdAt} variant="vintage" />
            </div>
            <div>
              <div className="mb-2">
                <p className="text-sm text-gray-800 font-medium">
                  <span className="text-[8px] uppercase tracking-[0.2em] text-gray-500 mr-1.5">To</span>
                  {letter.ageWritingTo}-year-old me
                </p>
              </div>
              <div className="flex flex-wrap gap-1">
                {letter.tags.slice(0, 3).map((tag) => (
                  <button key={tag} onClick={(e) => handleTagClick(tag, e)} className="text-[9px] text-gray-600 bg-amber-900/10 border border-amber-900/20 px-1.5 py-0.5 hover:bg-amber-900/20 transition-colors cursor-pointer">#{tag}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // Clean modern envelope for letters to future self
  return (
    <motion.div
      initial={{ opacity: 0, y: isNew ? -30 : 24, scale: isNew ? 0.92 : 1 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={isNew ? { type: "spring", damping: 18, stiffness: 200 } : { delay: index * 0.045, duration: 0.4 }}
    >
      <div
        onClick={() => onOpen(letter)}
        className="relative cursor-pointer hover:scale-[1.02] transition-transform duration-300"
        style={{ transform: `rotate(${tilt}deg)`, borderRadius: "16px", background: "#FFFFFF", boxShadow: isNew ? "0 6px 24px rgba(0,0,0,0.18)" : "0 2px 8px rgba(0,0,0,0.06)", border: "1px solid rgba(0,0,0,0.08)", width: "320px", height: "200px" }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{ padding: "8px", background: `#9CA3AF 0 0 / 100% 8px no-repeat, #9CA3AF 0 100% / 100% 8px no-repeat, #9CA3AF 0 0 / 8px 100% no-repeat, #9CA3AF 100% 0 / 8px 100% no-repeat` }}>
          <div className="w-full h-full" style={{ background: "#FAFBFC" }} />
        </div>
        <div className="relative z-10 h-full flex flex-col justify-between" style={{ padding: "20px 24px" }}>
          <div className="flex justify-end">
            <PostmarkStamp date={letter.createdAt} variant="modern" />
          </div>
          <div>
            <div className="mb-2">
              <p className="text-sm text-gray-900 font-semibold">
                <span className="text-[8px] uppercase tracking-[0.25em] text-gray-400 mr-1.5">To</span>
                {letter.ageWritingTo}-year-old me
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {letter.tags.slice(0, 3).map((tag) => (
                <button key={tag} onClick={(e) => handleTagClick(tag, e)} className="text-[9px] text-gray-600 bg-gray-100 border border-gray-300 px-2 py-0.5 hover:bg-gray-200 transition-colors cursor-pointer">#{tag}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Animated Reaction Button ─────────────────────────────────────────────────

function AnimatedReactionButton({
  type,
  Icon,
  label,
  count,
  reacted,
  disabled,
  onClick,
  dark,
}: {
  type: "heart" | "light";
  Icon: React.ComponentType<{ className?: string }>;
  label: string;
  count: number;
  reacted: boolean;
  disabled: boolean;
  onClick: () => void;
  dark?: boolean;
}) {
  const [burst, setBurst] = useState(false);

  const trigger = () => {
    if (disabled) return;
    if (!reacted) {
      setBurst(true);
      setTimeout(() => setBurst(false), 700);
    }
    onClick();
  };

  const PARTICLE_COUNT = 8;

  return (
    <button
      onClick={trigger}
      disabled={disabled}
      className={`relative flex items-center gap-2 px-3 py-2 rounded-full select-none transition-all ${
        reacted ? "opacity-100" : disabled ? "opacity-30 cursor-default" : "opacity-60 hover:opacity-100 cursor-pointer"
      }`}
    >
      {/* Icon + particle container */}
      <div className="relative w-7 h-7 flex items-center justify-center">

        {/* ── Heart burst ── */}
        {type === "heart" && burst &&
          Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
            const angle = (i / PARTICLE_COUNT) * 360;
            const rad = (angle * Math.PI) / 180;
            return (
              <motion.div
                key={i}
                className="absolute pointer-events-none text-[10px] z-20"
                style={{ color: "#e5534b" }}
                initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                animate={{
                  x: Math.cos(rad) * 30,
                  y: Math.sin(rad) * 30,
                  opacity: 0,
                  scale: 1.3,
                }}
                transition={{ duration: 0.55, ease: "easeOut", delay: i * 0.018 }}
              >
                ♥
              </motion.div>
            );
          })
        }

        {/* ── Light burst ── */}
        {type === "light" && burst && (
          <>
            {/* Radial glow pulse */}
            <motion.div
              className="absolute inset-0 rounded-full pointer-events-none z-20"
              style={{
                background:
                  "radial-gradient(circle, rgba(251,191,36,0.85) 0%, rgba(251,191,36,0.3) 50%, transparent 75%)",
              }}
              initial={{ scale: 0.4, opacity: 1 }}
              animate={{ scale: 4, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
            {/* Ray sparks */}
            {Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
              const angle = (i / PARTICLE_COUNT) * 360;
              const rad = (angle * Math.PI) / 180;
              return (
                <motion.div
                  key={i}
                  className="absolute pointer-events-none z-20 text-[8px]"
                  style={{ color: "#f59e0b" }}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
                  animate={{
                    x: Math.cos(rad) * 26,
                    y: Math.sin(rad) * 26,
                    opacity: 0,
                    scale: 1.1,
                  }}
                  transition={{ duration: 0.48, ease: "easeOut", delay: i * 0.015 }}
                >
                  ✦
                </motion.div>
              );
            })}
          </>
        )}

        {/* Main icon with bounce */}
        <motion.span
          className="relative z-10 flex items-center justify-center"
          animate={burst ? { scale: [1, 1.65, 0.85, 1.15, 1] } : {}}
          transition={{ duration: 0.45 }}
        >
          <Icon className={type === "light" ? "w-[22px] h-[22px]" : "w-5 h-5"} />
        </motion.span>
      </div>

      {/* Count */}
      <AnimatePresence mode="popLayout">
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ opacity: 0, y: -8, scale: 0.7 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ type: "spring", damping: 14, stiffness: 300 }}
            className="text-sm font-semibold text-gray-800 tabular-nums min-w-[14px] text-left"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>

      {/* Label */}
      <span className={`text-[9px] uppercase tracking-wide ${dark ? "text-gray-700" : "text-gray-400"}`}>{label}</span>
    </button>
  );
}

// ─── Letter Modal ─────────────────────────────────────────────────────────────



function LetterModal({ letter, onClose, onTagClick }: { letter: Letter; onClose: () => void; onTagClick: (tag: string) => void }) {
  const { reactToLetter } = useLetters();
  const isToYoungerSelf = letter.ageWritingTo < letter.currentAge;
  const [reactions, setReactions] = useState({ ...letter.reactions });
  const [userReacted, setUserReacted] = useState<Set<string>>(new Set());
  const [heartParticles, setHeartParticles] = useState<{ id: number; x: number; size: number; duration: number; delay: number }[]>([]);
  const [lightGlow, setLightGlow] = useState(false);

  function timeAgo(date: Date) {
    const sec = Math.floor((Date.now() - date.getTime()) / 1000);
    if (sec < 3600) return `${Math.floor(sec / 60)}m ago`;
    if (sec < 86400) return `${Math.floor(sec / 3600)}h ago`;
    return `${Math.floor(sec / 86400)}d ago`;
  }

  const handleReact = async (type: keyof typeof reactions) => {
    if (userReacted.has(type)) {
      setReactions((prev) => ({ ...prev, [type]: prev[type] - 1 }));
      setUserReacted((prev) => { const next = new Set(prev); next.delete(type); return next; });
      if (type === "light") setLightGlow(false);
      await reactToLetter(letter.id, type, -1);
    } else {
      setReactions((prev) => ({ ...prev, [type]: prev[type] + 1 }));
      setUserReacted((prev) => new Set(prev).add(type));
      if (type === "heart") {
        const particles = Array.from({ length: 14 }, (_, i) => ({
          id: Date.now() + i,
          x: 6 + Math.random() * 88,
          size: 11 + Math.random() * 13,
          duration: 3.8 + Math.random() * 2.2,
          delay: i * 0.22 + Math.random() * 0.4,
        }));
        setHeartParticles(particles);
        setTimeout(() => setHeartParticles([]), 10000);
      }
      if (type === "light") setLightGlow(true);
      await reactToLetter(letter.id, type, 1);
    }
  };

  // Pick watermark illustration deterministically from letter id
  const watermarkSeed = parseInt(letter.id.replace(/\D/g, "") || "0");
  const WatermarkIllustration = watermarkSeed % 3 === 0 ? FuturePlants : watermarkSeed % 3 === 1 ? FutureAlien : FutureAstronaut;
  const isAstronaut = watermarkSeed % 3 === 2;

  // Pick one flower deterministically per letter (0 = Flower1, 1 = Flower2, 2 = Flower3)
  const flowerIndex = watermarkSeed % 3;

  const reactionList = [
    { type: "heart" as const, Icon: HeartIcon, label: "Heart" },
    { type: "hug" as const, Icon: HugIcon, label: "Hug" },
    { type: "strength" as const, Icon: StrengthIcon, label: "Strength" },
    { type: "light" as const, Icon: LightIcon, label: "Light" },
  ];

  return (
    <>
      {/* transform:rotate keyframe — runs 100% on GPU compositor, zero layout work */}
      <style>{`
        @keyframes neon-border-spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>

      {/* Backdrop */}
      <motion.div
        key="letter-backdrop"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
        className="fixed inset-0 bg-black/58 z-40"
        style={{ backdropFilter: "blur(4px)" }}
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
        <motion.div
          key="letter-modal"
          initial={{ opacity: 0, scale: 0.88, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{
            opacity: 0,
            y: -180,
            scale: 0.94,
            rotate: -1.5,
            transition: { duration: 0.75, ease: [0.22, 0.6, 0.36, 1] },
          }}
          transition={{ type: "spring", damping: 22, stiffness: 180 }}
          style={{ transformOrigin: "center top" }}
          className="relative w-full max-w-3xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Floating hearts — drifting up slowly over the letter */}
          {heartParticles.map((h) => (
            <motion.div
              key={h.id}
              className="absolute pointer-events-none z-30 select-none"
              style={{ left: `${h.x}%`, bottom: "18%", fontSize: `${h.size}px`, color: "#e5534b", lineHeight: 1 }}
              initial={{ opacity: 0, y: 0, scale: 0.6 }}
              animate={{ opacity: [0, 0.85, 0.85, 0], y: -320, scale: [0.6, 1, 1, 0.7] }}
              transition={{ duration: h.duration, delay: h.delay, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              ♥
            </motion.div>
          ))}

          {/* Paper clip — outside TornPaper so overflow/clipPath can't hide it */}
          <div className="absolute pointer-events-none" style={{ top: "-12px", left: "62px", zIndex: 60 }}>
            <svg className="ml-[-10px] mr-[0px] mt-[-17px] mb-[0px] ml-[-11px] mr-[0px] mt-[-17px] mb-[0px] ml-[-12px] mr-[0px] mt-[-17px] mb-[0px] ml-[-13px] mr-[0px] mt-[-17px] mb-[0px] ml-[-14px] mr-[0px] mt-[-17px] mb-[0px] ml-[-15px] mr-[0px] mt-[-17px] mb-[0px] ml-[-16px] mr-[0px] mt-[-17px] mb-[0px] ml-[-17px] mr-[0px] mt-[-17px] mb-[0px] ml-[-18px] mr-[0px] mt-[-17px] mb-[0px] ml-[-19px] mr-[0px] mt-[-17px] mb-[0px] ml-[-20px] mr-[0px] mt-[-17px] mb-[0px] ml-[-21px] mr-[0px] mt-[-17px] mb-[0px] ml-[-22px] mr-[0px] mt-[-17px] mb-[0px] ml-[-23px] mr-[0px] mt-[-17px] mb-[0px] ml-[-24px] mr-[0px] mt-[-17px] mb-[0px] ml-[-25px] mr-[0px] mt-[-17px] mb-[0px] ml-[-26px] mr-[0px] mt-[-17px] mb-[0px] ml-[-27px] mr-[0px] mt-[-17px] mb-[0px] ml-[-28px] mr-[0px] mt-[-17px] mb-[0px] ml-[-29px] mr-[0px] mt-[-17px] mb-[0px] ml-[-30px] mr-[0px] mt-[-17px] mb-[0px] ml-[-31px] mr-[0px] mt-[-17px] mb-[0px] ml-[-32px] mr-[0px] mt-[-17px] mb-[0px] ml-[-33px] mr-[0px] mt-[-17px] mb-[0px] ml-[-34px] mr-[0px] mt-[-17px] mb-[0px] ml-[-35px] mr-[0px] mt-[-17px] mb-[0px] ml-[-36px] mr-[0px] mt-[-17px] mb-[0px]" width="28" height="84" viewBox="0 0 28 84" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: "drop-shadow(1px 2px 3px rgba(0,0,0,0.22))", transform: "rotate(-6deg)" }}>
              <path
                d="M20 28 C20 24.5 17 22 13.5 22 C10 22 7 24.5 7 28 L7 70 C7 75.5 10.5 79 14 79 C17.5 79 21 75.5 21 70 L21 38 C21 34.5 18.5 32 15 32 C11.5 32 9 34.5 9 38 L9 66"
                stroke="#9CA3AF"
                strokeWidth="2.8"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M20 28 C20 24.5 17 22 13.5 22 C10 22 7 24.5 7 28 L7 70 C7 75.5 10.5 79 14 79 C17.5 79 21 75.5 21 70 L21 38 C21 34.5 18.5 32 15 32 C11.5 32 9 34.5 9 38 L9 66"
                stroke="rgba(255,255,255,0.35)"
                strokeWidth="1"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>

          {/* Neon glow wrapper — lights up when sun is reacted */}
          <div
            style={{
              transition: "filter 0.9s ease",
              filter: lightGlow
                ? isToYoungerSelf
                  ? "drop-shadow(0 0 6px rgba(253,224,71,1)) drop-shadow(0 0 18px rgba(251,191,36,0.75)) drop-shadow(0 0 40px rgba(245,158,11,0.45)) drop-shadow(0 22px 44px rgba(0,0,0,0.42))"
                  : "drop-shadow(0 0 8px rgba(34,211,238,0.9)) drop-shadow(0 0 22px rgba(124,58,237,0.6)) drop-shadow(0 0 48px rgba(6,182,212,0.35)) drop-shadow(0 22px 44px rgba(0,0,0,0.42))"
                : "drop-shadow(0 22px 44px rgba(0,0,0,0.42))",
            }}
          >
            {/*
              Spinning conic-gradient border — future letters only.
              padding:2px on the wrapper creates a 2 px ring; TornPaper's white
              body covers the centre. The 200%×200% spinner lives entirely inside
              that ring (clipped by overflow:hidden). Animation is pure
              transform:rotate — compositor-only, never triggers layout/paint.
            */}
            <div
              style={
                !isToYoungerSelf
                  ? { position: "relative", padding: "2px", borderRadius: "12px", overflow: "hidden" }
                  : { position: "relative" }
              }
            >
              {!isToYoungerSelf && (
                <AnimatePresence>
                  {lightGlow && (
                    <motion.div
                      key="neon-spin-fade"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7 }}
                      style={{ position: "absolute", inset: 0, borderRadius: "12px", overflow: "hidden" }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          top: "-50%",
                          left: "-50%",
                          width: "200%",
                          height: "200%",
                          background:
                            "conic-gradient(from 0deg at 50% 50%," +
                            "transparent 0%," +
                            "transparent 65%," +
                            "#4c1d95 72%," +
                            "#7c3aed 76%," +
                            "#06b6d4 81%," +
                            "#e0f2fe 84%," +
                            "#06b6d4 87%," +
                            "#a78bfa 91%," +
                            "transparent 96%," +
                            "transparent 100%)",
                          animation: "neon-border-spin 2.6s linear infinite",
                          willChange: "transform",
                        }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              )}

            <TornPaper variant={isToYoungerSelf ? "vintage" : "modern"}>
              {/* Outer wrapper gives a relative context for the flower */}
              <div className="relative">

                {/* Scrollable letter body */}
                <div className="relative overflow-y-auto" style={{ maxHeight: "85vh", padding: "64px 80px 64px 72px", zIndex: 1 }}>

                  {/* Neon sunburst overlay — inside the paper */}
                  <AnimatePresence>
                    {lightGlow && (
                      <motion.div
                        key="sunburst"
                        className="absolute inset-0 pointer-events-none z-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.9 }}
                        style={{
                          background: isToYoungerSelf
                            ? "radial-gradient(ellipse at 50% 40%, rgba(253,224,71,0.22) 0%, rgba(251,191,36,0.12) 35%, rgba(245,158,11,0.05) 60%, transparent 80%)"
                            : "radial-gradient(ellipse at 50% 40%, rgba(34,211,238,0.12) 0%, rgba(124,58,237,0.07) 40%, rgba(6,182,212,0.03) 65%, transparent 85%)",
                        }}
                      />
                    )}
                  </AnimatePresence>

                  {/* Future letter watermark illustration */}
                  {!isToYoungerSelf && (
                    <div
                      className="absolute pointer-events-none select-none z-0"
                      style={
                        isAstronaut
                          ? {
                              width: 580,
                              height: 413,
                              top: "50%",
                              left: "50%",
                              transform: "translate(-52%, -46%) rotate(-4deg)",
                              opacity: 0.058,
                            }
                          : {
                              width: 300,
                              height: 300,
                              top: "50%",
                              left: "50%",
                              transform: "translate(-46%, -42%) rotate(5deg)",
                              opacity: 0.055,
                            }
                      }
                    >
                      <WatermarkIllustration />
                    </div>
                  )}

                  {/* Close */}
                  <button
                    onClick={onClose}
                    className="absolute top-4 right-4 transition-colors z-20 flex items-center justify-center w-7 h-7 rounded-full hover:bg-black/10"
                  >
                    <X className={`w-4 h-4 ${isToYoungerSelf ? "text-gray-900" : "text-gray-400 hover:text-gray-900"}`} />
                  </button>

                  {/* Header */}
                  <div className="relative z-10 flex items-start justify-between mb-8 gap-4">
                    <div className="text-xs uppercase tracking-widest text-gray-500" style={{ letterSpacing: "0.18em" }}>
                      To {isToYoungerSelf ? "past me" : "future me"} &nbsp;·&nbsp; {timeAgo(letter.createdAt)}
                    </div>
                    <div className="flex gap-1.5 flex-shrink-0 flex-wrap justify-end">
                      {letter.tags.slice(0, 3).map((tag) => (
                        <button
                          key={tag}
                          onClick={() => { onClose(); onTagClick(tag); }}
                          className="text-[10px] text-gray-700 border border-gray-400/70 px-2 py-0.5 bg-white/30 hover:bg-white/60 transition-colors"
                        >
                          #{tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Salutation */}
                  <p
                    style={{
                      fontFamily: "'Fuzzy Bubbles', cursive",
                      transition: "text-shadow 0.9s ease",
                      textShadow: lightGlow ? "0 0 12px rgba(251,191,36,0.6), 0 0 28px rgba(253,224,71,0.3)" : "none",
                    }}
                    className="relative z-10 text-lg text-gray-700 mb-5 italic"
                  >
                    Dear {letter.ageWritingTo}-year-old me,
                  </p>

                  {/* Body */}
                  <div
                    style={{
                      fontFamily: "'Fuzzy Bubbles', cursive",
                      transition: "text-shadow 0.9s ease",
                      textShadow: lightGlow ? "0 0 8px rgba(251,191,36,0.4), 0 0 20px rgba(253,224,71,0.2)" : "none",
                    }}
                    className="relative z-10 text-gray-900 leading-[1.9] whitespace-pre-wrap mb-10 text-[15px]"
                  >
                    {letter.content}
                  </div>

                  {/* Reactions */}
                  <div className="relative z-10 pt-6 flex items-center gap-2 flex-wrap mx-[0px] my-[24px]">
                    {([
                      { type: "heart" as const, Icon: HeartIcon, label: "Heart" },
                      { type: "light" as const, Icon: LightIcon, label: "Light" },
                    ]).map(({ type, Icon, label }) => (
                      <AnimatedReactionButton
                        key={type}
                        type={type}
                        Icon={Icon}
                        label={label}
                        count={reactions[type]}
                        reacted={userReacted.has(type)}
                        disabled={false}
                        onClick={() => handleReact(type)}
                        dark={isToYoungerSelf}
                      />
                    ))}
                  </div>
                </div>{/* end scrollable */}

                {/* Single flower SVG watermark — past me letters only, one per letter */}
                {isToYoungerSelf && (
                  <motion.div
                    aria-hidden
                    className="absolute inset-0 pointer-events-none select-none overflow-hidden"
                    style={{ zIndex: 0 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.15, duration: 0.8 }}
                  >
                    {flowerIndex === 0 && (
                      // Flower1 — vase, bottom-right
                      <div style={{
                        position: "absolute",
                        bottom: -40,
                        right: -30,
                        width: 300,
                        height: 480,
                        opacity: 0.36,
                        mixBlendMode: "multiply",
                        transform: "rotate(6deg)",
                        transformOrigin: "bottom right",
                        filter: "saturate(0.4) contrast(0.78) brightness(1.08) sepia(15%)",
                      }}>
                        <Flower1 />
                      </div>
                    )}
                    {flowerIndex === 1 && (
                      // Flower2 — lily, bottom-right
                      <div style={{
                        position: "absolute",
                        bottom: -30,
                        right: -50,
                        width: 420,
                        height: 380,
                        opacity: 0.38,
                        mixBlendMode: "multiply",
                        transform: "rotate(8deg)",
                        transformOrigin: "bottom right",
                        filter: "saturate(0.5) contrast(0.8) brightness(1.1)",
                      }}>
                        <Flower2 />
                      </div>
                    )}
                    {flowerIndex === 2 && (
                      // Flower3 — mimosa, bottom-right
                      <div style={{
                        position: "absolute",
                        bottom: -40,
                        right: -20,
                        width: 260,
                        height: 420,
                        opacity: 0.35,
                        mixBlendMode: "multiply",
                        transform: "rotate(5deg)",
                        transformOrigin: "bottom right",
                        filter: "saturate(0.35) contrast(0.75) brightness(1.15) sepia(20%)",
                      }}>
                        <Flower3 />
                      </div>
                    )}
                  </motion.div>
                )}

              </div>{/* end outer wrapper */}
            </TornPaper>
            </div>{/* end spinner wrapper */}
          </div>{/* end neon glow wrapper */}

        </motion.div>
      </div>
    </>
  );
}

// ─── Mail Room Page ───────────────────────────────────────────────────────────

export function MailRoom() {
  const { letters, newLetterId, addLetter, myLetterIds, loading } = useLetters();
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null);
  const [writeOpen, setWriteOpen] = useState(false);

  const tilts = useMemo(() => {
    return letters.reduce((acc, letter) => {
      const seed = parseInt(letter.id.replace(/\D/g, "") || "0") * 13;
      acc[letter.id] = ((seed % 7) - 3) * 0.45;
      return acc;
    }, {} as Record<string, number>);
  }, [letters]);

  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchParams] = useSearchParams();

  // Split into my letters vs others — identified by device ownership
  const myLetters = useMemo(
    () => letters.filter((l) => myLetterIds.includes(l.id)),
    [letters, myLetterIds]
  );
  const otherLetters = useMemo(
    () => letters.filter((l) => !myLetterIds.includes(l.id)),
    [letters, myLetterIds]
  );

  // Apply tag filter to each section
  const filteredMyLetters = selectedTag
    ? myLetters.filter((l) => l.tags.includes(selectedTag))
    : myLetters;
  const filteredOtherLetters = (selectedTag
    ? otherLetters.filter((l) => l.tags.includes(selectedTag))
    : otherLetters
  ).slice().sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  const totalFiltered = filteredMyLetters.length + filteredOtherLetters.length;

  useEffect(() => {
    const tagParam = searchParams.get("tag");
    if (tagParam) setSelectedTag(tagParam);
  }, [searchParams]);

  useEffect(() => {
    if (selectedLetter) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [selectedLetter]);

  const handleSend = async (content: string, ageWritingTo: number, letterType: "younger" | "future") => {
    try {
      await addLetter({ content, ageWritingTo, letterType });
    } catch (err) {
      console.log("mailroom handleSend error:", err);
    }
    // Do NOT close here — PostcardWriter transitions to its "sent" confirmation.
    // The overlay stays open so the confirmation renders over the dark backdrop.
    // onClose ("Done" button) calls setWriteOpen(false) to dismiss everything.
  };

  // Reusable letter grid (My Letters)
  const LetterGrid = ({ items, startIndex = 0, hanging = false }: { items: Letter[]; startIndex?: number; hanging?: boolean }) => (
    <div
      className="grid gap-x-8 gap-y-12"
      style={{ gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))" }}
    >
      {items.map((letter, i) => {
        const idx = startIndex + i;
        // Each card gets its own swing personality
        const amplitude = 0.55 + (idx % 5) * 0.12;          // 0.55° – 1.03°
        const duration  = 4.2 + (idx % 7) * 0.38;           // 4.2s  – 6.48s
        const phase     = -((idx * 1.37) % duration);        // staggered start point in cycle

        return (
          <div
            key={letter.id}
            style={{ marginTop: idx % 3 === 1 ? "40px" : idx % 3 === 2 ? "20px" : "0" }}
          >
            {hanging ? (
              <motion.div
                animate={{ rotate: [amplitude, -amplitude, amplitude] }}
                transition={{
                  repeat: Infinity,
                  duration,
                  delay: phase,
                  ease: "easeInOut",
                }}
                style={{ transformOrigin: "top center" }}
                whileHover={{ rotate: 0, transition: { duration: 0.4, ease: "easeOut" } }}
              >
                <EnvelopeCard
                  letter={letter}
                  tilt={tilts[letter.id] ?? 0}
                  index={idx}
                  onTagClick={setSelectedTag}
                  onOpen={setSelectedLetter}
                  isNew={letter.id === newLetterId}
                />
              </motion.div>
            ) : (
              <EnvelopeCard
                letter={letter}
                tilt={tilts[letter.id] ?? 0}
                index={idx}
                onTagClick={setSelectedTag}
                onOpen={setSelectedLetter}
                isNew={letter.id === newLetterId}
              />
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen" style={{ background: "#F7F5F2" }}>
      {/* Header */}
      <header
        className="sticky top-0 z-10"
        style={{
          background: "rgba(247, 245, 242, 0.55)",
          backdropFilter: "blur(24px) saturate(160%)",
          WebkitBackdropFilter: "blur(24px) saturate(160%)",
          borderBottom: "1px solid rgba(229, 226, 221, 0.45)",
          boxShadow: "0 1px 0 rgba(255,255,255,0.6) inset, 0 4px 24px rgba(0,0,0,0.04)",
        }}
      >
        <div className="px-8 py-7 flex items-center justify-between">

          {/* Left — back arrow + Mail Room label (mirrors home nav left slot exactly) */}
          <div className="flex items-center gap-1.5">
            <Link
              to="/"
              className="text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-1.5"
              style={{ fontFamily: "system-ui, sans-serif" }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="text-xs uppercase tracking-[0.2em]">Mail Room</span>
            </Link>
            {selectedTag ? (
              <span className="text-[10px] uppercase tracking-[0.18em] text-gray-400">
                · #{selectedTag}
              </span>
            ) : (
              <span className="text-[10px] uppercase tracking-[0.18em] text-gray-400">
                · {totalFiltered} letters
              </span>
            )}
          </div>

          {/* Right — clear filter + Write a Letter CTA */}
          <div className="flex items-center gap-4">
            {selectedTag && (
              <button
                onClick={() => setSelectedTag(null)}
                className="text-[10px] uppercase tracking-[0.2em] text-gray-400 hover:text-gray-700 transition-colors"
                style={{ fontFamily: "system-ui, sans-serif" }}
              >
                Clear filter
              </button>
            )}
            <button
              onClick={() => setWriteOpen(true)}
              className="text-xs uppercase tracking-[0.2em] border-2 border-gray-900 px-6 py-2.5 hover:bg-gray-900 hover:text-white transition-all"
              style={{ fontFamily: "system-ui, sans-serif" }}
            >
              Write a Letter
            </button>
          </div>

        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-8 py-16 space-y-20">

        {/* Loading skeleton */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-32 gap-4">
            <motion.div
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              className="text-[10px] uppercase tracking-[0.3em] text-gray-400"
            >
              Opening the mail room…
            </motion.div>
          </div>
        )}

        {/* ── Section 1: My Letters ── */}
        {!loading && (
        <section>
          <div className="flex items-baseline gap-4 mb-10">
            <h2 className="text-xl text-gray-900 font-light tracking-wide">My Letters</h2>
            <span className="text-[10px] uppercase tracking-[0.22em] text-gray-400">
              {filteredMyLetters.length} {filteredMyLetters.length === 1 ? "letter" : "letters"}
            </span>
            <div className="flex-1 border-t border-gray-200 ml-2" />
          </div>

          {filteredMyLetters.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center justify-center py-16 border border-dashed border-gray-300 rounded-sm"
              style={{ background: "rgba(0,0,0,0.01)" }}
            >
              <p className="text-gray-400 text-sm mb-1">
                {selectedTag ? `No letters tagged #${selectedTag}` : "You haven't written a letter yet."}
              </p>
              {!selectedTag && (
                <button
                  onClick={() => setWriteOpen(true)}
                  className="mt-4 text-xs uppercase tracking-[0.2em] border-2 border-gray-900 px-6 py-2.5 hover:bg-gray-900 hover:text-white transition-all"
                >
                  Write a letter
                </button>
              )}
            </motion.div>
          ) : (
            <LetterGrid items={filteredMyLetters} startIndex={0} />
          )}
        </section>
        )}

        {/* ── Section 2: Letters from Others ── */}
        {!loading && (
        <section>
          <div className="flex items-baseline gap-4 mb-10">
            <h2 className="text-xl text-gray-900 font-light tracking-wide">Letters from Others</h2>
            <span className="text-[10px] uppercase tracking-[0.22em] text-gray-400">
              {filteredOtherLetters.length} {filteredOtherLetters.length === 1 ? "letter" : "letters"}
            </span>
            <div className="flex-1 border-t border-gray-200 ml-2" />
          </div>

          {filteredOtherLetters.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-400 text-sm">No letters found with #{selectedTag}</p>
            </div>
          ) : (
            <LetterGrid items={filteredOtherLetters} startIndex={filteredMyLetters.length} hanging />
          )}
        </section>
        )}

      </div>

      {/* Letter modal overlay */}
      <AnimatePresence>
        {selectedLetter && (
          <LetterModal
            letter={selectedLetter}
            onClose={() => setSelectedLetter(null)}
            onTagClick={(tag) => { setSelectedLetter(null); setSelectedTag(tag); }}
          />
        )}
      </AnimatePresence>

      {/* Write letter overlay */}
      <AnimatePresence>
        {writeOpen && (
          <>
            <motion.div
              key="write-backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/60 z-40"
              style={{ backdropFilter: "blur(4px)" }}
              onClick={() => setWriteOpen(false)}
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
              <PostcardWriter
                onSend={handleSend}
                onClose={() => setWriteOpen(false)}
              />
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}