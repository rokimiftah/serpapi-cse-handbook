import * as Dotenv from "dotenv";
import { getJson } from "serpapi";

Dotenv.config();

const params = {
  engine: "google",
  api_key: process.env.SERPAPI_KEY,
  q: "ksjdhfksjdfhk_random_string", // Intentional nonsense keyword
};

console.log("Running robust search test...");

try {
  const json = await getJson(params);

  // Validation Level 1: Check for API errors (e.g., Invalid Key, Rate Limit)
  if (json.error) {
    throw new Error(`API Returned Error: ${json.error}`);
  }

  // Validation Level 2: Check if organic data actually exists
  if (json.organic_results && json.organic_results.length > 0) {
    console.log("Top Result:", json.organic_results[0].title);
  } else {
    // Graceful handling of "Empty State" (200 OK but no results)
    console.log("Info: Request successful (200 OK), but Google found no results.");
    console.log("Suggestion: Check for typos in the keyword or location.");
  }
} catch (error) {
  // Validation Level 3: Handle Network Errors or Script Crashes
  console.error("CRITICAL ERROR:", error.message);
  console.log("Action: Logged error and escalating to dev team...");
}
