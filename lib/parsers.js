// Use dynamic imports to handle CommonJS/ESM modules properly
export async function parsePDF(buffer) {
  try {
    // Dynamic import for pdf-parse (CommonJS module)
    const pdfParseModule = await import("pdf-parse");
    // Note: pdf-parse exports as default in CommonJS
    const data = await pdfParseModule.default(buffer);

    return {
      text: data.text,
      metadata: data.metadata,
      numPages: data.numpages,
    };
  } catch (error) {
    console.error("PDF parsing error:", error);
    // Fallback to basic text extraction or throw more specific error
    if (error.message.includes("PDF")) {
      throw new Error(`Failed to parse PDF: ${error.message}`);
    }
    throw new Error("Failed to parse PDF document");
  }
}

export async function parseDOCX(buffer) {
  try {
    // Dynamic import for mammoth
    const mammoth = await import("mammoth");
    const result = await mammoth.extractRawText({ buffer });

    return {
      text: result.value,
      metadata: {},
      numPages: 0,
    };
  } catch (error) {
    console.error("DOCX parsing error:", error);
    throw new Error("Failed to parse DOCX document");
  }
}

export async function parseTextFile(content) {
  return {
    text: content,
    metadata: {},
    numPages: 0,
  };
}

export async function extractTextFromFile(file) {
  try {
    // Convert file to buffer
    let buffer;
    if (file.arrayBuffer) {
      const arrayBuffer = await file.arrayBuffer();
      buffer = Buffer.from(arrayBuffer);
    } else if (file.buffer) {
      buffer = file.buffer;
    } else {
      throw new Error("Invalid file format");
    }

    // Determine file type
    const fileType = file.type || file.mimetype || "";

    switch (true) {
      case fileType === "application/pdf":
        return await parsePDF(buffer);

      case fileType.includes("word") ||
        fileType.includes("docx") ||
        fileType.includes("msword"):
        return await parseDOCX(buffer);

      case fileType === "text/plain":
        const text = await file.text();
        return await parseTextFile(text);

      default:
        // Try to determine by file extension as fallback
        const fileName = file.name || "";
        if (fileName.toLowerCase().endsWith(".pdf")) {
          return await parsePDF(buffer);
        } else if (
          fileName.toLowerCase().endsWith(".docx") ||
          fileName.toLowerCase().endsWith(".doc")
        ) {
          return await parseDOCX(buffer);
        } else if (fileName.toLowerCase().endsWith(".txt")) {
          const text = await file.text();
          return await parseTextFile(text);
        } else {
          throw new Error(
            `Unsupported file type: ${
              fileType || fileName
            }. Please upload PDF, DOCX, or TXT files.`
          );
        }
    }
  } catch (error) {
    console.error("File extraction error:", error);
    throw new Error(`Failed to extract text from file: ${error.message}`);
  }
}
