// Deprecated sample documents module
// The UI now fetches documents from the backend API. This file remains for
// historical reference only and should not be used by production code.

export const sampleLegalDocuments: Record<string, any> = {};

export function createSampleFile(): never {
  throw new Error(
    "createSampleFile was removed. Use document upload or backend documents instead."
  );
}

export function getSampleDocumentText(): never {
  throw new Error(
    "getSampleDocumentText was removed. Use backend document endpoints instead."
  );
}

export function getAvailableSamples(): any[] {
  // Return empty list to avoid breaking consumers that may still import this
  return [];
}
