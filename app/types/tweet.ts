// The shape of a tweet as the browser receives it (JSON, so _id is a string)
// types/tweet.ts
// The shape of a tweet as the browser receives it (JSON, so _id is a string)
export type Tweet = {
  _id: string;
  content: string;
  author: string;
  upvotes: number;
  downvotes: number;
  likedBy: string[];
};

export interface TweetsResponse {
  posts: Tweet[];
  total: number;
  skip: number;
  limit: number;
}
