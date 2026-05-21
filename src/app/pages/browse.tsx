import { useState, useMemo } from "react";
import { Link } from "react-router";
import { MOCK_LETTERS, AVAILABLE_TAGS, Letter } from "../data/letters";
import { LetterCard } from "../components/letter-card";
import { ArrowLeft } from "lucide-react";

type FilterType = "age" | "topic";

export function Browse() {
  const [letters, setLetters] = useState<Letter[]>(MOCK_LETTERS);
  const [filterType, setFilterType] = useState<FilterType>("topic");
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

  // Get unique ages
  const availableAges = useMemo(() => {
    const ages = [...new Set(letters.map((l) => l.ageWritingTo))].sort((a, b) => a - b);
    return ages;
  }, [letters]);

  const filteredLetters = useMemo(() => {
    if (!selectedFilter) return letters;

    if (filterType === "age") {
      return letters.filter((letter) => letter.ageWritingTo === parseInt(selectedFilter));
    } else {
      return letters.filter((letter) => letter.tags.includes(selectedFilter));
    }
  }, [letters, filterType, selectedFilter]);

  const handleReact = (letterId: string, reactionType: keyof Letter["reactions"]) => {
    setLetters((prev) =>
      prev.map((letter) =>
        letter.id === letterId
          ? {
              ...letter,
              reactions: {
                ...letter.reactions,
                [reactionType]: letter.reactions[reactionType] + 1,
              },
            }
          : letter
      )
    );
  };

  const handleSupport = (letterId: string, message: string) => {
    setLetters((prev) =>
      prev.map((letter) =>
        letter.id === letterId
          ? {
              ...letter,
              supportMessages: [...letter.supportMessages, message],
            }
          : letter
      )
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-8 flex items-center gap-4">
          <Link to="/" className="text-gray-500 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-medium text-gray-900">Browse letters</h1>
            <p className="text-gray-600 mt-1">
              {filteredLetters.length} {filteredLetters.length === 1 ? "letter" : "letters"}
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-[280px_1fr] gap-12">
          {/* Sidebar Filters */}
          <aside className="space-y-8">
            {/* Filter Type Selector */}
            <div>
              <div className="text-sm uppercase tracking-wider text-gray-500 mb-4">
                Browse by
              </div>
              <div className="space-y-2">
                <button
                  onClick={() => {
                    setFilterType("topic");
                    setSelectedFilter(null);
                  }}
                  className={`w-full text-left px-4 py-3 border transition-colors ${
                    filterType === "topic"
                      ? "border-gray-900 bg-gray-50"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <div className="font-medium text-gray-900">Topic</div>
                  <div className="text-sm text-gray-600">Filter by theme</div>
                </button>
                <button
                  onClick={() => {
                    setFilterType("age");
                    setSelectedFilter(null);
                  }}
                  className={`w-full text-left px-4 py-3 border transition-colors ${
                    filterType === "age"
                      ? "border-gray-900 bg-gray-50"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  <div className="font-medium text-gray-900">Age</div>
                  <div className="text-sm text-gray-600">Filter by age range</div>
                </button>
              </div>
            </div>

            {/* Filter Options */}
            <div>
              <div className="text-sm uppercase tracking-wider text-gray-500 mb-4">
                {filterType === "topic" ? "Topics" : "Ages"}
              </div>
              <div className="space-y-1">
                <button
                  onClick={() => setSelectedFilter(null)}
                  className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                    selectedFilter === null
                      ? "bg-gray-900 text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  All
                </button>
                {filterType === "topic"
                  ? AVAILABLE_TAGS.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setSelectedFilter(tag)}
                        className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                          selectedFilter === tag
                            ? "bg-gray-900 text-white"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        {tag}
                      </button>
                    ))
                  : availableAges.map((age) => (
                      <button
                        key={age}
                        onClick={() => setSelectedFilter(age.toString())}
                        className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                          selectedFilter === age.toString()
                            ? "bg-gray-900 text-white"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                      >
                        Age {age}
                      </button>
                    ))}
              </div>
            </div>
          </aside>

          {/* Letters Grid */}
          <main className="space-y-6">
            {filteredLetters.length === 0 ? (
              <div className="text-center py-24 border border-gray-200">
                <p className="text-gray-500">No letters found with this filter.</p>
              </div>
            ) : (
              filteredLetters.map((letter) => (
                <LetterCard
                  key={letter.id}
                  letter={letter}
                  onReact={handleReact}
                  onSupport={handleSupport}
                />
              ))
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
