# LexiSummarize - Architecture Overview

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        LexiSummarize Frontend                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────┐  ┌─────────────────┐  ┌────────────────┐ │
│  │   Components    │  │   Components    │  │   Components   │ │
│  │   (UI Layer)    │  │   (UI Layer)    │  │   (UI Layer)   │ │
│  ├─────────────────┤  ├─────────────────┤  ├────────────────┤ │
│  │ ✅ Dashboard    │  │ Settings        │  │ Analytics      │ │
│  │ ✅ CallAgent    │  │ FeatureHub      │  │ BulkAnalysis   │ │
│  │ Login           │  │ ChatAssistant   │  │ And 20 more... │ │
│  └────────┬────────┘  └────────┬────────┘  └────────┬───────┘ │
│           │                    │                    │          │
│           └────────────────────┼────────────────────┘          │
│                               │                                │
│  ┌────────────────────────────▼──────────────────────────────┐ │
│  │          API Service Layer (/services/api.ts)            │ │
│  ├──────────────────────────────────────────────────────────┤ │
│  │ • Dynamic Configuration (updateAPIConfig)                │ │
│  │ • Token Management (localStorage)                        │ │
│  │ • Request Handler (fetch with auth)                      │ │
│  │ • Error Handling & Timeouts                              │ │
│  │                                                           │ │
│  │ API Modules:                                             │ │
│  │ ✓ authAPI      ✓ documentAPI    ✓ analysisAPI          │ │
│  │ ✓ chatAPI      ✓ callAPI        ✓ analyticsAPI         │ │
│  │ ✓ playbookAPI  ✓ riskScoringAPI ✓ glossaryAPI          │ │
│  │ ✓ settingsAPI  ✓ teamAPI        ✓ webhookAPI           │ │
│  └────────────────────────────┬─────────────────────────────┘ │
│                               │                                │
└───────────────────────────────┼────────────────────────────────┘
                                │
                                │ HTTP/HTTPS
                                │ + Bearer Token
                                │
                    ┌───────────▼───────────┐
                    │                       │
                    │   Backend API URL     │
                    │   (Configurable)      │
                    │                       │
                    └───────────┬───────────┘
                                │
        ┌───────────────────────┼───────────────────────┐
        │                       │                       │
   ┌────▼─────┐          ┌─────▼──────┐         ┌────▼─────┐
   │  Your    │          │  Default   │         │ Custom   │
   │ Backend  │    OR    │  Backend   │    OR   │ Backend  │
   │ Server   │          │ (Stub/Mock)│         │ Service  │
   └──────────┘          └────────────┘         └──────────┘
```

## 🔄 Request Flow

### 1. User Action → API Call

```
User clicks button
    ↓
Component handler function
    ↓
Call API method (e.g., documentAPI.upload())
    ↓
API Service adds auth token
    ↓
fetch() with configured baseUrl
    ↓
Backend processes request
    ↓
Response returned
    ↓
Component updates state
    ↓
UI re-renders with new data
```

### 2. Configuration Flow

```
┌─────────────────────────────────────────────────────┐
│ Configuration Sources (Priority Order)              │
├─────────────────────────────────────────────────────┤
│ 1. updateAPIConfig({ baseUrl: '...' })             │ ← Runtime
│ 2. localStorage.getItem('api_base_url')            │ ← Persistent
│ 3. import.meta.env.VITE_API_BASE_URL               │ ← Build time
│ 4. Default: https://api.lexisummarize.com/v1       │ ← Fallback
└─────────────────────────────────────────────────────┘
```

## 📦 Component Integration Status

### ✅ Fully Integrated (Production Ready)

```
┌──────────────┐
│  Dashboard   │ ← documentAPI.upload()
│              │ ← documentAPI.list()
│              │ ← Real file upload
│              │ ← No dummy data
└──────────────┘

┌──────────────┐
│  CallAgent   │ ← callAPI.initiateCall()
│              │ ← callAPI.endCall()
│  (Voice only)│ ← No video support
│              │ ← No dummy data
└──────────────┘

┌──────────────┐
│   Settings   │ ← settingsAPI.updateAPIConnection()
│              │ ← Visual connection test
│              │ ← Real-time status
│              │ ← Saves to localStorage
└──────────────┘
```

### ⏳ Ready for Integration

```
All other components have:
✓ API methods defined in api.ts
✓ Dummy data arrays identified
✓ Integration patterns documented
✗ Still using static data (needs update)

