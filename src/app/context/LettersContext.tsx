import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { Letter } from "../data/letters";
import { projectId, publicAnonKey } from "/utils/supabase/info";

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-8205dce3`;
const HEADERS = { "Content-Type": "application/json", Authorization: `Bearer ${publicAnonKey}` };

// ── Device ID (anonymous ownership) ───────────────────────────────────────────
function getOrCreateDeviceId(): string {
  const key = "yl-device-id";
  let id = localStorage.getItem(key);
  if (!id) {
    id = `dev-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    localStorage.setItem(key, id);
  }
  return id;
}

// ── Parse letter — convert createdAt string → Date ────────────────────────────
function parseLetter(raw: any): Letter {
  return { ...raw, createdAt: new Date(raw.createdAt) };
}

interface LettersContextValue {
  letters: Letter[];
  loading: boolean;
  newLetterId: string | null;
  myLetterIds: string[];
  addLetter: (params: {
    content: string;
    ageWritingTo: number;
    letterType: "younger" | "future";
  }) => Promise<string>;
  reactToLetter: (id: string, reaction: string, delta: number) => Promise<void>;
  addSupportMessage: (id: string, message: string) => Promise<void>;
  refreshLetters: () => Promise<void>;
}

const LettersContext = createContext<LettersContextValue | null>(null);

export function LettersProvider({ children }: { children: ReactNode }) {
  const [letters, setLetters] = useState<Letter[]>([]);
  const [loading, setLoading] = useState(true);
  const [newLetterId, setNewLetterId] = useState<string | null>(null);
  const [myLetterIds, setMyLetterIds] = useState<string[]>(() => {
    // Initialise synchronously from localStorage so the UI doesn't flash
    try {
      const stored = localStorage.getItem("yl-my-letters");
      return stored ? JSON.parse(stored) : [];
    } catch { return []; }
  });

  // ── Fetch all letters from server ──────────────────────────────────────────
  const fetchLetters = useCallback(async () => {
    try {
      const res = await fetch(`${BASE_URL}/letters`, { headers: HEADERS });
      const data = await res.json();
      if (data.letters) {
        setLetters(data.letters.map(parseLetter));
      } else {
        console.log("fetchLetters error:", data.error);
      }
    } catch (err) {
      console.log("Failed to fetch letters:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Fetch server-side device ownership (reconcile with localStorage) ───────
  const fetchMyLetterIds = useCallback(async () => {
    try {
      const deviceId = getOrCreateDeviceId();
      const res = await fetch(`${BASE_URL}/letters/mine/${deviceId}`, { headers: HEADERS });
      const data = await res.json();
      if (data.letterIds) {
        setMyLetterIds(data.letterIds);
        localStorage.setItem("yl-my-letters", JSON.stringify(data.letterIds));
      }
    } catch (err) {
      console.log("Failed to fetch my letter IDs:", err);
    }
  }, []);

  useEffect(() => {
    fetchLetters();
    fetchMyLetterIds();
  }, [fetchLetters, fetchMyLetterIds]);

  // ── Create a new letter ────────────────────────────────────────────────────
  const addLetter = useCallback(async ({
    content,
    ageWritingTo,
    letterType,
  }: {
    content: string;
    ageWritingTo: number;
    letterType: "younger" | "future";
  }): Promise<string> => {
    const deviceId = getOrCreateDeviceId();
    try {
      const res = await fetch(`${BASE_URL}/letters`, {
        method: "POST",
        headers: HEADERS,
        body: JSON.stringify({ content, ageWritingTo, letterType, deviceId }),
      });
      const data = await res.json();
      if (!res.ok || !data.letter) {
        console.log("addLetter error:", data.error);
        throw new Error(data.error || "Failed to create letter");
      }
      const newLetter = parseLetter(data.letter);
      setLetters((prev) => [newLetter, ...prev]);
      setNewLetterId(newLetter.id);

      // Track locally
      const updatedIds = [newLetter.id, ...myLetterIds];
      setMyLetterIds(updatedIds);
      localStorage.setItem("yl-my-letters", JSON.stringify(updatedIds));

      return newLetter.id;
    } catch (err) {
      console.log("addLetter failed:", err);
      throw err;
    }
  }, [myLetterIds]);

  // ── React to a letter ──────────────────────────────────────────────────────
  const reactToLetter = useCallback(async (id: string, reaction: string, delta: number) => {
    try {
      const res = await fetch(`${BASE_URL}/letters/${id}/react`, {
        method: "POST",
        headers: HEADERS,
        body: JSON.stringify({ reaction, delta }),
      });
      const data = await res.json();
      if (!res.ok) { console.log("reactToLetter error:", data.error); return; }
      // Patch the letter in state with server-confirmed counts
      setLetters((prev) =>
        prev.map((l) => l.id === id ? { ...l, reactions: data.reactions } : l)
      );
    } catch (err) {
      console.log("reactToLetter failed:", err);
    }
  }, []);

  // ── Add support message ────────────────────────────────────────────────────
  const addSupportMessage = useCallback(async (id: string, message: string) => {
    try {
      const res = await fetch(`${BASE_URL}/letters/${id}/support`, {
        method: "POST",
        headers: HEADERS,
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      if (!res.ok) { console.log("addSupportMessage error:", data.error); return; }
      setLetters((prev) =>
        prev.map((l) => l.id === id ? { ...l, supportMessages: data.supportMessages } : l)
      );
    } catch (err) {
      console.log("addSupportMessage failed:", err);
    }
  }, []);

  return (
    <LettersContext.Provider value={{
      letters,
      loading,
      newLetterId,
      myLetterIds,
      addLetter,
      reactToLetter,
      addSupportMessage,
      refreshLetters: fetchLetters,
    }}>
      {children}
    </LettersContext.Provider>
  );
}

export function useLetters() {
  const ctx = useContext(LettersContext);
  if (!ctx) throw new Error("useLetters must be used within LettersProvider");
  return ctx;
}
