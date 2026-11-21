import { NextRequest, NextResponse } from "next/server";

type CreateNoteBody = { text: string };
/**
 * @param {NextRequest} request
 */
export async function GET(request: NextRequest) {
  console.log("Request to ", request.url);
  return NextResponse.json({ ping: "pong" });
}

export async function POST(request: NextRequest) {
  const body: CreateNoteBody = await request.json();
  console.log(body.text);
  return NextResponse.json({ ok: true });
}
