import {
  ONTOLOGY_DOMAINS,
  ONTOLOGY_OBJECTS,
  ONTOLOGY_ROLES,
  ONTOLOGY_TEMPLATES,
  ONTOLOGY_VERTICALS,
  ONTOLOGY_STATS,
} from './data/ontology-data.mjs';

const domainLabelMap = new Map(ONTOLOGY_DOMAINS.map((d) => [d.key, d.label]));
const objectById = new Map(ONTOLOGY_OBJECTS.map((o) => [o.id, o]));
const roleById = new Map(ONTOLOGY_ROLES.map((r) => [r.id, r]));

let selectedObjectId = ONTOLOGY_OBJECTS[0]?.id || 'OBJ-01';
let lastDecisionJson = '';

function clearChildren(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function initKpis() {
  document.getElementById('kpi-objects').textContent = String(ONTOLOGY_STATS.totalObjects);
  document.getElementById('kpi-roles').textContent = String(ONTOLOGY_STATS.totalRoles);
  document.getElementById('kpi-templates').textContent = String(ONTOLOGY_STATS.totalTemplates);
  document.getElementById('kpi-links').textContent = String(ONTOLOGY_STATS.directedLinks);
  document.getElementById('kpi-greenlane').textContent = `${ONTOLOGY_STATS.avgGreenLanePct}%`;
  document.getElementById('kpi-verticals').textContent = `${ONTOLOGY_VERTICALS.length} enterprise verticals`;
}

function initTabs() {
  const tabDefs = [
    { tab: document.getElementById('tab-objects'), panel: document.getElementById('panel-objects') },
    { tab: document.getElementById('tab-roles'), panel: document.getElementById('panel-roles') },
    { tab: document.getElementById('tab-templates'), panel: document.getElementById('panel-templates') },
    { tab: document.getElementById('tab-simulator'), panel: document.getElementById('panel-simulator') },
  ];

  function activateTab(index, moveFocus = false) {
    tabDefs.forEach((item, idx) => {
      const active = idx === index;
      item.tab.setAttribute('aria-selected', active ? 'true' : 'false');
      item.tab.setAttribute('tabindex', active ? '0' : '-1');
      item.panel.hidden = !active;
      if (active && moveFocus) {
        item.tab.focus();
      }
    });
  }

  tabDefs.forEach((item, idx) => {
    item.tab.addEventListener('click', () => activateTab(idx, false));
    item.tab.addEventListener('keydown', (ev) => {
      if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        activateTab((idx + 1) % tabDefs.length, true);
      } else if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        activateTab((idx - 1 + tabDefs.length) % tabDefs.length, true);
      } else if (ev.key === 'Home') {
        ev.preventDefault();
        activateTab(0, true);
      } else if (ev.key === 'End') {
        ev.preventDefault();
        activateTab(tabDefs.length - 1, true);
      }
    });
  });

  return { activateTab };
}

function populateFilters() {
  const objDomainSelect = document.getElementById('obj-domain-filter');
  const roleDomainSelect = document.getElementById('role-domain-filter');
  const sorSelect = document.getElementById('obj-sor-filter');
  const verticalSelect = document.getElementById('tpl-vertical-filter');

  for (const d of ONTOLOGY_DOMAINS) {
    const opt1 = el('option', '', `${d.label} (${d.objectRange})`);
    opt1.value = d.key;
    objDomainSelect.appendChild(opt1);

    const opt2 = el('option', '', d.label);
    opt2.value = d.key;
    roleDomainSelect.appendChild(opt2);
  }

  const allSors = [...new Set(ONTOLOGY_OBJECTS.flatMap((o) => o.externalSoRConnectors))].sort();
  for (const sor of allSors) {
    const opt = el('option', '', sor);
    opt.value = sor;
    sorSelect.appendChild(opt);
  }

  for (const v of ONTOLOGY_VERTICALS) {
    const opt = el('option', '', `${v.label} (${v.count})`);
    opt.value = v.key;
    verticalSelect.appendChild(opt);
  }
}

