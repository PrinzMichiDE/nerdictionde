#!/usr/bin/env node
/**
 * Bundle Size Budget Check
 * Fails CI if any bundle exceeds defined thresholds
 */

import fs from "fs";
import path from "path";

const BUDGETS = {
  // Main app bundles (gzipped, in KB) - only for initial load chunks
  "main": 150,        // Main JS bundle
  "framework": 80,    // Next.js framework bundle
  "polyfills": 10,    // Polyfills
  "webpack": 5,       // Webpack runtime
  // Per-page budgets (gzipped, in KB) - for page-specific chunks
  "pages": {
    "/": 60,
    "/reviews/[slug]": 80,
    "/suche": 70,
    "/tools": 70,
    "/admin": 100,
  },
  // Total JS budget for initial load (gzipped, in KB)
  // This includes: main, framework, polyfills, webpack, app/layout, and main page chunks
  "totalInitialJS": 350,
  // CSS budget (gzipped, in KB)
  "totalCSS": 50,
};

function extractChartData(html) {
  const startMarker = "window.chartData = ";
  const startIndex = html.indexOf(startMarker);
  if (startIndex === -1) return null;

  let bracketCount = 0;
  let inString = false;
  let stringChar = "";
  let escaped = false;
  let start = startIndex + startMarker.length;

  for (let i = start; i < html.length; i++) {
    const char = html[i];
    
    if (escaped) {
      escaped = false;
      continue;
    }
    
    if (char === "\\") {
      escaped = true;
      continue;
    }
    
    if (inString) {
      if (char === stringChar) {
        inString = false;
      }
      continue;
    }
    
    if (char === '"' || char === "'") {
      inString = true;
      stringChar = char;
      continue;
    }
    
    if (char === "[") {
      bracketCount++;
    } else if (char === "]") {
      bracketCount--;
      if (bracketCount === 0) {
        return html.substring(start, i + 1);
      }
    }
  }
  
  return null;
}

function extractEntrypoints(html) {
  const startMarker = "window.entrypoints = ";
  const startIndex = html.indexOf(startMarker);
  if (startIndex === -1) return [];

  let bracketCount = 0;
  let inString = false;
  let stringChar = "";
  let escaped = false;
  let start = startIndex + startMarker.length;

  for (let i = start; i < html.length; i++) {
    const char = html[i];
    
    if (escaped) {
      escaped = false;
      continue;
    }
    
    if (char === "\\") {
      escaped = true;
      continue;
    }
    
    if (inString) {
      if (char === stringChar) {
        inString = false;
      }
      continue;
    }
    
    if (char === '"' || char === "'") {
      inString = true;
      stringChar = char;
      continue;
    }
    
    if (char === "[") {
      bracketCount++;
    } else if (char === "]") {
      bracketCount--;
      if (bracketCount === 0) {
        const json = html.substring(start, i + 1);
        try {
          return JSON.parse(json);
        } catch {
          return [];
        }
      }
    }
  }
  
  return [];
}

