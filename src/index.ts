export interface LlmsEntry {
  title: string;
  url: string;
  summary: string;
}

export function generateLlmsTxt(params: {
  siteName: string;
  tagline: string;
  baseUrl: string;
  entries: LlmsEntry[];
}): string {
  const lines = [
    `# ${params.siteName}`,
    `> ${params.tagline}`,
    "",
    `Canonical: ${params.baseUrl}`,
    "",
    "## Key Pages",
    ...params.entries.map((e) => `- [${e.title}](${e.url}): ${e.summary}`),
  ];
  return lines.join("\n") + "\n";
}

export function buildServiceFaqJsonLd(params: {
  serviceName: string;
  description: string;
  url: string;
  providerName: string;
  faqs: { question: string; answer: string }[];
}) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: params.serviceName,
      description: params.description,
      url: params.url,
      provider: { "@type": "Organization", name: params.providerName },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: params.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];
}

export async function pingIndexNow(params: {
  host: string;
  key: string;
  keyLocation: string;
  urlList: string[];
  fetcher?: typeof fetch;
}): Promise<{ ok: boolean; status: number }> {
  const { host, key, keyLocation, urlList, fetcher = fetch } = params;
  if (!urlList.length) return { ok: false, status: 400 };
  const res = await fetcher("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
  });
  return { ok: res.status === 200 || res.status === 202, status: res.status };
}
