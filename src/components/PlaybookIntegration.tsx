import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  Plus,
  AlertTriangle,
  CheckCircle2,
  Edit,
  Trash2,
  Lightbulb,
  FileText,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { toast } from "sonner";

interface ClauseTemplate {
  id: number;
  title: string;
  category: string;
  standardText: string;
  riskLevel: "acceptable" | "review" | "reject";
  notes: string;
}

interface Deviation {
  id: number;
  clauseTitle: string;
  documentText: string;
  standardText: string;
  deviationType: "missing" | "modified" | "additional";
  severity: "high" | "medium" | "low";
  suggestion: string;
}

const mockTemplates: ClauseTemplate[] = [
  {
    id: 1,
    title: "Intellectual Property Assignment",
    category: "IP Rights",
    standardText:
      "All work product, inventions, and intellectual property created during employment shall be the exclusive property of the Company. Employee agrees to assign all rights, title, and interest to the Company.",
    riskLevel: "acceptable",
    notes:
      "Must include work-for-hire provisions and exclude personal projects created outside work hours.",
  },
  {
    id: 2,
    title: "Non-Compete Duration",
    category: "Restrictive Covenants",
    standardText:
      "Employee agrees not to engage in competitive activities for a period of 6 months following termination, within a 25-mile radius of company headquarters.",
    riskLevel: "review",
    notes:
      "6 months maximum, 25-mile radius. Longer periods or broader scope require legal review.",
  },
  {
    id: 3,
    title: "Termination Notice Period",
    category: "Employment Terms",
    standardText:
      "Either party may terminate employment with 30 days written notice. Company may provide payment in lieu of notice at its discretion.",
    riskLevel: "acceptable",
    notes: "Standard 30-day notice. Immediate termination for cause allowed.",
  },
  {
    id: 4,
    title: "Confidentiality Obligations",
    category: "Confidentiality",
    standardText:
      "Employee shall not disclose any confidential information, trade secrets, or proprietary data to third parties during or after employment. Obligations survive termination indefinitely.",
    riskLevel: "acceptable",
    notes:
      "Must define 'confidential information' clearly. Exclude publicly available information.",
  },
];

const mockDeviations: Deviation[] = [
  {
    id: 1,
    clauseTitle: "Non-Compete Duration",
    documentText:
      "Employee agrees not to engage in competitive activities for a period of 12 months following termination, within a 50-mile radius.",
    standardText:
      "Employee agrees not to engage in competitive activities for a period of 6 months following termination, within a 25-mile radius.",
    deviationType: "modified",
    severity: "high",
    suggestion:
      "Reduce non-compete duration to 6 months and radius to 25 miles to align with company standard. Extended restrictions may not be enforceable in some jurisdictions.",
  },
  {
    id: 2,
    clauseTitle: "Unlimited IP Assignment",
    documentText:
      "All inventions, ideas, and creative works developed by Employee at any time shall belong to Company.",
    standardText:
      "All work product created during employment using company resources shall belong to Company.",
    deviationType: "modified",
    severity: "high",
    suggestion:
      "Narrow scope to work-related IP only. Current language is overly broad and may be unenforceable. Add exception for personal projects.",
  },
  {
    id: 3,
    clauseTitle: "Remote Work Policy",
    documentText:
      "Employee may work remotely up to 3 days per week with manager approval.",
    standardText: "",
    deviationType: "additional",
    severity: "low",
    suggestion:
      "This is a beneficial addition. Consider adding to standard template for flexibility.",
  },
  {
    id: 4,
    clauseTitle: "Arbitration Clause",
    documentText: "",
    standardText: "Any disputes shall be resolved through binding arbitration.",
    deviationType: "missing",
    severity: "medium",
    suggestion:
      "Add arbitration clause to avoid costly litigation. Standard language available in playbook.",
  },
];

