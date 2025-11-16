/**
 * Backend Service - Real AI-Powered Document Processing
 * Uses OpenAI for actual document analysis and localStorage for data persistence
 */

import { processDocument } from './documentProcessor';
import * as OpenAI from './openai';

// Types
export interface Document {
  id: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  uploadDate: string;
  status: 'processing' | 'completed' | 'failed';
  text: string;
  wordCount: number;
  pageCount?: number;
  summary?: any;
  analysis?: any;
  error?: string;
}

export interface AnalysisData {
  documentId: string;
  clauses?: any[];
  risks?: any;
  obligations?: any[];
  citations?: any[];
  sentiment?: any;
  summary?: any;
}

// Storage keys
const STORAGE_KEYS = {
  DOCUMENTS: 'lexi_documents',
  ANALYSES: 'lexi_analyses',
  CHAT_HISTORY: 'lexi_chat_history',
  PLAYBOOKS: 'lexi_playbooks',
  RISK_PROFILES: 'lexi_risk_profiles',
  GLOSSARY: 'lexi_glossary',
  SETTINGS: 'lexi_settings',
};

// Storage utilities
function getFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function saveToStorage(key: string, value: any): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Storage error:', error);
  }
}

// Generate unique ID
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// ===== DOCUMENT OPERATIONS =====

export async function uploadDocument(file: File): Promise<Document> {
  const documentId = generateId();
  
  try {
    // Process document to extract text
    const processedDoc = await processDocument(file);
    
    const document: Document = {
      id: documentId,
      fileName: processedDoc.fileName,
      fileSize: processedDoc.fileSize,
      fileType: processedDoc.fileType,
      uploadDate: new Date().toISOString(),
      status: 'processing',
      text: processedDoc.text,
      wordCount: processedDoc.wordCount,
      pageCount: processedDoc.pageCount,
    };

    // Save document
    const documents = getFromStorage<Document[]>(STORAGE_KEYS.DOCUMENTS, []);
    documents.push(document);
    saveToStorage(STORAGE_KEYS.DOCUMENTS, documents);

    // Start analysis in background
    analyzeDocument(documentId).catch(console.error);

    return document;
  } catch (error) {
    throw new Error(`Failed to upload document: ${error}`);
  }
}

export async function analyzeDocument(documentId: string): Promise<void> {
  const documents = getFromStorage<Document[]>(STORAGE_KEYS.DOCUMENTS, []);
  const document = documents.find(d => d.id === documentId);

  if (!document) {
    throw new Error('Document not found');
  }

  try {
    // Get all analyses in parallel
    const [summary, clauses, risks, obligations, citations, sentiment] = await Promise.all([
      OpenAI.summarizeDocument(document.text, document.fileType),
      OpenAI.detectClauses(document.text),
      OpenAI.analyzeRisks(document.text),
      OpenAI.extractObligations(document.text),
      OpenAI.extractCitations(document.text),
      OpenAI.analyzeSentiment(document.text),
    ]);

    // Save analysis
    const analyses = getFromStorage<AnalysisData[]>(STORAGE_KEYS.ANALYSES, []);
    analyses.push({
      documentId,
      summary,
      clauses,
      risks,
      obligations,
      citations,
      sentiment,
    });
    saveToStorage(STORAGE_KEYS.ANALYSES, analyses);

    // Update document status
    document.status = 'completed';
    document.summary = summary;
    document.analysis = {
      clauseCount: clauses.length,
      riskScore: risks.overallRiskScore,
      obligationCount: obligations.length,
      citationCount: citations.length,
      sentiment: sentiment.overallSentiment,
    };

    saveToStorage(STORAGE_KEYS.DOCUMENTS, documents);
  } catch (error) {
    console.error('Analysis error:', error);
    document.status = 'failed';
    document.error = String(error);
    saveToStorage(STORAGE_KEYS.DOCUMENTS, documents);
    throw error;
  }
}

export function getDocuments(): Document[] {
  return getFromStorage<Document[]>(STORAGE_KEYS.DOCUMENTS, []);
}

export function getDocument(documentId: string): Document | null {
  const documents = getDocuments();
  return documents.find(d => d.id === documentId) || null;
}

