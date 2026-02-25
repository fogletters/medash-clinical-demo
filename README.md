# MeDash Clinical Dashboard — Frontend Prototype

A React + Vite frontend prototype for the ERAS (Enhanced Recovery After Surgery)
colorectal pathway monitoring dashboard.

---

## Tech Stack

| Layer      | Technology                                    |
|------------|-----------------------------------------------|
| UI         | React 18                                      |
| Build tool | Vite 5                                        |
| Charts     | Recharts                                      |
| Icons      | Lucide React                                  |
| Styling    | CSS Modules (no CSS framework)                |
| Dev helper | Python 3 (`server.py` — wraps npm commands)   |

---

## Prerequisites

| Tool    | Version | Install                         |
|---------|---------|---------------------------------|
| Node.js | ≥ 18    | https://nodejs.org/             |
| npm     | ≥ 9     | Ships with Node.js              |
| Python  | ≥ 3.10  | https://www.python.org/         |

---

## Quick Start

```bash
# 1. Install dependencies
npm install
# or via Python helper:
python server.py install

# 2. Start the development server
npm run dev
# or via Python helper:
python server.py dev

# 3. Open in browser
#    http://localhost:5173
```

---

## Available Commands

### npm
```bash
npm run dev      # Dev server with hot-reload → http://localhost:5173
npm run build    # Production build           → dist/
npm run preview  # Preview the production build
```

### Python helper (`server.py`)
```bash
python server.py          # Show instructions
python server.py install  # npm install
python server.py dev      # npm run dev
python server.py build    # npm run build
python server.py preview  # npm run preview
```

---

## Project Structure

```
eras-dashboard/
├── index.html                  # Vite HTML entry point
├── vite.config.js              # Vite configuration
├── package.json                # npm dependencies
├── server.py                   # Python dev helper
│
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Root component + view routing
    ├── App.module.css
    ├── index.css               # Global styles & design tokens (CSS variables)
    │
    ├── data/
    │   └── mockData.js         # All mock data (replace with API calls)
    │
    ├── hooks/
    │   └── usePatient.js       # Patient selection state
    │
    ├── components/             # Shared/reusable components
    │   ├── Navbar.jsx          # Top navigation bar
    │   ├── Navbar.module.css
    │   ├── Card.jsx            # Generic card container
    │   ├── Card.module.css
    │   ├── StatusBadge.jsx     # Stable / Monitoring / Alert badge
    │   └── StatusBadge.module.css
    │
    └── pages/                  # One file per view
        ├── WardOverview.jsx    # Ward grid + patient list + quick detail panel
        ├── WardOverview.module.css
        ├── PatientDetail.jsx   # Full patient view with all charts
        ├── PatientDetail.module.css
        ├── ComplianceReport.jsx # Compliance issues table + CSV export
        └── ComplianceReport.module.css
```

---

## Views

### 1. Ward Overview (`/ward`)
- Patient list sidebar with search and status filter
- Date × POD grid showing patient chips colour-coded by status (green/amber/red)
- Click any chip to open a quick detail panel beneath the grid
- "Full Detail" button navigates to the Patient Detail view

### 2. Patient Detail (`/patient`)
- Patient demographics header
- POD tab selector (POD 0 → current POD)
- MEWS score, post-op complications, and "at a glance" snapshot
- Charts: Temperature, Heart Rate, O₂ Saturation, Respiratory Rate, Blood Pressure,
  CRP Trends, WCC Trends, Analgesia Ladder, Gut Recovery Trends
- Alerts panel per POD

### 3. Compliance Report (`/compliance`)
- Searchable table of missing data points per patient
- Export to CSV

---

## Connecting to a Backend

All mock data lives in `src/data/mockData.js`.
Replace each exported constant with a `fetch` call to your Python/FastAPI backend.

Example pattern for a component:

```jsx
// Before (mock)
import { VITALS_DATA } from '../data/mockData.js';

// After (real API)
const [vitals, setVitals] = useState([]);
useEffect(() => {
  fetch(`/api/patients/${patientId}/vitals`)
    .then(r => r.json())
    .then(setVitals);
}, [patientId]);
```

---

## Design System

All colours and spacing are defined as CSS custom properties in `src/index.css`.
Edit the `:root` block to change the theme without touching component files.

Key tokens:
- `--bg-base`, `--bg-surface`, `--bg-card` — background layers
- `--accent` — primary highlight colour (default: sky blue `#38bdf8`)
- `--green`, `--amber`, `--red` — status colours
- `--font-sans`, `--font-mono` — typography
