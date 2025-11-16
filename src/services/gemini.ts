/**
 * Google Gemini Flash 2.0 Service Integration
 * Fast, free AI-powered document analysis using Gemini Flash 2.0
 */

let GEMINI_API_KEY = "";

// Store API key from environment or user input
export function setGeminiApiKey(key: string) {
  GEMINI_API_KEY = key;
  localStorage.setItem("GEMINI_API_KEY", key);
}

// Get stored API key
export function getGeminiApiKey() {
  return GEMINI_API_KEY || localStorage.getItem("GEMINI_API_KEY") || "";
}

const GEMINI_API_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

interface GeminiMessage {
  role: "user" | "model";
  parts: { text: string }[];
}

export async function callGemini(
  messages: GeminiMessage[],
  options?: {
    temperature?: number;
    maxTokens?: number;
  }
): Promise<string> {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error(
      "Gemini API key not set. Please provide your API key in settings."
    );
  }

  const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      contents: messages,
      generationConfig: {
        temperature: options?.temperature || 0.7,
        maxOutputTokens: options?.maxTokens || 4000,
      },
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(
      error.error?.message || `Gemini API Error: ${response.status}`
    );
  }

  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || "";
}

// Helper to format messages for Gemini
function formatMessages(
  systemPrompt: string,
  userPrompt: string
): GeminiMessage[] {
  return [
    {
      role: "user",
      parts: [
        {
          text: `${systemPrompt}\n\n${userPrompt}`,
        },
      ],
    },
  ];
}

// Document Summarization
export async function summarizeDocument(
  documentText: string,
  documentType?: string
): Promise<{
  executiveSummary: string;
  keyPoints: string[];
  parties: string[];
  dates: string[];
  financialTerms: string[];
  mainObligations: string[];
}> {
  const systemPrompt = `You are a legal document analysis AI. Analyze the provided ${
    documentType || "legal"
  } document and provide:

1. An executive summary (2-3 paragraphs)
2. Key points (bullet points)
3. Parties involved
4. Important dates
5. Financial terms
6. Main obligations

Return the response ONLY as valid JSON with keys: executiveSummary, keyPoints (array), parties (array), dates (array), financialTerms (array), mainObligations (array).
Do not include any markdown formatting or code blocks. Just pure JSON.`;

  const userPrompt = `Document to analyze:\n\n${documentText.slice(0, 12000)}`;

  const response = await callGemini(formatMessages(systemPrompt, userPrompt), {
    temperature: 0.5,
    maxTokens: 2000,
  });

  try {
    // Clean up response if it has markdown code blocks
    let cleanResponse = response;
    if (cleanResponse.includes("```json")) {
      cleanResponse = cleanResponse.split("```json")[1].split("```")[0];
    } else if (cleanResponse.includes("```")) {
      cleanResponse = cleanResponse.split("```")[1].split("```")[0];
    }
    return JSON.parse(cleanResponse.trim());
  } catch {
    return {
      executiveSummary: response,
      keyPoints: [],
      parties: [],
      dates: [],
      financialTerms: [],
      mainObligations: [],
    };
  }
}

// Clause Detection
export async function detectClauses(documentText: string): Promise<
  Array<{
    id: string;
    title: string;
    text: string;
    type: string;
    riskLevel: "low" | "medium" | "high";
    page: number;
  }>
> {
  const systemPrompt = `You are a legal clause detection expert. Analyze the provided document and identify all important clauses.

For each clause, provide:
- title: Brief clause title
- text: The actual clause text (excerpt)
- type: Clause category (e.g., "Termination", "Liability", "Payment", "Confidentiality", etc.)
- riskLevel: Risk assessment (low, medium, high)
- page: Estimated page number (1-indexed)

Return ONLY as valid JSON array. No markdown formatting or code blocks. Just pure JSON array.`;

  const userPrompt = `Document to analyze:\n\n${documentText.slice(0, 12000)}`;

  const response = await callGemini(formatMessages(systemPrompt, userPrompt), {
    temperature: 0.3,
    maxTokens: 3000,
  });

  try {
    let cleanResponse = response;
    if (cleanResponse.includes("```json")) {
      cleanResponse = cleanResponse.split("```json")[1].split("```")[0];
    } else if (cleanResponse.includes("```")) {
      cleanResponse = cleanResponse.split("```")[1].split("```")[0];
    }
    const clauses = JSON.parse(cleanResponse.trim());
    return clauses.map((c: any, idx: number) => ({
      id: `clause-${idx + 1}`,
      ...c,
    }));
  } catch {
    return [];
  }
}

