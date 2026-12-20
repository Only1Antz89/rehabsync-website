import assert from "node:assert/strict";
import { test } from "node:test";
import { plans } from "./plans";
import { siteStructuredData } from "./seo";

test("search offers match the three public plans and their monthly prices", () => {
  const product = siteStructuredData["@graph"].find((entry) => entry["@type"] === "SoftwareApplication");
  assert.ok(product?.offers);
  assert.deepEqual(product.offers.map(({ name, price }) => [name, price]), plans.map(({ name, monthly }) => [name, String(monthly)]));
  assert.equal(new Set(plans.map(({ id }) => id)).size, plans.length);
});
