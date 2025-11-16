import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Upload,
  FileText,
  TrendingUp,
  AlertTriangle,
  BarChart3,
  PieChart,
  CheckCircle2,
  X,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { ScrollArea } from "./ui/scroll-area";
import { toast } from "sonner";

import api from "../services/api";

interface Document {
  id: string;
  name: string;
  size?: string;
  status?: "pending" | "analyzing" | "complete" | "error";
  riskScore?: number;
  clauseCount?: number;
  riskyClauses?: number;
}

interface AggregatedInsight {
  title: string;
  value: string | number;
  trend?: string;
  icon: any;
  color: string;
}

const clauseTypeData = [
  { type: "Non-Compete", count: 12, highRisk: 8, percentage: 24 },
  { type: "IP Assignment", count: 15, highRisk: 5, percentage: 30 },
  { type: "Confidentiality", count: 18, highRisk: 2, percentage: 36 },
  { type: "Termination", count: 10, highRisk: 3, percentage: 20 },
  { type: "Indemnification", count: 8, highRisk: 4, percentage: 16 },
];

export function BulkAnalysis() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    // load documents list from backend
    (async () => {
      try {
        const res = await api.documents.list();
        const ids: string[] = res.documents || [];
        const docs: Document[] = [];
        for (const id of ids) {
          try {
            const d = await api.documents.get(id);
            docs.push({ id, name: d?.original_name || id, status: "complete" });
          } catch (e) {
            docs.push({ id, name: id, status: "complete" });
          }
        }
        setDocuments(docs);
      } catch (e) {
        // no-op
      }
    })();
  }, []);

  const handleBulkUpload = async (files?: FileList | null) => {
    setAnalyzing(true);
    setUploadProgress(0);
    toast.info("Uploading documents...");

    try {
      const toUpload = files ? Array.from(files) : [];
      if (toUpload.length === 0) {
        toast.error("Please select files to upload");
        setAnalyzing(false);
        return;
      }

      for (let i = 0; i < toUpload.length; i++) {
        const file = toUpload[i];
        const res = await api.documents.upload(file);
        setUploadProgress(Math.round(((i + 1) / toUpload.length) * 100));
        // fetch doc info and append
        try {
          const info = await api.documents.get(res.doc_id);
          setDocuments((prev) => [
            ...prev,
            {
              id: res.doc_id,
              name: file.name,
              status: "complete",
              riskScore: info?.riskScore || 0,
              clauseCount: info?.clauseCount || 0,
              riskyClauses: info?.riskyClauses || 0,
            },
          ]);
        } catch (e) {
          setDocuments((prev) => [
            ...prev,
            {
              id: res.doc_id,
              name: file.name,
              status: "complete",
              riskScore: 0,
              clauseCount: 0,
              riskyClauses: 0,
            },
          ]);
        }
      }

      setAnalyzing(false);
      setShowResults(true);
      toast.success("Analysis complete!");
    } catch (e) {
      console.error("Upload error:", e);
      setAnalyzing(false);
      toast.error("Upload failed");
    }
  };

  const openFilePicker = () => {
    if (!fileRef.current) return;
    fileRef.current.click();
  };

  const handleRemoveDocument = (id: string) => {
    setDocuments(documents.filter((doc) => doc.id !== id));
    toast.success("Document removed");
  };

  const aggregatedInsights: AggregatedInsight[] = [
    {
      title: "Total Documents",
      value: documents.length,
      icon: FileText,
      color: "text-[#0B2447]",
    },
    {
      title: "Avg Risk Score",
      value:
        documents.length > 0
          ? Math.round(
              documents.reduce((sum, doc) => sum + (doc.riskScore || 0), 0) /
                documents.length
            )
          : 0,
      trend: "+12%",
      icon: TrendingUp,
      color: "text-orange-600",
    },
    {
      title: "High Risk Clauses",
      value: documents.reduce((sum, doc) => sum + (doc.riskyClauses || 0), 0),
      icon: AlertTriangle,
      color: "text-red-600",
    },
    {
      title: "Total Clauses",
      value: documents.reduce((sum, doc) => sum + (doc.clauseCount || 0), 0),
      icon: BarChart3,
      color: "text-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-[#A5D7E8]/10 p-8">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl text-[#0B2447] mb-2">
            Bulk Document Analysis
          </h1>
          <p className="text-gray-600">
            Upload multiple documents and get aggregated insights across your
            contract portfolio
          </p>
        </motion.div>

        {!showResults ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card className="border-2 border-dashed border-gray-300 hover:border-[#19376D] transition-all">
              <CardContent className="p-12 text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-2xl flex items-center justify-center">
                  <Upload className="h-10 w-10 text-[#A5D7E8]" />
                </div>
                <h3 className="text-xl text-[#0B2447] mb-2">
                  Upload Multiple Documents
                </h3>
                <p className="text-gray-600 mb-6">
                  Select multiple files or drag and drop to analyze your entire
                  contract portfolio
                </p>

                {analyzing ? (
                  <div className="max-w-md mx-auto space-y-4">
                    <div className="flex items-center justify-center gap-3">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      >
                        <BarChart3 className="h-5 w-5 text-[#19376D]" />
                      </motion.div>
                      <span className="text-gray-700">
                        Analyzing {uploadProgress}%...
                      </span>
                    </div>
                    <Progress value={uploadProgress} className="h-2" />
                  </div>
                ) : (
                  <div className="flex gap-4 justify-center">
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Button
                        size="lg"
                        className="bg-gradient-to-r from-[#0B2447] to-[#19376D]"
                        onClick={openFilePicker}
                      >
                        <Upload className="mr-2 h-5 w-5" />
                        Select Files
                      </Button>
                    </motion.div>
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Button
                        size="lg"
                        variant="outline"
                        onClick={() =>
                          toast.info("Sample documents feature coming soon")
                        }
                      >
                        Use Sample Documents
                      </Button>
                    </motion.div>
                  </div>
                )}

                <input
                  ref={fileRef}
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.txt"
                  onChange={(e) => handleBulkUpload(e.target.files)}
                  style={{ display: "none" }}
                />

                <p className="text-sm text-gray-500 mt-6">
                  Supports PDF, DOCX • Max 50 files • Up to 100MB total
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {/* Aggregated Insights */}
            <div className="grid grid-cols-4 gap-4">
              {aggregatedInsights.map((insight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="border-2 border-[#A5D7E8]/30 hover:shadow-lg transition-all">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-lg flex items-center justify-center">
                          <insight.icon className="h-6 w-6 text-[#A5D7E8]" />
                        </div>
                        <div>
                          <p className={`text-2xl ${insight.color}`}>
                            {insight.value}
                          </p>
                          <p className="text-sm text-gray-600">
                            {insight.title}
                          </p>
                          {insight.trend && (
                            <p className="text-xs text-green-600 mt-1">
                              ↑ {insight.trend}
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Document List */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg text-[#0B2447]">
                      Analyzed Documents
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[400px]">
                      <div className="space-y-3">
                        {documents.map((doc, index) => (
                          <motion.div
                            key={doc.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.01, x: 4 }}
                            className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border-2 border-transparent hover:border-[#A5D7E8]/50 transition-all"
                            onClick={async () => {
                              // Set unified active document id used across the app
                              localStorage.setItem(
                                "currentDocId",
                                String(doc.id)
                              );
                              // Prefetch summary for smoother UX
                              try {
                                await api.documents.getSummary(doc.id);
                              } catch (e) {
                                // ignore prefetch errors
                              }
                              toast.success("Selected document");
                            }}
                          >
                            <div className="w-10 h-10 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-lg flex items-center justify-center flex-shrink-0">
                              <FileText className="h-5 w-5 text-[#A5D7E8]" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-[#0B2447] truncate">
                                {doc.name}
                              </p>
                              <div className="flex items-center gap-4 text-xs text-gray-500 mt-1">
                                <span>{doc.size}</span>
                                <span>{doc.clauseCount} clauses</span>
                                <span className="text-red-600">
                                  {doc.riskyClauses} high risk
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="text-right">
                                <p className="text-xs text-gray-500 mb-1">
                                  Risk Score
                                </p>
                                <Badge
                                  variant={
                                    doc.riskScore >= 70
                                      ? "destructive"
                                      : doc.riskScore >= 50
                                      ? "secondary"
                                      : "outline"
                                  }
                                >
                                  {doc.riskScore}
                                </Badge>
                              </div>
                              {doc.status === "complete" && (
                                <CheckCircle2 className="h-5 w-5 text-green-600" />
                              )}
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleRemoveDocument(doc.id)}
                              >
                                <X className="h-4 w-4 text-gray-400" />
                              </Button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </div>

              {/* Clause Type Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-[#0B2447]">
                    Clause Type Distribution
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {clauseTypeData.map((clause, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="space-y-2"
                      >
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-700">{clause.type}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-gray-600">
                              {clause.count}
                            </span>
                            {clause.highRisk > 0 && (
                              <Badge variant="destructive" className="text-xs">
                                {clause.highRisk} risky
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                          <motion.div
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#0B2447] to-[#19376D] rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${clause.percentage}%` }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-start gap-2">
                      <PieChart className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-blue-900 mb-1">
                          Key Insight
                        </p>
                        <p className="text-xs text-blue-800">
                          Non-compete clauses have the highest risk rate (67%).
                          Consider reviewing these clauses for enforceability.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Button
                  onClick={() => {
                    setShowResults(false);
                    setDocuments([]);
                  }}
                  variant="outline"
                >
                  Analyze More Documents
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Button className="bg-gradient-to-r from-[#0B2447] to-[#19376D]">
                  Export Aggregated Report
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Button variant="outline">View Individual Reports</Button>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