// Risk Analysis
export async function analyzeRisks(documentText: string): Promise<{
  overallRiskScore: number;
  risks: Array<{
    id: string;
    category: string;
    title: string;
    description: string;
    severity: "low" | "medium" | "high" | "critical";
    mitigation: string;
  }>;
}> {
  const systemPrompt = `You are a legal risk assessment expert. Analyze the provided document for risks and provide:

1. Overall risk score (0-100)
2. List of identified risks with:
   - category: Risk category (e.g., "Financial", "Legal", "Operational")
   - title: Brief title
   - description: Risk description
   - severity: low, medium, high, or critical
   - mitigation: Suggested mitigation strategy

Return ONLY as valid JSON with keys: overallRiskScore (number), risks (array).
No markdown formatting or code blocks. Just pure JSON.`;

  const userPrompt = `Document to analyze:\n\n${documentText.slice(0, 12000)}`;

  const response = await callGemini(formatMessages(systemPrompt, userPrompt), {
    temperature: 0.4,
    maxTokens: 2500,
  });

  try {
    let cleanResponse = response;
    if (cleanResponse.includes("```json")) {
      cleanResponse = cleanResponse.split("```json")[1].split("```")[0];
    } else if (cleanResponse.includes("```")) {
      cleanResponse = cleanResponse.split("```")[1].split("```")[0];
    }
    const result = JSON.parse(cleanResponse.trim());
    return {
      overallRiskScore: result.overallRiskScore || 50,
      risks: (result.risks || []).map((r: any, idx: number) => ({
        id: `risk-${idx + 1}`,
        ...r,
      })),
    };
  } catch {
    return { overallRiskScore: 0, risks: [] };
  }
}

// Obligation Tracking
export async function extractObligations(documentText: string): Promise<
  Array<{
    id: string;
    title: string;
    description: string;
    party: string;
    dueDate: string | null;
    status: "pending" | "in-progress" | "completed";
    priority: "low" | "medium" | "high";
    category: string;
  }>
> {
  const systemPrompt = `You are a legal obligation extraction expert. Extract all obligations from the provided document.

For each obligation provide:
- title: Brief obligation title
- description: Full obligation description
- party: Which party is responsible
- dueDate: Due date if mentioned (YYYY-MM-DD format or null)
- priority: low, medium, or high
- category: Obligation type (e.g., "Payment", "Delivery", "Reporting", "Compliance")

Return ONLY as valid JSON array. No markdown formatting or code blocks. Just pure JSON array.`;

  const userPrompt = `Document to analyze:\n\n${documentText.slice(0, 12000)}`;

  const response = await callGemini(formatMessages(systemPrompt, userPrompt), {
    temperature: 0.3,
    maxTokens: 2500,
  });

  try {
    let cleanResponse = response;
    if (cleanResponse.includes("```json")) {
      cleanResponse = cleanResponse.split("```json")[1].split("```")[0];
    } else if (cleanResponse.includes("```")) {
      cleanResponse = cleanResponse.split("```")[1].split("```")[0];
    }
    const obligations = JSON.parse(cleanResponse.trim());
    return obligations.map((o: any, idx: number) => ({
      id: `obl-${idx + 1}`,
      status: "pending",
      ...o,
    }));
  } catch {
    return [];
  }
}

// Citation Extraction
export async function extractCitations(documentText: string): Promise<
  Array<{
    id: string;
    text: string;
    reference: string;
    type: string;
    url?: string;
  }>
> {
  const systemPrompt = `You are a legal citation extraction expert. Extract all legal citations, references, and regulations from the provided document.

For each citation provide:
- text: The citation text
- reference: The specific reference (case name, statute, regulation number)
- type: Citation type (e.g., "Case Law", "Statute", "Regulation", "Code")
- url: Optional URL if available

Return ONLY as valid JSON array. No markdown formatting or code blocks. Just pure JSON array.`;

  const userPrompt = `Document to analyze:\n\n${documentText.slice(0, 12000)}`;

  const response = await callGemini(formatMessages(systemPrompt, userPrompt), {
    temperature: 0.2,
    maxTokens: 2000,
  });

  try {
    let cleanResponse = response;
    if (cleanResponse.includes("```json")) {
      cleanResponse = cleanResponse.split("```json")[1].split("```")[0];
    } else if (cleanResponse.includes("```")) {
      cleanResponse = cleanResponse.split("```")[1].split("```")[0];
    }
    const citations = JSON.parse(cleanResponse.trim());
    return citations.map((c: any, idx: number) => ({
      id: `cite-${idx + 1}`,
      ...c,
    }));
  } catch {
    return [];
  }
}

