import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { AlertTriangle, Shield, AlertCircle, FileText, TrendingUp, CheckCircle2 } from "lucide-react";

const documentSections = [
  {
    id: 1,
    title: "1. POSITION AND DUTIES",
    content: "The Employee is hired as a Senior Software Engineer and shall perform such duties as are customarily associated with such position, including but not limited to software development, code reviews, technical documentation, and mentoring junior developers.",
    riskLevel: "low",
    riskFactors: []
  },
  {
    id: 2,
    title: "2. COMPENSATION",
    content: "The Employer shall pay the Employee an annual base salary of One Hundred Forty-Five Thousand Dollars ($145,000.00), payable in accordance with the Employer's regular payroll practices. Performance reviews will be conducted quarterly with annual salary adjustments.",
    riskLevel: "low",
    riskFactors: []
  },
  {
    id: 3,
    title: "3. INTELLECTUAL PROPERTY",
    content: "The Employee agrees that all inventions, discoveries, designs, developments, improvements, copyrightable materials, and trade secrets conceived, developed, or reduced to practice by the Employee during employment shall be the sole and exclusive property of the Employer.",
    riskLevel: "high",
    riskFactors: [
      { type: "Broad Scope", description: "IP clause covers all work, even outside regular hours" },
      { type: "Ambiguity", description: "Unclear what constitutes 'during employment'" },
      { type: "Enforceability Risk", description: "May not be enforceable in all jurisdictions" }
    ]
  },
  {
    id: 4,
    title: "4. NON-COMPETE CLAUSE",
    content: "For a period of twelve (12) months following termination, the Employee agrees not to engage in any business competitive with the Employer's business within a fifty (50) mile radius of the Employer's principal place of business.",
    riskLevel: "high",
    riskFactors: [
      { type: "Geographic Restriction", description: "50-mile radius may be considered overly broad" },
      { type: "Time Duration", description: "12-month restriction could impact career mobility" },
      { type: "Compliance Risk", description: "Some states restrict non-compete enforceability" }
    ]
  },
  {
    id: 5,
    title: "5. CONFIDENTIALITY",
    content: "The Employee acknowledges that during employment they will have access to confidential and proprietary information. The Employee agrees to maintain the confidentiality of such information both during and after employment.",
    riskLevel: "medium",
    riskFactors: [
      { type: "Vague Definition", description: "What constitutes 'confidential information' is not clearly defined" }
    ]
  },
  {
    id: 6,
    title: "6. TERMINATION",
    content: "Either party may terminate this Agreement with thirty (30) days' written notice. The Employer may terminate immediately for cause, including gross misconduct or breach of fiduciary duty.",
    riskLevel: "medium",
    riskFactors: [
      { type: "Ambiguous Terms", description: "'Gross misconduct' and 'fiduciary duty' not clearly defined" },
      { type: "Penalty Risk", description: "No severance pay mentioned for termination without cause" }
    ]
  }
];

const riskSummary = {
  totalSections: 6,
  highRisk: 2,
  mediumRisk: 2,
  lowRisk: 2,
  overallScore: 62,
  criticalIssues: [
    "Overly broad intellectual property assignment",
    "Non-compete clause may not be enforceable",
    "Vague termination conditions"
  ],
  recommendations: [
    "Consider narrowing IP clause to work-related inventions only",
    "Review non-compete clause against state laws",
    "Define 'gross misconduct' with specific examples",
    "Add severance payment clause for termination without cause"
  ]
};

