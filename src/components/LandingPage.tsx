import { Button } from "./ui/button";
import { motion } from "motion/react";
import { FileText, Brain, Upload, Zap, Shield, Clock, BarChart3 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B2447] via-[#19376D] to-white">
      {/* Hero Section */}
      <div className="container mx-auto px-4 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-8">
            <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
              <span className="text-[#A5D7E8]">AI-Powered Legal Intelligence</span>
            </div>
            
            <h1 className="text-6xl leading-tight text-white">
              Simplify Legal Documents with AI
            </h1>
            
            <p className="text-xl text-[#A5D7E8]">
              Upload any contract or case file and get a concise summary instantly. 
              Save hours of reading and understand complex legal language in seconds.
            </p>
            
            <div className="flex gap-4 pt-4">
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button 
                  size="lg" 
                  className="bg-[#A5D7E8] text-[#0B2447] hover:bg-[#A5D7E8]/90 px-8"
                  onClick={() => onNavigate('dashboard')}
                >
                  <Upload className="mr-2 h-5 w-5" />
                  Upload Document
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10"
                  onClick={() => onNavigate('summary')}
                >
                  Try Demo
                </Button>
              </motion.div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div>
                <div className="text-3xl text-white">10k+</div>
                <div className="text-sm text-[#A5D7E8]">Documents Processed</div>
              </div>
              <div>
                <div className="text-3xl text-white">95%</div>
                <div className="text-sm text-[#A5D7E8]">Time Saved</div>
              </div>
              <div>
                <div className="text-3xl text-white">4.9/5</div>
                <div className="text-sm text-[#A5D7E8]">User Rating</div>
              </div>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="relative">
            <div className="relative z-10 bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
              <div className="space-y-6">
                {/* AI Brain + Document Visualization */}
                <div className="flex items-center gap-4 bg-white/90 rounded-xl p-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-xl flex items-center justify-center">
                    <Brain className="h-8 w-8 text-[#A5D7E8]" />
                  </div>
                  <div className="flex-1">
                    <div className="h-3 bg-[#A5D7E8] rounded-full w-3/4 mb-2"></div>
                    <div className="h-3 bg-[#A5D7E8]/40 rounded-full w-1/2"></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/90 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <FileText className="h-5 w-5 text-[#0B2447]" />
                      <span className="text-sm text-[#0B2447]">Key Clauses</span>
                    </div>
                    <div className="h-2 bg-green-400 rounded-full w-full mb-1"></div>
                    <div className="h-2 bg-yellow-400 rounded-full w-2/3 mb-1"></div>
                    <div className="h-2 bg-red-400 rounded-full w-1/3"></div>
                  </div>

                  <div className="bg-white/90 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Shield className="h-5 w-5 text-[#0B2447]" />
                      <span className="text-sm text-[#0B2447]">Risk Level</span>
                    </div>
                    <div className="flex items-end gap-1 h-16">
                      <div className="w-full bg-[#A5D7E8] rounded-t" style={{ height: '40%' }}></div>
                      <div className="w-full bg-[#A5D7E8] rounded-t" style={{ height: '70%' }}></div>
                      <div className="w-full bg-[#A5D7E8] rounded-t" style={{ height: '50%' }}></div>
                      <div className="w-full bg-[#A5D7E8] rounded-t" style={{ height: '90%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#A5D7E8]/20 to-transparent rounded-3xl blur-3xl"></div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-[#0B2447] mb-4">Powerful AI Features</h2>
            <p className="text-xl text-gray-600">Everything you need to analyze legal documents</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: "AI Summaries",
                description: "Get instant, accurate summaries of complex legal documents"
              },
              {
                icon: Shield,
                title: "Risk Detection",
                description: "Automatically identify potential risks and red flags"
              },
              {
                icon: Zap,
                title: "Fast Analysis",
                description: "Process documents in seconds, not hours"
              },
              {
                icon: FileText,
                title: "Clause Extraction",
                description: "Extract and categorize key clauses automatically"
              },
              {
                icon: BarChart3,
                title: "Analytics",
                description: "Visualize contract data and trends"
              },
              {
                icon: Clock,
                title: "Save Time",
                description: "Reduce document review time by up to 95%"
              }
            ].map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, y: -4 }}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="h-7 w-7 text-[#A5D7E8]" />
                </div>
                <h3 className="text-xl text-[#0B2447] mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-[#0B2447] to-[#19376D] py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl text-white mb-6">Ready to get started?</h2>
          <p className="text-xl text-[#A5D7E8] mb-8 max-w-2xl mx-auto">
            Join thousands of legal professionals using AI to simplify their workflow
          </p>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Button 
              size="lg" 
              className="bg-[#A5D7E8] text-[#0B2447] hover:bg-[#A5D7E8]/90 px-8"
              onClick={() => onNavigate('dashboard')}
            >
              Start Free Trial
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}