export function deleteDocument(documentId: string): void {
  let documents = getFromStorage<Document[]>(STORAGE_KEYS.DOCUMENTS, []);
  documents = documents.filter(d => d.id !== documentId);
  saveToStorage(STORAGE_KEYS.DOCUMENTS, documents);

  // Also delete associated analysis
  let analyses = getFromStorage<AnalysisData[]>(STORAGE_KEYS.ANALYSES, []);
  analyses = analyses.filter(a => a.documentId !== documentId);
  saveToStorage(STORAGE_KEYS.ANALYSES, analyses);
}

// ===== ANALYSIS OPERATIONS =====

export function getAnalysis(documentId: string): AnalysisData | null {
  const analyses = getFromStorage<AnalysisData[]>(STORAGE_KEYS.ANALYSES, []);
  return analyses.find(a => a.documentId === documentId) || null;
}

export async function compareDocuments(documentIds: string[]): Promise<any> {
  const documents = getDocuments();
  const docs = documentIds.map(id => documents.find(d => d.id === id)).filter(Boolean) as Document[];

  if (docs.length < 2) {
    throw new Error('Need at least 2 documents to compare');
  }

  return await OpenAI.compareDocuments(docs[0].text, docs[1].text);
}

export async function compareVersions(documentId: string, versionIds: string[]): Promise<any> {
  // For now, use document comparison
  return await compareDocuments([documentId, ...versionIds]);
}

export async function bulkAnalyze(documentIds: string[]): Promise<any> {
  const documents = getDocuments();
  const docs = documentIds
    .map(id => documents.find(d => d.id === id))
    .filter(Boolean) as Document[];

  const docData = docs.map(d => ({ name: d.fileName, text: d.text }));
  return await OpenAI.bulkAnalysisSummary(docData);
}

// ===== CHAT OPERATIONS =====

export async function sendChatMessage(
  documentId: string,
  message: string,
  conversationId?: string
): Promise<{ response: string; conversationId: string }> {
  const document = getDocument(documentId);
  if (!document) {
    throw new Error('Document not found');
  }

  const chatHistory = getFromStorage<any>(STORAGE_KEYS.CHAT_HISTORY, {});
  const convId = conversationId || generateId();
  const history = chatHistory[convId] || [];

  // Get AI response
  const response = await OpenAI.chatWithDocument(document.text, message, history);

  // Save to history
  history.push(
    { role: 'user' as const, content: message },
    { role: 'assistant' as const, content: response }
  );
  chatHistory[convId] = history;
  saveToStorage(STORAGE_KEYS.CHAT_HISTORY, chatHistory);

  return { response, conversationId: convId };
}

export function getChatHistory(documentId: string): any[] {
  const chatHistory = getFromStorage<any>(STORAGE_KEYS.CHAT_HISTORY, {});
  return Object.entries(chatHistory).map(([id, messages]) => ({
    id,
    documentId,
    messages,
    lastMessage: (messages as any[])[(messages as any[]).length - 1],
  }));
}

export function clearChatHistory(conversationId: string): void {
  const chatHistory = getFromStorage<any>(STORAGE_KEYS.CHAT_HISTORY, {});
  delete chatHistory[conversationId];
  saveToStorage(STORAGE_KEYS.CHAT_HISTORY, chatHistory);
}

// ===== TRANSLATION OPERATIONS =====

export async function translateDocument(documentId: string, targetLanguage: string): Promise<string> {
  const document = getDocument(documentId);
  if (!document) {
    throw new Error('Document not found');
  }

  return await OpenAI.translateDocument(document.text, targetLanguage);
}

// ===== CLAUSE OPERATIONS =====

export async function rewriteClause(clauseText: string, instructions: string): Promise<any> {
  return await OpenAI.rewriteClause(clauseText, instructions);
}

// ===== DOCUMENT GENERATION =====

export async function generateDocument(documentType: string, parameters: any): Promise<string> {
  return await OpenAI.generateDocument(documentType, parameters);
}

// ===== PLAYBOOK OPERATIONS =====

export function getPlaybooks(): any[] {
  return getFromStorage<any[]>(STORAGE_KEYS.PLAYBOOKS, []);
}

