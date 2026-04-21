# 🌱 XDD Group · ESG Sustainability Dashboard

Dashboard phân tích ESG (Environmental, Social, Governance) cho công ty **giả lập** "Tập đoàn Xanh Đông Dương (XDD Group)" — Manufacturing & Industrial Conglomerate.

> ⚠️ **Dữ liệu giả lập**. KPI benchmarks theo GHG Protocol · GRI · ISSB S2 · TCFD · Circular 96/2020/TT-BTC (VN).

---

## 📦 Files

| File | Vai trò |
|------|---------|
| `dashboard_esg.html` | Dashboard 3-pillar E·S·G + charts + targets tracker + risk register |
| `google_apps_script_esg.gs` | API đọc Google Sheets + SBTi target tracking |
| `esg_data.xlsx` | 6 sheets |
| `README_ESG.md` | File này |

---

## 🏢 XDD Group (Giả lập)

| Thông tin | Giá trị |
|-----------|---------|
| Loại hình | Manufacturing & Industrial Conglomerate |
| **Cơ sở** | **20** (Cement/Steel/Coal/Chemicals/Textile/Paper/Plastics/Renewable/Offices) |
| **Nhân sự** | **7,990** |
| Reporting period | 2023-01 → 2024-12 (24 tháng) |
| Net-Zero target | **2050** (aligned with Vietnam COP26 commitment) |

### 📈 Key ESG KPIs (2024)

#### 🌳 E (Environmental)
| KPI | Value | Target 2030 | Status |
|-----|-------|-------------|--------|
| **Total GHG Emissions** | **2,508,139 tCO₂e** | -30% vs 2023 baseline | — |
| **Scope 1** | 1,305,838 tCO₂e (52%) | — | — |
| **Scope 2** | 816,585 tCO₂e (33%) | — | — |
| **Scope 3** | 385,716 tCO₂e (15%) | — | — |
| **YoY Reduction** | **5.7%** | 4.5-5%/year (SBTi 1.5°C) | 🟢 On track |
| **Renewable Energy** | **25.6%** | 50% | 🟡 Progressing |
| **Hazardous Waste** | 3.1% | <3% | 🟡 |

#### 👥 S (Social)
| KPI | Value | Target 2030 | Status |
|-----|-------|-------------|--------|
| **Total Employees** | 7,990 | — | — |
| **Female Employees** | **39.2%** | 45% | 🟢 Above global avg 30% |
| **Female Management** | **28.7%** | 40% | 🟡 At risk |
| **LTIFR** | **2.93** | 1.0 (per 1M hrs) | 🟡 Need improvement |
| **Turnover (Q)** | 4.6% | <4% | 🟡 |
| **Training hrs/emp** | 15.7 | 40 | 🟢 On track |
| **Gender Pay Ratio** | 92.0% | 95% | 🟢 |

#### 🏛️ G (Governance)
| KPI | Value | Target 2030 | Status |
|-----|-------|-------------|--------|
| **Board Size** | 11 | — | — |
| **Female Directors** | **36.4%** | 40% | 🟢 Above MSCI global 24.5% |
| **Independent Directors** | **45.5%** | 50% | 🟢 On track |
| **Suppliers Audited** | **80.9%** | 95% | 🟢 On track |
| **Ethics Training** | 91.6% | 100% | 🟢 |
| **ESG Disclosure Score** | **83.4%** | 90% | 🟢 ISSB-aligned |
| **Corruption Incidents YTD** | 1 | 0 | 🟡 |

---

## 🎯 ESG Frameworks Applied

### International
| Framework | Scope |
|-----------|-------|
| **GHG Protocol Corporate Standard** | Scope 1, 2, 3 emissions methodology |
| **GRI Standards** | Comprehensive sustainability reporting |
| **ISSB (IFRS S1 + S2)** | Climate-related financial disclosures |
| **TCFD** | Governance, Strategy, Risk Management, Metrics & Targets |
| **SASB** | Industry-specific sustainability standards |
| **SBTi** | Science-Based Targets (1.5°C pathway) |
| **CDP** | Climate, Water, Forests disclosure |
| **RE100** | 100% renewable energy commitment |
| **30% Club** | Board gender diversity |
| **OECD** | Governance best practices |

### Vietnam-Specific
| Regulation | Requirement |
|-----------|-------------|
| **Circular 96/2020/TT-BTC** (amended Circular 08/2026) | Listed company ESG disclosure — energy, GHG, water, waste, workforce |
| **Decision 13/2024/QD-TTg** | 2,166 facilities must file first GHG inventory by **31/03/2025** |
| **Decree 06/2022/ND-CP** (amended Decree 119/2025) | GHG emission reduction, ozone layer protection |
| **Decision 21/2025/QD-TTg** | Green Taxonomy — classification of green activities |
| **Prime Minister Decision 07/QD-TTg** | Net-Zero by 2050, coal phase-out by 2040 |

---

## 🗄️ Schema (6 sheets)

