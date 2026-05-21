import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

app.use("*", logger(console.log));
app.use("/*", cors({
  origin: "*",
  allowHeaders: ["Content-Type", "Authorization"],
  allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  exposeHeaders: ["Content-Length"],
  maxAge: 600,
}));

// ── Auto-tag generator ─────────────────────────────────────────────────────────
const TAG_KEYWORDS: Record<string, string[]> = {
  heartbreak:    ["heartbreak", "heart break", "breakup", "broke up", "relationship"],
  careeradvice:  ["career", "job", "work", "company", "office", "freelance", "profession"],
  family:        ["mom", "dad", "mother", "father", "family", "sister", "brother", "parent"],
  selflove:      ["self-love", "self love", "yourself", "love yourself", "accept yourself"],
  graduation:    ["graduation", "graduate", "diploma", "cap and gown", "college", "university"],
  growth:        ["grow", "growth", "better", "improve", "learn", "lesson", "change"],
  decisions:     ["decision", "decide", "choose", "choice", "pivot"],
  loss:          ["loss", "grief", "died", "death", "passed away", "gone"],
  regrets:       ["regret", "wish i had", "should have", "if only", "mistake"],
  confidence:    ["confidence", "confident", "believe in yourself", "trust yourself"],
  bullying:      ["bully", "bullied", "bullying", "mock", "tease"],
  strength:      ["strong", "strength", "resilient", "resilience"],
  hope:          ["hope", "hopeful", "better days", "it gets better", "light"],
  mentalhealth:  ["mental health", "anxiety", "depression", "therapy", "darkness", "struggle"],
  survival:      ["survive", "survival", "made it", "still here", "hold on"],
  friendship:    ["friend", "friendship", "best friend"],
  lettinggo:     ["let go", "letting go", "move on", "moving on", "release"],
  comparison:    ["compare", "comparison", "behind", "timeline", "everyone else"],
  courage:       ["courage", "brave", "bravery", "fear", "terrified", "scared", "leap"],
  future:        ["future", "someday", "one day", "ahead", "tomorrow"],
  adventure:     ["travel", "adventure", "explore", "journey", "world"],
  dreams:        ["dream", "dreams", "goals", "aspiration", "ambition"],
  newbeginnings: ["new beginning", "fresh start", "start over", "chapter"],
  love:          ["love", "loved", "loving"],
  home:          ["home", "house", "roots", "home"],
  boundaries:    ["boundary", "boundaries", "people pleasing", "giving", "selfish"],
  burnout:       ["burnout", "burn out", "exhausted", "rest", "sabbatical", "productivity"],
  wonder:        ["wonder", "curious", "i wonder"],
  vulnerability: ["vulnerable", "vulnerability", "fall apart", "let someone in"],
  healing:       ["heal", "healing", "body", "grace", "body image"],
  nostalgia:     ["miss", "nostalgia", "remember", "used to", "city"],
  presence:      ["pay attention", "right now", "present", "happening", "notice"],
  contentment:   ["enough", "content", "contentment", "still", "quiet"],
};

function autoGenerateTags(content: string): string[] {
  const lower = content.toLowerCase();
  const matched: string[] = [];
  for (const [tag, words] of Object.entries(TAG_KEYWORDS)) {
    if (words.some((w) => lower.includes(w))) matched.push(tag);
    if (matched.length >= 3) break;
  }
  return matched.length > 0 ? matched : ["growth"];
}

