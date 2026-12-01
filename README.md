# Stock history demo

A browser demo for searching and comparing fictional companies. All names, prices, percentage changes and price histories are invented and are not market data. The values do not update.

## Background

The original project retrieved company profiles and historical prices from a stock-exchange API used by a full-stack course. During a review in December 2026, that service returned HTTP 503 and browser requests also encountered a CORS error. To keep the project usable as a portfolio demo, its API calls were replaced with local fictional data. The demo does not retrieve or update real stock prices.

## Screenshots

Search:

![Search results for a fictional company](screenshots/search.png)

Company profile and sample history:

![Fictional company profile and price history](screenshots/company.png)

Comparison:

![Comparison of fictional companies](screenshots/compare.png)

## Run

Open `index.html` in a browser. No registration, API key, server, build step or internet connection is required. Search by company name or ticker, select companies with Compare, then open the comparison page. Click a selected ticker to remove it. Select a company name to see its profile and sample price graph.

The comparison selection, comparison limit and theme are stored in the browser's local storage. Browser storage for a local file and for a web server may be separate.

## Files

- `demo-data.js` contains the fictional sample data.
- `index.html`, `company.html`, `compare.html` and their scripts implement the search, company and comparison pages.
- `style*.css` contains the page styles.

The project is a portfolio demonstration and is not intended for investment decisions.