```
dim_facilities (20 facilities)
  - facility_type (Cement/Steel/Coal Power/Chemicals/Textile/etc)
  - region (Bắc/Trung/Nam)
  - emission_intensity (veryhigh/high/medium/low/verylow)
  - employees
                 ↓
fact_emissions (480 rows = 20 facilities × 24 months)
  - Scope 1 (direct fuel combustion)
  - Scope 2 (purchased electricity)
  - Scope 3 (value chain, simplified)
  - energy_mwh, renewable_pct
  - water_m3
  - waste_tons, hazardous_waste_tons
                 ↓
fact_social (160 rows = 20 × 8 quarters)
  - Gender split (M/F + management %)
  - Turnover rate
  - Training hours per employee
  - LTIFR (Lost Time Injury Frequency Rate)
  - Safety incidents
  - Gender pay ratio
                 ↓
fact_governance (8 quarters)
  - Board size, female directors, independent directors
  - Board meetings frequency
  - Ethics training completion
  - Corruption incidents
  - Suppliers audited %
  - Cybersecurity incidents
  - Disclosure score (ISSB/GRI)
  - CEO-to-median pay ratio
                 ↓
esg_targets (13 targets for 2030 · SBTi-aligned)
  - baseline 2023 → target 2030
  - framework (SBTi 1.5°C, RE100, 30% Club, etc.)
  - status (On track / At risk)
                 ↓
esg_risks (10 material risks)
  - Physical climate risks (Typhoon Yagi, water scarcity)
  - Transition risks (Carbon pricing, CBAM, coal phase-out)
  - Social risks (Labor, supply chain, community)
  - Governance risks (ABAC, cyber, regulatory)
```

---

## 🚀 Cách dùng

**Option 1**: Mở `dashboard_esg.html` trực tiếp.

**Option 2 (Google Sheets sync)**:
1. Upload `esg_data.xlsx` → Google Sheets
2. Apps Script → paste `google_apps_script_esg.gs`
3. Deploy Web App → dán URL vào dashboard

---

## 📊 Dashboard Features

### 🌟 SIGNATURE: 3-Pillar E·S·G Hero
Không phải 1 hero đơn — **3 pillar cards đồng thời** với:
- **Pillar letter** (E/S/G) 44px màu riêng biệt
- **Pillar score** với unit phù hợp (tCO₂e / employees / %)
- **5 KPIs nested** cho từng pillar với benchmark badges

Color coding:
- 🌳 **E** = Forest Green `#2F6B2F`
- 🌾 **S** = Warm Amber `#C8842A`
- 🏛️ **G** = Deep Navy `#1F3A5C`

### 8 Charts (color-coded by pillar)

**E Pillar Charts:**
1. **GHG Emissions Trend** (stacked bar) — Scope 1/2/3 × 24 months
2. **Emissions by Facility Type** (doughnut) — where emissions concentrate
3. **Resource Intensity** (3-axis line) — Energy/Water/Waste trend
4. **Regional Emissions** (horizontal bar) — Bắc/Trung/Nam

**S Pillar Charts:**
5. **Gender Diversity Progress** (3-line) — Employees/Management/Board over 8 quarters
6. **Safety & Workforce** (bar + 2 lines) — Incidents, LTIFR, Turnover

**G Pillar Charts:**
7. **Governance Trend** (area + 2 lines) — Disclosure/Independent/Ethics
8. **Supplier Audits & Ethics** (bar + 2 lines) — Audits %, Corruption, Cyber

### 🎯 ESG TARGETS TRACKER (Signature ESG Visual)
**Unique to ESG** — 13 commitments cho 2030:
- **Progress bar** per target: hiển thị % đã đạt
- **Expected progress dashed line** (vertical dashed): dựa trên % thời gian đã trôi qua
- Color-coded: Green (on track) / Yellow (at risk)
- Framework tag per target (SBTi, RE100, 30% Club, etc.)
- Baseline value → target value với unit
- **Status badge**: ON TRACK / AT RISK

Example row layout:
```
[E] Scope 1+2 Emissions    ████████░░░░░░ 45%    ON TRACK   2023 → 2030
    SBTi 1.5°C · 450,000 tCO₂e → 315,000 tCO₂e
```

### 📋 ESG Material Risk Register
10 risks categorized by:
- **E (Physical)**: Typhoon, floods, water scarcity
- **E (Transition)**: Carbon pricing, CBAM, coal phase-out
- **S**: Labor disputes, supply chain violations, community
- **G**: ABAC, cyber, regulatory non-compliance

Each with likelihood × impact × trend × mitigation.

### 📋 Top 10 Emitting Facilities Scorecard
- Emissions breakdown (S1/S2/S3)
- Intensity per employee
- Renewable % progress
- Identifies decarbonization priorities (80/20 rule)

---

## 🌟 Apps Script Signature Functions

### `auditHighEmitters()` — Decarbonization Priority
Pareto analysis → top 5 emitters account for most emissions. Focus investment here: fuel switching, process optimization, CCS, PPA/REC for Scope 2.