// Document Comparison
export async function compareDocuments(
  doc1Text: string,
  doc2Text: string
): Promise<{
  differences: Array<{
    section: string;
    doc1Content: string;
    doc2Content: string;
    type: "added" | "removed" | "modified";
    significance: "low" | "medium" | "high";
  }>;
  summary: string;
  similarityScore: number;
}> {
  const systemPrompt = `You are a legal document comparison expert. Compare the two provided legal documents and identify:

1. Key differences with:
   - section: Section name
   - doc1Content: Content from document 1
   - doc2Content: Content from document 2
   - type: added, removed, or modified
   - significance: low, medium, or high

2. A summary of the comparison (2-3 sentences)
3. A similarity score (0-100, where 100 is identical)

Return ONLY as valid JSON with keys: differences (array), summary (string), similarityScore (number).
No markdown formatting or code blocks. Just pure JSON.`;

  const userPrompt = `Document 1:\n\n${doc1Text.slice(
    0,
    6000
  )}\n\nDocument 2:\n\n${doc2Text.slice(0, 6000)}`;

  const response = await callGemini(formatMessages(systemPrompt, userPrompt), {
    temperature: 0.4,
    maxTokens: 3000,
  });

  try {
    let cleanResponse = response;
    if (cleanResponse.includes("```json")) {
      cleanResponse = cleanResponse.split("```json")[1].split("```")[0];
    } else if (cleanResponse.includes("```")) {
      cleanResponse = cleanResponse.split("```")[1].split("```")[0];
    }
    return JSON.parse(cleanResponse.trim());
  } catch {
    return {
      differences: [],
      summary: "Unable to compare documents",
      similarityScore: 0,
    };
  }
}

// Translation
export async function translateDocument(
  documentText: string,
  targetLanguage: string
): Promise<string> {
  const systemPrompt = `You are a legal translation expert. Translate the provided legal document to ${targetLanguage}. 
Maintain legal terminology accuracy and formal tone. Preserve all structure and formatting.`;

  const userPrompt = `Document to translate:\n\n${documentText.slice(
    0,
    12000
  )}`;

  return await callGemini(formatMessages(systemPrompt, userPrompt), {
    temperature: 0.3,
    maxTokens: 4000,
  });
}

// Chat with Document
export async function chatWithDocument(
  documentText: string,
  question: string,
  conversationHistory: GeminiMessage[] = []
): Promise<string> {
  const systemPrompt = `You are a helpful legal document assistant. Answer questions about the provided document accurately and professionally.
Base your answers only on the document content provided.`;

  const contextPrompt = `Document context:\n\n${documentText.slice(
    0,
    8000
  )}\n\nQuestion: ${question}`;

  const messages: GeminiMessage[] = [
    ...conversationHistory,
    {
      role: "user",
      parts: [{ text: `${systemPrompt}\n\n${contextPrompt}` }],
    },
  ];

  return await callGemini(messages, {
    temperature: 0.7,
    maxTokens: 1500,
  });
}

// AI Agent interaction
export async function queryAI(prompt: string): Promise<string> {
  const messages = formatMessages(
    "You are a helpful legal assistant. Provide accurate and professional responses.",
    prompt
  );

  return await callGemini(messages, {
    temperature: 0.7,
    maxTokens: 2000,
  });
}

// Validate API Key
export async function validateGeminiApiKey(key: string): Promise<boolean> {
  try {
    const testMessages: GeminiMessage[] = [
      {
        role: "user",
        parts: [{ text: 'Say "OK" if you can read this.' }],
      },
    ];

    const response = await fetch(`${GEMINI_API_URL}?key=${key}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: testMessages,
        generationConfig: {
          temperature: 0.1,
          maxOutputTokens: 10,
        },
      }),
    });

    return response.ok;
  } catch {
    return false;
  }
}
