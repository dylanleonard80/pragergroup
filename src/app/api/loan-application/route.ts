import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { loanApplicationSchema } from "@/lib/validations/loan-application-schema";
import { generateId } from "@/lib/utils";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    // Extract form fields
    const data: Record<string, string> = {};
    const files: File[] = [];

    formData.forEach((value, key) => {
      if (key === "documents" && value instanceof File) {
        files.push(value);
      } else if (typeof value === "string") {
        data[key] = value;
      }
    });

    // Validate the data
    const validationResult = loanApplicationSchema.safeParse(data);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: validationResult.error.issues },
        { status: 400 }
      );
    }

    const validatedData = validationResult.data;

    // Generate unique application ID
    const applicationId = generateId();

    // Create application directory
    const applicationDir = path.join(
      process.cwd(),
      "data",
      "submissions",
      "applications",
      applicationId
    );

    await mkdir(applicationDir, { recursive: true });

    // Save uploaded files
    const uploadedFiles: string[] = [];

    for (const file of files) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      // Sanitize filename
      const safeFilename = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
      const filePath = path.join(applicationDir, safeFilename);

      await writeFile(filePath, buffer);
      uploadedFiles.push(safeFilename);
    }

    // Save application data as JSON
    const applicationData = {
      id: applicationId,
      ...validatedData,
      documents: uploadedFiles,
      submittedAt: new Date().toISOString(),
      status: "pending",
    };

    const jsonPath = path.join(applicationDir, "application.json");
    await writeFile(jsonPath, JSON.stringify(applicationData, null, 2));

    return NextResponse.json({
      success: true,
      applicationId,
      message: "Loan application submitted successfully",
    });
  } catch (error) {
    console.error("Error processing loan application:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
