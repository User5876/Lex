# Guide to Removing Dummy Data and Connecting to Backend API

This guide provides instructions for replacing all dummy/mock data in LexiSummarize with real backend API calls.

## ✅ Completed Updates

### 1. **API Service Configuration** (`/services/api.ts`)
- ✅ Added dynamic API configuration with `updateAPIConfig()` and `getAPIConfig()`
- ✅ Backend URL can now be changed at runtime via `localStorage`
- ✅ Added `settingsAPI.updateAPIConnection()` to update and test API endpoints
- ✅ All API methods are ready for backend integration

### 2. **CallAgent Component** (`/components/CallAgent.tsx`)
- ✅ Removed video call functionality (voice-only now)
- ✅ Integrated with `callAPI.initiateCall()` and `callAPI.endCall()`
- ✅ Removed video toggle button from active call controls
- ✅ Updated UI to remove video call option from initial screen

### 3. **Dashboard Component** (`/components/Dashboard.tsx`)
- ✅ Removed `mockDocuments` array
- ✅ Added `useEffect` to fetch documents from `documentAPI.list()`
- ✅ Integrated file upload with `documentAPI.upload()`
- ✅ Added loading states and empty states
- ✅ Real-time document list updates after upload

## 🔄 Components Requiring Updates

### Analytics Component (`/components/Analytics.tsx`)

**Dummy Data to Remove:**
- `documentStats` - Monthly document statistics
- `documentTypes` - Document type breakdown
- `topKeywords` - Keyword frequency data
- `recentDocuments` - Recent document list

**API Integration:**
```typescript
import { analyticsAPI } from "../services/api";

// Replace with:
const [stats, setStats] = useState([]);
const [types, setTypes] = useState([]);
const [keywords, setKeywords] = useState([]);
const [recentDocs, setRecentDocs] = useState([]);

useEffect(() => {
  const fetchAnalytics = async () => {
    const overview = await analyticsAPI.getOverview();
    setStats(overview.documentStats);
    setTypes(overview.documentTypes);
    setKeywords(overview.topKeywords);
    setRecentDocs(overview.recentDocuments);
  };
  fetchAnalytics();
}, []);
```

### SummaryResults Component (`/components/SummaryResults.tsx`)

**Dummy Data:**
- `legalClauses` - Array of document clauses

**API Integration:**
```typescript
import { analysisAPI } from "../services/api";

const [clauses, setClauses] = useState([]);

useEffect(() => {
  const fetchClauses = async () => {
    const response = await analysisAPI.getClauses(documentId);
    setClauses(response.clauses);
  };
  fetchClauses();
}, [documentId]);
```

### ChatAssistant Component (`/components/ChatAssistant.tsx`)

**Dummy Data:**
- `mockResponses` - Predefined chat responses

**API Integration:**
```typescript
import { chatAPI } from "../services/api";

const handleSendMessage = async (message: string) => {
  try {
    const response = await chatAPI.sendMessage(documentId, message, conversationId);
    setMessages(prev => [...prev, { role: 'assistant', content: response.response }]);
    setConversationId(response.conversationId);
  } catch (error) {
    toast.error("Failed to send message");
  }
};
```

### ClauseDetector Component (`/components/ClauseDetector.tsx`)

**Dummy Data:**
- `detectedClauses` - Array of clause detections

**API Integration:**
```typescript
const [clauses, setClauses] = useState([]);

useEffect(() => {
  const fetchClauses = async () => {
    const response = await analysisAPI.getClauses(documentId);
    setClauses(response.clauses);
  };
  fetchClauses();
}, [documentId]);
```

### RiskAnalysis Component (`/components/RiskAnalysis.tsx`)

**Dummy Data:**
- `sentimentData` - Sentiment analysis pie chart
- `riskData` - Risk score data
- `compressionData` - Compression statistics

**API Integration:**
```typescript
const [sentiment, setSentiment] = useState([]);
const [risk, setRisk] = useState({});
const [compression, setCompression] = useState([]);

useEffect(() => {
  const fetchRiskAnalysis = async () => {
    const sentimentResp = await analysisAPI.getSentimentAnalysis(documentId);
    const riskResp = await analysisAPI.getRiskAnalysis(documentId);
    
    setSentiment(sentimentResp.data);
    setRisk(riskResp);
  };
  fetchRiskAnalysis();
}, [documentId]);
```

### LanguageTranslator Component (`/components/LanguageTranslator.tsx`)

**Dummy Data:**
- `languages` - Array of supported languages

**API Integration:**
```typescript
const [languages, setLanguages] = useState([]);

useEffect(() => {
  const fetchLanguages = async () => {
    const response = await translationAPI.getSupportedLanguages();
    setLanguages(response.languages);
  };
  fetchLanguages();
}, []);

const handleTranslate = async () => {
  const response = await translationAPI.translate(documentId, targetLanguage);
  setTranslatedText(response.translatedText);
};
```

### CitationExtractor Component (`/components/CitationExtractor.tsx`)

**Dummy Data:**
- `citations` - Array of legal citations

**API Integration:**
```typescript
const [citations, setCitations] = useState([]);

useEffect(() => {
  const fetchCitations = async () => {
    const response = await analysisAPI.getCitations(documentId);
    setCitations(response.citations);
  };
  fetchCitations();
}, [documentId]);
```

### VersionComparison Component (`/components/VersionComparison.tsx`)

**Dummy Data:**
- `mockDifferences` - Version comparison differences

**API Integration:**
```typescript
const [differences, setDifferences] = useState([]);

const handleCompare = async (versionIds: string[]) => {
  const response = await analysisAPI.compareVersions(documentId, versionIds);
  setDifferences(response.differences);
};
```

### ObligationTracker Component (`/components/ObligationTracker.tsx`)

