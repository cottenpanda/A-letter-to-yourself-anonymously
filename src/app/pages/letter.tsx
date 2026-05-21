import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { ArrowLeft } from "lucide-react";
import { TornPaper } from "../components/TornPaper";
import { useLetters } from "../context/LettersContext";
import { HeartIcon, HugIcon, StrengthIcon, LightIcon } from "../components/reaction-icons";

function timeAgo(date: Date) {
  const sec = Math.floor((Date.now() - date.getTime()) / 1000);
  if (sec < 3600) return `${Math.floor(sec / 60)}m ago`;
  if (sec < 86400) return `${Math.floor(sec / 3600)}h ago`;
  return `${Math.floor(sec / 86400)}d ago`;
}

export function LetterPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { letters, loading, reactToLetter } = useLetters();
  const letter = letters.find((l) => l.id === id);

  const [reactions, setReactions] = useState({ heart: 0, hug: 0, strength: 0, light: 0 });
  const [userReacted, setUserReacted] = useState<string | null>(null);

  useEffect(() => {
    if (letter) setReactions({ ...letter.reactions });
  }, [letter?.id]);

  // Update title
  useEffect(() => {
    if (letter) {
      const dir = letter.ageWritingTo < letter.currentAge ? "Past Me" : "Future Me";
      document.title = `Letter to ${dir} — Letters to Your Younger Self`;
    }
  }, [letter]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#F7F5F2" }}>
        <p className="text-xs uppercase tracking-[0.28em] text-gray-400 animate-pulse">Loading…</p>
      </div>
    );
  }

  if (!letter) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#F7F5F2" }}>
        <div className="text-center">
          <p
            className="text-gray-400 mb-6 italic"
            style={{ fontFamily: "'Fuzzy Bubbles', cursive", fontSize: "18px" }}
          >
            This letter got lost in the post.
          </p>
          <Link
            to="/mailroom"
            className="text-xs uppercase tracking-[0.2em] text-gray-900 border-2 border-gray-900 px-6 py-2.5 hover:bg-gray-900 hover:text-white transition-all"
          >
            Back to Mail Room
          </Link>
        </div>
      </div>
    );
  }

  const isToYoungerSelf = letter.ageWritingTo < letter.currentAge;

  const handleReact = async (type: keyof typeof reactions) => {
    if (userReacted) return;
    setReactions((prev) => ({ ...prev, [type]: prev[type] + 1 }));
    setUserReacted(type);
    await reactToLetter(letter.id, type, 1);
  };

  const reactionList = [
    { type: "heart" as const,    Icon: HeartIcon,    label: "Heart"    },
    { type: "hug" as const,      Icon: HugIcon,      label: "Hug"      },
    { type: "strength" as const, Icon: StrengthIcon, label: "Strength" },
    { type: "light" as const,    Icon: LightIcon,    label: "Light"    },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#F7F5F2" }}>
      {/* Header */}
      <header
        className="sticky top-0 z-10"
        style={{
          background: "rgba(247,245,242,0.55)",
          backdropFilter: "blur(24px) saturate(160%)",
          WebkitBackdropFilter: "blur(24px) saturate(160%)",
          borderBottom: "1px solid rgba(200,195,188,0.35)",
        }}
      >
        <div className="max-w-4xl mx-auto px-8 py-7 flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="text-xs uppercase tracking-[0.2em] text-gray-500 hover:text-gray-900 flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back
          </button>
          <Link
            to="/mailroom"
            className="text-xs uppercase tracking-[0.2em] text-gray-900 border-2 border-gray-900 px-6 py-2.5 hover:bg-gray-900 hover:text-white transition-all"
          >
            Write a Letter
          </Link>
        </div>
      </header>

      {/* Letter */}
      <div className="max-w-2xl mx-auto px-8 py-16">
        <TornPaper variant={isToYoungerSelf ? "vintage" : "modern"}>
          <div className="px-12 py-10">
            {/* Meta */}
            <div className="flex items-start justify-between mb-8 gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-gray-400 mb-1">
                  To {isToYoungerSelf ? "past me" : "future me"}
                </p>
                <p className="text-[10px] text-gray-400">
                  Age {letter.currentAge} → {letter.ageWritingTo} &nbsp;·&nbsp; {timeAgo(letter.createdAt)}
                </p>
              </div>
              <div className="flex gap-1.5 flex-shrink-0">
                {letter.tags.slice(0, 2).map((tag) => (
                  <Link
                    key={tag}
                    to={`/mailroom?tag=${tag}`}
                    className="text-[10px] text-gray-700 border border-gray-400/70 px-2 py-0.5 bg-white/30 hover:bg-white/60 transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>

            {/* Salutation */}
            <p
              className="text-lg text-gray-700 italic mb-5"
              style={{ fontFamily: "'Fuzzy Bubbles', cursive" }}
            >
              Dear {letter.ageWritingTo}-year-old me,
            </p>

            {/* Body */}
            <div
              className="text-gray-900 leading-[1.9] whitespace-pre-wrap mb-10"
              style={{ fontFamily: "'Fuzzy Bubbles', cursive", fontSize: "15px" }}
            >
              {letter.content}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-6 border-t border-gray-200/70">
              {letter.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/mailroom?tag=${tag}`}
                  className="text-[10px] text-gray-600 bg-gray-100/60 border border-gray-200 px-2.5 py-1 hover:bg-gray-200 transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </div>
        </TornPaper>

        {/* Reactions */}
        <div className="mt-12 flex items-center justify-center gap-6">
          {reactionList.map(({ type, Icon, label }) => (
            <button
              key={type}
              onClick={() => handleReact(type)}
              disabled={!!userReacted}
              className={`flex flex-col items-center gap-2 group transition-opacity ${userReacted && userReacted !== type ? "opacity-40" : ""}`}
            >
              <div
                className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${
                  userReacted === type
                    ? "bg-gray-900 border-gray-900 scale-110"
                    : "bg-white border-gray-200 group-hover:border-gray-500 group-hover:scale-105"
                }`}
              >
                <Icon
                  className="w-5 h-5"
                  style={{ color: userReacted === type ? "white" : undefined }}
                />
              </div>
              <span className="text-[10px] text-gray-400 uppercase tracking-wide">
                {reactions[type] > 0 ? reactions[type] : label}
              </span>
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center space-y-4">
          <p className="text-xs uppercase tracking-[0.24em] text-gray-400">
            Now it&apos;s your turn
          </p>
          <Link
            to="/"
            className="inline-block text-xs uppercase tracking-[0.2em] text-gray-900 border-2 border-gray-900 px-6 py-2.5 hover:bg-gray-900 hover:text-white transition-all"
          >
            Write a Letter
          </Link>
        </div>
      </div>
    </div>
  );
}
