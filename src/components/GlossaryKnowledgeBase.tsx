import { useState } from "react";
import { motion } from "motion/react";
import { BookOpen, Search, Sparkles, ExternalLink, HelpCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Button } from "./ui/button";

interface GlossaryTerm {
  term: string;
  definition: string;
  example?: string;
  relatedTerms: string[];
  legalReference?: string;
  category: string;
}

const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Indemnification",
    definition: "A contractual obligation where one party agrees to compensate the other for specified losses or liabilities. This protects parties from financial harm caused by breaches, negligence, or third-party claims.",
    example: "Company A agrees to indemnify Company B against any claims arising from defective products.",
    relatedTerms: ["Liability", "Hold Harmless", "Damages"],
    legalReference: "https://www.law.cornell.edu/wex/indemnification",
    category: "Liability"
  },
  {
    term: "Non-Compete Clause",
    definition: "A contractual provision restricting an employee or business from competing with the employer within a specified geographic area and time period after the relationship ends.",
    example: "Employee agrees not to work for direct competitors within 50 miles for 12 months after termination.",
    relatedTerms: ["Non-Solicitation", "Restrictive Covenants", "Trade Secrets"],
    legalReference: "https://www.ftc.gov/legal-library/browse/rules/non-compete-clause-rule",
    category: "Employment"
  },
  {
    term: "Force Majeure",
    definition: "A contract clause that frees parties from liability when an extraordinary event (act of God) prevents fulfillment of the contract. Common examples include natural disasters, war, or pandemics.",
    example: "Performance is excused if prevented by earthquake, flood, or government action.",
    relatedTerms: ["Act of God", "Impossibility", "Frustration of Purpose"],
    legalReference: "https://www.law.cornell.edu/wex/force_majeure",
    category: "Contract Terms"
  },
  {
    term: "Intellectual Property (IP)",
    definition: "Creations of the mind including inventions, designs, names, images, and artistic works. Protected by patents, copyrights, trademarks, and trade secrets.",
    example: "All software code and designs created during employment belong to the employer.",
    relatedTerms: ["Patent", "Copyright", "Trademark", "Trade Secret"],
    legalReference: "https://www.uspto.gov/ip-policy",
    category: "IP Rights"
  },
  {
    term: "Liquidated Damages",
    definition: "A predetermined amount of compensation specified in the contract that parties agree to pay if a breach occurs. Must be a reasonable estimate of actual damages, not a penalty.",
    example: "$1,000 per day for late delivery as agreed liquidated damages.",
    relatedTerms: ["Breach", "Damages", "Penalty Clause"],
    legalReference: "https://www.law.cornell.edu/wex/liquidated_damages",
    category: "Remedies"
  },
  {
    term: "Arbitration",
    definition: "Alternative dispute resolution where an impartial arbitrator resolves disputes outside of court. Often faster and less expensive than litigation, but limits appeal rights.",
    example: "Any disputes shall be resolved through binding arbitration under AAA rules.",
    relatedTerms: ["Mediation", "Dispute Resolution", "Binding"],
    legalReference: "https://www.adr.org/",
    category: "Dispute Resolution"
  },
  {
    term: "Material Breach",
    definition: "A substantial failure to perform contractual obligations that defeats the contract's purpose and allows the non-breaching party to terminate and seek damages.",
    example: "Failure to deliver key product components on time is a material breach.",
    relatedTerms: ["Breach of Contract", "Termination", "Damages"],
    legalReference: "https://www.law.cornell.edu/wex/material_breach",
    category: "Contract Terms"
  },
  {
    term: "Severability",
    definition: "A clause stating that if one provision is found invalid or unenforceable, the rest of the contract remains in effect. Prevents entire contract invalidation.",
    example: "If any provision is invalid, the remaining provisions shall continue in full force.",
    relatedTerms: ["Validity", "Blue Pencil Doctrine", "Contract Interpretation"],
    legalReference: "https://www.law.cornell.edu/wex/severability_clause",
    category: "Contract Terms"
  },
  {
    term: "Confidentiality (NDA)",
    definition: "Non-Disclosure Agreement that legally binds parties to keep information secret. Protects proprietary information, trade secrets, and sensitive business data.",
    example: "Employee shall not disclose any confidential company information to third parties.",
    relatedTerms: ["Trade Secrets", "Proprietary Information", "Confidential Information"],
    legalReference: "https://www.uspto.gov/ip-policy/trade-secret-policy",
    category: "Employment"
  },
  {
    term: "Consideration",
    definition: "Something of value exchanged between parties that makes a contract legally binding. Both parties must give consideration for a contract to be enforceable.",
    example: "Money paid for services rendered, or mutual promises to perform.",
    relatedTerms: ["Offer", "Acceptance", "Contract Formation"],
    legalReference: "https://www.law.cornell.edu/wex/consideration",
    category: "Contract Law"
  }
];

const categories = ["All", "Contract Terms", "Employment", "IP Rights", "Liability", "Dispute Resolution", "Remedies", "Contract Law"];

