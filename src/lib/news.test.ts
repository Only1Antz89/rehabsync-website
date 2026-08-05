import assert from "node:assert/strict";
import test from "node:test";
import { newsSnapshot } from "../app/api/rss/snapshot";

const expectedTopics = ["physiotherapy", "nhs", "sports", "msk", "neuro", "digital"] as const;

test("the RSS fallback covers every topic and date view", () => {
  assert.deepEqual(Object.keys(newsSnapshot), [...expectedTopics]);
  for (const topic of expectedTopics) {
    for (const view of ["recent", "archive"] as const) {
      const items = newsSnapshot[topic][view];
      assert.ok(items.length > 0, `${topic}/${view} must have fallback headlines`);
      for (const item of items) {
        assert.ok(item.title.length > 0);
        assert.match(item.link, /^https:\/\//);
        assert.ok(!Number.isNaN(new Date(item.published).getTime()));
      }
    }
  }
});

test("topic fallbacks are not all the same dataset", () => {
  const signatures = expectedTopics.map((topic) => newsSnapshot[topic].recent.map((item) => item.title).join("|"));
  assert.equal(new Set(signatures).size, expectedTopics.length);
});
