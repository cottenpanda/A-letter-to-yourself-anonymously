import { Link } from "react-router";
import { motion } from "motion/react";

export function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center"
      style={{ background: "#FFFFFF" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        {/* Torn paper scrap */}
        <div
          className="mx-auto mb-10 w-64 flex items-center justify-center"
          style={{
            background: "#FDFAF6",
            padding: "40px 32px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
            clipPath:
              "polygon(0% 6%, 3% 0%, 8% 4%, 14% 1%, 20% 5%, 26% 0%, 31% 3%, 38% 0%, 44% 4%, 50% 1%, 56% 5%, 62% 0%, 68% 3%, 74% 0%, 80% 4%, 86% 1%, 92% 5%, 97% 0%, 100% 4%, 100% 93%, 97% 100%, 91% 97%, 85% 100%, 79% 96%, 73% 100%, 67% 97%, 61% 100%, 55% 96%, 49% 100%, 43% 97%, 37% 100%, 31% 96%, 25% 100%, 19% 97%, 13% 100%, 7% 96%, 1% 100%, 0% 94%)",
          }}
        >
          <div>
            <p
              style={{ fontFamily: "'Fuzzy Bubbles', cursive", fontSize: "52px", lineHeight: 1 }}
              className="text-gray-300 mb-3"
            >
              :(
            </p>
            <p
              style={{ fontFamily: "'Fuzzy Bubbles', cursive" }}
              className="text-sm text-gray-500 italic leading-relaxed"
            >
              This letter got<br />lost in the post.
            </p>
          </div>
        </div>

        <p className="text-[10px] uppercase tracking-[0.28em] text-gray-400 mb-8">
          Page not found
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
          <Link
            to="/"
            className="text-xs uppercase tracking-[0.2em] text-gray-900 border-2 border-gray-900 px-6 py-2.5 hover:bg-gray-900 hover:text-white transition-all"
          >
            Back to Mailbox
          </Link>
          <Link
            to="/mailroom"
            className="text-xs uppercase tracking-[0.2em] text-gray-500 hover:text-gray-900 transition-colors"
          >
            Browse Letters →
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
