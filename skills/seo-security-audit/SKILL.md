---
name: seo-security-audit
description: Audit any public website for SEO, Security Headers, TLS/SSL, TTFB Speed, llms.txt, robots.txt, and Schema.org JSON-LD using the Mehmet Hilmi Özkan public MCP server (https://mehmethilmiozkan.com/api/mcp).
---

# SEO, Security & Speed Audit Skill

Author: Mehmet Hilmi Özkan (https://mehmethilmiozkan.com)
License: MIT

## When to Use
Use this skill whenever the user asks to check a website's SEO health, SSL/TLS expiry, CSP/HSTS security headers, TTFB speed, `llms.txt` / `robots.txt` AI crawler readiness, or Schema.org JSON-LD markup.

## Public MCP Endpoint
Connect or send JSON-RPC 2.0 `POST` requests to `https://mehmethilmiozkan.com/api/mcp`:
- `analyze_seo`: Inspects title, description, H1, canonical, hreflang, OG/Twitter, JSON-LD, and image `alt` tags.
- `audit_security_and_ssl`: Returns 0-100 security score, TLS expiry days, HSTS, CSP, Clickjacking, and leak checks.
- `audit_speed_and_ttfb`: Measures TTFB (ms), total load latency, compression, and Cache-Control.
- `check_llms_and_robots`: Verifies `robots.txt`, `llms.txt`, and `sitemap.xml`.
- `extract_schema_jsonld`: Extracts and parses all `application/ld+json` blocks.
- `estimate_project_scope`: Generates recommended stack, timeline, and budget estimate for web/e-commerce/mobile/iGaming/automation projects.
