import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

const ALLOWED_IMAGE_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif"]);

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const type = (formData.get("type") as string) || "image";

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    if (type === "cv") {
      const ext = path.extname(file.name).toLowerCase();
      if (ext !== ".pdf") {
        return NextResponse.json({ error: "Only PDF files are allowed for CV" }, { status: 400 });
      }
      const filePath = path.join(process.cwd(), "public", "cv-Prajjwal-Shrimal.pdf");
      await writeFile(filePath, buffer);
      return NextResponse.json({
        success: true,
        url: "/cv-Prajjwal-Shrimal.pdf",
        fileName: file.name,
      });
    }

    const ext = (path.extname(file.name) || ".png").toLowerCase();
    if (!ALLOWED_IMAGE_EXTS.has(ext)) {
      return NextResponse.json({ error: "Unsupported image file type" }, { status: 400 });
    }

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadsDir, { recursive: true });

    const baseName = path.basename(file.name, ext).replace(/[^a-zA-Z0-9_-]/g, "_");
    const uniqueFileName = `${baseName}_${Date.now()}${ext}`;
    const filePath = path.join(uploadsDir, uniqueFileName);

    await writeFile(filePath, buffer);

    return NextResponse.json({
      success: true,
      url: `/uploads/${uniqueFileName}`,
      fileName: uniqueFileName,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Upload failed";
    console.error("Upload error:", err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