// ── Seed data (23 letters) ─────────────────────────────────────────────────────
const SEED_LETTERS = [
  { id: "1",  content: "That heartbreak you're going through right now? It won't define you. In fact, it's going to teach you more about yourself than any relationship ever could. You'll learn that being alone doesn't mean being lonely. You'll discover hobbies you never knew you loved, friendships that run deeper than romance, and most importantly - you'll learn to love yourself first.\n\nThe pain is real, but so is your strength. Trust me, there's someone amazing waiting for you down the road. But first, you need to become the person you're meant to be.", ageWritingTo: 19, currentAge: 28, tags: ["heartbreak", "selflove", "growth"],       reactions: { heart: 234, hug: 189, strength: 156, light: 98  }, supportMessages: ["Same.", "Thank you.", "Needed this."],        createdAt: "2026-03-01T10:30:00.000Z" },
  { id: "2",  content: "Stop trying to have it all figured out by 25. Career paths aren't linear, and that's okay. You're going to change jobs three times in the next five years, and each 'failure' is actually redirecting you toward your real passion.\n\nThat corporate job that looks so impressive? You'll hate it. The freelance gig that terrifies you? That's where you'll thrive. Trust your gut, not your LinkedIn feed.\n\nP.S. - Start the side project now. You'll thank me later.", ageWritingTo: 22, currentAge: 30, tags: ["careeradvice", "growth", "decisions"],   reactions: { heart: 312, hug: 87,  strength: 267, light: 145 }, supportMessages: ["Exactly.", "This hits.", "Same."],             createdAt: "2026-02-29T14:15:00.000Z" },
  { id: "3",  content: "I know you think Mom doesn't understand you. I know you roll your eyes when she calls. But one day - sooner than you think - you'll wish you could hear her voice one more time.\n\nCall her. Ask her about her day. Tell her you love her. Those eye rolls and silent treatments? You'll regret every single one.\n\nFamily isn't perfect, but they're yours. And time is shorter than we ever imagine.", ageWritingTo: 16, currentAge: 35, tags: ["family", "loss", "regrets"],           reactions: { heart: 567, hug: 423, strength: 234, light: 189 }, supportMessages: ["Crying.", "Same.", "Thanks for this."],        createdAt: "2026-02-28T09:45:00.000Z" },
  { id: "4",  content: "You are not too much. You are not too loud, too emotional, too sensitive, or too anything. The right people will love you BECAUSE of these things, not despite them.\n\nStop shrinking yourself to fit into spaces that weren't made for you. Stop apologizing for taking up space. Stop dimming your light so others feel comfortable.\n\nYou are exactly who you're supposed to be. Own it.", ageWritingTo: 21, currentAge: 27, tags: ["selflove", "confidence", "growth"],    reactions: { heart: 445, hug: 267, strength: 389, light: 298 }, supportMessages: ["Needed this.", "Yes!", "Thank you."],          createdAt: "2026-02-27T16:20:00.000Z" },
  { id: "5",  content: "That cap and gown moment feels like the end, but it's just the beginning. And I know it's scary as hell.\n\nYou don't need to have your whole life planned out. Most of your classmates who look like they have it together? They're faking it too. That's not cynical - that's liberating.\n\nYour degree is a tool, not a destiny. You can pivot. You can change your mind. You can explore. Give yourself permission to figure it out as you go.\n\nGraduation isn't a finish line. It's a starting block.", ageWritingTo: 23, currentAge: 29, tags: ["graduation", "newbeginnings", "growth"], reactions: { heart: 189, hug: 134, strength: 223, light: 167 }, supportMessages: ["Thanks.", "This helps.", "Same boat."],         createdAt: "2026-02-26T11:00:00.000Z" },
  { id: "6",  content: "Those kids who bully you at school? In ten years, you won't even remember their names. But you'll remember how you survived. You'll remember the strength you built.\n\nYour weirdness becomes your superpower. Your sensitivity becomes your gift. The things they mock you for? Those are the exact things that will make you successful and loved.\n\nHold on. It gets so much better. I promise.", ageWritingTo: 16, currentAge: 26, tags: ["bullying", "strength", "hope"],         reactions: { heart: 678, hug: 534, strength: 489, light: 298 }, supportMessages: ["Crying.", "This.", "Same."],                   createdAt: "2026-02-25T13:30:00.000Z" },
  { id: "7",  content: "I know you can't see it right now, but you're going to make it through this. That darkness you're sitting in? It's not forever.\n\nPlease reach out. Please talk to someone. Please don't give up. The version of you reading this in the future is so grateful you held on.\n\nYou matter. Your story isn't over. The best chapters haven't been written yet.\n\nStay. Please stay.", ageWritingTo: 18, currentAge: 25, tags: ["mentalhealth", "hope", "survival"],     reactions: { heart: 892, hug: 756, strength: 623, light: 445 }, supportMessages: ["Still here.", "Thank you.", "Same.", "Love you."], createdAt: "2026-02-24T08:15:00.000Z" },
  { id: "8",  content: "You're going to lose people you thought would be in your life forever. Best friends will become strangers. That friend group? It won't survive graduation.\n\nAnd that's okay. Not all relationships are meant to last forever. Some people are in your life for a season, and that season ending doesn't diminish what you shared.\n\nLet people go with love. Make room for the ones who are meant to stay.", ageWritingTo: 20, currentAge: 28, tags: ["friendship", "lettinggo", "growth"],  reactions: { heart: 278, hug: 198, strength: 234, light: 145 }, supportMessages: ["Real.", "This one.", "Thanks."],               createdAt: "2026-02-23T15:45:00.000Z" },
  { id: "9",  content: "Stop comparing yourself to others. Your timeline is your own. Some people get married at 22, others at 42. Some find their career at 25, others at 50.\n\nYou're not behind. You're not late. You're exactly where you need to be.\n\nStop scrolling through everyone else's highlight reel and start writing your own story.", ageWritingTo: 27, currentAge: 34, tags: ["comparison", "selflove", "growth"],   reactions: { heart: 412, hug: 234, strength: 298, light: 178 }, supportMessages: ["Needed this.", "Real.", "Thank you."],          createdAt: "2026-02-22T10:20:00.000Z" },
  { id: "10", content: "That thing you're terrified to try? Do it anyway. The worst case scenario isn't failure - it's spending your life wondering 'what if?'\n\nYou're braver than you think. Take the leap.", ageWritingTo: 25, currentAge: 31, tags: ["courage", "decisions", "growth"],     reactions: { heart: 345, hug: 167, strength: 423, light: 234 }, supportMessages: ["This.", "Yes!", "Same."],                     createdAt: "2026-02-21T14:30:00.000Z" },
  { id: "11", content: "Hey future me - I hope you're proud of where we are now. I hope you took chances, made mistakes, and lived fully. Remember that anxiety we used to have? I hope you've learned to dance with it instead of running from it.\n\nKeep going. We've got this.", ageWritingTo: 40, currentAge: 28, tags: ["hope", "future", "growth"],          reactions: { heart: 234, hug: 189, strength: 167, light: 145 }, supportMessages: ["Beautiful.", "Yes!", "Love this."],            createdAt: "2026-02-28T16:30:00.000Z" },
  { id: "12", content: "I'm writing this to remind you: don't forget to enjoy the journey. By the time you read this, I hope you've traveled to at least three new countries, learned that instrument you keep putting off, and finally taken that risk.\n\nLife is short. Live it.", ageWritingTo: 35, currentAge: 26, tags: ["adventure", "future", "dreams"],      reactions: { heart: 298, hug: 145, strength: 189, light: 223 }, supportMessages: ["This!", "Same.", "Thanks."],                  createdAt: "2026-02-24T12:00:00.000Z" },
  { id: "13", content: "Hey future self. By the time you open this, I hope you've built a home — not just four walls, but a place where you feel completely safe to be yourself. I hope you chose your people carefully and fiercely, and that you wake up most mornings actually wanting to face the day.\n\nDon't forget who you were before you became who you are. That version of you worked hard to get here.", ageWritingTo: 35, currentAge: 27, tags: ["future", "love", "home"],            reactions: { heart: 187, hug: 134, strength: 98,  light: 212 }, supportMessages: ["This.", "Love it.", "Same."],                  createdAt: "2026-03-02T09:00:00.000Z" },
  { id: "14", content: "I'm 24 writing to 34-year-old me. I hope we stopped second-guessing every single decision and started trusting the path we're carving. I hope we switched industries when it felt right and didn't stay somewhere comfortable just because it was safe.\n\nAnd I really hope we finally asked for the raise.", ageWritingTo: 34, currentAge: 24, tags: ["future", "careeradvice", "courage"],  reactions: { heart: 156, hug: 89,  strength: 243, light: 178 }, supportMessages: ["Needed this.", "Yes.", "Real."],               createdAt: "2026-02-22T17:30:00.000Z" },
  { id: "15", content: "You're going to spend years trying to be what everyone else needs you to be. A good daughter. A reliable friend. The one who holds it together. But somewhere in all that giving, you'll lose yourself.\n\nOne day you'll have to choose yourself. And it will feel selfish. It isn't.", ageWritingTo: 24, currentAge: 33, tags: ["selflove", "boundaries", "growth"],  reactions: { heart: 521, hug: 388, strength: 267, light: 199 }, supportMessages: ["This is me.", "Thank you.", "Still learning."],  createdAt: "2026-03-01T08:10:00.000Z" },
  { id: "16", content: "Hey 45-year-old me. I hope you finally stopped measuring your worth in productivity. I hope you took that sabbatical. I hope you learned to sit still.\n\nI hope Sunday mornings feel slow and golden, and that you've stopped apologizing for resting.", ageWritingTo: 45, currentAge: 29, tags: ["future", "burnout", "hope"],         reactions: { heart: 342, hug: 210, strength: 178, light: 289 }, supportMessages: ["Need this reminder.", "Saving this.", "Yes."],  createdAt: "2026-02-28T11:20:00.000Z" },
  { id: "17", content: "You are not behind. I know it feels like everyone got the memo except you — the house, the partner, the career that makes sense at dinner parties. But your path is just quieter. That doesn't mean it's less.\n\nKeep going. The slow road is still a road.", ageWritingTo: 29, currentAge: 36, tags: ["comparison", "growth", "hope"],        reactions: { heart: 608, hug: 445, strength: 312, light: 254 }, supportMessages: ["Needed this today.", "Real.", "Same."],         createdAt: "2026-02-27T09:50:00.000Z" },
  { id: "18", content: "I'm 26 writing to 50-year-old me. I wonder if we ever made peace with Dad. I wonder if we still stay up too late reading. I wonder if we learned to cook something other than pasta.\n\nI hope we're softer than we are now. I hope we still laugh at the same stupid things.", ageWritingTo: 50, currentAge: 26, tags: ["future", "family", "wonder"],        reactions: { heart: 276, hug: 198, strength: 134, light: 312 }, supportMessages: ["Beautiful.", "This made me smile.", "Same question."], createdAt: "2026-02-26T16:40:00.000Z" },
  { id: "19", content: "You cried in a bathroom stall at work today and then went back to your desk like nothing happened. That's not strength. That's survival mode.\n\nYou're allowed to fall apart somewhere other than alone. Please let someone in. Please.", ageWritingTo: 27, currentAge: 34, tags: ["mentalhealth", "vulnerability", "lettinggo"], reactions: { heart: 734, hug: 612, strength: 489, light: 321 }, supportMessages: ["I see you.", "Same.", "Thank you for this."],   createdAt: "2026-02-25T07:30:00.000Z" },
  { id: "20", content: "The city you're so desperate to leave? You'll miss it when you're gone. The corner café. The way the light hits the river at 6pm. The friends you take for granted.\n\nPay attention. Life is happening right now, not later.", ageWritingTo: 22, currentAge: 31, tags: ["nostalgia", "presence", "growth"],   reactions: { heart: 389, hug: 167, strength: 223, light: 445 }, supportMessages: ["Ouch.", "This hit.", "Thank you."],             createdAt: "2026-02-24T14:00:00.000Z" },
  { id: "21", content: "Future me — I really hope you finally started that thing you kept calling 'too risky.' The podcast. The novel. The move. Whatever it was.\n\nBecause from here, the risk of not trying looks a lot bigger than the risk of failing. I hope we figured that out.", ageWritingTo: 40, currentAge: 27, tags: ["future", "courage", "dreams"],       reactions: { heart: 445, hug: 234, strength: 512, light: 378 }, supportMessages: ["Starting now.", "This.", "We got this."],       createdAt: "2026-02-23T10:15:00.000Z" },
  { id: "22", content: "You spent so much energy being angry at your body for what it couldn't do. For how it looked. For how it felt.\n\nIt carried you through everything anyway. Maybe it deserves a little grace. Maybe you both do.", ageWritingTo: 20, currentAge: 29, tags: ["selflove", "healing", "growth"],     reactions: { heart: 567, hug: 489, strength: 334, light: 278 }, supportMessages: ["Crying.", "Thank you.", "Working on it."],      createdAt: "2026-02-21T12:45:00.000Z" },
  { id: "23", content: "I'm writing this at 31 to 60-year-old me. I hope we figured out what 'enough' feels like. Enough money. Enough rest. Enough love. Enough.\n\nI hope we stopped chasing and started living. And I hope wherever you are — you feel it. That quiet, steady enough.", ageWritingTo: 60, currentAge: 31, tags: ["future", "contentment", "hope"],     reactions: { heart: 398, hug: 312, strength: 189, light: 467 }, supportMessages: ["Saving this.", "Yes.", "One day."],             createdAt: "2026-02-20T09:00:00.000Z" },
];

