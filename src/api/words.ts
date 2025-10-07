import type { WordEntry } from "../types/word";

const API_URL = "http://localhost:8080/api/words";

export async function fetchWords(): Promise<WordEntry[]> {
  const res = await fetch(API_URL);
  return res.json();
}

export async function addWord(word: Omit<WordEntry, "id">): Promise<WordEntry> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(word),
  });
  return res.json();
}
