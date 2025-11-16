# 🚀 LexiSummarize - Quick Start Guide

## 🎯 Your Backend Integration in 3 Steps

### Step 1: Configure Backend URL ⚙️

**Choose ONE method:**

#### A. Settings UI (Easiest) 👍
1. Open app → Go to **Settings**
2. Find **"Backend API Configuration"** section
3. Enter your API URL: `https://api.your-domain.com/v1`
4. Click **"Test Connection"**
5. ✅ Done! (if you see green checkmark)

#### B. Environment Variable (.env file)
```bash
VITE_API_BASE_URL=https://api.your-domain.com/v1
```

#### C. Code (Programmatic)
```typescript
import { updateAPIConfig } from "./services/api";
updateAPIConfig({ baseUrl: 'https://api.your-domain.com/v1' });
```

---

### Step 2: Test It Works ✅

```typescript
import { documentAPI, authAPI } from "./services/api";

// Test login
const auth = await authAPI.login('user@test.com', 'password');
console.log('✅ Logged in:', auth.token);

// Test document listing
const docs = await documentAPI.list({ limit: 5 });
console.log('✅ Documents:', docs);
```

---

### Step 3: Remove Dummy Data 🗑️

**Three components already done:**
- ✅ Dashboard (real document upload/listing)
- ✅ CallAgent (real voice calls, no video)
- ✅ Settings (API configuration UI)

**To update remaining components:**

Open `/REMOVE_DUMMY_DATA_GUIDE.md` and follow the pattern:

```typescript
// BEFORE (dummy data)
const mockData = [{ id: 1, name: "Test" }];

// AFTER (real API)
const [data, setData] = useState([]);

useEffect(() => {
  const fetchData = async () => {
    const response = await someAPI.getData();
    setData(response.data);
  };
  fetchData();
}, []);
```

---

## 📋 What Changed?

### ❌ Removed
- Video calling (voice only now)
- All dummy data in Dashboard
- Mock documents array

### ✅ Added
- Custom API endpoint configuration UI
- Real document upload via API
- Real voice calling via API
- Dynamic backend URL (change anytime)
- Connection test button

---

## 🎨 Settings UI Preview

```
┌────────────────────────────────────────────┐
│ ⚙️ Settings                                │
├────────────────────────────────────────────┤
│ ...                                        │
│                                            │
│ 🖥️ Backend API Configuration              │
│ ┌────────────────────────────────────────┐ │
│ │ API Endpoint URL                       │ │
│ │ https://api.your-domain.com/v1  [Test]│ │
│ └────────────────────────────────────────┘ │
│                                            │
│ ✅ Connected successfully to backend      │
│                                            │
│ Current endpoint: https://api...          │
│ You can also use: VITE_API_BASE_URL       │
└────────────────────────────────────────────┘
```

---

## 🔧 Available API Methods

### Authentication
```typescript
authAPI.login(email, password)
authAPI.logout()
authAPI.register(email, password, name)
authAPI.verifyToken()
```

### Documents
```typescript
documentAPI.upload(file, options)
documentAPI.list(params)
documentAPI.get(documentId)
documentAPI.delete(documentId)
documentAPI.getSummary(documentId)
documentAPI.bulkUpload(files)
```

### Analysis
```typescript
analysisAPI.getClauses(documentId)
analysisAPI.getRiskAnalysis(documentId)
analysisAPI.getSentimentAnalysis(documentId)
analysisAPI.getObligations(documentId)
analysisAPI.compareDocuments(documentIds)
analysisAPI.compareVersions(documentId, versionIds)
```

### Chat
```typescript
chatAPI.sendMessage(documentId, message, conversationId)
chatAPI.getHistory(documentId)
```

### Voice Calling
```typescript
callAPI.initiateCall(documentId)
callAPI.endCall(callId)
callAPI.getCallHistory()
```

### Analytics
```typescript
analyticsAPI.getOverview(timeRange)
analyticsAPI.getUsageStats()
analyticsAPI.getRiskTrends(timeRange)
```

**See `/BACKEND_API_INTEGRATION.md` for complete list!**

---

## 🐛 Common Issues

### "Connection failed"
- ✅ Check backend is running
- ✅ Verify URL includes version (e.g., `/v1`)
- ✅ Check CORS is enabled on backend

### "Upload failed"
- ✅ Check file format (.pdf, .doc, .docx)
- ✅ Verify backend accepts multipart/form-data
- ✅ Check file size limits

### Documents not showing
- ✅ Refresh the page
- ✅ Check browser console for errors
- ✅ Verify authentication token is valid

---

## 📚 Documentation Files

| File | What's Inside |
|------|---------------|
| `CHANGES_SUMMARY.md` | What was changed (this update) |
| `REMOVE_DUMMY_DATA_GUIDE.md` | How to remove dummy data from 24 components |
| `API_INTEGRATION_SUMMARY.md` | Complete integration overview |
| `BACKEND_API_INTEGRATION.md` | Full API reference (endpoints, requests/responses) |
| `QUICK_START.md` | This file! |

---

## ✅ Quick Checklist

- [ ] Configure backend URL (Settings, .env, or code)
- [ ] Click "Test Connection" in Settings
- [ ] See green ✅ "Connected successfully" message
- [ ] Try uploading a document in Dashboard
- [ ] Test voice calling feature
- [ ] Follow `/REMOVE_DUMMY_DATA_GUIDE.md` for other components

---

## 🎉 You're Ready!

Your app now:
- 🔗 Connects to custom backend
- 📤 Uploads real documents
- 📞 Makes real voice calls
- 📊 Fetches real data
- ⚙️ Has user-friendly API config UI

**Next:** Remove dummy data from remaining components using the guide!

---

## 💡 Pro Tips

1. **Environment Variables**: Use `.env` for production deployments
2. **Testing**: Always click "Test Connection" after changing URL
3. **Auth Tokens**: Stored automatically in localStorage
4. **Timeouts**: Default 30s, change via `updateAPIConfig({ timeout: 45000 })`
5. **Error Handling**: All API calls should be wrapped in try-catch

---

## 🆘 Need Help?

1. Check browser console for errors
2. Read the detailed guides in `/REMOVE_DUMMY_DATA_GUIDE.md`
3. Review API specs in `/BACKEND_API_INTEGRATION.md`
4. Ensure backend matches expected request/response formats

---

**Happy coding! 🚀**
