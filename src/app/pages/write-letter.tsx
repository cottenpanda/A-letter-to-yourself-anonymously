import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { Input } from "../components/ui/input";
import { AVAILABLE_TAGS } from "../data/letters";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";

export function WriteLetter() {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [ageWritingTo, setAgeWritingTo] = useState<string>("");
  const [content, setContent] = useState("");

  // Auto-generate tags based on content
  const generateTags = (text: string): string[] => {
    const tags: string[] = [];
    const lowerText = text.toLowerCase();
    
    // Simple keyword matching for tags
    if (lowerText.includes("heart") || lowerText.includes("love") || lowerText.includes("relationship")) {
      tags.push("heartbreak");
    }
    if (lowerText.includes("job") || lowerText.includes("career") || lowerText.includes("work")) {
      tags.push("careeradvice");
    }
    if (lowerText.includes("family") || lowerText.includes("mom") || lowerText.includes("dad") || lowerText.includes("parent")) {
      tags.push("family");
    }
    if (lowerText.includes("yourself") || lowerText.includes("self")) {
      tags.push("selflove");
    }
    if (lowerText.includes("graduate") || lowerText.includes("graduation") || lowerText.includes("school")) {
      tags.push("graduation");
    }
    
    // Always add growth as a general tag if we don't have enough
    if (tags.length === 0) {
      tags.push("growth", "reflection");
    } else if (tags.length < 3) {
      tags.push("growth");
    }
    
    return tags.slice(0, 5);
  };

  const handleContinue = () => {
    const age = parseInt(ageWritingTo);
    if (!ageWritingTo || age < 1 || age > 100) {
      toast.error("Please enter a valid age");
      return;
    }
    setStep(2);
  };

  const handleSubmit = () => {
    if (!content.trim()) {
      toast.error("Please write your letter");
      return;
    }

    // Auto-generate tags
    const tags = generateTags(content);

    toast.success("Your letter has been shared anonymously");

    setTimeout(() => {
      navigate("/browse");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-8 flex items-center gap-4">
          <Link to="/" className="text-gray-500 hover:text-gray-900">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-medium text-gray-900">Write a letter</h1>
            <p className="text-gray-600 mt-1">
              {step === 1
                ? "To the version of you that needed to hear this"
                : `To your ${ageWritingTo} year old self`}
            </p>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {step === 1 ? (
          // Step 1: Ask for age
          <div className="max-w-xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-medium text-gray-900">
                What age are you writing to?
              </h2>
              <p className="text-gray-600">
                Think back to a moment when you needed guidance, comfort, or just someone who
                understood.
              </p>
            </div>

            <div className="space-y-4">
              <Input
                type="number"
                value={ageWritingTo}
                onChange={(e) => setAgeWritingTo(e.target.value)}
                placeholder="Enter an age"
                className="text-center text-2xl h-16 border-gray-200 focus:border-gray-900"
                min="1"
                max="100"
                autoFocus
              />
              <Button
                onClick={handleContinue}
                disabled={!ageWritingTo}
                className="w-full h-12 text-base bg-gray-900 hover:bg-gray-800 text-white"
              >
                Continue
              </Button>
            </div>
          </div>
        ) : (
          // Step 2: Write letter
          <div className="max-w-4xl mx-auto">
            <div className="letter-paper-write mb-8">
              <div className="mb-6">
                <div className="text-gray-600 font-serif text-lg mb-6">
                  Dear {ageWritingTo} year old me,
                </div>
                <Textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Start writing..."
                  className="min-h-[400px] text-base leading-relaxed resize-none border-0 focus:ring-0 bg-transparent font-serif text-gray-900 p-0"
                  maxLength={2000}
                  autoFocus
                />
              </div>
              <div className="text-right text-sm text-gray-500 border-t border-gray-300 pt-4">
                {content.length} / 2000 characters
              </div>
            </div>

            {/* Submit */}
            <div className="flex gap-4">
              <Button
                variant="outline"
                onClick={() => setStep(1)}
                className="px-8 py-6 text-base border-gray-200 hover:border-gray-900"
              >
                Back
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={!content.trim()}
                className="flex-1 px-8 py-6 text-base bg-gray-900 hover:bg-gray-800 text-white"
              >
                Share anonymously
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}