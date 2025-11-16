import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Badge } from "./ui/badge";
import {
  FileText,
  Sparkles,
  Download,
  Copy,
  Eye,
  Calendar,
} from "lucide-react";
import { toast } from "sonner";

const templates = [
  {
    id: "nda",
    name: "Non-Disclosure Agreement (NDA)",
    description: "Confidentiality agreement to protect sensitive information",
    fields: [
      "partyAName",
      "partyBName",
      "effectiveDate",
      "duration",
      "purpose",
    ],
  },
  {
    id: "mou",
    name: "Memorandum of Understanding (MoU)",
    description: "Preliminary agreement outlining terms and conditions",
    fields: [
      "partyAName",
      "partyBName",
      "effectiveDate",
      "purpose",
      "obligations",
    ],
  },
  {
    id: "employment",
    name: "Employment Contract",
    description: "Full employment agreement with compensation and benefits",
    fields: [
      "employerName",
      "employeeName",
      "position",
      "salary",
      "startDate",
      "benefits",
    ],
  },
  {
    id: "service",
    name: "Service Agreement",
    description: "Professional services contract for contractors",
    fields: [
      "clientName",
      "providerName",
      "services",
      "rate",
      "startDate",
      "duration",
    ],
  },
];

export function DocumentGenerator() {
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isGenerated, setIsGenerated] = useState(false);
  const [formData, setFormData] = useState({
    partyAName: "TechCorp Industries, Inc.",
    partyBName: "Jane Smith",
    effectiveDate: "2025-12-01",
    duration: "24 months",
    purpose: "To protect confidential business information and trade secrets",
  });

  const handleTemplateSelect = (templateId: string) => {
    const template = templates.find((t) => t.id === templateId);
    if (template) {
      setSelectedTemplate(template);
      setIsGenerated(false);
    }
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setIsGenerated(true);
      toast.success("Document generated successfully!");
    }, 2000);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedDocument);
      toast.success("Document copied to clipboard!");
    } catch (error) {
      toast.error("Unable to copy. Please copy manually.");
    }
  };

  const handleDownload = () => {
    toast.success("Downloading document as PDF...");
  };

  const generatedDocument = `
NON-DISCLOSURE AGREEMENT

This Non-Disclosure Agreement ("Agreement") is entered into as of ${formData.effectiveDate}, by and between:

Party A: ${formData.partyAName} ("Disclosing Party")
Party B: ${formData.partyBName} ("Receiving Party")

1. PURPOSE
The purpose of this Agreement is ${formData.purpose}.

2. CONFIDENTIAL INFORMATION
"Confidential Information" means any and all technical and non-technical information disclosed by the Disclosing Party to the Receiving Party, including but not limited to:
   a) Trade secrets, inventions, and ideas
   b) Business information, customer lists, and financial data
   c) Technical data, software, and processes
   d) Any information marked as "Confidential"

3. OBLIGATIONS
The Receiving Party agrees to:
   a) Maintain the confidentiality of all Confidential Information
   b) Use the information solely for the stated purpose
   c) Not disclose to any third party without prior written consent
   d) Protect the information with the same care used for own confidential information

4. TERM
This Agreement shall remain in effect for a period of ${formData.duration} from the Effective Date.

5. EXCEPTIONS
Confidential Information does not include information that:
   a) Is or becomes publicly available through no breach of this Agreement
   b) Was rightfully in the Receiving Party's possession prior to disclosure
   c) Is independently developed without use of Confidential Information
   d) Is required to be disclosed by law or court order

6. RETURN OF MATERIALS
Upon termination or request, the Receiving Party shall promptly return or destroy all Confidential Information and certify such destruction in writing.

7. NO LICENSE
Nothing in this Agreement grants any license or right to the Receiving Party to use the Confidential Information except as expressly stated.

8. GOVERNING LAW
This Agreement shall be governed by and construed in accordance with the laws of the applicable jurisdiction.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the date first written above.

${formData.partyAName}
Signature: _____________________
Date: _____________________

${formData.partyBName}
Signature: _____________________
Date: _____________________
  `.trim();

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
            Legal Document Generator
          </h2>
          <p className="text-gray-600">
            Create professional legal documents with AI assistance
          </p>
        </div>
        <Badge className="bg-gradient-to-r from-[#0B2447] to-[#19376D] text-white border-0">
          <Sparkles className="mr-1 h-3 w-3" />
          AI-Powered
        </Badge>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Template Selection */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-4"
        >
          <Card className="border-2 border-[#A5D7E8]/30">
            <CardHeader>
              <CardTitle className="text-lg text-[#0B2447]">
                Select Template
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {templates.map((template) => (
                <motion.button
                  key={template.id}
                  onClick={() => handleTemplateSelect(template.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 ${
                    selectedTemplate.id === template.id
                      ? "border-[#19376D] bg-[#A5D7E8]/10 shadow-md"
                      : "border-gray-200 hover:border-[#A5D7E8]"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="h-5 w-5 text-[#A5D7E8]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm text-[#0B2447] mb-1">
                        {template.name}
                      </h3>
                      <p className="text-xs text-gray-600 line-clamp-2">
                        {template.description}
                      </p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </CardContent>
          </Card>

          <Card className="border-2 border-[#A5D7E8]/30 bg-gradient-to-br from-[#A5D7E8]/10 to-white">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Sparkles className="h-5 w-5 text-[#19376D] flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="text-[#0B2447] mb-1">AI Assistance</p>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    Our AI ensures all generated documents follow best legal
                    practices and include essential clauses.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Form Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="border-2 border-[#A5D7E8]/30">
            <CardHeader className="bg-gradient-to-r from-[#0B2447] to-[#19376D] text-white rounded-t-lg">
              <CardTitle className="text-lg">{selectedTemplate.name}</CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="partyAName">Party A (Disclosing Party)</Label>
                <Input
                  id="partyAName"
                  value={formData.partyAName}
                  onChange={(e) =>
                    setFormData({ ...formData, partyAName: e.target.value })
                  }
                  placeholder="Company or Individual Name"
                  className="border-[#19376D]/30 focus:border-[#19376D]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="partyBName">Party B (Receiving Party)</Label>
                <Input
                  id="partyBName"
                  value={formData.partyBName}
                  onChange={(e) =>
                    setFormData({ ...formData, partyBName: e.target.value })
                  }
                  placeholder="Company or Individual Name"
                  className="border-[#19376D]/30 focus:border-[#19376D]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="effectiveDate">Effective Date</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
                  <Input
                    id="effectiveDate"
                    type="date"
                    value={formData.effectiveDate}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        effectiveDate: e.target.value,
                      })
                    }
                    className="pl-10 border-[#19376D]/30 focus:border-[#19376D]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Select
                  value={formData.duration}
                  onValueChange={(value) =>
                    setFormData({ ...formData, duration: value })
                  }
                >
                  <SelectTrigger id="duration" className="border-[#19376D]/30">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="12 months">12 months</SelectItem>
                    <SelectItem value="24 months">24 months</SelectItem>
                    <SelectItem value="36 months">36 months</SelectItem>
                    <SelectItem value="60 months">60 months</SelectItem>
                    <SelectItem value="Indefinite">Indefinite</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="purpose">Purpose</Label>
                <Textarea
                  id="purpose"
                  value={formData.purpose}
                  onChange={(e) =>
                    setFormData({ ...formData, purpose: e.target.value })
                  }
                  placeholder="Describe the purpose of this agreement"
                  rows={4}
                  className="border-[#19376D]/30 focus:border-[#19376D]"
                />
              </div>

              <Button
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full bg-gradient-to-r from-[#0B2447] to-[#19376D] hover:from-[#19376D] hover:to-[#0B2447] shadow-lg"
              >
                {isGenerating ? (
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
                      <Sparkles className="h-4 w-4" />
                    </motion.div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Document
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Generated Preview */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="border-2 border-[#A5D7E8]/30">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg text-[#0B2447]">
                  Preview
                </CardTitle>
                {isGenerated && (
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={handleCopy}>
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={handleDownload}>
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <AnimatePresence mode="wait">
                {!isGenerated ? (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-[500px] flex items-center justify-center bg-gray-50 rounded-lg border-2 border-dashed border-gray-300"
                  >
                    <div className="text-center">
                      <Eye className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-sm text-gray-600">
                        Document preview will appear here
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Fill in the details and click Generate
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="document"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="h-[500px] overflow-y-auto bg-white rounded-lg border-2 border-[#19376D]/20 p-6"
                  >
                    <pre className="whitespace-pre-wrap text-xs leading-relaxed text-gray-800 font-mono">
                      {generatedDocument}
                    </pre>
                  </motion.div>
                )}
              </AnimatePresence>

              {isGenerated && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 flex gap-2"
                >
                  <Button
                    onClick={handleDownload}
                    className="flex-1 bg-gradient-to-r from-[#0B2447] to-[#19376D] hover:from-[#19376D] hover:to-[#0B2447]"
                  >
                    <Download className="mr-2 h-4 w-4" />
                    Download PDF
                  </Button>
                  <Button
                    onClick={handleCopy}
                    variant="outline"
                    className="flex-1 border-[#19376D]/30 hover:border-[#19376D]"
                  >
                    <Copy className="mr-2 h-4 w-4" />
                    Copy Text
                  </Button>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