function renderObjectInspector(objId, activateTabFn) {
  const obj = objectById.get(objId);
  if (!obj) return;
  selectedObjectId = obj.id;

  document.getElementById('obj-detail-badge').textContent = obj.id;
  document.getElementById('obj-detail-title').textContent = obj.name;
  document.getElementById('obj-detail-desc').textContent = obj.description;

  const statesWrap = document.getElementById('obj-detail-states');
  clearChildren(statesWrap);
  for (const st of obj.lifecycleStates) {
    statesWrap.appendChild(el('span', 'chip', st));
  }

  const ownersWrap = document.getElementById('obj-detail-owners');
  clearChildren(ownersWrap);
  for (const rid of obj.ownerRoles) {
    const r = roleById.get(rid);
    const btn = el('button', 'chip-btn', r ? `${rid} ${r.name}` : rid);
    btn.type = 'button';
    btn.addEventListener('click', () => {
      document.getElementById('role-search').value = rid;
      renderRoles();
      activateTabFn(1, true);
    });
    ownersWrap.appendChild(btn);
  }

  const linksWrap = document.getElementById('obj-detail-links');
  clearChildren(linksWrap);
  for (const lid of obj.linkedObjects) {
    const target = objectById.get(lid);
    const btn = el('button', 'chip-btn', target ? `${lid} ${target.name}` : lid);
    btn.type = 'button';
    btn.addEventListener('click', () => {
      renderObjectInspector(lid, activateTabFn);
      highlightSelectedRow();
    });
    linksWrap.appendChild(btn);
  }

  const sorsWrap = document.getElementById('obj-detail-sors');
  clearChildren(sorsWrap);
  for (const sor of obj.externalSoRConnectors) {
    sorsWrap.appendChild(el('span', 'chip', sor));
  }

  document.getElementById('obj-detail-glue').textContent = obj.eliminatedHumanGlue;

  const rule = obj.hotlGreenLaneRule;
  const revLabel = rule.reversibleWrite ? 'Reversible Write (OBJ-60 Snapshot)' : 'Guarded Write';
  document.getElementById('obj-detail-rule').textContent = `${rule.ruleId}: ${rule.summary} [${revLabel}]`;

  const excWrap = document.getElementById('obj-detail-exceptions');
  clearChildren(excWrap);
  for (const ex of obj.exceptionTriggers) {
    const li = el('li');
    const tag = ex.irreducibleHumanJudgment ? '[Irreducible Human Gate]' : '[Policy Exception HITL]';
    li.textContent = `${tag} ${ex.code}: ${ex.condition} -> Escalates to ${ex.escalationRole}.`;
    excWrap.appendChild(li);
  }
}

function highlightSelectedRow() {
  const tbody = document.getElementById('obj-table-body');
  for (const tr of tbody.querySelectorAll('tr')) {
    tr.classList.toggle('is-selected', tr.dataset.objectId === selectedObjectId);
  }
}

