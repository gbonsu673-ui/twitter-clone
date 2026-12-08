import { Schema, model, models, Model } from "mongoose";

// describes what a tweet looks like in TypeScript
export interface ITweet {
  title: string;
  genre: string;
  url: string;
  content: string;
  author: string;
  upvotes: number;
  downvotes: number;
  likedBy: string[];
  createdAt: Date;
  updatedAt: Date;
}

const TweetSchema = new Schema<ITweet>(
  {
    title: {
      type: String,
      required: true,
      maxLength: [280, "Tweet cannot be more than 280 characters"],
    },

    genre: {
      type: String,
      default: "other",
    },

    url: {
      type: String,
      default: "",
    },

    content: {
      type: String,
      required: true,
      maxlength: [280, "Tweet cannot be more than 280 characters"],
    },
    author: {
      type: String,
      default: "anonymous",
    },
    upvotes: {
      type: Number,
      default: 0,
    },
    downvotes: {
      type: Number,
      default: 0,
    },
    // the usernames of everyone who liked a tweet
    likedBy: {
      type: [String],
      default: [],
    },
  },
  // adds createdAt and updatedAt fields automatically
  { timestamps: true },
);

// we have to define it this way because of hot reloading
export const Tweet: Model<ITweet> =
  (models.Tweet as Model<ITweet>) ?? model<ITweet>("Tweet", TweetSchema);
