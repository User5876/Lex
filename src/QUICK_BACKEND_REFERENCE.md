# Quick Backend Integration Reference
## For Backend Developers

This is a condensed reference guide for integrating backend APIs with the LexiSummarize frontend.

---

## 🎯 Critical API Endpoints

### 1. Document Upload & Analysis
```javascript
// File: /components/Dashboard.tsx - Line 64-90

POST /api/documents/upload
FormData {
  file: File,
  userId: string
}
→ Returns: { documentId, status, estimatedTime }

POST /api/documents/{documentId}/summarize
{
  summaryLength: "short|medium|detailed",
  tone: "professional|simplified",
  extractClauses: true
}
→ Returns: { summary, keyPoints, clauses, riskScore }
```

### 2. AI Chat
```javascript
// File: /components/ChatAssistant.tsx - Line 111

POST /api/chat/message
{
  message: string,
  documentId: string,
  agentType: "general|compliance|negotiation",
  conversationId: string,
  privacyMode: boolean
}
→ Returns: { response, citation, confidence }
```

### 3. Call Agent
```javascript
// File: /components/CallAgent.tsx - Line 28, 55, 68

POST /api/support/initiate-call
{
  callType: "voice|video",
  userId: string,
  documentContext?: string
}
→ Returns: { callId, agentId, status }

POST /api/support/toggle-mute
{ callId: string, muted: boolean }

POST /api/support/end-call
{ callId: string, duration: number }
```

### 4. Export Document
```javascript
// File: /components/ExportOptions.tsx

POST /api/documents/{documentId}/export
{
  format: "pdf|docx|txt|json",
  includeOriginal: boolean,
  includeSummary: boolean,
  includeClauses: boolean
}
→ Returns: { downloadUrl, expiresAt }
```

### 5. Version Comparison
```javascript
// File: /components/VersionComparison.tsx - Line 84

POST /api/documents/compare
{
  document1Id: string,
  document2Id: string,
  comparisonType: "detailed"
}
→ Returns: { differences: [...], stats }
```

### 6. Obligation Extraction
```javascript
// File: /components/ObligationTracker.tsx - Line 99

POST /api/documents/{documentId}/extract-obligations
→ Returns: {
  obligations: [
    { type, date, description, priority }
  ]
}

POST /api/obligations/{obligationId}/reminder
{ enabled: boolean, reminderDate: string }
```

### 7. Playbook Analysis
```javascript
// File: /components/PlaybookIntegration.tsx - Line 119

POST /api/playbook/analyze-deviations
{
  documentId: string,
  playbookId: string
}
→ Returns: { deviations: [...], compliance% }

POST /api/playbook/templates
{
  title: string,
  category: string,
  standardText: string,
  riskLevel: string,
  notes: string
}
```

### 8. Bulk Analysis
```javascript
// File: /components/BulkAnalysis.tsx - Line 51

POST /api/documents/bulk-upload
FormData with multiple files
→ Returns: { batchId, documents: [...] }

GET /api/documents/batch/{batchId}/insights
→ Returns: { aggregatedInsights, clauseDistribution }
```

### 9. Risk Scoring
```javascript
// File: /components/CustomRiskScoring.tsx - Line 106

PUT /api/settings/risk-profile
{
  profile: "startup|enterprise|balanced",
  thresholds: [
    { id, lowThreshold, mediumThreshold, highThreshold }
  ]
}
```

### 10. Analytics Dashboard
```javascript
// File: /components/InsightsDashboard.tsx

GET /api/analytics/dashboard
→ Returns: {
  totalDocuments,
  totalClauses,
  avgRiskScore,
  timeSaved,
  clauseTypeBreakdown,
  recentActivity
}
```

---

## 🔄 WebSocket Events

```javascript
// Connection
const ws = new WebSocket('wss://api.lexisummarize.com/ws');

// Events to handle
ws.on('document.processing', (data) => {
  // Update progress: { documentId, progress%, status }
});

ws.on('document.complete', (data) => {
  // Analysis finished: { documentId, summary, clauses }
});

ws.on('chat.message', (data) => {
  // Real-time chat: { message, citation }
});

ws.on('notification.new', (data) => {
  // System notification: { type, message }
});
```

---

## 🔐 Authentication

All requests require JWT token in Authorization header:

```javascript
headers: {
  'Authorization': `Bearer ${jwtToken}`,
  'Content-Type': 'application/json'
}

// Google OAuth flow
POST /api/auth/google
{
  code: string,
  redirectUri: string
}
→ Returns: { accessToken, refreshToken, user }

// Session validation
GET /api/auth/session
→ Returns: { user, expiresAt }

// Token refresh (automatic on 401)
POST /api/auth/refresh
{ refreshToken: string }
→ Returns: { accessToken }
```

---

## 📦 Request/Response Format

### Standard Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed",
  "timestamp": "2025-11-15T10:00:00Z"
}
```

### Standard Error Response
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input",
    "details": { ... }
  },
  "timestamp": "2025-11-15T10:00:00Z"
}
```

---

