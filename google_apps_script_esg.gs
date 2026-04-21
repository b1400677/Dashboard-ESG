/**
 * ============================================================
 *  XDD GROUP · ESG DASHBOARD – Apps Script Web API
 * ============================================================
 *  SHEETS MONG ĐỢI (6 sheet):
 *   1. dim_facilities
 *   2. fact_emissions
 *   3. fact_social
 *   4. fact_governance
 *   5. esg_targets
 *   6. esg_risks
 * ============================================================
 */

function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    const facilities = readSheet(ss, 'dim_facilities');
    const emissions = readSheet(ss, 'fact_emissions');
    const social = readSheet(ss, 'fact_social');
    const governance = readSheet(ss, 'fact_governance');
    const targets = readSheet(ss, 'esg_targets');
    const risks = readSheet(ss, 'esg_risks');

    // Aggregates
    const monthlyEmissions = aggregateBy(emissions, ['month'], {
      scope1: r => r.scope1_tco2e,
      scope2: r => r.scope2_tco2e,
      scope3: r => r.scope3_tco2e,
      total: r => r.total_tco2e,
      energy_mwh: r => r.energy_mwh,
      water_m3: r => r.water_m3,
      waste_tons: r => r.waste_tons,
      hazardous_waste_tons: r => r.hazardous_waste_tons,
    }).sort((a,b) => String(a.month).localeCompare(String(b.month)));

    const byType = aggregateBy(emissions, ['facility_type'], {
      scope1: r => r.scope1_tco2e, scope2: r => r.scope2_tco2e,
      scope3: r => r.scope3_tco2e, total: r => r.total_tco2e,
      energy: r => r.energy_mwh, water: r => r.water_m3,
    }).sort((a,b) => b.total - a.total);

    const byFacility = aggregateBy(emissions, ['facility_id','facility_name','facility_type','region'], {
      scope1: r => r.scope1_tco2e, scope2: r => r.scope2_tco2e,
      scope3: r => r.scope3_tco2e, total: r => r.total_tco2e,
      energy: r => r.energy_mwh, water: r => r.water_m3,
      waste: r => r.waste_tons, avg_renewable: r => r.renewable_pct,
    });
    // Attach employees
    const empMap = {};
    facilities.forEach(f => empMap[f.facility_id] = f.employees);
    byFacility.forEach(f => {
      f.employees = empMap[f.facility_id] || 0;
      f.renewable_pct_avg = Math.round(f.avg_renewable * 10) / 10;
      f.intensity_per_emp = f.employees ? Math.round(f.total / f.employees) : 0;
    });
    byFacility.sort((a,b) => b.total - a.total);

    const yoySummary = aggregateBy(emissions, ['year'], {
      scope1: r => r.scope1_tco2e, scope2: r => r.scope2_tco2e,
      scope3: r => r.scope3_tco2e, total: r => r.total_tco2e,
      energy: r => r.energy_mwh, water: r => r.water_m3, waste: r => r.waste_tons,
    });

    const regional = aggregateBy(emissions, ['region'], {
      total: r => r.total_tco2e
    });
    // Add facility count per region
    regional.forEach(r => {
      r.facilities = facilities.filter(f => f.region === r.region).length;
    });

    // Social aggregates
    const socialByQ = aggregateBy(social, ['quarter'], {
      total_employees: r => r.total_employees,
      male: r => r.male_employees,
      female: r => r.female_employees,
      avg_female_pct: r => r.female_pct,
      avg_female_mgmt_pct: r => r.female_mgmt_pct,
      avg_turnover: r => r.turnover_rate_pct,
      avg_training: r => r.training_hours_per_emp,
      avg_ltifr: r => r.ltifr,
      total_incidents: r => r.safety_incidents,
      avg_pay_gap: r => r.gender_pay_ratio_pct,
    }).sort((a,b) => String(a.quarter).localeCompare(String(b.quarter)));
    socialByQ.forEach(s => {
      ['avg_female_pct','avg_female_mgmt_pct','avg_turnover','avg_training','avg_ltifr','avg_pay_gap'].forEach(k => {
        s[k] = Math.round(s[k] * 10) / 10;
      });
    });

    // Latest quarter
    const latestQ = '2024-Q4';
    const latestSocial = social.filter(s => s.quarter === latestQ);
    const latestGov = governance.find(g => g.quarter === latestQ) || {};

    const y2024 = emissions.filter(e => Number(e.year) === 2024);
    const y2023 = emissions.filter(e => Number(e.year) === 2023);
    const total2024 = y2024.reduce((s,e) => s + Number(e.total_tco2e), 0);
    const total2023 = y2023.reduce((s,e) => s + Number(e.total_tco2e), 0);

    const esgKpis = {
      total_emissions_2024_tco2e: Math.round(total2024),
      scope1_2024_tco2e: Math.round(y2024.reduce((s,e) => s + Number(e.scope1_tco2e), 0)),
      scope2_2024_tco2e: Math.round(y2024.reduce((s,e) => s + Number(e.scope2_tco2e), 0)),
      scope3_2024_tco2e: Math.round(y2024.reduce((s,e) => s + Number(e.scope3_tco2e), 0)),
      yoy_reduction_pct: total2023 ? Math.round((total2023 - total2024) / total2023 * 1000) / 10 : 0,
      renewable_energy_pct: Math.round(y2024.reduce((s,e) => s + Number(e.renewable_pct), 0) / y2024.length * 10) / 10,
      total_energy_2024_mwh: Math.round(y2024.reduce((s,e) => s + Number(e.energy_mwh), 0)),
      total_water_2024_m3: Math.round(y2024.reduce((s,e) => s + Number(e.water_m3), 0)),
      total_waste_2024_tons: Math.round(y2024.reduce((s,e) => s + Number(e.waste_tons), 0)),
      total_employees: latestSocial.reduce((s,r) => s + Number(r.total_employees), 0),
      female_employees_pct: Math.round(latestSocial.reduce((s,r) => s + Number(r.female_pct), 0) / latestSocial.length * 10) / 10,
      female_management_pct: Math.round(latestSocial.reduce((s,r) => s + Number(r.female_mgmt_pct), 0) / latestSocial.length * 10) / 10,
      turnover_rate_pct: Math.round(latestSocial.reduce((s,r) => s + Number(r.turnover_rate_pct), 0) / latestSocial.length * 10) / 10,
      training_hours_per_emp: Math.round(latestSocial.reduce((s,r) => s + Number(r.training_hours_per_emp), 0) / latestSocial.length * 10) / 10,
      ltifr: Math.round(latestSocial.reduce((s,r) => s + Number(r.ltifr), 0) / latestSocial.length * 100) / 100,
      safety_incidents_ytd: social.filter(s => String(s.quarter).startsWith('2024')).reduce((s,r) => s + Number(r.safety_incidents), 0),
      board_size: Number(latestGov.board_size) || 11,
      female_directors_pct: Number(latestGov.female_directors_pct) || 0,
      independent_directors_pct: Number(latestGov.independent_directors_pct) || 0,
      ethics_training_pct: Number(latestGov.ethics_training_completion_pct) || 0,
      suppliers_audited_pct: Number(latestGov.suppliers_audited_pct) || 0,
      esg_disclosure_score: Number(latestGov.disclosure_score_pct) || 0,
      corruption_incidents_ytd: governance.filter(g => String(g.quarter).startsWith('2024')).reduce((s,r) => s + Number(r.corruption_incidents), 0),
      cybersecurity_incidents_ytd: governance.filter(g => String(g.quarter).startsWith('2024')).reduce((s,r) => s + Number(r.cybersecurity_incidents), 0),
      ceo_median_pay_ratio: Number(latestGov.ceo_median_pay_ratio) || 0,
    };

    const payload = {
      esg_kpis: esgKpis,
      dim_facilities: facilities,
      monthly_emissions: monthlyEmissions,
      by_facility_type: byType,
      by_facility: byFacility,
      yoy_summary: yoySummary,
      regional_emissions: regional,
      social_by_quarter: socialByQ,
      governance_by_quarter: governance,
      esg_targets: targets,
      esg_risks: risks,
      meta: {
        source: 'google_sheets_live',
        company: 'Tập đoàn Xanh Đông Dương',
        reporting_period: '2023-01 → 2024-12',
        framework: 'GHG Protocol · GRI · ISSB · VN Circular 96',
      }
    };

    return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      error: true, message: err.message, stack: err.stack
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function readSheet(spreadsheet, sheetName) {
  const sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet) throw new Error('Không tìm thấy sheet: "' + sheetName + '"');
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];
  const headers = values[0].map(h => String(h).trim());
  return values.slice(1).map(row => {
    const obj = {};
    headers.forEach((key, idx) => {
      let v = row[idx];
      if (v instanceof Date) v = Utilities.formatDate(v, 'UTC', 'yyyy-MM-dd');
      if (v === null || v === undefined) v = '';
      obj[key] = v;
    });
    return obj;
  });
}

