import * as Dotenv from "dotenv";
import { getJson } from "serpapi";

Dotenv.config();

console.log("Fetching prices for Iphone 15 in Jakarta...");

// BROKEN LOGIC:
// Relying solely on 'location' string often returns USD currency
// because the Google server IP might be in the US.
const json = await getJson({
  engine: "google_shopping",
  api_key: process.env.SERPAPI_KEY,
  q: "Iphone 15",
  location: "Jakarta", // Missing 'gl' and 'hl'
});

try {
  const item = json.shopping_results[0];
  console.log(`Result: ${item.title}`);
  console.log(`Price: ${item.price}`); // Likely shows USD (e.g., "$799") instead of IDR
} catch (error) {
  console.log("No results found.");
}
