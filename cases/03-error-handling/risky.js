import * as Dotenv from "dotenv";
import { getJson } from "serpapi";

Dotenv.config();

const params = {
  engine: "google",
  api_key: process.env.SERPAPI_KEY,
  q: "ksjdhfksjdfhk_random_string", // Keyword that returns NO results
};

console.log("Running risky search...");

const json = await getJson(params);

// RISKY CODE:
// Directly accessing array index [0] without checking if the array exists.
// If 'organic_results' is undefined, this line causes a CRASH (TypeError).
console.log("Top Result:", json.organic_results[0].title);

console.log("This line will never be reached because the app crashed above.");
