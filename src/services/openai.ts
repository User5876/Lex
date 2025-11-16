/*
 * OpenAI compatibility adapter
 *
 * For a fast migration, this module re-exports the equivalent functions from
 * the Gemini service implementation so existing imports continue to work.
 */

import * as gemini from "./gemini";

export type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export async function callOpenAI(
  messages: ChatMessage[],
  options?: { temperature?: number; maxTokens?: number }
) {
  // Map to a simple prompt and call Gemini's queryAI helper
  const prompt = messages
    .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
    .join("\n\n");
  return await gemini.queryAI(prompt);
}

export async function summarizeDocument(documentText: string) {
  return await gemini.summarizeDocument(documentText);
}

export async function detectClauses(documentText: string) {
  return await gemini.detectClauses(documentText);
}

export async function analyzeRisks(documentText: string) {
  return await gemini.analyzeRisks(documentText);
}

export async function extractObligations(documentText: string) {
  return await gemini.extractObligations(documentText);
}

export async function extractCitations(documentText: string) {
  return await gemini.extractCitations(documentText);
}

export async function compareDocuments(doc1: string, doc2: string) {
  return await gemini.compareDocuments(doc1, doc2);
}

export async function translateDocument(
  documentText: string,
  targetLanguage: string
) {
  return await gemini.translateDocument(documentText, targetLanguage);
}

export async function chatWithDocument(documentText: string, question: string) {
  return await gemini.chatWithDocument(documentText, question);
}
