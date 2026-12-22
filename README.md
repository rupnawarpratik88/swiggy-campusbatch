# CampusBatch

### AI-Powered Hyperlocal Hostel Food Ordering and Group Cart Consolidation Platform

**CampusBatch** is a campus-focused food-ordering prototype that helps college students coordinate food orders through shared hostel batches and consolidated group carts.

## Live Prototype

[**Open CampusBatch – Live Demo**](https://campusbatch.vercel.app)

- **Frontend:** [https://campusbatch.vercel.app](https://campusbatch.vercel.app)
- **Backend API:** [https://campusbatch-api.onrender.com](https://campusbatch-api.onrender.com)
- **API Documentation:** [https://campusbatch-api.onrender.com/docs](https://campusbatch-api.onrender.com/docs)
- **GitHub Repository:** [https://github.com/rupnawarpratik88/swiggy-campusbatch](https://github.com/rupnawarpratik88/swiggy-campusbatch)

## 1. Problem Statement

College students frequently face challenges when ordering food individually:

- Delivery fees make smaller orders expensive.
- Students order separately despite having similar food preferences.
- Minimum order values discourage smaller purchases.
- Coordinating group orders manually is inconvenient.
- Students want affordable and convenient hostel food delivery.

CampusBatch explores a coordinated ordering solution for college campuses.

## 2. Proposed Solution

CampusBatch introduces a hostel-based group ordering system.

Students can:

- Create a group order for their hostel.
- Select a preferred delivery window.
- Join an existing batch.
- Add individual food items.
- View consolidated quantities and group cart totals.

## 3. Key Features

- **Dashboard:** View available hostel batches.
- **Create Batch:** Create a batch with hostel and delivery-window details.
- **Join Batch:** Join an existing group order.
- **My Cart:** Select food items and quantities.
- **Group Cart:** Consolidate matching food items and calculate totals.
- **Restaurants:** Explore restaurant discovery through Swiggy MCP integration.
- **Impact Dashboard:** View illustrative savings and order-consolidation metrics.

*Impact metrics are illustrative estimates, not measured Swiggy operational results.*

## 4. Technology Stack

| Layer               | Technologies                              |
| ------------------- | ----------------------------------------- |
| Frontend            | React, Vite, JavaScript, CSS              |
| Backend             | Python, FastAPI                           |
| Database            | MySQL locally; SQLite deployment fallback |
| ORM                 | SQLAlchemy                                |
| Database Driver     | PyMySQL                                   |
| Integration         | Swiggy MCP                                |
| API Testing         | FastAPI Swagger UI                        |
| Frontend Deployment | Vercel                                    |
| Backend Deployment  | Render                                    |
| Version Control     | Git, GitHub                               |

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
        +--------+--------+
        |                 |
        v                 v
     BATCH APIs        CART APIs
        |                 |
        +--------+--------+
                 |
                 v
          DATABASE LAYER
                 |
                 v
        CONSOLIDATED GROUP CART
```

The React frontend communicates with the FastAPI backend, which manages hostel batches and group cart operations.

## 6. Group Cart Consolidation

Example of individual contributions:

| Participant | Food Item  | Quantity | Unit Price |
| ----------- | ---------- | -------: | ---------: |
| Pratik      | Veg Burger |        2 |        ₹80 |
| Aarav       | Veg Burger |        1 |        ₹80 |

Consolidated group cart:

| Food Item  | Quantity | Unit Price | Total |
| ---------- | -------: | ---------: | ----: |
| Veg Burger |        3 |        ₹80 |  ₹240 |

Combined quantity = 2 + 1 = 3.

Group item total = 3 × ₹80 = ₹240.

## 7. Backend API Endpoints

| Method | Endpoint                    | Description                |
| ------ | --------------------------- | -------------------------- |
| GET    | `/`                         | Backend health response    |
| POST   | `/batches`                  | Create batch               |
| GET    | `/batches`                  | Retrieve batches           |
| GET    | `/batches/{batch_id}`       | Retrieve batch details     |
| POST   | `/batches/{batch_id}/join`  | Join a batch               |
| POST   | `/batches/{batch_id}/items` | Add cart items             |
| GET    | `/batches/{batch_id}/cart`  | Retrieve consolidated cart |
| GET    | `/restaurants/search`       | Restaurant discovery       |

Interactive API documentation:
[https://campusbatch-api.onrender.com/docs](https://campusbatch-api.onrender.com/docs)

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

## 9. Local Installation

### Prerequisites

- Python 3.12+
- Node.js and npm
- MySQL Server for local MySQL configuration
- Git

### Clone Repository

```bash
git clone https://github.com/rupnawarpratik88/swiggy-campusbatch.git
cd swiggy-campusbatch
```

### Backend Setup

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r backend/requirements.txt
uvicorn backend.app.main:app --reload
```

Configure database credentials in `backend/.env` for local MySQL use.

### Frontend Setup

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend: [http://localhost:5173](http://localhost:5173)

Backend: [http://localhost:8000](http://localhost:8000)

## 10. Prototype Scope and Limitations

CampusBatch demonstrates the core experience of hostel-based group ordering.

Current limitations include:

- Actual Swiggy checkout and payment processing are not implemented.
- Production delivery-partner allocation is not implemented.
- Production-grade authentication and user management are not implemented.
- Impact metrics are illustrative estimates.
- Render's current free deployment uses temporary SQLite storage; data persistence across restarts is not guaranteed.

Restaurant discovery is integrated through Swiggy MCP capabilities, but this does not mean live ordering or checkout is available.

## 11. Future Scope

- Deeper Swiggy MCP integration.
- Authenticated student accounts.
- Real-time group-cart updates.
- Improved batch and participant management.
- Scheduled hostel delivery-window coordination.
- Campus pilot to measure actual savings, order density and delivery efficiency.

## 12. Business Impact Opportunity

**For students**

- Potentially lower per-person delivery costs.
- Easier group-order coordination.
- More convenient hostel food ordering.

**For restaurants**

- Potentially higher combined order values.
- Better visibility into campus-level demand.

**For Swiggy**

- Opportunity to increase campus-level order density.
- Potential to improve student engagement.
- Opportunity to explore more efficient campus fulfilment.

These benefits are hypotheses to be evaluated through a controlled pilot.

---

## Project Information

**Project:** CampusBatch
**Category:** Food Technology / Hyperlocal Delivery / Group Ordering
**Repository:** [GitHub – CampusBatch](https://github.com/rupnawarpratik88/swiggy-campusbatch)
**Live Prototype:** [https://campusbatch.vercel.app](https://campusbatch.vercel.app)

*Built as a prototype exploring new possibilities for affordable, coordinated food ordering on college campuses.*