async function seedIfNeeded() {
  try {
    const seeded = await kv.get("meta:seeded");
    if (seeded) return;
    for (const letter of SEED_LETTERS) {
      await kv.set(`letter:${letter.id}`, JSON.stringify(letter));
    }
    await kv.set("meta:seeded", "1");
    console.log("Seeded 23 letters to KV store.");
  } catch (err) {
    console.log("Seed error (non-fatal):", err);
  }
}

// ── Health ─────────────────────────────────────────────────────────────────────
app.get("/make-server-8205dce3/health", async (c) => {
  await seedIfNeeded();
  return c.json({ status: "ok" });
});

// ── GET all letters ────────────────────────────────────────────────────────────
app.get("/make-server-8205dce3/letters", async (c) => {
  try {
    await seedIfNeeded();
    const rawList = await kv.getByPrefix("letter:");
    const letters = rawList
      .map((s: string) => { try { return JSON.parse(s); } catch { return null; } })
      .filter(Boolean)
      .sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    return c.json({ letters });
  } catch (err) {
    console.log("Error fetching letters:", err);
    return c.json({ error: `Failed to fetch letters: ${err}` }, 500);
  }
});

// ── GET my letters by device — MUST be before /:id ────────────────────────────
app.get("/make-server-8205dce3/letters/mine/:deviceId", async (c) => {
  try {
    const deviceId = c.req.param("deviceId");
    const idsStr = await kv.get(`device:${deviceId}`);
    if (!idsStr) return c.json({ letterIds: [] });
    const ids: string[] = JSON.parse(idsStr);
    return c.json({ letterIds: ids });
  } catch (err) {
    console.log("Error fetching my letter IDs:", err);
    return c.json({ error: `Failed to fetch my letters: ${err}` }, 500);
  }
});

