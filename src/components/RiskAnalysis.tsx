import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { AlertTriangle, TrendingDown, Shield, Download } from "lucide-react";
import { toast } from "sonner";

const sentimentData = [
  { name: "Positive", value: 35, color: "#10b981" },
  { name: "Neutral", value: 50, color: "#3b82f6" },
  { name: "Negative", value: 15, color: "#ef4444" },
];

const riskScore = 42;

const riskData = [
  {
    name: "Overall Risk",
    value: riskScore,
    fill: riskScore > 70 ? "#ef4444" : riskScore > 40 ? "#f59e0b" : "#10b981",
  },
];

const compressionData = [
  {
    name: "Employment Contract",
    original: 4850,
    summary: 580,
    compression: 88,
  },
  { name: "NDA", original: 2340, summary: 420, compression: 82 },
  { name: "Lease Agreement", original: 5620, summary: 690, compression: 88 },
  { name: "Service Contract", original: 3280, summary: 510, compression: 84 },
];

export function RiskAnalysis() {
  const getRiskLevel = (score: number) => {
    if (score > 70)
      return { level: "High", color: "text-red-600", bgColor: "bg-red-50" };
    if (score > 40)
      return {
        level: "Medium",
        color: "text-orange-600",
        bgColor: "bg-orange-50",
      };
    return { level: "Low", color: "text-green-600", bgColor: "bg-green-50" };
  };

  const risk = getRiskLevel(riskScore);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl text-[#0B2447] mb-2">
              Risk & Sentiment Analysis
            </h1>
            <p className="text-gray-600">
              AI-powered document risk assessment and sentiment evaluation
            </p>
          </div>
          <Button
            className="bg-gradient-to-r from-[#0B2447] to-[#19376D] hover:from-[#19376D] hover:to-[#0B2447]"
            onClick={() => {
              toast.success("Exporting risk analysis report...");
              setTimeout(() => {
                toast.info("Risk report exported as risk_analysis.pdf");
              }, 1000);
            }}
          >
            <Download className="mr-2 h-4 w-4" />
            Export Analysis
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Risk Score Card */}
          <Card className="lg:col-span-1">
            <CardHeader className="bg-gradient-to-br from-[#0B2447] to-[#19376D] text-white rounded-t-lg">
              <CardTitle className="text-xl flex items-center gap-2">
                <Shield className="h-5 w-5 text-[#A5D7E8]" />
                Risk Score
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-col items-center">
                <ResponsiveContainer width="100%" height={200}>
                  <RadialBarChart
                    cx="50%"
                    cy="50%"
                    innerRadius="60%"
                    outerRadius="100%"
                    barSize={20}
                    data={riskData}
                    startAngle={180}
                    endAngle={0}
                  >
                    <RadialBar background dataKey="value" cornerRadius={10} />
                  </RadialBarChart>
                </ResponsiveContainer>
                <div className="text-center -mt-6">
                  <div
                    className="text-5xl mb-2"
                    style={{ color: riskData[0].fill }}
                  >
                    {riskScore}
                  </div>
                  <div
                    className={`inline-block px-4 py-1 rounded-full ${risk.bgColor}`}
                  >
                    <span className={`text-sm ${risk.color}`}>
                      {risk.level} Risk
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Non-Compete Clause</span>
                  <span className="text-red-600">High</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">IP Assignment</span>
                  <span className="text-orange-600">Medium</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Termination Terms</span>
                  <span className="text-green-600">Low</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gradient-to-br from-[#A5D7E8]/20 to-[#19376D]/10 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-5 w-5 text-[#19376D] flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="text-[#0B2447] mb-1">Risk Assessment</p>
                    <p className="text-xs text-gray-600">
                      This document contains some restrictive clauses. Consider
                      reviewing the non-compete and IP assignment sections with
                      legal counsel.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sentiment Analysis */}
          <Card className="lg:col-span-2">
            <CardHeader className="bg-gradient-to-br from-[#19376D] to-[#0B2447] text-white rounded-t-lg">
              <CardTitle className="text-xl">
                Clause Sentiment Analysis
              </CardTitle>
              <p className="text-sm text-[#A5D7E8] mt-1">
                Distribution of clause tones across the document
              </p>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex items-center justify-center">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={sentimentData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {sentimentData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="flex flex-col justify-center space-y-4">
                  <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-700">
                        Positive Clauses
                      </span>
                      <span className="text-2xl text-green-600">35%</span>
                    </div>
                    <p className="text-xs text-gray-600">
                      Benefits, compensation, standard protections
                    </p>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-700">
                        Neutral Clauses
                      </span>
                      <span className="text-2xl text-blue-600">50%</span>
                    </div>
                    <p className="text-xs text-gray-600">
                      Standard terms, procedural requirements
                    </p>
                  </div>

                  <div className="p-4 bg-red-50 rounded-lg border-l-4 border-red-500">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-700">
                        Negative Clauses
                      </span>
                      <span className="text-2xl text-red-600">15%</span>
                    </div>
                    <p className="text-xs text-gray-600">
                      Restrictive covenants, termination for cause
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Compression Analysis */}
        <Card>
          <CardHeader className="bg-gradient-to-r from-[#0B2447] to-[#19376D] text-white rounded-t-lg">
            <CardTitle className="text-xl flex items-center gap-2">
              <TrendingDown className="h-5 w-5 text-[#A5D7E8]" />
              Document Length vs Summary Compression
            </CardTitle>
            <p className="text-sm text-[#A5D7E8] mt-1">
              Comparison of original document sizes and summary compression
              ratios
            </p>
          </CardHeader>
          <CardContent className="p-6">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={compressionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar
                  dataKey="original"
                  fill="#0B2447"
                  name="Original (words)"
                  radius={[8, 8, 0, 0]}
                />
                <Bar
                  dataKey="summary"
                  fill="#A5D7E8"
                  name="Summary (words)"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>

            <div className="mt-6 grid md:grid-cols-4 gap-4">
              {compressionData.map((doc, index) => (
                <div
                  key={index}
                  className="text-center p-4 bg-gradient-to-br from-[#A5D7E8]/20 to-[#19376D]/10 rounded-lg"
                >
                  <div className="text-2xl text-[#0B2447] mb-1">
                    {doc.compression}%
                  </div>
                  <div className="text-xs text-gray-600 truncate">
                    {doc.name}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Reduced</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