function checkBudgets() {
  const analyzeDir = path.join(process.cwd(), ".next", "analyze");
  
  if (!fs.existsSync(analyzeDir)) {
    console.log("⚠️  Bundle analysis directory not found. Run with ANALYZE=true npm run build first.");
    return true;
  }

  const clientReport = path.join(analyzeDir, "client.html");
  if (!fs.existsSync(clientReport)) {
    console.log("⚠️  Client bundle report not found.");
    return true;
  }

  const html = fs.readFileSync(clientReport, "utf-8");
  
  const chartDataJson = extractChartData(html);
  if (!chartDataJson) {
    console.log("⚠️  Could not extract window.chartData from client.html");
    return true;
  }

  let chartData;
  try {
    chartData = JSON.parse(chartDataJson);
  } catch (e) {
    console.log("⚠️  Failed to parse window.chartData:", e.message);
    return true;
  }

  // Get entrypoints to identify initial load chunks
  extractEntrypoints(html);
  
  let hasErrors = false;
  let totalInitialJS = 0;
  let totalCSS = 0;
  
  console.log("\n📦 Bundle Size Analysis\n");
  console.log("┌─────────────────────────────────────────────────────────────┐");
  console.log("│ Bundle                          │ Size (KB) │ Budget │ Status │");
  console.log("├─────────────────────────────────────────────────────────────┤");

  for (const chunk of chartData) {
    if (!chunk.isAsset || !chunk.label) continue;
    
    const label = chunk.label;
    const sizeKB = chunk.gzipSize / 1024; // gzipSize is in bytes
    
    if (label.endsWith(".js")) {
      // Determine if this is an initial load chunk
      const isApiRoute = label.includes("/api/");
      const isMainChunk = label.startsWith("static/chunks/main") || 
                          label.startsWith("static/chunks/framework") ||
                          label.startsWith("static/chunks/polyfills") ||
                          label.startsWith("static/chunks/webpack") ||
                          label.startsWith("static/chunks/app/layout");
      
      // Page chunks that are initial for their entrypoint
      const isPageChunk = label.startsWith("static/chunks/app/") && 
                          label.includes("/page") && 
                          !label.includes("/loading") &&
                          !label.includes("/error") &&
                          !isApiRoute;
      
      const isInitialLoad = isMainChunk || isPageChunk;
      
      // Determine budget
      let budget = BUDGETS.main;
      let name = label.replace(".js", "");
      
      if (label.includes("framework")) budget = BUDGETS.framework;
      else if (label.includes("polyfills")) budget = BUDGETS.polyfills;
      else if (label.includes("webpack")) budget = BUDGETS.webpack;
      else if (label.startsWith("static/chunks/app/")) {
        const pagePath = label
          .replace("static/chunks/app/", "")
          .replace("/page", "")
          .replace(".js", "");
        budget = BUDGETS.pages[pagePath] || BUDGETS.main;
      }
      
      const status = sizeKB <= budget ? "✅" : "❌";
      if (sizeKB > budget) hasErrors = true;
      
      // Count toward initial load total
      if (isInitialLoad) {
        totalInitialJS += sizeKB;
      }
      
      // Only show initial load chunks and large chunks in the table
      const displayName = name.length > 32 ? name.substring(0, 29) + "..." : name;
      const isLarge = sizeKB > 10;
      if (isInitialLoad || isLarge) {
        console.log(`│ ${displayName.padEnd(32)} │ ${sizeKB.toFixed(1).padStart(7)} │ ${budget.toString().padStart(6)} │ ${status} ${isInitialLoad ? "🔑" : ""} │`);
      }
    } else if (label.endsWith(".css")) {
      totalCSS += sizeKB;
      const displayName = label.length > 32 ? label.substring(0, 29) + "..." : label;
      console.log(`│ ${displayName.padEnd(32)} │ ${sizeKB.toFixed(1).padStart(7)} │ (CSS)  │ ℹ️  │`);
    }
  }

  console.log("├─────────────────────────────────────────────────────────────┤");
  console.log(`│ ${"Total Initial JS".padEnd(32)} │ ${totalInitialJS.toFixed(1).padStart(7)} │ ${BUDGETS.totalInitialJS.toString().padStart(6)} │ ${totalInitialJS <= BUDGETS.totalInitialJS ? "✅" : "❌"} │`);
  console.log(`│ ${"Total CSS".padEnd(32)} │ ${totalCSS.toFixed(1).padStart(7)} │ ${BUDGETS.totalCSS.toString().padStart(6)} │ ${totalCSS <= BUDGETS.totalCSS ? "✅" : "❌"} │`);
  console.log("└─────────────────────────────────────────────────────────────┘\n");

  if (totalInitialJS > BUDGETS.totalInitialJS) {
    console.log(`❌ Total Initial JS (${totalInitialJS.toFixed(1)} KB) exceeds budget (${BUDGETS.totalInitialJS} KB)`);
    hasErrors = true;
  }
  if (totalCSS > BUDGETS.totalCSS) {
    console.log(`❌ Total CSS (${totalCSS.toFixed(1)} KB) exceeds budget (${BUDGETS.totalCSS} KB)`);
    hasErrors = true;
  }

  if (!hasErrors) {
    console.log("✅ All bundle sizes within budget!\n");
  }

  return !hasErrors;
}

const passed = checkBudgets();
process.exit(passed ? 0 : 1);