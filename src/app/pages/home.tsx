import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { HeartIcon, HugIcon, StrengthIcon, LightIcon } from "../components/reaction-icons";
import { toast } from "sonner";
import { X, ArrowRight } from "lucide-react";
import MailBoxMailBox from "../../imports/MailBoxMailBox-53-227";
import { TornPaper } from "../components/TornPaper";
import { useLetters } from "../context/LettersContext";
import { PostcardWriter } from "../components/PostcardWriter";
import Future1 from "../../imports/Future1";
import Future2 from "../../imports/Future2";
import Future3 from "../../imports/Future3";
import Future4 from "figma:asset/e64b9c91384dd8da85f317e53b9f902d0d65fe77.png";
import Flower1 from "../../imports/Flower1";
import Flower2 from "../../imports/Flower2";
import Flower3 from "../../imports/Flower3";

type Stage = "idle" | "reading" | "writing";

// ─── Blinking ink cursor ───────────────────────────────────────────────────
function InkCursor({ visible }: { visible: boolean }) {
  return (
    <motion.span
      animate={{ opacity: visible ? [1, 1, 0, 0] : 0 }}
      transition={visible ? { repeat: Infinity, duration: 0.9, times: [0, 0.45, 0.5, 0.95] } : { duration: 0.3 }}
      style={{
        display: "inline-block",
        width: "1.5px",
        height: "1em",
        background: "currentColor",
        verticalAlign: "text-bottom",
        marginLeft: "2px",
        borderRadius: "1px",
        opacity: 0,
      }}
    />
  );
}