See: /REMOVE_DUMMY_DATA_GUIDE.md
```

## 🔐 Authentication Architecture

```
┌────────────────────────────────────────────────────┐
│              Authentication Flow                   │
├────────────────────────────────────────────────────┤
│                                                    │
│  1. Login                                          │
│     User enters credentials                        │
│         ↓                                          │
│     authAPI.login(email, password)                 │
│         ↓                                          │
│     Backend validates & returns JWT token          │
│         ↓                                          │
│     setAuthToken(token) → localStorage             │
│                                                    │
│  2. Authenticated Requests                         │
│     Any API call                                   │
│         ↓                                          │
│     API service reads token from localStorage      │
│         ↓                                          │
│     Adds header: Authorization: Bearer {token}     │
│         ↓                                          │
│     Backend validates token                        │
│         ↓                                          │
│     Returns protected data                         │
│                                                    │
│  3. Logout                                         │
│     authAPI.logout()                               │
│         ↓                                          │
│     clearAuthToken() → removes from localStorage   │
│                                                    │
└────────────────────────────────────────────────────┘
```

## 📤 File Upload Flow

```
┌─────────────────────────────────────────────────────────┐
│                  Upload Process                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  User drops/selects file                                │
│         ↓                                               │
│  handleUpload(file)                                     │
│         ↓                                               │
│  documentAPI.upload(file)                               │
│         │                                               │
│         ├─→ Creates FormData                            │
│         ├─→ Appends file to FormData                    │
│         ├─→ POST /documents/upload                      │
│         │   Content-Type: multipart/form-data           │
│         │   Authorization: Bearer {token}               │
│         │                                               │
│         ↓                                               │
│  Backend processes upload                               │
│         ↓                                               │
│  Returns: { documentId, status, ... }                   │
│         ↓                                               │
│  documentAPI.getSummary(documentId)                     │
│         ↓                                               │
│  Backend analyzes document                              │
│         ↓                                               │
│  Returns: { summary, clauses, risks, ... }              │
│         ↓                                               │
│  Component updates UI with results                      │
│         ↓                                               │
│  Refresh document list                                  │
│         ↓                                               │
│  documentAPI.list()                                     │
│         ↓                                               │
│  Display updated document list                          │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## 📞 Voice Call Flow

```
┌──────────────────────────────────────────────┐
│           Voice Call Process                 │
├──────────────────────────────────────────────┤
│                                              │
│  User clicks "Start Voice Call"              │
│         ↓                                    │
│  handleStartCall()                           │
│         ↓                                    │
│  callAPI.initiateCall(documentId?)           │
│         ↓                                    │
│  POST /call/initiate                         │
│         ↓                                    │
│  Backend: { callId, token, agentInfo }       │
│         ↓                                    │
│  Store callId                                │
│         ↓                                    │
│  Show "Connecting..." UI                     │
│         ↓                                    │
│  Show "Ringing..." UI                        │
│         ↓                                    │
│  Agent accepts call (backend event)          │
│         ↓                                    │
│  Show "Active Call" UI with controls         │
│         ↓                                    │
│  User clicks "End Call"                      │
│         ↓                                    │
│  callAPI.endCall(callId)                     │
│         ↓                                    │
│  POST /call/{callId}/end                     │
│         ↓                                    │
│  Show "Call Ended" summary                   │
│         ↓                                    │
│  Close modal after 3 seconds                 │
│                                              │
└──────────────────────────────────────────────┘
```

## 🗂️ Data Flow

```
Backend API
    ↓
  JSON
    ↓
API Service (/services/api.ts)
    ↓
TypeScript Types
    ↓
React Component State
    ↓
UI Rendering
    ↓
User Interaction
    ↓
Component Handler
    ↓
API Service
    ↓
Backend API
    ↓
(Loop continues)
```

## 🛠️ Technology Stack

```
┌─────────────────────────────────────────┐
│            Frontend Stack               │
├─────────────────────────────────────────┤
│ • React (UI Framework)                  │
│ • TypeScript (Type Safety)              │
│ • Tailwind CSS (Styling)                │
│ • Motion/React (Animations)             │
│ • ShadCN UI (Component Library)         │
│ • Sonner (Toast Notifications)          │
│ • Lucide React (Icons)                  │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│         API Communication               │
├─────────────────────────────────────────┤
│ • Fetch API (HTTP Requests)             │
│ • Bearer Token Authentication           │
│ • JSON Request/Response                 │
│ • FormData for file uploads             │
│ • Automatic token injection             │
│ • Error handling & timeouts             │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│         State Management                │
├─────────────────────────────────────────┤
│ • React useState (Local state)          │
│ • React useEffect (Side effects)        │
│ • localStorage (Persistence)            │
│ • No global state lib (keeps it simple)│
└─────────────────────────────────────────┘
```

