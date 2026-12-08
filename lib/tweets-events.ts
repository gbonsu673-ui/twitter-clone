export const TWEETS_UPDATED_EVENT = "tweets-updated";

export function notifyTweetsUpdated() {
  window.dispatchEvent(new Event(TWEETS_UPDATED_EVENT));
}