export function GlossaryKnowledgeBase() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedTerm, setSelectedTerm] = useState<GlossaryTerm | null>(null);

  const filteredTerms = glossaryTerms.filter(term => {
    const matchesSearch = term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         term.definition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || term.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-[#A5D7E8]/10 p-8">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl text-[#0B2447] mb-2">Legal Glossary & Knowledge Base</h1>
          <p className="text-gray-600">Search and explore legal terms with AI-powered explanations</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Terms List */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg text-[#0B2447] flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Browse Terms
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Search */}
                <div className="mb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search terms..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Category Filter */}
                <div className="mb-4">
                  <ScrollArea className="w-full whitespace-nowrap">
                    <div className="flex gap-2 pb-2">
                      {categories.map((category) => (
                        <Badge
                          key={category}
                          variant={selectedCategory === category ? "default" : "outline"}
                          className={`cursor-pointer text-xs ${
                            selectedCategory === category 
                              ? 'bg-[#0B2447]' 
                              : 'hover:bg-gray-100'
                          }`}
                          onClick={() => setSelectedCategory(category)}
                        >
                          {category}
                        </Badge>
                      ))}
                    </div>
                  </ScrollArea>
                </div>

                {/* Terms List */}
                <ScrollArea className="h-[500px]">
                  <div className="space-y-2">
                    {filteredTerms.map((term, index) => (
                      <motion.div
                        key={term.term}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.03 }}
                        whileHover={{ scale: 1.02, x: 4 }}
                        onClick={() => setSelectedTerm(term)}
                        className={`p-3 rounded-lg cursor-pointer transition-all ${
                          selectedTerm?.term === term.term
                            ? 'bg-[#A5D7E8]/20 border-2 border-[#19376D]'
                            : 'bg-gray-50 border-2 border-transparent hover:border-[#A5D7E8]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-[#0B2447]">{term.term}</p>
                          <Badge variant="outline" className="text-xs">
                            {term.category}
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                          {term.definition}
                        </p>
                      </motion.div>
                    ))}
                    
                    {filteredTerms.length === 0 && (
                      <div className="text-center py-8">
                        <HelpCircle className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-sm text-gray-500">No terms found</p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>

          {/* Term Details */}
          <div className="lg:col-span-2">
            {selectedTerm ? (
              <motion.div
                key={selectedTerm.term}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-2xl text-[#0B2447] mb-2">
                          {selectedTerm.term}
                        </CardTitle>
                        <Badge variant="outline">{selectedTerm.category}</Badge>
                      </div>
                      <div className="w-12 h-12 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-lg flex items-center justify-center">
                        <BookOpen className="h-6 w-6 text-[#A5D7E8]" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Definition */}
                    <div>
                      <h3 className="text-sm text-gray-500 mb-2">Definition</h3>
                      <p className="text-gray-700 leading-relaxed">{selectedTerm.definition}</p>
                    </div>

                    {/* Example */}
                    {selectedTerm.example && (
                      <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                        <h3 className="text-sm text-blue-900 mb-2 flex items-center gap-2">
                          <Sparkles className="h-4 w-4" />
                          Example in Context
                        </h3>
                        <p className="text-sm text-blue-800 italic">{selectedTerm.example}</p>
                      </div>
                    )}

                    {/* Related Terms */}
                    <div>
                      <h3 className="text-sm text-gray-500 mb-3">Related Terms</h3>
                      <div className="flex flex-wrap gap-2">
                        {selectedTerm.relatedTerms.map((related) => {
                          const relatedTerm = glossaryTerms.find(t => t.term === related);
                          return (
                            <Badge
                              key={related}
                              variant="outline"
                              className="cursor-pointer hover:bg-[#A5D7E8]/20 hover:border-[#19376D]"
                              onClick={() => relatedTerm && setSelectedTerm(relatedTerm)}
                            >
                              {related}
                            </Badge>
                          );
                        })}
                      </div>
                    </div>

                    {/* Legal Reference */}
                    {selectedTerm.legalReference && (
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <h3 className="text-sm text-gray-500 mb-2">Official Legal Reference</h3>
                        <motion.a
                          href={selectedTerm.legalReference}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-[#19376D] hover:text-[#0B2447] transition-colors"
                          whileHover={{ scale: 1.02 }}
                        >
                          Learn more from authoritative source
                          <ExternalLink className="h-4 w-4" />
                        </motion.a>
                      </div>
                    )}

                    {/* AI Explanation Button */}
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button className="w-full bg-gradient-to-r from-[#0B2447] to-[#19376D]">
                        <Sparkles className="mr-2 h-4 w-4" />
                        Get AI-Powered Deep Dive Explanation
                      </Button>
                    </motion.div>
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <Card className="h-full flex items-center justify-center">
                <CardContent className="text-center py-16">
                  <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                    <BookOpen className="h-10 w-10 text-gray-400" />
                  </div>
                  <h3 className="text-lg text-[#0B2447] mb-2">Select a Term</h3>
                  <p className="text-gray-600">
                    Choose a legal term from the list to view detailed information and examples
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4 mt-6">
          <motion.div whileHover={{ scale: 1.02, y: -2 }}>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-2xl text-[#0B2447] mb-1">{glossaryTerms.length}</p>
                <p className="text-xs text-gray-600">Total Terms</p>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02, y: -2 }}>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-2xl text-blue-600 mb-1">{categories.length - 1}</p>
                <p className="text-xs text-gray-600">Categories</p>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02, y: -2 }}>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-2xl text-green-600 mb-1">95%</p>
                <p className="text-xs text-gray-600">Coverage Rate</p>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div whileHover={{ scale: 1.02, y: -2 }}>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-2xl text-purple-600 mb-1">AI</p>
                <p className="text-xs text-gray-600">Powered</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
