#!/usr/bin/env node
/**
 * Minimal zero-dependency MCP stdio server for jp-data/* Apify Store Actors.
 * - Responds to MCP initialize, ping, tools/list, and tools/call (JSON-RPC 2.0 over stdio).
 * - Requires APIFY_TOKEN environment variable at call time to execute live actor runs.
 * - Maintained by FURINKAZAN CO., LTD. (Osaka, Japan).
 */

import readline from "node:readline";

const PROTOCOL_VERSION = "2024-11-05";

const ACTORS = [
  {
    name: "sec_edgar_filings",
    actorId: "jp-data~sec-edgar-filings-financials-intel",
    description: "Fetch US SEC EDGAR 10-K, 10-Q, 8-K, Form 4 & XBRL filings directly from official SEC APIs (zero proxy).",
    inputSchema: {
      type: "object",
      properties: {
        tickers: { type: "array", items: { type: "string" }, description: "US stock tickers, e.g. [\"AAPL\", \"MSFT\"]" },
        formTypes: { type: "array", items: { type: "string" }, description: "SEC form types, e.g. [\"10-K\", \"8-K\"]" },
        maxItems: { type: "integer", description: "Max filings to return", default: 20 }
      }
    }
  },
  {
    name: "clinicaltrials_pipeline",
    actorId: "jp-data~clinicaltrials-pharma-pipeline-intel",
    description: "Query ClinicalTrials.gov v2 Phase 1-4 studies, sponsors, endpoints, and NCT IDs (zero proxy).",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Condition, sponsor, or drug keyword" },
        maxItems: { type: "integer", default: 20 }
      }
    }
  },
  {
    name: "openfda_recalls_510k",
    actorId: "jp-data~openfda-recalls-510k-intelligence",
    description: "Fetch openFDA drug, medical device, and food recalls (Class I/II/III) plus 510(k) clearances.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Company, drug, or device keyword" },
        maxItems: { type: "integer", default: 20 }
      }
    }
  },
  {
    name: "huggingface_ai_radar",
    actorId: "jp-data~huggingface-trending-ai-radar",
    description: "Track trending Hugging Face models, daily arXiv papers, and popular datasets.",
    inputSchema: {
      type: "object",
      properties: {
        maxItems: { type: "integer", default: 25 }
      }
    }
  },
  {
    name: "global_remote_tech_jobs",
    actorId: "jp-data~global-remote-tech-ai-jobs-api",
    description: "Aggregate remote AI and software engineering jobs with USD salaries (RemoteOK + Remotive).",
    inputSchema: {
      type: "object",
      properties: {
        keywords: { type: "array", items: { type: "string" }, description: "Filter keywords" },
        maxItems: { type: "integer", default: 25 }
      }
    }
  },
  {
    name: "yahoo_shopping_japan",
    actorId: "jp-data~yahoo-shopping-japan-market-intelligence",
    description: "Extract Yahoo! Shopping Japan product prices, JAN codes, seller rankings, points, and reviews.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Japanese search keyword" },
        maxItems: { type: "integer", default: 20 }
      }
    }
  },
  {
    name: "kakaku_japan_prices",
    actorId: "jp-data~kakaku-japan-price-intelligence",
    description: "Compare Kakaku.com lowest JPY prices, merchant counts, specs, and ratings.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Search keyword or category" },
        maxItems: { type: "integer", default: 20 }
      }
    }
  },
  {
    name: "prtimes_japan_leads",
    actorId: "jp-data~prtimes-japan-press-release-leads",
    description: "Scrape PR TIMES Japan funding rounds, product launches, and B2B corporate press releases.",
    inputSchema: {
      type: "object",
      properties: {
        keyword: { type: "string", description: "Keyword, e.g. AI or 資金調達" },
        maxItems: { type: "integer", default: 20 }
      }
    }
  },
  {
    name: "itreview_japan_saas",
    actorId: "jp-data~itreview-japan-b2b-saas-intelligence",
    description: "Extract ITreview Japan B2B SaaS vendor info, ratings, 4-axis scores, and JPY pricing tiers.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Software category or product keyword" },
        maxItems: { type: "integer", default: 20 }
      }
    }
  },
  {
    name: "kabutan_japan_stocks",
    actorId: "jp-data~kabutan-japan-stock-earnings-intelligence",
    description: "Fetch Kabutan Tokyo Stock Exchange quotes, earnings flashes, and market news.",
    inputSchema: {
      type: "object",
      properties: {
        codes: { type: "array", items: { type: "string" }, description: "TSE stock codes" },
        maxItems: { type: "integer", default: 20 }
      }
    }
  },
  {
    name: "minkabu_japan_targets",
    actorId: "jp-data~minkabu-japan-stock-targets-intelligence",
    description: "Fetch Minkabu AI target prices, analyst consensus, and ratings for Japanese equities.",
    inputSchema: {
      type: "object",
      properties: {
        codes: { type: "array", items: { type: "string" }, description: "TSE stock codes" },
        maxItems: { type: "integer", default: 20 }
      }
    }
  },
  {
    name: "mybest_japan_rankings",
    actorId: "jp-data~mybest-japan-product-rankings-asin",
    description: "Extract mybest Japan lab-tested product rankings with Amazon ASIN and JAN codes.",
    inputSchema: {
      type: "object",
      properties: {
        url: { type: "string", description: "mybest ranking article URL" },
        maxItems: { type: "integer", default: 25 }
      }
    }
  },
  {
    name: "boxil_japan_saas",
    actorId: "jp-data~boxil-japan-b2b-saas-directory",
    description: "Extract BOXIL SaaS Japan B2B software category rankings and review summaries.",
    inputSchema: {
      type: "object",
      properties: {
        category: { type: "string", description: "SaaS category slug or URL" },
        maxItems: { type: "integer", default: 20 }
      }
    }
  },
  {
    name: "furusato_choice_rankings",
    actorId: "jp-data~furusato-choice-japan-tax-rankings",
    description: "Track Furusato Choice Japan hometown tax gift rankings, municipalities, and donation tiers.",
    inputSchema: {
      type: "object",
      properties: {
        maxItems: { type: "integer", default: 30 }
      }
    }
  }
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

