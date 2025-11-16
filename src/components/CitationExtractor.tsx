import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ExternalLink, BookOpen, Scale, FileText } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";

interface Citation {
  id: number;
  type: 'statute' | 'case' | 'regulation' | 'reference';
  title: string;
  citation: string;
  description: string;
  url?: string;
  relevance: string;
}

const citations: Citation[] = [
  {
    id: 1,
    type: 'statute',
    title: 'Fair Labor Standards Act (FLSA)',
    citation: '29 U.S.C. § 201 et seq.',
    description: 'Federal law establishing minimum wage, overtime pay, and employment standards. Referenced in context of exempt employee classification.',
    url: 'https://www.dol.gov/agencies/whd/flsa',
    relevance: 'Determines exempt status for salary and overtime calculations'
  },
  {
    id: 2,
    type: 'case',
    title: 'Edwards v. Arthur Andersen LLP',
    citation: '44 Cal. 4th 937 (2008)',
    description: 'California Supreme Court case defining enforceability of non-compete agreements. Relevant to the non-compete clause limitations.',
    relevance: 'Sets precedent for non-compete clause enforceability in California'
  },
  {
    id: 3,
    type: 'statute',
    title: 'California Labor Code Section 2870',
    citation: 'Cal. Lab. Code § 2870',
    description: 'California statute limiting employer rights to employee inventions. Protects employee inventions developed on own time without company resources.',
    url: 'https://leginfo.legislature.ca.gov',
    relevance: 'Limits scope of intellectual property assignment clause'
  },
  {
    id: 4,
    type: 'regulation',
    title: 'Defend Trade Secrets Act',
    citation: '18 U.S.C. § 1833',
    description: 'Federal law providing civil remedy for trade secret misappropriation. Relevant to confidentiality and non-disclosure provisions.',
    relevance: 'Defines protections for confidential business information'
  },
  {
    id: 5,
    type: 'case',
    title: 'Barnett v. Elgin Sweeper Co.',
    citation: '118 Ill. App. 3d 539 (1983)',
    description: 'Case establishing reasonable limitations on non-compete agreements in terms of time, geography, and scope.',
    relevance: 'Analyzes reasonableness of 12-month, 50-mile non-compete restriction'
  },
  {
    id: 6,
    type: 'reference',
    title: 'Restatement (Second) of Agency',
    citation: '§ 387-398',
    description: 'Legal principles governing fiduciary duties of employees and agents to their employers.',
    relevance: 'Establishes baseline duty of loyalty and confidentiality'
  }
];

export function CitationExtractor() {
  const [selectedCitation, setSelectedCitation] = useState<Citation | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'statute': return <Scale className="h-4 w-4" />;
      case 'case': return <BookOpen className="h-4 w-4" />;
      case 'regulation': return <FileText className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  const getTypeBadge = (type: string) => {
    const colors = {
      statute: 'bg-purple-100 text-purple-700',
      case: 'bg-blue-100 text-blue-700',
      regulation: 'bg-green-100 text-green-700',
      reference: 'bg-gray-100 text-gray-700'
    };
    return colors[type as keyof typeof colors] || colors.reference;
  };

  const handleViewDetails = (citation: Citation) => {
    setSelectedCitation(citation);
    setIsDialogOpen(true);
  };

  return (
    <Card>
      <CardHeader className="bg-gradient-to-r from-[#0B2447] to-[#19376D] text-white rounded-t-lg">
        <CardTitle className="text-xl flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-[#A5D7E8]" />
          Citations & Legal References
        </CardTitle>
        <p className="text-sm text-[#A5D7E8] mt-1">
          Automatically extracted legal precedents and statutory references
        </p>
      </CardHeader>
      <CardContent className="p-6">
        <ScrollArea className="h-[500px] pr-4">
          <div className="space-y-4">
            {citations.map((citation) => (
              <div key={citation.id} className="border-2 border-gray-200 rounded-xl p-4 hover:border-[#19376D] hover:shadow-md transition-all">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#0B2447] to-[#19376D] rounded-lg flex items-center justify-center text-white flex-shrink-0">
                    {getTypeIcon(citation.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-[#0B2447] pr-2">{citation.title}</h4>
                      <Badge className={`${getTypeBadge(citation.type)} border-0 whitespace-nowrap`}>
                        {citation.type.charAt(0).toUpperCase() + citation.type.slice(1)}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">
                      {citation.citation}
                    </p>
                    <p className="text-sm text-gray-700 mb-3">
                      {citation.description}
                    </p>
                    <div className="bg-[#A5D7E8]/20 rounded-lg p-2 mb-3">
                      <p className="text-xs text-gray-700">
                        <span className="text-[#19376D]">Relevance:</span> {citation.relevance}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="text-[#19376D] border-[#19376D]"
                        onClick={() => handleViewDetails(citation)}
                      >
                        View Details
                      </Button>
                      {citation.url && (
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => window.open(citation.url, '_blank')}
                        >
                          <ExternalLink className="h-3 w-3 mr-1" />
                          Open Source
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl">
            {selectedCitation && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl text-[#0B2447] flex items-center gap-2">
                    {getTypeIcon(selectedCitation.type)}
                    {selectedCitation.title}
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div>
                    <label className="text-sm text-gray-600">Citation</label>
                    <p className="text-[#0B2447] mt-1">{selectedCitation.citation}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Type</label>
                    <div className="mt-1">
                      <Badge className={`${getTypeBadge(selectedCitation.type)} border-0`}>
                        {selectedCitation.type.charAt(0).toUpperCase() + selectedCitation.type.slice(1)}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Description</label>
                    <p className="text-gray-800 mt-1 leading-relaxed">{selectedCitation.description}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Relevance to Document</label>
                    <div className="mt-1 p-3 bg-gradient-to-br from-[#A5D7E8]/20 to-[#19376D]/10 rounded-lg">
                      <p className="text-gray-800">{selectedCitation.relevance}</p>
                    </div>
                  </div>
                  {selectedCitation.url && (
                    <div>
                      <Button 
                        className="w-full bg-[#0B2447] hover:bg-[#19376D]"
                        onClick={() => window.open(selectedCitation.url, '_blank')}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View Full Legal Source
                      </Button>
                    </div>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>

        {/* Summary */}
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <div className="text-xl text-purple-600">
                {citations.filter(c => c.type === 'statute').length}
              </div>
              <div className="text-xs text-gray-600">Statutes</div>
            </div>
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-xl text-blue-600">
                {citations.filter(c => c.type === 'case').length}
              </div>
              <div className="text-xs text-gray-600">Cases</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-xl text-green-600">
                {citations.filter(c => c.type === 'regulation').length}
              </div>
              <div className="text-xs text-gray-600">Regulations</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-xl text-gray-600">
                {citations.filter(c => c.type === 'reference').length}
              </div>
              <div className="text-xs text-gray-600">References</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
