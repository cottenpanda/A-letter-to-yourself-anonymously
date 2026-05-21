import { useState, useMemo } from "react";
import { useNavigate } from "react-router";
import { motion } from "motion/react";
import { Letter } from "../data/letters";

interface TimelineViewProps {
  letters: Letter[];
  onTagClick: (tag: string) => void;
}

// ─── Shared envelope card ──────────────────────────────────────────────────────

function TimelineCard({
  age,
  isToYoungerSelf,
  letterCount,
  isExpanded,
  isCurrentAge,
  letters,
  onToggle,
  onLetterClick,
}: {
  age: number;
  isToYoungerSelf: boolean;
  letterCount: number;
  isExpanded: boolean;
  isCurrentAge: boolean;
  letters: Letter[];
  onToggle: () => void;
  onLetterClick: (id: string) => void;
}) {
  if (isCurrentAge) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full rounded-lg shadow-lg border-2 p-8 bg-white"
        style={{ borderColor: "#6B7280" }}
      >
        <div className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-2">Present</div>
        <h3 className="text-2xl font-semibold text-gray-900 mb-1">You Are Here</h3>
        <p className="text-sm text-gray-600">
          {letterCount} {letterCount === 1 ? "letter" : "letters"} at this age
        </p>
      </motion.div>
    );
  }

  if (isToYoungerSelf) {
    // ── Vintage airmail envelope (Past Me) ──────────────────────────────────
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="w-full cursor-pointer"
        onClick={onToggle}
      >
        {/* Outer envelope shell */}
        <div
          className="relative rounded overflow-hidden"
          style={{
            background: "#E8D5BD",
            boxShadow: "0 2px 12px rgba(0,0,0,0.09)",
          }}
        >
          {/* Airmail stripe border */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `
                repeating-linear-gradient(45deg, #FF9E8F 0px, #FF9E8F 8px, #6FBBBE 8px, #6FBBBE 16px, #FF9E8F 16px, #FF9E8F 24px, #6FBBBE 24px, #6FBBBE 32px) 0 0 / 100% 10px no-repeat,
                repeating-linear-gradient(45deg, #FF9E8F 0px, #FF9E8F 8px, #6FBBBE 8px, #6FBBBE 16px, #FF9E8F 16px, #FF9E8F 24px, #6FBBBE 24px, #6FBBBE 32px) 0 100% / 100% 10px no-repeat,
                repeating-linear-gradient(135deg, #FF9E8F 0px, #FF9E8F 8px, #6FBBBE 8px, #6FBBBE 16px, #FF9E8F 16px, #FF9E8F 24px, #6FBBBE 24px, #6FBBBE 32px) 0 0 / 10px 100% no-repeat,
                repeating-linear-gradient(135deg, #FF9E8F 0px, #FF9E8F 8px, #6FBBBE 8px, #6FBBBE 16px, #FF9E8F 16px, #FF9E8F 24px, #6FBBBE 24px, #6FBBBE 32px) 100% 0 / 10px 100% no-repeat
              `,
            }}
          />

          {/* Inner paper */}
          <div
            className="absolute pointer-events-none"
            style={{ inset: "10px", background: "#F5EFE7", borderRadius: "2px" }}
          />

          {/* Content */}
          <div className="relative z-10 p-5" style={{ paddingTop: "14px" }}>
            {/* Top row: address lines + postmark */}
            <div className="flex justify-between items-start mb-4">
              <div className="space-y-1.5 mt-1">
                <div className="rounded-full" style={{ width: "48px", height: "1.5px", background: "rgba(139,115,85,0.3)" }} />
                <div className="rounded-full" style={{ width: "56px", height: "1.5px", background: "rgba(139,115,85,0.3)" }} />
                <div className="rounded-full" style={{ width: "44px", height: "1.5px", background: "rgba(139,115,85,0.3)" }} />
              </div>
              <div className="relative flex-shrink-0" style={{ width: "44px", height: "44px" }}>
                <div className="absolute inset-0 rounded-full" style={{ border: "2px solid rgba(139,115,85,0.25)" }} />
                <div className="absolute rounded-full" style={{ top: "8px", left: "8px", right: "8px", bottom: "8px", border: "1.5px solid rgba(139,115,85,0.25)" }} />
              </div>
            </div>

            {/* Label + age */}
            <div className="text-[10px] uppercase tracking-[0.2em] font-semibold mb-1.5" style={{ color: "#C85A54" }}>
              To Past Me
            </div>
            <p className="text-[8px] uppercase tracking-[0.18em] text-gray-500 mb-0.5">TO</p>
            <h3 className="text-sm font-semibold text-gray-900 mb-0.5">{age}-year-old me</h3>
            <p className="text-xs text-gray-500 mb-3">
              {letterCount} {letterCount === 1 ? "letter" : "letters"}
            </p>

            {/* Preview */}
            {!isExpanded && letters.length > 0 && (
              <p
                className="text-xs line-clamp-2 mb-3"
                style={{ color: "#8B7355", fontFamily: "'Fuzzy Bubbles', cursive" }}
              >
                {letters[0].content.slice(0, 100)}...
              </p>
            )}

            {/* Tags */}
            <div className="flex flex-wrap gap-1 mb-3">
              {letters[0]?.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-[9px] px-1.5 py-0.5"
                  style={{
                    background: "rgba(200,90,84,0.12)",
                    color: "#C85A54",
                    border: "1px solid rgba(200,90,84,0.2)",
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Expanded letters */}
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-1 space-y-2"
              >
                {letters.map((letter) => (
                  <div
                    key={letter.id}
                    onClick={(e) => { e.stopPropagation(); onLetterClick(letter.id); }}
                    className="p-3 rounded cursor-pointer hover:shadow-md transition-all"
                    style={{
                      background: "#F0E8DC",
                      border: "1px solid rgba(139,115,85,0.2)",
                    }}
                  >
                    <p
                      className="text-xs line-clamp-3 mb-2"
                      style={{ color: "#8B7355", fontFamily: "'Fuzzy Bubbles', cursive" }}
                    >
                      {letter.content.slice(0, 150)}...
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {letter.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-[9px] px-1.5 py-0.5"
                          style={{ background: "rgba(200,90,84,0.12)", color: "#C85A54" }}
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            <div className="text-[10px] text-gray-400 mt-2">
              {isExpanded ? "Click to collapse" : "Click to open"}
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  // ── Clean modern envelope (Future Me) ────────────────────────────────────
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="w-full cursor-pointer"
      onClick={onToggle}
    >
      <div
        className="rounded overflow-hidden"
        style={{
          background: "#FFFFFF",
          border: "1px solid rgba(0,0,0,0.08)",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        }}
      >
        {/* Gray top bar accent */}
        <div style={{ height: "4px", background: "linear-gradient(90deg, #9CA3AF 0%, #D1D5DB 100%)" }} />

        <div className="p-5">
          {/* Top row: circle icon */}
          <div className="flex justify-end mb-4">
            <div
              className="relative flex-shrink-0"
              style={{
                width: "40px",
                height: "40px",
                border: "2px solid rgba(107,114,128,0.18)",
                borderRadius: "50%",
              }}
            >
              <div
                className="absolute"
                style={{
                  top: "50%", left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: "11px", height: "11px",
                  background: "rgba(107,114,128,0.22)",
                  borderRadius: "50%",
                }}
              />
            </div>
          </div>

          {/* Label + age */}
          <div className="text-[10px] uppercase tracking-[0.2em] font-semibold mb-1.5 text-gray-400">
            To Future Me
          </div>
          <p className="text-[8px] uppercase tracking-[0.25em] text-gray-400 mb-0.5">TO</p>
          <h3 className="text-sm font-semibold text-gray-900 mb-0.5">{age}-year-old me</h3>
          <p className="text-xs text-gray-500 mb-3">
            {letterCount} {letterCount === 1 ? "letter" : "letters"}
          </p>

          {/* Preview */}
          {!isExpanded && letters.length > 0 && (
            <p
              className="text-xs line-clamp-2 mb-3"
              style={{ color: "#6B7280", fontFamily: "'Fuzzy Bubbles', cursive" }}
            >
              {letters[0].content.slice(0, 100)}...
            </p>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {letters[0]?.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[9px] px-1.5 py-0.5"
                style={{
                  background: "rgba(107,114,128,0.1)",
                  color: "#6B7280",
                  border: "1px solid rgba(107,114,128,0.2)",
                }}
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Expanded letters */}
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-1 space-y-2"
            >
              {letters.map((letter) => (
                <div
                  key={letter.id}
                  onClick={(e) => { e.stopPropagation(); onLetterClick(letter.id); }}
                  className="p-3 rounded cursor-pointer hover:shadow-md transition-all"
                  style={{
                    background: "#FAFBFC",
                    border: "1px solid rgba(0,0,0,0.08)",
                  }}
                >
                  <p
                    className="text-xs line-clamp-3 mb-2"
                    style={{ color: "#4B5563", fontFamily: "'Fuzzy Bubbles', cursive" }}
                  >
                    {letter.content.slice(0, 150)}...
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {letter.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] px-1.5 py-0.5"
                        style={{ background: "rgba(107,114,128,0.1)", color: "#6B7280" }}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          <div className="text-[10px] text-gray-400 mt-2">
            {isExpanded ? "Click to collapse" : "Click to open"}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Timeline view ─────────────────────────────────────────────────────────────

export function TimelineView({ letters, onTagClick }: TimelineViewProps) {
  const navigate = useNavigate();
  const [expandedAge, setExpandedAge] = useState<number | null>(null);

  const lettersByAge = useMemo(() => {
    const grouped = new Map<number, Letter[]>();
    letters.forEach((letter) => {
      const age = letter.ageWritingTo;
      if (!grouped.has(age)) grouped.set(age, []);
      grouped.get(age)!.push(letter);
    });
    return grouped;
  }, [letters]);

  const ages = useMemo(() => {
    return Array.from(lettersByAge.keys()).sort((a, b) => a - b);
  }, [lettersByAge]);

  const userAge = 28;

  const handleLetterClick = (letterId: string) => navigate(`/letter/${letterId}`);
  const handleAgeClick = (age: number) => setExpandedAge(expandedAge === age ? null : age);

  return (
    <div className="relative w-full py-20 overflow-y-auto" style={{ background: "#F7F5F2", minHeight: "100vh" }}>
      <div className="max-w-5xl mx-auto px-8 relative">
        {/* Vertical timeline line */}
        <div
          className="absolute top-0 bottom-0"
          style={{
            left: "50%",
            width: "2px",
            background: "rgba(0, 0, 0, 0.1)",
            transform: "translateX(-1px)",
          }}
        />

        <div className="space-y-16">
          {ages.map((age, index) => {
            const isLeft = index % 2 === 0;
            const isToYoungerSelf = age < userAge;
            const letterCount = lettersByAge.get(age)!.length;
            const isExpanded = expandedAge === age;
            const isCurrentAge = age === userAge;
            const ageLetters = lettersByAge.get(age)!;

            return (
              <motion.div
                key={age}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline dot */}
                <div
                  className="absolute z-10"
                  style={{
                    left: "50%",
                    top: isCurrentAge ? "50px" : "36px",
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  {isCurrentAge ? (
                    <div className="relative">
                      <motion.div
                        className="absolute inset-0 rounded-full"
                        style={{
                          border: "2px solid rgba(107, 114, 128, 0.3)",
                          width: "32px",
                          height: "32px",
                          left: "-4px",
                          top: "-4px",
                        }}
                        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                      />
                      <div
                        className="rounded-full border-2 border-white"
                        style={{
                          width: "24px",
                          height: "24px",
                          background: "linear-gradient(135deg, #6B7280 0%, #4B5563 100%)",
                          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
                        }}
                      />
                    </div>
                  ) : (
                    <button
                      onClick={() => handleAgeClick(age)}
                      className="rounded-full border-2 border-white cursor-pointer hover:scale-110 transition-transform"
                      style={{
                        width: "16px",
                        height: "16px",
                        background: isToYoungerSelf ? "#C85A54" : "#6B7280",
                        boxShadow: `0 2px 8px ${isToYoungerSelf ? "rgba(200, 90, 84, 0.3)" : "rgba(107, 114, 128, 0.3)"}`,
                      }}
                    />
                  )}
                </div>

                {/* Content container — strict 50/50 split at the timeline */}
                <div className="flex items-start">
                  {/* LEFT COLUMN: 50% */}
                  <div className="w-1/2 flex justify-end pr-8">
                    {isLeft ? (
                      <TimelineCard
                        age={age}
                        isToYoungerSelf={isToYoungerSelf}
                        letterCount={letterCount}
                        isExpanded={isExpanded}
                        isCurrentAge={isCurrentAge}
                        letters={ageLetters}
                        onToggle={() => handleAgeClick(age)}
                        onLetterClick={handleLetterClick}
                      />
                    ) : (
                      /* Age label on left (opposite side from right card) */
                      <div className="text-right pr-2" style={{ paddingTop: isCurrentAge ? "50px" : "24px" }}>
                        <div className="text-[10px] uppercase tracking-[0.15em] text-gray-400 mb-0.5">Age</div>
                        <div className="text-3xl font-bold text-gray-900 leading-none">{age}</div>
                        {isCurrentAge && (
                          <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mt-1">Now</div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* RIGHT COLUMN: 50% */}
                  <div className="w-1/2 pl-8">
                    {!isLeft ? (
                      <TimelineCard
                        age={age}
                        isToYoungerSelf={isToYoungerSelf}
                        letterCount={letterCount}
                        isExpanded={isExpanded}
                        isCurrentAge={isCurrentAge}
                        letters={ageLetters}
                        onToggle={() => handleAgeClick(age)}
                        onLetterClick={handleLetterClick}
                      />
                    ) : (
                      /* Age label on right (opposite side from left card) */
                      <div className="text-left pl-2" style={{ paddingTop: isCurrentAge ? "50px" : "24px" }}>
                        <div className="text-[10px] uppercase tracking-[0.15em] text-gray-400 mb-0.5">Age</div>
                        <div className="text-3xl font-bold text-gray-900 leading-none">{age}</div>
                        {isCurrentAge && (
                          <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500 mt-1">Now</div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}