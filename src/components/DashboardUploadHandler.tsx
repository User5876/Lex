/**
 * Dashboard Upload Handler - Improved with real backend integration
 */

import { toast } from "sonner";
import { documentAPI } from "../services/api";

export async function handleDocumentUpload(
  file: File,
  callbacks: {
    setUploadStatus: (
      status: "idle" | "uploading" | "analyzing" | "completed"
    ) => void;
    setProgress: (progress: number) => void;
    setCurrentDocId: (id: string | null) => void;
    setDocuments: (docs: any[]) => void;
    setShowSampleDocs: (show: boolean) => void;
  }
) {
  const {
    setUploadStatus,
    setProgress,
    setCurrentDocId,
    setDocuments,
    setShowSampleDocs,
  } = callbacks;

  try {
    setUploadStatus("uploading");
    setProgress(0);

    toast.info(`Uploading ${file.name}...`);

    // Upload and process file using real AI backend
    const uploadResponse = await documentAPI.upload(file);
    if (!uploadResponse) {
      throw new Error("Upload returned empty response");
    }

    // support various backend response shapes
    const newId =
      uploadResponse?.doc_id ||
      uploadResponse?.id ||
      uploadResponse?.documentId ||
      uploadResponse?.document_id;

    if (!newId) {
      throw new Error(
        "No document ID in upload response: " + JSON.stringify(uploadResponse)
      );
    }

    setCurrentDocId(newId);
    localStorage.setItem("currentDocId", String(newId));

    setProgress(30);
    toast.success("Document uploaded!");

    // Start AI analysis
    setUploadStatus("analyzing");
    setProgress(50);
    toast.info("🤖 AI is analyzing with OpenAI...", { duration: 4000 });

    // Poll for analysis completion
    let attempts = 0;
    const maxAttempts = 30;

    const checkAnalysis = async (): Promise<void> => {
      if (attempts >= maxAttempts) {
        throw new Error("Analysis timeout after 60 seconds");
      }

      attempts++;

      try {
        const doc = await documentAPI.get(newId);

        if (doc.status === "completed") {
          setProgress(100);
          setUploadStatus("completed");
          toast.success("✅ AI Analysis complete!");

          // Refresh documents list
          try {
            const response = await documentAPI.list();
            setDocuments(response.documents || response || []);
          } catch (listError) {
            console.warn("Could not refresh documents list:", listError);
          }

          setTimeout(() => {
            setUploadStatus("idle");
            setProgress(0);
          }, 2000);
        } else if (doc.status === "failed") {
          throw new Error(doc.error || "Analysis failed");
        } else {
          setProgress(50 + attempts * 1.5);
          setTimeout(checkAnalysis, 2000);
        }
      } catch (checkError) {
        console.error("Error checking analysis status:", checkError);
        throw checkError;
      }
    };

    await checkAnalysis();
  } catch (error) {
    console.error("Upload failed:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";

    // Show detailed error
    toast.error(`Upload failed: ${errorMessage}. Try a sample document.`, {
      duration: 6000,
    });

    setUploadStatus("idle");
    setProgress(0);
    setShowSampleDocs(true);
  }
}

export async function handleSampleDocumentUpload(
  sampleKey: string,
  uploadFunction: (file: File) => Promise<void>
) {
  try {
    toast.info(`Loading sample document: ${sampleKey}...`);
    // Sample documents are now loaded from the backend or from the UI directly
    // This handler is kept for compatibility but shows a message to use backend samples
    toast.error(
      "Sample document feature needs backend integration. Please upload a real document or configure the backend.",
      { duration: 5000 }
    );
  } catch (error) {
    console.error("Sample document error:", error);
    toast.error("Failed to load sample document");
  }
}
