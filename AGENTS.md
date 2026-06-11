# AGENTS.md

## Current project notes

- Keep home, about, contact, and placeholder pages visually consistent with the shared centered page styles.
- Prefer shared classes from app/globals.css such as page-shell and page-card instead of page-specific styling when possible.
- Maintain the footer and navigation as global layout pieces.
- The Get started CTA should route to the coming-soon placeholder page.
- Whenever project behavior, content, routes, datasets, or conventions change, update this AGENTS.md file in the same pass.
- Keep the visible website interface in French.
- The program datasets are stored in separate files:
  - data/first-year-program.json and .csv for the original curriculum data
  - data/technologies-information-communication-program.json and .csv for the computer-science program
  - data/electronique-electrotechnique-automatique-program.json and .csv for the electronics/electrotechnics/automation program
  - data/systemes-embarques-internet-objets-program.json and .csv for the embedded systems and IoT speciality program

## Progress snapshot

- Unified the main content pages to use a centered page-shell + page-card structure.
- Added a placeholder route for the Get started CTA.
- Stored the curriculum data in separate structured JSON/CSV files for future use, without overwriting the original first-year dataset.
- Kept the updated mention-based program dataset in the dedicated technologies-information-communication files.
- Added the Science de l'Informatique / Génie Logiciel et Système d'Information dataset, including the shared tronc commun semesters and speciality semesters 3-6.
- Added the Systèmes Embarqués et Internet des Objets speciality dataset, including the shared first-year/tronc commun semesters and speciality semesters 3-6.
- Kept styling in app/globals.css for a single source of truth.
- Updated the departments page to list Informatique, Informatique industrielle, and Télécommunications with expandable speciality choices.
- Translated visible site copy, metadata, navigation, and footer content into French.
