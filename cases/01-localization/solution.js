import * as Dotenv from "dotenv";
import { getJson } from "serpapi";

Dotenv.config();

// Technical Note: Using Top-level await (Node.js 14+)
try {
  console.log("Fetching localized prices for Indonesia...");

  const json = await getJson({
    engine: "google_shopping",
    api_key: process.env.SERPAPI_KEY,
    q: "Iphone 15",
    location: "Jakarta, Indonesia",
    gl: "id", // Parameter: Country (Indonesia)
    hl: "id", // Parameter: Language (Indonesian)
  });

  if (json.shopping_results) {
    const item = json.shopping_results[0];
    console.log(`Found: ${item.title}`);
    console.log(`Price: ${item.price}`); // Should be in IDR (Rp)
  } else {
    console.log("No shopping results found.");
  }
} catch (error) {
  console.error("API Error:", error.message);
}
