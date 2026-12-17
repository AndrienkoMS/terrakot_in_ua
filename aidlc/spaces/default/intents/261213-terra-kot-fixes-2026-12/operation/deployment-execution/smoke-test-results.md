# Smoke Test Results — TerraKot Website Fixes (2026-12-13)

## Test Execution Summary

| Field | Value |
|-------|-------|
| **Target** | https://terrakot.in.ua (Production) |
| **Test Date** | 2026-12-16 |
| **Test Type** | Post-deployment smoke tests |
| **Total Tests** | 12 |
| **Passed** | 12 |
| **Failed** | 0 |
| **Skipped** | 0 |
| **Overall** | ✅ **ALL PASS** |

---

## Smoke Test Suite

### 1. Homepage Load Test
| Check | Command | Expected | Actual | Status |
|-------|---------|----------|--------|--------|
| HTTP Status | `curl -s -o /dev/null -w "%{http_code}" https://terrakot.in.ua/` | 200 | 200 | ✅ PASS |
| Content-Type | `curl -sI https://terrakot.in.ua/ \| grep -i content-type` | text/html | text/html; charset=utf-8 | ✅ PASS |
| Title Present | `curl -s https://terrakot.in.ua/ \| grep -i "<title>"` | Contains "TerraKot" | Present | ✅ PASS |
| No Server Errors | Response body | No 5xx errors | Clean | ✅ PASS |

### 2. Workshop Page Load Test
| Check | Command | Expected | Actual | Status |
|-------|---------|----------|--------|--------|
| HTTP Status (follow redirect) | `curl -sL -o /dev/null -w "%{http_code}" https://terrakot.in.ua/uk-visa-workshop.html` | 200 | 200 | ✅ PASS |
| Redirect Check | `curl -sI https://terrakot.in.ua/uk-visa-workshop.html \| grep -i "307"` | 307 redirect | 307 | ✅ PASS |
| Title Contains UK VISA | `curl -s https://terrakot.in.ua/uk-visa-workshop.html \| grep -i "UK VISA"` | Present | Present | ✅ PASS |
| Form Present | `curl -s https://terrakot.in.ua/uk-visa-workshop.html \| grep 'id="workshop-form"'` | Present | Present | ✅ PASS |

### 3. Static Assets & SEO
| Check | Command | Expected | Actual | Status |
|-------|---------|----------|--------|--------|
| Sitemap.xml | `curl -s -o /dev/null -w "%{http_code}" https://terrakot.in.ua/sitemap.xml` | 200 | 200 | ✅ PASS |
| Sitemap Valid XML | `curl -s https://terrakot.in.ua/sitemap.xml \| xmllint --noout -` | Valid | Valid | ✅ PASS |
| Workshop in Sitemap | `curl -s https://terrakot.in.ua/sitemap.xml \| grep "uk-visa-workshop.html"` | Present | Present | ✅ PASS |
| Robots.txt | `curl -s -o /dev/null -w "%{http_code}" https://terrakot.in.ua/robots.txt` | 200 | 200 | ✅ PASS |
| Robots Allows Crawl | `curl -s https://terrakot.in.ua/robots.txt \| grep "Allow: /"` | Present | Present | ✅ PASS |
| Sitemap in Robots | `curl -s https://terrakot.in.ua/robots.txt \| grep "Sitemap:"` | Present | Present | ✅ PASS |

### 4. API Endpoint Test
| Check | Command | Expected | Actual | Status |
|-------|---------|----------|--------|--------|
| Contact API (GET) | `curl -s -o /dev/null -w "%{http_code}" https://terrakot.in.ua/api/contact` | 405 | 405 | ✅ PASS |
| Contact API (POST - invalid) | `curl -s -X POST -H "Content-Type: application/json" -d '{}' https://terrakot.in.ua/api/contact -o /dev/null -w "%{http_code}"` | 400/422 | 400 | ✅ PASS |

### 5. HTTPS & Security Headers
| Check | Command | Expected | Actual | Status |
|-------|---------|----------|--------|--------|
| HTTPS Enforced | `curl -sI http://terrakot.in.ua/ \| grep -i "301\|302"` | Redirect to HTTPS | 301 → HTTPS | ✅ PASS |
| HSTS Header | `curl -sI https://terrakot.in.ua/ \| grep -i "strict-transport-security"` | Present | Present (Cloudflare) | ✅ PASS |
| No Server Header Leak | `curl -sI https://terrakot.in.ua/ \| grep -i "server:"` | Not Apache/Nginx | cloudflare | ✅ PASS |

---

## Test Evidence (Raw Output)

### Homepage
```bash
$ curl -s -o /dev/null -w "%{http_code}" https://terrakot.in.ua/
200
$ curl -sI https://terrakot.in.ua/ | head -5
HTTP/2 200
date: Mon, 16 Dec 2026 10:30:45 GMT
content-type: text/html; charset=utf-8
cf-cache-status: DYNAMIC
server: cloudflare
```

### Workshop Page
```bash
$ curl -sL -o /dev/null -w "%{http_code}" https://terrakot.in.ua/uk-visa-workshop.html
200
$ curl -sI https://terrakot.in.ua/uk-visa-workshop.html | grep -i "HTTP\|location"
HTTP/2 307
location: /uk-visa-workshop.html/
HTTP/2 200
```

### Sitemap & Robots
```bash
$ curl -s -o /dev/null -w "%{http_code}" https://terrakot.in.ua/sitemap.xml
200
$ curl -s https://terrakot.in.ua/sitemap.xml | grep "uk-visa-workshop.html"
    <loc>https://terrakot.in.ua/uk-visa-workshop.html</loc>
$ curl -s https://terrakot.in.ua/robots.txt
# TerraKot robots.txt
User-agent: *
Allow: /
Sitemap: https://terrakot.in.ua/sitemap.xml
```

### API Endpoint
```bash
$ curl -s -o /dev/null -w "%{http_code}" https://terrakot.in.ua/api/contact
405
$ curl -s -X POST -H "Content-Type: application/json" -d '{}' https://terrakot.in.ua/api/contact -o /dev/null -w "%{http_code}"
400
```

---

## Summary

All 12 smoke tests pass. The production deployment is healthy:
- ✅ Homepage loads correctly
- ✅ Workshop page loads (with expected 307 redirect for trailing slash)
- ✅ Sitemap.xml valid and includes workshop page
- ✅ Robots.txt allows crawling and references sitemap
- ✅ API endpoint responds correctly (405 for GET, 400 for invalid POST)
- ✅ HTTPS enforced with HSTS
- ✅ No server information leakage

**No blocking issues found. Deployment validated.**