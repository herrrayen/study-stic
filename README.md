# study-stic

A Next.js web application for exploring academic programs and curricula at Institut Supérieur des technologies de l'Information et de la Communication (ISTIC).

## Table of Contents

- [About](#about)
- [Features](#features)
- [Getting Started](#getting_started)
- [Project Structure](#project_structure)
- [Data Format](#data_format)

## About <a name = "about"></a>

Study-stic is a curriculum browsing and academic program discovery platform built with Next.js. It provides structured access to program information, course details, and educational pathways. The application features a clean, centered layout with consistent navigation and supports multiple program datasets in both JSON and CSV formats.

## Features <a name = "features"></a>

- **Multi-page Layout**: Home, About, Contact, and program placeholder pages
- **Consistent Design**: Shared CSS classes (`page-shell`, `page-card`) for visual consistency
- **Global Navigation**: Fixed navbar and footer across all pages
- **Structured Data**: Programs stored in JSON and CSV formats for easy integration
- **Responsive Design**: Mobile-friendly layout using modern CSS

## Getting Started <a name = "getting_started"></a>

### Prerequisites

- Node.js (v18 or higher)
- pnpm (or npm/yarn)

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd study-stic
```

2. Install dependencies:

```bash
pnpm install
```

3. Run the development server:

```bash
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure <a name = "project_structure"></a>

```
study-stic/
├── app/
│   ├── layout.tsx          # Root layout with navbar and footer
│   ├── page.tsx            # Home page
│   ├── about/page.tsx      # About page
│   ├── contact/page.tsx    # Contact page
│   ├── exams/page.tsx      # Placeholder pages
│   ├── courses/page.tsx
│   ├── departments/page.tsx
│   ├── contribute/page.tsx
│   ├── get-started/page.tsx
│   └── globals.css         # Global styles (nav, footer, shared classes)
├── components/
│   ├── navbar.tsx          # Navigation component
│   ├── footer.tsx          # Footer component
│   ├── home.tsx            # Home page content
│   └── page-template.tsx   # Reusable placeholder page template
├── data/
│   ├── first-year-program.json      # Original curriculum data
│   ├── first-year-program.csv
│   ├── technologies-information-communication-program.json  # Computer Science program
│   ├── technologies-information-communication-program.csv
│   ├── electronique-electrotechnique-automatique-program.json  # Electronics/Automation program
│   └── electronique-electrotechnique-automatique-program.csv
├── public/                 # Static assets
└── package.json
```

## Data Format <a name = "data_format"></a>

Program data is stored in both JSON and CSV formats in the `data/` directory. Each program includes:

```json
{
  "institution": "Institut Supérieur des technologies de l'Information et de la Communication",
  "degreeType": "Licence",
  "domain": "Sciences Exactes et Technologies",
  "mention": "Science de l'Informatique \"Computer Science\"",
  "specialty": "Tronc commun / Génie Logiciel et Système d'Information",
  "notes": [
    "Cr: Crédit",
    "Coef: Coefficient",
    "Nat: Nature",
    "Rg: Régime d'examen"
  ],
  "source": "dataset description"
}
```
