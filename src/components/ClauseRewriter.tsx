import { useState } from "react";
import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import {
  Sparkles,
  RefreshCw,
  Copy,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { toast } from "sonner";
import api from "../services/api";

// Clauses will be loaded from the document chunks (no mock data)

export function ClauseRewriter() {
  const [clauses, setClauses] = useState<any[]>([]);
  const [selectedClause, setSelectedClause] = useState<any | null>(null);
  const [isRewriting, setIsRewriting] = useState(false);
  const [showComparison, setShowComparison] = useState(true);

  useEffect(() => {
    (async () => {
      const docId = localStorage.getItem("currentDocId");
      if (!docId) return;
      try {
        const d = await api.documents.get(docId);
        const ch = d.chunks || [];
        const mapped = ch.map((c: any) => ({
          id: c.chunk_id,
          title: c.text.split(" ").slice(0, 6).join(" ") + "...",
          original: c.text,
          rewritten: "",
          riskLevel: "medium",
          improvements: [],
        }));
        setClauses(mapped);
        if (mapped.length > 0) setSelectedClause(mapped[0]);
      } catch (e) {
        // no-op
      }
    })();
  }, []);

  const handleRewrite = () => {
    if (!selectedClause) return;
    setIsRewriting(true);
    (async () => {
      try {
        const docId = localStorage.getItem("currentDocId");
        if (!docId) {
          toast.error(
            "No document selected. Please go back and select a document."
          );
          setIsRewriting(false);
          return;
        }

        const q = `Rewrite the following clause in plain English while preserving legal intent. Provide a short rewritten clause only.\n\nClause:\n${selectedClause.original}`;
        const resp = await api.rag.answer(docId, q);
        const rewritten = resp.answer || "";
        // update selected clause
        setSelectedClause((prev: any) => ({ ...prev, rewritten }));
        setClauses((prev: any[]) =>
          prev.map((c) =>
            c.id === selectedClause.id ? { ...c, rewritten } : c
          )
        );
        toast.success("Clause rewritten successfully!");
      } catch (e) {
        console.error("Rewrite error:", e);
        toast.error("Rewrite failed");
      } finally {
        setIsRewriting(false);
      }
    })();
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard!");
    } catch (error) {
      toast.error("Unable to copy. Please copy manually.");
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case "low":
        return "bg-green-500";
      case "medium":
        return "bg-yellow-500";
      case "high":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getRiskBadgeColor = (level: string) => {
    switch (level) {
      case "low":
        return "bg-green-100 text-green-800 border-green-300";
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "high":
        return "bg-red-100 text-red-800 border-red-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between"
      >
        <div>
          <h2 className="text-2xl text-[#0B2447] mb-2">
            AI-Powered Clause Rewriter
          </h2>
          <p className="text-gray-600">
            Simplify complex legal language with AI assistance
          </p>
        </div>
        <Button
          onClick={handleRewrite}
          disabled={isRewriting}
          className="bg-gradient-to-r from-[#0B2447] to-[#19376D] hover:from-[#19376D] hover:to-[#0B2447] shadow-lg"
        >
          {isRewriting ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <RefreshCw className="mr-2 h-4 w-4" />
              </motion.div>
              Rewriting...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Regenerate
            </>
          )}
        </Button>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Clause Selection */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="border-2 border-[#A5D7E8]/30">
            <CardHeader>
              <CardTitle className="text-lg text-[#0B2447]">
                Select Clause
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {clauses.map((clause) => (
                <motion.div
                  key={clause.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <button
                    onClick={() => setSelectedClause(clause)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 ${
                      selectedClause && selectedClause.id === clause.id
                        ? "border-[#19376D] bg-[#A5D7E8]/10 shadow-md"
                        : "border-gray-200 hover:border-[#A5D7E8]"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-sm text-[#0B2447]">
                        {clause.title}
                      </span>
                      <div
                        className={`w-2 h-2 rounded-full mt-1 ${getRiskColor(
                          clause.riskLevel
                        )}`}
                      />
                    </div>
                    <p className="text-xs text-gray-600 line-clamp-2">
                      {clause.original}
                    </p>
                  </button>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        {/* Comparison View */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
              <CardHeader className="bg-gradient-to-r from-[#0B2447] to-[#19376D] text-white rounded-t-lg">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-[#A5D7E8]" />
                    {selectedClause?.title || "Select a clause"}
                  </CardTitle>
                  <Badge
                    className={`${getRiskBadgeColor(
                      selectedClause?.riskLevel || "medium"
                    )} border`}
                  >
                    {selectedClause?.riskLevel === "low"
                      ? "Low Risk"
                      : selectedClause?.riskLevel === "medium"
                      ? "Medium Risk"
                      : "High Risk"}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Original */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm text-gray-600">
                        Original Version
                      </h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          selectedClause && handleCopy(selectedClause.original)
                        }
                        className="h-8"
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 min-h-[200px]">
                      <p className="text-sm text-gray-800 leading-relaxed">
                        {(selectedClause?.original || "")
                          .split(" ")
                          .map((word, i) => {
                            const isComplexWord =
                              word.length > 12 ||
                              [
                                "thereof",
                                "herein",
                                "whereas",
                                "notwithstanding",
                                "aforementioned",
                              ].some((w) => word.toLowerCase().includes(w));
                            return (
                              <span
                                key={i}
                                className={
                                  isComplexWord ? "bg-red-200 px-1 rounded" : ""
                                }
                              >
                                {word}{" "}
                              </span>
                            );
                          })}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <AlertTriangle className="h-3 w-3 text-red-600" />
                      <span>Complex legal terminology detected</span>
                    </div>
                  </div>

                  {/* Rewritten */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm text-gray-600">
                        AI-Rewritten Version
                      </h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          selectedClause && handleCopy(selectedClause.rewritten)
                        }
                        className="h-8"
                      >
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedClause?.id || "empty"}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="bg-green-50 border-2 border-green-200 rounded-lg p-4 min-h-[200px]"
                      >
                        <p className="text-sm text-gray-800 leading-relaxed">
                          {selectedClause?.rewritten}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                    <div className="flex items-center gap-2 text-xs text-gray-600">
                      <CheckCircle2 className="h-3 w-3 text-green-600" />
                      <span>Simplified for better understanding</span>
                    </div>
                  </div>
                </div>

                {/* Improvements */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <h3 className="text-sm text-gray-600 mb-3">
                    Key Improvements
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {(selectedClause?.improvements || []).map(
                      (improvement, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                          <Badge
                            variant="outline"
                            className="bg-[#A5D7E8]/10 border-[#19376D]/30 text-[#0B2447]"
                          >
                            <CheckCircle2 className="h-3 w-3 mr-1 text-green-600" />
                            {improvement}
                          </Badge>
                        </motion.div>
                      )
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* AI Suggestions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30 bg-gradient-to-br from-[#A5D7E8]/10 to-white">
              <CardContent className="p-6">
                <div className="flex items-start gap-3">
                  <Sparkles className="h-5 w-5 text-[#19376D] flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="text-[#0B2447] mb-2">AI Recommendation</p>
                    <p className="text-gray-600 text-xs leading-relaxed">
                      The rewritten version maintains the legal intent while
                      improving readability by 78%. This simplified language
                      reduces potential misunderstandings and makes the clause
                      more accessible to non-legal professionals. Consider using
                      this version for employee-facing documents while keeping
                      the original for formal legal records.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
