import { useState } from "react";
import { motion } from "motion/react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { FileText, GitCompare, Wand2, BarChart3, MessageSquare, Users, Volume2, Calendar, Shield, Sparkles } from "lucide-react";
import { EnhancedSummaryResults } from "./EnhancedSummaryResults";
import { ContractComparison } from "./ContractComparison";
import { DocumentGenerator } from "./DocumentGenerator";
import { Analytics } from "./Analytics";
import { ChatAssistant } from "./ChatAssistant";
import { TeamCollaboration } from "./TeamCollaboration";
import { VoiceExplanation } from "./VoiceExplanation";
import { TimelineTracker } from "./TimelineTracker";
import { ClauseRewriter } from "./ClauseRewriter";
import { RiskHeatmap } from "./RiskHeatmap";
import { Card, CardContent } from "./ui/card";

export function FeatureHub() {
  const [activeTab, setActiveTab] = useState("summarize");
  const [isChatOpen, setIsChatOpen] = useState(false);

  const features = [
    { id: "summarize", label: "Summarize", icon: FileText },
    { id: "compare", label: "Compare", icon: GitCompare },
    { id: "generate", label: "Generate", icon: Wand2 },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "rewriter", label: "Rewriter", icon: Sparkles },
    { id: "risk", label: "Risk Map", icon: Shield },
    { id: "voice", label: "Voice", icon: Volume2 },
    { id: "timeline", label: "Timeline", icon: Calendar },
    { id: "team", label: "Team", icon: Users }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-[#A5D7E8]/10 relative">
      <div className={`container mx-auto px-4 py-8 transition-all duration-500 ${isChatOpen ? 'mr-96' : ''}`}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl text-[#0B2447] mb-2">LexiSummarize Pro</h1>
              <p className="text-gray-600">AI-powered legal document analysis and collaboration platform</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsChatOpen(!isChatOpen)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#0B2447] to-[#19376D] hover:from-[#19376D] hover:to-[#0B2447] text-white rounded-lg shadow-lg transition-all duration-300"
            >
              <MessageSquare className="h-5 w-5" />
              <span>Ask Lexi AI</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Feature Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            {/* Tab Navigation */}
            <Card className="border-2 border-[#A5D7E8]/30 mb-6">
              <CardContent className="p-2">
                <TabsList className="grid grid-cols-9 w-full gap-2 bg-transparent p-0">
                  {features.map((feature) => {
                    const Icon = feature.icon;
                    return (
                      <TabsTrigger
                        key={feature.id}
                        value={feature.id}
                        className="flex flex-col items-center gap-2 p-3 data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#0B2447] data-[state=active]:to-[#19376D] data-[state=active]:text-white rounded-lg transition-all duration-300"
                      >
                        <Icon className="h-5 w-5" />
                        <span className="text-xs">{feature.label}</span>
                      </TabsTrigger>
                    );
                  })}
                </TabsList>
              </CardContent>
            </Card>

            {/* Tab Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <TabsContent value="summarize" className="mt-0">
                <EnhancedSummaryResults />
              </TabsContent>

              <TabsContent value="compare" className="mt-0">
                <ContractComparison />
              </TabsContent>

              <TabsContent value="generate" className="mt-0">
                <DocumentGenerator />
              </TabsContent>

              <TabsContent value="analytics" className="mt-0">
                <Analytics />
              </TabsContent>

              <TabsContent value="rewriter" className="mt-0">
                <ClauseRewriter />
              </TabsContent>

              <TabsContent value="risk" className="mt-0">
                <RiskHeatmap />
              </TabsContent>

              <TabsContent value="voice" className="mt-0">
                <VoiceExplanation />
              </TabsContent>

              <TabsContent value="timeline" className="mt-0">
                <TimelineTracker />
              </TabsContent>

              <TabsContent value="team" className="mt-0">
                <TeamCollaboration />
              </TabsContent>
            </motion.div>
          </Tabs>
        </motion.div>
      </div>

      {/* Chat Assistant Panel */}
      <ChatAssistant isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