// ── GET single letter ──────────────────────────────────────────────────────────
app.get("/make-server-8205dce3/letters/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const s = await kv.get(`letter:${id}`);
    if (!s) return c.json({ error: "Letter not found" }, 404);
    return c.json({ letter: JSON.parse(s) });
  } catch (err) {
    console.log("Error fetching letter:", err);
    return c.json({ error: `Failed to fetch letter: ${err}` }, 500);
  }
});

// ── POST create letter ─────────────────────────────────────────────────────────
app.post("/make-server-8205dce3/letters", async (c) => {
  try {
    const { content, ageWritingTo, letterType, deviceId } = await c.req.json();
    if (!content || !ageWritingTo || !letterType) {
      return c.json({ error: "Missing required fields: content, ageWritingTo, letterType" }, 400);
    }
    const id = `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const currentAge = letterType === "younger"
      ? ageWritingTo + 10
      : Math.max(1, ageWritingTo - 10);

    const letter = {
      id,
      content,
      ageWritingTo,
      currentAge,
      tags: autoGenerateTags(content),
      reactions: { heart: 0, hug: 0, strength: 0, light: 0 },
      supportMessages: [],
      createdAt: new Date().toISOString(),
    };

    await kv.set(`letter:${id}`, JSON.stringify(letter));

    // Track device ownership
    if (deviceId) {
      const existingStr = await kv.get(`device:${deviceId}`);
      const existing: string[] = existingStr ? JSON.parse(existingStr) : [];
      existing.unshift(id);
      await kv.set(`device:${deviceId}`, JSON.stringify(existing));
    }

    return c.json({ letter }, 201);
  } catch (err) {
    console.log("Error creating letter:", err);
    return c.json({ error: `Failed to create letter: ${err}` }, 500);
  }
});

// ── POST react to letter ───────────────────────────────────────────────────────
app.post("/make-server-8205dce3/letters/:id/react", async (c) => {
  try {
    const id = c.req.param("id");
    const { reaction, delta } = await c.req.json();
    const s = await kv.get(`letter:${id}`);
    if (!s) return c.json({ error: "Letter not found" }, 404);
    const letter = JSON.parse(s);
    if (reaction in letter.reactions) {
      letter.reactions[reaction] = Math.max(0, letter.reactions[reaction] + (delta ?? 1));
    }
    await kv.set(`letter:${id}`, JSON.stringify(letter));
    return c.json({ reactions: letter.reactions });
  } catch (err) {
    console.log("Error reacting to letter:", err);
    return c.json({ error: `Failed to react: ${err}` }, 500);
  }
});

// ── POST support message ───────────────────────────────────────────────────────
app.post("/make-server-8205dce3/letters/:id/support", async (c) => {
  try {
    const id = c.req.param("id");
    const { message } = await c.req.json();
    const s = await kv.get(`letter:${id}`);
    if (!s) return c.json({ error: "Letter not found" }, 404);
    const letter = JSON.parse(s);
    letter.supportMessages = [message, ...(letter.supportMessages || [])].slice(0, 10);
    await kv.set(`letter:${id}`, JSON.stringify(letter));
    return c.json({ supportMessages: letter.supportMessages });
  } catch (err) {
    console.log("Error adding support message:", err);
    return c.json({ error: `Failed to add support message: ${err}` }, 500);
  }
});

Deno.serve(app.fetch);
