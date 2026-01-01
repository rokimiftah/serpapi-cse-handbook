**Title:** Stop Getting US Results: How to Scrape Localized Google Shopping Data with Node.js  
**Subtitle:** A guide to handling geolocation (`gl`) and language (`hl`) parameters correctly using the modern `serpapi` library.

---

If you have ever tried to scrape Google Shopping results for a specific country—say, looking for coffee machine prices in Jakarta, Indonesia—you might have encountered a frustrating problem.

Even though your script runs perfectly, the results often come back in **USD**, showing products from Walmart or Target instead of local marketplaces like Tokopedia or Shopee.

Why does this happen?

By default, Google serves results based on the IP address of the requester. If your server (or your proxy's exit node) is located in the US, Google will show you American results.

In this guide, I will show you how to fetch **strictly localized** shopping data using **Node.js** and the modern **SerpApi** library, avoiding the common pitfalls that cause scripts to break.

### The Common Mistake: "It works on my machine"

A common mistake developers make is relying solely on the `location` string.

```javascript
// The Wrong Way
const params = {
  q: "Coffee Maker",
  location: "Jakarta", // Often insufficient!
};
```

While the `location` parameter is important, it is not always enough to force Google to switch the currency and language context entirely. You might get Jakarta location data, but still see prices in English or mixed currencies.

### The Solution: The Holy Trinity of Parameters

To get accurate data, you need to be explicit. You must tell the API exactly **where** you are and **what language** you speak.

You need three key parameters:

1. `location`: The physical location (e.g., "Jakarta, Indonesia").
2. `gl`: The **Country Code** (e.g., `id` for Indonesia). This dictates the region for search interest.
3. `hl`: The **Language Code** (e.g., `id` for Bahasa Indonesia). This ensures the UI text and currency formatting align with the local user.

Here is a robust script that fetches prices specifically for the Indonesian market.

```javascript
import * as Dotenv from "dotenv";
import { getJson } from "serpapi";

Dotenv.config();

// Pro Tip: Use the 'google_shopping' engine for structured data
const params = {
  engine: "google_shopping",
  api_key: process.env.SERPAPI_KEY,
  q: "Mesin Kopi",
  location: "Jakarta, Indonesia",
  google_domain: "google.co.id", // Use the local Google domain
  gl: "id", // Country: Indonesia
  hl: "id", // Language: Indonesian
};

console.log("Fetching localized prices...");

try {
  const json = await getJson(params);

  // Defensive check: Ensure results actually exist
  if (json.shopping_results && json.shopping_results.length > 0) {
    json.shopping_results.forEach((item) => {
      console.log(`${item.title} - ${item.price}`);
      // Result: "Mesin Kopi Espresso - Rp 1.500.000"
    });
  } else {
    console.log("No shopping results found.");
  }
} catch (error) {
  console.error("API Error:", error.message);
}
```

### Why Use `Shopping Graph` instead of `google`?

You might notice I set the engine parameter to `"google_shopping"`.

If you use the standard `"google"` engine, you get the main search page. While this page _contains_ shopping ads, parsing them is harder. The **Google Shopping API** returns clean, structured JSON specifically designed for product data—including condition (new/used), seller ID, and detailed pricing.

### Conclusion

Scraping is all about precision. By combining the correct `gl` and `hl` parameters, you ensure that your application receives data that is actually relevant to your users' location.

**Want to see more troubleshooting patterns?**  
I built a complete handbook for handling Pagination, Error Handling, and Localization issues using modern Node.js practices.  
**Check out my SerpApi CSE Handbook on GitHub: [SerpApi CSE Handbook](https://github.com/rokimiftah/serpapi-cse-handbook)**

---
