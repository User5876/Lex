/**
 * Backend Test Component
 * Tests real OpenAI integration and shows it's working
 */

import { useState } from "react";
import { Card, CardContent, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { Check, X, Loader2, Sparkles } from "lucide-react";
import { createSampleFile, getSampleDocumentText } from "../services/sampleDocuments";
import { documentAPI } from "../services/api";

export function BackendTest() {
  const [testing, setTesting] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const runTest = async () => {
    setTesting(true);
    setError(null);
    setResults(null);

    try {
      // Step 1: Create sample document
      const sampleFile = createSampleFile('nda');
      
      // Step 2: Upload document
      const uploaded = await documentAPI.upload(sampleFile);
      
      // Step 3: Wait for analysis
      let attempts = 0;
      while (attempts < 30) {
        await new Promise(resolve => setTimeout(resolve, 2000));
        const doc = await documentAPI.get(uploaded.id);
        
        if (doc.status === 'completed') {
          // Step 4: Get analysis results
          const analysis = await documentAPI.getSummary(uploaded.id);
          
          setResults({
            success: true,
            document: doc,
            analysis,
            message: 'Real AI backend is working! OpenAI successfully analyzed the document.'
          });
          break;
        } else if (doc.status === 'failed') {
          throw new Error(doc.error || 'Analysis failed');
        }
        
        attempts++;
      }
      
      if (attempts >= 30) {
        throw new Error('Test timeout');
      }
      
    } catch (err) {
      console.error('Test failed:', err);
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setTesting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-[#A5D7E8]/10 p-8">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <Sparkles className="h-6 w-6 text-green-600" />
              <div>
                <h2 className="text-2xl text-[#0B2447]">Backend Integration Test</h2>
                <p className="text-gray-600">Test real OpenAI-powered document analysis</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <Button 
              onClick={runTest} 
              disabled={testing}
              className="w-full bg-[#0B2447] hover:bg-[#19376D]"
            >
              {testing ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Testing Backend...
                </>
              ) : (
                'Run Backend Test'
              )}
            </Button>

            {testing && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Uploading sample NDA document...</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending to OpenAI for analysis...</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Processing AI response...</span>
                </div>
              </div>
            )}

            {results && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 space-y-4">
                <div className="flex items-center gap-2 text-green-800">
                  <Check className="h-5 w-5" />
                  <span className="font-semibold">{results.message}</span>
                </div>
                
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-semibold text-gray-700">Document:</span>
                    <span className="ml-2 text-gray-600">{results.document.fileName}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Word Count:</span>
                    <span className="ml-2 text-gray-600">{results.document.wordCount}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Status:</span>
                    <span className="ml-2 text-green-600">{results.document.status}</span>
                  </div>
                  
                  {results.analysis && (
                    <div className="mt-4 pt-4 border-t border-green-200">
                      <p className="font-semibold text-gray-700 mb-2">AI Summary Preview:</p>
                      <p className="text-gray-600 italic">
                        {results.analysis.executiveSummary?.slice(0, 200)}...
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                <div className="flex items-center gap-2 text-red-800">
                  <X className="h-5 w-5" />
                  <span className="font-semibold">Test Failed</span>
                </div>
                <p className="text-sm text-red-600 mt-2">{error}</p>
              </div>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> This test uploads a sample NDA document and uses real OpenAI API
                to analyze it. The entire process is live and uses no dummy data.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
