# Bali Trans — Language and Currency Architecture

## Product rules

- Supported public languages for the current release: Bahasa Indonesia (`id`) and English (`en`) only.
- Language selection controls the display currency:
  - `id` => Indonesian Rupiah (`IDR`)
  - `en` => US Dollar (`USD`)
- Do not infer language or currency from IP address, GPS, nationality, or browser locale.
- A visitor who chooses English sees USD even when they are in Indonesia. A visitor who chooses Indonesian sees IDR even when overseas.
- Language preference is persisted in the browser. Switching language must keep the visitor on the same route and preserve in-progress form selections where possible.

## Price integrity

- Every product, vehicle, tour, add-on, and booking amount has one source-of-truth price in IDR.
- USD is a display conversion only. Never replace or mutate the IDR source amount.
- The frontend currency engine reads an IDR-per-USD rate from the public exchange-rate feed and caches it for up to 12 hours. It uses the existing fallback rate when the feed is unavailable.
- USD is formatted with two decimal places. IDR is formatted without fractional digits.
- When a booking backend is introduced, save the IDR amount, the exchange rate used, the displayed USD amount, and the currency/language selection as an immutable booking snapshot. A later rate update must not alter an existing booking.

## Frontend implementation

- `assets/js/locale.js`: language dictionary and DOM localization for standalone pages.
- `assets/js/interactions.js`: SPA language selection, route-preserving re-render, and dynamic copy localization.
- `assets/js/currency-engine.js`: shared IDR-to-USD display conversion, rate cache, formatter, and update event.
- `assets/js/data.js`: source package prices remain IDR; legacy currency formatters are compatibility fallbacks.
- `assets/js/global-shell.js`: loads the shared currency engine for standalone pages.
- `index.html`: loads the currency engine after the package data and before the SPA interaction layer.

## Content and SEO requirements for the next localization phase

- Interface copy may use a maintained dictionary, but editorial and commercial content must have human-reviewed Indonesian and English versions. Do not use live machine translation as the final published copy.
- Keep titles, descriptions, image alt text, form errors, booking messages, structured data, and navigation labels localized consistently.
- Each language version should eventually have a stable, crawlable URL and reciprocal `hreflang` annotations. Do not claim the URL/SEO localization phase is complete until every public page has a matching localized page and canonical metadata.
- Never translate brand names, product identifiers, booking references, or user-entered values.
- Keep currency preference coupled to language for the current Bali Trans policy; do not add a separate currency selector unless the product owner changes this rule.

## Validation checklist

- Default language is Indonesian on a clean browser.
- English selection persists across navigation and reload.
- Language switching does not return the visitor to the homepage or erase booking selections.
- Indonesian always shows IDR; English always shows USD.
- All price calculations continue to use IDR internally.
- Rate refresh updates visible USD prices without changing IDR source prices.
- If the rate feed fails, the site remains usable with the cached or fallback rate.
- Test the SPA, standalone service pages, booking forms, checkout, blog pages, desktop, and mobile before calling localization complete.
