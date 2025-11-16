import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Download,
  Copy,
  FileText,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  MessageSquare,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { toast } from "sonner";
import { ChatAssistant } from "./ChatAssistant";
import { ClauseDetector } from "./ClauseDetector";
import { LanguageTranslator } from "./LanguageTranslator";
import { CitationExtractor } from "./CitationExtractor";
import { ExportOptions } from "./ExportOptions";
import { documentAPI } from "../services/api";

const mockDocument = {
  title: "Employment Contract - Senior Software Engineer",
  type: "Employment Agreement",
  uploadedAt: "November 4, 2025",
  pages: 12,
  wordCount: "4,850 words",
};

const mockSummary: any = {
  short: {
    overview:
      "This employment contract establishes a full-time position for a Senior Software Engineer with a competitive salary, comprehensive benefits, and standard intellectual property provisions.",
    keyPoints: [
      "Position: Senior Software Engineer, Full-time",
      "Annual Salary: $145,000",
      "Benefits: Health insurance",
    ],
  },
  medium: {
    overview:
      "This employment contract establishes a full-time position for a Senior Software Engineer with comprehensive terms covering compensation, benefits, intellectual property rights, and termination conditions.",
    keyPoints: [
      "Position: Senior Software Engineer",
      "Compensation details",
      "Benefits and PTO",
    ],
  },
  detailed: {
    overview:
      "Detailed contract including compensation, benefits, IP, confidentiality, non-compete, and termination provisions.",
    keyPoints: ["Compensation details", "Benefits and PTO", "IP provisions"],
  },
};

const legalClauses = [
  {
    title: "Compensation",
    risk: "low",
    summary: "Standard salary and benefits structure",
    explanation:
      "This clause outlines the financial compensation package including base salary, payment frequency, and performance review schedule.",
    commonIssues:
      "Watch for unclear bonus structures or missing overtime provisions.",
    reference: {
      title: "FLSA Compensation Requirements",
      url: "https://www.dol.gov/agencies/whd/flsa",
    },
  },
  {
    title: "Intellectual Property",
    risk: "medium",
    summary: "All work products belong to employer",
    explanation:
      "This provision assigns ownership of inventions and developments made during employment.",
    commonIssues:
      "May be overly broad. Consider exceptions for personal projects.",
    reference: { title: "Copyright Office", url: "https://www.copyright.gov/" },
  },
];

