# CampusBatch
### AI-Powered Hyperlocal Hostel Food Ordering and Group Cart Consolidation Platform

CampusBatch is a campus-focused food-ordering prototype designed to help college students coordinate food orders through shared hostel batches and consolidated group carts.
The platform enables students to create or join a hostel batch, contribute food items to a shared cart, and view consolidated quantities and order totals.
The goal is to explore how coordinated hostel ordering can improve student affordability, increase order density, and create a more convenient food-ordering experience.

## 1. Problem Statement

College students frequently face challenges when ordering food individually:

- Delivery fees make smaller orders expensive.
- Students often order individually despite having similar food preferences.
- Minimum order values discourage smaller purchases.
- Coordinating group orders manually is inconvenient.
- Students want affordable and convenient food delivery to their hostels.

CampusBatch addresses these challenges through a shared ordering and delivery-window coordination concept.

## 2. Proposed Solution

CampusBatch introduces a hostel-based group ordering system.
Students can create a batch for a particular hostel and delivery window. Other students can join the batch and add their selected food items.
The platform consolidates matching items into a shared group cart, making it easier to coordinate multiple contributions.

## 3. Key Features
### Dashboard
- View available hostel batches.
- Explore active group-order opportunities.
- Check batch details and delivery windows.
### Create Batch
- Create a new hostel batch.
- Specify hostel information.
- Set a preferred delivery window.
### Join Batch
- Browse available group orders.
- Join an existing batch.
### My Cart
- Browse the prototype food menu.
- Select food items and quantities.
- Add selected items to a batch.
### Group Cart
- View contributions from different participants.
- Consolidate matching food items.
- Calculate combined quantities and totals.
### Impact Dashboard
- Display illustrative order-consolidation metrics.
- Estimate potential student savings.
- Explore the potential operational benefits of coordinated ordering.
*Impact metrics are illustrative estimates, not measured Swiggy operational results.*

## 4. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Python, FastAPI |
| Database | MySQL |
| ORM | SQLAlchemy |
| Database Driver | PyMySQL |
| API Testing | FastAPI Swagger UI |
| Version Control | Git, GitHub |

## 5. System Architecture

```text
                STUDENTS
                    |
                    v
          REACT + VITE FRONTEND
                    |
                    v
             FASTAPI BACKEND
                    |
          +---------+---------+
          |                   |
          v                   v
      BATCH APIs           CART APIs
          |                   |
          +---------+---------+
                    |
                    v
                MYSQL
                    |
                    v
         PERSISTENT DATA STORAGE
```

The frontend communicates with the FastAPI backend, which handles batch operations and cart-related requests. MySQL stores the application data.

## 6. Group Cart Consolidation

One of the core capabilities of CampusBatch is consolidating matching food items contributed by multiple participants.

### Example

**Individual contributions**

| Participant | Food Item | Quantity | Unit Price |
|---|---|---:|---:|
| Pratik | Veg Burger | 2 | ₹80 |
| Aarav | Veg Burger | 1 | ₹80 |

**Consolidated Group Cart**

| Food Item | Combined Quantity | Unit Price | Total |
|---|---:|---:|---:|
| Veg Burger | 3 | ₹80 | ₹240 |

The consolidation process groups items using their item names and unit prices.

**Calculation:**

- Combined quantity = 2 + 1 = 3
- Group item total = 3 × ₹80 = ₹240

This example illustrates the intended group-cart behaviour.

## 7. Backend API Endpoints

The following endpoints are implemented in the current backend:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend health/root response |
| POST | `/batches` | Create a new batch |
| GET | `/batches` | Retrieve available batches |
| GET | `/batches/{batch_id}` | Retrieve batch details |
| POST | `/batches/{batch_id}/join` | Join an existing batch |
| POST | `/batches/{batch_id}/items` | Add items to a group cart |
| GET | `/batches/{batch_id}/cart` | Retrieve consolidated cart |

Interactive API documentation is available through FastAPI Swagger UI when the backend is running:

```text
http://localhost:8000/docs
```

## 8. Project Structure

```text
swiggy-campusbatch/
│
├── backend/
│   └── app/
│       ├── api/
│       ├── models/
│       ├── services/
│       ├── database.py
│       └── main.py
│
├── frontend/
│   ├── src/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── README.md
└── .gitignore
```

## 9. Installation and Setup

### Prerequisites

- Python 3.12 or compatible version
- Node.js and npm
- MySQL Server
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/rupnawarpratik88/swiggy-campusbatch.git
cd swiggy-campusbatch
```

### Step 2: Backend Setup

Create and activate a virtual environment:

**Windows PowerShell**

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

Install backend dependencies:

```powershell
pip install -r backend/requirements.txt
```

Configure the database connection using a `.env` file inside the `backend/` directory.

Do not commit database passwords or other credentials.

Ensure that the MySQL database is created and the configured database service is running.

Start the backend from the project root:

```powershell
uvicorn backend.app.main:app --reload
```

Backend URL:

```text
http://localhost:8000
```

### Step 3: Frontend Setup

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

### Step 4: Production Build

To create a frontend production build:

```powershell
cd frontend
npm run build
```

The generated production files are available in the `dist/` directory.

## 10. Prototype Scope and Limitations

CampusBatch currently demonstrates the core experience of hostel-based group ordering.

The current prototype uses a predefined food menu and configured application services.

The following capabilities are not yet part of the implemented prototype:

- Live Swiggy restaurant and menu integration.
- Actual food checkout and payment processing.
- Production delivery-partner allocation.
- Production-grade authentication and user management.
- Live Swiggy operational analytics.

The impact dashboard contains illustrative estimates rather than actual measured business outcomes.

## 11. Future Scope

- Integrate relevant Swiggy MCP capabilities.
- Enable restaurant and menu discovery through supported integrations.
- Introduce authenticated student accounts.
- Add real-time group-cart updates.
- Improve participant and batch management.
- Evaluate scheduled hostel delivery windows through a campus pilot.
- Measure actual student savings, order density and delivery efficiency.

## 12. Business Impact Opportunity

CampusBatch explores how coordinated hostel ordering could create value across the food-delivery ecosystem.

**For students**
- Potentially lower per-person delivery costs.
- Easier coordination of shared orders.
- A more convenient hostel ordering experience.

**For restaurants**
- Potentially higher combined order values.
- Better visibility into campus-level demand.

**For Swiggy**
- Opportunity to increase order density.
- Potential to improve ordering frequency and student engagement.
- An opportunity to explore more efficient campus-level fulfilment.

These benefits are hypotheses to be evaluated through a controlled pilot, not claims of already achieved results.

---

## Project Information

**Project:** CampusBatch  
**Category:** Food Technology / Hyperlocal Delivery / Group Ordering  
**Repository:** [GitHub – CampusBatch](https://github.com/rupnawarpratik88/swiggy-campusbatch)

*Built as a prototype exploring new possibilities for affordable, coordinated food ordering on college campuses.*
