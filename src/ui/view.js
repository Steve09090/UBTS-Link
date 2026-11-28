import { BLOOD_TYPES, LOW_STOCK_THRESHOLD, NAVIGATION, PAGE_TITLES, ROLES, formatDate, formatDateTime, today } from '../domain/constants.js';
import { DEMO_ACCOUNTS } from '../domain/demo-accounts.js';

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

// Professional SVG Icon Library (Zero Emojis)
export const ICONS = {
  logo: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.25C12 2.25 5.5 10.15 5.5 15.25a6.5 6.5 0 0 0 13 0C18.5 10.15 12 2.25 12 2.25Z" fill="#d71920" stroke="#ffffff" stroke-width="1"/><path d="M12 12v6M9 15h6" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  overview: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`,
  hub: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`,
  inventory: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
  scan: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8v8"/><path d="M12 8v8"/><path d="M17 8v8"/></svg>`,
  requisitions: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/><path d="M15 3v5h5"/><path d="m9 14 2 2 4-4"/></svg>`,
  requests: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z"/><path d="M15 3v5h5"/><path d="m9 14 2 2 4-4"/></svg>`,
  alerts: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`,
  reports: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>`,
  availability: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6"/><path d="M8 11h6"/></svg>`,
  facilities: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  audit: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  droplet: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
  check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>`,
  chevronRight: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>`,
  download: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  warning: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  info: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
  refresh: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M3 21v-5h5"/></svg>`
};

const statusLabel = status => ({
  in_stock: 'In stock',
  in_transit: 'In transit',
  awaiting_scan: 'Awaiting scan',
  dispensed: 'Dispensed',
  expired: 'Expired',
  quarantined: 'Quarantined',
  awaiting_facility_review: 'Facility review',
  awaiting_hub_review: 'Hub review',
  approved: 'Approved',
  rejected: 'Rejected',
  dispatched: 'Dispatched',
  fulfilled: 'Fulfilled',
  received: 'Received'
}[status] || status.replace(/_/g, ' '));

const statusClass = status =>
  ['in_stock', 'approved', 'fulfilled', 'received'].includes(status) ? 'good' :
  ['rejected', 'expired', 'quarantined'].includes(status) ? 'bad' :
  ['awaiting_facility_review', 'awaiting_hub_review', 'awaiting_scan'].includes(status) ? 'warn' : 'info';

const pill = (status, label = statusLabel(status)) =>
  `<span class="pill ${statusClass(status)}">${escapeHtml(label)}</span>`;

const bloodBadge = type => {
  const isUniversal = type === 'O-' || type === 'AB+';
  const tag = type === 'O-' ? 'Universal Donor' : type === 'AB+' ? 'Universal Recipient' : '';
  return `<span class="blood ${isUniversal ? 'universal' : ''}" title="${tag}">${escapeHtml(type)}</span>`;
};

const urgencyPill = urgency => {
  if (urgency === 'emergency') return `<span class="pill bad pulse-emergency"><span class="pulse-dot"></span>Emergency</span>`;
  if (urgency === 'urgent') return `<span class="pill warn pulse-warning"><span class="pulse-dot"></span>Urgent</span>`;
  return `<span class="pill info">Routine</span>`;
};

const button = (action, label, kind = 'secondary', data = '') =>
  `<button class="btn btn-${kind} btn-small" data-action="${action}" ${data}>${label}</button>`;

const heading = (eyebrow, title, description, actions = '') => `
  <header class="page-head">
    <div>
      <div class="eyebrow">${eyebrow}</div>
      <h1>${title}</h1>
      ${description ? `<p>${description}</p>` : ''}
    </div>
    ${actions ? `<div class="actions">${actions}</div>` : ''}
  </header>
`;

const panel = (title, note, body, action = '') =>
  `<section class="panel"><div class="panel-head"><div><span class="panel-title">${title}</span>${note ? ` <span class="panel-note">· ${note}</span>` : ''}</div>${action}</div>${body}</section>`;

const metricIcons = {
  'Available Safe Units': ICONS.droplet,
  'Below Reorder Threshold': ICONS.warning,
  'Expiring Within 7 Days': ICONS.audit,
  'Active Facility Alerts': ICONS.alerts,
  'Total Hub Stock': ICONS.droplet,
  'Awaiting Hub Review': ICONS.requests,
  'Hospitals Served': ICONS.facilities,
  'Network Stock Alerts': ICONS.alerts,
  'Available Safe Stock': ICONS.droplet,
  'Expired / Unavailable': ICONS.warning,
  'In Transit / Quarantined': ICONS.warning,
  'Requisition Records': ICONS.requisitions
};

const metric = (label, value, note, kind = '') => `
  <article class="metric ${kind}">
    <div class="metric-top">
      <div class="metric-label">${label}</div>
      <span class="metric-icon" aria-hidden="true">${metricIcons[label] || ICONS.info}</span>
    </div>
    <div class="metric-value">${value}</div>
    <div class="metric-note">${note}</div>
  </article>
`;

