# Functional UAT Checklist - PoC 52: Search Ads Auction Simulator

This checklist verifies the functional requirements for the Search Ads Auction Simulator.

## 1. Core Functionality
- [x] **Data Loading:** Application loads data from the FastAPI backend on initialization.
- [x] **Fallback Mechanism:** Application correctly falls back to `mock_data.json` if the backend is unreachable.
- [x] **Auction Simulation:** Bid multiplier, quality weight, and budget pressure sliders correctly update the auction results.
- [x] **Rank Logic:** Advertisers are correctly ranked based on Ad Rank (Max Bid * Quality Score).
- [x] **CPC Calculation:** CPC is calculated using the GSP (Generalized Second-Price) intuition and reflects changes in quality scores and competitor ranks.

## 2. Interactive Elements
- [x] **Filters:** Sector filter correctly narrows down the auction table and chart data.
- [x] **Sliders:** All three sliders (Bid, Quality, Budget) provide immediate feedback and update the state without page refresh.
- [x] **Intelligence Panel:** Clicking markers or data points triggers the slide-over panel.
- [x] **Data Download:** "Download Sample Data" button in the Intelligence Panel generates and downloads a valid JSON file.

## 3. Experience & UI
- [x] **Cinematic Layout:** Dashboard expands to 100% full-screen width.
- [x] **Intelligence Panel:** Slide-over panel functions without background blur as specified.
- [x] **Loading States:** A clear loading indicator is shown while fetching auction data.
- [x] **Visual Feedback:** Chart (CPC vs Margin) updates smoothly when parameters change.

## 4. Developer Signature & Branding
- [x] **Header Branding:** "InfoCreon Internship" and "Distribution & Demand Intelligence" displayed.
- [x] **Metadata Modal:** Correctly shows Architect (Anirudh A Menon), GitHub (anriudh0), Email, and Batch 4.

## 5. Edge Cases & Data Correctness
- [x] **Zero/Negative Inputs:** Backend handles minimum/maximum slider values without crashing.
- [x] **No Results:** Sector filter handles cases where no advertisers match the criteria.
- [x] **Data Accuracy:** Metrics (Avg CPC, Total Margin, Capture Score) match the visible data.

---
**Status:** 🟢 PHASE 2 PASS
**Date:** 2026-06-03
**Tester:** Anirudh A Menon
