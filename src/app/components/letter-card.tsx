import { useState } from "react";
import { Letter } from "../data/letters";
import { HeartIcon, HugIcon, StrengthIcon, LightIcon } from "./reaction-icons";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface LetterCardProps {
  letter: Letter;
  onReact: (letterId: string, reactionType: keyof Letter["reactions"]) => void;
  onSupport: (letterId: string, message: string) => void;
}

export function LetterCard({ letter, onReact, onSupport }: LetterCardProps) {
  const [showSupportInput, setShowSupportInput] = useState(false);
  const [supportMessage, setSupportMessage] = useState("");
  const [userReacted, setUserReacted] = useState<string | null>(null);
  const [userSupported, setUserSupported] = useState(false);

  const handleReact = (type: keyof Letter["reactions"]) => {
    if (!userReacted) {
      onReact(letter.id, type);
      setUserReacted(type);
    }
  };

  const handleSupport = () => {
    if (supportMessage.trim() && !userSupported) {
      onSupport(letter.id, supportMessage.trim());
      setSupportMessage("");
      setShowSupportInput(false);
      setUserSupported(true);
    }
  };

  const timeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    const intervals = {
      year: 31536000,
      month: 2592000,
      week: 604800,
      day: 86400,
      hour: 3600,
      minute: 60,
    };

    for (const [unit, secondsInUnit] of Object.entries(intervals)) {
      const interval = Math.floor(seconds / secondsInUnit);
      if (interval >= 1) {
        return `${interval} ${unit}${interval === 1 ? "" : "s"} ago`;
      }
    }
    return "just now";
  };

  return (
    <div className="letter-paper relative">
      <div className="flex items-start justify-between mb-6">
        <div className="flex gap-4 text-sm">
          <span className="text-gray-600">To age {letter.ageWritingTo}</span>
          <span className="text-gray-400">·</span>
          <span className="text-gray-500">{timeAgo(letter.createdAt)}</span>
        </div>
        <div className="flex gap-2">
          {letter.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs text-gray-600 border border-gray-300 px-2 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-8 whitespace-pre-wrap text-gray-900 leading-relaxed font-serif">
        {letter.content}
      </div>

      <div className="text-xs text-gray-500 mb-6">{timeAgo(letter.createdAt)}</div>

      <div className="flex items-center gap-6 pt-6 border-t border-gray-300">
        <button
          onClick={() => handleReact("heart")}
          disabled={userReacted !== null}
          className={`flex items-center gap-2 transition-colors ${
            userReacted === "heart"
              ? "text-gray-900"
              : userReacted
              ? "text-gray-300 cursor-not-allowed"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <HeartIcon className="w-5 h-5" />
          <span className="text-sm">{letter.reactions.heart}</span>
        </button>

        <button
          onClick={() => handleReact("hug")}
          disabled={userReacted !== null}
          className={`flex items-center gap-2 transition-colors ${
            userReacted === "hug"
              ? "text-gray-900"
              : userReacted
              ? "text-gray-300 cursor-not-allowed"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <HugIcon className="w-5 h-5" />
          <span className="text-sm">{letter.reactions.hug}</span>
        </button>

        <button
          onClick={() => handleReact("strength")}
          disabled={userReacted !== null}
          className={`flex items-center gap-2 transition-colors ${
            userReacted === "strength"
              ? "text-gray-900"
              : userReacted
              ? "text-gray-300 cursor-not-allowed"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <StrengthIcon className="w-5 h-5" />
          <span className="text-sm">{letter.reactions.strength}</span>
        </button>

        <button
          onClick={() => handleReact("light")}
          disabled={userReacted !== null}
          className={`flex items-center gap-2 transition-colors ${
            userReacted === "light"
              ? "text-gray-900"
              : userReacted
              ? "text-gray-300 cursor-not-allowed"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <LightIcon className="w-5 h-5" />
          <span className="text-sm">{letter.reactions.light}</span>
        </button>

        <button
          onClick={() => setShowSupportInput(!showSupportInput)}
          disabled={userSupported}
          className={`ml-auto text-sm ${
            userSupported
              ? "text-gray-300 cursor-not-allowed"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Leave a word
        </button>
      </div>

      {letter.supportMessages.length > 0 && (
        <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-gray-300">
          {letter.supportMessages.map((msg, idx) => (
            <span
              key={idx}
              className="text-sm text-gray-700 border border-gray-300 px-3 py-1"
            >
              "{msg}"
            </span>
          ))}
        </div>
      )}

      {showSupportInput && !userSupported && (
        <div className="flex gap-3 mt-6 pt-6 border-t border-gray-300">
          <Input
            value={supportMessage}
            onChange={(e) => setSupportMessage(e.target.value)}
            placeholder="One word of support..."
            maxLength={20}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSupport();
              }
            }}
            className="flex-1 border-gray-300 focus:border-gray-900 bg-transparent"
          />
          <Button
            onClick={handleSupport}
            disabled={!supportMessage.trim()}
            className="bg-gray-900 hover:bg-gray-800 text-white"
          >
            Send
          </Button>
        </div>
      )}
    </div>
  );
}