/**
 * API client wrapper for the FastAPI backend
 * Provides a unified interface for all backend operations
 */

// Configuration management
let apiConfig = {
  baseUrl: localStorage.getItem("API_BASE_URL") || "http://localhost:8000",
  timeout: 30000,
};

export function getAPIConfig() {
  return { ...apiConfig };
}

export function setAPIConfig(config: Partial<typeof apiConfig>) {
  apiConfig = { ...apiConfig, ...config };
  if (config.baseUrl) {
    localStorage.setItem("API_BASE_URL", config.baseUrl);
  }
}

// Helper functions for HTTP requests
async function postJson(endpoint: string, body: any) {
  const res = await fetch(`${apiConfig.baseUrl}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || `HTTP ${res.status}`);
  }
  return res.json();
}

async function getJson(endpoint: string) {
  const res = await fetch(`${apiConfig.baseUrl}${endpoint}`);
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || `HTTP ${res.status}`);
  }
  return res.json();
}

async function deleteJson(endpoint: string) {
  const res = await fetch(`${apiConfig.baseUrl}${endpoint}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || `HTTP ${res.status}`);
  }
  return res.json();
}

// Document API
export const documentAPI = {
  upload: async (file: File) => {
    const form = new FormData();
    form.append("file", file);
    const res = await fetch(`${apiConfig.baseUrl}/api/documents/upload`, {
      method: "POST",
      body: form,
    });
    if (!res.ok) throw new Error("Upload failed");
    return res.json();
  },

  list: async () => getJson("/api/documents"),

  get: async (docId: string) => getJson(`/api/documents/${docId}`),

  delete: async (docId: string) => deleteJson(`/api/documents/${docId}`),

  getSummary: async (docId: string) =>
    getJson(`/api/documents/${docId}/summary`),
};

// RAG API for document analysis
export const ragAPI = {
  answer: async (doc_id: string, question: string) =>
    postJson("/api/rag/answer", { doc_id, question }),
};

// Files API for downloading documents
export const filesAPI = {
  download: async (docId: string, path: string) => {
    const res = await fetch(`${apiConfig.baseUrl}/api/files/${docId}/${path}`);
    if (!res.ok) throw new Error("File download failed");
    return res.blob();
  },
};

// Settings API for configuration management
export const settingsAPI = {
  updateAPIConnection: async (config: {
    baseUrl: string;
    timeout?: number;
  }) => {
    try {
      // Test the connection by calling the health endpoint
      const res = await fetch(`${config.baseUrl}/api/health`);
      if (res.ok) {
        setAPIConfig(config);
        return { success: true, message: "Connected successfully" };
      } else {
        return { success: false, message: `Server returned ${res.status}` };
      }
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : "Unknown error",
      };
    }
  },

  getSettings: async () => {
    try {
      return await getJson("/api/settings");
    } catch {
      // If settings endpoint doesn't exist, return default
      return {
        theme: "light",
        language: "en",
        summaryTone: "professional",
        autoSummarize: true,
      };
    }
  },

  updateSettings: async (settings: any) => {
    try {
      return await postJson("/api/settings", settings);
    } catch {
      // If settings endpoint doesn't exist, store locally
      localStorage.setItem("app-settings", JSON.stringify(settings));
      return { success: true, message: "Settings saved locally" };
    }
  },
};

// Call Agent API for voice/video call simulation
export const callAPI = {
  initiateCall: async () => {
    try {
      return await postJson("/api/call/initiate", {});
    } catch {
      // Fallback: generate a mock call ID if backend not available
      return {
        callId: `call-${Date.now()}`,
        status: "connecting",
        agentName: "Support Agent",
        agentId: "agent-001",
      };
    }
  },

  endCall: async (callId: string) => {
    try {
      return await postJson("/api/call/end", { callId });
    } catch {
      // Fallback: return success if backend not available
      return {
        success: true,
        callId,
        endedAt: new Date().toISOString(),
      };
    }
  },
};

// Export everything together for convenience
export default {
  config: getAPIConfig,
  setConfig: setAPIConfig,
  documents: documentAPI,
  rag: ragAPI,
  files: filesAPI,
  settings: settingsAPI,
  call: callAPI,
};
