import { useState } from "react";
import { Eye, AlertTriangle, CheckCircle2, Info, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";
import { toast } from "sonner";

interface Clause {
  id: number;
  title: string;
  type: "risk" | "compliance" | "neutral";
  snippet: string;
  section: string;
  severity?: "high" | "medium" | "low";
  explanation: string;
}

const detectedClauses: Clause[] = [
  {
    id: 1,
    title: "Non-Compete Restriction",
    type: "risk",
    severity: "high",
    snippet:
      "For a period of twelve (12) months following termination, the Employee agrees not to engage in any business competitive with the Employer's business within a fifty (50) mile radius...",
    section: "Section 7.1",
    explanation:
      "This clause restricts your ability to work in the same industry for 12 months within 50 miles. This may limit future job opportunities.",
  },
  {
    id: 2,
    title: "Intellectual Property Assignment",
    type: "risk",
    severity: "medium",
    snippet:
      "All inventions, discoveries, designs, developments, improvements, copyrightable materials, and trade secrets conceived, developed, or reduced to practice by the Employee during employment shall be the sole and exclusive property of the Employer.",
    section: "Section 5.1",
    explanation:
      "Any work-related inventions or creations automatically belong to the company, even those developed outside work hours using company resources.",
  },
  {
    id: 3,
    title: "At-Will Employment Notice",
    type: "compliance",
    severity: "low",
    snippet:
      "Either party may terminate this Agreement with thirty (30) days' written notice following the probationary period.",
    section: "Section 8.1",
    explanation:
      "Standard termination clause providing 30 days notice. This is a fair and balanced provision.",
  },
  {
    id: 4,
    title: "Confidentiality Obligation",
    type: "neutral",
    snippet:
      "The Employee acknowledges that during employment they will have access to confidential and proprietary information. The Employee agrees to maintain the confidentiality of such information both during and after employment.",
    section: "Section 6.1",
    explanation:
      "Standard confidentiality agreement protecting company secrets. This is typical in employment contracts.",
  },
  {
    id: 5,
    title: "Termination for Cause",
    type: "risk",
    severity: "medium",
    snippet:
      "The Employer may terminate this Agreement immediately for cause, including but not limited to gross misconduct, breach of fiduciary duty, or violation of company policies.",
    section: "Section 8.2",
    explanation:
      "The employer can terminate immediately for misconduct. Ensure you understand what constitutes 'cause' and company policies.",
  },
  {
    id: 6,
    title: "Benefits Eligibility",
    type: "compliance",
    severity: "low",
    snippet:
      "The Employee shall be eligible to participate in the Employer's group health, dental, and vision insurance plans. The Employer shall pay 80% of premium costs.",
    section: "Section 3.1",
    explanation:
      "Comprehensive health benefits with 80% employer contribution. This is a competitive benefits package.",
  },
];

interface ClauseDetectorProps {
  onViewInDocument?: (section: string) => void;
}

export function ClauseDetector({ onViewInDocument }: ClauseDetectorProps) {
  const [filterType, setFilterType] = useState<string>("all");

  const filteredClauses =
    filterType === "all"
      ? detectedClauses
      : detectedClauses.filter((c) => c.type === filterType);

  const getRiskColor = (type: string, severity?: string) => {
    if (type === "risk") {
      if (severity === "high") return "bg-red-50 border-red-200";
      if (severity === "medium") return "bg-orange-50 border-orange-200";
      return "bg-yellow-50 border-yellow-200";
    }
    if (type === "compliance") return "bg-green-50 border-green-200";
    return "bg-blue-50 border-blue-200";
  };

  const getRiskIcon = (type: string) => {
    if (type === "risk")
      return <AlertTriangle className="h-5 w-5 text-red-600" />;
    if (type === "compliance")
      return <CheckCircle2 className="h-5 w-5 text-green-600" />;
    return <Info className="h-5 w-5 text-blue-600" />;
  };

  const getRiskBadge = (type: string, severity?: string) => {
    if (type === "risk") {
      const color =
        severity === "high"
          ? "bg-red-100 text-red-700"
          : severity === "medium"
          ? "bg-orange-100 text-orange-700"
          : "bg-yellow-100 text-yellow-700";
      return <Badge className={`${color} border-0`}>⚠️ Risk</Badge>;
    }
    if (type === "compliance") {
      return (
        <Badge className="bg-green-100 text-green-700 border-0">
          ✓ Compliant
        </Badge>
      );
    }
    return (
      <Badge className="bg-blue-100 text-blue-700 border-0">ℹ️ Info</Badge>
    );
  };

  return (
    <Card>
      <CardHeader className="bg-gradient-to-r from-[#0B2447] to-[#19376D] text-white rounded-t-lg">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-[#A5D7E8]" />
              Key Clauses Detected
            </CardTitle>
            <p className="text-sm text-[#A5D7E8] mt-1">
              AI-identified important terms and conditions
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant={filterType === "all" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => {
                setFilterType("all");
                toast.success("Showing all clauses");
              }}
              className="text-white hover:bg-white/20"
            >
              All
            </Button>
            <Button
              variant={filterType === "risk" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => {
                setFilterType("risk");
                toast.success("Showing risk clauses only");
              }}
              className="text-white hover:bg-white/20"
            >
              Risk
            </Button>
            <Button
              variant={filterType === "compliance" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => {
                setFilterType("compliance");
                toast.success("Showing compliance clauses only");
              }}
              className="text-white hover:bg-white/20"
            >
              Compliant
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-4">
            {filteredClauses.length === 0 ? (
              <div className="text-center py-12">
                <Filter className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600">
                  No clauses found with this filter
                </p>
              </div>
            ) : (
              filteredClauses.map((clause) => (
                <div
                  key={clause.id}
                  className={`border-2 rounded-xl p-4 transition-all hover:shadow-md ${getRiskColor(
                    clause.type,
                    clause.severity
                  )}`}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="mt-0.5">{getRiskIcon(clause.type)}</div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-[#0B2447]">{clause.title}</h4>
                        {getRiskBadge(clause.type, clause.severity)}
                      </div>
                      <p className="text-xs text-gray-600 mb-2">
                        {clause.section}
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/70 rounded-lg p-3 mb-3 border border-gray-200">
                    <p className="text-sm text-gray-700 italic leading-relaxed">
                      "{clause.snippet}"
                    </p>
                  </div>

                  <p className="text-sm text-gray-800 mb-3">
                    {clause.explanation}
                  </p>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      onViewInDocument?.(clause.section);
                      toast.success(`Viewing ${clause.title} in document`);
                    }}
                    className="text-[#19376D] border-[#19376D] hover:bg-[#19376D] hover:text-white"
                  >
                    <Eye className="h-3 w-3 mr-2" />
                    View in Document
                  </Button>
                </div>
              ))
            )}
          </div>
        </ScrollArea>

        {/* Summary Stats */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl text-red-600">
                {detectedClauses.filter((c) => c.type === "risk").length}
              </div>
              <div className="text-xs text-gray-600">Risk Items</div>
            </div>
            <div className="text-center">
              <div className="text-2xl text-green-600">
                {detectedClauses.filter((c) => c.type === "compliance").length}
              </div>
              <div className="text-xs text-gray-600">Compliant</div>
            </div>
            <div className="text-center">
              <div className="text-2xl text-blue-600">
                {detectedClauses.filter((c) => c.type === "neutral").length}
              </div>
              <div className="text-xs text-gray-600">Informational</div>
            </div>
          </div>
          {filterType !== "all" && (
            <div className="mt-4 text-center">
              <Badge variant="outline" className="text-xs">
                Showing {filteredClauses.length} of {detectedClauses.length}{" "}
                clauses
              </Badge>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