## 📊 File Structure

```
LexiSummarize/
│
├── App.tsx                    ← Main app entry
│
├── components/
│   ├── Dashboard.tsx          ← ✅ API integrated
│   ├── CallAgent.tsx          ← ✅ API integrated
│   ├── Settings.tsx           ← ✅ API config UI
│   ├── Login.tsx              ← Uses authAPI
│   ├── Analytics.tsx          ← ⏳ Needs integration
│   ├── ChatAssistant.tsx      ← ⏳ Needs integration
│   └── ... (20+ more)         ← ⏳ Needs integration
│
├── services/
│   └── api.ts                 ← ✅ Complete API layer
│
├── styles/
│   └── globals.css            ← Global styles
│
└── Documentation/
    ├── QUICK_START.md                  ← Start here!
    ├── CHANGES_SUMMARY.md              ← What changed
    ├── REMOVE_DUMMY_DATA_GUIDE.md      ← How to integrate
    ├── API_INTEGRATION_SUMMARY.md      ← Complete overview
    ├── BACKEND_API_INTEGRATION.md      ← API reference
    └── ARCHITECTURE_OVERVIEW.md        ← This file
```

## 🔄 Development Workflow

```
1. Configure Backend URL
   └→ Use Settings UI or .env file

2. Test Connection
   └→ Click "Test Connection" button

3. Develop/Update Component
   └→ Replace dummy data with API calls

4. Test Component
   └→ Verify data loads from backend

5. Handle Errors
   └→ Add try-catch and loading states

6. Repeat for each component
   └→ Follow REMOVE_DUMMY_DATA_GUIDE.md

7. Deploy
   └→ Set VITE_API_BASE_URL in production
```

## 🚀 Deployment Architecture

```
┌────────────────────────────────────────────┐
│           Production Setup                 │
├────────────────────────────────────────────┤
│                                            │
│  Frontend (Static Hosting)                 │
│  ├─ Vercel / Netlify / S3                  │
│  ├─ .env: VITE_API_BASE_URL=prod-url       │
│  └─ Build: npm run build                   │
│                                            │
│  Backend (API Server)                      │
│  ├─ Node.js / Python / Go / etc.           │
│  ├─ CORS enabled for frontend domain       │
│  ├─ JWT authentication                     │
│  └─ Endpoints matching API spec            │
│                                            │
│  Database                                  │
│  ├─ PostgreSQL / MongoDB / etc.            │
│  ├─ Stores documents, users, analytics     │
│  └─ Accessed by backend only               │
│                                            │
└────────────────────────────────────────────┘
```

## 🎯 Key Design Decisions

### 1. **Dynamic Configuration**
- Runtime URL changes without rebuild
- User-friendly Settings UI
- Multiple configuration methods

### 2. **Centralized API Layer**
- Single source of truth (`/services/api.ts`)
- Consistent error handling
- Automatic token management

### 3. **Voice-Only Calling**
- Simpler implementation
- Lower bandwidth requirements
- Better focus on legal assistance

### 4. **No Dummy Data in Production**
- Dashboard uses real API
- CallAgent uses real API
- Other components ready for API integration

### 5. **localStorage for Persistence**
- Auth tokens persist across sessions
- API config persists across sessions
- No server-side session management needed

## 📈 Scaling Considerations

```
Current: Single backend URL
         ↓
Future:  Load-balanced backends
         Multiple regions
         CDN for static assets
         WebSocket for real-time
         Caching layer
```

## 🔒 Security Features

```
✓ Bearer token authentication
✓ Token stored in localStorage (httpOnly cookies in production)
✓ Automatic token expiration handling
✓ HTTPS-only in production
✓ CORS configuration required on backend
✓ Request timeout (prevents hanging)
✓ Error messages don't leak sensitive info
```

## 📝 Summary

- **Modular Architecture**: Components → API Service → Backend
- **Flexible Configuration**: Multiple ways to set backend URL
- **Type-Safe**: TypeScript for all API calls
- **Production Ready**: Dashboard, CallAgent, Settings integrated
- **Well Documented**: 6+ documentation files
- **Easy to Extend**: Clear patterns for adding features

---

**This architecture provides a solid foundation for a scalable, maintainable legal document analysis platform!** 🚀
