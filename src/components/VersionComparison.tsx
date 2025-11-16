import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Upload,
  GitCompare,
  Plus,
  Minus,
  AlertCircle,
  CheckCircle2,
  FileText,
  X,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { toast } from "sonner";

interface Difference {
  type: "added" | "removed" | "modified";
  clause: string;
  leftText?: string;
  rightText?: string;
  section: string;
  risk?: "low" | "medium" | "high";
}

const mockDifferences: Difference[] = [
  {
    type: "modified",
    clause: "Compensation",
    leftText: "Annual salary of $120,000 paid bi-weekly",
    rightText: "Annual salary of $145,000 paid bi-weekly",
    section: "Section 2: Compensation",
    risk: "low",
  },
  {
    type: "added",
    clause: "Remote Work Policy",
    rightText:
      "Employee may work remotely up to 3 days per week with manager approval",
    section: "Section 3: Work Arrangements",
    risk: "low",
  },
  {
    type: "removed",
    clause: "Relocation Assistance",
    leftText: "Company will provide up to $10,000 in relocation assistance",
    section: "Section 4: Benefits",
    risk: "medium",
  },
  {
    type: "modified",
    clause: "Non-Compete Duration",
    leftText: "6-month restriction from working with direct competitors",
    rightText: "12-month restriction from working with direct competitors",
    section: "Section 7: Restrictive Covenants",
    risk: "high",
  },
  {
    type: "added",
    clause: "Equity Grant",
    rightText: "10,000 stock options vesting over 4 years with 1-year cliff",
    section: "Section 2: Compensation",
    risk: "low",
  },
  {
    type: "modified",
    clause: "PTO Accrual",
    leftText: "15 days paid time off annually",
    rightText: "20 days paid time off annually",
    section: "Section 4: Benefits",
    risk: "low",
  },
];