### `trackSBTiTargets()` — 1.5°C Pathway Check
Compare actual YoY reduction vs SBTi required ~4.5%/year. Flag if "AT RISK".

### `vnRegulatoryCheck()` — VN Compliance
Check Circular 96 (amended 08/2026) + Decision 13 (GHG inventory mandatory since 31/03/2025) + Disclosure score benchmark.

---

## 🎯 Use cases thực tế

### 1. Quarterly Sustainability Committee
- 3-pillar hero overview
- Risk register → new emerging risks?
- Targets tracker → which commitments at risk?

### 2. Annual Sustainability Report (GRI/ISSB-compliant)
- All 8 charts → data backing for narrative
- Facility scorecard → "which to improve" story
- YoY comparison → progress demonstration

### 3. Investor ESG Rating Preparation
- MSCI, Sustainalytics, S&P ESG scores rely on these KPIs
- Disclosure score → transparency benchmark
- Gender diversity → increasingly weighted

### 4. CBAM Preparation (EU Carbon Border Adjustment)
- Export to EU? CBAM starts full implementation 2026
- Scope 1+2 emissions per product
- `auditHighEmitters()` → know your embedded emissions

### 5. Internal Carbon Pricing (ICP)
- Use total emissions as shadow cost for investment decisions
- Factor in transition risks (R02, R03) for long-life assets

### 6. Supplier ESG Cascade
- Suppliers audited % → contractual requirement
- SA8000 for labor standards
- Scope 3 Category 1 (purchased goods) biggest S3 contributor

---

## 📈 VN ESG Context (Q1/2025)

### Key Developments
- **November 2024**: Vietnam preparing NDC 3.0 (2026-2035), aiming to finalize before COP30
- **March 2025**: 2,166 facilities (1,805 industrial, 229 construction, 75 transport, 57 environmental) filed first GHG inventory
- **2025 Target**: 15% GHG/GDP reduction by 2030
- **2040**: Coal phase-out
- **2050**: Net-Zero (COP26 commitment)

### Challenges
- High emissions intensity in cement, steel, power
- Reliance on coal for ~40% electricity generation
- Limited green technology adoption
- Financing bottlenecks for transition
- Carbon market pilot: 2025-2027, full operation 2028

### Opportunities
- Green Taxonomy (Decision 21/2025) → preferential financing
- EU CBAM preparation → competitive advantage for exporters
- Rising ESG investor demand (Mekong Capital, SK Group, etc.)
- Export markets require ESG credentials

---

## 🔑 Actionable Insights from Dashboard

1. 🟢 **YoY reduction 5.7%** exceeds SBTi requirement 4.5% — ON TRACK for 1.5°C
2. 🔴 **Coal Power Plant (F03)** — single largest emitter → priority for phase-out by 2040
3. 🟡 **Scope 3 only 15% of total** — likely UNDERCOUNTED → need full value chain inventory
4. 🟢 **Female employees 39.2%** — above 30% global benchmark, but...
5. 🟡 **Female management only 28.7%** — pipeline leak, need mentorship/sponsorship
6. 🟡 **LTIFR 2.93** — high for manufacturing, focus on Cement/Steel/Chemicals safety
7. 🟢 **Female directors 36.4%** — above 30% Club threshold, MSCI-positive
8. 🟡 **Renewable only 25.6%** — need PPA acceleration for 50% target
9. 🟢 **Disclosure 83.4%** — ISSB S2 ready for 2026 implementation
10. 🔴 **Marine/Physical risk** — Typhoon Yagi-type events increasing → BCP critical

---

## ⚠️ Limitations & Assumptions

- **Scope 3 simplified**: Real Scope 3 should include 15 GHG Protocol categories
- **Emission factors**: Approximated by industry averages; real inventory requires asset-level data
- **Grid factor VN**: Used ~0.65 kgCO₂e/kWh (Ministry of Industry published value)
- **LTIFR**: Based on OHSAS standard per 1M hours
- **Data quality**: Real ESG reporting needs 3rd-party assurance (SGS, Bureau Veritas, DNV)
- **Materiality assessment**: Real companies must conduct stakeholder materiality assessment before selecting KPIs

---

**Tóm lại**: Dashboard ESG đầy đủ với **3-pillar E·S·G Hero** là signature layout (thay vì 1 hero metric như các dashboard khác), covering 30+ KPIs theo GHG Protocol + GRI + ISSB. **ESG Targets Tracker 2030** là signature visual với progress bar + expected-progress dashed line. Data calibrated theo benchmarks thực tế VN + quốc tế (YoY -5.7% ngang SBTi 1.5°C · Female directors 36% ngang MSCI global). Apps Script có 3 signature functions cho Decarbonization (Pareto), SBTi tracking, VN regulatory compliance. Schema áp dụng được cho bất kỳ listed company VN nào phải tuân thủ Circular 96.