function ExpandableClauseItem({
  clause,
  index,
}: {
  clause: any;
  index: number;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.03 }}
    >
      <div
        className="p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors duration-200 cursor-pointer border"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start gap-3">
          <div
            className={`w-2 h-2 rounded-full mt-1.5 ${
              clause.risk === "low" ? "bg-green-500" : "bg-yellow-500"
            }`}
          />
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm text-[#0B2447]">{clause.title}</span>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {clause.risk === "low" ? "Low" : "Medium"}
                </Badge>
                <motion.div
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="h-4 w-4 text-gray-500" />
                </motion.div>
              </div>
            </div>
            <p className="text-xs text-gray-600 mb-1">{clause.summary}</p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsExpanded(!isExpanded);
              }}
              className="text-xs text-[#19376D] hover:text-[#0B2447]"
            >
              {isExpanded ? "Hide Details" : "More Info →"}
            </button>
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-3 pt-3 border-t border-gray-200"
                >
                  <p className="text-xs text-gray-700 mb-2">
                    {clause.explanation}
                  </p>
                  <a
                    href={clause.reference.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-[#19376D] hover:underline inline-flex items-center gap-1"
                  >
                    {clause.reference.title}{" "}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function EnhancedSummaryResults() {
  const [summaryLength, setSummaryLength] = useState<
    "short" | "medium" | "detailed"
  >("medium");
  const [tone, setTone] = useState<"professional" | "simplified">(
    "professional"
  );
  const [isChatOpen, setIsChatOpen] = useState(false);

  const [remoteDoc, setRemoteDoc] = useState<any | null>(null);
  const [remoteSummary, setRemoteSummary] = useState<any | null>(null);
  const [loadingRemote, setLoadingRemote] = useState(false);
  const [remoteError, setRemoteError] = useState<string | null>(null);

  const currentSummary: any =
    (remoteSummary &&
      (remoteSummary[summaryLength] || remoteSummary.summary)) ||
    mockSummary[summaryLength];

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      const docId = localStorage.getItem("currentDocId");
      if (!docId) {
        console.log("No document ID in localStorage, using mock data");
        return;
      }
      try {
        setLoadingRemote(true);
        setRemoteError(null);
        const d = await documentAPI.get(docId);
        if (!mounted) return;
        setRemoteDoc(d || null);
        try {
          const s = await documentAPI.getSummary(docId);
          if (!mounted) return;
          setRemoteSummary(s || null);
        } catch (sErr) {
          console.warn("Failed to fetch remote summary:", sErr);
          setRemoteSummary(null);
        }
      } catch (err) {
        console.error("Failed to load remote document:", err);
        if (!mounted) return;
        setRemoteError(String(err));
        setRemoteDoc(null);
      } finally {
        if (mounted) setLoadingRemote(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const handleCopy = async () => {
    const overview = currentSummary?.overview || "";
    const keyPoints = currentSummary?.keyPoints || [];
    const text = `${overview}\n\nKey Points:\n${keyPoints
      .map((p: any) => `• ${p}`)
      .join("\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Summary copied to clipboard!");
    } catch (error) {
      toast.error("Unable to copy. Please copy manually.");
    }
  };

  const handleDownload = () => {
    toast.success("Summary downloaded as PDF");
  };

  const docToShow = remoteDoc || mockDocument;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-[#A5D7E8]/10 relative">
      <div
        className={`container mx-auto px-4 py-8 transition-all duration-500 ${
          isChatOpen ? "mr-96" : ""
        }`}
      >
        {remoteError && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-3"
          >
            <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-amber-900 font-medium">
                Unable to load remote document
              </p>
              <p className="text-xs text-amber-700 mt-1">
                Using sample data instead. {remoteError}
              </p>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-6"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl text-[#0B2447] mb-2">
                {docToShow.title}
              </h1>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <Badge
                  variant="outline"
                  className="border-[#19376D] text-[#19376D]"
                >
                  {docToShow.type}
                </Badge>
                <span>Uploaded {docToShow.uploadedAt}</span>
                <span>•</span>
                <span>{docToShow.pages} pages</span>
                <span>•</span>
                <span>{docToShow.wordCount}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => setIsChatOpen(!isChatOpen)}
                className="bg-gradient-to-r from-[#0B2447] to-[#19376D] text-white"
              >
                <Sparkles className="mr-2 h-4 w-4" /> Ask Lexi
              </Button>
              <Button
                onClick={handleCopy}
                variant="outline"
                className="border-[#19376D]/30"
              >
                <Copy className="mr-2 h-4 w-4" /> Copy
              </Button>
              <Button
                onClick={handleDownload}
                className="bg-[#0B2447] text-white"
              >
                <Download className="mr-2 h-4 w-4" /> Download
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="flex gap-6 mb-6 items-center">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Summary Length:</span>
            <div className="flex gap-1 bg-white rounded-lg p-1 border">
              {(["short", "medium", "detailed"] as const).map((len) => (
                <button
                  key={len}
                  onClick={() => setSummaryLength(len)}
                  className={`px-3 py-1 rounded text-sm ${
                    summaryLength === len
                      ? "bg-[#0B2447] text-white"
                      : "text-gray-700"
                  }`}
                >
                  {len[0].toUpperCase() + len.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Tone:</span>
            <div className="flex gap-1 bg-white rounded-lg p-1 border">
              <button
                onClick={() => setTone("professional")}
                className={`px-3 py-1 rounded text-sm ${
                  tone === "professional"
                    ? "bg-[#0B2447] text-white"
                    : "text-gray-700"
                }`}
              >
                Professional
              </button>
              <button
                onClick={() => setTone("simplified")}
                className={`px-3 py-1 rounded text-sm ${
                  tone === "simplified"
                    ? "bg-[#0B2447] text-white"
                    : "text-gray-700"
                }`}
              >
                Simplified
              </button>
            </div>
          </div>
        </div>

        <Tabs defaultValue="summary">
          <TabsList className="grid grid-cols-5 mb-6">
            <TabsTrigger value="summary">Summary</TabsTrigger>
            <TabsTrigger value="clauses">Key Clauses</TabsTrigger>
            <TabsTrigger value="translation">Translation</TabsTrigger>
            <TabsTrigger value="citations">Citations</TabsTrigger>
            <TabsTrigger value="export">Export</TabsTrigger>
          </TabsList>

          <TabsContent value="summary">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card className="h-[600px]">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center gap-2">
                    <FileText className="h-5 w-5" /> Original Document
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[520px] p-4 bg-white rounded">
                    <div className="prose max-w-none text-sm">
                      <h3>Document Preview</h3>
                      <p className="text-gray-700">
                        {docToShow && docToShow.title}
                      </p>
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              <div className="space-y-6">
                <Card>
                  <CardHeader className="bg-[#0B2447] text-white">
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-[#A5D7E8]" />{" "}
                      AI-Generated Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm text-gray-600">Overview</h4>
                        <p className="text-gray-800">
                          {loadingRemote
                            ? "Loading summary..."
                            : currentSummary.overview}
                        </p>
                      </div>
                      <div>
                        <h4 className="text-sm text-gray-600">Key Points</h4>
                        <ul className="list-disc list-inside">
                          {(currentSummary?.keyPoints || []).map(
                            (p: any, i: number) => (
                              <li
                                key={i}
                                className="text-gray-800 text-sm flex items-start gap-2"
                              >
                                <CheckCircle2 className="h-4 w-4 text-green-600 mr-1" />
                                {p}
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg text-[#0B2447]">
                      Quick Clause Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {legalClauses.map((clause, idx) => (
                        <ExpandableClauseItem
                          key={idx}
                          clause={clause}
                          index={idx}
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="clauses">
            <ClauseDetector />
          </TabsContent>
          <TabsContent value="translation">
            <LanguageTranslator />
          </TabsContent>
          <TabsContent value="citations">
            <CitationExtractor />
          </TabsContent>
          <TabsContent value="export">
            <div className="max-w-2xl mx-auto">
              <ExportOptions />
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <ChatAssistant isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