export function VersionComparison() {
  const [doc1Uploaded, setDoc1Uploaded] = useState(false);
  const [doc2Uploaded, setDoc2Uploaded] = useState(false);
  const [comparing, setComparing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [filterType, setFilterType] = useState<
    "all" | "added" | "removed" | "modified"
  >("all");

  const handleUploadDoc = (docNum: 1 | 2) => {
    if (docNum === 1) {
      setDoc1Uploaded(true);
      toast.success("Document 1 uploaded successfully");
    } else {
      setDoc2Uploaded(true);
      toast.success("Document 2 uploaded successfully");
    }
  };

  const handleCompare = () => {
    setComparing(true);
    toast.info("Analyzing differences...");

    setTimeout(() => {
      setComparing(false);
      setShowResults(true);
      toast.success("Comparison complete!");
    }, 2000);
  };

  const filteredDifferences =
    filterType === "all"
      ? mockDifferences
      : mockDifferences.filter((d) => d.type === filterType);

  const stats = {
    total: mockDifferences.length,
    added: mockDifferences.filter((d) => d.type === "added").length,
    removed: mockDifferences.filter((d) => d.type === "removed").length,
    modified: mockDifferences.filter((d) => d.type === "modified").length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-[#A5D7E8]/10 p-8">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl text-[#0B2447] mb-2">Version Comparison</h1>
          <p className="text-gray-600">
            Upload two documents to compare differences side-by-side
          </p>
        </motion.div>

        {!showResults ? (
          <>
            {/* Upload Section */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Document 1 */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <Card
                  className={`border-2 ${
                    doc1Uploaded
                      ? "border-green-500/30 bg-green-50/30"
                      : "border-dashed border-gray-300"
                  } hover:border-[#19376D] transition-all`}
                >
                  <CardHeader>
                    <CardTitle className="text-lg text-[#0B2447]">
                      Document 1 (Original)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {!doc1Uploaded ? (
                      <div className="text-center py-12">
                        <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 mb-4">
                          Drop file here or click to upload
                        </p>
                        <motion.div
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                        >
                          <Button onClick={() => handleUploadDoc(1)}>
                            <Upload className="mr-2 h-4 w-4" />
                            Choose File
                          </Button>
                        </motion.div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3 p-4 bg-white rounded-lg">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-lg flex items-center justify-center">
                          <FileText className="h-5 w-5 text-[#A5D7E8]" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-[#0B2447]">
                            Employment_Contract_v1.pdf
                          </p>
                          <p className="text-xs text-gray-500">
                            2.4 MB • Uploaded
                          </p>
                        </div>
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Document 2 */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <Card
                  className={`border-2 ${
                    doc2Uploaded
                      ? "border-green-500/30 bg-green-50/30"
                      : "border-dashed border-gray-300"
                  } hover:border-[#19376D] transition-all`}
                >
                  <CardHeader>
                    <CardTitle className="text-lg text-[#0B2447]">
                      Document 2 (Updated)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {!doc2Uploaded ? (
                      <div className="text-center py-12">
                        <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 mb-4">
                          Drop file here or click to upload
                        </p>
                        <motion.div
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                        >
                          <Button onClick={() => handleUploadDoc(2)}>
                            <Upload className="mr-2 h-4 w-4" />
                            Choose File
                          </Button>
                        </motion.div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3 p-4 bg-white rounded-lg">
                        <div className="w-10 h-10 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-lg flex items-center justify-center">
                          <FileText className="h-5 w-5 text-[#A5D7E8]" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-[#0B2447]">
                            Employment_Contract_v2.pdf
                          </p>
                          <p className="text-xs text-gray-500">
                            2.6 MB • Uploaded
                          </p>
                        </div>
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Compare Button */}
            {doc1Uploaded && doc2Uploaded && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Button
                    size="lg"
                    onClick={handleCompare}
                    disabled={comparing}
                    className="bg-gradient-to-r from-[#0B2447] to-[#19376D] hover:from-[#19376D] hover:to-[#0B2447]"
                  >
                    {comparing ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className="mr-2"
                        >
                          <GitCompare className="h-5 w-5" />
                        </motion.div>
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <GitCompare className="mr-2 h-5 w-5" />
                        Compare Documents
                      </>
                    )}
                  </Button>
                </motion.div>
              </motion.div>
            )}
          </>
        ) : (
          <>
            {/* Results Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6"
            >
              {/* Stats Cards */}
              <div className="grid grid-cols-4 gap-4">
                <Card
                  className="border-2 border-gray-200 hover:border-[#19376D]/30 transition-all cursor-pointer"
                  onClick={() => setFilterType("all")}
                >
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl text-[#0B2447] mb-1">
                      {stats.total}
                    </p>
                    <p className="text-xs text-gray-600">Total Changes</p>
                  </CardContent>
                </Card>
                <Card
                  className="border-2 border-green-200 hover:border-green-400 transition-all cursor-pointer"
                  onClick={() => setFilterType("added")}
                >
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl text-green-600 mb-1">
                      {stats.added}
                    </p>
                    <p className="text-xs text-gray-600">Added</p>
                  </CardContent>
                </Card>
                <Card
                  className="border-2 border-red-200 hover:border-red-400 transition-all cursor-pointer"
                  onClick={() => setFilterType("removed")}
                >
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl text-red-600 mb-1">
                      {stats.removed}
                    </p>
                    <p className="text-xs text-gray-600">Removed</p>
                  </CardContent>
                </Card>
                <Card
                  className="border-2 border-yellow-200 hover:border-yellow-400 transition-all cursor-pointer"
                  onClick={() => setFilterType("modified")}
                >
                  <CardContent className="p-4 text-center">
                    <p className="text-2xl text-yellow-600 mb-1">
                      {stats.modified}
                    </p>
                    <p className="text-xs text-gray-600">Modified</p>
                  </CardContent>
                </Card>
              </div>

              {/* Filter Badge */}
              {filterType !== "all" && (
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="gap-2">
                    Filtering: {filterType}
                    <X
                      className="h-3 w-3 cursor-pointer"
                      onClick={() => setFilterType("all")}
                    />
                  </Badge>
                </div>
              )}

              {/* Comparison Results */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-[#0B2447]">
                    Side-by-Side Comparison
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[600px]">
                    <div className="space-y-4">
                      {filteredDifferences.map((diff, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="border rounded-lg overflow-hidden"
                        >
                          {/* Header */}
                          <div className="bg-gray-50 p-3 flex items-center justify-between border-b">
                            <div className="flex items-center gap-3">
                              {diff.type === "added" && (
                                <Plus className="h-4 w-4 text-green-600" />
                              )}
                              {diff.type === "removed" && (
                                <Minus className="h-4 w-4 text-red-600" />
                              )}
                              {diff.type === "modified" && (
                                <AlertCircle className="h-4 w-4 text-yellow-600" />
                              )}
                              <div>
                                <p className="text-sm text-[#0B2447]">
                                  {diff.clause}
                                </p>
                                <p className="text-xs text-gray-500">
                                  {diff.section}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge
                                variant={
                                  diff.type === "added"
                                    ? "outline"
                                    : diff.type === "removed"
                                    ? "secondary"
                                    : "default"
                                }
                                className={
                                  diff.type === "added"
                                    ? "bg-green-50 text-green-700 border-green-300"
                                    : diff.type === "removed"
                                    ? "bg-red-50 text-red-700 border-red-300"
                                    : "bg-yellow-50 text-yellow-700 border-yellow-300"
                                }
                              >
                                {diff.type}
                              </Badge>
                              {diff.risk && (
                                <Badge
                                  variant={
                                    diff.risk === "high"
                                      ? "destructive"
                                      : "outline"
                                  }
                                  className="text-xs"
                                >
                                  {diff.risk} risk
                                </Badge>
                              )}
                            </div>
                          </div>

                          {/* Content */}
                          <div className="grid md:grid-cols-2 divide-x">
                            {/* Left (Original) */}
                            <div
                              className={`p-4 ${
                                diff.type === "removed"
                                  ? "bg-red-50/50"
                                  : diff.type === "modified"
                                  ? "bg-yellow-50/30"
                                  : ""
                              }`}
                            >
                              <p className="text-xs text-gray-500 mb-2">
                                Original Version
                              </p>
                              {diff.leftText ? (
                                <p className="text-sm text-gray-700">
                                  {diff.leftText}
                                </p>
                              ) : (
                                <p className="text-sm text-gray-400 italic">
                                  Not present
                                </p>
                              )}
                            </div>

                            {/* Right (Updated) */}
                            <div
                              className={`p-4 ${
                                diff.type === "added"
                                  ? "bg-green-50/50"
                                  : diff.type === "modified"
                                  ? "bg-yellow-50/30"
                                  : ""
                              }`}
                            >
                              <p className="text-xs text-gray-500 mb-2">
                                Updated Version
                              </p>
                              {diff.rightText ? (
                                <p className="text-sm text-gray-700">
                                  {diff.rightText}
                                </p>
                              ) : (
                                <p className="text-sm text-gray-400 italic">
                                  Removed
                                </p>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="flex gap-4">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Button
                    onClick={() => setShowResults(false)}
                    variant="outline"
                  >
                    Compare Different Documents
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Button className="bg-gradient-to-r from-[#0B2447] to-[#19376D]">
                    Export Comparison Report
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