export function PlaybookIntegration() {
  const [templates, setTemplates] = useState<ClauseTemplate[]>(mockTemplates);
  const [deviations] = useState<Deviation[]>(mockDeviations);
  const [showAddTemplate, setShowAddTemplate] = useState(false);
  const [newTemplate, setNewTemplate] = useState<Partial<ClauseTemplate>>({
    title: "",
    category: "",
    standardText: "",
    riskLevel: "acceptable",
    notes: "",
  });

  const handleAddTemplate = () => {
    if (!newTemplate.title || !newTemplate.standardText) {
      toast.error("Please fill in required fields");
      return;
    }

    const template: ClauseTemplate = {
      id: templates.length + 1,
      title: newTemplate.title || "",
      category: newTemplate.category || "General",
      standardText: newTemplate.standardText || "",
      riskLevel: newTemplate.riskLevel || "acceptable",
      notes: newTemplate.notes || "",
    };

    setTemplates([...templates, template]);
    setShowAddTemplate(false);
    setNewTemplate({
      title: "",
      category: "",
      standardText: "",
      riskLevel: "acceptable",
      notes: "",
    });
    toast.success("Template added to playbook");
  };

  const handleDeleteTemplate = (id: number) => {
    setTemplates(templates.filter((t) => t.id !== id));
    toast.success("Template removed");
  };

  const stats = {
    totalTemplates: templates.length,
    deviations: deviations.length,
    highSeverity: deviations.filter((d) => d.severity === "high").length,
    compliance: Math.round(
      ((templates.length -
        deviations.filter((d) => d.deviationType !== "additional").length) /
        templates.length) *
        100
    ),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-[#A5D7E8]/10 p-8">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl text-[#0B2447] mb-2">
            Clause Playbook & Policy Compliance
          </h1>
          <p className="text-gray-600">
            Define standard clause templates and automatically detect deviations
            in contracts
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card className="border-2 border-[#A5D7E8]/30">
            <CardContent className="p-4 text-center">
              <p className="text-2xl text-[#0B2447] mb-1">
                {stats.totalTemplates}
              </p>
              <p className="text-xs text-gray-600">Standard Templates</p>
            </CardContent>
          </Card>
          <Card className="border-2 border-yellow-200">
            <CardContent className="p-4 text-center">
              <p className="text-2xl text-yellow-600 mb-1">
                {stats.deviations}
              </p>
              <p className="text-xs text-gray-600">Deviations Found</p>
            </CardContent>
          </Card>
          <Card className="border-2 border-red-200">
            <CardContent className="p-4 text-center">
              <p className="text-2xl text-red-600 mb-1">{stats.highSeverity}</p>
              <p className="text-xs text-gray-600">High Severity</p>
            </CardContent>
          </Card>
          <Card className="border-2 border-green-200">
            <CardContent className="p-4 text-center">
              <p className="text-2xl text-green-600 mb-1">
                {stats.compliance}%
              </p>
              <p className="text-xs text-gray-600">Compliance Rate</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="playbook" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="playbook">Standard Playbook</TabsTrigger>
            <TabsTrigger value="deviations">
              Deviations & Suggestions
            </TabsTrigger>
          </TabsList>

          {/* Playbook Tab */}
          <TabsContent value="playbook">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-lg text-[#0B2447]">
                      Clause Templates
                    </CardTitle>
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Button
                        onClick={() => setShowAddTemplate(!showAddTemplate)}
                        size="sm"
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Add Template
                      </Button>
                    </motion.div>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[600px]">
                      <div className="space-y-4">
                        <AnimatePresence>
                          {showAddTemplate && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="p-4 bg-[#A5D7E8]/10 rounded-lg border-2 border-[#19376D]/30"
                            >
                              <h3 className="text-sm text-[#0B2447] mb-4">
                                Add New Template
                              </h3>
                              <div className="space-y-3">
                                <div>
                                  <Label htmlFor="title">Clause Title*</Label>
                                  <Input
                                    id="title"
                                    value={newTemplate.title}
                                    onChange={(e) =>
                                      setNewTemplate({
                                        ...newTemplate,
                                        title: e.target.value,
                                      })
                                    }
                                    placeholder="e.g., Intellectual Property Assignment"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="category">Category</Label>
                                  <Input
                                    id="category"
                                    value={newTemplate.category}
                                    onChange={(e) =>
                                      setNewTemplate({
                                        ...newTemplate,
                                        category: e.target.value,
                                      })
                                    }
                                    placeholder="e.g., IP Rights"
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="text">Standard Text*</Label>
                                  <Textarea
                                    id="text"
                                    value={newTemplate.standardText}
                                    onChange={(e) =>
                                      setNewTemplate({
                                        ...newTemplate,
                                        standardText: e.target.value,
                                      })
                                    }
                                    placeholder="Enter the standard clause language..."
                                    rows={4}
                                  />
                                </div>
                                <div>
                                  <Label htmlFor="notes">
                                    Notes & Guidelines
                                  </Label>
                                  <Textarea
                                    id="notes"
                                    value={newTemplate.notes}
                                    onChange={(e) =>
                                      setNewTemplate({
                                        ...newTemplate,
                                        notes: e.target.value,
                                      })
                                    }
                                    placeholder="Additional guidance for this clause..."
                                    rows={2}
                                  />
                                </div>
                                <div className="flex gap-2">
                                  <motion.div whileHover={{ scale: 1.03 }}>
                                    <Button onClick={handleAddTemplate}>
                                      Save Template
                                    </Button>
                                  </motion.div>
                                  <Button
                                    variant="outline"
                                    onClick={() => setShowAddTemplate(false)}
                                  >
                                    Cancel
                                  </Button>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {templates.map((template, index) => (
                          <motion.div
                            key={template.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.01 }}
                            className="p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-[#A5D7E8]/50 transition-all"
                          >
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h3 className="text-sm text-[#0B2447] mb-1">
                                  {template.title}
                                </h3>
                                <Badge variant="outline" className="text-xs">
                                  {template.category}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-2">
                                <Badge
                                  variant={
                                    template.riskLevel === "acceptable"
                                      ? "outline"
                                      : template.riskLevel === "review"
                                      ? "secondary"
                                      : "destructive"
                                  }
                                  className="text-xs"
                                >
                                  {template.riskLevel}
                                </Badge>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() =>
                                    handleDeleteTemplate(template.id)
                                  }
                                >
                                  <Trash2 className="h-4 w-4 text-gray-400" />
                                </Button>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <div className="p-3 bg-gray-50 rounded text-xs text-gray-700">
                                {template.standardText}
                              </div>
                              {template.notes && (
                                <div className="flex gap-2 text-xs text-gray-600">
                                  <BookOpen className="h-4 w-4 flex-shrink-0" />
                                  <p>{template.notes}</p>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-[#A5D7E8]/30">
                <CardHeader>
                  <CardTitle className="text-lg text-[#0B2447]">
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <motion.div whileHover={{ scale: 1.02 }}>
                    <Button variant="outline" className="w-full justify-start">
                      <FileText className="mr-2 h-4 w-4" />
                      Import Playbook
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.02 }}>
                    <Button variant="outline" className="w-full justify-start">
                      <BookOpen className="mr-2 h-4 w-4" />
                      Export Playbook
                    </Button>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.02 }}>
                    <Button variant="outline" className="w-full justify-start">
                      <Edit className="mr-2 h-4 w-4" />
                      Bulk Edit Templates
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Deviations Tab */}
          <TabsContent value="deviations">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-[#0B2447]">
                  Contract Deviations from Standard Playbook
                </CardTitle>
                <p className="text-sm text-gray-600">
                  Review clauses that differ from your standard templates
                </p>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[600px]">
                  <div className="space-y-6">
                    {deviations.map((deviation, index) => (
                      <motion.div
                        key={deviation.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-2 rounded-lg overflow-hidden"
                      >
                        {/* Header */}
                        <div className="bg-gray-50 p-4 flex items-center justify-between border-b">
                          <div className="flex items-center gap-3">
                            {deviation.deviationType === "missing" && (
                              <AlertTriangle className="h-5 w-5 text-yellow-600" />
                            )}
                            {deviation.deviationType === "modified" && (
                              <Edit className="h-5 w-5 text-orange-600" />
                            )}
                            {deviation.deviationType === "additional" && (
                              <Plus className="h-5 w-5 text-blue-600" />
                            )}
                            <div>
                              <h3 className="text-sm text-[#0B2447]">
                                {deviation.clauseTitle}
                              </h3>
                              <p className="text-xs text-gray-500 capitalize">
                                {deviation.deviationType} Clause
                              </p>
                            </div>
                          </div>
                          <Badge
                            variant={
                              deviation.severity === "high"
                                ? "destructive"
                                : deviation.severity === "medium"
                                ? "secondary"
                                : "outline"
                            }
                          >
                            {deviation.severity} severity
                          </Badge>
                        </div>

                        {/* Comparison */}
                        <div className="grid md:grid-cols-2 divide-x">
                          <div className="p-4">
                            <p className="text-xs text-gray-500 mb-2">
                              Standard Template
                            </p>
                            {deviation.standardText ? (
                              <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded">
                                {deviation.standardText}
                              </p>
                            ) : (
                              <p className="text-sm text-gray-400 italic">
                                Not in playbook
                              </p>
                            )}
                          </div>
                          <div className="p-4">
                            <p className="text-xs text-gray-500 mb-2">
                              Contract Version
                            </p>
                            {deviation.documentText ? (
                              <p className="text-sm text-gray-700 bg-yellow-50 p-3 rounded">
                                {deviation.documentText}
                              </p>
                            ) : (
                              <p className="text-sm text-gray-400 italic">
                                Missing from contract
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Suggestion */}
                        <div className="p-4 bg-blue-50 border-t">
                          <div className="flex gap-2">
                            <Lightbulb className="h-5 w-5 text-blue-600 flex-shrink-0" />
                            <div>
                              <p className="text-xs text-blue-900 mb-1">
                                AI Suggestion
                              </p>
                              <p className="text-sm text-blue-800">
                                {deviation.suggestion}
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-2 mt-3">
                            <motion.div whileHover={{ scale: 1.03 }}>
                              <Button size="sm" variant="outline">
                                Apply Suggestion
                              </Button>
                            </motion.div>
                            <motion.div whileHover={{ scale: 1.03 }}>
                              <Button size="sm" variant="outline">
                                Accept as-is
                              </Button>
                            </motion.div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
