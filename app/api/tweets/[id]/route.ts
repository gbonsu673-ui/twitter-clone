import { makeSureDBIsReady } from "@/lib/db";
import { Tweet } from "@/models/Tweet";
import { isValidObjectId } from "mongoose";
import { getAuthUser } from "@/lib/auth";

// PATCH /api/tweets/<id> with body {"type": "up"} or {"type": "down"}
type RouteContext = { params: Promise<{ id: string }> };

// GET /api/tweets/<id> →  public
export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  if (!isValidObjectId(id)) {
    return Response.json({ error: "Invalid tweet id" }, { status: 400 });
  }

  await makeSureDBIsReady();
  const tweet = await Tweet.findById(id);
  if (!tweet) {
    return Response.json({ error: "Tweet not found" }, { status: 404 });
  }

  return Response.json(tweet);
}

// PATCH /api/tweets/<id>
export async function PATCH(request: Request, { params }: RouteContext) {
  await makeSureDBIsReady();
  const { id } = await params; // the <id> from the URL
  const { type }: { type?: string } = await request.json();

  // which field should go up by one?
  const field =
    type === "up" ? "upvotes" : type === "down" ? "downvotes" : null;

  if (!field) {
    return Response.json(
      { error: 'type must be "up" or "down"' },
      { status: 400 },
    );
  }

  try {
    const tweet = await Tweet.findByIdAndUpdate(
      id,
      { $inc: { [field]: 1 } }, // "increase this field by 1"
      { new: true }, // give me the tweet AFTER the update
    );

    if (!tweet) {
      return Response.json({ error: "Tweet not found" }, { status: 404 });
    }
    return Response.json(tweet);
  } catch (error) {
    // e.g. the id has an invalid format
    return Response.json({ error: error }, { status: 400 });
  }
}

// DELETE /api/tweets/<id> logged in AND only your own tweets
export async function DELETE(_request: Request, { params }: RouteContext) {
  // 1. Who are you?
  const authUser = await getAuthUser();
  if (!authUser) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  // check if id is a valid object
  const { id } = await params;
  if (!isValidObjectId(id)) {
    return Response.json({ error: "Invalid tweet id" }, { status: 400 });
  }

  await makeSureDBIsReady();

  // 2. Does it exist?
  const tweet = await Tweet.findById(id);
  if (!tweet) {
    return Response.json({ error: "Tweet not found" }, { status: 404 });
  }

  // 3. Is it yours?
  if (tweet.author !== authUser.username) {
    return Response.json(
      { error: "You can only delete your own tweets" },
      { status: 403 },
    );
  }

  await tweet.deleteOne();
  return Response.json({ message: "Tweet deleted successfully" });
}
