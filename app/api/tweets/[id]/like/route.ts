import { isValidObjectId } from "mongoose";
import { getAuthUser } from "@/lib/auth";
import { makeSureDBIsReady } from "@/lib/db";
import { Tweet } from "@/models/Tweet";

type RouteContext = { params: Promise<{ id: string }> };

// POST /api/tweets/<id>/like → like the tweet, or unlike it if you already did
export async function POST(_request: Request, { params }: RouteContext) {
  const authUser = await getAuthUser();
  if (!authUser) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  if (!isValidObjectId(id)) {
    return Response.json({ error: "Invalid tweet id" }, { status: 400 });
  }

  await makeSureDBIsReady();

  // Is my username already in the likedBy array?
  const alreadyLiked = await Tweet.exists({
    _id: id,
    likedBy: authUser.username,
  });

  //$addToSet adds the name only if it is not there yet.
  //$pull removes it
  const update = alreadyLiked
    ? { $pull: { likedBy: authUser.username }, $inc: { upvotes: -1 } }
    : { $addToSet: { likedBy: authUser.username }, $inc: { upvotes: 1 } };

  const filter = alreadyLiked
    ? { _id: id, likedBy: authUser.username } // only if still liked
    : { _id: id, likedBy: { $ne: authUser.username } }; // only if not yet liked

  const tweet = await Tweet.findOneAndUpdate(filter, update, { new: true });

  if (!tweet) {
    return Response.json({ error: "Tweet not found" }, { status: 404 });
  }
  return Response.json({ liked: !alreadyLiked });
}
