import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { BarChart3, TrendingUp, Clock, FileText } from "lucide-react";
import { toast } from "sonner";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";

const documentStats = [
  { name: "Jan", documents: 12, avgReduction: 78 },
  { name: "Feb", documents: 19, avgReduction: 82 },
  { name: "Mar", documents: 15, avgReduction: 75 },
  { name: "Apr", documents: 28, avgReduction: 85 },
  { name: "May", documents: 32, avgReduction: 88 },
  { name: "Jun", documents: 25, avgReduction: 80 },
];

const documentTypes = [
  { name: "Employment Contracts", value: 35, color: "#0B2447" },
  { name: "NDAs", value: 28, color: "#19376D" },
  { name: "Lease Agreements", value: 22, color: "#A5D7E8" },
  { name: "Service Contracts", value: 15, color: "#576CBC" },
];

const topKeywords = [
  { word: "Agreement", count: 156, size: 32 },
  { word: "Party", count: 142, size: 30 },
  { word: "Terms", count: 128, size: 28 },
  { word: "Confidential", count: 98, size: 24 },
  { word: "Termination", count: 89, size: 22 },
  { word: "Intellectual Property", count: 76, size: 20 },
  { word: "Liability", count: 67, size: 18 },
  { word: "Jurisdiction", count: 54, size: 16 },
  { word: "Compliance", count: 45, size: 14 },
  { word: "Indemnification", count: 38, size: 12 },
];

const recentDocuments = [
  {
    name: "Employment Contract - John Doe.pdf",
    date: "2025-11-04",
    originalWords: 4850,
    summaryWords: 580,
    timeSaved: "45 min",
    reduction: 88,
  },
  {
    name: "Non-Disclosure Agreement.docx",
    date: "2025-11-03",
    originalWords: 2340,
    summaryWords: 420,
    timeSaved: "25 min",
    reduction: 82,
  },
  {
    name: "Lease Agreement - Property 2025.pdf",
    date: "2025-11-02",
    originalWords: 5620,
    summaryWords: 690,
    timeSaved: "52 min",
    reduction: 88,
  },
  {
    name: "Service Contract - Vendor.pdf",
    date: "2025-11-01",
    originalWords: 3280,
    summaryWords: 510,
    timeSaved: "32 min",
    reduction: 84,
  },
  {
    name: "Partnership Agreement.docx",
    date: "2025-10-30",
    originalWords: 6890,
    summaryWords: 820,
    timeSaved: "68 min",
    reduction: 88,
  },
];

export function Analytics() {
  const totalDocuments = 131;
  const avgReduction = 83;
  const totalTimeSaved = 98.5;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl text-[#0B2447] mb-2">
              Analytics & Insights
            </h1>
            <p className="text-gray-600">
              Track your document processing metrics and efficiency gains
            </p>
          </div>
          <Button
            className="bg-gradient-to-r from-[#0B2447] to-[#19376D] hover:from-[#19376D] hover:to-[#0B2447]"
            onClick={() => {
              toast.success("Exporting analytics report...");
              setTimeout(() => {
                toast.info("Report exported as analytics_report.pdf");
              }, 1000);
            }}
          >
            <FileText className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>

        {/* Summary Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Documents</p>
                  <p className="text-3xl text-[#0B2447]">{totalDocuments}</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-xl flex items-center justify-center">
                  <FileText className="h-6 w-6 text-[#A5D7E8]" />
                </div>
              </div>
              <div className="mt-2 flex items-center gap-1 text-sm text-green-600">
                <TrendingUp className="h-4 w-4" />
                <span>+12% this month</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Avg. Reduction</p>
                  <p className="text-3xl text-[#0B2447]">{avgReduction}%</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-[#19376D] to-[#A5D7E8] rounded-xl flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="mt-2 flex items-center gap-1 text-sm text-green-600">
                <TrendingUp className="h-4 w-4" />
                <span>+3% improvement</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Time Saved</p>
                  <p className="text-3xl text-[#0B2447]">{totalTimeSaved}h</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-[#A5D7E8] to-[#19376D] rounded-xl flex items-center justify-center">
                  <Clock className="h-6 w-6 text-[#0B2447]" />
                </div>
              </div>
              <div className="mt-2 text-sm text-gray-600">This month</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Avg. Processing</p>
                  <p className="text-3xl text-[#0B2447]">2.3s</p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-[#0B2447] to-[#A5D7E8] rounded-xl flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="mt-2 text-sm text-gray-600">Per document</div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-[#0B2447]">
                Documents Processed Over Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={documentStats}>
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
                    dataKey="documents"
                    fill="#0B2447"
                    name="Documents"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-[#0B2447]">
                Average Summary Reduction
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={documentStats}>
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
                  <Line
                    type="monotone"
                    dataKey="avgReduction"
                    stroke="#19376D"
                    strokeWidth={3}
                    name="Reduction %"
                    dot={{ fill: "#19376D", r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Document Types & Keywords */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-[#0B2447]">
                Document Types
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <ResponsiveContainer width="50%" height={250}>
                  <PieChart>
                    <Pie
                      data={documentTypes}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {documentTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-3">
                  {documentTypes.map((type, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: type.color }}
                      ></div>
                      <div>
                        <p className="text-sm text-gray-800">{type.name}</p>
                        <p className="text-xs text-gray-500">{type.value}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-[#0B2447]">
                Top Legal Terms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3 items-center justify-center p-6">
                {topKeywords.map((keyword, index) => (
                  <div
                    key={index}
                    className="inline-block px-4 py-2 rounded-lg bg-gradient-to-br from-[#0B2447]/10 to-[#19376D]/5 hover:from-[#0B2447]/20 hover:to-[#19376D]/10 transition-colors cursor-pointer"
                    style={{
                      fontSize: `${keyword.size}px`,
                    }}
                  >
                    <span className="text-[#0B2447]">{keyword.word}</span>
                    <span className="text-xs text-gray-500 ml-1">
                      ({keyword.count})
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Document History Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl text-[#0B2447]">
              Recent Document History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Document Name</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Original</TableHead>
                  <TableHead className="text-right">Summary</TableHead>
                  <TableHead className="text-right">Reduction</TableHead>
                  <TableHead className="text-right">Time Saved</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentDocuments.map((doc, index) => (
                  <TableRow key={index} className="hover:bg-gray-50">
                    <TableCell className="max-w-xs truncate">
                      {doc.name}
                    </TableCell>
                    <TableCell className="text-gray-600">
                      {new Date(doc.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </TableCell>
                    <TableCell className="text-right text-gray-600">
                      {doc.originalWords.toLocaleString()} words
                    </TableCell>
                    <TableCell className="text-right text-gray-600">
                      {doc.summaryWords.toLocaleString()} words
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge
                        variant="outline"
                        className="border-green-600 text-green-600"
                      >
                        {doc.reduction}%
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right text-[#0B2447]">
                      {doc.timeSaved}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
