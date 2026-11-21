import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";

type CreateNoteBody = { text: string };
/**
 * @param {NextRequest} request
 */
export async function GET(request: NextRequest) {
  try {
    // Write to file
    await fs.writeFile("app/files/note.txt", "this is an example", {
      encoding: "utf8",
    });
    const fileContent = await fs.readFile("app/files/note.txt", {
      encoding: "utf-8",
    });
    console.log("File content ", fileContent);
    return NextResponse.json({ data: fileContent });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }
    console.error("Failed to read file", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }

  console.log("Request to ", request.url);
}

export async function POST(request: NextRequest) {
  const body: CreateNoteBody = await request.json();
  console.log(body.text);
  return NextResponse.json({ ok: true });
}