function daysUntil(dateString) {
  const diffTime = new Date(`${dateString}T00:00:00`) - new Date(`${today()}T00:00:00`);
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

function expiryBadge(expiryDate) {
  const days = daysUntil(expiryDate);
  if (days < 0) return `<span class="pill bad">Expired (${formatDate(expiryDate)})</span>`;
  if (days === 0) return `<span class="pill bad pulse-emergency"><span class="pulse-dot"></span>Expires Today</span>`;
  if (days <= 7) return `<span class="pill warn pulse-warning"><span class="pulse-dot"></span>${days}d left (${formatDate(expiryDate)})</span>`;
  return `<span class="pill info">${days}d left</span>`;
}

// -----------------------------------------------------------------------
// Stock Table
// -----------------------------------------------------------------------
function renderStockTable(units, facilities, isHospitalOfficer = false) {
  const rows = units.slice(0, 120).map(unit => {
    const facility = facilities.find(item => item.id === unit.facilityId);
    return `
      <tr>
        <td>
          <button class="link-btn" data-action="inspect-unit" data-barcode="${escapeHtml(unit.barcode)}" title="Inspect unit details">
            <strong>${escapeHtml(unit.barcode)}</strong>
          </button>
        </td>
        <td>${bloodBadge(unit.bloodType)}</td>
        <td>${escapeHtml(unit.component)}</td>
        <td>${escapeHtml(facility?.name || '—')}</td>
        <td>${expiryBadge(unit.expiryDate)}</td>
        <td>${pill(unit.viralTestStatus === 'negative' ? 'in_stock' : unit.viralTestStatus === 'pending' ? 'awaiting_hub_review' : 'rejected', unit.viralTestStatus)}</td>
        <td>${pill(unit.status)}</td>
        <td>
          <div class="actions">
            <button class="btn btn-secondary btn-small" data-action="inspect-unit" data-barcode="${escapeHtml(unit.barcode)}">Inspect</button>
            ${isHospitalOfficer && unit.status === 'in_stock' ? `<button class="btn btn-primary btn-small" data-action="prefill-dispense" data-barcode="${escapeHtml(unit.barcode)}">Dispense</button>` : ''}
          </div>
        </td>
      </tr>
    `;
  }).join('');

  return `
    <div class="table-scroll">
      <table>
        <thead>
          <tr>
            <th>IST-128 Barcode</th>
            <th>Blood Group</th>
            <th>Component</th>
            <th>Location</th>
            <th>Expiry Status</th>
            <th>Viral Screening</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${rows || `<tr><td colspan="8" class="empty">No blood units match the current filter or search criteria.</td></tr>`}
        </tbody>
      </table>
    </div>
  `;
}

function renderGroupedStockTables(units, facilities, isHospitalOfficer) {
  return BLOOD_TYPES.map(type => {
    const groupUnits = units.filter(unit => unit.bloodType === type);
    const availableCount = groupUnits.filter(unit => unit.status === 'in_stock' && unit.viralTestStatus === 'negative' && unit.expiryDate > today()).length;
    return `
      <details class="blood-group-accordion">
        <summary class="blood-group-trigger">
          <span>${bloodBadge(type)} <strong>Blood Group ${type}</strong></span>
          <span><strong>${availableCount}</strong> available · ${groupUnits.length} shown</span>
        </summary>
        ${renderStockTable(groupUnits, facilities, isHospitalOfficer)}
      </details>
    `;
  }).join('');
}

// -----------------------------------------------------------------------
// Requests Table
// -----------------------------------------------------------------------
function renderRequests(requests, state, session, showActions) {
  const rows = requests.map(request => {
    const facility = state.facilities.find(item => item.id === request.facilityId);
    const staff = state.staff.find(item => item.id === request.staffId);
    let actions = '<span class="muted">—</span>';

    if (showActions && session.role === 'hospital_officer' && request.status === 'awaiting_facility_review') {
      actions = `
        <div class="actions">
          ${button('facility-approve', 'Approve', 'primary', `data-id="${escapeHtml(request.id)}"`)}
          ${button('facility-reject', 'Reject', 'danger', `data-id="${escapeHtml(request.id)}"`)}
        </div>
      `;
    }
    if (showActions && session.role === 'hub_staff' && request.status === 'awaiting_hub_review') {
      actions = `
        <div class="actions">
          ${button('hub-approve', 'Approve', 'primary', `data-id="${escapeHtml(request.id)}"`)}
          ${button('hub-reject', 'Reject', 'danger', `data-id="${escapeHtml(request.id)}"`)}
        </div>
      `;
    }
    if (showActions && session.role === 'hub_staff' && request.status === 'approved') {
      actions = button('dispatch', 'Dispatch units', 'primary', `data-id="${escapeHtml(request.id)}"`);
    }
    if (showActions && session.role === 'hospital_officer' && request.status === 'dispatched' && request.facilityId === session.facilityId) {
      actions = button('receive', 'Confirm receipt', 'primary', `data-id="${escapeHtml(request.id)}"`);
    }

    return `
      <tr>
        <td>
          <strong>${escapeHtml(request.id)}</strong>
          ${request.automated ? '<div class="pill info" style="font-size:9px; padding:1px 5px; margin-top:2px;">Auto-generated</div>' : ''}
        </td>
        <td>${escapeHtml(facility?.name || '—')}</td>
        <td>${bloodBadge(request.bloodType)}</td>
        <td class="qty">${request.unitsRequested} units</td>
        <td>${urgencyPill(request.urgency)}</td>
        <td style="font-size:11.5px; color:var(--muted);">${formatDateTime(request.requestTime)}</td>
        <td>${pill(request.status)}</td>
        <td style="font-size:11.5px;">${escapeHtml(staff?.name || 'Stock Alert')}</td>
        <td>${actions}</td>
      </tr>
    `;
  }).join('');

  return `
    <div class="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Request ID</th>
            <th>Facility</th>
            <th>Group</th>
            <th>Quantity</th>
            <th>Urgency</th>
            <th>Requested At</th>
            <th>Status</th>
            <th>Requester</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${rows || '<tr><td colspan="9" class="empty">No requisitions in this queue.</td></tr>'}
        </tbody>
      </table>
    </div>
  `;
}

// -----------------------------------------------------------------------
// Alerts List
// -----------------------------------------------------------------------
function renderAlerts(alerts, state) {
  const rows = alerts.filter(alert => !alert.resolvedAt).slice(0, 30).map(alert => `
    <div class="alert-row">
      <span class="alert-dot ${alert.type === 'expiry' ? 'expiry' : ''}"></span>
      <div>
        <div class="alert-title">${escapeHtml(alert.title)}</div>
        <div class="alert-detail">${escapeHtml(alert.detail)} · ${escapeHtml(state.facilities.find(item => item.id === alert.facilityId)?.name || '')}</div>
      </div>
      <div class="actions">
        ${alert.type === 'low_stock' ? `<button class="btn btn-reorder" data-action="quick-reorder" data-blood-type="${alert.title.split(' ')[1] || 'O-'}">Reorder</button>` : ''}
        <span class="demo-label">${escapeHtml(alert.type.replace('_', ' '))}</span>
      </div>
    </div>
  `).join('');

  return rows || '<div class="empty">No active workflow or stock notifications for this account.</div>';
}

function canViewAlert(alert, session) {
  if (alert.recipientRole && alert.recipientRole !== session.role) return false;
  if (alert.recipientStaffId && alert.recipientStaffId !== session.staffId) return false;
  return session.role === 'hub_staff' || alert.facilityId === session.facilityId;
}

// -----------------------------------------------------------------------
// Audit Events List
// -----------------------------------------------------------------------
function renderEvents(events) {
  const rows = events.slice(0, 30).map(event => `
    <div class="log-row">
      <span class="log-time">${formatDateTime(event.timestamp)}</span>
      <div>
        <strong>${escapeHtml(event.eventType.toUpperCase())}</strong> · <span class="blood" style="min-width:28px; height:20px; font-size:10.5px;">${escapeHtml(event.unit?.bloodType || '—')}</span> ${escapeHtml(event.unit?.barcode || event.unitId)}
        <div class="log-detail">${escapeHtml(event.facility?.name || '')} · Recorded by ${escapeHtml(event.staff?.name || 'System')}</div>
      </div>
      ${pill(event.eventType === 'intake' ? 'in_stock' : event.eventType === 'dispense' ? 'dispensed' : event.eventType === 'transfer' ? 'in_transit' : 'expired', event.eventType)}
    </div>
  `).join('');

  return rows || '<div class="empty">No scan events recorded yet.</div>';
}

// -----------------------------------------------------------------------
// 1. Hospital Overview Page
// -----------------------------------------------------------------------
function overviewPage(state, session) {
  const facility = state.facilities.find(item => item.id === session.facilityId);
  const units = state.units.filter(unit => unit.facilityId === session.facilityId);
  const stock = units.filter(unit => unit.status === 'in_stock' && unit.expiryDate > today());
  const expiring = stock.filter(unit => unit.expiryDate <= new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10));
  const requests = state.requisitions.filter(item => item.facilityId === session.facilityId).slice(0, 6);
  const alerts = state.alerts.filter(item => canViewAlert(item, session) && !item.resolvedAt).slice(0, 5);

  const groupRows = BLOOD_TYPES.map(type => {
    const count = stock.filter(unit => unit.bloodType === type).length;
    const isCritical = count <= 2;
    const isLow = count <= LOW_STOCK_THRESHOLD;
    const pct = Math.min(100, Math.round((count / 15) * 100));
    const statusType = isCritical ? 'critical' : isLow ? 'low' : 'safe';
    const hasOpenReq = state.requisitions.some(req => req.facilityId === session.facilityId && req.bloodType === type && !['rejected', 'fulfilled'].includes(req.status));

    return `
      <tr>
        <td>${bloodBadge(type)}</td>
        <td class="qty">${count} units</td>
        <td>
          <div class="stock-bar-wrap">
            <div class="stock-bar-track">
              <div class="stock-bar-fill ${statusType}" style="width: ${pct}%;"></div>
            </div>
            <span style="font-size: 11px; font-weight: 700; min-width: 30px;">${count}/15</span>
          </div>
        </td>
        <td>
          ${isCritical ? '<span class="pill bad pulse-emergency"><span class="pulse-dot"></span>Critical</span>' : isLow ? '<span class="pill warn pulse-warning"><span class="pulse-dot"></span>Low Stock</span>' : '<span class="pill good">Optimal</span>'}
        </td>
        <td>
          ${hasOpenReq ? '<span class="pill info">Request In-Flight</span>' : `<button class="btn btn-reorder" data-action="quick-reorder" data-blood-type="${type}">Reorder ${type}</button>`}
        </td>
      </tr>
    `;
  }).join('');

  return `
    ${heading('Hospital Operations', 'Local Stock Dashboard', `${escapeHtml(facility?.name || 'Hospital')} · Blood Bank & Emergency Visibility`, `
      <button class="btn btn-secondary" data-page="scan">Quick Scan Station</button>
      <button class="btn btn-primary" data-action="open-request">＋ New Requisition</button>
    `)}

    ${alerts.length > 0 ? `
      <div class="alert-banner warning">
        <div style="display:flex; align-items:center; gap:8px;">
          <span style="display:flex;">${ICONS.warning}</span>
          <div>
            <strong>Notice: ${alerts.length} active inventory alerts require review</strong>
            <span style="color:var(--amber-800); margin-left:6px;">Units expiring within 7 days or falling below safety thresholds.</span>
          </div>
        </div>
        <button class="btn btn-secondary btn-small" data-page="alerts">View All Alerts &rarr;</button>
      </div>
    ` : ''}

    <section class="metrics">
      ${metric('Available Safe Units', stock.length, 'Verified screened units in storage', '')}
      ${metric('Below Reorder Threshold', BLOOD_TYPES.filter(type => stock.filter(unit => unit.bloodType === type).length <= LOW_STOCK_THRESHOLD).length, `Reorder threshold: <strong>${LOW_STOCK_THRESHOLD} units</strong>`, 'warning')}
      ${metric('Expiring Within 7 Days', expiring.length, 'Prioritize FIFO issue protocol', expiring.length ? 'warning' : '')}
      ${metric('Active Facility Alerts', alerts.length, 'Stock depletions & shelf-life notices', alerts.length ? 'danger' : '')}
    </section>

    <div class="columns">
      ${panel('Stock by Blood Group', `Automatic UBTS Hub requisition at ${LOW_STOCK_THRESHOLD} safe units or fewer`, `
        <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Group</th>
                <th>Available</th>
                <th>Capacity Gauge</th>
                <th>Level</th>
                <th>Reorder</th>
              </tr>
            </thead>
            <tbody>
              ${groupRows}
            </tbody>
          </table>
        </div>
      `, `<button class="link-btn" data-page="inventory">Full inventory &rarr;</button>`)}

      ${panel('Active Requisitions', 'Approval and fulfillment status', renderRequests(requests, state, session, false), `<button class="link-btn" data-page="requisitions">All requisitions &rarr;</button>`)}
    </div>

    ${panel('Priority Alerts & Expiry Warnings', 'Immediate items requiring technician attention', renderAlerts(alerts, state), `<button class="link-btn" data-page="alerts">Alert inbox &rarr;</button>`)}
  `;
}

