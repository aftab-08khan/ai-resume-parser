// Simple text extraction without complex PDF parsing
// This handles basic cases and can be enhanced later

export async function extractTextFromFileSimple(file) {
  try {
    // Handle different file types
    if (file.type === "application/pdf") {
      // For PDFs, we'll use a simpler approach
      // In production, you might want to use a service or different library
      return {
        text: `[PDF File: ${file.name}] - PDF parsing requires server-side processing. Please ensure the file is uploaded through the API.`,
        metadata: { name: file.name, type: "pdf" },
        numPages: 0,
      };
    } else if (file.type.includes("word") || file.type.includes("docx")) {
      // For Word documents
      return {
        text: `[Word Document: ${file.name}] - Please upload as text or use server-side processing.`,
        metadata: { name: file.name, type: "doc" },
        numPages: 0,
      };
    } else if (file.type === "text/plain") {
      // For text files
      const text = await file.text();
      return {
        text: text,
        metadata: { name: file.name, type: "text" },
        numPages: 0,
      };
    } else {
      throw new Error(
        `Unsupported file type: ${file.type}. Please upload PDF, DOCX, or TXT files.`
      );
    }
  } catch (error) {
    console.error("File processing error:", error);
    throw new Error(`Failed to process file: ${error.message}`);
  }
}

// Fallback function for client-side text extraction
export async function extractTextFallback(file) {
  return new Promise((resolve, reject) => {
    if (file.type === "text/plain") {
      const reader = new FileReader();
      reader.onload = (e) => {
        resolve({
          text: e.target.result,
          metadata: { name: file.name },
          numPages: 0,
        });
      };
      reader.onerror = reject;
      reader.readAsText(file);
    } else {
      reject(
        new Error(
          "Only text files supported in browser. Please use server API for PDF/DOCX."
        )
      );
    }
  });
}