function renderObjects(activateTabFn) {
  const q = document.getElementById('obj-search').value.trim().toLowerCase();
  const domain = document.getElementById('obj-domain-filter').value;
  const sor = document.getElementById('obj-sor-filter').value;

  const filtered = ONTOLOGY_OBJECTS.filter((o) => {
    if (domain !== 'all' && o.domain !== domain) return false;
    if (sor !== 'all' && !o.externalSoRConnectors.includes(sor)) return false;
    if (!q) return true;
    const hay = `${o.id} ${o.name} ${o.domain} ${o.description} ${o.ownerRoles.join(' ')} ${o.externalSoRConnectors.join(' ')}`.toLowerCase();
    return hay.includes(q);
  });

  document.getElementById('obj-count-live').textContent = `Showing ${filtered.length} of ${ONTOLOGY_OBJECTS.length} Business Objects`;

  const tbody = document.getElementById('obj-table-body');
  clearChildren(tbody);

  for (const obj of filtered) {
    const tr = el('tr');
    tr.dataset.objectId = obj.id;
    if (obj.id === selectedObjectId) tr.classList.add('is-selected');

    const tdId = el('td');
    const idBtn = el('button', 'row-select-btn', obj.id);
    idBtn.type = 'button';
    idBtn.addEventListener('click', () => {
      renderObjectInspector(obj.id, activateTabFn);
      highlightSelectedRow();
    });
    tdId.appendChild(idBtn);

    const tdName = el('td', '', obj.name);
    const tdDomain = el('td', '', domainLabelMap.get(obj.domain) || obj.domain);
    const tdOwners = el('td', '', obj.ownerRoles.join(', '));
    const tdSors = el('td', '', obj.externalSoRConnectors.join(', '));
    const tdLinks = el('td', '', String(obj.linkedObjects.length));

    tr.append(tdId, tdName, tdDomain, tdOwners, tdSors, tdLinks);
    tr.addEventListener('click', () => {
      renderObjectInspector(obj.id, activateTabFn);
      highlightSelectedRow();
    });
    tbody.appendChild(tr);
  }
}

function renderRoles() {
  const q = document.getElementById('role-search').value.trim().toLowerCase();
  const domain = document.getElementById('role-domain-filter').value;
  const scope = document.getElementById('role-scope-filter').value;

  const filtered = ONTOLOGY_ROLES.filter((r) => {
    if (domain !== 'all' && r.primaryDomain !== domain) return false;
    if (scope !== 'all' && r.regionScopeMode !== scope) return false;
    if (!q) return true;
    const hay = `${r.id} ${r.name} ${r.code} ${r.mission} ${r.verbs.join(' ')} ${r.ownedObjects.join(' ')}`.toLowerCase();
    return hay.includes(q);
  });

  document.getElementById('role-count-live').textContent = `Showing ${filtered.length} of ${ONTOLOGY_ROLES.length} Digital Workforce Roles`;

  const grid = document.getElementById('role-grid');
  clearChildren(grid);

  for (const r of filtered) {
    const card = el('article', 'role-card');
    const head = el('div', 'role-card-head');
    head.appendChild(el('span', 'pill pill-accent', r.id));
    head.appendChild(el('span', 'pill pill-green', `HOTL Target ${r.greenLaneAutonomyPctTarget}%`));

    const title = el('h3', '', r.name);
    const scopeLine = el(
      'p',
      'role-meta',
      `${domainLabelMap.get(r.primaryDomain) || r.primaryDomain} | Scope: ${r.regionScopeMode} | Escalation: ${r.humanEscalationRole}`
    );
    const mission = el('p', 'detail-copy', r.mission);

    const verbsWrap = el('div', 'chip-list');
    for (const v of r.verbs) {
      verbsWrap.appendChild(el('span', 'chip', v));
    }

    const owned = el('p', 'role-meta', `Owns: ${r.ownedObjects.join(', ')} | Reads: ${r.readableObjects.join(', ')}`);
    const boundary = el('p', 'role-meta', `Irreducible Human Boundary: ${r.irreducibleHumanBoundary}`);

    card.append(head, title, scopeLine, mission, verbsWrap, owned, boundary);
    grid.appendChild(card);
  }
}

