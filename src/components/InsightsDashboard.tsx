import { motion } from "motion/react";
import { FileText, Shield, Clock, TrendingUp, AlertTriangle, CheckCircle2, PieChart, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { ScrollArea } from "./ui/scroll-area";

const dashboardStats = {
  totalDocuments: 24,
  totalClauses: 342,
  highRiskClauses: 45,
  avgRiskScore: 58,
  timeSaved: "127 hours",
  documentsThisMonth: 8,
  avgProcessingTime: "2.3 mins"
};

const clauseTypeBreakdown = [
  { type: "Confidentiality", count: 68, risk: "low", percentage: 20 },
  { type: "IP Assignment", count: 55, risk: "medium", percentage: 16 },
  { type: "Non-Compete", count: 48, risk: "high", percentage: 14 },
  { type: "Termination", count: 42, risk: "low", percentage: 12 },
  { type: "Indemnification", count: 38, risk: "medium", percentage: 11 },
  { type: "Liability", count: 34, risk: "high", percentage: 10 },
  { type: "Payment Terms", count: 30, risk: "low", percentage: 9 },
  { type: "Other", count: 27, risk: "low", percentage: 8 }
];

const riskDistribution = [
  { level: "Low Risk", count: 189, percentage: 55, color: "bg-green-500" },
  { level: "Medium Risk", count: 108, percentage: 32, color: "bg-yellow-500" },
  { level: "High Risk", count: 45, percentage: 13, color: "bg-red-500" }
];

const recentActivity = [
  { doc: "Employment_Contract.pdf", action: "Analyzed", time: "2 hours ago", risk: 65 },
  { doc: "NDA_Agreement.docx", action: "Analyzed", time: "5 hours ago", risk: 35 },
  { doc: "Service_Contract.pdf", action: "Analyzed", time: "Yesterday", risk: 72 },
  { doc: "Lease_Agreement.pdf", action: "Analyzed", time: "2 days ago", risk: 48 }
];

export function InsightsDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-[#A5D7E8]/10 p-8">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl text-[#0B2447] mb-2">Insights Dashboard</h1>
          <p className="text-gray-600">Comprehensive analytics and metrics for your legal document analysis</p>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <Card className="border-2 border-[#A5D7E8]/30">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-lg flex items-center justify-center">
                    <FileText className="h-6 w-6 text-[#A5D7E8]" />
                  </div>
                  <div>
                    <p className="text-2xl text-[#0B2447]">{dashboardStats.totalDocuments}</p>
                    <p className="text-sm text-gray-600">Documents Analyzed</p>
                    <p className="text-xs text-green-600 mt-1">+{dashboardStats.documentsThisMonth} this month</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <Card className="border-2 border-blue-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl text-blue-600">{dashboardStats.totalClauses}</p>
                    <p className="text-sm text-gray-600">Total Clauses</p>
                    <p className="text-xs text-gray-500 mt-1">Across all documents</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <Card className="border-2 border-red-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <p className="text-2xl text-red-600">{dashboardStats.highRiskClauses}</p>
                    <p className="text-sm text-gray-600">High Risk Clauses</p>
                    <p className="text-xs text-gray-500 mt-1">{Math.round((dashboardStats.highRiskClauses / dashboardStats.totalClauses) * 100)}% of total</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.02, y: -4 }}
          >
            <Card className="border-2 border-green-200">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Clock className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-2xl text-green-600">{dashboardStats.timeSaved}</p>
                    <p className="text-sm text-gray-600">Time Saved</p>
                    <p className="text-xs text-gray-500 mt-1">vs manual review</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Risk Heatmap */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg text-[#0B2447] flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Risk Distribution Heatmap
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {riskDistribution.map((risk, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full ${risk.color}`}></div>
                        <span className="text-sm text-gray-700">{risk.level}</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        {risk.count} clauses ({risk.percentage}%)
                      </div>
                    </div>
                    <div className="relative h-8 bg-gray-100 rounded-lg overflow-hidden">
                      <motion.div
                        className={`absolute inset-y-0 left-0 ${risk.color} flex items-center justify-end pr-3`}
                        initial={{ width: 0 }}
                        animate={{ width: `${risk.percentage}%` }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                      >
                        <span className="text-xs text-white">{risk.percentage}%</span>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-blue-900 mb-1">Average Risk Score: {dashboardStats.avgRiskScore}/100</p>
                    <p className="text-xs text-blue-700">
                      Your documents have a moderate risk profile. Focus on reviewing the {dashboardStats.highRiskClauses} high-risk clauses identified.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-[#0B2447]">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[340px]">
                <div className="space-y-3">
                  {recentActivity.map((activity, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02, x: 4 }}
                      className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border-2 border-transparent hover:border-[#A5D7E8]/50 transition-all"
                    >
                      <div className="w-10 h-10 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-lg flex items-center justify-center flex-shrink-0">
                        <FileText className="h-5 w-5 text-[#A5D7E8]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-[#0B2447] truncate">{activity.doc}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                      <Badge variant={
                        activity.risk >= 70 ? 'destructive' :
                        activity.risk >= 50 ? 'secondary' :
                        'outline'
                      } className="text-xs">
                        {activity.risk}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Clause Type Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg text-[#0B2447] flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Most Common Clause Types
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                {clauseTypeBreakdown.slice(0, 4).map((clause, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-700">{clause.type}</span>
                        <Badge variant={
                          clause.risk === 'high' ? 'destructive' :
                          clause.risk === 'medium' ? 'secondary' :
                          'outline'
                        } className="text-xs">
                          {clause.risk}
                        </Badge>
                      </div>
                      <span className="text-gray-600">{clause.count}</span>
                    </div>
                    <Progress value={clause.percentage} className="h-2" />
                  </motion.div>
                ))}
              </div>
              <div className="space-y-4">
                {clauseTypeBreakdown.slice(4).map((clause, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: (index + 4) * 0.05 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-700">{clause.type}</span>
                        <Badge variant={
                          clause.risk === 'high' ? 'destructive' :
                          clause.risk === 'medium' ? 'secondary' :
                          'outline'
                        } className="text-xs">
                          {clause.risk}
                        </Badge>
                      </div>
                      <span className="text-gray-600">{clause.count}</span>
                    </div>
                    <Progress value={clause.percentage} className="h-2" />
                  </motion.div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Document Metadata Summary */}
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <motion.div whileHover={{ scale: 1.02 }}>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8 text-purple-600" />
                </div>
                <p className="text-2xl text-purple-600 mb-1">{dashboardStats.avgProcessingTime}</p>
                <p className="text-sm text-gray-600">Avg Processing Time</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }}>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-cyan-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-8 w-8 text-cyan-600" />
                </div>
                <p className="text-2xl text-cyan-600 mb-1">95%</p>
                <p className="text-sm text-gray-600">Accuracy Rate</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }}>
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-indigo-100 rounded-full flex items-center justify-center">
                  <Shield className="h-8 w-8 text-indigo-600" />
                </div>
                <p className="text-2xl text-indigo-600 mb-1">287</p>
                <p className="text-sm text-gray-600">Risks Identified</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
