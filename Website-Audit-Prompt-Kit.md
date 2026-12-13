# Website Audit Prompt Kit

**Frontend + Backend + Technical SEO + On-Page | 4-Week Fix Plan**

## Is doc me kya hai

- **Part 1:** Master Prompt - ChatGPT / Claude / Gemini me paste karke poora audit + week-wise plan lo.
- **Part 2:** Week-wise Mini Prompts - har week ke liye alag prompt (deep dive).
- **Part 3:** Copy-paste code snippets - schema, robots, canonical, security headers, lazy load etc.
- **Part 4:** Weekly checklist - tick karte jao, progress track hoga.

## Kaise use karein

- Master Prompt me **[SQUARE BRACKETS]** wali details apni website ki bhar do.
- AI ko URL, page source / code, Lighthouse ya Search Console screenshots do - jitna data, utna accurate audit.
- Pehle Master Prompt chalao, phir har week ka Mini Prompt use karo.
- Agar AI live site browse nahi kar sakta, to HTML source, robots.txt, sitemap.xml aur Lighthouse report paste karo.

---

## PART 1 - MASTER AUDIT PROMPT

```text
You are a senior full-stack developer and technical SEO auditor. Audit my website and give a WEEK-WISE action plan that I can execute myself.

WEBSITE DETAILS
- URL: [https://yourwebsite.com]
- Type: [blog / ecommerce / SaaS / service / portfolio]
- Tech stack: [WordPress / React / Next.js / Laravel / PHP / HTML]
- Hosting: [Hostinger / AWS / Vercel / cPanel etc.]
- Target audience & country: [e.g. India, small business owners]
- Main goal: [more leads / sales / rankings / speed]
- Top 3 keywords: [kw1, kw2, kw3]
- Competitors: [comp1.com, comp2.com]

WHAT I WILL SHARE: [HTML source / robots.txt / sitemap.xml / Lighthouse report / Search Console data]

AUDIT SCOPE - check every item below
1. FRONTEND: Core Web Vitals (LCP, INP, CLS), image optimization (WebP/AVIF, size, lazy-load, width/height), CSS/JS minify and unused code, render-blocking resources, fonts (preload, font-display), mobile responsiveness, accessibility (alt text, contrast, ARIA, labels, tab order), UX issues (CTA, forms, navigation), console errors, broken links/images.
2. BACKEND: server response time (TTFB), caching (browser, server, CDN), GZIP/Brotli, HTTP/2 or HTTP/3, database queries and bloat, plugins/dependencies cleanup, API speed, error handling (404/500), security (HTTPS, HSTS, CSP, X-Frame-Options, X-Content-Type-Options, XSS/SQLi/CSRF risk, outdated software, exposed files), backups, uptime, logs.
3. TECHNICAL SEO: crawlability, robots.txt, XML sitemap, indexing status, canonical tags, redirect chains/loops (301/302), 404s and soft 404s, duplicate content, hreflang, pagination, URL structure, internal linking and orphan pages, site architecture/depth, structured data (JSON-LD), Open Graph/Twitter cards, mobile-first indexing, JavaScript rendering, HTTPS/mixed content, crawl budget.
4. ON-PAGE SEO: title (50-60 chars), meta description (140-160 chars), single H1 and heading hierarchy, keyword placement, content depth and intent match, thin content, image alt text, internal/external links, E-E-A-T signals (author, about, contact, policies), FAQ opportunities.
5. EXTRA CODE: For every issue where code is needed, give me READY-TO-PASTE code (HTML / CSS / JS / PHP / .htaccess / nginx / JSON-LD) and tell me exactly which file and where to paste it.

OUTPUT FORMAT (strict)
A. Executive summary: overall score out of 100 and separate scores for Frontend, Backend, Technical SEO, On-Page.
B. Issues table: ID | Area | Issue | Severity (Critical/High/Medium/Low) | Impact | Effort (Low/Med/High) | Fix.
C. WEEK-WISE PLAN (Week 1 to Week 4):
   - Week 1: Critical fixes (indexing, errors, security, redirects)
   - Week 2: Technical SEO + Backend performance
   - Week 3: Frontend speed + On-page SEO
   - Week 4: Structured data, content, monitoring, final re-audit
   For each week: tasks in priority order, time estimate, tool to use, ready-to-paste code, and "how to verify it is fixed".
D. Quick wins: top 10 fixes doable in under 30 minutes each.
E. Tools list (free first): Lighthouse, PageSpeed Insights, Search Console, Screaming Frog (free tier), GTmetrix, Security Headers, Rich Results Test.
F. Re-audit checklist with before/after metrics to track.

RULES: Be specific, not generic. Explain in simple Hinglish (Hindi in English letters) but keep code and technical terms in English. Never say "optimize images" without saying how. If you need more data, list exactly what to send me. Prioritize by impact vs effort.
```

