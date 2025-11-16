/**
 * Ollama PDF Analysis Service
 * Integrates with backend Ollama service for local PDF analysis
 */

const OLLAMA_PDF_API_BASE =
  process.env.REACT_APP_API_URL || "http://localhost:8000/api/ollama-pdf";

export interface OllamaPDFAnalysis {
  doc_id: string;
  file_name: string;
  status: string;
  analysis: {
    structure: Record<string, any>;
    summary: string;
    key_information: Record<string, any>;
    risk_analysis: Record<string, any>;
    clauses: Record<string, any[]>;
  };
  extraction_method: string;
  chunks_created?: number;
  processing_time?: string;
}

export interface OllamaStatus {
  status: string;
  available: boolean;
  message: string;
  error?: string;
}

class OllamaPDFAnalysisService {
  /**
   * Check if Ollama service is available
   */
  async checkOllamaStatus(): Promise<OllamaStatus> {
    try {
      const response = await fetch(`${OLLAMA_PDF_API_BASE}/ollama-status`);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Ollama status check failed:", error);
      return {
        status: "error",
        available: false,
        message: "Failed to connect to Ollama service",
        error: String(error),
      };
    }
  }

  /**
   * Upload and analyze PDF using Ollama
   *
   * @param file - PDF file to analyze
   * @param onProgress - Optional callback for progress updates
   * @returns Analysis results
   */
  async analyzePDF(
    file: File,
    onProgress?: (event: ProgressEvent) => void
  ): Promise<OllamaPDFAnalysis> {
    if (!file.name.toLowerCase().endsWith(".pdf")) {
      throw new Error("File must be a PDF");
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(
        `${OLLAMA_PDF_API_BASE}/analyze-pdf-ollama`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || `HTTP ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("PDF analysis failed:", error);
      throw error;
    }
  }

  /**
   * Get analysis results for a document
   *
   * @param docId - Document ID
   * @returns Analysis results
   */
  async getAnalysis(docId: string): Promise<any> {
    try {
      const response = await fetch(
        `${OLLAMA_PDF_API_BASE}/pdf-analysis/${docId}`
      );
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Failed to get analysis:", error);
      throw error;
    }
  }

  /**
   * Re-analyze existing PDF with Ollama
   *
   * @param docId - Document ID to re-analyze
   * @returns Updated analysis results
   */
  async reanalyze(docId: string): Promise<any> {
    try {
      const response = await fetch(
        `${OLLAMA_PDF_API_BASE}/reanalyze-pdf-ollama/${docId}`,
        { method: "POST" }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Re-analysis failed:", error);
      throw error;
    }
  }

  /**
   * Format analysis for display
   */
  formatAnalysis(analysis: OllamaPDFAnalysis): {
    summary: string;
    keyPoints: string[];
    risks: string[];
    clauses: Record<string, string[]>;
    metadata: Record<string, any>;
  } {
    const keyInfo = analysis.analysis.key_information;
    const risks = analysis.analysis.risk_analysis;
    const clauses = analysis.analysis.clauses;

    return {
      summary: analysis.analysis.summary,
      keyPoints: this.extractKeyPoints(keyInfo),
      risks: this.extractRisks(risks),
      clauses: this.formatClauses(clauses),
      metadata: {
        fileName: analysis.file_name,
        docId: analysis.doc_id,
        processingTime: analysis.processing_time,
        extractionMethod: analysis.extraction_method,
        chunksCreated: analysis.chunks_created,
        structure: analysis.analysis.structure,
      },
    };
  }

  private extractKeyPoints(keyInfo: Record<string, any>): string[] {
    const points: string[] = [];

    if (keyInfo.document_type) {
      points.push(`Document Type: ${keyInfo.document_type}`);
    }

    if (Array.isArray(keyInfo.parties) && keyInfo.parties.length > 0) {
      points.push(`Parties: ${keyInfo.parties.join(", ")}`);
    }

    if (keyInfo.effective_date) {
      points.push(`Effective Date: ${keyInfo.effective_date}`);
    }

    if (keyInfo.termination_date) {
      points.push(`Termination Date: ${keyInfo.termination_date}`);
    }

    if (keyInfo.governing_law) {
      points.push(`Governing Law: ${keyInfo.governing_law}`);
    }

    if (
      Array.isArray(keyInfo.key_obligations) &&
      keyInfo.key_obligations.length > 0
    ) {
      points.push(`Key Obligations: ${keyInfo.key_obligations.join("; ")}`);
    }

    if (keyInfo.payment_terms) {
      points.push(`Payment Terms: ${keyInfo.payment_terms}`);
    }

    return points.filter((p) => p.length > 0);
  }

  private extractRisks(riskAnalysis: Record<string, any>): string[] {
    const risks: string[] = [];

    if (riskAnalysis.overall_risk_score) {
      risks.push(`Overall Risk Score: ${riskAnalysis.overall_risk_score}/10`);
    }

    if (Array.isArray(riskAnalysis.critical_risks)) {
      riskAnalysis.critical_risks.forEach((r: string) => {
        risks.push(`🔴 CRITICAL: ${r}`);
      });
    }

    if (Array.isArray(riskAnalysis.moderate_risks)) {
      riskAnalysis.moderate_risks.forEach((r: string) => {
        risks.push(`🟡 MODERATE: ${r}`);
      });
    }

    if (Array.isArray(riskAnalysis.low_risks)) {
      riskAnalysis.low_risks.forEach((r: string) => {
        risks.push(`🟢 LOW: ${r}`);
      });
    }

    return risks.filter((r) => r.length > 0);
  }

  private formatClauses(
    clauses: Record<string, any>
  ): Record<string, string[]> {
    const formatted: Record<string, string[]> = {};

    for (const [clauseType, clauseList] of Object.entries(clauses)) {
      if (Array.isArray(clauseList) && clauseList.length > 0) {
        formatted[clauseType] = clauseList as string[];
      }
    }

    return formatted;
  }
}

export const ollamaPDFService = new OllamaPDFAnalysisService();
export default ollamaPDFService;
