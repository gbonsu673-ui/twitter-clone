import { getAuthUser } from "@/lib/auth";
import { makeSureDBIsReady } from "@/lib/db";
import { Tweet } from "@/models/Tweet";

// GET /api/tweets → return all tweets, newest first
export async function GET() {
  await makeSureDBIsReady();
  try {
    const tweets = await Tweet.find({}).sort({ createdAt: -1 });
    return Response.json(tweets);
  } catch (error) {
    return Response.json({ error: error }, { status: 500 });
  }
}

// POST /api/tweets → create a new tweet (requires a login)
export async function POST(request: Request) {
  // require login
  const authUser = await getAuthUser();
  if (!authUser) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  await makeSureDBIsReady();
  const body: {
    title?: string;
    genre?: string;
    url?: string;
    content?: string;
  } = await request.json();
  try {
    // we pick the fields ourselves, so nobody can sneak in e.g upvotes: 9999
    const tweet = await Tweet.create({
      title: body.title,
      genre: body.genre,
      url: body.url,
      content: body.content,
      author: authUser.username, // the author comes from the verified token, NOT from the request body
    });
    return Response.json(tweet, { status: 201 });
  } catch (error) {
    // e.g content missing or too long → Mongoose validation error
    const message =
      error instanceof Error ? error.message : "Error creating tweet";
    return Response.json({ error: message }, { status: 400 });
  }
}