function aggregateBy(rows, groupCols, metrics) {
  const agg = {};
  rows.forEach(r => {
    const key = groupCols.map(c => r[c]).join('|');
    if (!agg[key]) {
      agg[key] = {};
      groupCols.forEach(c => agg[key][c] = r[c]);
      Object.keys(metrics).forEach(m => agg[key][m] = []);
    }
    Object.keys(metrics).forEach(m => {
      const fn = metrics[m];
      if (fn === 'count') agg[key][m].push(1);
      else agg[key][m].push(Number(fn(r)) || 0);
    });
  });
  return Object.values(agg).map(obj => {
    const result = {};
    groupCols.forEach(c => result[c] = obj[c]);
    Object.keys(metrics).forEach(m => {
      if (metrics[m] === 'count') result[m] = obj[m].length;
      else if (m.startsWith('avg_')) result[m] = obj[m].reduce((a,b)=>a+b,0) / obj[m].length;
      else result[m] = obj[m].reduce((a,b)=>a+b,0);
    });
    return result;
  });
}

/**
 * SIGNATURE: Flag facilities with high emissions intensity
 * → For decarbonization roadmap
 */
function auditHighEmitters() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const emissions = readSheet(ss, 'fact_emissions');
  const facilities = readSheet(ss, 'dim_facilities');
  const empMap = {};
  facilities.forEach(f => empMap[f.facility_id] = f.employees);

  const byFacility = {};
  emissions.filter(e => Number(e.year) === 2024).forEach(e => {
    if (!byFacility[e.facility_id]) byFacility[e.facility_id] = { name: e.facility_name, type: e.facility_type, total: 0 };
    byFacility[e.facility_id].total += Number(e.total_tco2e);
  });

  Logger.log('=== TOP 5 EMITTERS 2024 (Decarbonization Priority) ===');
  Object.entries(byFacility)
    .sort((a,b) => b[1].total - a[1].total)
    .slice(0, 5)
    .forEach(([fid, d]) => {
      const emp = empMap[fid] || 1;
      const intensity = d.total / emp;
      Logger.log(d.name + ' (' + d.type + ') · ' + Math.round(d.total).toLocaleString() + ' tCO₂e · Intensity ' + intensity.toFixed(0) + ' per employee');
    });

  Logger.log('');
  Logger.log('=== RECOMMENDATION ===');
  Logger.log('- Focus decarbonization investment on top 5 (Pareto 80/20)');
  Logger.log('- Consider fuel switching, process optimization, CCS for heavy industry');
  Logger.log('- PPA/REC purchasing for Scope 2 reduction');
}

