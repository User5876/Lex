/**
 * File Format Information Component
 * Shows supported file formats with visual indicators
 */

import { CheckCircle, XCircle, AlertCircle } from "lucide-react";

export function FileFormatInfo() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 text-sm">
      <p className="font-semibold text-gray-900 mb-3">Supported File Formats:</p>
      
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
          <span className="text-gray-700">
            <strong className="text-green-700">DOCX</strong> - Word documents (recommended)
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
          <span className="text-gray-700">
            <strong className="text-green-700">TXT</strong> - Plain text files
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-amber-600 flex-shrink-0" />
          <span className="text-gray-700">
            <strong className="text-amber-700">PDF</strong> - Works for text-based PDFs
          </span>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-gray-200">
        <div className="flex items-start gap-2">
          <AlertCircle className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-blue-700">
            <strong>PDF Notes:</strong> Text-based PDFs usually work well. However, scanned/image-based PDFs cannot be processed. If PDF extraction fails, we'll guide you to convert it to DOCX (takes ~2 minutes).
          </div>
        </div>
      </div>
    </div>
  );
}