## 🚨 Error Codes to Handle

Frontend will display appropriate messages for these codes:

- `401` - Redirect to login
- `403` - Show "Upgrade to Premium" modal
- `429` - Show "Rate limit exceeded. Try again in X minutes"
- `500` - Show "Server error. Please try again"
- `503` - Show "System maintenance. Back soon"

---

## 📊 Rate Limits (Frontend will respect these)

```javascript
// Free Tier
- Upload: 10 documents/hour
- Summarize: 50 requests/day
- Chat: 100 messages/day
- Export: 20 exports/day

// Premium Tier
- Unlimited
```

---

## 🎨 Frontend Toast Notifications

Backend should return these fields for toast display:

```json
{
  "success": true,
  "toast": {
    "type": "success|error|info|warning",
    "title": "Document uploaded",
    "message": "Processing started"
  }
}
```

Frontend will automatically display using:
```javascript
toast.success("Document uploaded");
toast.error("Upload failed");
toast.info("Processing...");
toast.warning("Large file detected");
```

---

## 📝 Key Frontend Files with Backend Hooks

| File | Primary Hook | Line # |
|------|-------------|--------|
| `Dashboard.tsx` | Upload | 64 |
| `ChatAssistant.tsx` | Chat | 111 |
| `CallAgent.tsx` | Call | 28 |
| `ExportOptions.tsx` | Export | Various |
| `VersionComparison.tsx` | Compare | 84 |
| `ObligationTracker.tsx` | Extract | 99 |
| `PlaybookIntegration.tsx` | Analyze | 119 |
| `BulkAnalysis.tsx` | Bulk Upload | 51 |
| `CustomRiskScoring.tsx` | Save Config | 106 |
| `InsightsDashboard.tsx` | Get Stats | Page Load |

---

## 🔧 Environment Variables Needed

```env
# OpenAI
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4

# Google OAuth
GOOGLE_OAUTH_CLIENT_ID=...
GOOGLE_OAUTH_CLIENT_SECRET=...
GOOGLE_REDIRECT_URI=...

# Database
DATABASE_URL=postgresql://...
DATABASE_POOL_SIZE=20

# Redis (for caching & sessions)
REDIS_URL=redis://...

# AWS S3 (document storage)
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=lexisummarize-docs
AWS_REGION=us-east-1

# Translation
DEEPL_API_KEY=...

# Voice Synthesis
ELEVENLABS_API_KEY=...

# Payment
STRIPE_SECRET_KEY=sk_live_...

# WebSocket
WS_PORT=8080

# Security
JWT_SECRET=...
JWT_EXPIRY=1h
REFRESH_TOKEN_EXPIRY=30d

# Monitoring
SENTRY_DSN=...
DATADOG_API_KEY=...
```

---

## 🏃 Quick Start for Backend Dev

1. **Clone backend repo**
2. **Set environment variables**
3. **Start services:**
   ```bash
   # PostgreSQL
   docker run -d -p 5432:5432 postgres:15
   
   # Redis
   docker run -d -p 6379:6379 redis:7
   
   # Start backend
   npm run dev
   ```

4. **Test endpoints:**
   ```bash
   # Health check
   curl http://localhost:3001/health
   
   # Upload test
   curl -X POST http://localhost:3001/api/documents/upload \
     -H "Authorization: Bearer $TOKEN" \
     -F "file=@test.pdf"
   ```

5. **Connect frontend:**
   ```bash
   # Frontend .env
   VITE_API_URL=http://localhost:3001
   VITE_WS_URL=ws://localhost:8080
   ```

---

## 🐛 Debugging Tips

### Check Frontend Console
- All API calls logged
- Look for `// Backend API Hook:` comments
- Network tab shows request/response

### Common Issues
1. **CORS errors** - Add frontend URL to backend CORS whitelist
2. **401 errors** - Check JWT token validity
3. **File upload fails** - Check file size limits (50MB)
4. **WebSocket disconnect** - Implement reconnection logic

### Frontend Mock Data
All components have mock data for testing without backend:
- `mockDocuments`, `mockSummary`, `mockClauses`, etc.
- Can be used for backend response format reference

---

## 📞 Support Integration

For Call Agent feature:
```javascript
// Option 1: Twilio Integration
const twilio = require('twilio');
const client = twilio(accountSid, authToken);

// Option 2: Agora.io (video/audio)
const agora = require('agora-access-token');

// Option 3: Custom WebRTC
// Use socket.io for signaling
```

---

## ✅ Backend Checklist

- [ ] All endpoints implemented
- [ ] Database migrations run
- [ ] Redis connected
- [ ] S3 bucket configured
- [ ] OpenAI API key working
- [ ] Google OAuth configured
- [ ] WebSocket server running
- [ ] Rate limiting enabled
- [ ] Error handling complete
- [ ] Logging configured
- [ ] Tests passing
- [ ] Documentation updated

---

**For detailed API specs, see `/BACKEND_API_INTEGRATION.md`**

**For full implementation details, see `/IMPLEMENTATION_SUMMARY.md`**