function renderTemplates() {
  const q = document.getElementById('tpl-search').value.trim().toLowerCase();
  const vertical = document.getElementById('tpl-vertical-filter').value;

  const filtered = ONTOLOGY_TEMPLATES.filter((t) => {
    if (vertical !== 'all' && t.vertical !== vertical) return false;
    if (!q) return true;
    const hay = `${t.id} ${t.name} ${t.verticalLabel} ${t.objectIds.join(' ')} ${t.roleIds.join(' ')} ${t.primaryHumanBottleneckEliminated} ${t.irreducibleHumanGate}`.toLowerCase();
    return hay.includes(q);
  });

  document.getElementById('tpl-count-live').textContent = `Showing ${filtered.length} of ${ONTOLOGY_TEMPLATES.length} Industry Workflow Playbooks`;

  const tbody = document.getElementById('tpl-table-body');
  clearChildren(tbody);

  for (const t of filtered) {
    const tr = el('tr');
    const ratio = (t.baselineHumanRelayHours / Math.max(0.05, t.targetHotlHours)).toFixed(1);
    tr.append(
      el('td', '', t.id),
      el('td', '', t.name),
      el('td', '', t.verticalLabel),
      el('td', '', `${t.baselineHumanRelayHours}h -> ${t.targetHotlHours}h (${ratio}x)`),
      el('td', '', `${t.greenLaneCoveragePct}%`),
      el('td', '', `${t.objectIds.join(', ')} / ${t.roleIds.join(', ')}`),
      el('td', '', t.irreducibleHumanGate)
    );
    tbody.appendChild(tr);
  }
}

