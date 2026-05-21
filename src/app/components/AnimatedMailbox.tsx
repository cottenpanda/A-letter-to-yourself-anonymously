import { motion } from "motion/react";

function MailLetter() {
  return (
    <svg viewBox="0 0 130 96" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[108px] h-auto">
      <rect x="4" y="18" width="122" height="70" fill="#FDFAF6" rx="2" />
      <path d="M4,18 L4,88 L65,55 Z" fill="#EDE7DB" />
      <path d="M126,18 L126,88 L65,55 Z" fill="#E8E2D6" />
      <path d="M4,88 L65,55 L126,88" fill="none" stroke="#D5CEC0" strokeWidth="0.5" />
      <path d="M4,18 L65,52 L126,18 Z" fill="#F0EBE3" />
      <path d="M4,18 L65,52 L126,18" fill="none" stroke="#D5CEC0" strokeWidth="0.5" />
      <rect x="4" y="18" width="122" height="70" fill="none" rx="2" stroke="#D5CEC0" strokeWidth="1" />
      {/* Stamp */}
      <rect x="96" y="23" width="24" height="30" fill="#C41E3A" rx="2" />
      <rect x="99" y="26" width="18" height="24" fill="#F0E09A" rx="1" />
      {/* Address lines */}
      <line x1="16" y1="58" x2="80" y2="58" stroke="#C8C0B0" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="67" x2="70" y2="67" stroke="#C8C0B0" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="16" y1="76" x2="55" y2="76" stroke="#C8C0B0" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function AnimatedMailbox({
  isHovered,
  isOverlayOpen = false,
}: {
  isHovered: boolean;
  isOverlayOpen?: boolean;
}) {
  const isOpen = isHovered && !isOverlayOpen;

  return (
    <div style={{ width: 300, height: 380, position: "relative" }}>

      {/* ── Static SVG: post, body, interior ──────────────────────────────── */}
      <svg
        width="300"
        height="380"
        viewBox="0 0 300 380"
        fill="none"
        style={{ position: "absolute", inset: 0, display: "block" }}
      >
        {/* Ground shadow */}
        <ellipse cx="150" cy="373" rx="82" ry="9" fill="rgba(0,0,0,0.13)" />

        {/* Post */}
        <rect x="129" y="244" width="42" height="118" rx="4" fill="#9CA3AF" />
        {/* Post highlight */}
        <rect x="129" y="244" width="10" height="118" rx="4" fill="rgba(255,255,255,0.18)" />
        {/* Post base */}
        <rect x="108" y="354" width="84" height="16" rx="3" fill="#6B7280" />

        {/* ── Interior (dark — visible when lid opens) ── */}
        <rect x="48" y="116" width="204" height="60" fill="#1A0008" />
        {/* Interior faint ruled lines */}
        <line x1="76" y1="132" x2="224" y2="132" stroke="#3D0018" strokeWidth="0.8" />
        <line x1="76" y1="146" x2="204" y2="146" stroke="#3D0018" strokeWidth="0.8" strokeOpacity="0.5" />

        {/* ── Body (front face) ── */}
        <rect x="46" y="114" width="208" height="132" rx="4" fill="#F14D52" />

        {/* Right side face (depth) */}
        <path d="M254,114 L270,122 L270,250 L254,246 Z" fill="#C1121F" />
        {/* Bottom face */}
        <path d="M46,246 L254,246 L270,250 L60,252 Z" fill="#9A1020" />

        {/* Top rim where lid meets body */}
        <rect x="46" y="112" width="208" height="5" fill="#C1121F" />

        {/* Body highlight stripe */}
        <rect x="48" y="118" width="108" height="8" rx="0" fill="rgba(255,150,140,0.22)" />

        {/* Mail slot */}
        <rect x="76" y="182" width="148" height="14" rx="3" fill="#C1121F" />
        <rect x="78" y="184" width="144" height="10" rx="2" fill="#800010" />
        <rect x="78" y="184" width="144" height="2" rx="1" fill="rgba(180,30,40,0.5)" />

        {/* Decorative window panel (right) */}
        <rect x="198" y="138" width="42" height="38" rx="3" fill="rgba(0,0,0,0.1)" />
        <rect x="200" y="140" width="38" height="34" rx="2" fill="#E04050" />
        <rect x="200" y="140" width="38" height="8" rx="2" fill="#F05060" />

        {/* Rivets */}
        <circle cx="63"  cy="130" r="3" fill="#DB3848" />
        <circle cx="63"  cy="226" r="3" fill="#DB3848" />
        <circle cx="247" cy="130" r="3" fill="#C0121F" />
        <circle cx="247" cy="226" r="3" fill="#C0121F" />
      </svg>

      {/* ── Lid — 3D perspective flip ─────────────────────────────────────── */}
      {/*
        The perspective container sits exactly over the top opening of the body.
        perspectiveOrigin "50% 0%" puts the vanishing point at the top edge
        (the hinge line), so the lid rotates backward convincingly.
      */}
      <div
        style={{
          position: "absolute",
          left: 46,
          top: 62,
          width: 208,
          perspective: "360px",
          perspectiveOrigin: "50% 0%",
          zIndex: 6,
          pointerEvents: "none",
        }}
      >
        <motion.div
          style={{
            width: 208,
            height: 56,
            transformOrigin: "top center",
          }}
          animate={{ rotateX: isOpen ? -112 : 0 }}
          transition={{ type: "spring", damping: 15, stiffness: 195 }}
        >
          <svg width="208" height="56" viewBox="0 0 208 56" fill="none">
            {/* Main lid face */}
            <rect x="0" y="0" width="208" height="56" rx="5" fill="#FF6B6B" />
            {/* Right side depth strip */}
            <path d="M203,0 L208,4 L208,56 L203,56 Z" fill="#DB4A58" />
            {/* Top-left highlight */}
            <rect x="3" y="3" width="108" height="7" rx="3" fill="rgba(255,205,200,0.38)" />
            {/* Bottom hinge strip */}
            <rect x="0" y="50" width="208" height="6" fill="#C1121F" />
            {/* Subtle border */}
            <rect x="0" y="0" width="208" height="56" rx="5" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="1" />
          </svg>
        </motion.div>
      </div>

      {/* ── Letter drops out ──────────────────────────────────────────────── */}
      {/*
        Starts hidden just inside the opening (y = -6, opacity 0).
        On open, springs downward with gravity-like physics + slight tilt.
        Delayed 130ms so the lid starts opening first.
      */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "30%",           /* ~114px — aligns with the top of the interior */
          transform: "translateX(-50%)",
          pointerEvents: "none",
          zIndex: 5,
        }}
      >
        <motion.div
          animate={{
            y:       isOpen ? 100 : -8,
            opacity: isOpen ? 1   : 0,
            rotate:  isOpen ? 8   : 0,
          }}
          transition={{
            y:       { type: "spring", damping: 11, stiffness: 130, delay: isOpen ? 0.14 : 0 },
            opacity: { duration: 0.15,                               delay: isOpen ? 0.11 : 0 },
            rotate:  { type: "spring", damping: 13, stiffness: 170, delay: isOpen ? 0.14 : 0 },
          }}
          style={{ filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.28))" }}
        >
          <MailLetter />
        </motion.div>
      </div>

    </div>
  );
}
