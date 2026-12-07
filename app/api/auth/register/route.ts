import bcrypt from "bcryptjs";
import { setAuthCookie } from "@/lib/auth";
import { makeSureDBIsReady } from "@/lib/db";
import { signToken } from "@/lib/jwt";
import { User } from "@/models/User";

export async function POST(request: Request) {
  //"unknown" = we don't trust what the client sent, we check it first
  const { username, password }: { username?: unknown; password?: unknown } =
    await request.json();

  // the typeof checks also protect against NoSQL injection
  // without them a client could smuggle in a query operator
  if (
    typeof username !== "string" ||
    typeof password !== "string" ||
    password.length < 8
  ) {
    return Response.json(
      {
        error: "A username and password of at least 8 characters are required",
      },
      { status: 400 },
    );
  }

  // make a database connection
  await makeSureDBIsReady();

  try {
    // hash password and store user in the database
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, passwordHash });

    // log the new user in right away
    const token = signToken({
      id: user._id.toString(),
      username: user.username,
    });
    await setAuthCookie(token);
    return Response.json(
      { user: { username: user.username } },
      { status: 201 },
    );
  } catch (error) {
    if ((error as { code?: number }).code === 11000) {
      // 11000 = MongoDB "duplicate key"
      return Response.json(
        { error: "Username already taken" },
        { status: 400 },
      );
    }
    return Response.json({ error: "Could not create user" }, { status: 500 });
  }
}