// -----------------------------------------------------------------------
// 2. Inventory Page
// -----------------------------------------------------------------------
function inventoryPage(state, session, query, filterBlood = 'all', filterStatus = 'all') {
  const facility = state.facilities.find(item => item.id === session.facilityId);
  const scope = state.units.filter(unit => unit.facilityId === session.facilityId);

  let filtered = scope.filter(unit => {
    const matchesQuery = !query || `${unit.barcode} ${unit.bloodType} ${unit.status} ${unit.component}`.toLowerCase().includes(query.toLowerCase());
    const matchesBlood = filterBlood === 'all' || unit.bloodType === filterBlood;
    const matchesStatus =
      filterStatus === 'all' ? true :
      filterStatus === 'in_stock' ? unit.status === 'in_stock' && unit.expiryDate > today() :
      filterStatus === 'expiring' ? unit.status === 'in_stock' && daysUntil(unit.expiryDate) <= 7 && daysUntil(unit.expiryDate) >= 0 :
      filterStatus === 'quarantined' ? unit.status === 'quarantined' || unit.viralTestStatus !== 'negative' :
      filterStatus === 'expired' ? unit.status === 'expired' || unit.expiryDate <= today() : true;

    return matchesQuery && matchesBlood && matchesStatus;
  });

  return `
    ${heading('Inventory Records', 'Blood Unit Inventory', `${escapeHtml(facility?.name || 'Facility')} · Unit-level tracking and cold-chain compliance`, `
      <button class="btn btn-secondary btn-small" data-action="export-inventory">${ICONS.download} Export CSV</button>
      <button class="btn btn-primary btn-small" data-page="scan">＋ Scan New Unit</button>
    `)}

    <section class="panel">
      <div class="panel-head">
        <div>
          <span class="panel-title">${escapeHtml(facility?.name || 'Facility')} Stock</span>
          <span class="panel-note">· ${filtered.length} of ${scope.length} total units</span>
        </div>
        <div class="toolbar">
          <input class="search" id="inventory-search" type="search" value="${escapeHtml(query)}" placeholder="Search barcode, group..." aria-label="Search inventory">
          <select class="select" id="inventory-status-filter" data-action="change-status-filter">
            <option value="all" ${filterStatus === 'all' ? 'selected' : ''}>All Statuses</option>
            <option value="in_stock" ${filterStatus === 'in_stock' ? 'selected' : ''}>Safe in Stock</option>
            <option value="expiring" ${filterStatus === 'expiring' ? 'selected' : ''}>Expiring Soon (≤7d)</option>
            <option value="quarantined" ${filterStatus === 'quarantined' ? 'selected' : ''}>Quarantined</option>
            <option value="expired" ${filterStatus === 'expired' ? 'selected' : ''}>Expired / Inactive</option>
          </select>
        </div>
      </div>

      <div class="blood-group-list">
        ${renderGroupedStockTables(filtered, state.facilities, session.role === 'hospital_officer')}
      </div>
    </section>
  `;
}

