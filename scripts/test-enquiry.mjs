import assert from "node:assert/strict";
import test from "node:test";
import { briefHref, briefSourceGroup, contactHrefWithSource } from "../src/lib/briefLinks.js";
import { submitEnquiry } from "../src/lib/submitEnquiry.js";
import { ABAYA_CLUSTER_PAGES } from "../src/data/abayaCluster.js";

test("quote links preserve the relevant service and only allow known sources", () => {
  for (const [path, service, group] of [
    ["/resources/abaya-measurement-spec-template", "abaya-tech-pack-designer", "abaya_cluster"],
    ["/solutions/abaya-tech-pack-designer", "abaya-tech-pack-designer", "abaya_cluster"],
    ["/solutions/abaya-manufacturer-pakistan", "abaya-manufacturer-pakistan", "abaya_cluster"],
    ["/portfolio/tala-mahj", "custom-textile-patterns", "portfolio"],
    ["/services/custom-textile-patterns", "custom-textile-patterns", ""],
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

test("filtered abaya briefs preserve the chosen service and only the public portfolio path", () => {
  const target = "/contact#project-brief-form";
  assert.equal(briefSourceGroup("/portfolio"), "portfolio");
  assert.equal(briefHref("/portfolio"), "/contact#get-in-touch");
  for (const service of ["abaya-manufacturer-pakistan", "abaya-tech-pack-designer"]) {
    const path = `/solutions/${service}`;
    assert.equal(contactHrefWithSource(target, "/portfolio", path),
      `/contact?service=${service}&source_page=%2Fportfolio#project-brief-form`);
    for (const source of ["/portfolio?ref=private", "/portfolio#private", "/portfolio/unknown"]) {
      assert.equal(briefSourceGroup(source), "");
      assert.equal(contactHrefWithSource(target, source, path), target);
    }
  }
});

test("tech pack briefs retain the clicked page on mobile, in both guides and on the service", () => {
  const service = "/services/fashion-tech-packs";
  const guide = "/blog/how-to-create-a-tech-pack";
  const example = "/blog/tech-pack-example";
  const direct = "/contact?service=fashion-tech-packs#project-brief-form";
  for (const page of [guide, example, service]) {
    const url = new URL(briefHref(page), "https://zameett.com");
    assert.equal(url.pathname, "/contact");
    assert.equal(url.hash, "#project-brief-form");
    assert.equal(url.searchParams.get("service"), "fashion-tech-packs");
    assert.deepEqual(url.searchParams.getAll("source_page"), [page]);
    assert.equal(briefSourceGroup(page), "fashion_tech_packs");
    assert.equal(contactHrefWithSource(direct, page, service), briefHref(page));
  }

  const packageLink = "/contact?package=design-techpack-starter#get-in-touch";
  const pkg = new URL(contactHrefWithSource(packageLink, service, service), "https://zameett.com");
  assert.equal(pkg.searchParams.get("package"), "design-techpack-starter");
  assert.equal(pkg.searchParams.get("source_page"), service);
  assert.equal(pkg.searchParams.has("service"), false);
  assert.equal(pkg.hash, "#get-in-touch");

  for (const path of [guide + "?email=private", service + "#private", guide + "-other", example + "?ref=private", example + "-other", "https://zameett.com" + service]) {
    assert.equal(briefSourceGroup(path), "");
    assert.equal(contactHrefWithSource(direct, path), direct);
  }
  assert.equal(contactHrefWithSource(service, guide), service);
  assert.equal(contactHrefWithSource("/contact#get-in-touch", "/blog/abaya-size-guide", "/solutions/abaya-tech-pack-designer"),
    "/contact?service=abaya-tech-pack-designer&source_page=%2Fblog%2Fabaya-size-guide#get-in-touch");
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
