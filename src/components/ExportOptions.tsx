import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { FileText, Download, Share2, Cloud } from "lucide-react";
import { toast } from "sonner";

export function ExportOptions() {
  const handleExport = (format: string) => {
    toast.success(`Exporting summary as ${format.toUpperCase()}...`);
  };

  const handleIntegration = (platform: string) => {
    toast.success(`Connecting to ${platform}...`);
  };

  return (
    <Card>
      <CardHeader className="bg-gradient-to-r from-[#0B2447] to-[#19376D] text-white rounded-t-lg">
        <CardTitle className="text-xl flex items-center gap-2">
          <Share2 className="h-5 w-5 text-[#A5D7E8]" />
          Export & Integrations
        </CardTitle>
        <p className="text-sm text-[#A5D7E8] mt-1">
          Save and share your summaries across platforms
        </p>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        {/* Export Formats */}
        <div>
          <h4 className="text-sm text-gray-600 mb-3">Export Formats</h4>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="justify-start h-auto py-4"
              onClick={() => handleExport("pdf")}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <FileText className="h-5 w-5 text-red-600" />
                </div>
                <div className="text-left">
                  <div className="text-sm">Export as PDF</div>
                  <div className="text-xs text-gray-500">
                    Formatted document
                  </div>
                </div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="justify-start h-auto py-4"
              onClick={() => handleExport("docx")}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>
                <div className="text-left">
                  <div className="text-sm">Export as Word</div>
                  <div className="text-xs text-gray-500">Editable .docx</div>
                </div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="justify-start h-auto py-4"
              onClick={() => handleExport("csv")}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Download className="h-5 w-5 text-green-600" />
                </div>
                <div className="text-left">
                  <div className="text-sm">Export as CSV</div>
                  <div className="text-xs text-gray-500">Data export</div>
                </div>
              </div>
            </Button>

            <Button
              variant="outline"
              className="justify-start h-auto py-4"
              onClick={() => handleExport("txt")}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                  <FileText className="h-5 w-5 text-gray-600" />
                </div>
                <div className="text-left">
                  <div className="text-sm">Export as Text</div>
                  <div className="text-xs text-gray-500">Plain text .txt</div>
                </div>
              </div>
            </Button>
          </div>
        </div>

        {/* Cloud Integrations */}
        <div>
          <h4 className="text-sm text-gray-600 mb-3">
            Cloud Storage & Integrations
          </h4>
          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start h-auto py-3"
              onClick={() => handleIntegration("Google Drive")}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center">
                  <img
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Cpath fill='%234285F4' d='M24,8l-12,21h24L24,8z'/%3E%3Cpath fill='%23EA4335' d='M6,29l6,10.4l12-21L6,29z'/%3E%3Cpath fill='%23FBBC04' d='M24,18.4l12,21h12L36,18.4H24z'/%3E%3Cpath fill='%2334A853' d='M18,39.4l6,10.4l12-21L18,39.4z'/%3E%3C/svg%3E"
                    alt="Google Drive"
                    className="w-6 h-6"
                  />
                </div>
                <div className="text-left flex-1">
                  <div className="text-sm">Google Drive</div>
                  <div className="text-xs text-gray-500">
                    Save to your Drive
                  </div>
                </div>
                <Cloud className="h-4 w-4 text-gray-400" />
              </div>
            </Button>

            <Button
              variant="outline"
              className="w-full justify-start h-auto py-3"
              onClick={() => handleIntegration("Notion")}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center border border-gray-200">
                  <span className="text-xl">📝</span>
                </div>
                <div className="text-left flex-1">
                  <div className="text-sm">Notion</div>
                  <div className="text-xs text-gray-500">
                    Export to workspace
                  </div>
                </div>
                <Cloud className="h-4 w-4 text-gray-400" />
              </div>
            </Button>

            <Button
              variant="outline"
              className="w-full justify-start h-auto py-3"
              onClick={() => handleIntegration("Dropbox")}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Cloud className="h-5 w-5 text-white" />
                </div>
                <div className="text-left flex-1">
                  <div className="text-sm">Dropbox</div>
                  <div className="text-xs text-gray-500">Save to Dropbox</div>
                </div>
                <Cloud className="h-4 w-4 text-gray-400" />
              </div>
            </Button>

            <Button
              variant="outline"
              className="w-full justify-start h-auto py-3"
              onClick={() => handleIntegration("Legal CRM")}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-lg flex items-center justify-center">
                  <FileText className="h-5 w-5 text-[#A5D7E8]" />
                </div>
                <div className="text-left flex-1">
                  <div className="text-sm">Legal CRM</div>
                  <div className="text-xs text-gray-500">
                    Sync with case management
                  </div>
                </div>
                <Cloud className="h-4 w-4 text-gray-400" />
              </div>
            </Button>
          </div>
        </div>

        {/* Share Options */}
        <div>
          <h4 className="text-sm text-gray-600 mb-3">Share</h4>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    "https://lexisummarize.app/share/abc123"
                  );
                  toast.success("Share link copied to clipboard!");
                } catch (error) {
                  toast.error("Unable to copy. Please copy manually.");
                }
              }}
            >
              <Share2 className="h-4 w-4 mr-2" />
              Copy Link
            </Button>
            <Button
              variant="outline"
              onClick={() => toast.success("Opening email client...")}
            >
              <FileText className="h-4 w-4 mr-2" />
              Email
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