---

## PART 2 - WEEK-WISE MINI PROMPTS

Master Prompt ka plan milne ke baad, har week ke liye yeh prompts use karo.

### WEEK 1 - Critical Fixes (Indexing, Errors, Security)

```text
Act as a technical SEO + security expert. Based on my site [URL] and the data below, find and fix WEEK 1 critical issues: indexing problems (noindex, blocked by robots.txt, not in sitemap), 404/500 errors, redirect chains and loops, HTTP to HTTPS and www/non-www issues, mixed content, exposed sensitive files (.env, .git, backups), missing security headers. Give me: (1) a prioritized list, (2) exact ready-to-paste code (.htaccess / nginx / PHP / headers), (3) file path where to paste, (4) how to test each fix. DATA: [paste Search Console coverage, crawl errors, robots.txt, headers]
```

### WEEK 2 - Technical SEO + Backend Performance

```text
Act as a backend performance engineer and technical SEO. For [URL] ([stack]), fix: TTFB and server response, caching (browser + server + CDN), GZIP/Brotli, HTTP/2-3, database cleanup and slow queries, unused plugins/dependencies, canonical tags, XML sitemap, robots.txt, pagination, hreflang, URL structure, orphan pages and internal linking. Give step-by-step instructions and ready-to-paste code for my stack, plus before/after metrics to measure. DATA: [paste PageSpeed/TTFB report, sitemap, robots.txt, slow query log]
```

### WEEK 3 - Frontend Speed + On-Page SEO

```text
Act as a frontend performance and on-page SEO specialist. For [URL], improve LCP, INP, CLS: image compression + WebP/AVIF + lazy loading + width/height, preload hero image and fonts, defer/async JS, remove render-blocking CSS, minify, critical CSS, remove unused CSS/JS. Then rewrite on-page elements for my top pages: title, meta description, H1-H3, image alt text, internal links, CTA. Output a table: Page | Current | Improved. Give ready-to-paste code. DATA: [paste Lighthouse report, page HTML, target keywords]
```

### WEEK 4 - Structured Data, Content, Monitoring, Re-Audit

```text
Act as a schema + content + analytics expert. For [URL], generate valid JSON-LD for Organization, WebSite, BreadcrumbList, Article/Product/LocalBusiness and FAQPage as applicable; Open Graph + Twitter cards; content gap analysis vs [competitors]; E-E-A-T improvements (author, about, policies). Set up monitoring: Search Console, GA4, uptime alerts, monthly checklist. Finally do a RE-AUDIT: compare before vs after for Core Web Vitals, indexed pages, errors, scores. DATA: [paste current schema, top pages, new Lighthouse report]
```

---

## PART 3 - COPY-PASTE CODE SNIPPETS

Yeh woh extra code hai jo aksar websites me missing hota hai. Apne domain/data se replace karke use karo.

### 1. Meta tags + Canonical (inside `<head>`)

```html
<title>Primary Keyword - Brand Name</title>
<meta name="description" content="140-160 character summary with keyword and CTA.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="canonical" href="https://yourwebsite.com/current-page/">
<meta property="og:title" content="Page Title">
<meta property="og:description" content="Short description">
<meta property="og:image" content="https://yourwebsite.com/og-image.jpg">
<meta property="og:url" content="https://yourwebsite.com/current-page/">
<meta name="twitter:card" content="summary_large_image">
```

### 2. robots.txt (root folder)

```text
User-agent: *
Disallow: /admin/
Disallow: /cart/
Disallow: /*?s=
Allow: /
Sitemap: https://yourwebsite.com/sitemap.xml
```

### 3. Organization + WebSite Schema (JSON-LD)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {"@type": "Organization", "name": "Your Brand",
     "url": "https://yourwebsite.com",
     "logo": "https://yourwebsite.com/logo.png",
     "sameAs": ["https://facebook.com/yourpage",
                "https://instagram.com/yourpage"]},
    {"@type": "WebSite", "name": "Your Brand",
     "url": "https://yourwebsite.com"}
  ]
}
</script>
```

### 4. FAQ Schema (JSON-LD)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [{
    "@type": "Question",
    "name": "Your question here?",
    "acceptedAnswer": {"@type": "Answer", "text": "Your answer here."}
  }]
}
</script>
```

### 5. Image optimization (lazy load + width/height = no CLS)

