# Backend API Integration Notes
## ⚠️ HIDE THIS FILE BEFORE EXPORT - DEVELOPER REFERENCE ONLY

This document outlines all backend API integration points in the LexiSummarize application.

---

## 1. Document Upload & Processing APIs

### Upload Button Hook
**Location:** `/components/Dashboard.tsx` - Line ~145
**Trigger:** User clicks "Upload Document" or drags file
**API Endpoint:** `POST /api/v1/documents/upload`
**Payload:**
```json
{
  "file": "multipart/form-data",
  "userId": "string",
  "documentType": "string"
}
```
**Response:**
```json
{
  "documentId": "uuid",
  "status": "processing",
  "uploadedAt": "timestamp"
}
```

### Bulk Upload Hook
**Location:** `/components/BulkAnalysis.tsx` - Line ~51
**API Endpoint:** `POST /api/v1/documents/bulk-upload`
**Payload:** Multi-file upload with array of documents

---

## 2. AI Summarization APIs

### Summarize Button Hook
**Location:** `/components/Dashboard.tsx` - Line ~160
**Trigger:** User clicks "Analyze Document"
**API Endpoint:** `POST /api/v1/ai/summarize`
**Payload:**
```json
{
  "documentId": "uuid",
  "summaryLength": "short|medium|detailed",
  "tone": "professional|simplified",
  "language": "en"
}
```
**External AI API:** OpenAI GPT-4 / Anthropic Claude / Custom Legal LLM
**Webhook:** `POST /webhooks/summary-complete` when processing finishes

---

## 3. Smart Clause Detection API

### Quick Clause Items Hook
**Location:** `/components/ClauseDetector.tsx` - Line ~89
**API Endpoint:** `POST /api/v1/ai/detect-clauses`
**Payload:**
```json
{
  "documentId": "uuid",
  "documentText": "string",
  "detectionMode": "comprehensive|quick"
}
```
**External API:** Custom NLP Model or LegalTech API
**Response:** Array of detected clauses with risk scores

### Clause Risk Analysis
**API Endpoint:** `POST /api/v1/ai/analyze-risk`
**ML Model:** Fine-tuned legal risk assessment model

---

## 4. Chat Assistant & AI Agents

### Chat Input Hook
**Location:** `/components/ChatAssistant.tsx` - Line ~73
**Trigger:** User sends message in chat
**API Endpoint:** `POST /api/v1/chat/message`
**Payload:**
```json
{
  "documentId": "uuid",
  "message": "string",
  "agentType": "general|compliance|negotiation",
  "contextHistory": [],
  "privacyMode": boolean
}
```
**External AI:** OpenAI GPT-4 with RAG (Retrieval-Augmented Generation)
**WebSocket:** `wss://api.lexisummarize.com/chat` for real-time streaming

### Privacy Mode Processing
**API Endpoint:** `POST /api/v1/chat/anonymize`
**Process:** PII detection and masking before sending to AI

---

## 5. Export & Download APIs

### Download Summary Button
**Location:** `/components/EnhancedSummaryResults.tsx` - Line ~410
**API Endpoint:** `GET /api/v1/documents/{id}/export`
**Query Params:**
```
?format=pdf|docx|json
&includeAnnotations=true
&includeCitations=true
```
**Response:** Binary file stream or download URL

### Export to Integrations
**Location:** `/components/ExportOptions.tsx`
**API Endpoints:**
- Slack: `POST /api/v1/integrations/slack/export`
- Google Drive: `POST /api/v1/integrations/gdrive/export`
- Dropbox: `POST /api/v1/integrations/dropbox/export`
**OAuth Required:** Yes, handled server-side

---

## 6. Version Comparison API

### Compare Documents Hook
**Location:** `/components/VersionComparison.tsx` - Line ~84
**API Endpoint:** `POST /api/v1/documents/compare`
**Payload:**
```json
{
  "documentId1": "uuid",
  "documentId2": "uuid",
  "comparisonMode": "detailed|quick"
}
```
**External Service:** Document diff algorithm + NLP semantic comparison

---

## 7. Obligation Tracker API

### Extract Obligations Hook
**Location:** `/components/ObligationTracker.tsx` - Line ~25
**API Endpoint:** `POST /api/v1/ai/extract-obligations`
**ML Model:** Named Entity Recognition (NER) for dates and obligations
**Webhook:** Calendar API integration for reminder setup

### Reminder Toggle Hook
**Location:** `/components/ObligationTracker.tsx` - Line ~99
**API Endpoint:** `POST /api/v1/reminders/toggle`
**Integration:** Email/SMS notification service (SendGrid, Twilio)