// ─── Sent state envelope ──────────────────────────────────────────────────
function EnvelopeSVG({ className = "w-40 h-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 130 96" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <ellipse cx="65" cy="94" rx="48" ry="5" fill="rgba(0,0,0,0.10)" />
      <rect x="4" y="18" width="122" height="70" fill="#FDFAF6" rx="2" />
      <path d="M4,18 L4,88 L65,55 Z" fill="#EDE7DB" />
      <path d="M126,18 L126,88 L65,55 Z" fill="#E8E2D6" />
      <path d="M4,88 L65,55 L126,88" fill="none" stroke="#D5CEC0" strokeWidth="0.5" />
      <path d="M4,18 L65,52 L126,18 Z" fill="#F0EBE3" />
      <path d="M4,18 L65,52 L126,18" fill="none" stroke="#D5CEC0" strokeWidth="0.5" />
      <rect x="4" y="18" width="122" height="70" fill="none" rx="2" stroke="#D5CEC0" strokeWidth="1" />
      <rect x="96" y="23" width="24" height="30" fill="#C41E3A" rx="2" />
      <rect x="99" y="26" width="18" height="24" fill="#F0E09A" rx="1" />
      {[97, 103, 109, 115, 121].map((x) => (<circle key={`pt-${x}`} cx={x} cy="22" r="1.5" fill="#FDFAF6" />))}
      {[97, 103, 109, 115, 121].map((x) => (<circle key={`pb-${x}`} cx={x} cy="54" r="1.5" fill="#FDFAF6" />))}
      <line x1="16" y1="58" x2="80" y2="58" stroke="#C8C0B0" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="67" x2="70" y2="67" stroke="#C8C0B0" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="76" x2="55" y2="76" stroke="#C8C0B0" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function timeAgo(date: Date) {
  const sec = Math.floor((Date.now() - date.getTime()) / 1000);
  if (sec < 3600) return `${Math.floor(sec / 60)}m ago`;
  if (sec < 86400) return `${Math.floor(sec / 3600)}h ago`;
  return `${Math.floor(sec / 86400)}d ago`;
}

// ─── Main ─────────────────────────────────────────────────────────────────
export function Home() {
  const navigate = useNavigate();
  const { letters, loading, addLetter, reactToLetter, myLetterIds } = useLetters();
  const [stage, setStage] = useState<Stage>("idle");

  // Pick a random stranger letter once when letters first load, then lock it in
  const [featuredLetter, setFeaturedLetter] = useState<(typeof letters)[0] | null>(null);
  const featuredLocked = useRef(false);

  useEffect(() => {
    if (loading || letters.length === 0 || featuredLocked.current) return;
    const strangerLetters = letters.filter(l => !myLetterIds.includes(l.id));
    const pool = strangerLetters.length > 0 ? strangerLetters : letters;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    setFeaturedLetter(picked);
    featuredLocked.current = true;
  }, [loading, letters, myLetterIds]);

  const [localReactions, setLocalReactions] = useState<{ heart: number; hug: number; strength: number; light: number } | null>(null);
  const [userReacted, setUserReacted] = useState<string | null>(null);
  const [mailboxHovered, setMailboxHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Sync localReactions when the featured letter changes (e.g. after load)
  useEffect(() => {
    if (featuredLetter) {
      setLocalReactions({ ...featuredLetter.reactions });
      setUserReacted(null);
    }
  }, [featuredLetter?.id]);

  // ── Typewriter state ──────────────────────────────────────────────────────
  const salutation = featuredLetter ? `Dear ${featuredLetter.ageWritingTo}-year-old me,` : "";
  const [displayedSal, setDisplayedSal] = useState("");
  const [displayedBody, setDisplayedBody] = useState("");
  const [typingDone, setTypingDone] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(false);
  const salTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const bodyTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const bodyDelayRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const startDelayRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearAllTimers = () => {
    if (salTimerRef.current) clearInterval(salTimerRef.current);
    if (bodyTimerRef.current) clearInterval(bodyTimerRef.current);
    if (bodyDelayRef.current) clearTimeout(bodyDelayRef.current);
    if (startDelayRef.current) clearTimeout(startDelayRef.current);
  };

  const skipToEnd = () => {
    if (typingDone || !featuredLetter) return;
    clearAllTimers();
    setDisplayedSal(salutation);
    setDisplayedBody(featuredLetter.content);
    setTypingDone(true);
    setTimeout(() => setCursorVisible(false), 800);
  };

  useEffect(() => {
    if (stage !== "reading" || !featuredLetter) {
      clearAllTimers();
      setDisplayedSal("");
      setDisplayedBody("");
      setTypingDone(false);
      setCursorVisible(false);
      return;
    }

    // Wait for the modal entrance animation to land before typing starts
    startDelayRef.current = setTimeout(() => {
      setCursorVisible(true);
      let salIdx = 0;
      salTimerRef.current = setInterval(() => {
        salIdx++;
        setDisplayedSal(salutation.slice(0, salIdx));
        if (salIdx >= salutation.length) {
          clearInterval(salTimerRef.current!);
          // Short pause between salutation and body
          bodyDelayRef.current = setTimeout(() => {
            let bodyIdx = 0;
            bodyTimerRef.current = setInterval(() => {
              bodyIdx++;
              setDisplayedBody(featuredLetter.content.slice(0, bodyIdx));
              if (bodyIdx >= featuredLetter.content.length) {
                clearInterval(bodyTimerRef.current!);
                setTypingDone(true);
                setTimeout(() => setCursorVisible(false), 1400);
              }
            }, 16);
          }, 340);
        }
      }, 38);
    }, 920);

    return clearAllTimers;
  }, [stage, featuredLetter?.id]);

  // Play / pause the hover video in sync with hover state
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (mailboxHovered && stage === "idle") {
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [mailboxHovered, stage]);

  const handleReact = async (type: keyof NonNullable<typeof localReactions>) => {
    if (!userReacted && featuredLetter && localReactions) {
      setLocalReactions((prev) => prev ? { ...prev, [type]: prev[type] + 1 } : prev);
      setUserReacted(type);
      await reactToLetter(featuredLetter.id, type, 1);
    }
  };

  const autoNavTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isSent = useRef(false);

  const handleSend = async (content: string, ageWritingTo: number, letterType: "younger" | "future") => {
    isSent.current = true;
    try {
      await addLetter({ content, ageWritingTo, letterType });
    } catch (err) {
      console.log("handleSend error:", err);
    }
    // Stay on the "sent" screen — auto-navigate after 3s
    autoNavTimer.current = setTimeout(() => {
      isSent.current = false;
      setStage("idle");
      navigate("/mailroom");
    }, 3000);
  };

  // "Done" clicked — cancel auto-nav and go immediately
  const handleWriteClose = () => {
    if (isSent.current) {
      if (autoNavTimer.current) clearTimeout(autoNavTimer.current);
      isSent.current = false;
      setStage("idle");
      navigate("/mailroom");
    } else {
      setStage("idle");
    }
  };

  const isOverlayOpen = stage !== "idle";
  const reactionList = [
    { type: "heart" as const, Icon: HeartIcon },
    { type: "hug" as const, Icon: HugIcon },
    { type: "strength" as const, Icon: StrengthIcon },
    { type: "light" as const, Icon: LightIcon },
  ];

  return (
    <div className="min-h-screen relative" style={{ background: "#FFFFFF" }}>
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 flex justify-between items-center px-8 py-7 z-10">
        <Link to="/mailroom" className="text-xs uppercase tracking-[0.2em] text-gray-600 hover:text-gray-900 flex items-center gap-1.5 transition-colors">
          Mail Room <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <button
          onClick={() => setStage("writing")}
          className="text-xs uppercase tracking-[0.2em] text-gray-900 border-2 border-gray-900 px-6 py-2.5 hover:bg-gray-900 hover:text-white transition-all"
        >
          Write a Letter
        </button>
      </nav>

      {/* ─── Hero ─── */}
      <div className="flex flex-col items-center justify-center min-h-screen">
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: isOverlayOpen ? 0 : 1, y: isOverlayOpen ? -4 : 0 }}
          transition={{ delay: isOverlayOpen ? 0 : 0.6, duration: 0.6 }}
          className="text-xs uppercase tracking-[0.32em] text-gray-500 mb-10"
        >
          {loading ? "loading letters…" : "someone left you a letter"}
        </motion.p>

        {/* Mailbox — click to open letter */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: isOverlayOpen ? 0.2 : 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <motion.div
            style={{
              width: 400,
              height: 400,
              cursor: loading || !featuredLetter ? "default" : "pointer",
              position: "relative",
            }}
            animate={!isOverlayOpen && !mailboxHovered ? { y: [0, -10, 0] } : { y: 0 }}
            transition={
              !isOverlayOpen && !mailboxHovered
                ? { repeat: Infinity, duration: 3.8, ease: "easeInOut" }
                : { duration: 0.4, ease: "easeOut" }
            }
            onHoverStart={() => !isOverlayOpen && !loading && setMailboxHovered(true)}
            onHoverEnd={() => setMailboxHovered(false)}
            onClick={() => stage === "idle" && !loading && featuredLetter && setStage("reading")}
          >
            {/* Static SVG — hidden while video plays */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: mailboxHovered ? 0 : 1,
                transition: "opacity 0.2s ease",
              }}
            >
              <MailBoxMailBox />
            </div>

            {/* Hover video — multiply blend so white bg disappears into the page */}
            <video
              ref={videoRef}
              src="https://emdrjsavytqrujvvfxhl.supabase.co/storage/v1/object/public/Mailbox%20video/Mail%20box.MOV"
              muted
              playsInline
              loop
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "contain",
                opacity: mailboxHovered ? 1 : 0,
                transition: "opacity 0.2s ease",
                mixBlendMode: "multiply",
              }}
            />
          </motion.div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: isOverlayOpen ? 0 : 0.45 }}
          transition={{ delay: 1.8, duration: 1 }}
          className="mt-8 text-xs tracking-[0.32em] uppercase text-gray-500"
        >
          click to open
        </motion.p>
      </div>

      {/* ─── Shared backdrop ─── */}
      <AnimatePresence>
        {stage === "reading" && (
          <motion.div
            key="read-backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 bg-black/58 z-20"
            style={{ backdropFilter: "blur(4px)" }}
            onClick={() => setStage("idle")}
          />
        )}
      </AnimatePresence>

      {/* ─── Reading modal ─── */}
      <AnimatePresence mode="wait">
        {stage === "reading" && (() => {
          const isToYoungerSelf = featuredLetter ? featuredLetter.ageWritingTo < featuredLetter.currentAge : false;
          const flowerSeed = featuredLetter ? parseInt(featuredLetter.id.replace(/\D/g, "") || "0") : 0;
          const flowerIndex = flowerSeed % 3;
          const futureSeed = flowerSeed % 3;

          return (
            <div className="fixed inset-0 z-30 flex items-center justify-center p-4 sm:p-8">
              <motion.div
                key="read-modal"
                initial={{ opacity: 0, scale: 0.05, y: 120 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.05, y: 120, transition: { duration: 0.35, ease: [0.4, 0, 1, 1] } }}
                transition={{ type: "spring", damping: 26, stiffness: 260 }}
                style={{ filter: "drop-shadow(0 22px 44px rgba(0,0,0,0.42))" }}
                className="relative w-full max-w-3xl"
                onClick={(e) => e.stopPropagation()}
              >
                <TornPaper variant={isToYoungerSelf ? "vintage" : "modern"}>
                  {/* ── Watermark — conditional by letter type ── */}
                  <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>

                    {/* Past me → one botanical flower, bottom-right */}
                    {isToYoungerSelf && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.15, duration: 0.8 }}
                      >
                        {flowerIndex === 0 && (
                          <div style={{ position: "absolute", bottom: -40, right: -30, width: 300, height: 480, opacity: 0.36, mixBlendMode: "multiply", transform: "rotate(6deg)", transformOrigin: "bottom right", filter: "saturate(0.4) contrast(0.78) brightness(1.08) sepia(15%)" }}>
                            <Flower1 />
                          </div>
                        )}
                        {flowerIndex === 1 && (
                          <div style={{ position: "absolute", bottom: -30, right: -50, width: 420, height: 380, opacity: 0.38, mixBlendMode: "multiply", transform: "rotate(8deg)", transformOrigin: "bottom right", filter: "saturate(0.5) contrast(0.8) brightness(1.1)" }}>
                            <Flower2 />
                          </div>
                        )}
                        {flowerIndex === 2 && (
                          <div style={{ position: "absolute", bottom: -40, right: -20, width: 260, height: 420, opacity: 0.35, mixBlendMode: "multiply", transform: "rotate(5deg)", transformOrigin: "bottom right", filter: "saturate(0.35) contrast(0.75) brightness(1.15) sepia(20%)" }}>
                            <Flower3 />
                          </div>
                        )}
                      </motion.div>
                    )}

                    {/* Future me → illustration, centered */}
                    {!isToYoungerSelf && (() => {
                      if (futureSeed === 1) {
                        // House — Future4
                        return (
                          <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: 520, height: 520, opacity: 0.07, mixBlendMode: "multiply", filter: "sepia(25%) contrast(0.80)" }}>
                            <img src={Future4} alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
                          </div>
                        );
                      }
                      if (futureSeed === 2) {
                        // Astronaut (Future3) — landscape 529×377, keep natural ratio
                        return (
                          <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: 580, height: 413, opacity: 0.07, mixBlendMode: "multiply", filter: "sepia(25%) contrast(0.80)" }}>
                            <Future3 />
                          </div>
                        );
                      }
                      // futureSeed === 0 → Future1 (nearly square, safe at 580×580)
                      return (
                        <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: 580, height: 580, opacity: 0.07, mixBlendMode: "multiply", filter: "sepia(25%) contrast(0.80)" }}>
                          <Future1 />
                        </div>
                      );
                    })()}
                  </div>

                  <div className="relative" style={{ padding: "80px 100px 80px 80px", zIndex: 1 }}>
                    <button onClick={() => setStage("idle")} className={`absolute top-4 right-4 transition-colors z-20 flex items-center justify-center w-7 h-7 rounded-full hover:bg-black/10 ${isToYoungerSelf ? "text-gray-900" : "text-gray-400 hover:text-gray-900"}`}>
                      <X className="w-4 h-4" />
                    </button>

                    <div className="flex items-start justify-between mb-8 gap-4">
                      <div className="text-xs uppercase tracking-widest text-gray-500" style={{ letterSpacing: "0.18em" }}>
                        To {isToYoungerSelf ? "past me" : "future me"} &nbsp;·&nbsp; {featuredLetter ? timeAgo(featuredLetter.createdAt) : ""}
                      </div>
                      <div className="flex gap-1.5 flex-shrink-0">
                        {featuredLetter ? featuredLetter.tags.slice(0, 2).map((tag) => (
                          <span key={tag} className="text-[10px] text-gray-700 border border-gray-400/70 px-2 py-0.5 bg-white/30">#{tag}</span>
                        )) : null}
                      </div>
                    </div>

                    {/* Salutation — grid trick: invisible full text fixes height, typed text overlays */}
                    <div style={{ display: "grid" }} className="mb-5">
                      <p aria-hidden style={{ gridArea: "1/1", visibility: "hidden", fontFamily: "'Fuzzy Bubbles', cursive" }} className="text-lg text-gray-700 italic">
                        {salutation}
                      </p>
                      <p style={{ gridArea: "1/1", fontFamily: "'Fuzzy Bubbles', cursive" }} className="relative z-10 text-lg text-gray-700 italic">
                        {displayedSal}
                        {!typingDone && displayedBody === "" && <InkCursor visible={cursorVisible} />}
                      </p>
                    </div>

                    {/* Body — same grid trick */}
                    <div
                      style={{ display: "grid", cursor: typingDone ? "default" : "text" }}
                      className="mb-10"
                      onClick={skipToEnd}
                      title={typingDone ? undefined : "Click to skip"}
                    >
                      <div aria-hidden style={{ gridArea: "1/1", visibility: "hidden", fontFamily: "'Fuzzy Bubbles', cursive" }} className="text-gray-900 leading-[1.9] whitespace-pre-wrap text-[15px]">
                        {featuredLetter ? featuredLetter.content : ""}
                      </div>
                      <div style={{ gridArea: "1/1", fontFamily: "'Fuzzy Bubbles', cursive" }} className="relative z-10 text-gray-900 leading-[1.9] whitespace-pre-wrap text-[15px]">
                        {displayedBody}
                        {!typingDone && displayedBody.length > 0 && <InkCursor visible={cursorVisible} />}
                      </div>
                    </div>

                    <div className="mt-8 border-t border-gray-400/50 pt-6">
                      <button onClick={() => setStage("writing")} className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-gray-900 border-2 border-gray-900 px-6 py-2.5 hover:bg-gray-900 hover:text-white transition-all group">
                        Write the next letter
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </TornPaper>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>

      {/* ─── Writing overlay ─── */}
      <AnimatePresence>
        {stage === "writing" && (
          <>
            <motion.div
              key="write-backdrop"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/60 z-20"
              style={{ backdropFilter: "blur(4px)" }}
              onClick={() => !isSent.current && setStage("idle")}
            />
            <div className="fixed inset-0 z-30 flex items-center justify-center p-6">
              <AnimatePresence mode="wait">
                <PostcardWriter
                  key="postcard"
                  onSend={handleSend}
                  onClose={handleWriteClose}
                />
              </AnimatePresence>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}