// -----------------------------------------------------------------------
// 3. Scan Station Page
// -----------------------------------------------------------------------
function scanPage(state, session, lastScannedResult) {
  const groups = BLOOD_TYPES.map(type => `<option value="${type}">${type}</option>`).join('');
  const facilityUnits = state.units.filter(u => u.facilityId === session.facilityId);
  const dispensableUnits = facilityUnits.filter(u => u.status === 'in_stock' && u.viralTestStatus === 'negative' && u.expiryDate > today()).slice(0, 4);
  const expiredUnits = facilityUnits.filter(u => ['in_stock', 'expired'].includes(u.status) && u.expiryDate <= today()).slice(0, 4);
  const receivedContainers = (state.receivedContainers || []).filter(item => item.facilityId === session.facilityId);
  const pendingContainers = receivedContainers.filter(item => item.scannedUnitIds.length < item.unitIds.length);

  return `
    ${heading('Hospital Scan Station', 'ISBT-128 Barcode Scanner & Intake', 'Optical barcode image processing, hardware scanner emulation, and stock movements.')}

    <!-- Optical Barcode Image Scanner Section -->
    <section class="panel" id="optical-scanner-panel">
      <div class="panel-head">
        <div>
          <span class="panel-title">ISBT-128 Optical Barcode Image Scanner</span>
          <span class="panel-note">· Upload or drag-and-drop a barcode label image to decode Code 128 and extract donation data</span>
        </div>
        <div class="actions">
          <button type="button" class="btn btn-secondary btn-small" data-action="test-sample-label" data-type="O-">Test O- Label</button>
          <button type="button" class="btn btn-secondary btn-small" data-action="test-sample-label" data-type="A+">Test A+ Label</button>
          <button type="button" class="btn btn-secondary btn-small" data-action="download-sample-label">${ICONS.download} Download Test PNG</button>
        </div>
      </div>

      <div class="panel-body">
        <div class="dropzone" id="barcode-dropzone" tabindex="0" role="button" aria-label="Upload or drop barcode image file">
          <input type="file" id="barcode-file-input" accept="image/png, image/jpeg, image/webp" style="display:none;">
          <div class="dropzone-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          </div>
          <div class="dropzone-text">
            <strong>Click to upload barcode image</strong> or drag and drop a label photo here
          </div>
          <div class="dropzone-hint">
            Supports PNG, JPG, WEBP &middot; Decodes ISBT-128 Code 128 symbology &middot; Automatically extracts DIN, blood group, component, expiry, and screening status
          </div>
        </div>

        ${lastScannedResult ? `
          <div class="scanned-result-container" id="scanned-result-view">
            <div class="scan-preview-column">
              <div class="scan-preview-header">
                <span class="pill good">Decoded: ${lastScannedResult.method === 'hardware_barcode_detector' ? 'Hardware / BarcodeDetector' : 'Optical 1D Analyzer'}</span>
                <button type="button" class="link-btn" data-action="clear-scan-result" title="Clear scan result">Clear</button>
              </div>
              <div class="scan-img-box">
                <img src="${lastScannedResult.previewUrl}" alt="Scanned Barcode Preview" class="scanned-preview-img">
                <div class="scan-laser-animated"></div>
              </div>
            </div>

            <div class="scan-data-column">
              <div class="extracted-head">
                <span class="eyebrow" style="color:var(--brand-700);">Extracted Clinical Data Elements</span>
                <div class="extracted-barcode-title">
                  <code>${escapeHtml(lastScannedResult.barcode)}</code>
                  ${lastScannedResult.isKnownUnit
                    ? `<span class="pill good">In Facility Stock (${escapeHtml(lastScannedResult.facilityName)})</span>`
                    : `<span class="pill info">New Incoming Unit</span>`}
                </div>
              </div>

              <div class="extracted-grid">
                <div class="extracted-card">
                  <span class="extracted-label">Blood Group</span>
                  <div class="extracted-value">${bloodBadge(lastScannedResult.bloodType)}</div>
                </div>
                <div class="extracted-card">
                  <span class="extracted-label">Component</span>
                  <div class="extracted-value">${escapeHtml(lastScannedResult.component)}</div>
                </div>
                <div class="extracted-card">
                  <span class="extracted-label">Collection Date</span>
                  <div class="extracted-value">${formatDate(lastScannedResult.collectionDate)}</div>
                </div>
                <div class="extracted-card">
                  <span class="extracted-label">Expiry Date</span>
                  <div class="extracted-value">${expiryBadge(lastScannedResult.expiryDate)}</div>
                </div>
                <div class="extracted-card">
                  <span class="extracted-label">Viral Screening</span>
                  <div class="extracted-value">${pill(lastScannedResult.viralTestStatus === 'negative' ? 'in_stock' : 'bad', lastScannedResult.viralTestStatus)}</div>
                </div>
                <div class="extracted-card">
                  <span class="extracted-label">Current Status</span>
                  <div class="extracted-value">${pill(lastScannedResult.status)}</div>
                </div>
              </div>

              <div class="extracted-actions">
                <button type="button" class="btn btn-primary btn-small" data-action="apply-scan-intake"
                  data-barcode="${escapeHtml(lastScannedResult.barcode)}"
                  data-type="${escapeHtml(lastScannedResult.bloodType)}"
                  data-component="${escapeHtml(lastScannedResult.component)}"
                  data-collection="${escapeHtml(lastScannedResult.collectionDate)}"
                  data-expiry="${escapeHtml(lastScannedResult.expiryDate)}">
                  &rarr; Load into Intake Form
                </button>
                <button type="button" class="btn btn-secondary btn-small" data-action="apply-scan-dispense" data-barcode="${escapeHtml(lastScannedResult.barcode)}">
                  &rarr; Load into Barcode Checkout
                </button>
                ${lastScannedResult.isKnownUnit ? `
                  <button type="button" class="btn btn-secondary btn-small" data-action="inspect-unit" data-barcode="${escapeHtml(lastScannedResult.barcode)}">
                    Inspect Unit Record
                  </button>
                ` : ''}
              </div>
            </div>
          </div>
        ` : ''}
      </div>
    </section>

    ${panel('Received Container Queue', `${pendingContainers.length} container${pendingContainers.length === 1 ? '' : 's'} awaiting unit scans`, pendingContainers.length ? `
      <div class="container-queue">
        ${pendingContainers.map(container => {
          const receivedCount = container.unitIds.length;
          const scannedCount = container.scannedUnitIds.length;
          const remainingCount = receivedCount - scannedCount;
          const opened = Boolean(container.openedAt);
          const hasSimulationBarcodes = container.unitIds.every(unitId => container.simulationBarcodes?.some(entry => entry.unitId === unitId));
          return `
            <article class="container-queue-card">
              <div class="container-queue-head">
                <div>
                  <strong>${escapeHtml(container.id)}</strong>
                  <div class="panel-note">Requisition ${escapeHtml(container.requestId)} · Received ${formatDateTime(container.receivedAt)}</div>
                </div>
                ${button('open-received-container', opened ? hasSimulationBarcodes ? 'Container opened' : 'Generate simulation barcodes' : 'Open container', opened && hasSimulationBarcodes ? 'secondary' : 'primary', `data-id="${escapeHtml(container.id)}" ${opened && hasSimulationBarcodes ? 'disabled' : ''}`)}
              </div>
              <div class="container-queue-counts">
                <span><strong>${receivedCount}</strong> units received</span>
                <span><strong>${scannedCount}</strong> scanned</span>
                <span><strong>${remainingCount}</strong> awaiting scan</span>
              </div>
              ${opened ? `
                <div class="container-simulation-list">
                  <span class="panel-note">Download the unique, one-time demo barcodes to use while scanning this container.</span>
                  <button type="button" class="btn btn-secondary btn-small" data-action="download-container-barcodes" data-id="${escapeHtml(container.id)}">Download barcode list (.txt)</button>
                </div>
                <form class="container-scan-form" data-container-id="${escapeHtml(container.id)}">
                  <input type="hidden" name="containerId" value="${escapeHtml(container.id)}">
                  <label for="container-barcode-${escapeHtml(container.id)}">Scan a unit barcode from this container</label>
                  <div class="toolbar">
                    <input id="container-barcode-${escapeHtml(container.id)}" name="barcode" placeholder="Scan or enter unit barcode" required autocomplete="off">
                    <button class="btn btn-primary btn-small" type="submit">Record unit scan</button>
                  </div>
                  <div class="form-error" role="alert"></div>
                </form>
              ` : '<div class="panel-note">Open this container to begin scanning its received units.</div>'}
            </article>
          `;
        }).join('')}
      </div>
    ` : '<div class="empty">No received containers are awaiting unit scans.</div>')}

    <div class="split-forms">
      <!-- Intake Form Panel -->
      <section class="panel">
        <div class="panel-head">
          <div>
            <span class="panel-title">Barcode Unit Intake</span>
            <span class="panel-note">· Register screened unit into facility stock</span>
          </div>
          <button type="button" class="btn btn-secondary btn-small" data-action="generate-barcode">${ICONS.refresh} Auto-Fill Sample</button>
        </div>

        <form id="intake-form" class="panel-body">
          <div class="scan-box">
            <div class="scan-laser"></div>
            <div class="barcode-sim"></div>
          </div>

          <div class="scan-mark">
            <span class="scan-dot"></span>
            <span>Scanner ready · Focus field or click <em>Auto-Fill Sample</em></span>
          </div>

          <div class="form-grid">
            <div class="field full">
              <label for="intake-barcode">IST-128 Barcode</label>
              <input id="intake-barcode" name="barcode" placeholder="Scan barcode or type IST128-..." required autocomplete="off">
            </div>

            <div class="field">
              <label for="intake-type">Blood Group</label>
              <select id="intake-type" name="bloodType">${groups}</select>
            </div>

            <div class="field">
              <label for="intake-component">Component</label>
              <select id="intake-component" name="component">
                <option value="Whole blood">Whole blood</option>
                <option value="Red blood cells">Red blood cells</option>
                <option value="Platelets">Platelets</option>
                <option value="Plasma">Plasma</option>
              </select>
            </div>

            <div class="field">
              <label for="intake-collected">Collection Date</label>
              <input id="intake-collected" name="collectionDate" type="date" value="${today()}">
            </div>

            <div class="field">
              <label for="intake-expiry">Expiry Date</label>
              <input id="intake-expiry" name="expiryDate" type="date">
            </div>

            <div class="field full">
              <label for="intake-viral">Viral Screening Result</label>
              <select id="intake-viral" name="viralTestStatus">
                <option value="negative">Negative / Cleared for transfusion</option>
                <option value="pending">Pending laboratory confirmation</option>
                <option value="positive">Positive / Quarantine immediately</option>
              </select>
            </div>
          </div>

          <div class="form-error" id="intake-error" role="alert"></div>

          <div class="form-actions">
            <button class="btn btn-primary" type="submit">＋ Receive Unit into Stock</button>
          </div>
        </form>
      </section>

      <!-- Barcode Checkout Panel -->
      <section class="panel">
        <div class="panel-head">
          <div>
            <span class="panel-title">Barcode Checkout</span>
            <span class="panel-note">· Dispense a safe unit or check out one that has expired</span>
          </div>
        </div>

        <form id="movement-form" class="panel-body">
          <div class="scan-box">
            <div class="scan-laser"></div>
            <div class="barcode-sim"></div>
          </div>

          <div class="scan-mark">
            <span class="scan-dot"></span>
            <span>Scan or enter the barcode of a unit held at this facility</span>
          </div>

          <p class="panel-note">Dispensing requires cleared screening and an expiry date after today. Expired checkout is allowed only on or after the unit's expiry date.</p>

          ${dispensableUnits.length > 0 ? `
            <div style="margin-bottom:10px;">
              <span class="filter-label">Ready to dispense:</span>
              <div class="quick-scan-chips">
                ${dispensableUnits.map(u => `
                  <button type="button" class="chip" data-action="select-stock-barcode" data-event-type="dispense" data-barcode="${escapeHtml(u.barcode)}">
                    ${escapeHtml(u.barcode)} (${escapeHtml(u.bloodType)})
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          ${expiredUnits.length > 0 ? `
            <div style="margin-bottom:10px;">
              <span class="filter-label">Expired units to check out:</span>
              <div class="quick-scan-chips">
                ${expiredUnits.map(u => `
                  <button type="button" class="chip" data-action="select-stock-barcode" data-event-type="expire" data-barcode="${escapeHtml(u.barcode)}">
                    ${escapeHtml(u.barcode)} (${escapeHtml(u.bloodType)})
                  </button>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <div class="form-grid">
            <div class="field full">
              <label for="movement-barcode">Unit Barcode</label>
              <input id="movement-barcode" name="barcode" placeholder="Scan or enter unit barcode" required autocomplete="off">
            </div>

            <div class="field full">
              <label for="movement-type">Checkout Action</label>
              <select id="movement-type" name="eventType">
                <option value="dispense">Dispense safe unit to patient</option>
                <option value="expire">Check out expired unit for disposal</option>
              </select>
            </div>
          </div>

          <div class="form-error" id="movement-error" role="alert"></div>

          <div class="form-actions">
            <button class="btn btn-primary" type="submit">Complete Barcode Checkout</button>
          </div>
        </form>
      </section>
    </div>
  `;
}

function clinicianScanPage(state, session) {
  const facility = state.facilities.find(item => item.id === session.facilityId);
  const dispensableUnits = state.units
    .filter(unit => unit.facilityId === session.facilityId && unit.status === 'in_stock' && unit.viralTestStatus === 'negative' && unit.expiryDate > today())
    .slice(0, 4);

  return `
    ${heading('Clinical Dispensing', 'Clinician Scan App', `${facility?.name || 'Your hospital'} · dispense only screened, unexpired units held at this facility.`)}

    <section class="panel">
      <div class="panel-head">
        <div>
          <span class="panel-title">Dispense for Clinical Use</span>
          <span class="panel-note">· Scan the unit you are about to use</span>
        </div>
      </div>

      <form id="clinician-dispense-form" class="panel-body">
        <div class="scan-box">
          <div class="scan-laser"></div>
          <div class="barcode-sim"></div>
        </div>

        <div class="scan-mark">
          <span class="scan-dot"></span>
          <span>Scan a unit barcode from your hospital's inventory</span>
        </div>

        <p class="panel-note">This scanner accepts only safe, screened, unexpired stock at your assigned hospital. Each successful scan records a dispense and removes that unit from available stock.</p>

        ${dispensableUnits.length ? `
          <div style="margin-bottom:10px;">
            <span class="filter-label">Eligible units at your hospital:</span>
            <div class="quick-scan-chips">
              ${dispensableUnits.map(unit => `
                <button type="button" class="chip" data-action="select-clinician-dispense" data-barcode="${escapeHtml(unit.barcode)}">
                  ${escapeHtml(unit.barcode)} (${escapeHtml(unit.bloodType)})
                </button>
              `).join('')}
            </div>
          </div>
        ` : '<div class="empty">No screened, unexpired units are currently available at your hospital.</div>'}

        <div class="field">
          <label for="clinician-dispense-barcode">Unit Barcode</label>
          <input id="clinician-dispense-barcode" name="barcode" placeholder="Scan or enter unit barcode" required autocomplete="off">
        </div>

        <div class="form-error" role="alert"></div>
        <div class="form-actions">
          <button class="btn btn-primary" type="submit">Confirm Dispense for Use</button>
        </div>
      </form>
    </section>
  `;
}

// -----------------------------------------------------------------------
// 4. Requisitions Page
// -----------------------------------------------------------------------
function requestsPage(state, session, filterTab = 'all', queueFilters = {}) {
  let requests = state.requisitions;
  if (session.role === 'hospital_officer') requests = requests.filter(item => item.facilityId === session.facilityId);
  if (session.role === 'clinician') requests = requests.filter(item => item.staffId === session.staffId);
  if (session.role === 'hub_staff') requests = requests.filter(item => ['awaiting_hub_review', 'approved', 'dispatched'].includes(item.status));

  // Tab filtering
  let filteredRequests = requests;
  if (filterTab === 'pending') {
    filteredRequests = requests.filter(r => ['awaiting_facility_review', 'awaiting_hub_review'].includes(r.status));
  } else if (filterTab === 'in_transit') {
    filteredRequests = requests.filter(r => ['approved', 'dispatched'].includes(r.status));
  } else if (filterTab === 'fulfilled') {
    filteredRequests = requests.filter(r => ['fulfilled', 'received'].includes(r.status));
  }

  const { bloodType = 'all', urgency = 'all', requestedWithin = 'all', facilityId = 'all', sort = 'newest' } = queueFilters;
  if (session.role === 'hub_staff') {
    const now = Date.now();
    const dateRanges = { day: 24 * 60 * 60 * 1000, week: 7 * 24 * 60 * 60 * 1000, month: 30 * 24 * 60 * 60 * 1000 };
    filteredRequests = filteredRequests.filter(request => {
      if (bloodType !== 'all' && request.bloodType !== bloodType) return false;
      if (urgency !== 'all' && request.urgency !== urgency) return false;
      if (facilityId !== 'all' && request.facilityId !== facilityId) return false;
      if (requestedWithin === 'all') return true;

      const requestTime = new Date(request.requestTime).getTime();
      if (!Number.isFinite(requestTime)) return false;
      if (requestedWithin === 'older') return requestTime < now - dateRanges.month;
      return now - requestTime <= dateRanges[requestedWithin] && requestTime <= now;
    });
    filteredRequests = [...filteredRequests].sort((a, b) => {
      const timeA = new Date(a.requestTime).getTime();
      const timeB = new Date(b.requestTime).getTime();
      const validA = Number.isFinite(timeA) ? timeA : -Infinity;
      const validB = Number.isFinite(timeB) ? timeB : -Infinity;
      return (sort === 'oldest' ? validA - validB : validB - validA);
    });
  }

  const queueFacilities = session.role === 'hub_staff'
    ? [...new Map(requests.map(request => {
      const facility = state.facilities.find(item => item.id === request.facilityId);
      return facility ? [facility.id, facility] : null;
    }).filter(Boolean)).values()].sort((a, b) => a.name.localeCompare(b.name))
    : [];

  const action = session.role === 'clinician' || session.role === 'hospital_officer'
    ? `<button class="btn btn-primary" data-action="open-request">＋ New Requisition</button>`
    : '';

  const subtitle = session.role === 'hub_staff'
    ? 'Requests awaiting regional hub approval, unit allocation, or dispatch.'
    : session.role === 'clinician'
    ? 'Requisitions initiated under your clinician account.'
    : 'Facility clinical orders and incoming regional hub transfers.';

  return `
    ${heading('Supply Workflow', session.role === 'hub_staff' ? 'Hub Approval Queue' : 'Requisitions', subtitle, action)}

    <section class="panel">
      <div class="panel-head">
        <div>
          <span class="panel-title">${session.role === 'hub_staff' ? 'Hub Review Queue' : 'Requisition Orders'}</span>
          <span class="panel-note">· ${filteredRequests.length} records</span>
        </div>
      </div>

      <div class="filter-row">
        <span class="filter-label">Filter:</span>
        <button type="button" class="chip ${filterTab === 'all' ? 'active' : ''}" data-filter-tab="all">All (${requests.length})</button>
        <button type="button" class="chip ${filterTab === 'pending' ? 'active' : ''}" data-filter-tab="pending">Awaiting Review (${requests.filter(r => ['awaiting_facility_review', 'awaiting_hub_review'].includes(r.status)).length})</button>
        <button type="button" class="chip ${filterTab === 'in_transit' ? 'active' : ''}" data-filter-tab="in_transit">In Transit (${requests.filter(r => ['approved', 'dispatched'].includes(r.status)).length})</button>
        <button type="button" class="chip ${filterTab === 'fulfilled' ? 'active' : ''}" data-filter-tab="fulfilled">Fulfilled (${requests.filter(r => ['fulfilled', 'received'].includes(r.status)).length})</button>
      </div>

      ${session.role === 'hub_staff' ? `
        <div class="queue-filter-row" role="group" aria-label="Filter hub requests">
          <label class="queue-filter">
            <span>Blood type</span>
            <select class="select" data-queue-filter="bloodType" aria-label="Filter by blood type">
              <option value="all" ${bloodType === 'all' ? 'selected' : ''}>All blood types</option>
              ${BLOOD_TYPES.map(type => `<option value="${type}" ${bloodType === type ? 'selected' : ''}>${type}</option>`).join('')}
            </select>
          </label>
          <label class="queue-filter">
            <span>Urgency</span>
            <select class="select" data-queue-filter="urgency" aria-label="Filter by urgency">
              <option value="all" ${urgency === 'all' ? 'selected' : ''}>All urgency levels</option>
              <option value="emergency" ${urgency === 'emergency' ? 'selected' : ''}>Emergency</option>
              <option value="urgent" ${urgency === 'urgent' ? 'selected' : ''}>Urgent</option>
              <option value="routine" ${urgency === 'routine' ? 'selected' : ''}>Routine</option>
            </select>
          </label>
          <label class="queue-filter">
            <span>Requested</span>
            <select class="select" data-queue-filter="requestedWithin" aria-label="Filter by request time">
              <option value="all" ${requestedWithin === 'all' ? 'selected' : ''}>Any time</option>
              <option value="day" ${requestedWithin === 'day' ? 'selected' : ''}>Last 24 hours</option>
              <option value="week" ${requestedWithin === 'week' ? 'selected' : ''}>Last 7 days</option>
              <option value="month" ${requestedWithin === 'month' ? 'selected' : ''}>Last 30 days</option>
              <option value="older" ${requestedWithin === 'older' ? 'selected' : ''}>Older than 30 days</option>
            </select>
          </label>
          <label class="queue-filter">
            <span>Facility</span>
            <select class="select" data-queue-filter="facilityId" aria-label="Filter by facility">
              <option value="all" ${facilityId === 'all' ? 'selected' : ''}>All facilities</option>
              ${queueFacilities.map(facility => `<option value="${escapeHtml(facility.id)}" ${facilityId === facility.id ? 'selected' : ''}>${escapeHtml(facility.name)}</option>`).join('')}
            </select>
          </label>
          <label class="queue-filter">
            <span>Sort by time</span>
            <select class="select" data-queue-filter="sort" aria-label="Sort requests by time">
              <option value="newest" ${sort === 'newest' ? 'selected' : ''}>Newest first</option>
              <option value="oldest" ${sort === 'oldest' ? 'selected' : ''}>Oldest first</option>
            </select>
          </label>
        </div>
      ` : ''}

      ${renderRequests(filteredRequests, state, session, true)}
    </section>
  `;
}

// -----------------------------------------------------------------------
// 5. Cross-Facility Availability Page
// -----------------------------------------------------------------------
function availabilityPage(state, query, filterDistrict = 'all') {
  const verifiedHospitals = state.facilities.filter(item => item.type === 'Hospital' && item.verified);
  const districts = ['all', ...new Set(verifiedHospitals.map(h => h.district))];

  const rows = [];
  for (const facility of verifiedHospitals) {
    if (filterDistrict !== 'all' && facility.district !== filterDistrict) continue;

    const counts = Object.fromEntries(
      BLOOD_TYPES.map(type => [
        type,
        state.units.filter(unit => unit.facilityId === facility.id && unit.bloodType === type && unit.status === 'in_stock' && unit.expiryDate > today() && unit.viralTestStatus === 'negative').length
      ])
    );

    if (query && !`${facility.name} ${facility.district}`.toLowerCase().includes(query.toLowerCase()) && !BLOOD_TYPES.some(type => `${type} ${counts[type]}`.toLowerCase().includes(query.toLowerCase()))) {
      continue;
    }

    const bloodCells = BLOOD_TYPES.map(type => {
      const c = counts[type];
      const color = c >= 7 ? '#1d4ed8' : c > 0 ? '#d97706' : '#94a3b8';
      const bg = c >= 7 ? '#eff6ff' : c > 0 ? '#fffbeb' : '#f8fafc';
      return `
        <td style="text-align:center;">
          <span style="display:inline-block; min-width:26px; padding:2px 4px; border-radius:2px; font-weight:700; color:${color}; background:${bg};">
            ${c}
          </span>
        </td>
      `;
    }).join('');

    rows.push(`
      <tr>
        <td>
          <strong>${escapeHtml(facility.name)}</strong>
          <div style="font-size:10.5px; color:var(--muted);">${escapeHtml(facility.id)}</div>
        </td>
        <td><span class="pill info">${escapeHtml(facility.district)}</span></td>
        ${bloodCells}
        <td>
          <button class="btn btn-secondary btn-small" data-action="open-request" title="Request blood from network">＋ Request</button>
        </td>
      </tr>
    `);
  }

  const districtChips = districts.map(d => `
    <button type="button" class="chip ${filterDistrict === d ? 'active' : ''}" data-filter-district="${d}">
      ${d === 'all' ? 'All Districts' : d}
    </button>
  `).join('');

  return `
    ${heading('Network Availability', 'Cross-Facility Blood Stock', 'Real-time verified hospital inventory. Only screened, in-stock, unexpired units are counted.')}

    <section class="panel">
      <div class="panel-head">
        <div>
          <span class="panel-title">Regional Stock Matrix</span>
          <span class="panel-note">· ${verifiedHospitals.length} verified participating facilities</span>
        </div>
        <input class="search" id="availability-search" type="search" value="${escapeHtml(query)}" placeholder="Search hospital, district, group..." aria-label="Search facility availability">
      </div>

      <div class="filter-row">
        <span class="filter-label">District:</span>
        ${districtChips}
      </div>

      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Hospital Facility</th>
              <th>District</th>
              ${BLOOD_TYPES.map(type => `<th style="text-align:center;">${type}</th>`).join('')}
              <th>Order</th>
            </tr>
          </thead>
          <tbody>
            ${rows.join('') || '<tr><td colspan="12" class="empty">No verified facility matches this filter or query.</td></tr>'}
          </tbody>
        </table>
      </div>
    </section>
  `;
}

// -----------------------------------------------------------------------
// 6. Regional Hub Dashboard
// -----------------------------------------------------------------------
function hubPage(state, session) {
  const facility = state.facilities.find(item => item.id === session.facilityId);
  const units = state.units.filter(item => item.facilityId === session.facilityId && item.status === 'in_stock' && item.expiryDate > today());
  const pending = state.requisitions.filter(item => item.status === 'awaiting_hub_review').length;
  const expiringCount = units.filter(item => item.expiryDate <= new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10)).length;

  const types = BLOOD_TYPES.map(type => {
    const total = units.filter(item => item.bloodType === type).length;
    const cleared = units.filter(item => item.bloodType === type && item.viralTestStatus === 'negative').length;
    const exp = units.filter(item => item.bloodType === type && item.expiryDate <= new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10)).length;
    return `
      <tr>
        <td>${bloodBadge(type)}</td>
        <td class="qty">${total}</td>
        <td><span class="pill good">${cleared} cleared</span></td>
        <td>${exp > 0 ? `<span class="pill warn">${exp} exp ≤7d</span>` : '<span class="pill info">0</span>'}</td>
      </tr>
    `;
  }).join('');

  return `
    ${heading('UBTS Regional Operations', 'Hub Dashboard', `${escapeHtml(facility?.name || 'Central UBTS Hub')} · Regional Supply Allocation & Dispatch`, `
      <button class="btn btn-secondary" data-page="requests">Review Approval Queue &rarr;</button>
    `)}

    <section class="metrics">
      ${metric('Total Hub Stock', units.length, 'Screened unexpired units at hub')}
      ${metric('Awaiting Hub Review', pending, 'Hospital orders pending decision', pending ? 'warning' : '')}
      ${metric('Hospitals Served', state.facilities.filter(item => item.hubId === facility?.id && item.verified).length, 'Verified linked facilities')}
      ${metric('Network Stock Alerts', state.alerts.filter(item => !item.resolvedAt).length, 'Regional low-stock & expiry notices', 'danger')}
    </section>

    <div class="columns">
      ${panel('Hub Stock by Blood Group', 'Units cleared for regional emergency dispatch', `
        <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Group</th>
                <th>In Stock</th>
                <th>Viral Cleared</th>
                <th>Expiring 7d</th>
              </tr>
            </thead>
            <tbody>
              ${types}
            </tbody>
          </table>
        </div>
      `, `<button class="link-btn" data-page="inventory">Hub inventory &rarr;</button>`)}

      ${panel('Awaiting Hub Review', 'Highest priority hospital requisitions', renderRequests(state.requisitions.filter(item => item.status === 'awaiting_hub_review').slice(0, 5), state, session, true), `<button class="link-btn" data-page="requests">Full queue &rarr;</button>`)}
    </div>
  `;
}

// -----------------------------------------------------------------------
// Linked UBTS Hub Stock (read-only, live view for hospital officers)
// -----------------------------------------------------------------------
function hubStockPage(state, session, lastSyncAt) {
  const facility = state.facilities.find(item => item.id === session.facilityId);
  const hub = state.facilities.find(item => item.id === facility?.hubId && item.type === 'UBTS Hub');
  if (!hub) {
    return `
      ${heading('UBTS Supply Visibility', 'UBTS Hub Stock', `${escapeHtml(facility?.name || 'Hospital')} is not linked to a UBTS hub.`)}
      ${panel('Hub Stock', '', '<div class="empty">No linked UBTS hub is configured for this facility.</div>')}
    `;
  }

  const sevenDays = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
  const hubUnits = state.units.filter(unit => unit.facilityId === hub.id);
  const safe = hubUnits.filter(unit => unit.status === 'in_stock' && unit.viralTestStatus === 'negative' && unit.expiryDate > today());
  const quarantined = hubUnits.filter(unit => unit.status === 'quarantined' || (unit.status === 'in_stock' && unit.viralTestStatus !== 'negative'));
  const inTransit = hubUnits.filter(unit => unit.status === 'in_transit');
  const expiring = safe.filter(unit => unit.expiryDate <= sevenDays);
  const hubMovements = [
    ...state.scanEvents.filter(event => event.facilityId === hub.id).map(event => event.timestamp),
    ...state.fulfillments.filter(item => item.facilityId === hub.id).flatMap(item => [item.dispatchTime, item.receivingTime])
  ].filter(Boolean).sort();
  const lastMovement = hubMovements[hubMovements.length - 1];
  const syncedAt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(lastSyncAt ? new Date(lastSyncAt) : new Date());

  const rows = BLOOD_TYPES.map(type => {
    const available = safe.filter(unit => unit.bloodType === type).length;
    const exp = expiring.filter(unit => unit.bloodType === type).length;
    const transit = inTransit.filter(unit => unit.bloodType === type).length;
    const held = quarantined.filter(unit => unit.bloodType === type).length;
    const level = available === 0
      ? '<span class="pill bad">Out of stock</span>'
      : available <= LOW_STOCK_THRESHOLD
        ? '<span class="pill warn">Limited</span>'
        : '<span class="pill good">Available</span>';
    return `
      <tr>
        <td>${bloodBadge(type)}</td>
        <td class="qty">${available} units</td>
        <td>${exp > 0 ? `<span class="pill warn">${exp} exp ≤7d</span>` : '<span class="pill info">0</span>'}</td>
        <td>${transit}</td>
        <td>${held}</td>
        <td>${level}</td>
        <td>${hub.verified && available > 0 ? `<button class="btn btn-reorder" data-action="quick-reorder" data-blood-type="${type}">Request ${type}</button>` : '<span class="pill info">Unavailable</span>'}</td>
      </tr>
    `;
  }).join('');

  return `
    ${heading('UBTS Supply Visibility', 'UBTS Hub Stock', `${escapeHtml(hub.name)} · Live, read-only view of the inventory held by UBTS Hub Staff`, `
      <span class="live-indicator" title="Updates automatically whenever hub stock changes"><span class="live-dot"></span><span>Live · synced ${escapeHtml(syncedAt)}</span></span>
      ${hub.verified ? '<button class="btn btn-primary btn-small" data-action="open-request">＋ New Requisition</button>' : ''}
    `)}

    ${hub.verified ? '' : `<div class="alert-banner warning"><div style="display:flex; align-items:center; gap:8px;"><span style="display:flex;">${ICONS.warning}</span><strong>${escapeHtml(hub.name)} is not verified; requisitions to this hub are unavailable.</strong></div></div>`}

    <section class="metrics">
      ${metric('Available Safe Stock', safe.length, 'Screened, unexpired units at the hub')}
      ${metric('Expiring Within 7 Days', expiring.length, 'Hub units nearing expiry', expiring.length ? 'warning' : '')}
      ${metric('In Transit / Quarantined', quarantined.length + inTransit.length, `${inTransit.length} in transit · ${quarantined.length} quarantined`)}
      ${metric('Total Hub Stock', hubUnits.filter(unit => !['dispensed', 'expired', 'in_transit'].includes(unit.status)).length, `Last hub stock movement: ${lastMovement ? formatDateTime(lastMovement) : '—'}`)}
    </section>

    ${panel(`${escapeHtml(hub.name)} Stock by Blood Group`, 'Counts update in real time as UBTS Hub Staff dispatch or receive units', `
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Group</th>
              <th>Available</th>
              <th>Expiring 7d</th>
              <th>In Transit</th>
              <th>Quarantined</th>
              <th>Level</th>
              <th>Request</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </div>
    `)}
  `;
}

// -----------------------------------------------------------------------
// 7. Alerts Page
// -----------------------------------------------------------------------
function alertsPage(state, session) {
  const alerts = state.alerts.filter(item => canViewAlert(item, session));
  const activeAlerts = alerts.filter(item => !item.resolvedAt);

  return `
    ${heading('Notifications', 'Workflow & Alert Center', 'Requisition, approval, dispatch, receipt, scan, stock, and expiry updates are routed to the associated roles.')}

    ${panel('Active Notifications Inbox', `${activeAlerts.length} active · ${alerts.length} historical`, renderAlerts(alerts, state))}

    <div class="notice">
      <span>${ICONS.info}</span>
      <div>
        <strong>Automated Notification Service:</strong>
        <span>Alert records are queued in the local event store. SMS and push notification gateways receive outbox dispatches.</span>
      </div>
    </div>
  `;
}

// -----------------------------------------------------------------------
// 8. Reports & Analytics Page
// -----------------------------------------------------------------------
function reportsPage(state, session, reports) {
  const scope = session.role === 'hub_staff' ? null : session.facilityId;
  const totals = reports.snapshot(scope);
  const events = reports.audit(scope);

  const relevantUnits = state.units.filter(u => (!scope || u.facilityId === scope) && u.status === 'in_stock' && u.expiryDate > today());
  const maxUnits = Math.max(...BLOOD_TYPES.map(t => relevantUnits.filter(u => u.bloodType === t).length), 1);

  const chartRows = BLOOD_TYPES.map(type => {
    const count = relevantUnits.filter(u => u.bloodType === type).length;
    const pct = Math.round((count / maxUnits) * 100);
    return `
      <div class="chart-bar-row">
        <div>${bloodBadge(type)}</div>
        <div class="chart-bar-bg">
          <div class="chart-bar-fill ${count <= LOW_STOCK_THRESHOLD ? 'red' : ''}" style="width: ${pct}%;"></div>
        </div>
        <div style="font-weight:700; font-size:12px; text-align:right;">${count} units</div>
      </div>
    `;
  }).join('');

  return `
    ${heading('Supply Oversight', 'Reports & Audit Log', 'Inventory distribution metrics and immutable scan movement trail.', `
      <button class="btn btn-secondary btn-small" data-action="export-inventory">${ICONS.download} Export Inventory CSV</button>
    `)}

    <section class="metrics">
      ${metric('Available Safe Stock', totals.totalUnits, 'In-stock unexpired units')}
      ${metric('Expiring Within 7 Days', totals.expiring, 'Immediate distribution target', totals.expiring ? 'warning' : '')}
      ${metric('Expired / Unavailable', totals.expired, 'Units discarded or expired', 'danger')}
      ${metric('Requisition Records', totals.requests, 'Supply orders tracked')}
    </section>

    <div class="columns">
      ${panel('Blood Group Stock Distribution', 'Current in-stock inventory by blood type', `
        <div class="chart-container">
          ${chartRows}
        </div>
      `)}

      ${panel('Recent Traceability Events', `${totals.events} recorded movements`, renderEvents(events))}
    </div>
  `;
}

// -----------------------------------------------------------------------
// 9. Facility Verification Page (Admin)
// -----------------------------------------------------------------------
function facilitiesPage(state) {
  const cards = state.facilities.map(facility => {
    const staff = state.staff.filter(item => item.facilityId === facility.id);
    return `
      <details class="facility-card" data-facility-id="${escapeHtml(facility.id)}">
        <summary class="facility-summary">
          <div>
            <div class="facility-summary-name">${escapeHtml(facility.name)}</div>
            <div class="facility-meta-line">${escapeHtml(facility.type)} · District: ${escapeHtml(facility.district)} · Code: ${escapeHtml(facility.id)}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            ${pill(facility.verified ? 'in_stock' : 'rejected', facility.verified ? 'Verified' : 'Pending')}
            <span class="facility-chevron">⌄</span>
          </div>
        </summary>
        <div class="facility-people">
          <div class="request-list">
            ${staff.map(person => `
              <div class="request-item">
                <div>
                  <div class="request-name">${escapeHtml(person.name)}</div>
                  <div class="request-meta">${escapeHtml(ROLES[person.role] || person.role)} · ID: ${escapeHtml(person.id)}</div>
                </div>
                ${button('verify-staff', person.verified ? 'Verified' : 'Verify Staff', person.verified ? 'secondary' : 'primary', `data-id="${escapeHtml(person.id)}" data-verified="${!person.verified}"`)}
              </div>
            `).join('')}
          </div>
          <div class="form-actions" style="margin-top:10px;">
            ${button('verify-facility', facility.verified ? 'Suspend Facility' : 'Verify Facility Access', facility.verified ? 'danger' : 'primary', `data-id="${escapeHtml(facility.id)}" data-verified="${!facility.verified}"`)}
          </div>
        </div>
      </details>
    `;
  }).join('');

  return `
    ${heading('Administration', 'Facility & Staff Verification', 'Accreditation controls governing requisition routing and barcode issuance.')}
    ${panel('Registered Facilities & Staff Accounts', `${state.facilities.length} facilities enrolled`, `<div class="facility-card-grid">${cards}</div>`)}
  `;
}

// -----------------------------------------------------------------------
// 10. Audit Trail Page (Admin)
// -----------------------------------------------------------------------
function auditPage(state, reports) {
  const events = reports.audit(null);
  return `
    ${heading('Administration', 'Cross-Facility Audit Log', 'Tamper-evident scan movement trail across all regional hospitals and hubs.', `
      <button class="btn btn-secondary btn-small" data-action="export-inventory">${ICONS.download} Export Trail CSV</button>
    `)}
    ${panel('All Network Events', `${events.length} immutable events recorded`, renderEvents(events))}
  `;
}

// -----------------------------------------------------------------------
// Main Application Shell
// -----------------------------------------------------------------------
// From Uiverse.io by gharsh11032000 - https://uiverse.io/gharsh11032000/loud-puma-8
// MIT License, Copyright (c) gharsh11032000 (Harsh Gupta)
export function renderSignIn(state) {
  const roleOptions = DEMO_ACCOUNTS.map(({ staffId, username, password }) => {
    const staff = state.staff.find(item => item.id === staffId);
    const role = ROLES[staff?.role] || 'Demo account';
    return `
      <button type="button" class="signin-role-option" data-action="use-demo-account" data-username="${escapeHtml(username)}" data-password="${escapeHtml(password)}">
        <span>${escapeHtml(role)}</span>
        <small>${escapeHtml(staff?.name || 'Demo user')}</small>
      </button>
    `;
  }).join('');

  return `
    <main class="signin-page">
      <header class="signin-header">
        <div class="signin-brand">
          <span class="signin-brand-mark"><img src="src/ui/assets/ubts-logo.png" alt=""></span>
          <span><strong>UBTS-Link</strong><small>Uganda Blood Services</small></span>
        </div>
        <div class="signin-role-menu">
          <button type="button" class="signin-role-trigger" data-action="toggle-role-menu" aria-expanded="false" aria-controls="signin-role-options">
            <span>Roles</span>
            <svg viewBox="0 0 360 360" aria-hidden="true" focusable="false">
              <path d="M325.607 79.393c-5.857-5.857-15.355-5.858-21.213.001l-139.39 139.393L25.607 79.393c-5.857-5.857-15.355-5.858-21.213.001-5.858 5.858-5.858 15.355 0 21.213l150.004 150c2.813 2.813 6.628 4.393 10.606 4.393s7.794-1.581 10.606-4.394l149.996-150c5.859-5.857 5.859-15.355.001-21.213z"></path>
            </svg>
          </button>
          <div class="signin-role-submenu" id="signin-role-options" aria-label="Select a role">
            ${roleOptions}
          </div>
        </div>
      </header>

      <section class="signin-panel">
        <div class="signin-intro">
          <span class="signin-kicker">Blood inventory &amp; coordination</span>
          <h1>Welcome back</h1>
          <p>Sign in to manage blood inventory, requisitions, and facility workflows.</p>
        </div>
        <form id="sign-in-form" class="signin-form">
          <div class="field">
            <label for="sign-in-username">Username</label>
            <input id="sign-in-username" name="username" type="email" autocomplete="username" placeholder="name@facility.ug" required>
          </div>
          <div class="field">
            <label for="sign-in-password">Password</label>
            <input id="sign-in-password" name="password" type="password" autocomplete="current-password" placeholder="Enter your password" required>
          </div>
          <div class="form-error" id="sign-in-error" role="alert"></div>
          <button type="submit" class="btn btn-primary signin-submit">Sign in</button>
        </form>
      </section>
      <p class="signin-security-note">Demo credentials are stored in client-side code and are not suitable for production authentication.</p>
    </main>
  `;
}

export function renderApplication({ state, session, page, query, filterBlood, filterStatus, filterTab, filterDistrict, queueFilters, lastScannedResult, reports, lastSyncAt }) {
  const pageAllowed = NAVIGATION[session.role].some(item => item[0] === page);
  const activePage = pageAllowed ? page : NAVIGATION[session.role][0][0];
  const currentFacility = state.facilities.find(item => item.id === session.facilityId);
  const currentStaff = state.staff.find(item => item.id === session.staffId);

  // Dynamic Badge Counters
  const activeAlertsCount = state.alerts.filter(a => !a.resolvedAt && canViewAlert(a,session)).length;
  const pendingRequestsCount = state.requisitions.filter(r =>
    (session.role === 'hub_staff' && r.status === 'awaiting_hub_review') ||
    (session.role === 'hospital_officer' && r.facilityId === session.facilityId && r.status === 'awaiting_facility_review')
  ).length;

  const pages = {
    overview: () => overviewPage(state, session),
    inventory: () => inventoryPage(state, session, query, filterBlood, filterStatus),
    scan: () => scanPage(state, session, lastScannedResult),
    'clinician-scan': () => clinicianScanPage(state, session),
    requisitions: () => requestsPage(state, session, filterTab, queueFilters),
    requests: () => requestsPage(state, session, filterTab, queueFilters),
    availability: () => availabilityPage(state, query, filterDistrict),
    hub: () => hubPage(state, session),
    'hub-stock': () => hubStockPage(state, session, lastSyncAt),
    alerts: () => alertsPage(state, session),
    reports: () => reportsPage(state, session, reports),
    facilities: () => facilitiesPage(state),
    audit: () => auditPage(state, reports)
  };

  const date = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  }).format(new Date());

  const links = NAVIGATION[session.role].map(([id, legacyIcon, label]) => {
    const iconSvg = ICONS[id] || (id === 'clinician-scan' ? ICONS.scan : id === 'hub-stock' ? ICONS.hub : ICONS.overview);
    let badgeHtml = '';
    if (id === 'alerts' && activeAlertsCount > 0) {
      badgeHtml = `<span class="nav-badge alert">${activeAlertsCount}</span>`;
    } else if ((id === 'requisitions' || id === 'requests') && pendingRequestsCount > 0) {
      badgeHtml = `<span class="nav-badge pending">${pendingRequestsCount}</span>`;
    }

    return `
      <button type="button" data-page="${id}" class="${activePage === id ? 'active' : ''}">
        <span class="nav-ico" aria-hidden="true">${iconSvg}</span>
        <span class="nav-text">${label}</span>
        ${badgeHtml}
      </button>
    `;
  }).join('');

  return `
    <div class="shell">
      <!-- Sidebar Rail with fading network pattern background -->
      <aside class="rail">
        <div class="brand">
          <div class="brand-mark" aria-hidden="true">
            <img src="src/ui/assets/ubts-logo.png" alt="">
          </div>
          <div class="brand-text">
            <div class="brand-name">UBTS-Link</div>
            <div class="brand-caption">Uganda Blood Services</div>
          </div>
        </div>

        <div class="rail-label">
          ${session.role === 'hub_staff' || session.role === 'system_admin' ? 'Regional Hub Workspace' : 'Hospital Portal'}
        </div>

        <nav class="nav-list" aria-label="Main Navigation">
          ${links}
        </nav>

        <div class="rail-foot">
          <div class="facility-block">
            <div class="facility-kicker">Current Facility</div>
            <div class="facility-title">${escapeHtml(currentFacility?.name || '—')}</div>
            <div class="facility-detail">${escapeHtml(currentFacility?.district || '')} · ${escapeHtml(currentFacility?.type || 'Hospital')}</div>
          </div>

          <div class="identity">
            <div class="avatar">
              ${escapeHtml((currentStaff?.name || 'U').split(' ').map(part => part[0]).slice(0, 2).join(''))}
            </div>
            <div class="identity-info">
              <div class="identity-name">${escapeHtml(currentStaff?.name || 'User')}</div>
              <div class="identity-role">${escapeHtml(ROLES[session.role])}</div>
            </div>
          </div>
        </div>
      </aside>

      <!-- Main Section -->
      <main class="main">
        <header class="topbar">
          <div class="crumb">
            <span>UBTS-Link</span>
            <span style="color:var(--slate-400);">${ICONS.chevronRight}</span>
            <strong>${escapeHtml(PAGE_TITLES[activePage])}</strong>
          </div>

          <div class="top-right">
            <div class="live-indicator">
              <span class="live-dot"></span>
              <span>${date} EAT</span>
            </div>

            <button type="button" class="btn btn-secondary btn-small" data-action="reset-demo" title="Reset demo state back to default seed">
              Reset Demo
            </button>

            <button type="button" class="btn btn-secondary btn-small" data-action="sign-out">Sign out</button>
          </div>
        </header>

        <div class="content">
          ${pages[activePage]()}

          <div class="notice">
            <span>${ICONS.info}</span>
            <div>
              <strong>Demo Environment:</strong>
              <span>Local browser persistence with real-time multi-tab synchronization. Adheres to IST-128 blood bag labeling and clinical review workflows.</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  `;
}

