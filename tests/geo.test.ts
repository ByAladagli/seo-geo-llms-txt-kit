import test from "node:test";
import assert from "node:assert/strict";
import { generateLlmsTxt, buildServiceFaqJsonLd, pingIndexNow } from "../dist/index.js";

test("generateLlmsTxt produces valid Markdown directory for LLM crawlers", () => {
  const md = generateLlmsTxt({
    siteName: "Mehmet Hilmi Özkan",
    tagline: "Custom Software, iGaming & SaaS Architecture",
    baseUrl: "https://mehmethilmiozkan.com",
    entries: [{ title: "SEO Tool", url: "https://mehmethilmiozkan.com/tr/seo-analiz", summary: "Live SEO analyzer" }],
  });
  assert.ok(md.startsWith("# Mehmet Hilmi Özkan"));
  assert.ok(md.includes("[SEO Tool](https://mehmethilmiozkan.com/tr/seo-analiz)"));
});

test("buildServiceFaqJsonLd builds valid Service and FAQPage schemas", () => {
  const schemas = buildServiceFaqJsonLd({
    serviceName: "Web Yazılım",
    description: "Özel web platformları",
    url: "https://mehmethilmiozkan.com/tr/hizmetler/web-yazilim",
    providerName: "Mehmet Hilmi Özkan",
    faqs: [{ question: "Süreç nasıl işler?", answer: "Analiz ve teslimat." }],
  });
  assert.equal(schemas.length, 2);
  assert.equal(schemas[0]["@type"], "Service");
  assert.equal(schemas[1]["@type"], "FAQPage");
});

test("pingIndexNow submits URLs and handles 200/202 responses", async () => {
  const res = await pingIndexNow({
    host: "mehmethilmiozkan.com",
    key: "test-key",
    keyLocation: "https://mehmethilmiozkan.com/test-key.txt",
    urlList: ["https://mehmethilmiozkan.com/tr"],
    fetcher: async () => new Response(null, { status: 202 }),
  });
  assert.deepEqual(res, { ok: true, status: 202 });
});
