import assert from "node:assert/strict";
import test from "node:test";
import { briefHref, briefSourceGroup } from "../src/lib/briefLinks.js";
import { submitEnquiry } from "../src/lib/submitEnquiry.js";
import { ABAYA_CLUSTER_PAGES } from "../src/data/abayaCluster.js";

test("quote links preserve the relevant service and only allow known sources", () => {
  for (const [path, service, group] of [
    ["/resources/abaya-measurement-spec-template", "abaya-tech-pack-designer", "abaya_cluster"],
    ["/solutions/abaya-tech-pack-designer", "abaya-tech-pack-designer", "abaya_cluster"],
    ["/solutions/abaya-manufacturer-pakistan", "abaya-manufacturer-pakistan", "abaya_cluster"],
    ["/portfolio/tala-mahj", "custom-textile-patterns", "portfolio"],
    ["/services/fashion-tech-packs", "fashion-tech-packs", ""],
  ]) {
    const url = new URL(briefHref(path), "https://zameett.com");
    assert.equal(url.pathname, "/contact");
    assert.equal(url.hash, "#get-in-touch");
    assert.equal(url.searchParams.get("service"), service);
    assert.equal(url.searchParams.get("source_page"), group ? path : null);
    assert.equal(briefSourceGroup(path), group);
  }
  for (const { path } of ABAYA_CLUSTER_PAGES) assert.equal(briefSourceGroup(path), "abaya_cluster");
  assert.equal(briefHref("/"), "/contact#get-in-touch");
  assert.equal(briefSourceGroup("/portfolio/tala-mahj?extra=private"), "");
  assert.equal(briefSourceGroup("https://example.com/"), "");
});

for (const endpoint of ["/api/contact", "/api/resource-updates"]) {
  test(`${endpoint} counts confirmed requests only and allows retries`, async (t) => {
    const data = new FormData();
    data.set("Email", "test@example.invalid");
    let respond;
    t.mock.method(globalThis, "fetch", async (url, options) => {
      assert.equal(url, endpoint);
      assert.equal(options.method, "POST");
      assert.equal(options.body, data);
      return respond();
    });
    for (const body of [null, {}, { success: true }, { accepted: true }, { success: false, accepted: true }, { success: true, accepted: "true" }]) {
      respond = () => Response.json(body);
      await assert.rejects(submitEnquiry(endpoint, data), /confirm receipt/);
    }
    respond = () => new Response("<html>Unavailable</html>");
    await assert.rejects(submitEnquiry(endpoint, data), /confirm receipt/);
    respond = () => Response.json({ error: "Please try later." }, { status: 429 });
    await assert.rejects(submitEnquiry(endpoint, data), /Please try later/);
    respond = () => { throw new TypeError("offline"); };
    await assert.rejects(submitEnquiry(endpoint, data), /confirm receipt/);
    respond = () => Response.json({ success: true, accepted: false });
    assert.equal(await submitEnquiry(endpoint, data), false);
    respond = () => Response.json({ success: true, accepted: true });
    assert.equal(await submitEnquiry(endpoint, data), true);
  });
}
