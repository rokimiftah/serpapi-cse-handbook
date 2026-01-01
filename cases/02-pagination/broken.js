import * as Dotenv from "dotenv";
import { getJson } from "serpapi";

Dotenv.config();

console.log("Starting job search...");

// BROKEN LOGIC:
// This script only fetches the default first page (10 results).
// It misses the 'start' parameter and the loop structure needed for pagination.
const json = await getJson({
  engine: "google",
  api_key: process.env.SERPAPI_KEY,
  q: "Barista Job",
  location: "Bali",
});

const count = json.organic_results?.length || 0;
console.log(`Done. Found ${count} jobs.`);
console.log("Where are the rest of the jobs? (Missing pagination logic)");