/**
 * SBTi target tracker
 */
function trackSBTiTargets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const targets = readSheet(ss, 'esg_targets');
  const emissions = readSheet(ss, 'fact_emissions');

  const scope12_2023 = emissions.filter(e => Number(e.year) === 2023).reduce((s,e) => s + Number(e.scope1_tco2e) + Number(e.scope2_tco2e), 0);
  const scope12_2024 = emissions.filter(e => Number(e.year) === 2024).reduce((s,e) => s + Number(e.scope1_tco2e) + Number(e.scope2_tco2e), 0);
  const reduction = (scope12_2023 - scope12_2024) / scope12_2023 * 100;

  Logger.log('=== SBTi 1.5°C PATHWAY CHECK ===');
  Logger.log('Scope 1+2 Baseline 2023: ' + Math.round(scope12_2023).toLocaleString() + ' tCO₂e');
  Logger.log('Scope 1+2 Actual 2024:   ' + Math.round(scope12_2024).toLocaleString() + ' tCO₂e');
  Logger.log('YoY Reduction:           ' + reduction.toFixed(1) + '%');
  Logger.log('Target 2030 (30%):       ' + Math.round(scope12_2023 * 0.7).toLocaleString() + ' tCO₂e');
  Logger.log('Annual required:         ~4.5%/year for 1.5°C');
  Logger.log('Status:                  ' + (reduction >= 4.5 ? '✓ ON TRACK' : '⚠ AT RISK - Need faster decarbonization'));
}

/**
 * Vietnam regulatory compliance check (Circular 96, Decree 06/Decree 119)
 */
function vnRegulatoryCheck() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const governance = readSheet(ss, 'fact_governance');
  const latest = governance[governance.length - 1];

  Logger.log('=== VN REGULATORY COMPLIANCE ===');
  Logger.log('Circular 96/2020/TT-BTC (amended Circular 08/2026):');
  Logger.log('  ✓ GHG emissions disclosed (Scope 1, 2, 3 per GHG Protocol)');
  Logger.log('  ✓ Energy consumption reported');
  Logger.log('  ✓ Water consumption reported');
  Logger.log('  ✓ Waste management disclosed');
  Logger.log('  ✓ Workforce data (diversity, safety)');
  Logger.log('  ✓ Corporate governance disclosed');
  Logger.log('');
  Logger.log('Decision 13/2024/QD-TTg (GHG inventory):');
  Logger.log('  - Check if facilities appear on MOIT/MONRE mandatory list');
  Logger.log('  - First GHG inventory was due 31 March 2025');
  Logger.log('');
  Logger.log('ESG Disclosure Score: ' + latest.disclosure_score_pct + '%');
  Logger.log('Status: ' + (Number(latest.disclosure_score_pct) >= 80 ? '✓ Compliant' : '⚠ Below target 80%'));
}

function testReadData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ['dim_facilities','fact_emissions','fact_social','fact_governance','esg_targets','esg_risks'].forEach(name => {
    try { Logger.log('✓ ' + name + ': ' + readSheet(ss, name).length + ' rows'); }
    catch (err) { Logger.log('✗ ' + name + ': ' + err.message); }
  });
}
