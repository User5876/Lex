# Backend API Integration Notes
## ⚠️ HIDDEN LAYER - DO NOT EXPOSE IN UI

This document contains backend integration points for LexiSummarize. All API calls are handled server-side with no visible UI elements.

---

## 1. Document Upload & Processing

### Upload Button Hook
**Location:** `/components/Dashboard.tsx` - File upload area  
**Trigger:** User clicks upload or drags file  
**API Endpoint:** `POST /api/documents/upload`  
**Payload:**
```json
{
  "file": "binary_file_data",
  "userId": "user_id",
  "fileName": "string",
  "fileType": "pdf|docx|txt"
}
```
**Response:**
```json
{
  "documentId": "doc_123",
  "status": "processing",
  "estimatedTime": 120
}
```
**Webhook:** `POST /webhooks/upload-complete` triggers when processing finishes

---

## 2. AI Summarization

### Summarize Button Hook
**Location:** `/components/Dashboard.tsx` - After document upload  
**Trigger:** User clicks "Analyze Document"  
**API Endpoint:** `POST /api/documents/{documentId}/summarize`  
**Payload:**
```json
{
  "documentId": "doc_123",
  "summaryLength": "short|medium|detailed",
  "tone": "professional|simplified",
  "extractClauses": true
}
```
**Response:**
```json
{
  "summary": {
    "overview": "string",
    "keyPoints": ["string"],
    "clauses": [...],
    "riskScore": 65,
    "processingTime": 2.3
  }
}
```
**External APIs Used:**
- OpenAI GPT-4 API for summarization
- Custom ML model for clause extraction
- NLP service for legal entity recognition

---

## 3. Smart Clause Detection

### Quick Clause Items Hook
**Location:** `/components/EnhancedSummaryResults.tsx` - Expandable clauses  
**Trigger:** User expands clause for more info  
**API Endpoint:** `GET /api/documents/{documentId}/clauses/{clauseId}/details`  
**Response:**
```json
{
  "clauseId": "clause_123",
  "explanation": "string",
  "riskAnalysis": {...},
  "relatedRegulations": [...],
  "suggestions": [...]
}
```

**Location:** `/components/ClauseDetector.tsx` - Risk analysis  
**API Endpoint:** `POST /api/clauses/analyze-risk`  

---

## 4. AI Chat Assistant

### Chat Input Hook
**Location:** `/components/ChatAssistant.tsx` - Message input  
**Trigger:** User sends message  
**API Endpoint:** `POST /api/chat/message`  
**Payload:**
```json
{
  "message": "string",
  "documentId": "doc_123",
  "agentType": "general|compliance|negotiation",
  "conversationId": "conv_123",
  "privacyMode": false
}
```
**Response:**
```json
{
  "response": "string",
  "citation": "Section 5",
  "confidence": 0.95,
  "followUpQuestions": [...]
}
```
**External APIs:**
- OpenAI Chat Completion API
- Vector database for document context (Pinecone/Weaviate)
- Custom legal knowledge base

**Streaming Support:** WebSocket connection for real-time responses

---

## 5. Document Export

### Download/Export Button Hook
**Location:** `/components/ExportOptions.tsx` - Export buttons  
**Trigger:** User clicks export option  
**API Endpoint:** `POST /api/documents/{documentId}/export`  
**Payload:**
```json
{
  "format": "pdf|docx|txt|json",
  "includeOriginal": true,
  "includeSummary": true,
  "includeClauses": true,
  "includeAnalysis": true
}
```
**Response:**
```json
{
  "downloadUrl": "https://cdn.../export_doc.pdf",
  "expiresAt": "2025-11-15T10:00:00Z"
}
```

---

## 6. Version Comparison

### Compare Documents Hook
**Location:** `/components/VersionComparison.tsx` - Compare button  
**API Endpoint:** `POST /api/documents/compare`  
**Payload:**
```json
{
  "document1Id": "doc_123",
  "document2Id": "doc_456",
  "comparisonType": "detailed"
}
```
**External API:** Diff algorithm service for text comparison

---

## 7. Obligation Tracker

### Extract Deadlines Hook
**Location:** `/components/ObligationTracker.tsx` - Auto-extraction  
**API Endpoint:** `POST /api/documents/{documentId}/extract-obligations`  
**Response:**
```json
{
  "obligations": [
    {
      "type": "renewal|termination|notice",
      "date": "2025-12-31",
      "description": "string",
      "priority": "high|medium|low"
    }
  ]
}
```
**External API:** NLP date extraction service

### Set Reminder Hook
**API Endpoint:** `POST /api/obligations/{obligationId}/reminder`  
**Integration:** Calendar API (Google Calendar, Outlook)

---

## 8. Playbook Integration

### Analyze Deviations Hook
**Location:** `/components/PlaybookIntegration.tsx` - Upload document  
**API Endpoint:** `POST /api/playbook/analyze-deviations`  
**Payload:**
```json
{
  "documentId": "doc_123",
  "playbookId": "playbook_456"
}
```

### Save Template Hook
**API Endpoint:** `POST /api/playbook/templates`  

---

## 9. Bulk Analysis

### Bulk Upload Hook
**Location:** `/components/BulkAnalysis.tsx` - Multi-upload  
**API Endpoint:** `POST /api/documents/bulk-upload`  
**Payload:** FormData with multiple files  
**Response:**
```json
{
  "batchId": "batch_123",
  "documents": [
    {"id": "doc_1", "status": "queued"},
    {"id": "doc_2", "status": "queued"}
  ]
}
```
**Webhook:** `POST /webhooks/batch-complete`