export function RiskHeatmap() {
  const [selectedSection, setSelectedSection] = useState<typeof documentSections[0] | null>(null);
  const [showReport, setShowReport] = useState(false);

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'low': return 'bg-green-100 border-green-300 hover:bg-green-200';
      case 'medium': return 'bg-yellow-100 border-yellow-300 hover:bg-yellow-200';
      case 'high': return 'bg-red-100 border-red-300 hover:bg-red-200';
      default: return 'bg-gray-100 border-gray-300';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'low': return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case 'medium': return <AlertCircle className="h-4 w-4 text-yellow-600" />;
      case 'high': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default: return null;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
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
          <h2 className="text-2xl text-[#0B2447] mb-2">Legal Risk Heatmap</h2>
          <p className="text-gray-600">Automatically detect and visualize risk areas in your document</p>
        </div>
        <Dialog open={showReport} onOpenChange={setShowReport}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-[#0B2447] to-[#19376D] hover:from-[#19376D] hover:to-[#0B2447] shadow-lg">
              <FileText className="mr-2 h-4 w-4" />
              View Risk Report
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl text-[#0B2447]">Comprehensive Risk Report</DialogTitle>
            </DialogHeader>
            <div className="space-y-6 pt-4">
              {/* Risk Score */}
              <Card className="border-2 border-[#A5D7E8]/30">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Overall Risk Score</p>
                      <div className="flex items-baseline gap-2">
                        <span className={`text-4xl ${getScoreColor(riskSummary.overallScore)}`}>
                          {riskSummary.overallScore}
                        </span>
                        <span className="text-gray-600">/100</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="text-center">
                          <div className="text-2xl text-red-600">{riskSummary.highRisk}</div>
                          <div className="text-xs text-gray-600">High Risk</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl text-yellow-600">{riskSummary.mediumRisk}</div>
                          <div className="text-xs text-gray-600">Medium</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl text-green-600">{riskSummary.lowRisk}</div>
                          <div className="text-xs text-gray-600">Low Risk</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Critical Issues */}
              <Card className="border-2 border-red-200 bg-red-50/50">
                <CardHeader>
                  <CardTitle className="text-lg text-[#0B2447] flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                    Critical Issues
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {riskSummary.criticalIssues.map((issue, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2" />
                      <p className="text-sm text-gray-800">{issue}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card className="border-2 border-[#A5D7E8]/30">
                <CardHeader>
                  <CardTitle className="text-lg text-[#0B2447] flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-[#19376D]" />
                    AI Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {riskSummary.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start gap-2 p-3 bg-[#A5D7E8]/10 rounded-lg">
                      <CheckCircle2 className="h-4 w-4 text-[#19376D] mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-gray-800">{rec}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </DialogContent>
        </Dialog>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Risk Overview */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="border-2 border-[#A5D7E8]/30">
            <CardHeader className="bg-gradient-to-r from-[#0B2447] to-[#19376D] text-white rounded-t-lg">
              <CardTitle className="text-lg">Risk Distribution</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <span className="text-sm text-gray-700">High Risk</span>
                  </div>
                  <span className="text-sm text-[#0B2447]">{riskSummary.highRisk} sections</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-red-500 h-2 rounded-full" style={{ width: `${(riskSummary.highRisk / riskSummary.totalSections) * 100}%` }} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <span className="text-sm text-gray-700">Medium Risk</span>
                  </div>
                  <span className="text-sm text-[#0B2447]">{riskSummary.mediumRisk} sections</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-yellow-500 h-2 rounded-full" style={{ width: `${(riskSummary.mediumRisk / riskSummary.totalSections) * 100}%` }} />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="text-sm text-gray-700">Low Risk</span>
                  </div>
                  <span className="text-sm text-[#0B2447]">{riskSummary.lowRisk} sections</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: `${(riskSummary.lowRisk / riskSummary.totalSections) * 100}%` }} />
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="text-center">
                  <p className="text-xs text-gray-600 mb-2">Risk Score</p>
                  <div className={`text-3xl ${getScoreColor(riskSummary.overallScore)}`}>
                    {riskSummary.overallScore}/100
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {riskSummary.overallScore >= 80 ? 'Low Risk Document' :
                     riskSummary.overallScore >= 60 ? 'Moderate Risk' : 'High Risk Document'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Document Heatmap */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
              <CardHeader>
                <CardTitle className="text-lg text-[#0B2447]">Document Sections</CardTitle>
                <p className="text-sm text-gray-600">Click on any section to view detailed risk analysis</p>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px] pr-4">
                  <div className="space-y-4">
                    {documentSections.map((section, index) => (
                      <motion.div
                        key={section.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <button
                          onClick={() => setSelectedSection(section)}
                          className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 ${getRiskColor(section.riskLevel)} ${
                            selectedSection?.id === section.id ? 'ring-2 ring-[#19376D] shadow-lg' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="text-sm text-[#0B2447]">{section.title}</h3>
                            <div className="flex items-center gap-2">
                              {getRiskIcon(section.riskLevel)}
                              <Badge 
                                variant="outline" 
                                className={`text-xs ${
                                  section.riskLevel === 'high' ? 'border-red-500 text-red-700' :
                                  section.riskLevel === 'medium' ? 'border-yellow-500 text-yellow-700' :
                                  'border-green-500 text-green-700'
                                }`}
                              >
                                {section.riskLevel.charAt(0).toUpperCase() + section.riskLevel.slice(1)}
                              </Badge>
                            </div>
                          </div>
                          <p className="text-xs text-gray-700 leading-relaxed">{section.content}</p>
                          {section.riskFactors.length > 0 && (
                            <div className="mt-3 pt-3 border-t border-gray-300">
                              <p className="text-xs text-gray-600 mb-2">Risk Factors:</p>
                              <div className="space-y-1">
                                {section.riskFactors.map((factor, i) => (
                                  <div key={i} className="flex items-start gap-2">
                                    <AlertTriangle className="h-3 w-3 text-red-600 mt-0.5 flex-shrink-0" />
                                    <p className="text-xs text-gray-700">
                                      <span className="font-medium">{factor.type}:</span> {factor.description}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* AI Insight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="border-2 border-[#A5D7E8]/30 bg-gradient-to-br from-[#A5D7E8]/10 to-white">
          <CardContent className="p-6">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-[#19376D] flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="text-[#0B2447] mb-2">AI Risk Assessment</p>
                <p className="text-gray-600 text-xs leading-relaxed">
                  This document contains {riskSummary.highRisk} high-risk sections that require careful review. 
                  The primary concerns include overly broad intellectual property clauses and potentially 
                  unenforceable non-compete restrictions. We recommend consulting with a legal professional 
                  before signing this agreement.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
