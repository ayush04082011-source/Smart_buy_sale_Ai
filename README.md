 # SmartBuy AI — India-First AI-Powered Buying & Selling Intelligence Platform

> **Frontend Single Page Application (SPA)** engineered to integrate seamlessly with the **SmartBuy AI FastAPI Asynchronous REST Backend** (26 endpoints, 23 relational database tables, and Scikit-Learn ML Pipelines).

---

## 🌟 Key Features Aligned with Backend Specifications

### 1. Multi-Role Authentication & Security (Argon2id + HS256 JWT)
- **Sign In & Account Registration** with role selection (`BUYER` vs `SELLER` vs `ADMIN`).
- **Instant Demo Logins**: One-click preset authentication as Demo Buyer (`buyer@smartbuy.ai`) or MSME Seller (`seller@smartbuy.ai`).
- **Token Rotation & Session Management**: Manages 15-minute access tokens and rotating 7-day refresh tokens with unique UUID4 `jti` anti-replay protection.

### 2. Buyer Suite (Indian E-Commerce Problem Solver)
- **Disparate Platform Comparison**: Side-by-side pricing across **Amazon India**, **Flipkart**, and **Meesho**.
- **True Cost Evaluation**: Computes the real checkout cost:
  $$\text{Final Cost} = \text{Listed Price} - \text{Instant Discount} + \text{Courier Shipping Fee}$$
- **AI Price Intelligence & Buy-Advice**:
  - `BUY_NOW` vs `WAIT` vs `INSUFFICIENT_DATA` advice with confidence score and natural language explanation.
  - Price Trend indicator: `RISING` (↑), `FALLING` (↓), `STABLE` (→) based on the **Deterministic $\pm 2.0\%$ Threshold Engine**.
  - **55-Week Chronological Price Trajectory** chart powered by Chart.js and the **Lag-1 Persistence Model** (88% error drop over prototype).
- **Multi-Store Cart Optimizer**:
  - Solves **Strategy A (Greedy cheapest item per platform)** vs **Strategy B (Platform-Aware threshold consolidation)** to eliminate hidden delivery fees.
  - Live calculations showing original checkout total vs optimized total and total ₹ savings.

### 3. Seller Suite (MSME Margin Protection & Buy-Box Pricing)
- **Tenant-Isolated Inventory Management (CRUD)**: Create, update, and monitor SKUs with duplicate SKU protection (FIX-05).
- **8-Factor Real-Time Net Profit & Margin Calculator**:
  - 1. Selling Price (₹)
  - 2. Acquisition Cost / COGS (₹)
  - 3. Platform Commission Fee (%)
  - 4. Courier & Logistics Shipping Fee (₹)
  - 5. Packaging Cost (₹)
  - 6. Return Allowance Overhead (%)
  - 7. Marketing & Platform Surcharges (₹)
  - 8. GST / Tax Liability (%)
  - Computes unit net profit, net margin %, break-even price floor, and flags loss-making risks (`LOSS_MAKING_CRITICAL`).
- **Competitor Price Benchmarking & Dynamic Buy-Box Recommender**:
  - Compares against Amazon, Flipkart, and Meesho competitors.
  - Generates recommended undercut price while safeguarding minimum profit margins.
- **30-Day Demand & Run-Rate Forecaster**:
  - Projects 30-day demand with 95% confidence intervals:
    $$\hat{D}_{30} = \bar{v}_{\text{daily}} \times 30 \pm 1.96 \cdot \sigma_v \sqrt{30}$$
  - Stockout risk alerts and recommended reorder batch quantities.
- **Revenue & Order Analytics Dashboard**:
  - Gross Revenue, Net Profit, Average Order Value (AOV), and 4-week trend analytics.


## 🚀 How to Run the Frontend

### Option A: Using the Included Python Server (Recommended)
Python is already installed on your system. Run:

bash
cd "C:\Users\AYUSH\.gemini\antigravity\scratch\smartbuy-frontend"
python server.py


Then open your browser at:
👉 **`http://localhost:3000`**

### Option B: Direct Browser Launch
You can also open `index.html` directly in Google Chrome, Microsoft Edge, or Mozilla Firefox.


## 🔌 Connecting to Your FastAPI Backend

The frontend is pre-configured to communicate with the FastAPI backend target:
`http://127.0.0.1:8000/api/v1`

### 1. Ensure CORS is Configured in Your FastAPI Backend (`main.py`)
python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


### 2. Automatic Intelligent Offline Fallback
- If your FastAPI backend is running on port 8000, the frontend automatically connects live.
- If the backend is not yet started or offline, the frontend seamlessly switches to **Smart Demo Mode**, simulating all 26 endpoints with authentic data from the SmartBuy AI technical report.
- You can configure the API URL or toggle mock mode anytime by clicking the **Status Pill** in the top navigation bar.



## 📁 Project Architecture


smartbuy-frontend/
├── index.html          # Master Single Page Application structure & UI views
├── server.py           # Zero-dependency Python HTTP server (port 3000)
├── README.md           # Documentation and integration guide
├── css/
│   └── styles.css      # Typography, tokens, custom animations & styles
└── js/
    ├── data.js         # Backend seed catalog (35 items, price history, seller records)
    ├── api.js          # REST API client mapping all 26 FastAPI endpoints
    ├── auth.js         # JWT auth, user sessions, and RBAC role switcher
    ├── buyer.js        # Buyer Suite: True Cost, AI Buy-Advice, Multi-Store Optimizer
    ├── seller.js       # Seller Suite: 8-Factor Profit, Buy-Box, Demand Forecaster
    └── app.js          # Global app controller, navigation & toast system




## 🛡️ Backend Audit Reference
- Tested Against: 76 Pytest automated tests (100% pass rate).
- Database Revision: `953cbc01e951` (23 relational schema tables).
- ML Artifacts: Persistence Price Forecaster, Deterministic Trend Classifier, Hybrid Recommender, Run-Rate Demand Regressor. -->
