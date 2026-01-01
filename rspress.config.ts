import * as path from "path";
import { defineConfig } from "rspress/config";

export default defineConfig({
  root: path.join(__dirname, "docs"),
  title: "SerpApi CSE Handbook",
  description: "Unofficial Survival Guide for Customer Success Engineers",
  themeConfig: {
    darkMode: false,
    socialLinks: [
      {
        icon: "github",
        mode: "link",
        content: "https://github.com/rokimiftah/serpapi-cse-handbook",
      },
      {
        icon: "linkedin",
        mode: "link",
        content: "https://www.linkedin.com/in/rokimiftah",
      },
    ],
    footer: {
      message: "Created by Roki Miftah Kamaludin - Aspiring Customer Success Engineer",
    },
    sidebar: {
      "/": [
        {
          text: "Introduction",
          link: "/",
        },
        {
          text: "Troubleshooting Cases",
          collapsible: true,
          items: [
            {
              text: "Case 1: Wrong Currency (Localization)",
              link: "/cases/localization",
            },
            {
              text: "Case 2: Missing Data (Pagination)",
              link: "/cases/pagination",
            },
            {
              text: "Case 3: Production Crash (Error Handling)",
              link: "/cases/error-handling",
            },
          ],
        },
        {
          text: "Communication Templates",
          collapsible: true,
          items: [
            {
              text: "Email Response",
              link: "/templates/email-response",
            },
            {
              text: "Sales Upsell",
              link: "/templates/sales-upsell",
            },
            {
              text: "Internal Bug Report",
              link: "/templates/bug-report",
            },
          ],
        },
        {
          text: "Educational Content",
          link: "/guide/localized-scraping",
        },
      ],
    },
  },
});
