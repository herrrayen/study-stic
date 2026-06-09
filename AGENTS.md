# AGENTS.md

## Current project notes

- Keep home, about, contact, and placeholder pages visually consistent with the shared centered page styles.
- Prefer shared classes from app/globals.css such as page-shell and page-card instead of page-specific styling when possible.
- Maintain the footer and navigation as global layout pieces.
- The Get started CTA should route to the coming-soon placeholder page.
- The program dataset is stored in separate files: data/first-year-program.json and data/first-year-program.csv for the original curriculum data, and data/technologies-information-communication-program.json plus data/technologies-information-communication-program.csv for the updated mention-based computer-science program data.

## Progress snapshot

- Unified the main content pages to use a centered page-shell + page-card structure.
- Added a placeholder route for the Get started CTA.
- Stored the curriculum data in separate structured JSON/CSV files for future use, without overwriting the original first-year dataset.
- Kept the updated mention-based program dataset in the dedicated technologies-information-communication files.
- Kept styling in app/globals.css for a single source of truth.
