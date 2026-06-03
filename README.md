# PoC 52: Search Ads Auction Simulator (Phase 2 - Cinematic Rail)

**Live URL:** [https://aca-poc52-frontend.graysand-cf4c4844.southeastasia.azurecontainerapps.io](https://aca-poc52-frontend.graysand-cf4c4844.southeastasia.azurecontainerapps.io)

**Status:** Phase 2 Complete (Automation Certified 🤖)

**Search Ads Auction Simulator** is an advanced intelligence dashboard for the **Distribution & Demand** rail. It provides a synthetic replay of how buyer intent is priced through real-time auctions, where visibility is a function of bid levels, quality scores, and platform rank logic.

This repository represents the **Phase 2 "Cinematic Rail" Upgrade**, transforming the PoC into a high-impact, full-screen intelligence interface.

## Cinematic Upgrade Pillars

1.  **Unique Visual DNA:** The interface uses a custom **Deep Midnight Charcoal-Blue** background (`#05070a`) with high-contrast **Electric Cyan** accents, optimized for dark-room intelligence environments (Luminance < 10%).
2.  **100% Layout & Dynamic Panel:** The static 70/30 split has been replaced by a **100% Full-Screen Auction Stage**. Detailed intelligence is now housed in a **Dynamic Slide-over Intelligence Panel**, triggered by interaction with chart data points or auction participants.
3.  **Developer Signature:** A minimalist Infocreon Header featuring a developer signature modal for transparency and architect attribution.

## Key Features

- **Real-Time Simulation:** Levers for bid multipliers, quality weights, and budget pressure that update the auction clearance engine instantly.
- **Advanced Visualization:** Interactive CPC vs. Margin charts powered by Apache ECharts, integrated with the intelligence slide-over.
- **Rank Logic Intelligence:** Deep-dive insights into why specific advertisers win positions and what they pay (GSP intuition).
- **Responsive Architecture:** A fluid, cinematic experience that adapts from mobile to ultra-wide displays.

## Architecture Summary

- **Frontend (Next.js 14):** A React-based SPA utilizing the App Router and Tailwind CSS. It implements the "Cinematic Rail" layout with a decoupled Intelligence Panel.
- **Backend (FastAPI):** A Python microservice executing the auction simulation logic using Pandas.
- **Data Orchestration:** Uses a "Simulation Engine" with a robust fallback mechanism to `mock_data.json` for offline/demo reliability.

## Validation

- **Phase 2 UAT Checklist:** See [UAT_CHECKLIST.md](./UAT_CHECKLIST.md) for functional verification of the Cinematic upgrade.
- **Phase 2 VAR Report:** See [VAR_REPORT.md](./VAR_REPORT.md) for the Visualization Audit Review of the new UI DNA.

## Developer Signature

- **Architect:** Anirudh A Menon
- **GitHub:** [anriudh0](https://github.com/anriudh0)
- **Batch:** Batch 4 Interns
- **Stack:** Next.js, FastAPI, Tailwind CSS, Apache ECharts.

<br/>
<br/>

## 🐳 Docker Setup (Phase 2)

To run the application in a truly portable, cloud-mirrored environment:

1.  **Build and Start**:
    ```bash
    docker compose up --build
    ```
2.  **Access the Application**:
    - **Frontend**: [http://localhost:3000](http://localhost:3000)
    - **Backend API**: [http://localhost:8000/](http://localhost:8000/)

3.  **Validation**:
    Ensure the frontend successfully fetches simulation data from the backend container.

4.  **Stop**:
    ```bash
    docker compose down
    ```

## 🛠️ Local Development (Phase 1)

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## 🤖 Automated Quality Gate (Phase 2 Finale)

To ensure the cloud-deployed system is fully operational, we use automated Selenium E2E testing.

### 🧪 Running Selenium Tests
1.  **Environment Setup**:
    ```bash
    pip install selenium webdriver-manager
    ```
2.  **Execute Validation**:
    ```bash
    python test_poc52.py
    ```
3.  **Result**: 
    A `Test_Report_SearchAds_Auction.txt` will be generated with a Pass/Fail status for Visual Load, API Handshake, and Signature verification.

---

## Cinematic Rail Constraints
- **Background:** `#05070a`
- **Accent:** `#22d3ee` (Electric Cyan)
- **Layout:** 100% Stage with Dynamic Intelligence Panel.
- **Protocol:** Cinematic Rail Protocol Level 2.
