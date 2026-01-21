import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import {
  contactFormSchema,
  type ContactFormData,
} from "@/lib/validations/contact-schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate the data
    const validationResult = contactFormSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: validationResult.error.issues },
        { status: 400 }
      );
    }

    const data: ContactFormData = validationResult.data;

    // Generate timestamp for filename
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `contact-${timestamp}.json`;

    // Create submissions directory if it doesn't exist
    const submissionsDir = path.join(
      process.cwd(),
      "data",
      "submissions",
      "contacts"
    );

    await mkdir(submissionsDir, { recursive: true });

    // Save to JSON file
    const filePath = path.join(submissionsDir, filename);
    const submissionData = {
      ...data,
      submittedAt: new Date().toISOString(),
      id: timestamp,
    };

    await writeFile(filePath, JSON.stringify(submissionData, null, 2));

    return NextResponse.json({
      success: true,
      message: "Contact form submitted successfully",
    });
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
