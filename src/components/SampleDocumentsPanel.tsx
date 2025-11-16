/**
 * Sample Documents Panel Component
 * Shows available sample documents for testing
 */

import { useState, useEffect } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { FileText, Sparkles } from "lucide-react";
import { documentAPI } from "../services/api";

interface SampleDocumentsPanelProps {
  // now accepts a document id from the backend
  onSelectSample: (docId: string) => void;
}

export function SampleDocumentsPanel({
  onSelectSample,
}: SampleDocumentsPanelProps) {
  const [docs, setDocs] = useState<Array<any>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await documentAPI.list();
        // support both { documents: [...] } and direct array
        const list = res?.documents || res || [];
        setDocs(list);
      } catch (err) {
        console.error("Failed to load documents for sample panel:", err);
        setDocs([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-emerald-50">
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="h-5 w-5 text-blue-600" />
          <h3 className="font-semibold text-blue-900">Available Documents</h3>
        </div>

        <p className="text-sm text-blue-700 mb-4">
          Select a document from your repository to view AI analysis.
        </p>

        <div className="space-y-2">
          {loading ? (
            <div className="text-sm text-gray-500">Loading documents...</div>
          ) : docs.length === 0 ? (
            <div className="text-sm text-gray-500">
              No documents available. Upload a new document.
            </div>
          ) : (
            docs.map((doc: any, idx: number) => (
              <Button
                key={doc.id || idx}
                variant="outline"
                className="w-full justify-start bg-white hover:bg-blue-100 border-blue-300 hover:border-blue-400 transition-all"
                onClick={() => onSelectSample(String(doc.id || idx))}
              >
                <FileText className="h-4 w-4 mr-3 text-blue-600" />
                <div className="text-left flex-1">
                  <div className="font-medium text-gray-900">
                    {doc.name || doc.title || "Untitled"}
                  </div>
                  <div className="text-xs text-gray-500">
                    {doc.type || doc.mime || ""}
                  </div>
                </div>
              </Button>
            ))
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-blue-200">
          <p className="text-xs text-blue-600">
            💡 <strong>Tip:</strong> You can also upload your own PDF, DOCX, or
            TXT files above
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
