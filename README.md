# Japan & Global Browserless Data APIs for AI Agents & MCP (`jp-data`)

[![Listed on mcpservers.org](https://mcpservers.org/badge.svg)](https://mcpservers.org/servers/yuminagaoten925-arch/japan-global-mcp-data-apis)

A production suite of **14 fast, browserless, JSON-first data APIs** hosted on [Apify Store (`jp-data`)](https://apify.com/jp-data) — all equipped with **1-click public example tasks**, **Apify Store tier discounts**, and **Pay-Per-Event pricing**.

Built for **AI Agents (Claude MCP / Cursor / LangChain / CrewAI)**, **n8n / Make automations**, **Japan e-commerce repricing**, and **US quant / pharma regulatory research**.

---

## 🌍 Global Official JSON APIs (5 Zero-Proxy Actors)

| Actor | Domain | Highlights | Store Page | 1-Click Live Example |
| :--- | :--- | :--- | :--- | :--- |
| **SEC EDGAR Filings** | US Finance | 10-K, 10-Q, 8-K, Form 4 & XBRL direct from SEC | [Actor](https://apify.com/jp-data/sec-edgar-filings-financials-intel) | [US Tech 10-K/8-K Monitor](https://apify.com/jp-data/sec-edgar-filings-financials-intel/examples/latest-us-tech-sec-10-k-8-k-filings-monitor) |
| **ClinicalTrials.gov v2** | Pharma & Biotech | Phase 1–4 trials, sponsors, endpoints, NCT IDs | [Actor](https://apify.com/jp-data/clinicaltrials-pharma-pipeline-intel) | [Phase 3 Pipeline Monitor](https://apify.com/jp-data/clinicaltrials-pharma-pipeline-intel/examples/phase-3-pharma-clinical-trials-pipeline-monitor) |
| **openFDA Recalls & 510(k)** | Healthcare / QA | Class I/II/III drug, device & food recalls + 510(k) | [Actor](https://apify.com/jp-data/openfda-recalls-510k-intelligence) | [Latest FDA Recalls Feed](https://apify.com/jp-data/openfda-recalls-510k-intelligence/examples/latest-fda-drug-medical-device-recalls-feed) |
| **Hugging Face AI Radar** | AI Research | Trending models, Daily arXiv Papers & datasets | [Actor](https://apify.com/jp-data/huggingface-trending-ai-radar) | [Daily Trending Models Radar](https://apify.com/jp-data/huggingface-trending-ai-radar/examples/hugging-face-daily-trending-ai-models-papers-radar) |
| **Global Remote Tech & AI Jobs** | Hiring / Salaries | RemoteOK + Remotive unified feed w/ USD salaries | [Actor](https://apify.com/jp-data/global-remote-tech-ai-jobs-api) | [Remote AI & Eng Jobs Feed](https://apify.com/jp-data/global-remote-tech-ai-jobs-api/examples/global-remote-ai-software-engineering-jobs-usd-feed) |

---

## 🇯🇵 Japan Market Intelligence (9 Specialized Actors)

| Actor | Domain | Highlights | Store Page | 1-Click Live Example |
| :--- | :--- | :--- | :--- | :--- |
| **Yahoo! Shopping Japan** | Japan EC | Prices, JAN codes, seller rankings, points & reviews | [Actor](https://apify.com/jp-data/yahoo-shopping-japan-market-intelligence) | [Top Products & JAN Monitor](https://apify.com/jp-data/yahoo-shopping-japan-market-intelligence/examples/yahoo-shopping-japan-top-products-jan-monitor) |
| **Kakaku.com (価格.com)** | Price Comparison | Lowest JPY price, merchant count, specs & ratings | [Actor](https://apify.com/jp-data/kakaku-japan-price-intelligence) | [Electronics Lowest Price Monitor](https://apify.com/jp-data/kakaku-japan-price-intelligence/examples/kakaku-com-japan-electronics-lowest-price-monitor) |
| **PR TIMES Japan** | VC & B2B Leads | Funding rounds, product launches, corporate leads | [Actor](https://apify.com/jp-data/prtimes-japan-press-release-leads) | [AI & Startup Funding Monitor](https://apify.com/jp-data/prtimes-japan-press-release-leads/examples/pr-times-japan-ai-startup-funding-releases-monitor) |
| **ITreview Japan** | B2B SaaS | Verified software ratings, 4-axis scores, JPY tiers | [Actor](https://apify.com/jp-data/itreview-japan-b2b-saas-intelligence) | [Top B2B SaaS Ratings](https://apify.com/jp-data/itreview-japan-b2b-saas-intelligence/examples/itreview-japan-top-b2b-saas-ratings-pricing) |
| **Kabutan (株探)** | TSE Equities | Tokyo Stock Exchange quotes, earnings & news | [Actor](https://apify.com/jp-data/kabutan-japan-stock-earnings-intelligence) | [TSE Earnings & News Feed](https://apify.com/jp-data/kabutan-japan-stock-earnings-intelligence/examples/kabutan-tse-stocks-earnings-market-news-feed) |
| **Minkabu (みんかぶ)** | Equity Forecasts | AI target prices, analyst consensus & TSE ratings | [Actor](https://apify.com/jp-data/minkabu-japan-stock-targets-intelligence) | [Blue-Chip AI Targets Monitor](https://apify.com/jp-data/minkabu-japan-stock-targets-intelligence/examples/minkabu-japan-blue-chip-ai-target-prices-monitor) |
| **mybest Japan** | Product Testing | Lab-tested rankings with 100% Amazon ASIN & JAN | [Actor](https://apify.com/jp-data/mybest-japan-product-rankings-asin) | [Tested Rankings w/ ASIN & JAN](https://apify.com/jp-data/mybest-japan-product-rankings-asin/examples/mybest-japan-lab-tested-rankings-with-asin-jan) |
| **BOXIL SaaS Japan** | B2B Software | Category rankings, vendor info & review metrics | [Actor](https://apify.com/jp-data/boxil-japan-b2b-saas-directory) | [Top CRM & B2B Directory](https://apify.com/jp-data/boxil-japan-b2b-saas-directory/examples/boxil-saas-japan-top-crm-b2b-software-directory) |
| **Furusato Choice** | Hometown Tax | Top regional gift trends, municipalities & amounts | [Actor](https://apify.com/jp-data/furusato-choice-japan-tax-rankings) | [Top Hometown Tax Rankings](https://apify.com/jp-data/furusato-choice-japan-tax-rankings/examples/furusato-choice-japan-top-hometown-tax-gift-rankings) |

---

## ⚡ Connect Directly via Apify MCP Server (Claude Desktop / Cursor / Windsurf)

Add Apify's official MCP server with any `jp-data/*` Actor pre-loaded as an AI Agent tool:

```json
{
  "mcpServers": {
    "apify-jp-global-intel": {
      "command": "npx",
      "args": [
        "-y",
        "@apify/actors-mcp-server",
        "--actors",
        "jp-data/sec-edgar-filings-financials-intel,jp-data/clinicaltrials-pharma-pipeline-intel,jp-data/openfda-recalls-510k-intelligence,jp-data/prtimes-japan-press-release-leads,jp-data/kakaku-japan-price-intelligence"
      ],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_API_TOKEN"
      }
    }
  }
}
```

## 🐍 Python SDK Quickstart

```python
from apify_client import ApifyClient

client = ApifyClient("YOUR_APIFY_TOKEN")
run = client.actor("jp-data/sec-edgar-filings-financials-intel").call(
    run_input={"tickers": ["AAPL", "MSFT"], "formTypes": ["10-K", "8-K"], "maxItems": 20}
)
items = list(client.dataset(run["defaultDatasetId"]).iterate_items())
print(f"Fetched {len(items)} structured SEC filings.")
```

---

Maintained by **FURINKAZAN CO., LTD. (`風林火山株式会社`)** — Osaka, Japan.  
Explore our enterprise suites: [JP Craft Apps (Shopify Japan)](https://yuminagaoten925-arch.github.io/jp-craft-apps/) · [Fuurinkazan Labs (Atlassian Forge)](https://yuminagaoten925-arch.github.io/jp-craft-apps/atlassian-suite.html)
