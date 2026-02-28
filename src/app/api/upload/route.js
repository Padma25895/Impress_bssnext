import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { existsSync } from "fs";

export async function POST(request) {
  try {
    const data = await request.formData();
    const file = data.get("file");

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No file uploaded" },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Ensure folder exists
    const uploadDir = join(process.cwd(), "public/assets/dbimg");

    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true });
    }

    // Create unique filename
    const filename = `${Date.now()}_${file.name.replace(/\s+/g, "_")}`;

    const filePath = join(uploadDir, filename);

    // Save file
    await writeFile(filePath, buffer);

    // Public path for frontend
    const imagePath = `/assets/dbimg/${filename}`;

    return NextResponse.json({
      success: true,
      imagePath,
    });
  } catch (error) {
    console.error("Upload Error:", error);
    return NextResponse.json(
      { success: false, error: "File upload failed" },
      { status: 500 }
    );
  }
}