### Aggregated Insights Hook
**API Endpoint:** `GET /api/documents/batch/{batchId}/insights`  

---

## 10. Language Translation

### Translate Hook
**Location:** `/components/LanguageTranslator.tsx` - Translate button  
**API Endpoint:** `POST /api/documents/{documentId}/translate`  
**Payload:**
```json
{
  "targetLanguage": "es|fr|de|zh|ar|ja",
  "sections": ["summary", "clauses", "full"]
}
```
**External APIs:**
- Google Translate API
- DeepL API for legal accuracy
- Custom legal terminology database

---

## 11. Risk Scoring Configuration

### Save Risk Profile Hook
**Location:** `/components/CustomRiskScoring.tsx` - Save button  
**API Endpoint:** `PUT /api/settings/risk-profile`  

### Reanalyze with New Thresholds
**API Endpoint:** `POST /api/documents/{documentId}/reanalyze-risk`  

---

## 12. Analytics & Insights

### Dashboard Metrics Hook
**Location:** `/components/InsightsDashboard.tsx` - Page load  
**API Endpoint:** `GET /api/analytics/dashboard`  
**Response:**
```json
{
  "totalDocuments": 24,
  "totalClauses": 342,
  "avgRiskScore": 58,
  "timeSaved": "127 hours",
  "clauseTypeBreakdown": [...],
  "recentActivity": [...]
}
```

---

## 13. Citation Extraction

### Extract Citations Hook
**Location:** `/components/CitationExtractor.tsx` - Auto-extraction  
**API Endpoint:** `POST /api/documents/{documentId}/extract-citations`  
**External API:** Legal citation database (Caselaw Access Project, CourtListener)

---

## 14. Voice Explanation

### Text-to-Speech Hook
**Location:** `/components/VoiceExplanation.tsx` - Play button  
**API Endpoint:** `POST /api/voice/synthesize`  
**Payload:**
```json
{
  "text": "string",
  "voice": "professional|conversational",
  "speed": 1.0
}
```
**External API:** 
- ElevenLabs API for natural voice
- Google Cloud Text-to-Speech

---

## 15. Team Collaboration

### Share Document Hook
**Location:** `/components/TeamCollaboration.tsx` - Share button  
**API Endpoint:** `POST /api/documents/{documentId}/share`  

### Add Comment Hook
**API Endpoint:** `POST /api/documents/{documentId}/comments`  

---

## 16. Document Generator

### Generate Contract Hook
**Location:** `/components/DocumentGenerator.tsx` - Generate button  
**API Endpoint:** `POST /api/documents/generate`  
**External API:** Template rendering service

---

## Authentication & Security

### Google OAuth Hook
**Location:** `/components/Login.tsx` - Google sign-in button  
**API Endpoint:** `POST /api/auth/google`  
**Flow:** OAuth 2.0 authorization code flow  
**External API:** Google Identity Platform

### Session Management
**API Endpoint:** `GET /api/auth/session`  
**Refresh Token:** Automatic refresh on 401 responses

---

## Webhooks & Real-time Updates

### WebSocket Connection
**Endpoint:** `wss://api.lexisummarize.com/ws`  
**Events:**
- `document.processing` - Processing status updates
- `document.complete` - Analysis complete
- `chat.message` - Real-time chat responses
- `notification.new` - System notifications

---

## Rate Limiting & Quotas

**Upload:** 10 documents per hour (free tier)  
**Summarization:** 50 requests per day  
**Chat:** 100 messages per day  
**Export:** 20 exports per day  

**Premium Tier:** Unlimited usage

---

## Error Handling

All API calls should handle:
- **401 Unauthorized** - Redirect to login
- **403 Forbidden** - Show upgrade prompt
- **429 Too Many Requests** - Show rate limit message
- **500 Server Error** - Show generic error with retry
- **503 Service Unavailable** - Show maintenance message

---

## Environment Variables (Backend Only)

```env
OPENAI_API_KEY=sk-...
GOOGLE_OAUTH_CLIENT_ID=...
GOOGLE_OAUTH_CLIENT_SECRET=...
DATABASE_URL=postgresql://...
REDIS_URL=redis://...
AWS_S3_BUCKET=lexisummarize-docs
DEEPL_API_KEY=...
ELEVENLABS_API_KEY=...
STRIPE_SECRET_KEY=sk_live_...
WEBHOOK_SECRET=whsec_...
```

---

## Monitoring & Logging

**Analytics Events:**
- `document_uploaded`
- `summary_generated`
- `chat_message_sent`
- `export_downloaded`
- `feature_used`

**Error Tracking:** Sentry integration  
**Performance Monitoring:** DataDog APM  
**Uptime Monitoring:** Pingdom

---

## Security Notes

1. All file uploads scanned for malware (ClamAV)
2. Documents encrypted at rest (AES-256)
3. API keys rotated every 90 days
4. HTTPS only (TLS 1.3)
5. Rate limiting on all endpoints
6. CORS restricted to app domain
7. JWT tokens expire after 1 hour
8. Refresh tokens expire after 30 days
9. All PII anonymized in analytics
10. GDPR compliant data deletion

---

## Deployment Pipeline

**Staging:** Push to `develop` branch  
**Production:** Push to `main` branch  
**Auto-deploy:** Via GitHub Actions  
**Rollback:** One-click rollback available  

---

## Support Escalation

**L1 Support:** Chatbot (frontend)  
**L2 Support:** Call agent (phone/video)  
**L3 Support:** Engineering team  
**SLA:** 24h response time (premium)

---

**Last Updated:** November 15, 2025  
**Version:** 1.0.0  
**Status:** Active
