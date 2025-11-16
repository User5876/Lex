import { motion } from "motion/react";
import { Upload, FileText, Brain, MessageSquare, BarChart3, Database, Lock, Sparkles, Shield, Cloud, Zap, Search, Globe, AlertTriangle } from "lucide-react";
import { Card, CardContent } from "./ui/card";

export function SystemArchitecture() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-[#A5D7E8]/10">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl text-[#0B2447] mb-3">System Architecture</h1>
          <p className="text-gray-600 text-lg">LexiSummarize AI-Powered Legal Document Analysis Pipeline</p>
        </div>

        {/* Architecture Flow */}
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Layer 1: Input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="border-2 border-[#19376D] shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#A5D7E8]/30 to-transparent rounded-bl-full" />
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-xl flex items-center justify-center shadow-lg">
                    <Upload className="h-8 w-8 text-[#A5D7E8]" />
                  </div>
                  <div>
                    <h2 className="text-2xl text-[#0B2447]">1. Input Layer</h2>
                    <p className="text-sm text-gray-600">Document Upload & Reception</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-3 gap-4 mt-4">
                  <div className="p-4 bg-gradient-to-br from-white to-[#A5D7E8]/10 rounded-lg border border-[#19376D]/20">
                    <FileText className="h-6 w-6 text-[#19376D] mb-2" />
                    <p className="text-sm text-[#0B2447]">PDF Upload</p>
                    <p className="text-xs text-gray-500 mt-1">Multi-page documents</p>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-white to-[#A5D7E8]/10 rounded-lg border border-[#19376D]/20">
                    <FileText className="h-6 w-6 text-[#19376D] mb-2" />
                    <p className="text-sm text-[#0B2447]">DOCX Upload</p>
                    <p className="text-xs text-gray-500 mt-1">Word documents</p>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-white to-[#A5D7E8]/10 rounded-lg border border-[#19376D]/20">
                    <FileText className="h-6 w-6 text-[#19376D] mb-2" />
                    <p className="text-sm text-[#0B2447]">TXT Upload</p>
                    <p className="text-xs text-gray-500 mt-1">Plain text files</p>
                  </div>
                </div>
              </CardContent>
              
              {/* Animated Arrow */}
              <div className="flex justify-center py-4">
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="text-[#19376D]"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 5V19M12 19L19 12M12 19L5 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.div>
              </div>
            </Card>
          </motion.div>

          {/* Layer 2: Preprocessing & OCR */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="border-2 border-[#19376D] shadow-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-[#A5D7E8]/30 to-transparent rounded-br-full" />
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#19376D] to-[#0B2447] rounded-xl flex items-center justify-center shadow-lg">
                    <Sparkles className="h-8 w-8 text-[#A5D7E8]" />
                  </div>
                  <div>
                    <h2 className="text-2xl text-[#0B2447]">2. Preprocessing & OCR</h2>
                    <p className="text-sm text-gray-600">Text Extraction & Cleaning</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4 mt-4">
                  <div className="p-4 bg-gradient-to-br from-white to-[#A5D7E8]/10 rounded-lg border border-[#19376D]/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Search className="h-5 w-5 text-[#19376D]" />
                      <p className="text-sm text-[#0B2447]">Text Extraction (OCR)</p>
                    </div>
                    <p className="text-xs text-gray-600">Tesseract / Azure Vision API</p>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-white to-[#A5D7E8]/10 rounded-lg border border-[#19376D]/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="h-5 w-5 text-[#19376D]" />
                      <p className="text-sm text-[#0B2447]">Document Cleaning</p>
                    </div>
                    <p className="text-xs text-gray-600">Remove headers, footers, noise</p>
                  </div>
                </div>
              </CardContent>
              
              {/* Animated Arrow */}
              <div className="flex justify-center py-4">
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                  className="text-[#19376D]"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 5V19M12 19L19 12M12 19L5 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.div>
              </div>
            </Card>
          </motion.div>

          {/* Layer 3: AI Engine - Large Central Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="border-4 border-[#0B2447] shadow-2xl relative overflow-hidden bg-gradient-to-br from-white to-[#A5D7E8]/5">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#A5D7E8]/10 via-transparent to-[#19376D]/10"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <CardContent className="p-8 relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-2xl flex items-center justify-center shadow-xl">
                    <Brain className="h-10 w-10 text-[#A5D7E8]" />
                  </div>
                  <div>
                    <h2 className="text-3xl text-[#0B2447]">3. AI Analysis Core</h2>
                    <p className="text-sm text-gray-600">Multi-Model Processing Pipeline</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {/* Summarization Model */}
                  <motion.div
                    className="p-5 bg-white rounded-xl border-2 border-[#19376D]/30 shadow-lg"
                    whileHover={{ scale: 1.02, borderColor: "#19376D" }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-lg flex items-center justify-center">
                        <FileText className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg text-[#0B2447]">Summarization Model</h3>
                        <p className="text-xs text-gray-500">LLM / BART / GPT</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">Generates concise summaries with key points extraction</p>
                  </motion.div>

                  {/* Clause Detection */}
                  <motion.div
                    className="p-5 bg-white rounded-xl border-2 border-[#19376D]/30 shadow-lg"
                    whileHover={{ scale: 1.02, borderColor: "#19376D" }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                        <Search className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg text-[#0B2447]">Clause Detection</h3>
                        <p className="text-xs text-gray-500">NER + Legal-BERT</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">Identifies key legal clauses using NLP and entity recognition</p>
                  </motion.div>

                  {/* Risk & Sentiment Classifier */}
                  <motion.div
                    className="p-5 bg-white rounded-xl border-2 border-[#19376D]/30 shadow-lg"
                    whileHover={{ scale: 1.02, borderColor: "#19376D" }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-600 rounded-lg flex items-center justify-center">
                        <AlertTriangle className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg text-[#0B2447]">Risk & Sentiment Classifier</h3>
                        <p className="text-xs text-gray-500">Custom ML Model</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">Analyzes risk levels and sentiment tone of clauses</p>
                  </motion.div>

                  {/* Translation API */}
                  <motion.div
                    className="p-5 bg-white rounded-xl border-2 border-[#19376D]/30 shadow-lg"
                    whileHover={{ scale: 1.02, borderColor: "#19376D" }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-600 rounded-lg flex items-center justify-center">
                        <Globe className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg text-[#0B2447]">Translation API</h3>
                        <p className="text-xs text-gray-500">Google Translate / NLLB</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600">Multi-language support for global accessibility</p>
                  </motion.div>
                </div>

                {/* Pipeline Flow Indicator */}
                <div className="mt-6 flex items-center justify-center gap-2">
                  <motion.div
                    className="w-3 h-3 bg-[#19376D] rounded-full"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                  />
                  <motion.div
                    className="w-3 h-3 bg-[#19376D] rounded-full"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.4 }}
                  />
                  <motion.div
                    className="w-3 h-3 bg-[#19376D] rounded-full"
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.8 }}
                  />
                </div>
              </CardContent>

              {/* Animated Arrow */}
              <div className="flex justify-center py-4">
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                  className="text-[#19376D]"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 5V19M12 19L19 12M12 19L5 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </motion.div>
              </div>
            </Card>
          </motion.div>

          {/* Split Flow: Chat Assistant (Side) + Output Layer */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Layer 4: AI Chat Assistant */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="md:col-span-1"
            >
              <Card className="border-2 border-[#A5D7E8] shadow-lg h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#19376D]/20 to-transparent rounded-bl-full" />
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#A5D7E8] to-[#19376D] rounded-xl flex items-center justify-center shadow-lg">
                      <MessageSquare className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl text-[#0B2447]">4. AI Chat Assistant</h2>
                      <p className="text-xs text-gray-600">Q&A Interface</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="p-3 bg-gradient-to-br from-white to-[#A5D7E8]/10 rounded-lg border border-[#19376D]/20">
                      <p className="text-sm text-[#0B2447] mb-1">Context-Aware Search</p>
                      <p className="text-xs text-gray-600">Document embeddings using Pinecone / FAISS</p>
                    </div>
                    <div className="p-3 bg-gradient-to-br from-white to-[#A5D7E8]/10 rounded-lg border border-[#19376D]/20">
                      <p className="text-sm text-[#0B2447] mb-1">Real-time Responses</p>
                      <p className="text-xs text-gray-600">Instant answers with citations</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Layer 5: Output Layer */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="md:col-span-2"
            >
              <Card className="border-2 border-[#19376D] shadow-lg h-full relative overflow-hidden">
                <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-[#A5D7E8]/30 to-transparent rounded-br-full" />
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#19376D] to-[#0B2447] rounded-xl flex items-center justify-center shadow-lg">
                      <BarChart3 className="h-7 w-7 text-[#A5D7E8]" />
                    </div>
                    <div>
                      <h2 className="text-xl text-[#0B2447]">5. Output Layer</h2>
                      <p className="text-xs text-gray-600">Results & Visualization UI</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-gradient-to-br from-white to-[#A5D7E8]/10 rounded-lg border border-[#19376D]/20">
                      <FileText className="h-5 w-5 text-[#19376D] mb-1" />
                      <p className="text-sm text-[#0B2447]">Summary Text</p>
                    </div>
                    <div className="p-3 bg-gradient-to-br from-white to-[#A5D7E8]/10 rounded-lg border border-[#19376D]/20">
                      <Shield className="h-5 w-5 text-[#19376D] mb-1" />
                      <p className="text-sm text-[#0B2447]">Risk Score Meter</p>
                    </div>
                    <div className="p-3 bg-gradient-to-br from-white to-[#A5D7E8]/10 rounded-lg border border-[#19376D]/20">
                      <AlertTriangle className="h-5 w-5 text-[#19376D] mb-1" />
                      <p className="text-sm text-[#0B2447]">Key Clauses</p>
                    </div>
                    <div className="p-3 bg-gradient-to-br from-white to-[#A5D7E8]/10 rounded-lg border border-[#19376D]/20">
                      <FileText className="h-5 w-5 text-[#19376D] mb-1" />
                      <p className="text-sm text-[#0B2447]">Download Options</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Layers 6 & 7: Storage and Security */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Layer 6: Storage & Integration */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="border-2 border-[#19376D]/50 shadow-lg border-dashed">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-lg flex items-center justify-center">
                      <Database className="h-6 w-6 text-[#A5D7E8]" />
                    </div>
                    <div>
                      <h2 className="text-lg text-[#0B2447]">6. Storage & Integration</h2>
                      <p className="text-xs text-gray-600">Data Persistence & APIs</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                      <Database className="h-4 w-4 text-[#19376D]" />
                      <p className="text-sm text-gray-700">MongoDB / Firebase</p>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                      <Cloud className="h-4 w-4 text-[#19376D]" />
                      <p className="text-sm text-gray-700">Google Drive, Notion, Slack APIs</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Layer 7: Security */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Card className="border-2 border-green-500/50 shadow-lg border-dashed bg-gradient-to-br from-green-50 to-white">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-800 rounded-lg flex items-center justify-center">
                      <Lock className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-lg text-green-900">7. Security Layer</h2>
                      <p className="text-xs text-green-700">Data Protection</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-green-200">
                      <Shield className="h-4 w-4 text-green-600" />
                      <p className="text-sm text-gray-700">End-to-end Encryption</p>
                    </div>
                    <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-green-200">
                      <Lock className="h-4 w-4 text-green-600" />
                      <p className="text-sm text-gray-700">GDPR Compliant</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Tech Stack Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-block p-6 bg-white rounded-2xl shadow-lg border-2 border-[#A5D7E8]/50">
            <h3 className="text-sm text-gray-600 mb-3">Technology Stack</h3>
            <div className="flex flex-wrap gap-2 justify-center">
              <span className="px-3 py-1 bg-[#0B2447] text-white text-xs rounded-full">Python</span>
              <span className="px-3 py-1 bg-[#19376D] text-white text-xs rounded-full">TensorFlow</span>
              <span className="px-3 py-1 bg-[#A5D7E8] text-[#0B2447] text-xs rounded-full">React</span>
              <span className="px-3 py-1 bg-[#0B2447] text-white text-xs rounded-full">OpenAI GPT</span>
              <span className="px-3 py-1 bg-[#19376D] text-white text-xs rounded-full">BERT</span>
              <span className="px-3 py-1 bg-[#A5D7E8] text-[#0B2447] text-xs rounded-full">FastAPI</span>
              <span className="px-3 py-1 bg-[#0B2447] text-white text-xs rounded-full">MongoDB</span>
              <span className="px-3 py-1 bg-[#19376D] text-white text-xs rounded-full">Azure</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