// -----------------------------------------------------------------------
// Modals & Dialogs
// -----------------------------------------------------------------------
export function renderDialog(title, description, body) {
  return `
    <div class="dialog-backdrop" data-action="close-dialog">
      <section class="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <header class="dialog-head">
          <div>
            <h2 id="dialog-title">${title}</h2>
            <p>${description}</p>
          </div>
          <button type="button" class="close" data-action="close-dialog" aria-label="Close dialog">&times;</button>
        </header>
        ${body}
      </section>
    </div>
  `;
}

export function requestDialog(prefilledBloodType = 'O-', {lowStockGroups=[],showLowStock=false,clinicianRequest=false}={}) {
  const requestLine = (selectedType, quantity = 4) => `
    <div class="request-line">
      <div class="field">
        <label>Blood Group</label>
        <select name="bloodTypes[]" required aria-label="Blood group">
          ${BLOOD_TYPES.map(type => `
            <option value="${type}" ${type === selectedType ? 'selected' : ''}>${type} ${type === 'O-' ? '(Universal Donor)' : type === 'AB+' ? '(Universal Recipient)' : ''}</option>
          `).join('')}
        </select>
      </div>
      <div class="field">
        <label>Units Requested</label>
        <input name="unitQuantities[]" type="number" min="1" max="100" value="${quantity}" required aria-label="Units requested">
      </div>
      <button type="button" class="btn btn-secondary btn-small" data-action="remove-request-line" disabled>Remove</button>
    </div>
  `;
  const lowStockMenu=showLowStock?`
    <details class="low-stock-suggestions">
      <summary>Low Stock (optional)</summary>
      <div class="low-stock-suggestion-list">
        <p>Blood groups at or below ${LOW_STOCK_THRESHOLD} safe units. Add any suggestions you want included.</p>
        ${lowStockGroups.length?lowStockGroups.map(({bloodType,stockCount})=>`
          <button type="button" class="chip low-stock-suggestion" data-action="add-low-stock-line" data-blood-type="${escapeHtml(bloodType)}" data-stock-count="${stockCount}">
            Add ${escapeHtml(bloodType)} (${stockCount} in stock)
          </button>
        `).join(''):'<span class="panel-note">No blood groups are currently at the low-stock threshold.</span>'}
      </div>
    </details>
  `:'';
  return renderDialog(
    'Submit Blood Requisition',
    clinicianRequest
      ? 'Your request will be reviewed by the Hospital / Blood Bank Officer before it is sent to the UBTS Hub.'
      : 'Request one or more blood groups in a single submission. Each group is tracked through the existing review and dispatch flow.',
    `
      <form id="request-form" class="dialog-body">
        <div id="request-lines" class="request-lines">
          ${requestLine(prefilledBloodType)}
        </div>
        <button type="button" class="btn btn-secondary btn-small" data-action="add-request-line">＋ Add another blood group</button>
        ${lowStockMenu}
        <div class="form-grid">
          <div class="field full">
            <label for="request-urgency">Urgency Level</label>
            <select id="request-urgency" name="urgency">
              <option value="routine">Routine (Scheduled stock replenishment)</option>
              <option value="urgent">Urgent (Ward depletion / within 4 hours)</option>
              <option value="emergency">Emergency / Trauma (Immediate dispatch)</option>
            </select>
          </div>
        </div>

        <div class="form-error" id="request-error" role="alert"></div>

        <div class="form-actions">
          <button type="button" class="btn btn-secondary" data-action="close-dialog">Cancel</button>
          <button type="submit" class="btn btn-primary">Submit Requisition</button>
        </div>
      </form>
    `
  );
}