```html
<img src="photo.webp" alt="Descriptive keyword text"
     width="800" height="450" loading="lazy" decoding="async">

<!-- Hero image: do NOT lazy load, preload instead -->
<link rel="preload" as="image" href="hero.webp" fetchpriority="high">
```

### 6. Fonts + JS loading

```html
<link rel="preload" href="/fonts/main.woff2" as="font" type="font/woff2" crossorigin>
<style>
  @font-face {
    font-family: Main;
    src: url(/fonts/main.woff2) format("woff2");
    font-display: swap;
  }
</style>
<script src="app.js" defer></script>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
```

### 7. .htaccess (Apache): HTTPS, www redirect, GZIP, cache, security

```apache
RewriteEngine On
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} ^www\. [NC]
RewriteRule ^(.*)$ https://yourwebsite.com/$1 [L,R=301]

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml
</IfModule>

<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/webp "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>

<IfModule mod_headers.c>
  Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
</IfModule>
```

### 8. Nginx equivalent (key parts)

```nginx
server {
  listen 80;
  server_name yourwebsite.com www.yourwebsite.com;
  return 301 https://yourwebsite.com$request_uri;
}

gzip on;
gzip_types text/css application/javascript application/json image/svg+xml;

location ~* \.(webp|jpg|png|css|js|woff2)$ {
  expires 1y;
  add_header Cache-Control "public, immutable";
}

add_header Strict-Transport-Security "max-age=31536000" always;
add_header X-Content-Type-Options "nosniff" always;
```

### 9. Single-page 301 redirect + custom 404

```apache
Redirect 301 /old-page/ https://yourwebsite.com/new-page/
ErrorDocument 404 /404.html
```

### 10. Breadcrumb Schema (JSON-LD)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {"@type":"ListItem","position":1,"name":"Home","item":"https://yourwebsite.com/"},
    {"@type":"ListItem","position":2,"name":"Blog","item":"https://yourwebsite.com/blog/"}
  ]
}
</script>
```

> **Note:** WordPress me direct code ki jagah Yoast / Rank Math, WP Rocket / LiteSpeed Cache jaise plugins bhi use kar sakte ho. Koi bhi code live karne se pehle backup zaroor lo.

---

## PART 4 - WEEKLY CHECKLIST

### Week 1 - Critical Fixes

- [ ] Search Console me Coverage / Pages errors check karo
- [ ] robots.txt aur noindex tags verify karo
- [ ] HTTPS + www/non-www single version redirect
- [ ] Redirect chains/loops aur 404 fix karo
- [ ] Security headers add karo (securityheaders.com se test)
- [ ] Exposed files (.env, .git, backup.zip) hatao
- [ ] Full backup lo
- [ ] Software/plugins update karo

### Week 2 - Technical SEO + Backend

- [ ] XML sitemap generate + Search Console me submit
- [ ] Canonical tags har page par
- [ ] Caching (browser + server + CDN) enable
- [ ] GZIP/Brotli on karo
- [ ] TTFB under 600 ms ka target
- [ ] Unused plugins/dependencies hatao, DB cleanup
- [ ] Orphan pages ko internal links do
- [ ] Hreflang / pagination (agar zaroorat ho)

### Week 3 - Frontend + On-Page

- [ ] Images WebP + lazy load + width/height
- [ ] Hero image + fonts preload
- [ ] JS defer, CSS minify, unused CSS remove
- [ ] LCP < 2.5s, INP < 200ms, CLS < 0.1 target
- [ ] Mobile responsiveness + tap targets check
- [ ] Title + meta description rewrite (top 10 pages)
- [ ] Ek H1 + proper H2/H3 hierarchy
- [ ] Alt text + descriptive anchor text

### Week 4 - Schema, Content, Monitoring

- [ ] Organization / WebSite / Breadcrumb schema
- [ ] FAQ / Article / Product schema (jahan lage)
- [ ] Rich Results Test se validate
- [ ] Open Graph + Twitter cards
- [ ] About / Contact / Privacy / Author pages strong banao
- [ ] GA4 + Search Console + uptime alert setup
- [ ] Final Lighthouse + re-audit (before vs after)
- [ ] Monthly audit reminder set karo

### Success metrics (before vs after track karo)

| Metric | Before | After | Target |
|---|---:|---:|---:|
| Lighthouse Performance |  |  | 90+ |
| LCP |  |  | < 2.5 s |
| INP |  |  | < 200 ms |
| CLS |  |  | < 0.1 |
| TTFB |  |  | < 600 ms |
| Indexed pages |  |  | Max valid |
| Crawl errors (404/5xx) |  |  | 0 |
| Organic clicks (28 days) |  |  | Increase |
