import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Login } from './components/Login';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { FeatureHub } from './components/FeatureHub';
import { Analytics } from './components/Analytics';
import { RiskAnalysis } from './components/RiskAnalysis';
import { SystemArchitecture } from './components/SystemArchitecture';
import { Settings } from './components/Settings';
import { Navigation } from './components/Navigation';
import { Toaster } from './components/ui/sonner';
import { VersionComparison } from './components/VersionComparison';
import { ObligationTracker } from './components/ObligationTracker';
import { PlaybookIntegration } from './components/PlaybookIntegration';
import { BulkAnalysis } from './components/BulkAnalysis';
import { InsightsDashboard } from './components/InsightsDashboard';
import { CustomRiskScoring } from './components/CustomRiskScoring';
import { GlossaryKnowledgeBase } from './components/GlossaryKnowledgeBase';

type Page = 'login' | 'landing' | 'dashboard' | 'features' | 'analytics' | 'risk' | 'architecture' | 'settings' | 
            'version-comparison' | 'obligations' | 'playbook' | 'bulk-analysis' | 'insights' | 'risk-scoring' | 'glossary';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentPage('landing');
  };

  // If not logged in, show login page
  if (!isLoggedIn) {
    return (
      <>
        <Login onLogin={handleLogin} />
        <Toaster position="top-right" />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {currentPage !== 'landing' && (
        <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      )}
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {currentPage === 'landing' && <LandingPage onNavigate={handleNavigate} />}
          {currentPage === 'dashboard' && <Dashboard onNavigate={handleNavigate} />}
          {currentPage === 'features' && <FeatureHub />}
          {currentPage === 'analytics' && <Analytics />}
          {currentPage === 'risk' && <RiskAnalysis />}
          {currentPage === 'architecture' && <SystemArchitecture />}
          {currentPage === 'settings' && <Settings />}
          {currentPage === 'version-comparison' && <VersionComparison />}
          {currentPage === 'obligations' && <ObligationTracker />}
          {currentPage === 'playbook' && <PlaybookIntegration />}
          {currentPage === 'bulk-analysis' && <BulkAnalysis />}
          {currentPage === 'insights' && <InsightsDashboard />}
          {currentPage === 'risk-scoring' && <CustomRiskScoring />}
          {currentPage === 'glossary' && <GlossaryKnowledgeBase />}
        </motion.div>
      </AnimatePresence>

      <Toaster position="top-right" />
    </div>
  );
}