function sendResult(id, result) {
  send({ jsonrpc: "2.0", id, result });
}

function sendError(id, code, message) {
  send({ jsonrpc: "2.0", id, error: { code, message } });
}

async function callApifyActor(actorId, args) {
  const token = process.env.APIFY_TOKEN;
  if (!token) {
    return {
      isError: true,
      content: [
        {
          type: "text",
          text: `APIFY_TOKEN is not set. Set APIFY_TOKEN to run https://apify.com/${actorId.replace("~", "/")} via the Apify API.`
        }
      ]
    };
  }

  const url = `https://api.apify.com/v2/acts/${actorId}/run-sync-get-dataset-items?token=${encodeURIComponent(token)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(args ?? {})
  });

  if (!res.ok) {
    const errText = await res.text();
    return {
      isError: true,
      content: [{ type: "text", text: `Apify API error ${res.status}: ${errText.slice(0, 500)}` }]
    };
  }

  const data = await res.json();
  return {
    content: [{ type: "text", text: JSON.stringify(data, null, 2) }]
  };
}

async function handleMessage(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let msg;
  try {
    msg = JSON.parse(trimmed);
  } catch {
    return;
  }

  const { id, method, params } = msg;

  // Ignore notifications with no id
  if (method === "notifications/initialized" || method === "notifications/cancelled") {
    return;
  }

  if (method === "initialize") {
    sendResult(id, {
      protocolVersion: params?.protocolVersion || PROTOCOL_VERSION,
      capabilities: {
        tools: {}
      },
      serverInfo: {
        name: "japan-global-mcp-data-apis",
        version: "1.0.0"
      }
    });
    return;
  }

  if (method === "ping") {
    sendResult(id, {});
    return;
  }

  if (method === "tools/list") {
    sendResult(id, {
      tools: ACTORS.map(({ name, description, inputSchema }) => ({
        name,
        description,
        inputSchema
      }))
    });
    return;
  }

  if (method === "tools/call") {
    const tool = ACTORS.find((a) => a.name === params?.name);
    if (!tool) {
      sendError(id, -32602, `Unknown tool: ${params?.name}`);
      return;
    }
    try {
      const result = await callApifyActor(tool.actorId, params?.arguments);
      sendResult(id, result);
    } catch (err) {
      sendResult(id, {
        isError: true,
        content: [{ type: "text", text: `Execution failed: ${err?.message || String(err)}` }]
      });
    }
    return;
  }

  if (id !== undefined && id !== null) {
    sendError(id, -32601, `Method not found: ${method}`);
  }
}

const rl = readline.createInterface({ input: process.stdin, terminal: false });
rl.on("line", (line) => {
  handleMessage(line);
});