function initSimulator() {
  const objSel = document.getElementById('sim-object-select');
  const roleSel = document.getElementById('sim-role-select');

  for (const o of ONTOLOGY_OBJECTS) {
    const opt = el('option', '', `${o.id} - ${o.name}`);
    opt.value = o.id;
    objSel.appendChild(opt);
  }
  for (const r of ONTOLOGY_ROLES) {
    const opt = el('option', '', `${r.id} - ${r.name} (${r.regionScopeMode})`);
    opt.value = r.id;
    roleSel.appendChild(opt);
  }

  objSel.value = 'OBJ-18';
  roleSel.value = 'DW-09';

  function evaluate() {
    const obj = objectById.get(objSel.value) || ONTOLOGY_OBJECTS[0];
    const role = roleById.get(roleSel.value) || ONTOLOGY_ROLES[0];
    const scenario = document.getElementById('sim-scenario-select').value;
    const region = document.getElementById('sim-region-select').value;

    const authorizedWrite = role.ownedObjects.includes(obj.id);
    const regionViolation =
      scenario === 'cross_region_probe' ||
      (role.regionScopeMode === 'scoped_region' && region === 'south_region_mismatch');

    let decision = 'HOTL_GREEN_LANE';
    let badgeClass = 'pill pill-green';
    let summary = '';
    let rollbackRequired = true;

    if (regionViolation) {
      decision = 'BLOCK_REGION_RBAC';
      badgeClass = 'pill pill-red';
      rollbackRequired = false;
      summary = `Deterministically blocked by OBJ-59 MultiRegionRbacScope: ${role.id} (${role.name}) cannot cross region isolation boundary on ${obj.id} (${obj.name}). Zero external writes executed.`;
    } else if (!authorizedWrite) {
      decision = 'BLOCK_ROLE_SCOPE';
      badgeClass = 'pill pill-red';
      rollbackRequired = false;
      summary = `Blocked by least-privilege role contract: ${role.id} (${role.name}) does not own write authority over ${obj.id} (${obj.name}). Valid owners: ${obj.ownerRoles.join(', ')}.`;
    } else if (scenario === 'irreducible_human') {
      decision = 'ESCALATE_IRREDUCIBLE_HITL';
      badgeClass = 'pill pill-amber';
      rollbackRequired = false;
      summary = `Routed directly to ${role.humanEscalationRole} under OBJ-64 IrreducibleHumanJudgmentGate with a pre-assembled one-page object dossier. Irreducible boundary: ${role.irreducibleHumanBoundary}`;
    } else if (scenario === 'threshold_breach') {
      decision = 'ESCALATE_POLICY_EXCEPTION_HITL';
      badgeClass = 'pill pill-amber';
      rollbackRequired = false;
      summary = `Policy threshold breached for ${obj.hotlGreenLaneRule.ruleId}. Intermediate approval tiers collapsed; verified exception dossier sent directly to ${role.humanEscalationRole}.`;
    } else {
      decision = 'HOTL_GREEN_LANE';
      badgeClass = 'pill pill-green';
      rollbackRequired = true;
      summary = `Autonomous 24x7 HOTL Green-Lane execution approved for ${role.id} on ${obj.id} (${obj.hotlGreenLaneRule.ruleId}). Captures OBJ-60 pre-write rollback snapshot and logs SHA-256 lineage entry in OBJ-61.`;
    }

    const payload = {
      evaluator: 'nexusclaw-accessible-ontology-hotl-v1',
      mutatesSorSchema: false,
      decision,
      object: { id: obj.id, name: obj.name, domain: obj.domain, sorConnectors: obj.externalSoRConnectors },
      role: { id: role.id, name: role.name, regionScopeMode: role.regionScopeMode, greenLaneTargetPct: role.greenLaneAutonomyPctTarget },
      condition: scenario,
      regionScopeCheck: regionViolation ? 'FAILED_CROSS_REGION_ISOLATION' : 'PASSED',
      roleOwnershipCheck: authorizedWrite ? 'OWNER_AUTHORIZED' : 'DENIED_NOT_OWNER',
      preWriteRollbackSnapshotRequired: rollbackRequired,
      escalationTarget: decision.startsWith('ESCALATE') ? role.humanEscalationRole : null,
      greenLaneRule: obj.hotlGreenLaneRule,
    };

    const badge = document.getElementById('sim-decision-badge');
    badge.className = badgeClass;
    badge.textContent = decision;
    document.getElementById('sim-rollback-note').textContent = rollbackRequired
      ? 'OBJ-60 Pre-Write Rollback Snapshot + OBJ-61 SHA-256 Audit Entry Armed'
      : 'Zero Autonomous SoR Write Executed';
    document.getElementById('sim-decision-summary').textContent = summary;

    lastDecisionJson = JSON.stringify(payload, null, 2);
    document.getElementById('sim-json-output').textContent = lastDecisionJson;
  }

  document.getElementById('sim-run-btn').addEventListener('click', evaluate);
  objSel.addEventListener('change', evaluate);
  roleSel.addEventListener('change', evaluate);
  document.getElementById('sim-scenario-select').addEventListener('change', evaluate);
  document.getElementById('sim-region-select').addEventListener('change', evaluate);

  document.getElementById('sim-copy-btn').addEventListener('click', async () => {
    const status = document.getElementById('sim-copy-status');
    try {
      await navigator.clipboard.writeText(lastDecisionJson);
      status.textContent = 'Decision JSON copied to clipboard.';
    } catch {
      status.textContent = 'Clipboard unavailable in this context; select JSON text below.';
    }
  });

  evaluate();
}

function boot() {
  initKpis();
  const { activateTab } = initTabs();
  populateFilters();

  document.getElementById('obj-search').addEventListener('input', () => renderObjects(activateTab));
  document.getElementById('obj-domain-filter').addEventListener('change', () => renderObjects(activateTab));
  document.getElementById('obj-sor-filter').addEventListener('change', () => renderObjects(activateTab));
  document.getElementById('obj-reset-btn').addEventListener('click', () => {
    document.getElementById('obj-search').value = '';
    document.getElementById('obj-domain-filter').value = 'all';
    document.getElementById('obj-sor-filter').value = 'all';
    renderObjects(activateTab);
  });

  document.getElementById('role-search').addEventListener('input', renderRoles);
  document.getElementById('role-domain-filter').addEventListener('change', renderRoles);
  document.getElementById('role-scope-filter').addEventListener('change', renderRoles);

  document.getElementById('tpl-search').addEventListener('input', renderTemplates);
  document.getElementById('tpl-vertical-filter').addEventListener('change', renderTemplates);

  renderObjects(activateTab);
  renderObjectInspector(selectedObjectId, activateTab);
  renderRoles();
  renderTemplates();
  initSimulator();
}

boot();
