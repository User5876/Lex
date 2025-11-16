/**
 * PDF Troubleshooting Component
 * Provides help when PDF uploads fail
 */

import { AlertCircle, FileText, Download, RefreshCw } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";

interface PDFTroubleshootingProps {
  onTrySample: () => void;
  onRetry: () => void;
}

export function PDFTroubleshooting({ onTrySample, onRetry }: PDFTroubleshootingProps) {
  return (
    <Card className="border-2 border-amber-200 bg-amber-50">
      <CardContent className="p-6">
        <div className="flex items-start gap-3 mb-4">
          <AlertCircle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-amber-900 mb-2">PDF Upload Issue</h3>
            <p className="text-sm text-amber-800 mb-3">
              We're having trouble extracting text from this PDF. This usually happens when:
            </p>
            <ul className="text-sm text-amber-800 space-y-1 mb-4 list-disc list-inside">
              <li>The PDF is a scanned image (not text-based)</li>
              <li>The PDF is password-protected or encrypted</li>
              <li>The PDF has complex formatting or is corrupted</li>
            </ul>
          </div>
        </div>

        <div className="space-y-3">
          <div className="bg-white rounded-lg p-4 border border-amber-200">
            <h4 className="font-semibold text-gray-900 mb-2 text-sm">Quick Solutions:</h4>
            
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <FileText className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <strong className="text-gray-900">Try Sample Documents:</strong>
                  <p className="text-gray-600">Test the AI backend with pre-loaded documents</p>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="mt-2"
                    onClick={onTrySample}
                  >
                    Use Sample Document
                  </Button>
                </div>
              </div>

              <div className="flex items-start gap-2 pt-2 border-t border-gray-200">
                <Download className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <strong className="text-gray-900">Convert PDF to DOCX:</strong>
                  <p className="text-gray-600 mb-2">Use a free online converter (takes ~2 minutes)</p>
                  <div className="flex flex-wrap gap-2">
                    <a 
                      href="https://cloudconvert.com/pdf-to-docx" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                    >
                      CloudConvert
                    </a>
                    <a 
                      href="https://www.zamzar.com/convert/pdf-to-docx/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                    >
                      Zamzar
                    </a>
                    <a 
                      href="https://www.adobe.com/acrobat/online/pdf-to-word.html" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                    >
                      Adobe Online
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2 pt-2 border-t border-gray-200">
                <RefreshCw className="h-4 w-4 text-purple-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <strong className="text-gray-900">Try Again:</strong>
                  <p className="text-gray-600">Sometimes a second attempt works</p>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="mt-2"
                    onClick={onRetry}
                  >
                    Retry Upload
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="text-xs text-amber-700 bg-amber-100 rounded p-3">
            <strong>💡 Pro Tip:</strong> DOCX files work perfectly every time and process faster than PDFs. 
            If you have the original document, save it as .docx instead!
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
