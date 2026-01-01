import * as Dotenv from "dotenv";
import { getJson } from "serpapi";

Dotenv.config();

const maxPages = 3;
const resultsPerPage = 10;

console.log(`Starting pagination fetch for ${maxPages} pages...`);

for (let i = 0; i < maxPages; i++) {
  const currentOffset = i * resultsPerPage; // Offset: 0, 10, 20...

  try {
    console.log(`Requesting Page ${i + 1} (offset: ${currentOffset})...`);

    // Serial fetching using await inside the loop
    const json = await getJson({
      engine: "google",
      api_key: process.env.SERPAPI_KEY,
      q: "Barista Job",
      location: "Bali",
      start: currentOffset,
    });

    const count = json.organic_results?.length || 0;
    console.log(`Page ${i + 1}: Retrieved ${count} jobs.`);

    // Optimization: Stop if no results are returned to save credits
    if (count === 0) {
      console.log("No more results. Stopping loop.");
      break;
    }
  } catch (error) {
    console.error(`Failed to fetch page ${i + 1}:`, error.message);
    break;
  }
}

console.log("Pagination complete.");