export function unitInspectDialog(unit, facility) {
  const days = daysUntil(unit.expiryDate);
  return renderDialog(
    `Unit Record: ${escapeHtml(unit.barcode)}`,
    `IST-128 lifecycle and cold-chain compliance record`,
    `
      <div class="dialog-body">
        <div class="scan-box" style="margin-bottom:12px;">
          <div class="barcode-sim"></div>
          <div style="color:#ffffff; font-family:monospace; font-size:11.5px; margin-top:6px; text-align:center;">
            ${escapeHtml(unit.barcode)}
          </div>
        </div>

        <div class="unit-spec-grid">
          <div class="unit-spec-card">
            <div class="unit-spec-label">Blood Group</div>
            <div class="unit-spec-value">${bloodBadge(unit.bloodType)}</div>
          </div>

          <div class="unit-spec-card">
            <div class="unit-spec-label">Component</div>
            <div class="unit-spec-value">${escapeHtml(unit.component)}</div>
          </div>

          <div class="unit-spec-card">
            <div class="unit-spec-label">Facility Location</div>
            <div class="unit-spec-value">${escapeHtml(facility?.name || 'Unknown')}</div>
          </div>

          <div class="unit-spec-card">
            <div class="unit-spec-label">Shelf Life</div>
            <div class="unit-spec-value">${days < 0 ? '<span class="pill bad">Expired</span>' : `${days} days remaining`}</div>
          </div>

          <div class="unit-spec-card">
            <div class="unit-spec-label">Viral Screening</div>
            <div class="unit-spec-value">${pill(unit.viralTestStatus === 'negative' ? 'in_stock' : 'bad', unit.viralTestStatus)}</div>
          </div>

          <div class="unit-spec-card">
            <div class="unit-spec-label">Status</div>
            <div class="unit-spec-value">${pill(unit.status)}</div>
          </div>
        </div>

        <div class="form-actions" style="margin-top:16px;">
          <button type="button" class="btn btn-secondary" data-action="close-dialog">Close</button>
          ${unit.status === 'in_stock' ? `<button type="button" class="btn btn-primary" data-action="prefill-dispense" data-barcode="${escapeHtml(unit.barcode)}">Dispense Unit</button>` : ''}
        </div>
      </div>
    `
  );
}