---

## 8. Playbook Integration API

### Add Template Hook
**Location:** `/components/PlaybookIntegration.tsx` - Line ~119
**API Endpoint:** `POST /api/v1/playbook/templates`

### Detect Deviations Hook
**API Endpoint:** `POST /api/v1/playbook/analyze-deviations`
**Process:** Compare document clauses against user playbook templates

---

## 9. Risk Scoring Configuration API

### Save Risk Profile Hook
**Location:** `/components/CustomRiskScoring.tsx` - Line ~55
**API Endpoint:** `PUT /api/v1/users/{id}/risk-profile`
**Payload:**
```json
{
  "profile": "startup|enterprise|balanced|custom",
  "thresholds": {
    "noncompete": { "low": 6, "medium": 12, "high": 18 },
    ...
  }
}
```

---

## 10. Glossary & Knowledge Base API

### Search Terms Hook
**Location:** `/components/GlossaryKnowledgeBase.tsx` - Line ~87
**API Endpoint:** `GET /api/v1/glossary/search?q={term}`
**Response:** Matching legal terms with definitions

### AI Explanation Hook
**API Endpoint:** `POST /api/v1/glossary/ai-explain`
**External AI:** LLM for deep-dive legal explanations

---

## 11. Translation API

### Translate Document Hook
**Location:** `/components/LanguageTranslator.tsx`
**API Endpoint:** `POST /api/v1/translate`
**External Service:** Google Cloud Translation API or DeepL API
**Payload:**
```json
{
  "documentId": "uuid",
  "targetLanguage": "es|fr|de|zh",
  "preserveLegalTerms": true
}
```

---

## 12. Citation Extraction API

### Extract Citations Hook
**Location:** `/components/CitationExtractor.tsx`
**API Endpoint:** `POST /api/v1/ai/extract-citations`
**ML Model:** Legal citation recognition model
**External API:** CourtListener API for case law lookups

---

## 13. Voice Call Agent API (NEW)

### Initiate Call Hook
**Location:** `/components/CallAgent.tsx`
**API Endpoint:** `POST /api/v1/voice/initiate-call`
**External Service:** Twilio Voice API or AWS Connect
**Payload:**
```json
{
  "userId": "uuid",
  "documentId": "uuid",
  "query": "string"
}
```

### Voice Recognition
**API Endpoint:** WebSocket to speech-to-text service
**External Service:** Google Speech-to-Text or AssemblyAI

### Voice Response
**API Endpoint:** Text-to-Speech for agent responses
**External Service:** ElevenLabs or Google TTS

---

## Webhook Endpoints (Backend to Frontend)

### Document Processing Complete
`POST /webhooks/document-ready`
- Notify user when document analysis is complete

### Risk Alert
`POST /webhooks/risk-alert`
- Notify when high-risk clause detected

### Obligation Reminder
`POST /webhooks/obligation-reminder`
- Trigger notification before deadline

---

## Authentication & Security

### OAuth Providers
- Google OAuth 2.0 (Already integrated in Login.tsx)
- Microsoft Azure AD (Optional)
- SSO Enterprise (Optional)

### API Authentication
- Bearer Token in Authorization header
- JWT tokens with 24-hour expiry
- Refresh token rotation

### Rate Limiting
- 100 requests per minute per user
- 1000 requests per day for free tier

---

## Database Triggers

### Auto-save Document Metadata
- Trigger on document upload completion
- Store: filename, size, type, upload date, user ID

### Analytics Tracking
- Track all user interactions for insights dashboard
- Store: action type, timestamp, document ID, success/failure

---

## External API Keys (Server Environment Variables)

```env
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=...
GOOGLE_CLOUD_API_KEY=...
TWILIO_ACCOUNT_SID=...
TWILIO_AUTH_TOKEN=...
SENDGRID_API_KEY=...
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
```

---

## Notes for Backend Developers

1. All API calls should have proper error handling with user-friendly messages
2. Implement retry logic for failed AI API calls
3. Use background jobs for long-running tasks (document analysis, bulk processing)
4. Implement caching for frequently accessed data (glossary terms, user profiles)
5. Log all API calls for debugging and analytics
6. Implement GDPR-compliant data handling for privacy mode
7. Use CDN for document storage and retrieval
8. Implement file size limits and virus scanning on upload

---

## ⚠️ REMINDER: HIDE THIS FILE BEFORE PRODUCTION DEPLOYMENT