export function getPlaybook(playbookId: string): any | null {
  const playbooks = getPlaybooks();
  return playbooks.find(p => p.id === playbookId) || null;
}

export function createPlaybook(playbook: any): any {
  const playbooks = getPlaybooks();
  const newPlaybook = {
    ...playbook,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  playbooks.push(newPlaybook);
  saveToStorage(STORAGE_KEYS.PLAYBOOKS, playbooks);
  return newPlaybook;
}

export function updatePlaybook(playbookId: string, updates: any): any {
  const playbooks = getPlaybooks();
  const index = playbooks.findIndex(p => p.id === playbookId);
  if (index === -1) {
    throw new Error('Playbook not found');
  }
  playbooks[index] = { ...playbooks[index], ...updates };
  saveToStorage(STORAGE_KEYS.PLAYBOOKS, playbooks);
  return playbooks[index];
}

export function deletePlaybook(playbookId: string): void {
  let playbooks = getPlaybooks();
  playbooks = playbooks.filter(p => p.id !== playbookId);
  saveToStorage(STORAGE_KEYS.PLAYBOOKS, playbooks);
}

export async function applyPlaybook(playbookId: string, documentId: string): Promise<any> {
  const playbook = getPlaybook(playbookId);
  const document = getDocument(documentId);

  if (!playbook || !document) {
    throw new Error('Playbook or document not found');
  }

  // Apply playbook rules using AI
  const prompt = `Apply the following playbook rules to analyze this document:
  
Playbook: ${playbook.name}
Rules: ${JSON.stringify(playbook.rules, null, 2)}

Document:
${document.text.slice(0, 10000)}

Provide analysis results based on the playbook rules.`;

  const result = await OpenAI.callOpenAI([
    { role: 'system', content: 'You are a legal playbook application expert.' },
    { role: 'user', content: prompt }
  ], { temperature: 0.4 });

  return {
    playbookId,
    documentId,
    result,
    appliedAt: new Date().toISOString(),
  };
}

// ===== RISK SCORING OPERATIONS =====

export function getRiskProfiles(): any[] {
  return getFromStorage<any[]>(STORAGE_KEYS.RISK_PROFILES, []);
}

export function getRiskProfile(profileId: string): any | null {
  const profiles = getRiskProfiles();
  return profiles.find(p => p.id === profileId) || null;
}

export function createRiskProfile(profile: any): any {
  const profiles = getRiskProfiles();
  const newProfile = {
    ...profile,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  profiles.push(newProfile);
  saveToStorage(STORAGE_KEYS.RISK_PROFILES, profiles);
  return newProfile;
}

export function updateRiskProfile(profileId: string, updates: any): any {
  const profiles = getRiskProfiles();
  const index = profiles.findIndex(p => p.id === profileId);
  if (index === -1) {
    throw new Error('Risk profile not found');
  }
  profiles[index] = { ...profiles[index], ...updates };
  saveToStorage(STORAGE_KEYS.RISK_PROFILES, profiles);
  return profiles[index];
}

export function deleteRiskProfile(profileId: string): void {
  let profiles = getRiskProfiles();
  profiles = profiles.filter(p => p.id !== profileId);
  saveToStorage(STORAGE_KEYS.RISK_PROFILES, profiles);
}

// ===== GLOSSARY OPERATIONS =====

export function searchGlossary(query: string): any[] {
  const glossary = getFromStorage<any[]>(STORAGE_KEYS.GLOSSARY, []);
  const lowerQuery = query.toLowerCase();
  return glossary.filter(term =>
    term.term.toLowerCase().includes(lowerQuery) ||
    term.definition.toLowerCase().includes(lowerQuery)
  );
}

export function getGlossaryTerm(termId: string): any | null {
  const glossary = getFromStorage<any[]>(STORAGE_KEYS.GLOSSARY, []);
  return glossary.find(t => t.id === termId) || null;
}

export function addGlossaryTerm(term: any): any {
  const glossary = getFromStorage<any[]>(STORAGE_KEYS.GLOSSARY, []);
  const newTerm = {
    ...term,
    id: generateId(),
    createdAt: new Date().toISOString(),
  };
  glossary.push(newTerm);
  saveToStorage(STORAGE_KEYS.GLOSSARY, glossary);
  return newTerm;
}

export function updateGlossaryTerm(termId: string, updates: any): any {
  const glossary = getFromStorage<any[]>(STORAGE_KEYS.GLOSSARY, []);
  const index = glossary.findIndex(t => t.id === termId);
  if (index === -1) {
    throw new Error('Term not found');
  }
  glossary[index] = { ...glossary[index], ...updates };
  saveToStorage(STORAGE_KEYS.GLOSSARY, glossary);
  return glossary[index];
}

export function deleteGlossaryTerm(termId: string): void {
  let glossary = getFromStorage<any[]>(STORAGE_KEYS.GLOSSARY, []);
  glossary = glossary.filter(t => t.id !== termId);
  saveToStorage(STORAGE_KEYS.GLOSSARY, glossary);
}

// ===== ANALYTICS OPERATIONS =====

export function getAnalytics(timeRange?: string): any {
  const documents = getDocuments();
  const analyses = getFromStorage<AnalysisData[]>(STORAGE_KEYS.ANALYSES, []);

  // Filter by time range if provided
  let filteredDocs = documents;
  if (timeRange) {
    const now = new Date();
    const filterDate = new Date();
    
    switch (timeRange) {
      case '7d':
        filterDate.setDate(now.getDate() - 7);
        break;
      case '30d':
        filterDate.setDate(now.getDate() - 30);
        break;
      case '90d':
        filterDate.setDate(now.getDate() - 90);
        break;
    }
    
    filteredDocs = documents.filter(d => new Date(d.uploadDate) >= filterDate);
  }

  const totalDocuments = filteredDocs.length;
  const completedDocuments = filteredDocs.filter(d => d.status === 'completed').length;
  const totalWords = filteredDocs.reduce((sum, d) => sum + (d.wordCount || 0), 0);
  
  // Calculate average risk score
  const riskScores = filteredDocs
    .map(d => d.analysis?.riskScore)
    .filter(score => score !== undefined);
  const avgRiskScore = riskScores.length > 0
    ? riskScores.reduce((sum, score) => sum + score, 0) / riskScores.length
    : 0;

  return {
    totalDocuments,
    completedDocuments,
    processingDocuments: filteredDocs.filter(d => d.status === 'processing').length,
    failedDocuments: filteredDocs.filter(d => d.status === 'failed').length,
    totalWords,
    avgRiskScore: Math.round(avgRiskScore),
    documentsByType: filteredDocs.reduce((acc, d) => {
      const type = d.fileType || 'unknown';
      acc[type] = (acc[type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>),
    recentDocuments: documents
      .sort((a, b) => new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime())
      .slice(0, 10),
  };
}

// ===== SETTINGS OPERATIONS =====

export function getSettings(): any {
  return getFromStorage(STORAGE_KEYS.SETTINGS, {
    notifications: {
      email: true,
      push: false,
      analysisComplete: true,
      weeklyReport: true,
    },
    privacy: {
      dataRetention: '1year',
      shareAnalytics: false,
    },
    preferences: {
      theme: 'light',
      language: 'en',
    },
  });
}

export function updateSettings(settings: any): any {
  const current = getSettings();
  const updated = { ...current, ...settings };
  saveToStorage(STORAGE_KEYS.SETTINGS, updated);
  return updated;
}

// ===== EXPORT =====

export default {
  uploadDocument,
  analyzeDocument,
  getDocuments,
  getDocument,
  deleteDocument,
  getAnalysis,
  compareDocuments,
  compareVersions,
  bulkAnalyze,
  sendChatMessage,
  getChatHistory,
  clearChatHistory,
  translateDocument,
  rewriteClause,
  generateDocument,
  getPlaybooks,
  getPlaybook,
  createPlaybook,
  updatePlaybook,
  deletePlaybook,
  applyPlaybook,
  getRiskProfiles,
  getRiskProfile,
  createRiskProfile,
  updateRiskProfile,
  deleteRiskProfile,
  searchGlossary,
  getGlossaryTerm,
  addGlossaryTerm,
  updateGlossaryTerm,
  deleteGlossaryTerm,
  getAnalytics,
  getSettings,
  updateSettings,
};
