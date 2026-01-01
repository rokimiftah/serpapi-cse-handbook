<div align="center">

# SerpApi CSE Handbook

> **Unofficial Survival Guide for Customer Success Engineers.**
> A repository demonstrating technical troubleshooting patterns, communication templates, and internal documentation standards for SerpApi integrations.

![Convex](https://img.shields.io/badge/Node.js-Integration-green?style=for-the-badge)
![Code Style](https://img.shields.io/badge/Code%20Style-ESM-yellow?style=for-the-badge)

</div>

## Context

I created this repository to demonstrate my readiness for the **Customer Success Engineer** role at SerpApi. Instead of just claiming I can code and communicate, I built this handbook to simulate how I would handle real-world user issues.

> **Technical Note:**
> This repository uses **ES Modules (ESM)** and **Top-Level Await**, leveraging the modern features of Node.js 14+ and the latest `serpapi` library.

It covers the "Big Three" pain points in API integration:

1.  **Localization:** Getting the right currency and region data.
2.  **Pagination:** Scaling from 10 results to 100+ results.
3.  **Reliability:** Handling errors and empty states gracefully.

---

## Troubleshooting Cases (The Technical Part)

### Case 1: The "Wrong Currency" Issue

**Scenario:** A user in Jakarta gets prices in USD because they rely on IP geolocation instead of explicit parameters.

- [View Broken Code](./cases/01-localization/broken.js) - _Common mistake: Missing `gl/hl` parameters._
- [View Fixed Solution](./cases/01-localization/solution.js) - _Fix: Added `gl: 'id'`, `hl: 'id'`, and switched to `Shopping Graph` engine._

### Case 2: The "Missing Data" Issue (Pagination)

**Scenario:** A user wants 50 results but their loop logic is flawed, fetching only the first page repeatedly.

- [View Broken Code](./cases/02-pagination/broken.js) - _Fetches only the first 10 results._
- [View Fixed Solution](./cases/02-pagination/solution.js) - _Fix: Implemented loop logic with dynamic `start` parameter offset._

### Case 3: The "Production Crash" Issue

**Scenario:** A user's application crashes (`TypeError`) whenever a search keyword returns zero results.

- [View Broken Code](./cases/03-error-handling/risky.js) - _Unsafe access to array indices._
- [View Fixed Solution](./cases/03-error-handling/robust.js) - _Fix: Added defensive checks (`if json.error`) and conditional rendering._

---

## Communication Templates (The Support Part)

### Mock Email Response

_Simulating how I explain technical fixes to non-technical customers._

- [View Email Template](./templates/email_response_local.md)

### Sales Upsell Example

_Identifying business opportunities within support tickets._

- [View Sales Template](./templates/sales_upsell.md)

### Mock Internal Bug Report

_Simulating how I escalate valid bugs to the Engineering Team._

- [View Bug Report Template](./templates/internal_bug_report.md)

---

## Educational Content

I believe the best support is proactive education. I wrote a guide on handling localization to help users avoid Case #1 entirely.

**[Read: Stop Getting US Results - How to Scrape Localized Google Shopping Data (Medium)](LINK_MEDIUM_ANDA_DISINI)**

---

## Author

**Roki Miftah Kamaludin**  
_Aspiring Customer Success Engineer_  
[https://www.linkedin.com/in/rokimiftah](https://www.linkedin.com/in/rokimiftah)
