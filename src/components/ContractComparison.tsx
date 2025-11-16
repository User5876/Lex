import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import {
  Upload,
  FileText,
  AlertCircle,
  CheckCircle2,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";
import { toast } from "sonner";

const mockComparison = {
  versionA: {
    name: "Original Employment Contract.pdf",
    uploadedAt: "Nov 4, 2025",
    sections: [
      {
        title: "Compensation",
        content: "Base salary of $145,000 annually",
        status: "same",
      },
      {
        title: "Benefits",
        content:
          "Health insurance (80% employer-paid), 401k with 5% match, 20 days PTO",
        status: "different",
      },
      {
        title: "Non-Compete",
        content: "12-month restriction within 50-mile radius",
        status: "worse",
      },
      {
        title: "IP Rights",
        content: "All work-related inventions belong to employer",
        status: "same",
      },
      {
        title: "Termination",
        content: "30 days notice required",
        status: "better",
      },
    ],
  },
  versionB: {
    name: "Revised Employment Contract.pdf",
    uploadedAt: "Nov 4, 2025",
    sections: [
      {
        title: "Compensation",
        content: "Base salary of $145,000 annually",
        status: "same",
      },
      {
        title: "Benefits",
        content:
          "Health insurance (80% employer-paid), 401k with 5% match, 25 days PTO, gym membership",
        status: "different",
      },
      {
        title: "Non-Compete",
        content: "6-month restriction within 25-mile radius",
        status: "better",
      },
      {
        title: "IP Rights",
        content: "All work-related inventions belong to employer",
        status: "same",
      },
      {
        title: "Termination",
        content: "60 days notice required or payment in lieu",
        status: "worse",
      },
    ],
  },
  differences: [
    {
      section: "Benefits",
      type: "improvement",
      details: "Version B includes 5 additional PTO days and gym membership",
      impact: "Positive for employee",
    },
    {
      section: "Non-Compete",
      type: "improvement",
      details:
        "Version B reduces restriction period from 12 to 6 months and radius from 50 to 25 miles",
      impact: "Significantly better for employee mobility",
    },
    {
      section: "Termination",
      type: "concern",
      details: "Version B requires 60 days notice instead of 30 days",
      impact: "Less flexibility for employee departure",
    },
  ],
  summary: {
    improvements: 2,
    concerns: 1,
    unchanged: 2,
    recommendation:
      "Version B is generally more favorable, offering better benefits and reduced non-compete restrictions. However, consider negotiating the termination notice period back to 30 days.",
  },
};

export function ContractComparison() {
  const [uploadedA, setUploadedA] = useState(true);
  const [uploadedB, setUploadedB] = useState(true);
  const [isComparing, setIsComparing] = useState(false);
  const [showComparison, setShowComparison] = useState(false);

  const handleCompare = () => {
    if (!uploadedA || !uploadedB) {
      toast.error("Please upload both contracts to compare");
      return;
    }
    setIsComparing(true);
    setTimeout(() => {
      setIsComparing(false);
      setShowComparison(true);
      toast.success("Comparison complete!");
    }, 2000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "better":
        return <TrendingUp className="h-4 w-4 text-green-600" />;
      case "worse":
        return <TrendingDown className="h-4 w-4 text-red-600" />;
      case "different":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />;
      default:
        return <Minus className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "better":
        return "bg-green-50 border-green-300";
      case "worse":
        return "bg-red-50 border-red-300";
      case "different":
        return "bg-yellow-50 border-yellow-300";
      default:
        return "bg-gray-50 border-gray-300";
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
            Smart Contract Comparison
          </h2>
          <p className="text-gray-600">
            Upload two contracts to compare clauses, obligations, and terms
          </p>
        </div>
        <Button
          onClick={handleCompare}
          disabled={!uploadedA || !uploadedB || isComparing}
          className="bg-gradient-to-r from-[#0B2447] to-[#19376D] hover:from-[#19376D] hover:to-[#0B2447] shadow-lg"
        >
          {isComparing ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="mr-2"
              >
                <FileText className="h-4 w-4" />
              </motion.div>
              Comparing...
            </>
          ) : (
            <>
              <FileText className="mr-2 h-4 w-4" />
              Compare Contracts
            </>
          )}
        </Button>
      </motion.div>

      {!showComparison ? (
        <div className="grid md:grid-cols-2 gap-6">
          {/* Version A Upload */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
              <CardHeader className="bg-gradient-to-r from-[#0B2447] to-[#19376D] text-white rounded-t-lg">
                <CardTitle className="text-lg">Version A</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {uploadedA ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                      <div className="flex-1">
                        <p className="text-sm text-[#0B2447]">
                          {mockComparison.versionA.name}
                        </p>
                        <p className="text-xs text-gray-600">
                          Uploaded {mockComparison.versionA.uploadedAt}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => setUploadedA(false)}
                    >
                      <Upload className="mr-2 h-4 w-4" />
                      Replace Document
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-2xl flex items-center justify-center">
                      <Upload className="h-8 w-8 text-[#A5D7E8]" />
                    </div>
                    <h3 className="text-lg text-[#0B2447] mb-2">
                      Upload First Contract
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Drop your PDF or DOCX file here
                    </p>
                    <Button
                      onClick={() => setUploadedA(true)}
                      className="bg-[#0B2447] hover:bg-[#19376D]"
                    >
                      Choose File
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Version B Upload */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
              <CardHeader className="bg-gradient-to-r from-[#19376D] to-[#0B2447] text-white rounded-t-lg">
                <CardTitle className="text-lg">Version B</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {uploadedB ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                      <div className="flex-1">
                        <p className="text-sm text-[#0B2447]">
                          {mockComparison.versionB.name}
                        </p>
                        <p className="text-xs text-gray-600">
                          Uploaded {mockComparison.versionB.uploadedAt}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => setUploadedB(false)}
                    >
                      <Upload className="mr-2 h-4 w-4" />
                      Replace Document
                    </Button>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#19376D] to-[#0B2447] rounded-2xl flex items-center justify-center">
                      <Upload className="h-8 w-8 text-[#A5D7E8]" />
                    </div>
                    <h3 className="text-lg text-[#0B2447] mb-2">
                      Upload Second Contract
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Drop your PDF or DOCX file here
                    </p>
                    <Button
                      onClick={() => setUploadedB(true)}
                      className="bg-[#19376D] hover:bg-[#0B2447]"
                    >
                      Choose File
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* Summary Card */}
            <Card className="border-2 border-[#A5D7E8]/30 bg-gradient-to-br from-[#A5D7E8]/10 to-white">
              <CardHeader>
                <CardTitle className="text-xl text-[#0B2447]">
                  Comparison Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                    <div className="text-2xl text-green-600 mb-1">
                      {mockComparison.summary.improvements}
                    </div>
                    <div className="text-xs text-gray-600">Improvements</div>
                  </div>
                  <div className="text-center p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                    <div className="text-2xl text-red-600 mb-1">
                      {mockComparison.summary.concerns}
                    </div>
                    <div className="text-xs text-gray-600">Concerns</div>
                  </div>
                  <div className="text-center p-4 bg-gray-50 border-2 border-gray-200 rounded-lg">
                    <div className="text-2xl text-gray-600 mb-1">
                      {mockComparison.summary.unchanged}
                    </div>
                    <div className="text-xs text-gray-600">Unchanged</div>
                  </div>
                </div>
                <div className="p-4 bg-[#A5D7E8]/10 border-2 border-[#19376D]/20 rounded-lg">
                  <p className="text-sm text-gray-800 leading-relaxed">
                    <span className="text-[#0B2447]">AI Recommendation:</span>{" "}
                    {mockComparison.summary.recommendation}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Side-by-Side Comparison */}
            <Card className="border-2 border-[#A5D7E8]/30">
              <CardHeader>
                <CardTitle className="text-xl text-[#0B2447]">
                  Section-by-Section Comparison
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px]">
                  <div className="space-y-6">
                    {mockComparison.versionA.sections.map((sectionA, index) => {
                      const sectionB = mockComparison.versionB.sections[index];
                      return (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <h3 className="text-sm text-[#0B2447]">
                                {sectionA.title}
                              </h3>
                              <Badge variant="outline" className="text-xs">
                                {sectionA.status === sectionB.status &&
                                sectionA.status === "same"
                                  ? "No Change"
                                  : sectionB.status === "better"
                                  ? "Improved in B"
                                  : sectionB.status === "worse"
                                  ? "Worse in B"
                                  : "Modified"}
                              </Badge>
                            </div>
                            <div className="grid md:grid-cols-2 gap-4">
                              {/* Version A */}
                              <div
                                className={`p-4 rounded-lg border-2 ${getStatusColor(
                                  sectionA.status
                                )}`}
                              >
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="text-xs text-gray-600">
                                    Version A
                                  </span>
                                  {getStatusIcon(sectionA.status)}
                                </div>
                                <p className="text-sm text-gray-800">
                                  {sectionA.content}
                                </p>
                              </div>
                              {/* Version B */}
                              <div
                                className={`p-4 rounded-lg border-2 ${getStatusColor(
                                  sectionB.status
                                )}`}
                              >
                                <div className="flex items-center gap-2 mb-2">
                                  <span className="text-xs text-gray-600">
                                    Version B
                                  </span>
                                  {getStatusIcon(sectionB.status)}
                                </div>
                                <p className="text-sm text-gray-800">
                                  {sectionB.content}
                                </p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Key Differences */}
            <Card className="border-2 border-[#A5D7E8]/30">
              <CardHeader>
                <CardTitle className="text-xl text-[#0B2447]">
                  Key Differences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockComparison.differences.map((diff, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className={`p-4 rounded-lg border-2 ${
                      diff.type === "improvement"
                        ? "bg-green-50 border-green-200"
                        : "bg-red-50 border-red-200"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {diff.type === "improvement" ? (
                        <TrendingUp className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      ) : (
                        <TrendingDown className="h-5 w-5 text-red-600 mt-0.5 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm text-[#0B2447]">
                            {diff.section}
                          </span>
                          <Badge
                            variant={
                              diff.type === "improvement"
                                ? "outline"
                                : "secondary"
                            }
                            className="text-xs"
                          >
                            {diff.type === "improvement"
                              ? "Improvement"
                              : "Concern"}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-800 mb-2">
                          {diff.details}
                        </p>
                        <p className="text-xs text-gray-600 italic">
                          {diff.impact}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>

            <div className="flex gap-4">
              <Button
                onClick={() => setShowComparison(false)}
                variant="outline"
                className="border-[#19376D]/30 hover:border-[#19376D]"
              >
                Upload Different Contracts
              </Button>
              <Button
                className="bg-gradient-to-r from-[#0B2447] to-[#19376D] hover:from-[#19376D] hover:to-[#0B2447]"
                onClick={() => {
                  const reportData = `
CONTRACT COMPARISON REPORT
Generated: ${new Date().toLocaleDateString()}

SUMMARY
--------
Improvements: ${mockComparison.summary.improvements}
Concerns: ${mockComparison.summary.concerns}
Unchanged: ${mockComparison.summary.unchanged}

AI RECOMMENDATION:
${mockComparison.summary.recommendation}

KEY DIFFERENCES:
${mockComparison.differences
  .map(
    (diff, i) => `
${i + 1}. ${diff.section}
   Type: ${diff.type}
   Details: ${diff.details}
   Impact: ${diff.impact}
`
  )
  .join("")}

SECTION COMPARISON:
${mockComparison.versionA.sections
  .map(
    (section, i) => `
${section.title}
Version A: ${section.content}
Version B: ${mockComparison.versionB.sections[i].content}
Status: ${mockComparison.versionB.sections[i].status}
`
  )
  .join("\n")}
                  `;
                  toast.success("Comparison report exported successfully!");
                  toast.info("Report ready for download as PDF");
                }}
              >
                Export Comparison Report
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
