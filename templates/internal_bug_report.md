# Internal Bug Report

**Status:** Open
**Priority:** High (Affects Production Data)
**Date:** 2026-01-02
**Reported By:** [Your Name]

---

## 1. Issue Summary

**Title:** Google Shopping API returns `500 Internal Server Error` when searching for specific EAN-13 codes.

**Description:**
A customer reported that searching for a specific product by its EAN code causes the API to crash with a 500 error instead of returning a 404 or empty result set. This happens consistently on the `Shopping Graph` engine.

---

## 2. Technical Details

- **Engine:** `Shopping Graph`
- **Parameters:** `q`, `gl`, `hl`
- **Affected User ID:** `usr_12345` (Mock ID)
- **Search ID (Metadata):** `65a1b2c3d4e5f6g7h8`

---

## 3. Steps to Reproduce

_Note: I have verified this using the provided script in `/cases/03-error-handling/reproduce_bug.js`_

1.  Make a GET request to SerpApi with the following parameters:
    ```json
    {
      "engine": "google_shopping",
      "q": "EAN:8992345678901",
      "gl": "id",
      "hl": "id"
    }
    ```
2.  Observe the HTTP Response Status Code.

**Expected Behavior:**
API should return `200 OK` with an empty `shopping_results` array, OR a `404 Not Found`.

**Actual Behavior:**
API returns `500 Internal Server Error`.

---

## 4. Error Logs / Output

Response body received:

```json
{
  "error": "SerpApi::Search::InternalServerError",
  "status": 500,
  "search_metadata": {
    "id": "65a1b2c3d4e5f6g7h8",
    "status": "Error",
    "created_at": "2026-01-02 10:00:00 UTC"
  }
}
```

## 5. Impact Analysis

Customer Impact: Moderate. The customer's application crashes because they do not handle 500 errors gracefully.

Workaround Provided: Advised customer to wrap the request in a try-catch block and treat 500 errors as "No Results" temporarily.

## 6. Suggested Fix (Optional)

It seems the parser fails when Google returns a specific "No results found" HTML layout for EAN searches. We might need to update the CSS selector for the empty state detection in the GoogleShopping parser.