**Dummy Data:**
- `mockObligations` - Array of obligations

**API Integration:**
```typescript
const [obligations, setObligations] = useState([]);

useEffect(() => {
  const fetchObligations = async () => {
    const response = await analysisAPI.getObligations(documentId);
    setObligations(response.obligations);
  };
  fetchObligations();
}, [documentId]);
```

### PlaybookIntegration Component (`/components/PlaybookIntegration.tsx`)

**Dummy Data:**
- `mockTemplates` - Clause templates
- `mockDeviations` - Playbook deviations

**API Integration:**
```typescript
const [templates, setTemplates] = useState([]);
const [deviations, setDeviations] = useState([]);

useEffect(() => {
  const fetchPlaybooks = async () => {
    const response = await playbookAPI.list();
    setTemplates(response.playbooks);
  };
  fetchPlaybooks();
}, []);
```

### BulkAnalysis Component (`/components/BulkAnalysis.tsx`)

**Dummy Data:**
- `mockDocuments` - Array of documents for bulk analysis
- `clauseTypeData` - Clause type statistics

**API Integration:**
```typescript
const handleBulkAnalyze = async (documentIds: string[]) => {
  const response = await analysisAPI.bulkAnalyze(documentIds);
  setResults(response.results);
  setClauseTypeData(response.clauseTypeBreakdown);
};
```

### CustomRiskScoring Component (`/components/CustomRiskScoring.tsx`)

**Dummy Data:**
- `defaultThresholds` - Risk scoring thresholds

**API Integration:**
```typescript
const [profiles, setProfiles] = useState([]);

useEffect(() => {
  const fetchProfiles = async () => {
    const response = await riskScoringAPI.listProfiles();
    setProfiles(response.profiles);
  };
  fetchProfiles();
}, []);
```

### GlossaryKnowledgeBase Component (`/components/GlossaryKnowledgeBase.tsx`)

**Dummy Data:**
- `glossaryTerms` - Array of legal terms

**API Integration:**
```typescript
const [terms, setTerms] = useState([]);

const handleSearch = async (query: string) => {
  const response = await glossaryAPI.search(query);
  setTerms(response.terms);
};
```

### InsightsDashboard Component (`/components/InsightsDashboard.tsx`)

**Dummy Data:**
- `overviewStats` - Dashboard statistics
- `clauseTypeBreakdown` - Clause type data
- `riskDistribution` - Risk level distribution
- `recentActivity` - Recent activity log

**API Integration:**
```typescript
useEffect(() => {
  const fetchInsights = async () => {
    const overview = await analyticsAPI.getOverview();
    setOverviewStats(overview.stats);
    setClauseTypes(overview.clauseTypeBreakdown);
    setRiskDistribution(overview.riskDistribution);
    setRecentActivity(overview.recentActivity);
  };
  fetchInsights();
}, []);
```

### TeamCollaboration Component (`/components/TeamCollaboration.tsx`)

**Dummy Data:**
- `initialTeamMembers` - Team member list
- `initialComments` - Comment thread

**API Integration:**
```typescript
const [members, setMembers] = useState([]);
const [comments, setComments] = useState([]);

useEffect(() => {
  const fetchTeamData = async () => {
    const response = await teamAPI.getMembers();
    setMembers(response.members);
  };
  fetchTeamData();
}, []);
```

## 📝 How to Update Backend API Endpoint

Users can update the backend API endpoint in two ways:

### Method 1: Environment Variable
Create a `.env` file in the root directory:
```
VITE_API_BASE_URL=https://your-backend-api.com/v1
```

### Method 2: Runtime Configuration (Programmatic)
Add this to your Settings component:

```typescript
import { updateAPIConfig, getAPIConfig } from "../services/api";

const [apiUrl, setApiUrl] = useState(getAPIConfig().baseUrl);

const handleUpdateAPI = async () => {
  const result = await settingsAPI.updateAPIConnection({
    baseUrl: apiUrl,
    timeout: 30000
  });
  
  if (result.success) {
    toast.success("API connection updated successfully");
  } else {
    toast.error("Failed to connect to API");
  }
};
```

### Method 3: LocalStorage (Manual)
```javascript
localStorage.setItem('api_base_url', 'https://your-backend-api.com/v1');
```

## 🔒 Authentication

All API requests automatically include the authentication token from localStorage:

```typescript
// Login and store token
const response = await authAPI.login(email, password);
setAuthToken(response.token);

// Token is automatically included in all subsequent requests

// Logout and clear token
await authAPI.logout();
clearAuthToken();
```

## 🔄 Testing API Connection

Test if the backend is reachable:

```typescript
import { settingsAPI } from "../services/api";

const testConnection = async () => {
  const result = await settingsAPI.updateAPIConnection({
    baseUrl: "https://your-api.com/v1"
  });
  
  if (result.success) {
    console.log("✅ Backend connected successfully");
  } else {
    console.error("❌ Failed to connect:", result.message);
  }
};
```

## 📋 Quick Reference: API Endpoints

All endpoints are documented in `/BACKEND_API_INTEGRATION.md` with:
- Full endpoint URLs
- Request/response formats
- Required parameters
- Authentication requirements
- Error handling

## 🚀 Next Steps

1. Update your backend API URL using one of the methods above
2. Systematically go through each component listed in this guide
3. Replace dummy data arrays with `useState` and API calls in `useEffect`
4. Add loading and error states for better UX
5. Test each feature with your backend
6. Remove console.log statements and add proper error handling

## ⚠️ Important Notes

- All API calls use async/await and should be wrapped in try-catch blocks
- Always show loading states while fetching data
- Handle errors gracefully with toast notifications
- The API service automatically handles authentication tokens
- Requests timeout after 30 seconds (configurable)
