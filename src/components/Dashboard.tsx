import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Upload,
  FileText,
  File,
  Clock,
  CheckCircle2,
  Loader2,
  Sparkles,
  Zap,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { toast } from "sonner";
import { documentAPI } from "../services/api";
import { SampleDocumentsPanel } from "./SampleDocumentsPanel";
import { PDFTroubleshooting } from "./PDFTroubleshooting";

interface DashboardProps {
  onNavigate: (page: string) => void;
}

interface Document {
  id: string | number;
  name: string;
  size: string;
  uploadedAt: string;
  status: string;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const [uploadStatus, setUploadStatus] = useState<
    "idle" | "uploading" | "analyzing" | "completed"
  >("idle");
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isLoadingDocs, setIsLoadingDocs] = useState(true);
  const [showSampleDocs, setShowSampleDocs] = useState(false);
  const [currentDocId, setCurrentDocId] = useState<string | null>(null);
  const [pdfError, setPdfError] = useState<boolean>(false);
  const [lastFailedFile, setLastFailedFile] = useState<File | null>(null);

  // Fetch documents from API
  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const response = await documentAPI.list();
        setDocuments(response.documents || []);
      } catch (error) {
        console.error("Failed to fetch documents:", error);
        toast.error("Failed to load documents");
      } finally {
        setIsLoadingDocs(false);
      }
    };

    fetchDocuments();
  }, []);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleUpload(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleUpload(files[0]);
    }
  };

  const handleSampleSelect = async (docId: string) => {
    try {
      setPdfError(false);
      setCurrentDocId(String(docId));
      localStorage.setItem("currentDocId", String(docId));

      // Prefetch summary so the features page has data ready
      try {
        await documentAPI.getSummary(docId);
      } catch (prefetchErr) {
        // Not a blocker; continue to navigation even if prefetch fails
        console.warn("Prefetch summary failed:", prefetchErr);
      }

      // Refresh documents list
      try {
        const response = await documentAPI.list();
        setDocuments(response.documents || []);
      } catch (listErr) {
        console.warn("Failed to refresh documents after select:", listErr);
      }

      // Navigate to features view
      onNavigate("features");
    } catch (error) {
      console.error("Failed to select document:", error);
      toast.error("Failed to open document");
    }
  };

  const handleUpload = async (file: File) => {
    try {
      // Reset PDF error state
      setPdfError(false);
      setLastFailedFile(null);

      setUploadStatus("uploading");
      setProgress(0);

      // Upload file using API
      const uploadResponse = await documentAPI.upload(file);

      // Simulate progress (in production, use actual progress from backend)
      const interval = setInterval(() => {
        setProgress((prev: number) => {
          if (prev >= 90) {
            clearInterval(interval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      setProgress(100);
      clearInterval(interval);
      toast.success("Document uploaded successfully!");

      // Start analysis
      setUploadStatus("analyzing");
      toast.info("Analyzing document with AI...");

      // Get doc id from upload response and select it as the active document
      const docId = uploadResponse.doc_id || uploadResponse.documentId;
      if (docId) {
        // Save active doc id so other features read it from localStorage
        setCurrentDocId(String(docId));
        localStorage.setItem("currentDocId", String(docId));

        // Prefetch summary so the features page has data ready
        try {
          await documentAPI.getSummary(docId);
        } catch (prefetchErr) {
          console.warn("Prefetch summary failed after upload:", prefetchErr);
        }

        // Refresh documents list
        try {
          const response = await documentAPI.list();
          setDocuments(response.documents || []);
        } catch (listErr) {
          console.warn("Failed to refresh documents after upload:", listErr);
        }

        setUploadStatus("completed");
        toast.success("Analysis complete! Redirecting...");

        // Navigate to features view
        setTimeout(() => {
          onNavigate("features");
        }, 1500);
      } else {
        // No doc id returned: refresh list and navigate as fallback
        setUploadStatus("completed");
        toast.success("Analysis complete! Redirecting...");

        // Refresh documents list
        try {
          const response = await documentAPI.list();
          setDocuments(response.documents || []);
        } catch (listErr) {
          console.warn("Failed to refresh documents:", listErr);
        }

        setTimeout(() => {
          onNavigate("features");
        }, 1500);
      }
    } catch (error) {
      console.error("Upload failed:", error);

      // Check if it's a PDF extraction error
      const errorMessage =
        error instanceof Error ? error.message : String(error);
      const isPdfError =
        file.name.toLowerCase().endsWith(".pdf") &&
        (errorMessage.includes("PDF") ||
          errorMessage.includes("extract text") ||
          errorMessage.includes("image-based") ||
          errorMessage.includes("scanned"));

      if (isPdfError) {
        setPdfError(true);
        setLastFailedFile(file);
        toast.error("PDF extraction failed. See solutions below.");
      } else {
        toast.error("Upload failed. Please try again.");
      }

      setUploadStatus("idle");
      setProgress(0);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-[#A5D7E8]/10">
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Upload Area */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-3xl text-[#0B2447] mb-2">Upload Document</h1>
              <p className="text-gray-600">
                Drag and drop your legal documents to get started
              </p>
            </motion.div>

            {/* Upload Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card
                className={`border-2 border-dashed ${
                  isDragging
                    ? "border-[#19376D] bg-[#A5D7E8]/5 shadow-2xl"
                    : "border-gray-300"
                } hover:border-[#19376D] transition-all duration-300 relative overflow-hidden`}
              >
                <AnimatePresence>
                  {isDragging && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 bg-gradient-to-br from-[#0B2447]/5 to-[#A5D7E8]/10 pointer-events-none"
                    />
                  )}
                </AnimatePresence>
                <CardContent className="p-12">
                  <div
                    className={`text-center ${
                      isDragging ? "scale-105" : ""
                    } transition-transform relative z-10`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                  >
                    <motion.div
                      className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-2xl flex items-center justify-center shadow-lg"
                      animate={
                        uploadStatus === "analyzing"
                          ? {
                              boxShadow: [
                                "0 10px 20px rgba(11, 36, 71, 0.3)",
                                "0 10px 40px rgba(165, 215, 232, 0.6)",
                                "0 10px 20px rgba(11, 36, 71, 0.3)",
                              ],
                            }
                          : {}
                      }
                      transition={{
                        duration: 2,
                        repeat: uploadStatus === "analyzing" ? Infinity : 0,
                      }}
                    >
                      {uploadStatus === "idle" && (
                        <Upload className="h-10 w-10 text-[#A5D7E8]" />
                      )}
                      {uploadStatus === "uploading" && (
                        <Upload className="h-10 w-10 text-[#A5D7E8]" />
                      )}
                      {uploadStatus === "analyzing" && (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        >
                          <Sparkles className="h-10 w-10 text-[#A5D7E8]" />
                        </motion.div>
                      )}
                      {uploadStatus === "completed" && (
                        <CheckCircle2 className="h-10 w-10 text-[#A5D7E8]" />
                      )}
                    </motion.div>

                    <motion.h3
                      className="text-xl text-[#0B2447] mb-2"
                      key={uploadStatus}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {uploadStatus === "idle" && "Drop your document here"}
                      {uploadStatus === "uploading" && "Uploading..."}
                      {uploadStatus === "analyzing" && "Analyzing document..."}
                      {uploadStatus === "completed" && "Analysis complete!"}
                    </motion.h3>

                    <p className="text-gray-600 mb-6">
                      Supports PDF, DOCX, TXT up to 50MB
                    </p>

                    <AnimatePresence mode="wait">
                      {uploadStatus === "idle" && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex gap-4 justify-center"
                        >
                          <label htmlFor="file-upload">
                            <Button
                              className="bg-gradient-to-r from-[#0B2447] to-[#19376D] hover:from-[#19376D] hover:to-[#0B2447] shadow-lg"
                              onClick={() =>
                                document.getElementById("file-upload")?.click()
                              }
                            >
                              <Upload className="mr-2 h-4 w-4" />
                              Choose File
                            </Button>
                          </label>
                          <input
                            id="file-upload"
                            type="file"
                            className="hidden"
                            accept=".pdf,.doc,.docx,.txt"
                            onChange={handleFileSelect}
                          />
                          <Button
                            variant="outline"
                            className="border-[#19376D]/30 hover:border-[#19376D]"
                            onClick={() => onNavigate("features")}
                          >
                            View Features
                          </Button>
                        </motion.div>
                      )}

                      {uploadStatus !== "idle" && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="space-y-4 max-w-md mx-auto"
                        >
                          <div className="flex items-center justify-center gap-3">
                            {uploadStatus === "uploading" && (
                              <Loader2 className="h-5 w-5 text-[#19376D] animate-spin" />
                            )}
                            {uploadStatus === "analyzing" && (
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{
                                  duration: 1.5,
                                  repeat: Infinity,
                                  ease: "linear",
                                }}
                              >
                                <Zap className="h-5 w-5 text-[#19376D]" />
                              </motion.div>
                            )}
                            {uploadStatus === "completed" && (
                              <CheckCircle2 className="h-5 w-5 text-green-600" />
                            )}
                            <span className="text-gray-700">
                              {uploadStatus === "uploading" &&
                                `Uploading... ${progress}%`}
                              {uploadStatus === "analyzing" &&
                                "Processing with AI..."}
                              {uploadStatus === "completed" && "Ready to view"}
                            </span>
                          </div>
                          <Progress
                            value={
                              uploadStatus === "completed" ? 100 : progress
                            }
                            className="h-2"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* PDF Troubleshooting */}
            <AnimatePresence>
              {pdfError && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <PDFTroubleshooting
                    onTrySample={() => {
                      setPdfError(false);
                      setShowSampleDocs(true);
                      // If we have at least one backend document, select it
                      if (documents && documents.length > 0) {
                        const first = documents[0];
                        handleSampleSelect(String(first.id || ""));
                      }
                    }}
                    onRetry={() => {
                      setPdfError(false);
                      if (lastFailedFile) {
                        handleUpload(lastFailedFile);
                      }
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Status Tracker */}
            <AnimatePresence>
              {uploadStatus !== "idle" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <Card className="border-2 border-[#A5D7E8]/30 bg-white/80 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className={`flex items-center gap-2 ${
                              uploadStatus === "uploading" ||
                              uploadStatus === "analyzing" ||
                              uploadStatus === "completed"
                                ? "text-green-600"
                                : "text-gray-400"
                            }`}
                          >
                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                              <CheckCircle2 className="h-5 w-5" />
                            </div>
                            <span>Upload</span>
                          </motion.div>
                          <div className="w-16 h-1 bg-gray-200 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-green-500 to-green-600"
                              initial={{ width: 0 }}
                              animate={{
                                width:
                                  uploadStatus === "analyzing" ||
                                  uploadStatus === "completed"
                                    ? "100%"
                                    : "0%",
                              }}
                              transition={{ duration: 0.5 }}
                            />
                          </div>
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className={`flex items-center gap-2 ${
                              uploadStatus === "analyzing" ||
                              uploadStatus === "completed"
                                ? "text-blue-600"
                                : "text-gray-400"
                            }`}
                          >
                            <div
                              className={`w-8 h-8 rounded-full ${
                                uploadStatus === "analyzing" ||
                                uploadStatus === "completed"
                                  ? "bg-blue-100"
                                  : "bg-gray-100"
                              } flex items-center justify-center`}
                            >
                              {uploadStatus === "analyzing" ? (
                                <Loader2 className="h-5 w-5 animate-spin" />
                              ) : (
                                <FileText className="h-5 w-5" />
                              )}
                            </div>
                            <span>Analyzing</span>
                          </motion.div>
                          <div className="w-16 h-1 bg-gray-200 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
                              initial={{ width: 0 }}
                              animate={{
                                width:
                                  uploadStatus === "completed" ? "100%" : "0%",
                              }}
                              transition={{ duration: 0.5 }}
                            />
                          </div>
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.4 }}
                            className={`flex items-center gap-2 ${
                              uploadStatus === "completed"
                                ? "text-green-600"
                                : "text-gray-400"
                            }`}
                          >
                            <div
                              className={`w-8 h-8 rounded-full ${
                                uploadStatus === "completed"
                                  ? "bg-green-100"
                                  : "bg-gray-100"
                              } flex items-center justify-center`}
                            >
                              <CheckCircle2 className="h-5 w-5" />
                            </div>
                            <span>Summarized</span>
                          </motion.div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Recent Documents Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Sample Documents Panel */}
            <SampleDocumentsPanel onSelectSample={handleSampleSelect} />

            <div>
              <h2 className="text-xl text-[#0B2447] mb-4">Recent Documents</h2>
            </div>

            <div className="space-y-3">
              {isLoadingDocs ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin text-[#19376D]" />
                </div>
              ) : documents.length === 0 ? (
                <Card className="border-2 border-dashed border-gray-300">
                  <CardContent className="p-6 text-center">
                    <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">No documents yet</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Upload your first document to get started
                    </p>
                  </CardContent>
                </Card>
              ) : (
                documents.map((doc: Document, index: number) => (
                  <motion.div
                    key={doc.id || index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                  >
                    <Card
                      className="hover:shadow-lg hover:border-[#19376D]/30 transition-all duration-300 cursor-pointer border-2 border-transparent"
                      onClick={() => handleSampleSelect(String(doc.id || ""))}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
                            <File className="h-5 w-5 text-[#A5D7E8]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="text-sm text-[#0B2447] truncate mb-1">
                              {doc.name}
                            </h3>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <span>{doc.size}</span>
                              <span>•</span>
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>{doc.uploadedAt}</span>
                              </div>
                            </div>
                          </div>
                          {doc.status === "completed" && (
                            <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))
              )}
            </div>

            <Button
              variant="outline"
              className="w-full border-[#19376D]/30 hover:border-[#19376D] hover:bg-[#A5D7E8]/10"
              onClick={() => onNavigate("features")}
            >
              View All Documents
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
