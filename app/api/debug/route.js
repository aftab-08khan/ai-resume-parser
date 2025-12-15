import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    console.log("=== DEBUG API CALLED ===");

    const formData = await request.formData();
    const entries = Array.from(formData.entries());

    console.log("FormData entries:", entries.length);

    const file = formData.get("file");
    const jobDescription = formData.get("jobDescription");

    console.log("File received:", {
      hasFile: !!file,
      fileName: file?.name,
      fileSize: file?.size,
      fileType: file?.type,
      fileKeys: file ? Object.keys(file) : "No file",
    });

    console.log("Job Description length:", jobDescription?.length || 0);

    // Check if we can read the file
    if (file) {
      try {
        const text = await file.text();
        console.log(
          "File text preview (first 200 chars):",
          text.substring(0, 200)
        );
      } catch (textError) {
        console.log("Cannot read file as text:", textError.message);
      }
    }

    return NextResponse.json({
      success: true,
      debug: {
        formDataEntries: entries.length,
        fileInfo: file
          ? {
              name: file.name,
              size: file.size,
              type: file.type,
              hasTextMethod: typeof file.text === "function",
            }
          : null,
        jobDescriptionLength: jobDescription?.length || 0,
        serverTime: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error("Debug error:", error);
    return NextResponse.json(
      {
        error: "Debug failed",
        message: error.message,
        stack: error.stack,
      },
      { status: 500 }
    );
  }
}
