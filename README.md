# Japan & Global Browserless Data APIs for AI Agents & MCP (`jp-data`)

A curated collection of **15 fast, browserless, JSON-first data extractors** built with Python (`httpx`, JSON-LD, and official public JSON APIs) and hosted on [Apify Store (`jp-data`)](https://apify.com/jp-data).

Designed for **AI Agents (MCP / LangChain / CrewAI)**, **n8n / Make automations**, **e-commerce repricing**, and **quant / biotech research** with near-zero latency and predictable Pay-Per-Event pricing.

---

## 🇯🇵 Japan Market Intelligence (10 Actors)

| Actor | Domain | Highlights | Link |
| :--- | :--- | :--- | :--- |
| **Yahoo! Shopping Japan** | E-Commerce | Prices, JAN codes, seller rankings, reviews | [Run on Apify](https://apify.com/jp-data/yahoo-shopping-japan-market-intelligence) |
| **Kakaku.com (価格.com)** | Price Comparison | Lowest JPY price, store count, user ratings | [Run on Apify](https://apify.com/jp-data/kakaku-japan-price-intelligence) |
| **@cosme Japan Beauty** | Cosmetics / J-Beauty | Overall & sub-category rankings, award badges | [Run on Apify](https://apify.com/jp-data/cosme-japan-beauty-intelligence) |
| **PR TIMES Japan** | VC & B2B Leads | Funding rounds, product launches, company profiles | [Run on Apify](https://apify.com/jp-data/prtimes-japan-press-release-leads) |
| **ITreview Japan** | B2B SaaS | Ratings, 4-axis scores, JPY pricing tiers | [Run on Apify](https://apify.com/jp-data/itreview-japan-b2b-saas-intelligence) |
| **Kabutan (株探)** | TSE Equities | Tokyo Stock Exchange quotes, earnings & news | [Run on Apify](https://apify.com/jp-data/kabutan-japan-stock-earnings-intelligence) |
| **Minkabu (みんかぶ)** | TSE Equity Forecasts | AI target prices, analyst consensus & picks | [Run on Apify](https://apify.com/jp-data/minkabu-japan-stock-targets-intelligence) |
| **mybest Japan** | Product Testing | Lab-tested rankings with 100% ASIN & JAN IDs | [Run on Apify](https://apify.com/jp-data/mybest-japan-product-rankings-asin) |
| **BOXIL SaaS Japan** | B2B Software | Category rankings, vendor info & review metrics | [Run on Apify](https://apify.com/jp-data/boxil-japan-b2b-saas-directory) |
| **Furusato Choice** | Hometown Tax | Top 100 regional gift trends & donation tiers | [Run on Apify](https://apify.com/jp-data/furusato-choice-japan-tax-rankings) |

---

## 🌍 Global Official JSON APIs (5 Zero-Proxy Actors)

| Actor | Domain | Highlights | Link |
| :--- | :--- | :--- | :--- |
| **SEC EDGAR Filings** | US Finance | 10-K, 10-Q, 8-K, Form 4 & XBRL direct from SEC | [Run on Apify](https://apify.com/jp-data/sec-edgar-filings-financials-intel) |
| **ClinicalTrials.gov v2** | Pharma & Biotech | Phases, sponsors, endpoints, recruitment status | [Run on Apify](https://apify.com/jp-data/clinicaltrials-pharma-pipeline-intel) |
| **openFDA Recalls & 510(k)** | Healthcare / Compliance | Drug, device, food recalls & 510(k) clearances | [Run on Apify](https://apify.com/jp-data/openfda-recalls-510k-intelligence) |
| **Hugging Face AI Radar** | AI Research | Trending models, Daily Papers & datasets | [Run on Apify](https://apify.com/jp-data/huggingface-trending-ai-radar) |
| **Global Remote Tech & AI Jobs** | Hiring / Salaries | RemoteOK + Remotive unified feed w/ USD salary ranges | [Run on Apify](https://apify.com/jp-data/global-remote-tech-ai-jobs-api) |

---

## ⚡ Connect Directly via Apify MCP Server or Python

```python
from apify_client import ApifyClient

client = ApifyClient("YOUR_APIFY_TOKEN")
run = client.actor("jp-data/mybest-japan-product-rankings-asin").call(
    run_input={"maxItems": 25}
)
items = list(client.dataset(run["defaultDatasetId"]).iterate_items())
print(f"Fetched {len(items)} lab-tested Japanese products with ASIN & JAN codes.")
```

Maintained by **JP Craft Apps (`jp-data`)** — Osaka, Japan.
