// Auto-generated from Module 78 canonical schemas by scripts/build-gists-and-pages.mjs
export const ONTOLOGY_STATS = {
  "specVersion": "1.0.0",
  "totalObjects": 72,
  "totalDomains": 9,
  "totalRoles": 26,
  "totalTemplates": 161,
  "totalVerticals": 10,
  "directedLinks": 312,
  "avgGreenLanePct": 88.62,
  "sourceSha256": {
    "objects72": "82ccde20048d6e7820454b3629c91dee905199bc911e58d594d4363c1170719b",
    "roles26": "6d88cbc39778c5183372ecf3c56b694dacc598140b522271ca7549651c66e40c",
    "templates161": "083b4412de4a0bd5b814dd0e964ee2aa8aec8084589a42e708ffcd682978fd19"
  }
};
export const ONTOLOGY_DOMAINS = [
  {
    "key": "customer_lead",
    "label": "Customer & Lead Capture",
    "objectRange": "OBJ-01..OBJ-08"
  },
  {
    "key": "design_solution",
    "label": "Design, Engineering & Solution Architecture",
    "objectRange": "OBJ-09..OBJ-16"
  },
  {
    "key": "commercial_order",
    "label": "Commercial Quoting & Order Lifecycle",
    "objectRange": "OBJ-17..OBJ-24"
  },
  {
    "key": "fulfillment_supply",
    "label": "Fulfillment, Factory & Supply Chain",
    "objectRange": "OBJ-25..OBJ-32"
  },
  {
    "key": "field_aftersales",
    "label": "Field Service & After-Sales Resolution",
    "objectRange": "OBJ-33..OBJ-40"
  },
  {
    "key": "finance_dealdesk",
    "label": "Finance, Credit & Deal-Desk Operations",
    "objectRange": "OBJ-41..OBJ-48"
  },
  {
    "key": "regional_bi_action",
    "label": "Regional BI & Actionable Commercial Intelligence",
    "objectRange": "OBJ-49..OBJ-56"
  },
  {
    "key": "org_rules_governance",
    "label": "Organizational Rules, HOTL & Governance Spine",
    "objectRange": "OBJ-57..OBJ-64"
  },
  {
    "key": "partner_channel_ops",
    "label": "Partner, Dealer & Cross-Border Channel Operations",
    "objectRange": "OBJ-65..OBJ-72"
  }
];
export const ONTOLOGY_OBJECTS = [
  {
    "id": "OBJ-01",
    "name": "StoreLead",
    "domain": "customer_lead",
    "description": "Structured walk-in or showroom customer opportunity capturing contact intent, budget band, room scope, and assigned territory directly at intake.",
    "lifecycleStates": [
      "captured",
      "qualified",
      "floorplan_linked",
      "proposal_active",
      "converted",
      "archived"
    ],
    "ownerRoles": [
      "DW-01"
    ],
    "linkedObjects": [
      "OBJ-02",
      "OBJ-08",
      "OBJ-09",
      "OBJ-50"
    ],
    "externalSoRConnectors": [
      "CRM",
      "IM",
      "POS"
    ],
    "eliminatedHumanGlue": "Eliminates showroom reps pasting scattered chat screenshots and handwritten notes into CRM hours after the customer leaves.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-01",
      "summary": "Auto-qualify and assign territory showroom leads within standard regional SLA when contact identity and budget tier are complete.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.75,
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "vip_executive_walkin",
        "condition": "Account flagged as flagship VIP or multi-property estate requiring senior relationship handling",
        "escalationRole": "showroom_store_manager",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "duplicate_territory_conflict",
        "condition": "Lead overlaps an active account owned by another showroom or dealer",
        "escalationRole": "regional_commercial_director",
        "irreducibleHumanJudgment": false
      }
    ]
  },
  {
    "id": "OBJ-02",
    "name": "FloorplanRequirement",
    "domain": "customer_lead",
    "description": "Versioned spatial geometry, room dimensions, utility constraints, and lifestyle requirements captured for modular or custom design matching.",
    "lifecycleStates": [
      "uploaded",
      "dimensions_parsed",
      "constraints_verified",
      "matched",
      "locked_for_cad"
    ],
    "ownerRoles": [
      "DW-01",
      "DW-02"
    ],
    "linkedObjects": [
      "OBJ-01",
      "OBJ-09",
      "OBJ-10",
      "OBJ-31"
    ],
    "externalSoRConnectors": [
      "CAD/VR",
      "IM",
      "CRM"
    ],
    "eliminatedHumanGlue": "Eliminates multi-day back-and-forth chat threads between store guides and designers clarifying missing wall measurements.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-02",
      "summary": "Auto-parse standard residential floorplans and trigger instant first-match retrieval when dimension confidence meets threshold.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.8
      }
    },
    "exceptionTriggers": [
      {
        "code": "structural_load_bearing_change",
        "condition": "Customer requests removal or modification of load-bearing walls or plumbing risers",
        "escalationRole": "lead_spatial_architect",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "unreadable_geometry_scan",
        "condition": "Uploaded blueprint or photo lacks minimum scale markers after automated recovery",
        "escalationRole": "showroom_store_manager",
        "irreducibleHumanJudgment": false
      }
    ]
  },
  {
    "id": "OBJ-03",
    "name": "OmnichannelInquiry",
    "domain": "customer_lead",
    "description": "Unified inbound prospect or buyer inquiry normalized across web chat, social storefronts, marketplaces, and messaging channels.",
    "lifecycleStates": [
      "ingested",
      "intent_classified",
      "routed",
      "responded",
      "converted_or_closed"
    ],
    "ownerRoles": [
      "DW-01",
      "DW-22"
    ],
    "linkedObjects": [
      "OBJ-01",
      "OBJ-07",
      "OBJ-08",
      "OBJ-68"
    ],
    "externalSoRConnectors": [
      "IM",
      "CRM",
      "EcommercePlatform"
    ],
    "eliminatedHumanGlue": "Eliminates customer service reps manually copying multilingual questions between storefront inboxes and regional sales chats.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-03",
      "summary": "Classify, translate, and answer standard product, sizing, and delivery inquiries autonomously across active storefronts.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.78
      }
    },
    "exceptionTriggers": [
      {
        "code": "high_emotion_escalation",
        "condition": "Customer expresses severe dissatisfaction, legal threat, or public brand complaint",
        "escalationRole": "customer_service_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "regulated_claim_question",
        "condition": "Inquiry requests off-catalog clinical, safety, or warranty commitment beyond published spec",
        "escalationRole": "director_global_ecommerce",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-04",
    "name": "AccountProfile",
    "domain": "customer_lead",
    "description": "Living B2B or key-account master entity consolidating org hierarchy, contract history, service health, and stakeholder context across systems.",
    "lifecycleStates": [
      "prospect",
      "active_evaluation",
      "contracted",
      "expanding",
      "renewal_watch"
    ],
    "ownerRoles": [
      "DW-05",
      "DW-24"
    ],
    "linkedObjects": [
      "OBJ-06",
      "OBJ-08",
      "OBJ-17",
      "OBJ-41",
      "OBJ-54"
    ],
    "externalSoRConnectors": [
      "CRM",
      "ERP",
      "CloudDW"
    ],
    "eliminatedHumanGlue": "Eliminates account executives manually piecing together ERP billing, CRM notes, and support tickets before every client call.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-04",
      "summary": "Continuously enrich account profile fields from verified ERP, CRM, and field-service object updates within territory scope.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "strategic_parent_merge",
        "condition": "Corporate M&A or parent-subsidiary restructuring alters enterprise credit or contract scope",
        "escalationRole": "territory_sales_vp",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "executive_sponsor_departure",
        "condition": "Primary executive buyer departs the client organization during active renewal or bid",
        "escalationRole": "vp_customer_success",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-05",
    "name": "RegionalDistributor",
    "domain": "customer_lead",
    "description": "Structured regional distributor entity linking territory rights, inventory sell-through velocity, credit standing, and compliance status.",
    "lifecycleStates": [
      "applicant",
      "onboarded",
      "active_tier",
      "remediation",
      "suspended"
    ],
    "ownerRoles": [
      "DW-04",
      "DW-21"
    ],
    "linkedObjects": [
      "OBJ-21",
      "OBJ-51",
      "OBJ-65",
      "OBJ-70",
      "OBJ-72"
    ],
    "externalSoRConnectors": [
      "CRM",
      "ERP",
      "CloudDW",
      "DMS"
    ],
    "eliminatedHumanGlue": "Eliminates regional managers emailing spreadsheets to HQ to check distributor sell-in versus sell-out balance.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-05",
      "summary": "Refresh distributor scorecards, stock health ratios, and tier eligibility automatically inside the manager's authorized region.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "territory_poaching_alert",
        "condition": "Cross-territory shipment or unauthorized price undercutting detected in channel telemetry",
        "escalationRole": "vp_channel_operations",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "distributor_termination_review",
        "condition": "Consecutive quarterly compliance or payment failures breach franchise agreement floor",
        "escalationRole": "regional_commercial_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-06",
    "name": "TenderOpportunity",
    "domain": "customer_lead",
    "description": "Formal institutional or hospital bidding opportunity tracking qualification milestones, technical specs, commercial pricing, and submission deadlines.",
    "lifecycleStates": [
      "identified",
      "go_no_go_cleared",
      "package_assembled",
      "submitted",
      "awarded_or_closed"
    ],
    "ownerRoles": [
      "DW-05",
      "DW-20"
    ],
    "linkedObjects": [
      "OBJ-04",
      "OBJ-13",
      "OBJ-14",
      "OBJ-18",
      "OBJ-53"
    ],
    "externalSoRConnectors": [
      "CRM",
      "DMS",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates chaotic tender war-room chat groups where sales, clinical pre-sales, and finance track outdated bid matrices.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-06",
      "summary": "Auto-assemble qualification checklists and standard commercial bid templates when opportunity size and terms stay inside standard policy.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 250000,
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "high_value_strategic_bid",
        "condition": "Total tender contract value exceeds delegated green-lane cap or requires custom financing",
        "escalationRole": "vp_commercial",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "non_standard_bid_penalty",
        "condition": "Tender document includes liquidated damages or performance bond outside standard terms",
        "escalationRole": "general_legal_counsel",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-07",
    "name": "CampaignAttribution",
    "domain": "customer_lead",
    "description": "Closed-loop attribution object connecting marketing campaign spend, omnichannel inquiries, showroom visits, and verified invoiced revenue.",
    "lifecycleStates": [
      "launched",
      "tracking_live",
      "midflight_rebalanced",
      "closed",
      "roi_reconciled"
    ],
    "ownerRoles": [
      "DW-04",
      "DW-22"
    ],
    "linkedObjects": [
      "OBJ-03",
      "OBJ-49",
      "OBJ-50",
      "OBJ-67"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "CRM",
      "AdPlatforms"
    ],
    "eliminatedHumanGlue": "Eliminates marketing analysts exporting five CSVs every Monday to reconcile ad clicks against regional showroom orders.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-07",
      "summary": "Recalculate channel attribution and shift minor campaign budget allocations within pre-approved guardrail bands.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 15000
      }
    },
    "exceptionTriggers": [
      {
        "code": "budget_reallocation_cap",
        "condition": "Recommended channel spend shift exceeds 15 percent of quarterly campaign budget",
        "escalationRole": "regional_commercial_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "attribution_data_anomaly",
        "condition": "Sudden conversion drop suggests broken tracking tag or storefront outage",
        "escalationRole": "director_global_ecommerce",
        "irreducibleHumanJudgment": false
      }
    ]
  },
  {
    "id": "OBJ-08",
    "name": "CustomerPreferenceGraph",
    "domain": "customer_lead",
    "description": "Persistent structured memory of customer aesthetic tastes, decision constraints, communication cadence, and past objections surviving staff turnover.",
    "lifecycleStates": [
      "initialized",
      "active_learning",
      "verified_by_order",
      "transferred_on_handover",
      "archived"
    ],
    "ownerRoles": [
      "DW-01",
      "DW-24"
    ],
    "linkedObjects": [
      "OBJ-01",
      "OBJ-04",
      "OBJ-10",
      "OBJ-62"
    ],
    "externalSoRConnectors": [
      "CRM",
      "IM",
      "CAD/VR"
    ],
    "eliminatedHumanGlue": "Eliminates institutional memory loss when a showroom rep or account manager leaves and their personal chat history disappears.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-08",
      "summary": "Extract non-sensitive structured style, product, and scheduling preferences from verified interaction summaries automatically.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.72
      }
    },
    "exceptionTriggers": [
      {
        "code": "privacy_erasure_request",
        "condition": "Customer submits formal data-subject deletion or opt-out instruction",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": false
      },
      {
        "code": "conflicting_stakeholder_preference",
        "condition": "Procurement and executive buyer state mutually exclusive technical or commercial requirements",
        "escalationRole": "territory_sales_vp",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-09",
    "name": "FloorplanFirstMatch",
    "domain": "design_solution",
    "description": "Rapid first-pass modular layout and cabinetry/fixture match generated directly from FloorplanRequirement and historical reference library.",
    "lifecycleStates": [
      "queued",
      "matched",
      "customer_previewed",
      "refined",
      "promoted_to_vr"
    ],
    "ownerRoles": [
      "DW-02"
    ],
    "linkedObjects": [
      "OBJ-01",
      "OBJ-02",
      "OBJ-10",
      "OBJ-12"
    ],
    "externalSoRConnectors": [
      "CAD/VR",
      "CRM",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates store reps waiting 48 hours for junior designers to sketch basic initial layouts before quoting ballpark budgets.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-09",
      "summary": "Generate and deliver validated standard-module first-match previews in minutes when dimensional fit score exceeds floor.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.82
      }
    },
    "exceptionTriggers": [
      {
        "code": "low_fit_geometry_score",
        "condition": "Irregular room angles or ceiling heights yield fit confidence below green-lane floor",
        "escalationRole": "lead_spatial_architect",
        "irreducibleHumanJudgment": false
      },
      {
        "code": "custom_millwork_request",
        "condition": "Customer requests bespoke architectural joinery outside standard factory catalog",
        "escalationRole": "chief_design_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-10",
    "name": "VrDesignProposal",
    "domain": "design_solution",
    "description": "Version-controlled interactive 3D/VR proposal linking visual renders, material finishes, customer revision comments, and pricing deltas.",
    "lifecycleStates": [
      "drafted",
      "rendered",
      "customer_review",
      "revision_locked",
      "approved_for_bom"
    ],
    "ownerRoles": [
      "DW-03"
    ],
    "linkedObjects": [
      "OBJ-02",
      "OBJ-08",
      "OBJ-09",
      "OBJ-11",
      "OBJ-12"
    ],
    "externalSoRConnectors": [
      "CAD/VR",
      "CRM",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates version confusion across emailed PDFs and chat-group render screenshots during multi-round design iterations.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-10",
      "summary": "Synchronize standard catalog finish swaps and render revisions directly onto the proposal object without manual re-keying.",
      "reversibleWrite": true,
      "thresholds": {
        "maxLeadTimeDeltaDays": 5
      }
    },
    "exceptionTriggers": [
      {
        "code": "non_catalog_material_sourcing",
        "condition": "Selected veneer, stone, or hardware requires custom vendor procurement",
        "escalationRole": "chief_design_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "excessive_revision_loop",
        "condition": "Design exceeds four revision cycles without deposit commitment",
        "escalationRole": "showroom_store_manager",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-11",
    "name": "CadBomSpec",
    "domain": "design_solution",
    "description": "Production-grade Bill of Materials and CAD specification bridging approved designs directly into factory ERP and MES execution.",
    "lifecycleStates": [
      "generated",
      "engineering_checked",
      "costed",
      "released_to_factory",
      "superseded_by_ecn"
    ],
    "ownerRoles": [
      "DW-03",
      "DW-08"
    ],
    "linkedObjects": [
      "OBJ-10",
      "OBJ-12",
      "OBJ-15",
      "OBJ-25",
      "OBJ-26"
    ],
    "externalSoRConnectors": [
      "CAD/VR",
      "PLM",
      "ERP",
      "MES"
    ],
    "eliminatedHumanGlue": "Eliminates designers and manufacturing engineers manually re-typing part numbers from CAD drawings into ERP BOM tables.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-11",
      "summary": "Auto-compile and validate standard catalog CAD BOMs when manufacturability rules and tolerance checks pass.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.9
      }
    },
    "exceptionTriggers": [
      {
        "code": "manufacturability_rule_failure",
        "condition": "Panel span, hinge load, or CNC tolerance violates factory engineering rulebook",
        "escalationRole": "vp_engineering",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "discontinued_component_in_bom",
        "condition": "BOM references an end-of-life SKU without pre-approved engineering substitute",
        "escalationRole": "vp_supply_chain",
        "irreducibleHumanJudgment": false
      }
    ]
  },
  {
    "id": "OBJ-12",
    "name": "SolutionQuoteBundle",
    "domain": "design_solution",
    "description": "Structured commercial quote combining verified BOM cost, service installation tiers, freight estimates, and policy margin guardrails.",
    "lifecycleStates": [
      "priced",
      "margin_verified",
      "sent_to_customer",
      "accepted",
      "expired"
    ],
    "ownerRoles": [
      "DW-03",
      "DW-09"
    ],
    "linkedObjects": [
      "OBJ-09",
      "OBJ-10",
      "OBJ-11",
      "OBJ-17",
      "OBJ-18"
    ],
    "externalSoRConnectors": [
      "ERP",
      "CRM",
      "CPQ"
    ],
    "eliminatedHumanGlue": "Eliminates manual Excel quote sheets where stale unit prices silently erode gross margin before deal close.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-12",
      "summary": "Generate and release quotes automatically when net discount remains within standard list-price corridor and margin clears policy floor.",
      "reversibleWrite": true,
      "thresholds": {
        "maxDiscountPct": 12,
        "maxAmountUsd": 150000
      }
    },
    "exceptionTriggers": [
      {
        "code": "discount_above_floor",
        "condition": "Requested quote discount exceeds 12 percent policy corridor or drops gross margin below threshold",
        "escalationRole": "vp_commercial",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "custom_payment_milestone",
        "condition": "Customer demands non-standard deferred acceptance or retention payment schedule",
        "escalationRole": "corporate_credit_controller",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-13",
    "name": "ClinicalDemoPlan",
    "domain": "design_solution",
    "description": "Regulated pre-sales evaluation plan specifying clinical trial units, hospital site readiness, application specialist scheduling, and compliance checklists.",
    "lifecycleStates": [
      "requested",
      "compliance_checked",
      "demo_scheduled",
      "completed",
      "converted_to_order"
    ],
    "ownerRoles": [
      "DW-20"
    ],
    "linkedObjects": [
      "OBJ-06",
      "OBJ-14",
      "OBJ-16",
      "OBJ-29",
      "OBJ-69"
    ],
    "externalSoRConnectors": [
      "CRM",
      "ERP",
      "QMS"
    ],
    "eliminatedHumanGlue": "Eliminates email chains between regional medical reps, clinical specialists, and demo-pool warehouses booking evaluation hardware.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-13",
      "summary": "Reserve standard approved demo kits and generate hospital evaluation schedules when regulatory certificates are current.",
      "reversibleWrite": true,
      "thresholds": {
        "maxLeadTimeDeltaDays": 7
      }
    },
    "exceptionTriggers": [
      {
        "code": "novel_regulatory_liability",
        "condition": "Hospital evaluation agreement requires non-standard clinical study or off-label attestation",
        "escalationRole": "medical_affairs_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "demo_fleet_allocation_conflict",
        "condition": "Requested demo unit conflicts with a Tier-1 strategic tender evaluation",
        "escalationRole": "territory_sales_vp",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-14",
    "name": "TechnicalRfpPackage",
    "domain": "design_solution",
    "description": "Structured enterprise RFP response package assembling verified architecture specs, compliance matrices, and delivery commitments without copy-paste drift.",
    "lifecycleStates": [
      "parsed",
      "evidence_mapped",
      "draft_compiled",
      "review_cleared",
      "submitted"
    ],
    "ownerRoles": [
      "DW-20",
      "DW-05"
    ],
    "linkedObjects": [
      "OBJ-06",
      "OBJ-13",
      "OBJ-16",
      "OBJ-19",
      "OBJ-69"
    ],
    "externalSoRConnectors": [
      "CRM",
      "PLM",
      "DMS"
    ],
    "eliminatedHumanGlue": "Eliminates Copilot-generated verbose RFP drafts flooding legal and engineering reviewers with unverified product claims.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-14",
      "summary": "Auto-populate verified technical specification responses directly from authoritative PLM and certificate objects.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.85
      }
    },
    "exceptionTriggers": [
      {
        "code": "roadmap_commitment_requested",
        "condition": "RFP mandates legally binding delivery dates for unreleased product capabilities",
        "escalationRole": "vp_engineering",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "custom_security_indemnity",
        "condition": "RFP questionnaire demands unlimited liability or custom audit rights",
        "escalationRole": "general_legal_counsel",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-15",
    "name": "EngineeringChangeNotice",
    "domain": "design_solution",
    "description": "Canonical engineering revision object tracking part substitutions, tolerance updates, affected open work orders, and cost impacts across departments.",
    "lifecycleStates": [
      "initiated",
      "impact_traced",
      "propagated",
      "factory_cutover",
      "closed"
    ],
    "ownerRoles": [
      "DW-08"
    ],
    "linkedObjects": [
      "OBJ-11",
      "OBJ-16",
      "OBJ-25",
      "OBJ-26",
      "OBJ-44"
    ],
    "externalSoRConnectors": [
      "PLM",
      "ERP",
      "MES",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates 10-day cross-department ECN sign-off binders and manual factory bulletin emails that miss open customer orders.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-15",
      "summary": "Auto-propagate minor form-fit-function equivalent ECNs impacting at most 10 open work orders with margin delta under 2 percent.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAutoAffectedOrders": 10,
        "maxMarginDropPct": 2
      }
    },
    "exceptionTriggers": [
      {
        "code": "high_blast_radius_ecn",
        "condition": "ECN impacts more than 10 active factory work orders or alters customer-visible specification",
        "escalationRole": "vp_engineering",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "regulatory_recertification_required",
        "condition": "Engineering modification invalidates existing safety, medical, or export certification",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-16",
    "name": "SampleValidationRecord",
    "domain": "design_solution",
    "description": "Structured engineering or clinical sample test record verifying dimensional accuracy, lab test metrics, and buyer sign-off before mass production.",
    "lifecycleStates": [
      "dispatched",
      "testing_in_progress",
      "results_logged",
      "validated",
      "rejected"
    ],
    "ownerRoles": [
      "DW-20",
      "DW-08"
    ],
    "linkedObjects": [
      "OBJ-13",
      "OBJ-14",
      "OBJ-15",
      "OBJ-25"
    ],
    "externalSoRConnectors": [
      "PLM",
      "QMS",
      "ERP"
    ],
    "eliminatedHumanGlue": "Eliminates lost lab reports and unrecorded verbal customer sample approvals delaying factory production release.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-16",
      "summary": "Advance sample validation and unlock production handoff automatically when all quantitative lab tolerances pass.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.92
      }
    },
    "exceptionTriggers": [
      {
        "code": "tolerance_deviation_waiver",
        "condition": "Sample falls marginally outside spec and customer proposes a formal engineering deviation",
        "escalationRole": "vp_engineering",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "repeat_sample_failure",
        "condition": "Second consecutive validation batch fails quality acceptance criteria",
        "escalationRole": "plant_operations_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-17",
    "name": "StandardSalesOrder",
    "domain": "commercial_order",
    "description": "Policy-compliant commercial order carrying locked BOM references, credit clearance, delivery promise window, and ERP fulfillment linkage.",
    "lifecycleStates": [
      "created",
      "credit_cleared",
      "released_to_fulfillment",
      "delivered",
      "invoiced"
    ],
    "ownerRoles": [
      "DW-09"
    ],
    "linkedObjects": [
      "OBJ-04",
      "OBJ-12",
      "OBJ-25",
      "OBJ-41",
      "OBJ-42"
    ],
    "externalSoRConnectors": [
      "ERP",
      "CRM",
      "OMS"
    ],
    "eliminatedHumanGlue": "Eliminates serial four-level OA approval stamps on standard orders that already satisfy price-list and credit policy.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-17",
      "summary": "Release standard orders to factory and warehouse automatically when discount, credit limit, and BOM checks clear policy.",
      "reversibleWrite": true,
      "thresholds": {
        "maxDiscountPct": 12,
        "maxAmountUsd": 200000
      }
    },
    "exceptionTriggers": [
      {
        "code": "credit_limit_exceeded",
        "condition": "Order value pushes customer exposure above approved credit limit",
        "escalationRole": "corporate_credit_controller",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "order_value_above_cap",
        "condition": "Single order exceeds automated release cap and requires executive commercial visibility",
        "escalationRole": "vp_commercial",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-18",
    "name": "NonStandardDiscountRequest",
    "domain": "commercial_order",
    "description": "Structured commercial exception object documenting competitive justification, margin impact, and customer lifetime value for above-corridor pricing.",
    "lifecycleStates": [
      "submitted",
      "margin_modeled",
      "pending_exception_review",
      "approved_or_countered",
      "closed"
    ],
    "ownerRoles": [
      "DW-09"
    ],
    "linkedObjects": [
      "OBJ-06",
      "OBJ-12",
      "OBJ-20",
      "OBJ-44"
    ],
    "externalSoRConnectors": [
      "CRM",
      "ERP",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates vague chat pleas for discounts by pre-assembling margin simulation and account history into one structured brief.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-18",
      "summary": "Auto-clear minor promotional adjustments up to 12 percent within pre-approved seasonal campaign bands; escalate all deeper concessions.",
      "reversibleWrite": true,
      "thresholds": {
        "maxDiscountPct": 12,
        "maxMarginDropPct": 3
      }
    },
    "exceptionTriggers": [
      {
        "code": "strategic_pricing_exception",
        "condition": "Requested discount breaches 12 percent policy corridor or compresses net margin below floor",
        "escalationRole": "vp_commercial",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "multi_year_price_freeze",
        "condition": "Customer requests fixed pricing beyond 12 months without raw-material indexation",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-19",
    "name": "ContractRedlineVersion",
    "domain": "commercial_order",
    "description": "Clause-level diff object comparing counterparty legal redlines against approved corporate playbooks and fallback wording libraries.",
    "lifecycleStates": [
      "received",
      "clauses_classified",
      "playbook_reconciled",
      "legal_cleared",
      "executed"
    ],
    "ownerRoles": [
      "DW-11"
    ],
    "linkedObjects": [
      "OBJ-14",
      "OBJ-20",
      "OBJ-22",
      "OBJ-64"
    ],
    "externalSoRConnectors": [
      "CLM",
      "CRM",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates legal teams manually re-reading 40-page contracts just to confirm standard confidentiality and notice edits.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-19",
      "summary": "Accept pre-approved fallback wording for standard administrative clauses automatically and track clean diff lineage.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.9
      }
    },
    "exceptionTriggers": [
      {
        "code": "novel_legal_clause_negotiation",
        "condition": "Redline modifies liability caps, IP ownership, governing law, or indemnity structure",
        "escalationRole": "general_legal_counsel",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "cross_border_data_transfer_clause",
        "condition": "Counterparty inserts bespoke cross-border data residency or audit obligations",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-20",
    "name": "DealDeskApprovalTicket",
    "domain": "commercial_order",
    "description": "Unified cross-functional commercial governance dossier consolidating pricing, credit, legal, and delivery exception checks into one single view.",
    "lifecycleStates": [
      "opened",
      "auto_checks_complete",
      "escalated_exception",
      "decided",
      "archived"
    ],
    "ownerRoles": [
      "DW-09",
      "DW-11"
    ],
    "linkedObjects": [
      "OBJ-17",
      "OBJ-18",
      "OBJ-19",
      "OBJ-41",
      "OBJ-63"
    ],
    "externalSoRConnectors": [
      "CRM",
      "ERP",
      "CLM",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates sequential four-department OA ticket chains where finance waits on legal while sales chases both in group chat.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-20",
      "summary": "Auto-close Deal Desk tickets in parallel when automated margin, credit, and clause checks all stay within policy thresholds.",
      "reversibleWrite": true,
      "thresholds": {
        "maxDiscountPct": 12,
        "maxAmountUsd": 200000
      }
    },
    "exceptionTriggers": [
      {
        "code": "dual_control_exception",
        "condition": "Deal combines both non-standard pricing and non-standard legal liability terms",
        "escalationRole": "vp_commercial",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "quarter_end_revenue_recognition",
        "condition": "Custom acceptance language could alter IFRS/ASC revenue recognition timing",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-21",
    "name": "ChannelRebateAgreement",
    "domain": "commercial_order",
    "description": "Structured partner volume-rebate contract linking tiered sell-through targets directly to verified ERP invoices and quarterly settlement accruals.",
    "lifecycleStates": [
      "drafted",
      "active",
      "accruing",
      "reconciled",
      "settled"
    ],
    "ownerRoles": [
      "DW-18"
    ],
    "linkedObjects": [
      "OBJ-05",
      "OBJ-42",
      "OBJ-47",
      "OBJ-72"
    ],
    "externalSoRConnectors": [
      "ERP",
      "DMS",
      "CloudDW"
    ],
    "eliminatedHumanGlue": "Eliminates end-of-quarter manual rebate spreadsheets and email disputes between distributors and finance.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-21",
      "summary": "Calculate monthly rebate accruals and release standard tier payouts when ERP invoice reconciliation matches 100 percent.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 100000
      }
    },
    "exceptionTriggers": [
      {
        "code": "retroactive_rebate_override",
        "condition": "Regional leader requests retroactive tier credit despite missed volume target",
        "escalationRole": "vp_channel_finance",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "channel_stuffing_variance",
        "condition": "Spike in quarter-end sell-in accompanied by elevated return rate triggers audit flag",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-22",
    "name": "SubscriptionRenewalOrder",
    "domain": "commercial_order",
    "description": "Recurring SaaS or maintenance contract renewal object tracking usage expansion, uplift terms, invoice readiness, and churn signals.",
    "lifecycleStates": [
      "upcoming_90d",
      "usage_verified",
      "quote_issued",
      "renewed",
      "churned"
    ],
    "ownerRoles": [
      "DW-19"
    ],
    "linkedObjects": [
      "OBJ-04",
      "OBJ-19",
      "OBJ-42",
      "OBJ-54"
    ],
    "externalSoRConnectors": [
      "CRM",
      "BillingEngine",
      "ERP"
    ],
    "eliminatedHumanGlue": "Eliminates CS managers manually reconciling seat counts across billing portals and CRM 48 hours before renewal expiry.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-22",
      "summary": "Auto-generate and process standard flat or contractual-uplift renewals when account health score is green.",
      "reversibleWrite": true,
      "thresholds": {
        "maxDiscountPct": 10,
        "maxAmountUsd": 150000
      }
    },
    "exceptionTriggers": [
      {
        "code": "enterprise_downsell_risk",
        "condition": "Account requests seat contraction exceeding 15 percent or signals competitive displacement",
        "escalationRole": "vp_customer_success",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "custom_multiyear_optout",
        "condition": "Customer inserts convenience termination clause into multi-year renewal",
        "escalationRole": "general_legal_counsel",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-23",
    "name": "CrossBorderCustomsOrder",
    "domain": "commercial_order",
    "description": "Export/import fulfillment order synchronizing HS codes, commercial invoices, origin certificates, carrier manifests, and duties across borders.",
    "lifecycleStates": [
      "manifest_built",
      "docs_verified",
      "customs_filed",
      "cleared",
      "delivered"
    ],
    "ownerRoles": [
      "DW-22",
      "DW-13"
    ],
    "linkedObjects": [
      "OBJ-29",
      "OBJ-48",
      "OBJ-68",
      "OBJ-69"
    ],
    "externalSoRConnectors": [
      "ERP",
      "TMS",
      "CustomsBrokerAPI"
    ],
    "eliminatedHumanGlue": "Eliminates logistics coordinators manually re-typing packing lists into multiple broker portals and missing HS-code mismatches.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-23",
      "summary": "Generate and submit standard customs packets automatically when SKU HS codes and export certificates are verified current.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 120000
      }
    },
    "exceptionTriggers": [
      {
        "code": "tariff_classification_dispute",
        "condition": "Destination customs flags HS code ambiguity or sudden anti-dumping duty change",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "export_control_hold",
        "condition": "Destination entity or dual-use component triggers compliance screening hold",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-24",
    "name": "FranchiseReplenishmentOrder",
    "domain": "commercial_order",
    "description": "Automated store or franchise restocking order driven by live POS sell-through velocity, safety stock bands, and regional warehouse availability.",
    "lifecycleStates": [
      "forecasted",
      "policy_checked",
      "allocated",
      "shipped",
      "received"
    ],
    "ownerRoles": [
      "DW-21",
      "DW-10"
    ],
    "linkedObjects": [
      "OBJ-05",
      "OBJ-26",
      "OBJ-30",
      "OBJ-51"
    ],
    "externalSoRConnectors": [
      "POS",
      "ERP",
      "WMS"
    ],
    "eliminatedHumanGlue": "Eliminates store managers spending Sunday nights filling out manual replenishment Excel templates.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-24",
      "summary": "Auto-approve and release replenishment orders when quantities match POS velocity bands and franchise credit is clear.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 50000,
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "abnormal_stock_hoarding",
        "condition": "Requested order exceeds 2.5x historical seasonal sell-through velocity",
        "escalationRole": "vp_channel_operations",
        "irreducibleHumanJudgment": false
      },
      {
        "code": "franchise_credit_block",
        "condition": "Franchisee has overdue invoices exceeding policy grace period",
        "escalationRole": "corporate_credit_controller",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-25",
    "name": "FactoryWorkOrder",
    "domain": "fulfillment_supply",
    "description": "Shop-floor production execution object linking customer order priority, locked CAD BOM revision, machine slot allocation, and quality checkpoints.",
    "lifecycleStates": [
      "planned",
      "material_kitted",
      "in_production",
      "qa_passed",
      "packed_for_dispatch"
    ],
    "ownerRoles": [
      "DW-12"
    ],
    "linkedObjects": [
      "OBJ-11",
      "OBJ-15",
      "OBJ-17",
      "OBJ-26",
      "OBJ-30"
    ],
    "externalSoRConnectors": [
      "ERP",
      "MES",
      "WMS"
    ],
    "eliminatedHumanGlue": "Eliminates production planners reconciling paper shop travelers against ERP order updates every shift.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-25",
      "summary": "Release and resequence standard production slots automatically when material kitting is ready and promise shift is within 2 days.",
      "reversibleWrite": true,
      "thresholds": {
        "maxLeadTimeDeltaDays": 2
      }
    },
    "exceptionTriggers": [
      {
        "code": "strategic_order_bumping",
        "condition": "Schedule compression requires bumping another key-account order past contract SLA",
        "escalationRole": "plant_operations_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "overtime_shift_required",
        "condition": "Backlog surge exceeds standard shift capacity and requires paid weekend overtime",
        "escalationRole": "plant_operations_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-26",
    "name": "MaterialShortageAlert",
    "domain": "fulfillment_supply",
    "description": "Real-time inventory or component deficit object pinpointing impacted work orders, approved alternate SKUs, and days-of-cover remaining.",
    "lifecycleStates": [
      "detected",
      "alternates_evaluated",
      "mitigation_dispatched",
      "replenished",
      "resolved"
    ],
    "ownerRoles": [
      "DW-10"
    ],
    "linkedObjects": [
      "OBJ-11",
      "OBJ-15",
      "OBJ-25",
      "OBJ-27",
      "OBJ-55"
    ],
    "externalSoRConnectors": [
      "ERP",
      "WMS",
      "MES"
    ],
    "eliminatedHumanGlue": "Eliminates frantic morning standups discovering missing hardware only after panels reach the assembly line.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-26",
      "summary": "Auto-reallocate safety buffer stock or trigger pre-approved alternate SKU substitution when BOM equivalence is verified.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 30000,
        "maxLeadTimeDeltaDays": 3
      }
    },
    "exceptionTriggers": [
      {
        "code": "line_stop_imminent",
        "condition": "Zero stock across all hubs threatens factory line stoppage within 48 hours",
        "escalationRole": "vp_supply_chain",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "unqualified_alternate_vendor",
        "condition": "Only available substitute component comes from a vendor outside the approved quality list",
        "escalationRole": "vp_engineering",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-27",
    "name": "UrgentPurchaseRequisition",
    "domain": "fulfillment_supply",
    "description": "Fast-track procurement requisition generated directly from verified shortage or ECN demand with supplier price-contract validation.",
    "lifecycleStates": [
      "generated",
      "budget_checked",
      "po_issued",
      "acknowledged",
      "received"
    ],
    "ownerRoles": [
      "DW-10"
    ],
    "linkedObjects": [
      "OBJ-26",
      "OBJ-28",
      "OBJ-45",
      "OBJ-46"
    ],
    "externalSoRConnectors": [
      "ERP",
      "SRM"
    ],
    "eliminatedHumanGlue": "Eliminates buyers manually filling out emergency OA purchase forms while factory production waits idle.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-27",
      "summary": "Issue purchase orders automatically against active master supplier agreements up to delegated spend cap.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 25000
      }
    },
    "exceptionTriggers": [
      {
        "code": "expedite_freight_cap_exceeded",
        "condition": "Air-freight surcharge or spot-market price premium exceeds 15 percent over contract baseline",
        "escalationRole": "vp_supply_chain",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "requisition_above_cap",
        "condition": "Total urgent procurement value exceeds delegated autonomous PO threshold",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-28",
    "name": "SupplierDeliveryMilestone",
    "domain": "fulfillment_supply",
    "description": "Inbound vendor shipment milestone tracking ASN confirmation, quality inspection pass, and downstream factory schedule impact.",
    "lifecycleStates": [
      "scheduled",
      "asn_confirmed",
      "in_transit",
      "qc_inspected",
      "dock_received"
    ],
    "ownerRoles": [
      "DW-10",
      "DW-12"
    ],
    "linkedObjects": [
      "OBJ-25",
      "OBJ-27",
      "OBJ-46",
      "OBJ-55"
    ],
    "externalSoRConnectors": [
      "SRM",
      "ERP",
      "WMS"
    ],
    "eliminatedHumanGlue": "Eliminates procurement expediters chasing supplier updates over personal messaging apps one PO at a time.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-28",
      "summary": "Absorb minor inbound ETA updates within 2-day buffer and automatically sync updated availability to factory scheduling.",
      "reversibleWrite": true,
      "thresholds": {
        "maxLeadTimeDeltaDays": 2
      }
    },
    "exceptionTriggers": [
      {
        "code": "incoming_qc_lot_rejection",
        "condition": "Received supplier lot fails incoming quality sampling threshold",
        "escalationRole": "plant_operations_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "chronic_supplier_delay",
        "condition": "Supplier misses committed delivery window by more than 5 days on critical-path SKU",
        "escalationRole": "vp_supply_chain",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-29",
    "name": "ColdChainShipmentBatch",
    "domain": "fulfillment_supply",
    "description": "Temperature-monitored logistics batch for reagents, medical devices, or perishables tracking sensor telemetry, lane handoffs, and thermal compliance.",
    "lifecycleStates": [
      "packed_validated",
      "in_transit",
      "checkpoint_verified",
      "delivered",
      "qa_released"
    ],
    "ownerRoles": [
      "DW-13"
    ],
    "linkedObjects": [
      "OBJ-13",
      "OBJ-23",
      "OBJ-30",
      "OBJ-69"
    ],
    "externalSoRConnectors": [
      "TMS",
      "IoTTelemetry",
      "WMS",
      "QMS"
    ],
    "eliminatedHumanGlue": "Eliminates dispatchers manually polling three carrier websites and texting drivers when ambient temperatures spike.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-29",
      "summary": "Auto-log compliant telemetry checkpoints and execute standard re-icing or hub reroutes when thermal excursion stays under 15 minutes.",
      "reversibleWrite": true,
      "thresholds": {
        "maxTempExcursionMinutes": 15
      }
    },
    "exceptionTriggers": [
      {
        "code": "coldchain_excursion_critical",
        "condition": "Batch temperature breaches validated stability window for more than 15 minutes",
        "escalationRole": "logistics_quality_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "customs_cold_storage_hold",
        "condition": "Port inspection delays batch beyond passive coolant autonomy limit",
        "escalationRole": "logistics_quality_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-30",
    "name": "WarehouseAllocationSlot",
    "domain": "fulfillment_supply",
    "description": "Coordinated dock, staging bay, and order-kitting slot linking completed factory output to installation trucks or regional distribution.",
    "lifecycleStates": [
      "requested",
      "reserved",
      "staged",
      "loaded",
      "dispatched"
    ],
    "ownerRoles": [
      "DW-13",
      "DW-07"
    ],
    "linkedObjects": [
      "OBJ-24",
      "OBJ-25",
      "OBJ-29",
      "OBJ-32"
    ],
    "externalSoRConnectors": [
      "WMS",
      "TMS",
      "ERP"
    ],
    "eliminatedHumanGlue": "Eliminates warehouse leads juggling verbal truck arrival estimates and double-booked installation staging zones.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-30",
      "summary": "Reserve and rebalance staging slots automatically as production finish timestamps and route plans update.",
      "reversibleWrite": true,
      "thresholds": {
        "maxLeadTimeDeltaDays": 2
      }
    },
    "exceptionTriggers": [
      {
        "code": "hub_capacity_saturation",
        "condition": "Regional warehouse staging occupancy exceeds 95 percent requiring overflow 3PL lease",
        "escalationRole": "vp_supply_chain",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "partial_kit_shipment_request",
        "condition": "Sales requests shipping incomplete custom-home order before missing component arrives",
        "escalationRole": "regional_delivery_manager",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-31",
    "name": "SiteMeasurementAppointment",
    "domain": "fulfillment_supply",
    "description": "Precision on-site laser measurement booking synchronizing customer availability, field technician routing, and CAD update verification.",
    "lifecycleStates": [
      "requested",
      "confirmed",
      "on_site_captured",
      "cad_synced",
      "completed"
    ],
    "ownerRoles": [
      "DW-07"
    ],
    "linkedObjects": [
      "OBJ-02",
      "OBJ-10",
      "OBJ-32",
      "OBJ-34"
    ],
    "externalSoRConnectors": [
      "FSM",
      "CAD/VR",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates store reps acting as human switchboards rescheduling measurement visits between homeowners and field technicians.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-31",
      "summary": "Confirm appointments, optimize technician territory routing, and push verified measurements back into CAD automatically.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true,
        "maxLeadTimeDeltaDays": 3
      }
    },
    "exceptionTriggers": [
      {
        "code": "site_not_ready_penalty",
        "condition": "Construction site lacks floor leveling or wall prep on repeat visit requiring fee waiver decision",
        "escalationRole": "regional_delivery_manager",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "major_dimension_discrepancy",
        "condition": "Laser scan differs from initial floorplan by more than 10 percent impacting quoted price",
        "escalationRole": "chief_design_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-32",
    "name": "InstallationDispatchTask",
    "domain": "fulfillment_supply",
    "description": "End-to-end field installation crew dispatch object confirming complete kit arrival, crew certification, site readiness, and job completion.",
    "lifecycleStates": [
      "kitting_verified",
      "crew_assigned",
      "in_progress",
      "punchlist_open",
      "accepted"
    ],
    "ownerRoles": [
      "DW-07"
    ],
    "linkedObjects": [
      "OBJ-30",
      "OBJ-31",
      "OBJ-33",
      "OBJ-34"
    ],
    "externalSoRConnectors": [
      "FSM",
      "WMS",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates crews arriving on site only to discover missing panels or unconfirmed elevator access.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-32",
      "summary": "Dispatch certified installation crews automatically once 100 percent kit staging and customer slot confirmation are verified.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "site_damage_claim",
        "condition": "Property damage or utility strike reported during installation execution",
        "escalationRole": "regional_delivery_manager",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "multi_visit_sla_breach",
        "condition": "Installation requires a third return visit triggering contractual delay compensation",
        "escalationRole": "customer_service_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-33",
    "name": "RemoteVideoTriageSession",
    "domain": "field_aftersales",
    "description": "Guided visual and video diagnostic session resolving calibration, hinge adjustment, or software issues remotely before dispatching field engineers.",
    "lifecycleStates": [
      "initiated",
      "visual_captured",
      "root_cause_classified",
      "resolved_remotely",
      "escalated_to_dispatch"
    ],
    "ownerRoles": [
      "DW-06"
    ],
    "linkedObjects": [
      "OBJ-32",
      "OBJ-35",
      "OBJ-36",
      "OBJ-38",
      "OBJ-40"
    ],
    "externalSoRConnectors": [
      "VideoSupport",
      "CRM",
      "FSM",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates blind on-site service truck rolls caused by vague phone symptoms and missing installation photos.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-33",
      "summary": "Guide remote resolution steps and close verified non-hardware tickets autonomously when visual diagnostic confidence meets floor.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.85
      }
    },
    "exceptionTriggers": [
      {
        "code": "safety_hazard_detected",
        "condition": "Visual feed reveals electrical hazard, structural instability, or clinical device safety risk",
        "escalationRole": "customer_service_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "high_emotion_escalation",
        "condition": "Customer rejects remote triage and demands immediate executive intervention",
        "escalationRole": "customer_service_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-34",
    "name": "InstallationAcceptanceRecord",
    "domain": "field_aftersales",
    "description": "Geo-stamped, photo-verified digital acceptance certificate confirming completed delivery and triggering warranty start and final invoicing.",
    "lifecycleStates": [
      "pending_inspection",
      "photos_verified",
      "customer_signed",
      "invoice_triggered",
      "archived"
    ],
    "ownerRoles": [
      "DW-07",
      "DW-06"
    ],
    "linkedObjects": [
      "OBJ-31",
      "OBJ-32",
      "OBJ-35",
      "OBJ-42"
    ],
    "externalSoRConnectors": [
      "FSM",
      "ERP",
      "CRM"
    ],
    "eliminatedHumanGlue": "Eliminates paper sign-off forms sitting in technician gloveboxes for weeks and delaying revenue invoicing.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-34",
      "summary": "Verify checklist photo completeness, activate warranty entitlement, and release ERP final billing automatically upon digital signature.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.88
      }
    },
    "exceptionTriggers": [
      {
        "code": "conditional_acceptance_dispute",
        "condition": "Customer signs with open aesthetic or functional defect holdback",
        "escalationRole": "regional_delivery_manager",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "acceptance_signature_refusal",
        "condition": "Customer refuses acceptance sign-off citing unagreed scope change",
        "escalationRole": "customer_service_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-35",
    "name": "WarrantyClaimObject",
    "domain": "field_aftersales",
    "description": "Structured entitlement and remediation object linking installation acceptance, failure evidence, parts replacement, and credit-note issuance.",
    "lifecycleStates": [
      "submitted",
      "entitlement_verified",
      "adjudicated",
      "remediation_dispatched",
      "closed"
    ],
    "ownerRoles": [
      "DW-15"
    ],
    "linkedObjects": [
      "OBJ-33",
      "OBJ-34",
      "OBJ-36",
      "OBJ-40",
      "OBJ-42"
    ],
    "externalSoRConnectors": [
      "CRM",
      "ERP",
      "FSM"
    ],
    "eliminatedHumanGlue": "Eliminates multi-week email transfers between support, quality assurance, and finance verifying warranty dates and receipts.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-35",
      "summary": "Approve in-warranty standard part replacements or credit notes automatically up to policy value cap.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 5000
      }
    },
    "exceptionTriggers": [
      {
        "code": "goodwill_out_of_warranty",
        "condition": "Claim falls outside warranty term and rep requests commercial goodwill exception",
        "escalationRole": "customer_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "claim_value_above_cap",
        "condition": "Replacement or refund claim exceeds delegated autonomous adjudication cap",
        "escalationRole": "customer_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-36",
    "name": "SparePartDispatchTicket",
    "domain": "field_aftersales",
    "description": "Targeted replacement-part dispatch ticket linking diagnosed failure codes to nearest regional hub inventory and field engineer schedule.",
    "lifecycleStates": [
      "diagnosed",
      "stock_located",
      "dispatched",
      "installed",
      "core_returned"
    ],
    "ownerRoles": [
      "DW-14",
      "DW-06"
    ],
    "linkedObjects": [
      "OBJ-33",
      "OBJ-35",
      "OBJ-37",
      "OBJ-38"
    ],
    "externalSoRConnectors": [
      "WMS",
      "FSM",
      "ERP"
    ],
    "eliminatedHumanGlue": "Eliminates field technicians ordering wrong spare parts via voice notes and making two trips to every repair site.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-36",
      "summary": "Allocate and ship policy-covered spare parts from nearest regional warehouse when failure diagnosis is confirmed.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 4000,
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "emergency_air_courier_cap",
        "condition": "Critical equipment downtime requires charter or air freight exceeding spend threshold",
        "escalationRole": "field_service_operations_manager",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "serial_batch_defect_cluster",
        "condition": "Three or more identical part failures occur within the same manufacturing lot",
        "escalationRole": "vp_engineering",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-37",
    "name": "FieldEngineerWorkLog",
    "domain": "field_aftersales",
    "description": "Structured on-site repair log capturing parts consumed, root-cause codes, calibration outputs, and technician time directly into the failure graph.",
    "lifecycleStates": [
      "checked_in",
      "work_logged",
      "calibration_verified",
      "signed_off",
      "synced_to_erp"
    ],
    "ownerRoles": [
      "DW-14"
    ],
    "linkedObjects": [
      "OBJ-36",
      "OBJ-38",
      "OBJ-39",
      "OBJ-42"
    ],
    "externalSoRConnectors": [
      "FSM",
      "ERP",
      "QMS"
    ],
    "eliminatedHumanGlue": "Eliminates illegible paper service tickets and missing field failure root causes that never reach engineering.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-37",
      "summary": "Normalize structured repair logs, deduct van-stock parts, and sync billable service hours automatically.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "unplanned_out_of_scope_repair",
        "condition": "Engineer discovers unrelated customer-caused damage requiring paid quote approval",
        "escalationRole": "field_service_operations_manager",
        "irreducibleHumanJudgment": false
      },
      {
        "code": "regulatory_adverse_event",
        "condition": "Medical device field failure meets mandatory regulatory reporting criteria",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-38",
    "name": "EquipmentFailureGraph",
    "domain": "field_aftersales",
    "description": "Cross-fleet reliability knowledge graph linking symptoms, part batches, failure modes, and verified remote or on-site remediation recipes.",
    "lifecycleStates": [
      "signal_ingested",
      "pattern_clustered",
      "recipe_published",
      "ecn_feedback_linked",
      "monitored"
    ],
    "ownerRoles": [
      "DW-14",
      "DW-06"
    ],
    "linkedObjects": [
      "OBJ-15",
      "OBJ-33",
      "OBJ-36",
      "OBJ-37",
      "OBJ-39"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "PLM",
      "FSM"
    ],
    "eliminatedHumanGlue": "Eliminates hard-won troubleshooting know-how staying locked inside senior engineers' heads across regional branches.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-38",
      "summary": "Update failure-to-remediation probability edges automatically from verified closed work logs and video triage sessions.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.8
      }
    },
    "exceptionTriggers": [
      {
        "code": "fleet_recall_threshold",
        "condition": "Failure cluster velocity crosses safety or quality recall review threshold",
        "escalationRole": "vp_engineering",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "supplier_quality_claim",
        "condition": "Root-cause graph attributes systematic defect to Tier-1 component supplier",
        "escalationRole": "vp_supply_chain",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-39",
    "name": "PreventiveMaintenancePlan",
    "domain": "field_aftersales",
    "description": "Proactive maintenance schedule triggered by runtime cycles, failure-graph predictions, and SLA contracts before unplanned downtime hits.",
    "lifecycleStates": [
      "scheduled",
      "parts_prepositioned",
      "customer_confirmed",
      "executed",
      "next_cycle_queued"
    ],
    "ownerRoles": [
      "DW-14"
    ],
    "linkedObjects": [
      "OBJ-37",
      "OBJ-38",
      "OBJ-22",
      "OBJ-54"
    ],
    "externalSoRConnectors": [
      "FSM",
      "IoTTelemetry",
      "CRM"
    ],
    "eliminatedHumanGlue": "Eliminates service coordinators tracking hundreds of annual maintenance due dates in brittle calendar spreadsheets.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-39",
      "summary": "Schedule routine preventive maintenance visits and pre-allocate standard consumable kits automatically within regional routes.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "customer_pm_deferral_risk",
        "condition": "Client defers mandatory clinical or safety maintenance beyond warranty compliance window",
        "escalationRole": "field_service_operations_manager",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "fleet_retrofit_budget",
        "condition": "Proactive component swap across multiple sites exceeds standard maintenance allowance",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-40",
    "name": "CustomerEscalationCase",
    "domain": "field_aftersales",
    "description": "High-priority service recovery dossier uniting timeline facts, financial exposure, and cross-department remediation actions for executive resolution.",
    "lifecycleStates": [
      "opened",
      "dossier_assembled",
      "executive_assigned",
      "remediation_active",
      "resolved"
    ],
    "ownerRoles": [
      "DW-15",
      "DW-06"
    ],
    "linkedObjects": [
      "OBJ-33",
      "OBJ-35",
      "OBJ-54",
      "OBJ-64"
    ],
    "externalSoRConnectors": [
      "CRM",
      "IM",
      "FSM"
    ],
    "eliminatedHumanGlue": "Eliminates executives spending two hours asking five managers for the real story behind an angry client escalation.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-40",
      "summary": "Auto-compile complete object chronology and root-cause evidence within minutes, while reserving final customer recovery commitments for humans.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 1500
      }
    },
    "exceptionTriggers": [
      {
        "code": "high_emotion_customer_deescalation",
        "condition": "Escalation involves emotional executive complaint, social media exposure, or contract cancellation threat",
        "escalationRole": "customer_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "legal_demand_notice",
        "condition": "Customer threatens arbitration, regulatory complaint, or formal legal claim",
        "escalationRole": "general_legal_counsel",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-41",
    "name": "CreditLimitEvaluation",
    "domain": "finance_dealdesk",
    "description": "Real-time customer credit exposure model evaluating payment history, open AR aging, and requested order volume before fulfillment release.",
    "lifecycleStates": [
      "requested",
      "scored",
      "approved_or_capped",
      "monitored",
      "under_review"
    ],
    "ownerRoles": [
      "DW-16"
    ],
    "linkedObjects": [
      "OBJ-04",
      "OBJ-17",
      "OBJ-20",
      "OBJ-43"
    ],
    "externalSoRConnectors": [
      "ERP",
      "CRM",
      "CreditBureauAPI"
    ],
    "eliminatedHumanGlue": "Eliminates sales waiting days for finance clerks to manually sum open ERP orders and aging buckets.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-41",
      "summary": "Auto-approve credit extensions within corporate risk score floor and up to 15 percent temporary seasonal headroom.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 200000
      }
    },
    "exceptionTriggers": [
      {
        "code": "distressed_credit_override",
        "condition": "Account has 60+ day past-due balance yet sales requests shipment release",
        "escalationRole": "corporate_credit_controller",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "credit_exposure_above_cap",
        "condition": "Total customer credit line exceeds delegated automated limit",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-42",
    "name": "InvoiceReconciliationRecord",
    "domain": "finance_dealdesk",
    "description": "Automated three-way match object reconciling Sales Order terms, Installation Acceptance or Delivery proof, and ERP invoice ledger entries.",
    "lifecycleStates": [
      "pending_match",
      "matched",
      "variance_flagged",
      "posted",
      "paid"
    ],
    "ownerRoles": [
      "DW-16"
    ],
    "linkedObjects": [
      "OBJ-17",
      "OBJ-21",
      "OBJ-34",
      "OBJ-43",
      "OBJ-48"
    ],
    "externalSoRConnectors": [
      "ERP",
      "BillingEngine",
      "BankFeed"
    ],
    "eliminatedHumanGlue": "Eliminates accounts receivable teams manually matching PDF remittance advices against ERP invoice rows.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-42",
      "summary": "Auto-reconcile and post invoices when three-way amount variance is under 1 percent or small rounding tolerance.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 500000,
        "maxMarginDropPct": 1
      }
    },
    "exceptionTriggers": [
      {
        "code": "invoice_dispute_variance",
        "condition": "Customer short-pays invoice citing undelivered items or disputed pricing",
        "escalationRole": "corporate_credit_controller",
        "irreducibleHumanJudgment": false
      },
      {
        "code": "duplicate_billing_anomaly",
        "condition": "Ledger match detects potential double-invoicing or unlinked credit memo",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-43",
    "name": "AccountsReceivableDunning",
    "domain": "finance_dealdesk",
    "description": "Context-aware receivable follow-up sequence coordinating polite reminders with active service escalations so angry clients are not blindsided.",
    "lifecycleStates": [
      "aging_detected",
      "reminder_sent",
      "promise_to_pay",
      "escalated_hold",
      "collected"
    ],
    "ownerRoles": [
      "DW-16"
    ],
    "linkedObjects": [
      "OBJ-40",
      "OBJ-41",
      "OBJ-42",
      "OBJ-54"
    ],
    "externalSoRConnectors": [
      "ERP",
      "CRM",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates awkward cross-department collisions where finance sends dunning letters during unresolved service outages.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-43",
      "summary": "Execute tiered L1/L2 payment reminders automatically when zero open critical service escalations exist on the account.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 100000
      }
    },
    "exceptionTriggers": [
      {
        "code": "hard_credit_freeze_key_account",
        "condition": "Overdue balance exceeds 90 days on a strategic key account requiring shipment suspension",
        "escalationRole": "corporate_credit_controller",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "bad_debt_restructuring",
        "condition": "Customer requests formal installment restructuring or partial debt write-off",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-44",
    "name": "MarginVarianceAlert",
    "domain": "finance_dealdesk",
    "description": "Early-warning margin drift object catching raw-material cost hikes, ECN cost adders, freight surges, or discount erosion before close.",
    "lifecycleStates": [
      "triggered",
      "drivers_attributed",
      "remediation_proposed",
      "acknowledged",
      "closed"
    ],
    "ownerRoles": [
      "DW-17"
    ],
    "linkedObjects": [
      "OBJ-15",
      "OBJ-18",
      "OBJ-52",
      "OBJ-56"
    ],
    "externalSoRConnectors": [
      "ERP",
      "CloudDW",
      "CPQ"
    ],
    "eliminatedHumanGlue": "Eliminates discovering gross-margin erosion 20 days after month-end when financial statements finally close.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-44",
      "summary": "Log and attribute variance drivers automatically and refresh quote cost tables when margin drift stays within 3 percent.",
      "reversibleWrite": true,
      "thresholds": {
        "maxMarginDropPct": 3
      }
    },
    "exceptionTriggers": [
      {
        "code": "severe_margin_erosion",
        "condition": "Order batch or product line gross margin drops more than 3 percentage points below budget",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "negative_margin_order_block",
        "condition": "Combined discount and expedite cost pushes individual order below zero contribution margin",
        "escalationRole": "vp_commercial",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-45",
    "name": "CostCenterBudgetTransfer",
    "domain": "finance_dealdesk",
    "description": "Structured budget reallocation request moving approved departmental funds cleanly across operational line items with full auditability.",
    "lifecycleStates": [
      "requested",
      "policy_validated",
      "transferred",
      "reconciled",
      "closed"
    ],
    "ownerRoles": [
      "DW-17"
    ],
    "linkedObjects": [
      "OBJ-27",
      "OBJ-46",
      "OBJ-56",
      "OBJ-60"
    ],
    "externalSoRConnectors": [
      "ERP",
      "FP&A"
    ],
    "eliminatedHumanGlue": "Eliminates multi-week FP&A email threads approving minor intra-department budget shifts.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-45",
      "summary": "Execute intra-BU budget transfers automatically up to delegated threshold when net department ceiling remains unchanged.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 25000
      }
    },
    "exceptionTriggers": [
      {
        "code": "cross_bu_resource_tradeoff",
        "condition": "Transfer shifts capital across distinct business units or alters headcount envelope",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "budget_ceiling_expansion",
        "condition": "Request increases total quarterly operating budget above board-approved forecast",
        "escalationRole": "chief_executive_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-46",
    "name": "VendorPaymentMilestone",
    "domain": "finance_dealdesk",
    "description": "Accounts payable release object verifying purchase order terms, supplier delivery QC pass, and tax invoice accuracy before disbursement.",
    "lifecycleStates": [
      "milestone_met",
      "three_way_verified",
      "scheduled_for_pay",
      "disbursed",
      "archived"
    ],
    "ownerRoles": [
      "DW-17"
    ],
    "linkedObjects": [
      "OBJ-27",
      "OBJ-28",
      "OBJ-45",
      "OBJ-48"
    ],
    "externalSoRConnectors": [
      "ERP",
      "SRM",
      "Treasury"
    ],
    "eliminatedHumanGlue": "Eliminates AP clerks manually chasing factory receiving slips and tax vouchers before every payment run.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-46",
      "summary": "Queue contracted vendor payments automatically when PO, QC dock receipt, and tax voucher match with zero variance.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 75000
      }
    },
    "exceptionTriggers": [
      {
        "code": "bank_account_change_fraud_check",
        "condition": "Vendor remittance bank details changed since last verified payout",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "payment_above_treasury_cap",
        "condition": "Single vendor disbursement exceeds automated AP batch cap",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-47",
    "name": "CommissionSettlementLedger",
    "domain": "finance_dealdesk",
    "description": "Transparent sales and partner commission ledger computed directly from reconciled invoice collection and margin realization objects.",
    "lifecycleStates": [
      "accrued",
      "collection_verified",
      "statement_published",
      "dispute_window_closed",
      "paid"
    ],
    "ownerRoles": [
      "DW-18"
    ],
    "linkedObjects": [
      "OBJ-21",
      "OBJ-42",
      "OBJ-72"
    ],
    "externalSoRConnectors": [
      "ERP",
      "CRM",
      "Payroll"
    ],
    "eliminatedHumanGlue": "Eliminates sales ops spending five days every month manually calculating shadow commission spreadsheets.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-47",
      "summary": "Accrue and publish standard commission statements automatically once customer invoice payment clears bank feed.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 50000
      }
    },
    "exceptionTriggers": [
      {
        "code": "split_credit_arbitration",
        "condition": "Two sales territories dispute attribution split on a joint enterprise deal",
        "escalationRole": "vp_channel_finance",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "commission_clawback_waiver",
        "condition": "Early customer churn triggers clawback rule and sales leader requests exception",
        "escalationRole": "vp_commercial",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-48",
    "name": "TaxComplianceVoucher",
    "domain": "finance_dealdesk",
    "description": "Structured domestic VAT or cross-border customs tax voucher object validating entity IDs, tax rates, and statutory filing readiness.",
    "lifecycleStates": [
      "generated",
      "fields_validated",
      "matched_to_ledger",
      "filed",
      "archived"
    ],
    "ownerRoles": [
      "DW-17",
      "DW-22"
    ],
    "linkedObjects": [
      "OBJ-23",
      "OBJ-42",
      "OBJ-46",
      "OBJ-69"
    ],
    "externalSoRConnectors": [
      "ERP",
      "TaxEngine",
      "CustomsBrokerAPI"
    ],
    "eliminatedHumanGlue": "Eliminates tax accountants manually cross-checking hundreds of cross-border invoice PDFs for mismatched tax IDs.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-48",
      "summary": "Validate and archive standard VAT and export rebate vouchers automatically when rate tables and entity IDs match.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.95
      }
    },
    "exceptionTriggers": [
      {
        "code": "cross_jurisdiction_tax_nexus",
        "condition": "New regional sales volume crosses local VAT or nexus registration threshold",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "statutory_audit_query",
        "condition": "External tax authority flags voucher discrepancy requiring formal response",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-49",
    "name": "RegionalSalesDiagnosis",
    "domain": "regional_bi_action",
    "description": "Role-scoped regional commercial diagnostic synthesized directly from cloud data warehouse tables into plain-language root causes and next actions.",
    "lifecycleStates": [
      "synthesized",
      "scope_verified",
      "published_to_region",
      "actions_assigned",
      "outcome_tracked"
    ],
    "ownerRoles": [
      "DW-04"
    ],
    "linkedObjects": [
      "OBJ-05",
      "OBJ-07",
      "OBJ-50",
      "OBJ-52",
      "OBJ-53"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "CRM",
      "ERP",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates regional directors waiting 4 to 6 days for HQ BI analysts to write SQL queries and email static decks.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-49",
      "summary": "Run scoped regional warehouse diagnostics on demand and publish structured insights strictly inside the actor's authorized region.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true,
        "minConfidenceScore": 0.8
      }
    },
    "exceptionTriggers": [
      {
        "code": "cross_region_data_probe",
        "condition": "User or workflow requests comparative slices outside assigned RBAC regional boundary",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": false
      },
      {
        "code": "structural_territory_collapse",
        "condition": "Regional revenue drops more than 20 percent YoY across multiple core hospital or store accounts",
        "escalationRole": "regional_commercial_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-50",
    "name": "StoreConversionAnomaly",
    "domain": "regional_bi_action",
    "description": "Early-detection retail or showroom funnel anomaly identifying traffic-to-design or quote-to-close drop-offs by store and rep.",
    "lifecycleStates": [
      "detected",
      "root_cause_scored",
      "coaching_brief_issued",
      "remediated",
      "normalized"
    ],
    "ownerRoles": [
      "DW-04",
      "DW-01"
    ],
    "linkedObjects": [
      "OBJ-01",
      "OBJ-07",
      "OBJ-49",
      "OBJ-66"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "POS",
      "CRM"
    ],
    "eliminatedHumanGlue": "Eliminates discovering underperforming stores only during monthly regional review meetings.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-50",
      "summary": "Detect statistically significant store conversion drops and push targeted coaching checklists within the store's regional scope.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "suspected_channel_leakage",
        "condition": "High footfall paired with abnormally low POS booking suggests off-system side-dealing",
        "escalationRole": "regional_commercial_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "store_closure_review",
        "condition": "Sustained three-month conversion collapse breaches store unit-economics viability",
        "escalationRole": "vp_channel_operations",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-51",
    "name": "DistributorInventoryHealth",
    "domain": "regional_bi_action",
    "description": "Channel stock-aging, days-on-hand, and stockout risk signal balancing distributor sell-in against real downstream hospital or retail pull.",
    "lifecycleStates": [
      "computed",
      "risk_banded",
      "rebalance_proposed",
      "executed",
      "healthy"
    ],
    "ownerRoles": [
      "DW-04",
      "DW-26"
    ],
    "linkedObjects": [
      "OBJ-05",
      "OBJ-24",
      "OBJ-49",
      "OBJ-55"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "DMS",
      "ERP"
    ],
    "eliminatedHumanGlue": "Eliminates blind end-of-quarter channel stuffing caused by disconnected distributor inventory spreadsheets.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-51",
      "summary": "Compute channel days-on-hand and issue automated replenishment or stock-transfer recommendations inside regional scope.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "expiring_reagent_inventory",
        "condition": "Medical or perishable distributor inventory approaches shelf-life write-off window",
        "escalationRole": "regional_commercial_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "channel_overstock_halt",
        "condition": "Distributor inventory exceeds 120 days-on-hand requiring sell-in quota adjustment",
        "escalationRole": "vp_commercial",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-52",
    "name": "ProductMixMarginSignal",
    "domain": "regional_bi_action",
    "description": "SKU and product-line profitability signal highlighting high-margin upsell opportunities and margin-dilutive discount clusters by region.",
    "lifecycleStates": [
      "analyzed",
      "opportunity_ranked",
      "field_brief_linked",
      "campaign_adjusted",
      "archived"
    ],
    "ownerRoles": [
      "DW-04",
      "DW-17"
    ],
    "linkedObjects": [
      "OBJ-44",
      "OBJ-49",
      "OBJ-53",
      "OBJ-56"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "ERP",
      "CRM"
    ],
    "eliminatedHumanGlue": "Eliminates field sales pushing low-margin legacy SKUs because margin analytics never left finance spreadsheets.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-52",
      "summary": "Publish scoped SKU margin rankings and bundle prompts to regional sales coaches without exposing confidential cross-region pricing.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true,
        "maxMarginDropPct": 3
      }
    },
    "exceptionTriggers": [
      {
        "code": "catalog_repricing_trigger",
        "condition": "Sustained raw-material inflation requires enterprise-wide list price revision",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "sku_sunset_decision",
        "condition": "Product line contribution margin remains below threshold for two consecutive quarters",
        "escalationRole": "chief_executive_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-53",
    "name": "FieldRepDailyActionBrief",
    "domain": "regional_bi_action",
    "description": "Morning action-ready briefing pushed to territory reps translating warehouse anomalies, open tenders, and renewal risks into concrete visit priorities.",
    "lifecycleStates": [
      "compiled",
      "delivered_to_rep",
      "visits_logged",
      "feedback_captured",
      "closed"
    ],
    "ownerRoles": [
      "DW-05"
    ],
    "linkedObjects": [
      "OBJ-04",
      "OBJ-06",
      "OBJ-49",
      "OBJ-52",
      "OBJ-54"
    ],
    "externalSoRConnectors": [
      "IM",
      "CRM",
      "CloudDW"
    ],
    "eliminatedHumanGlue": "Eliminates field reps starting every morning digging through BI portals, chat groups, and stale Excel target lists.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-53",
      "summary": "Generate and deliver role-scoped daily territory action briefs automatically before 08:00 local business time.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "executive_key_account_intervention",
        "condition": "Brief identifies urgent C-suite competitive threat requiring VP co-visit",
        "escalationRole": "territory_sales_vp",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "compliance_visit_restriction",
        "condition": "Target medical institution has an active procurement blackout or compliance freeze",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": false
      }
    ]
  },
  {
    "id": "OBJ-54",
    "name": "ChurnRiskEarlyWarning",
    "domain": "regional_bi_action",
    "description": "Composite retention risk signal fusing declining usage, open service escalations, overdue invoices, and stakeholder turnover.",
    "lifecycleStates": [
      "detected",
      "drivers_ranked",
      "playbook_active",
      "stabilized",
      "churned"
    ],
    "ownerRoles": [
      "DW-19"
    ],
    "linkedObjects": [
      "OBJ-04",
      "OBJ-22",
      "OBJ-40",
      "OBJ-43",
      "OBJ-53"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "CRM",
      "BillingEngine",
      "FSM"
    ],
    "eliminatedHumanGlue": "Eliminates learning about customer churn only when the cancellation email lands 30 days before renewal.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-54",
      "summary": "Score account risk continuously and launch automated enablement or service-check outreach for medium-risk accounts.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 100000
      }
    },
    "exceptionTriggers": [
      {
        "code": "strategic_account_churn_alert",
        "condition": "Top-decile ARR account crosses critical churn risk score requiring executive save plan",
        "escalationRole": "vp_customer_success",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "multi_account_product_defect",
        "condition": "Cluster of churn warnings traces back to a systemic product regression",
        "escalationRole": "vp_engineering",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-55",
    "name": "SupplyBottleneckForecast",
    "domain": "regional_bi_action",
    "description": "Forward-looking capacity and component constraint forecast connecting sales pipeline demand directly to factory and supplier lead times.",
    "lifecycleStates": [
      "modeled",
      "constraint_flagged",
      "buffer_adjusted",
      "mitigated",
      "archived"
    ],
    "ownerRoles": [
      "DW-26",
      "DW-10"
    ],
    "linkedObjects": [
      "OBJ-25",
      "OBJ-26",
      "OBJ-28",
      "OBJ-51",
      "OBJ-56"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "ERP",
      "MES",
      "SRM"
    ],
    "eliminatedHumanGlue": "Eliminates monthly S&OP spreadsheet wars where sales forecasts and factory capacity live in separate realities.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-55",
      "summary": "Refresh rolling 8-week capacity forecasts and adjust safety-stock triggers automatically within approved working-capital caps.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 100000
      }
    },
    "exceptionTriggers": [
      {
        "code": "capex_capacity_expansion",
        "condition": "Forecast shows sustained 120 percent utilization requiring new production tooling or shifts",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "cross_region_allocation_rationing",
        "condition": "Constrained supply forces priority rationing across competing regional markets",
        "escalationRole": "chief_executive_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-56",
    "name": "ExecutiveVelocityScorecard",
    "domain": "regional_bi_action",
    "description": "Live organizational speed dashboard measuring end-to-end cycle times, HOTL green-lane ratio, manager approval load, and handoff loss across domains.",
    "lifecycleStates": [
      "aggregated",
      "anomalies_highlighted",
      "published_to_execs",
      "rebalancing_logged",
      "archived"
    ],
    "ownerRoles": [
      "DW-26"
    ],
    "linkedObjects": [
      "OBJ-44",
      "OBJ-45",
      "OBJ-52",
      "OBJ-55",
      "OBJ-63",
      "OBJ-70"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "ERP",
      "CRM",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates chief-of-staff teams spending two days every week manually assembling executive operational review slides.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-56",
      "summary": "Continuously recompute organizational latency, queue wait ratio, and manager span metrics across all 9 domains.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.9
      }
    },
    "exceptionTriggers": [
      {
        "code": "manager_span_overload",
        "condition": "Human exception escalation queue exceeds target manager span ceiling for two straight weeks",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "org_bottleneck_regression",
        "condition": "Domain median workflow cycle time degrades more than 25 percent against rolling baseline",
        "escalationRole": "chief_executive_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-57",
    "name": "HotlGreenLanePolicy",
    "domain": "org_rules_governance",
    "description": "Versioned machine-readable policy contract defining exact numeric thresholds and conditions under which digital workers execute autonomously.",
    "lifecycleStates": [
      "drafted",
      "simulated",
      "active",
      "under_review",
      "deprecated"
    ],
    "ownerRoles": [
      "DW-25"
    ],
    "linkedObjects": [
      "OBJ-58",
      "OBJ-60",
      "OBJ-61",
      "OBJ-64"
    ],
    "externalSoRConnectors": [
      "PolicyRegistry",
      "ERP",
      "CRM"
    ],
    "eliminatedHumanGlue": "Replaces undocumented tribal approval norms with explicit, testable autonomous operating envelopes.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-57",
      "summary": "Evaluate runtime transitions deterministically against active green-lane policy version while requiring human approval to alter caps.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 1
      }
    },
    "exceptionTriggers": [
      {
        "code": "autonomy_cap_expansion",
        "condition": "Proposal raises financial or legal autonomy thresholds beyond current executive charter",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "policy_conflict_detected",
        "condition": "Two overlapping green-lane rules yield contradictory verdicts on the same object",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-58",
    "name": "ExceptionEscalationRule",
    "domain": "org_rules_governance",
    "description": "Deterministic routing specification mapping policy breaches and ambiguity triggers to the exact human authority and SLA escalation path.",
    "lifecycleStates": [
      "defined",
      "validated",
      "active",
      "fallback_triggered",
      "retired"
    ],
    "ownerRoles": [
      "DW-25"
    ],
    "linkedObjects": [
      "OBJ-57",
      "OBJ-63",
      "OBJ-64"
    ],
    "externalSoRConnectors": [
      "PolicyRegistry",
      "IM",
      "OA"
    ],
    "eliminatedHumanGlue": "Eliminates exception tickets bouncing between five managers because nobody knows who owns the sign-off.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-58",
      "summary": "Route exception dossiers immediately to primary human owner and auto-failover to designated deputy when SLA timer expires.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 1
      }
    },
    "exceptionTriggers": [
      {
        "code": "unassigned_escalation_owner",
        "condition": "Both primary authority and backup deputy are out-of-office or vacated",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "sla_breach_critical_exception",
        "condition": "High-severity human exception sits unreviewed beyond contractual response SLA",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-59",
    "name": "MultiRegionRbacScope",
    "domain": "org_rules_governance",
    "description": "Role-and-region access boundary contract ensuring digital workers and regional users read and mutate strictly their authorized territory slices.",
    "lifecycleStates": [
      "provisioned",
      "active",
      "audited",
      "scoped_updated",
      "revoked"
    ],
    "ownerRoles": [
      "DW-25"
    ],
    "linkedObjects": [
      "OBJ-49",
      "OBJ-57",
      "OBJ-61",
      "OBJ-62"
    ],
    "externalSoRConnectors": [
      "IAM",
      "CloudDW",
      "CRM",
      "ERP"
    ],
    "eliminatedHumanGlue": "Eliminates manual DBA export gates by letting regional managers query live warehouse insights safely within hard region scopes.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-59",
      "summary": "Enforce strict region-tag equivalence on every scoped query and deterministically deny cross-region access probes.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "cross_region_rbac_violation",
        "condition": "Actor attempts to read or mutate object belonging to an unauthorized region",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": false
      },
      {
        "code": "temporary_cross_region_grant",
        "condition": "Executive requests time-boxed cross-region visibility during territory restructuring",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-60",
    "name": "PreWriteRollbackSnapshot",
    "domain": "org_rules_governance",
    "description": "Immutable pre-mutation state snapshot captured before every HOTL green-lane write so any autonomous action can be cleanly reversed in one step.",
    "lifecycleStates": [
      "captured",
      "write_committed",
      "verified",
      "rolled_back",
      "expired_archived"
    ],
    "ownerRoles": [
      "DW-25"
    ],
    "linkedObjects": [
      "OBJ-45",
      "OBJ-57",
      "OBJ-61"
    ],
    "externalSoRConnectors": [
      "ObjectLedger",
      "ERP",
      "CRM"
    ],
    "eliminatedHumanGlue": "Gives CIOs reversible safety nets so teams stop demanding pre-emptive human approvals on routine system updates.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-60",
      "summary": "Automatically capture deterministic pre-write snapshots and issue rollback tokens prior to every green-lane state mutation.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 1
      }
    },
    "exceptionTriggers": [
      {
        "code": "irreversible_external_commit",
        "condition": "Downstream external payment or statutory filing cannot be reverted automatically once transmitted",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "rollback_conflict_detected",
        "condition": "Concurrent downstream mutation blocks clean single-step state rollback",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-61",
    "name": "ObjectLineageAuditEntry",
    "domain": "org_rules_governance",
    "description": "Tamper-evident SHA-256 hash-chained ledger entry linking every state transition, actor role, policy version, and rollback token.",
    "lifecycleStates": [
      "created",
      "hash_chained",
      "verified",
      "exported_for_audit",
      "archived"
    ],
    "ownerRoles": [
      "DW-25"
    ],
    "linkedObjects": [
      "OBJ-57",
      "OBJ-59",
      "OBJ-60",
      "OBJ-62"
    ],
    "externalSoRConnectors": [
      "ObjectLedger",
      "SIEM",
      "CloudDW"
    ],
    "eliminatedHumanGlue": "Eliminates multi-week manual audit evidence gathering across scattered IM screenshots and ERP change logs.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-61",
      "summary": "Append cryptographically chained lineage records deterministically for every autonomous execution, escalation, and boundary denial.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 1
      }
    },
    "exceptionTriggers": [
      {
        "code": "lineage_chain_integrity_alert",
        "condition": "Verification scan detects a broken hash link or out-of-order ledger mutation",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "external_regulatory_audit_export",
        "condition": "Formal external audit requests full signed lineage archive across fiscal periods",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-62",
    "name": "RoleHandoverContinuityPack",
    "domain": "org_rules_governance",
    "description": "Auto-compiled transition package bundling open objects, customer preferences, pending commitments, and playbooks whenever a role changes hands.",
    "lifecycleStates": [
      "triggered",
      "objects_bundled",
      "reviewed",
      "accepted_by_successor",
      "completed"
    ],
    "ownerRoles": [
      "DW-24"
    ],
    "linkedObjects": [
      "OBJ-04",
      "OBJ-08",
      "OBJ-59",
      "OBJ-61",
      "OBJ-71"
    ],
    "externalSoRConnectors": [
      "HRIS",
      "CRM",
      "IM",
      "ObjectLedger"
    ],
    "eliminatedHumanGlue": "Eliminates the 60-to-90-day organizational amnesia when a veteran rep, designer, or regional manager departs.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-62",
      "summary": "Compile active accounts, open exception histories, and customer preference graphs automatically upon scheduled role transfer.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.85
      }
    },
    "exceptionTriggers": [
      {
        "code": "involuntary_offboarding_freeze",
        "condition": "Immediate sensitive departure requires coordinated IAM lock and legal preservation",
        "escalationRole": "hr_operations_director",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "unassigned_strategic_accounts",
        "condition": "Departing leader owns flagship accounts with no named human successor",
        "escalationRole": "territory_sales_vp",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-63",
    "name": "ManagerSpanThresholdPolicy",
    "domain": "org_rules_governance",
    "description": "Governance rule monitoring human manager exception volume to ensure leaders stay focused on strategy rather than approval rubber-stamping.",
    "lifecycleStates": [
      "calibrated",
      "monitoring",
      "saturation_warning",
      "policy_tuned",
      "archived"
    ],
    "ownerRoles": [
      "DW-25",
      "DW-26"
    ],
    "linkedObjects": [
      "OBJ-20",
      "OBJ-56",
      "OBJ-58",
      "OBJ-64"
    ],
    "externalSoRConnectors": [
      "PolicyRegistry",
      "CloudDW",
      "HRIS"
    ],
    "eliminatedHumanGlue": "Prevents organizations from slipping back into approval bottlenecks as transaction volume scales.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-63",
      "summary": "Track exceptions per manager per week and flag noisy policies whose low rejection rate signals safe green-lane automation potential.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.85
      }
    },
    "exceptionTriggers": [
      {
        "code": "manager_span_ceiling_breached",
        "condition": "Human authority exceeds sustainable exception review hours for two consecutive cycles",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "rubber_stamp_drift_detected",
        "condition": "Human approver approves over 99 percent of escalations in under 5 seconds signaling miscalibrated policy",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-64",
    "name": "IrreducibleHumanJudgmentGate",
    "domain": "org_rules_governance",
    "description": "Explicit hard-coded organizational boundary reserving strategic pricing, novel legal liability, high-emotion escalations, and executive trust strictly for humans.",
    "lifecycleStates": [
      "registered",
      "enforced",
      "triggered_audit",
      "human_decided",
      "reviewed"
    ],
    "ownerRoles": [
      "DW-25"
    ],
    "linkedObjects": [
      "OBJ-19",
      "OBJ-40",
      "OBJ-57",
      "OBJ-58",
      "OBJ-63"
    ],
    "externalSoRConnectors": [
      "PolicyRegistry",
      "ObjectLedger"
    ],
    "eliminatedHumanGlue": "Eliminates ambiguity about what AI may automate versus what leadership explicitly owns, protecting brand and legal integrity.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-64",
      "summary": "Never auto-close objects flagged under an irreducible human-judgment class; always assemble a structured dossier and route to human authority.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 1
      }
    },
    "exceptionTriggers": [
      {
        "code": "irreducible_human_judgment_mandatory",
        "condition": "Workflow invokes any of the 5 protected irreducible human-judgment classes",
        "escalationRole": "chief_operating_officer",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "gate_bypass_attempt",
        "condition": "Configuration change attempts to remove mandatory human escalation from a protected class",
        "escalationRole": "chief_executive_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-65",
    "name": "DealerOnboardingDossier",
    "domain": "partner_channel_ops",
    "description": "Unified partner onboarding object coordinating legal entity verification, credit evaluation, storefront design, ERP setup, and initial training.",
    "lifecycleStates": [
      "application_received",
      "kyc_credit_cleared",
      "contracts_executed",
      "systems_provisioned",
      "live_partner"
    ],
    "ownerRoles": [
      "DW-21"
    ],
    "linkedObjects": [
      "OBJ-05",
      "OBJ-41",
      "OBJ-66",
      "OBJ-71"
    ],
    "externalSoRConnectors": [
      "CRM",
      "ERP",
      "DMS",
      "CLM"
    ],
    "eliminatedHumanGlue": "Eliminates 45-day dealer onboarding stalls across disconnected legal, finance, IT, and channel spreadsheets.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-65",
      "summary": "Advance standard dealer onboarding stages and provision DMS/ERP partner records automatically once KYC and credit clear.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "exclusive_territory_demand",
        "condition": "Prospective dealer demands multi-city exclusivity outside standard channel charter",
        "escalationRole": "vp_channel_operations",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "kyc_compliance_flag",
        "condition": "Entity background or beneficial ownership check returns unresolved compliance warning",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-66",
    "name": "StoreLaunchReadinessCheck",
    "domain": "partner_channel_ops",
    "description": "Pre-opening store readiness object verifying display sample delivery, POS activation, staff certification, and opening promotional assets.",
    "lifecycleStates": [
      "planned",
      "fixtures_verified",
      "staff_certified",
      "launch_cleared",
      "opened"
    ],
    "ownerRoles": [
      "DW-21"
    ],
    "linkedObjects": [
      "OBJ-50",
      "OBJ-65",
      "OBJ-67",
      "OBJ-71"
    ],
    "externalSoRConnectors": [
      "POS",
      "DMS",
      "FSM",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates regional ops managers chasing opening checklists across 15 store-launch chat groups.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-66",
      "summary": "Verify all digital readiness gates automatically and issue opening clearance once sample kits, POS, and certifications pass.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "launch_delay_penalty",
        "condition": "Display fixture or mall permit delay threatens committed grand-opening date",
        "escalationRole": "vp_channel_operations",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "brand_standard_waiver",
        "condition": "Franchisee requests deviation from corporate showroom visual identity standards",
        "escalationRole": "chief_design_director",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-67",
    "name": "MarketingAssetApproval",
    "domain": "partner_channel_ops",
    "description": "Localized campaign creative and product claim approval object ensuring channel partners publish brand-consistent and legally compliant assets.",
    "lifecycleStates": [
      "submitted",
      "brand_claim_checked",
      "approved",
      "published",
      "expired"
    ],
    "ownerRoles": [
      "DW-22"
    ],
    "linkedObjects": [
      "OBJ-07",
      "OBJ-66",
      "OBJ-68",
      "OBJ-69"
    ],
    "externalSoRConnectors": [
      "DAM",
      "EcommercePlatform",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates creative review bottlenecks where dozens of routine dealer price-card tweaks wait a week for HQ marketing sign-off.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-67",
      "summary": "Auto-approve templated regional promo assets when typography, logos, pricing corridors, and approved claim libraries match.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.9
      }
    },
    "exceptionTriggers": [
      {
        "code": "regulated_health_claim_copy",
        "condition": "Creative draft introduces unapproved clinical, therapeutic, or comparative performance claims",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "brand_crisis_communication",
        "condition": "Asset addresses sensitive public incident or executive brand positioning",
        "escalationRole": "director_global_ecommerce",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-68",
    "name": "CrossBorderListingSync",
    "domain": "partner_channel_ops",
    "description": "Multi-marketplace SKU catalog synchronization object aligning localized descriptions, pricing, stock counts, and regulatory badges across sites.",
    "lifecycleStates": [
      "staged",
      "localized",
      "compliance_verified",
      "synced_live",
      "delisted"
    ],
    "ownerRoles": [
      "DW-22"
    ],
    "linkedObjects": [
      "OBJ-03",
      "OBJ-23",
      "OBJ-67",
      "OBJ-69"
    ],
    "externalSoRConnectors": [
      "PIM",
      "EcommercePlatform",
      "ERP"
    ],
    "eliminatedHumanGlue": "Eliminates merchandising teams manually pasting SKU prices and inventory counts into six overseas marketplace backends.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-68",
      "summary": "Synchronize standard SKU descriptions, currency-adjusted prices, and live stock availability across authorized storefronts automatically.",
      "reversibleWrite": true,
      "thresholds": {
        "maxMarginDropPct": 2.5
      }
    },
    "exceptionTriggers": [
      {
        "code": "marketplace_policy_suspension",
        "condition": "Target marketplace flags listing compliance violation threatening storefront health",
        "escalationRole": "director_global_ecommerce",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "fx_margin_floor_breach",
        "condition": "Sudden exchange-rate swing pushes localized listing price below minimum margin floor",
        "escalationRole": "chief_financial_officer",
        "irreducibleHumanJudgment": false
      }
    ]
  },
  {
    "id": "OBJ-69",
    "name": "ComplianceCertificateExpiry",
    "domain": "partner_channel_ops",
    "description": "Proactive certificate lifecycle object tracking product safety marks, medical device registrations, export permits, and dealer licenses.",
    "lifecycleStates": [
      "valid",
      "renewal_window_180d",
      "dossier_submitted",
      "renewed",
      "expired_blocked"
    ],
    "ownerRoles": [
      "DW-23"
    ],
    "linkedObjects": [
      "OBJ-13",
      "OBJ-14",
      "OBJ-23",
      "OBJ-29",
      "OBJ-48",
      "OBJ-68"
    ],
    "externalSoRConnectors": [
      "QMS",
      "PLM",
      "ERP",
      "DMS"
    ],
    "eliminatedHumanGlue": "Eliminates emergency shipment holds triggered when an overlooked registration certificate quietly expires.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-69",
      "summary": "Track renewal countdowns, pre-assemble standard renewal packets at 180 days, and gate non-compliant shipments automatically.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.98
      }
    },
    "exceptionTriggers": [
      {
        "code": "statutory_body_deficiency_notice",
        "condition": "Regulatory authority issues formal technical deficiency query requiring expert attestation",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "imminent_expiry_shipment_risk",
        "condition": "Certificate within 30 days of expiry threatens active contracted deliveries",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-70",
    "name": "PartnerPerformanceReview",
    "domain": "partner_channel_ops",
    "description": "Quarterly distributor and franchisee review object combining sell-through velocity, service satisfaction, compliance adherence, and rebate tiering.",
    "lifecycleStates": [
      "data_compiled",
      "scored",
      "shared_with_partner",
      "action_plan_signed",
      "closed"
    ],
    "ownerRoles": [
      "DW-21",
      "DW-26"
    ],
    "linkedObjects": [
      "OBJ-05",
      "OBJ-21",
      "OBJ-56",
      "OBJ-72"
    ],
    "externalSoRConnectors": [
      "CloudDW",
      "DMS",
      "CRM"
    ],
    "eliminatedHumanGlue": "Eliminates channel managers spending two weeks before every quarterly business review manually gathering partner metrics.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-70",
      "summary": "Compile verified quarterly scorecards and recommend standard tier progressions automatically within regional scope.",
      "reversibleWrite": true,
      "thresholds": {
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "partner_downgrade_or_exit",
        "condition": "Consecutive bottom-quartile scores trigger formal probation or contract non-renewal",
        "escalationRole": "vp_channel_operations",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "strategic_co_investment_grant",
        "condition": "Top-performing partner requests joint flagship showroom capital subsidy",
        "escalationRole": "chief_executive_officer",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-71",
    "name": "TrainingCertificationRecord",
    "domain": "partner_channel_ops",
    "description": "Role-bound capability and product certification record verifying that showroom guides, installers, and partner reps hold current qualifications.",
    "lifecycleStates": [
      "assigned",
      "in_training",
      "exam_passed",
      "certified",
      "recertification_due"
    ],
    "ownerRoles": [
      "DW-23",
      "DW-24"
    ],
    "linkedObjects": [
      "OBJ-62",
      "OBJ-65",
      "OBJ-66",
      "OBJ-69"
    ],
    "externalSoRConnectors": [
      "LMS",
      "HRIS",
      "DMS"
    ],
    "eliminatedHumanGlue": "Eliminates regional trainers manually chasing spreadsheets to verify which store reps completed new-product onboarding.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-71",
      "summary": "Assign role-specific onboarding modules, record passing scores, and unlock dispatch or store permissions automatically.",
      "reversibleWrite": true,
      "thresholds": {
        "minConfidenceScore": 0.95
      }
    },
    "exceptionTriggers": [
      {
        "code": "uncertified_regulated_dispatch",
        "condition": "Attempt to assign clinical or high-voltage installation to technician with lapsed certification",
        "escalationRole": "vp_regulatory_compliance",
        "irreducibleHumanJudgment": false
      },
      {
        "code": "repeated_certification_failure",
        "condition": "Partner store fails mandatory readiness certification twice prior to launch",
        "escalationRole": "vp_channel_operations",
        "irreducibleHumanJudgment": true
      }
    ]
  },
  {
    "id": "OBJ-72",
    "name": "ChannelDisputeResolution",
    "domain": "partner_channel_ops",
    "description": "Structured mediation record resolving cross-territory lead overlap, rebate variance, or damaged freight claims between channel partners and HQ.",
    "lifecycleStates": [
      "filed",
      "evidence_compiled",
      "policy_assessed",
      "settled_or_escalated",
      "closed"
    ],
    "ownerRoles": [
      "DW-21",
      "DW-18"
    ],
    "linkedObjects": [
      "OBJ-05",
      "OBJ-21",
      "OBJ-47",
      "OBJ-70"
    ],
    "externalSoRConnectors": [
      "DMS",
      "CRM",
      "ERP",
      "IM"
    ],
    "eliminatedHumanGlue": "Eliminates channel disputes festering in executive chat groups for weeks due to missing order timestamps and attribution logs.",
    "hotlGreenLaneRule": {
      "ruleId": "GL-72",
      "summary": "Auto-compile objective ERP and attribution evidence and settle routine freight or minor rebate discrepancies under cap.",
      "reversibleWrite": true,
      "thresholds": {
        "maxAmountUsd": 5000,
        "requiresRegionMatch": true
      }
    },
    "exceptionTriggers": [
      {
        "code": "cross_dealer_territory_arbitration",
        "condition": "Two flagship dealers dispute ownership of a high-value regional account",
        "escalationRole": "vp_channel_operations",
        "irreducibleHumanJudgment": true
      },
      {
        "code": "partner_legal_claim",
        "condition": "Channel partner files formal breach-of-contract or franchise arbitration notice",
        "escalationRole": "general_legal_counsel",
        "irreducibleHumanJudgment": true
      }
    ]
  }
];
export const ONTOLOGY_ROLES = [
  {
    "id": "DW-01",
    "code": "store_guide_brain",
    "name": "Store-Guide Brain",
    "primaryDomain": "customer_lead",
    "mission": "Captures showroom and omnichannel walk-in context directly into versioned lead and preference objects so frontline reps stop losing customer intent in chat threads.",
    "ownedObjects": [
      "OBJ-01",
      "OBJ-02",
      "OBJ-03",
      "OBJ-08",
      "OBJ-50"
    ],
    "readableObjects": [
      "OBJ-04",
      "OBJ-09",
      "OBJ-10",
      "OBJ-12",
      "OBJ-31"
    ],
    "verbs": [
      "capture_lead",
      "enrich_preference",
      "log_floorplan_requirement",
      "route_omnichannel_inquiry",
      "flag_store_anomaly"
    ],
    "greenLaneAutonomyPctTarget": 91,
    "regionScopeMode": "scoped_region",
    "humanEscalationRole": "showroom_store_manager",
    "irreducibleHumanBoundary": "High-emotion VIP showroom complaints and bespoke executive relationship negotiations remain human-led.",
    "eliminatedCoordinationDrag": "Eliminates post-visit manual CRM data entry and fragmented IM photo relays between store reps and designers."
  },
  {
    "id": "DW-02",
    "code": "floorplan_matcher",
    "name": "Floorplan Matcher",
    "primaryDomain": "design_solution",
    "mission": "Matches incoming residential or commercial floorplan geometry against validated modular libraries in minutes instead of queuing for senior designers.",
    "ownedObjects": [
      "OBJ-02",
      "OBJ-09"
    ],
    "readableObjects": [
      "OBJ-01",
      "OBJ-08",
      "OBJ-10",
      "OBJ-11",
      "OBJ-31"
    ],
    "verbs": [
      "match_floorplan_geometry",
      "generate_first_match",
      "validate_dimension_constraints",
      "hand_off_to_vr_design"
    ],
    "greenLaneAutonomyPctTarget": 89,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "lead_spatial_architect",
    "irreducibleHumanBoundary": "Load-bearing structural modifications and bespoke non-modular architectural layouts require licensed human architect sign-off.",
    "eliminatedCoordinationDrag": "Eliminates 2-to-4-day wait queues where store customers wait for initial layout feasibility confirmation."
  },
  {
    "id": "DW-03",
    "code": "designer_vr_object_agent",
    "name": "Designer VR Copilot-to-Object Agent",
    "primaryDomain": "design_solution",
    "mission": "Converts VR design revisions and customer feedback into structured CAD BOM specifications and quote bundles with zero chat-scroll version drift.",
    "ownedObjects": [
      "OBJ-10",
      "OBJ-11",
      "OBJ-12"
    ],
    "readableObjects": [
      "OBJ-01",
      "OBJ-02",
      "OBJ-08",
      "OBJ-09",
      "OBJ-15",
      "OBJ-17"
    ],
    "verbs": [
      "publish_vr_proposal",
      "compile_cad_bom",
      "assemble_quote_bundle",
      "sync_design_revision"
    ],
    "greenLaneAutonomyPctTarget": 86,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "chief_design_director",
    "irreducibleHumanBoundary": "Artistic creative direction for flagship bespoke estates and non-catalog material substitutions require human designer judgment.",
    "eliminatedCoordinationDrag": "Eliminates designer rework caused by stale PDFs, verbal change requests, and manual BOM copy-pasting into ERP."
  },
  {
    "id": "DW-04",
    "code": "regional_commercial_analyst",
    "name": "Regional Commercial Analyst",
    "primaryDomain": "regional_bi_action",
    "mission": "Transforms cold cloud data warehouse tables into role-scoped regional sales diagnostics, conversion alerts, and product-mix margin signals on demand.",
    "ownedObjects": [
      "OBJ-05",
      "OBJ-07",
      "OBJ-49",
      "OBJ-50",
      "OBJ-51",
      "OBJ-52"
    ],
    "readableObjects": [
      "OBJ-01",
      "OBJ-04",
      "OBJ-17",
      "OBJ-21",
      "OBJ-44",
      "OBJ-53",
      "OBJ-56"
    ],
    "verbs": [
      "synthesize_regional_diagnosis",
      "detect_conversion_anomaly",
      "score_distributor_inventory",
      "compute_mix_margin_signal",
      "attribute_campaign_roi"
    ],
    "greenLaneAutonomyPctTarget": 92,
    "regionScopeMode": "scoped_region",
    "humanEscalationRole": "regional_commercial_director",
    "irreducibleHumanBoundary": "Strategic territory realignment, distributor contract termination, and quarterly quota resets remain executive human decisions.",
    "eliminatedCoordinationDrag": "Eliminates 3-to-5-day HQ BI ticket queues and ad-hoc spreadsheet exports for regional managers."
  },
  {
    "id": "DW-05",
    "code": "field_sales_action_coach",
    "name": "Field Sales Action Coach",
    "primaryDomain": "regional_bi_action",
    "mission": "Converts regional warehouse signals and account histories into prioritized daily field action briefs and pre-populated tender dossiers before reps enter client sites.",
    "ownedObjects": [
      "OBJ-04",
      "OBJ-06",
      "OBJ-14",
      "OBJ-53"
    ],
    "readableObjects": [
      "OBJ-05",
      "OBJ-08",
      "OBJ-13",
      "OBJ-49",
      "OBJ-51",
      "OBJ-52",
      "OBJ-54"
    ],
    "verbs": [
      "publish_daily_action_brief",
      "update_account_profile",
      "qualify_tender_opportunity",
      "coordinate_rfp_response"
    ],
    "greenLaneAutonomyPctTarget": 88,
    "regionScopeMode": "scoped_region",
    "humanEscalationRole": "territory_sales_vp",
    "irreducibleHumanBoundary": "Net-new executive relationship building, strategic account sponsorships, and sensitive competitive concessions stay with human reps and leaders.",
    "eliminatedCoordinationDrag": "Eliminates manual pre-call CRM scavenging and inconsistent rookie field execution."
  },
  {
    "id": "DW-06",
    "code": "remote_video_aftersales_triage",
    "name": "AI Remote Video After-Sales Triage",
    "primaryDomain": "field_aftersales",
    "mission": "Guides customers and store staff through structured remote video diagnostics to resolve software, calibration, and adjustment issues before dispatching costly on-site crews.",
    "ownedObjects": [
      "OBJ-33",
      "OBJ-34",
      "OBJ-36",
      "OBJ-38",
      "OBJ-40"
    ],
    "readableObjects": [
      "OBJ-11",
      "OBJ-25",
      "OBJ-32",
      "OBJ-35",
      "OBJ-37",
      "OBJ-39"
    ],
    "verbs": [
      "conduct_video_triage",
      "classify_failure_mode",
      "verify_installation_acceptance",
      "trigger_spare_part_dispatch",
      "escalate_customer_case"
    ],
    "greenLaneAutonomyPctTarget": 85,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "customer_service_director",
    "irreducibleHumanBoundary": "High-emotion customer escalations, safety-hazard claims, and physical structural failures always escalate to human specialists and field crews.",
    "eliminatedCoordinationDrag": "Eliminates blind technician truck rolls triggered by incomplete phone notes and unstructured IM voice clips."
  },
  {
    "id": "DW-07",
    "code": "installation_coordinator",
    "name": "Installation Coordinator",
    "primaryDomain": "fulfillment_supply",
    "mission": "Synchronizes site measurement appointments, warehouse kitting slots, crew dispatch, and digital acceptance sign-off into a single continuous object timeline.",
    "ownedObjects": [
      "OBJ-30",
      "OBJ-31",
      "OBJ-32",
      "OBJ-34"
    ],
    "readableObjects": [
      "OBJ-02",
      "OBJ-11",
      "OBJ-17",
      "OBJ-25",
      "OBJ-33"
    ],
    "verbs": [
      "schedule_site_measurement",
      "reserve_warehouse_slot",
      "dispatch_installation_crew",
      "record_acceptance_signoff"
    ],
    "greenLaneAutonomyPctTarget": 90,
    "regionScopeMode": "scoped_region",
    "humanEscalationRole": "regional_delivery_manager",
    "irreducibleHumanBoundary": "Site access disputes, building-code stop-work orders, and multi-crew penalty settlements require human delivery leadership.",
    "eliminatedCoordinationDrag": "Eliminates five-way phone tag between homeowners, store reps, warehouse staff, and third-party installation teams."
  },
  {
    "id": "DW-08",
    "code": "ecn_cross_dept_propagator",
    "name": "ECN Cross-Dept Propagator",
    "primaryDomain": "design_solution",
    "mission": "Propagates Engineering Change Notices deterministically across CAD BOMs, sample validations, active factory work orders, and commercial quotes with instant impact tracing.",
    "ownedObjects": [
      "OBJ-11",
      "OBJ-15",
      "OBJ-16"
    ],
    "readableObjects": [
      "OBJ-12",
      "OBJ-17",
      "OBJ-25",
      "OBJ-26",
      "OBJ-28",
      "OBJ-44"
    ],
    "verbs": [
      "ingest_ecn_delta",
      "propagate_bom_revision",
      "verify_sample_validation",
      "notify_downstream_orders"
    ],
    "greenLaneAutonomyPctTarget": 84,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "vp_engineering",
    "irreducibleHumanBoundary": "Safety-critical engineering deviations, regulatory recertification triggers, and high-blast-radius ECNs impacting large open order backlogs require human engineering board approval.",
    "eliminatedCoordinationDrag": "Eliminates multi-week email and spreadsheet cascades where factories accidentally build obsolete revisions."
  },
  {
    "id": "DW-09",
    "code": "deal_desk_green_lane_agent",
    "name": "Deal Desk Green-Lane Agent",
    "primaryDomain": "commercial_order",
    "mission": "Clears standard quotes, policy-compliant sales orders, and routine pricing checks autonomously 24x7 while assembling one-page exception briefs for executive deal review.",
    "ownedObjects": [
      "OBJ-12",
      "OBJ-17",
      "OBJ-18",
      "OBJ-20"
    ],
    "readableObjects": [
      "OBJ-04",
      "OBJ-11",
      "OBJ-19",
      "OBJ-21",
      "OBJ-41",
      "OBJ-44"
    ],
    "verbs": [
      "validate_quote_margin",
      "release_standard_order",
      "evaluate_discount_request",
      "route_deal_desk_ticket"
    ],
    "greenLaneAutonomyPctTarget": 88,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "vp_commercial",
    "irreducibleHumanBoundary": "Strategic below-floor pricing exceptions, multi-year price-lock commitments, and cross-BU bundle concessions require VP Commercial sign-off.",
    "eliminatedCoordinationDrag": "Eliminates 4-tier serial OA approval queues for routine quotes that already satisfy corporate margin policy."
  },
  {
    "id": "DW-10",
    "code": "supply_chain_shortage_resolver",
    "name": "Supply Chain Shortage Resolver",
    "primaryDomain": "fulfillment_supply",
    "mission": "Detects component shortages early, evaluates approved alternate suppliers and stock transfers, and issues policy-bounded urgent purchase requisitions without waiting for weekly MRP meetings.",
    "ownedObjects": [
      "OBJ-24",
      "OBJ-26",
      "OBJ-27",
      "OBJ-28",
      "OBJ-55"
    ],
    "readableObjects": [
      "OBJ-11",
      "OBJ-15",
      "OBJ-25",
      "OBJ-30",
      "OBJ-46"
    ],
    "verbs": [
      "detect_material_shortage",
      "issue_urgent_requisition",
      "track_supplier_milestone",
      "rebalance_franchise_replenishment",
      "forecast_supply_bottleneck"
    ],
    "greenLaneAutonomyPctTarget": 86,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "vp_supply_chain",
    "irreducibleHumanBoundary": "Single-source supplier switching, air-freight expedites above delegated spend caps, and customer allocation trade-offs during force majeure require human executive approval.",
    "eliminatedCoordinationDrag": "Eliminates war-room spreadsheets and delayed procurement handoffs when upstream deliveries slip."
  },
  {
    "id": "DW-11",
    "code": "contract_redline_router",
    "name": "Contract Redline & Clause Router",
    "primaryDomain": "commercial_order",
    "mission": "Classifies incoming counterparty redlines against pre-approved clause playbooks, clearing standard wording edits automatically and routing only novel risk clauses to legal counsel.",
    "ownedObjects": [
      "OBJ-19",
      "OBJ-20"
    ],
    "readableObjects": [
      "OBJ-04",
      "OBJ-12",
      "OBJ-17",
      "OBJ-18",
      "OBJ-22"
    ],
    "verbs": [
      "parse_contract_redline",
      "approve_playbook_clause",
      "assemble_legal_exception_brief",
      "sync_deal_desk_status"
    ],
    "greenLaneAutonomyPctTarget": 82,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "general_legal_counsel",
    "irreducibleHumanBoundary": "Novel indemnification caps, non-standard IP ownership transfers, and cross-jurisdiction liability clauses always require qualified human legal counsel.",
    "eliminatedCoordinationDrag": "Eliminates multi-day legal inbox bottlenecks clogged by routine NDA and standard SLA wording edits."
  },
  {
    "id": "DW-12",
    "code": "factory_production_scheduler",
    "name": "Factory Production Scheduler",
    "primaryDomain": "fulfillment_supply",
    "mission": "Translates released sales orders and validated BOMs into scheduled factory work orders, dynamically absorbing minor schedule shifts within capacity buffers.",
    "ownedObjects": [
      "OBJ-25",
      "OBJ-28"
    ],
    "readableObjects": [
      "OBJ-11",
      "OBJ-15",
      "OBJ-17",
      "OBJ-26",
      "OBJ-30",
      "OBJ-55"
    ],
    "verbs": [
      "release_factory_work_order",
      "resequence_production_slot",
      "sync_supplier_readiness",
      "update_order_promise_date"
    ],
    "greenLaneAutonomyPctTarget": 87,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "plant_operations_director",
    "irreducibleHumanBoundary": "Overtime shift authorizations, priority bumping of strategic customer orders, and line-shutdown maintenance choices require plant director approval.",
    "eliminatedCoordinationDrag": "Eliminates manual ERP-to-MES schedule transcription and delayed delivery-date notifications to sales."
  },
  {
    "id": "DW-13",
    "code": "coldchain_logistics_dispatcher",
    "name": "Cold-Chain & Logistics Dispatcher",
    "primaryDomain": "fulfillment_supply",
    "mission": "Monitors temperature-controlled batches, customs release milestones, and warehouse dock allocations continuously, triggering standard reroutes within validated thermal margins.",
    "ownedObjects": [
      "OBJ-23",
      "OBJ-29",
      "OBJ-30"
    ],
    "readableObjects": [
      "OBJ-17",
      "OBJ-25",
      "OBJ-32",
      "OBJ-55",
      "OBJ-69"
    ],
    "verbs": [
      "monitor_coldchain_batch",
      "allocate_warehouse_dock",
      "clear_customs_pack",
      "trigger_standard_reroute"
    ],
    "greenLaneAutonomyPctTarget": 89,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "logistics_quality_director",
    "irreducibleHumanBoundary": "Critical thermal excursions impacting regulated medical or biologic batch viability and customs seizure disputes require human quality and compliance authority.",
    "eliminatedCoordinationDrag": "Eliminates fragmented carrier portal checks and late manual escalation when cold-chain sensors drift."
  },
  {
    "id": "DW-14",
    "code": "field_service_parts_planner",
    "name": "Field Service & Spare-Parts Planner",
    "primaryDomain": "field_aftersales",
    "mission": "Matches diagnosed equipment failure graphs to nearest warehouse spare parts, logs structured engineer work records, and auto-schedules preventive maintenance cycles.",
    "ownedObjects": [
      "OBJ-36",
      "OBJ-37",
      "OBJ-38",
      "OBJ-39"
    ],
    "readableObjects": [
      "OBJ-11",
      "OBJ-25",
      "OBJ-30",
      "OBJ-33",
      "OBJ-35"
    ],
    "verbs": [
      "dispatch_spare_part",
      "record_engineer_work_log",
      "update_failure_graph",
      "schedule_preventive_maintenance"
    ],
    "greenLaneAutonomyPctTarget": 90,
    "regionScopeMode": "scoped_region",
    "humanEscalationRole": "field_service_operations_manager",
    "irreducibleHumanBoundary": "Field safety recalls, non-warranty goodwill parts waivers above threshold, and multi-site fleet retrofit decisions remain human-owned.",
    "eliminatedCoordinationDrag": "Eliminates manual part-number lookup errors and forgotten maintenance intervals across distributed service territories."
  },
  {
    "id": "DW-15",
    "code": "warranty_claims_adjudicator",
    "name": "Warranty & Claims Adjudicator",
    "primaryDomain": "field_aftersales",
    "mission": "Evaluates warranty claims directly against installation acceptance records, failure logs, and policy terms to approve routine replacements and refunds in hours instead of weeks.",
    "ownedObjects": [
      "OBJ-35",
      "OBJ-40"
    ],
    "readableObjects": [
      "OBJ-17",
      "OBJ-33",
      "OBJ-34",
      "OBJ-36",
      "OBJ-38",
      "OBJ-42"
    ],
    "verbs": [
      "adjudicate_warranty_claim",
      "verify_coverage_entitlement",
      "issue_standard_credit_note",
      "route_high_severity_escalation"
    ],
    "greenLaneAutonomyPctTarget": 87,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "customer_director",
    "irreducibleHumanBoundary": "Out-of-warranty goodwill settlements above delegated caps, personal-injury claims, and regulatory product-liability complaints require human leadership.",
    "eliminatedCoordinationDrag": "Eliminates screenshot ping-pong between customer support, quality assurance, and finance over claim validity."
  },
  {
    "id": "DW-16",
    "code": "credit_ar_collection_agent",
    "name": "Credit & AR Collection Agent",
    "primaryDomain": "finance_dealdesk",
    "mission": "Evaluates routine customer credit limits, reconciles ERP invoices against fulfillment acceptance objects, and executes tiered accounts receivable reminders automatically.",
    "ownedObjects": [
      "OBJ-41",
      "OBJ-42",
      "OBJ-43"
    ],
    "readableObjects": [
      "OBJ-04",
      "OBJ-05",
      "OBJ-17",
      "OBJ-34",
      "OBJ-44"
    ],
    "verbs": [
      "evaluate_credit_limit",
      "reconcile_invoice_record",
      "execute_ar_dunning",
      "place_soft_credit_hold"
    ],
    "greenLaneAutonomyPctTarget": 91,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "corporate_credit_controller",
    "irreducibleHumanBoundary": "Hard shipment freezes on strategic key accounts, bad-debt write-offs, and distressed restructuring payment plans require human finance approval.",
    "eliminatedCoordinationDrag": "Eliminates three-way manual reconciliation between sales orders, delivery receipts, and ERP ledger entries."
  },
  {
    "id": "DW-17",
    "code": "margin_budget_controller",
    "name": "Margin & Budget Variance Controller",
    "primaryDomain": "finance_dealdesk",
    "mission": "Tracks real-time order margin variance, clears delegated cost-center transfers, validates vendor payment milestones, and verifies tax voucher completeness continuously.",
    "ownedObjects": [
      "OBJ-44",
      "OBJ-45",
      "OBJ-46",
      "OBJ-48",
      "OBJ-52"
    ],
    "readableObjects": [
      "OBJ-12",
      "OBJ-15",
      "OBJ-17",
      "OBJ-27",
      "OBJ-28",
      "OBJ-42"
    ],
    "verbs": [
      "flag_margin_variance",
      "execute_budget_transfer",
      "verify_vendor_milestone",
      "validate_tax_voucher",
      "audit_product_mix_margin"
    ],
    "greenLaneAutonomyPctTarget": 88,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "chief_financial_officer",
    "irreducibleHumanBoundary": "Cross-BU capital reallocation, unbudgeted strategic spend above cap, and audit-committee financial restatements stay exclusively human-owned.",
    "eliminatedCoordinationDrag": "Eliminates month-end surprise margin leaks and serial finance approval waits on pre-contracted vendor milestones."
  },
  {
    "id": "DW-18",
    "code": "channel_rebate_commission_settler",
    "name": "Channel Rebate & Commission Settler",
    "primaryDomain": "finance_dealdesk",
    "mission": "Computes distributor rebates and sales commissions straight from reconciled invoice and acceptance objects, eliminating end-of-quarter spreadsheet disputes.",
    "ownedObjects": [
      "OBJ-21",
      "OBJ-47",
      "OBJ-72"
    ],
    "readableObjects": [
      "OBJ-05",
      "OBJ-17",
      "OBJ-42",
      "OBJ-70"
    ],
    "verbs": [
      "accrue_channel_rebate",
      "settle_commission_ledger",
      "reconcile_channel_dispute",
      "publish_partner_statement"
    ],
    "greenLaneAutonomyPctTarget": 90,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "vp_channel_finance",
    "irreducibleHumanBoundary": "Retroactive rebate plan exceptions, disputed territory-split arbitrations, and channel clawback waivers require human executive resolution.",
    "eliminatedCoordinationDrag": "Eliminates 10-day quarterly close sprints reconciling shadow sales spreadsheets against ERP billing."
  },
  {
    "id": "DW-19",
    "code": "renewal_churn_orchestrator",
    "name": "Renewal & Churn Prevention Orchestrator",
    "primaryDomain": "commercial_order",
    "mission": "Monitors product adoption and support friction signals to detect churn risk early while automating standard subscription renewals without multi-department relay lag.",
    "ownedObjects": [
      "OBJ-22",
      "OBJ-54"
    ],
    "readableObjects": [
      "OBJ-04",
      "OBJ-17",
      "OBJ-19",
      "OBJ-40",
      "OBJ-42",
      "OBJ-53"
    ],
    "verbs": [
      "generate_renewal_order",
      "score_churn_risk",
      "trigger_retention_playbook",
      "escalate_at_risk_account"
    ],
    "greenLaneAutonomyPctTarget": 87,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "vp_customer_success",
    "irreducibleHumanBoundary": "Executive sponsor save calls for enterprise accounts at cancellation risk and multi-year downsell concessions remain human-led.",
    "eliminatedCoordinationDrag": "Eliminates last-minute renewal scrambles where sales, customer success, and billing lose track of contract dates."
  },
  {
    "id": "DW-20",
    "code": "clinical_presales_coordinator",
    "name": "Clinical & Technical Pre-Sales Coordinator",
    "primaryDomain": "design_solution",
    "mission": "Assembles regulated clinical demo plans, technical RFP evidence packs, and sample validation dossiers directly from approved product and compliance objects.",
    "ownedObjects": [
      "OBJ-06",
      "OBJ-13",
      "OBJ-14",
      "OBJ-16"
    ],
    "readableObjects": [
      "OBJ-04",
      "OBJ-11",
      "OBJ-15",
      "OBJ-53",
      "OBJ-69"
    ],
    "verbs": [
      "assemble_clinical_demo_plan",
      "compile_technical_rfp",
      "track_sample_validation",
      "verify_tender_compliance"
    ],
    "greenLaneAutonomyPctTarget": 83,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "medical_affairs_director",
    "irreducibleHumanBoundary": "Off-label clinical discussions, novel regulatory compliance attestations, and hospital ethics-board commitments always require certified human clinical leaders.",
    "eliminatedCoordinationDrag": "Eliminates weeks of manual document chasing across R&D, regulatory affairs, and regional sales teams during tender bids."
  },
  {
    "id": "DW-21",
    "code": "dealer_franchise_ops_coordinator",
    "name": "Dealer & Franchise Operations Coordinator",
    "primaryDomain": "partner_channel_ops",
    "mission": "Orchestrates dealer onboarding dossiers, store launch readiness gates, franchise stock replenishment, and quarterly partner scorecards on a unified object spine.",
    "ownedObjects": [
      "OBJ-05",
      "OBJ-24",
      "OBJ-65",
      "OBJ-66",
      "OBJ-70",
      "OBJ-72"
    ],
    "readableObjects": [
      "OBJ-21",
      "OBJ-41",
      "OBJ-50",
      "OBJ-51",
      "OBJ-71"
    ],
    "verbs": [
      "advance_dealer_onboarding",
      "verify_store_launch_readiness",
      "process_franchise_replenishment",
      "compile_partner_review",
      "triage_channel_dispute"
    ],
    "greenLaneAutonomyPctTarget": 89,
    "regionScopeMode": "scoped_region",
    "humanEscalationRole": "vp_channel_operations",
    "irreducibleHumanBoundary": "Franchise territory exclusivity grants, dealer terminations, and multi-store legal dispute settlements require human executive sign-off.",
    "eliminatedCoordinationDrag": "Eliminates multi-department onboarding checklists scattered across spreadsheets, chat groups, and PDF emails."
  },
  {
    "id": "DW-22",
    "code": "crossborder_merchandising_agent",
    "name": "Cross-Border Merchandising & Customs Agent",
    "primaryDomain": "partner_channel_ops",
    "mission": "Synchronizes multi-site product listings, localized marketing asset approvals, cross-border customs packets, and VAT/tax vouchers across global channels.",
    "ownedObjects": [
      "OBJ-03",
      "OBJ-07",
      "OBJ-23",
      "OBJ-48",
      "OBJ-67",
      "OBJ-68"
    ],
    "readableObjects": [
      "OBJ-17",
      "OBJ-29",
      "OBJ-30",
      "OBJ-69"
    ],
    "verbs": [
      "sync_crossborder_listing",
      "approve_standard_marketing_asset",
      "assemble_customs_declaration",
      "route_multilingual_inquiry",
      "verify_crossborder_tax_voucher"
    ],
    "greenLaneAutonomyPctTarget": 90,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "director_global_ecommerce",
    "irreducibleHumanBoundary": "Brand-sensitive crisis communications, regulated health-claim copywriting, and tariff-classification legal disputes require human leaders.",
    "eliminatedCoordinationDrag": "Eliminates screenshot relays across time zones between merchandising, creative, logistics, and local storefront operators."
  },
  {
    "id": "DW-23",
    "code": "regulatory_certificate_watchdog",
    "name": "Regulatory & Certificate Watchdog",
    "primaryDomain": "partner_channel_ops",
    "mission": "Monitors product registrations, dealer compliance certificates, and staff training credentials continuously, triggering automated renewal workflows months before expiry.",
    "ownedObjects": [
      "OBJ-69",
      "OBJ-71"
    ],
    "readableObjects": [
      "OBJ-05",
      "OBJ-13",
      "OBJ-23",
      "OBJ-29",
      "OBJ-65",
      "OBJ-66"
    ],
    "verbs": [
      "monitor_certificate_expiry",
      "initiate_certificate_renewal",
      "verify_training_certification",
      "gate_noncompliant_shipment"
    ],
    "greenLaneAutonomyPctTarget": 93,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "vp_regulatory_compliance",
    "irreducibleHumanBoundary": "Regulatory inspection responses, formal submissions to health or standards bodies, and waiver risk acceptances require authorized human officers.",
    "eliminatedCoordinationDrag": "Eliminates emergency shipment holds triggered by expired certificates buried in forgotten local folders."
  },
  {
    "id": "DW-24",
    "code": "role_handover_memory_curator",
    "name": "Role Handover & Institutional Memory Curator",
    "primaryDomain": "org_rules_governance",
    "mission": "Maintains live customer preference graphs and auto-compiles structured role handover packs when staff rotate or depart, stopping turnover memory decay.",
    "ownedObjects": [
      "OBJ-04",
      "OBJ-08",
      "OBJ-62",
      "OBJ-71"
    ],
    "readableObjects": [
      "OBJ-01",
      "OBJ-06",
      "OBJ-17",
      "OBJ-40",
      "OBJ-53",
      "OBJ-61"
    ],
    "verbs": [
      "compile_handover_pack",
      "preserve_customer_preferences",
      "sync_onboarding_training",
      "transfer_account_continuity"
    ],
    "greenLaneAutonomyPctTarget": 92,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "hr_operations_director",
    "irreducibleHumanBoundary": "Sensitive personnel performance transitions, involuntary offboarding access freezes, and executive client introduction calls remain human-owned.",
    "eliminatedCoordinationDrag": "Eliminates the 60-to-90-day productivity cliff and lost account nuances whenever a veteran rep or manager leaves."
  },
  {
    "id": "DW-25",
    "code": "hotl_policy_rollback_steward",
    "name": "HOTL Policy & Rollback Steward",
    "primaryDomain": "org_rules_governance",
    "mission": "Provides the controllable trust foundation for autonomous operations by enforcing green-lane thresholds, multi-region RBAC isolation, pre-write rollback snapshots, and hash-linked lineage logs.",
    "ownedObjects": [
      "OBJ-57",
      "OBJ-58",
      "OBJ-59",
      "OBJ-60",
      "OBJ-61",
      "OBJ-63",
      "OBJ-64"
    ],
    "readableObjects": [
      "OBJ-17",
      "OBJ-18",
      "OBJ-25",
      "OBJ-44",
      "OBJ-49",
      "OBJ-56"
    ],
    "verbs": [
      "evaluate_green_lane_policy",
      "enforce_region_rbac",
      "capture_rollback_snapshot",
      "append_lineage_audit",
      "enforce_human_judgment_gate",
      "adjust_span_threshold"
    ],
    "greenLaneAutonomyPctTarget": 94,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "chief_operating_officer",
    "irreducibleHumanBoundary": "Raising corporate autonomy caps, waiving irreducible human-judgment gates, and modifying enterprise governance charters require executive committee approval.",
    "eliminatedCoordinationDrag": "Gives CEOs and CIOs deterministic reversibility and scope guarantees so manual rubber-stamp approvals can be safely removed."
  },
  {
    "id": "DW-26",
    "code": "executive_velocity_radar",
    "name": "Executive Velocity Radar",
    "primaryDomain": "regional_bi_action",
    "mission": "Synthesizes cross-domain cycle times, manager approval span saturation, distributor inventory health, and emerging supply bottlenecks into live executive velocity scorecards.",
    "ownedObjects": [
      "OBJ-51",
      "OBJ-55",
      "OBJ-56",
      "OBJ-63",
      "OBJ-70"
    ],
    "readableObjects": [
      "OBJ-17",
      "OBJ-20",
      "OBJ-25",
      "OBJ-35",
      "OBJ-44",
      "OBJ-49",
      "OBJ-54",
      "OBJ-61"
    ],
    "verbs": [
      "publish_velocity_scorecard",
      "detect_manager_span_saturation",
      "surface_supply_bottleneck",
      "benchmark_partner_velocity"
    ],
    "greenLaneAutonomyPctTarget": 93,
    "regionScopeMode": "enterprise_global",
    "humanEscalationRole": "chief_executive_officer",
    "irreducibleHumanBoundary": "Organizational restructuring, headcount rebalancing, and multi-quarter capital allocation shifts remain CEO and executive-team decisions.",
    "eliminatedCoordinationDrag": "Eliminates weekly executive slide-deck assembly where analysts manually stitch metrics across disconnected ERP, CRM, and OA silos."
  }
];
export const ONTOLOGY_VERTICALS = [
  {
    "key": "custom_home_furnishings",
    "label": "Custom Home & Furnishings",
    "count": 18
  },
  {
    "key": "medical_device_healthcare",
    "label": "Medical Devices & Healthcare",
    "count": 17
  },
  {
    "key": "discrete_manufacturing",
    "label": "Discrete & Industrial Manufacturing",
    "count": 17
  },
  {
    "key": "chain_retail_franchise",
    "label": "Chain Retail & Franchise Networks",
    "count": 16
  },
  {
    "key": "cross_border_ecommerce",
    "label": "Cross-Border E-Commerce & DTC",
    "count": 16
  },
  {
    "key": "b2b_enterprise_saas",
    "label": "B2B Enterprise SaaS & Revenue Ops",
    "count": 16
  },
  {
    "key": "coldchain_logistics",
    "label": "Cold-Chain & Freight Logistics",
    "count": 16
  },
  {
    "key": "biopharma_ivd_channel",
    "label": "Biopharma & IVD Channel Collaboration",
    "count": 15
  },
  {
    "key": "consumer_brand_distribution",
    "label": "Consumer Brand & Multi-Tier Distribution",
    "count": 15
  },
  {
    "key": "wealth_advisory_services",
    "label": "Wealth Advisory & Regulated Client Ops",
    "count": 15
  }
];
export const ONTOLOGY_TEMPLATES = [
  {
    "id": "TPL-001",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "Showroom Walk-In to Floorplan First-Match Loop",
    "objectIds": [
      "OBJ-01",
      "OBJ-02",
      "OBJ-08",
      "OBJ-09"
    ],
    "roleIds": [
      "DW-01",
      "DW-02"
    ],
    "baselineHumanRelayHours": 48,
    "targetHotlHours": 0.4,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Store guide waiting 2 days on senior designer chat replies for initial layout fit",
    "irreducibleHumanGate": "Load-bearing structural wall changes require licensed architect sign-off",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-002",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "VR Proposal Revision to CAD BOM Auto-Lock",
    "objectIds": [
      "OBJ-09",
      "OBJ-10",
      "OBJ-11",
      "OBJ-12"
    ],
    "roleIds": [
      "DW-02",
      "DW-03"
    ],
    "baselineHumanRelayHours": 72,
    "targetHotlHours": 1.2,
    "greenLaneCoveragePct": 86,
    "primaryHumanBottleneckEliminated": "Version drift across IM render screenshots and manual CAD-to-ERP BOM re-entry",
    "irreducibleHumanGate": "Bespoke non-catalog stone or veneer sourcing requires chief design director approval",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-003",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "AI Remote Video Hinge & Cabinet After-Sales Triage",
    "objectIds": [
      "OBJ-33",
      "OBJ-36",
      "OBJ-38",
      "OBJ-40"
    ],
    "roleIds": [
      "DW-06",
      "DW-14"
    ],
    "baselineHumanRelayHours": 96,
    "targetHotlHours": 0.8,
    "greenLaneCoveragePct": 84,
    "primaryHumanBottleneckEliminated": "Blind on-site technician truck rolls caused by incomplete phone symptoms",
    "irreducibleHumanGate": "Structural damage or high-emotion homeowner escalation routes to customer director",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-004",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "Laser Site Measurement to CAD Delta Sync",
    "objectIds": [
      "OBJ-02",
      "OBJ-10",
      "OBJ-31"
    ],
    "roleIds": [
      "DW-07",
      "DW-03"
    ],
    "baselineHumanRelayHours": 64,
    "targetHotlHours": 1.5,
    "greenLaneCoveragePct": 89,
    "primaryHumanBottleneckEliminated": "Five-way phone tag between homeowner, showroom rep, and field surveyor",
    "irreducibleHumanGate": "Dimension shift above 10 percent impacting quoted price requires design & sales review",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-005",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "Standard Whole-House Quote Green-Lane Release",
    "objectIds": [
      "OBJ-12",
      "OBJ-17",
      "OBJ-41"
    ],
    "roleIds": [
      "DW-09",
      "DW-16"
    ],
    "baselineHumanRelayHours": 42,
    "targetHotlHours": 0.5,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Serial 4-layer OA pricing stamps for quotes inside standard catalog margin band",
    "irreducibleHumanGate": "Discount above 12 percent policy corridor escalates to VP Commercial",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-006",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "Non-Standard Estate Discount Exception Dossier",
    "objectIds": [
      "OBJ-12",
      "OBJ-18",
      "OBJ-20",
      "OBJ-44"
    ],
    "roleIds": [
      "DW-09",
      "DW-17"
    ],
    "baselineHumanRelayHours": 84,
    "targetHotlHours": 14,
    "greenLaneCoveragePct": 75,
    "primaryHumanBottleneckEliminated": "Unstructured chat discount pleas lacking margin and lifetime-value context",
    "irreducibleHumanGate": "Strategic pricing exceptions are always decided by VP Commercial",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-007",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "Factory Panel Kitting to Installation Crew Dispatch",
    "objectIds": [
      "OBJ-25",
      "OBJ-30",
      "OBJ-32"
    ],
    "roleIds": [
      "DW-12",
      "DW-07"
    ],
    "baselineHumanRelayHours": 56,
    "targetHotlHours": 1.1,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Installation crews arriving on site before full cabinet kit reaches local warehouse",
    "irreducibleHumanGate": "Partial-kit customer shipment waivers require regional delivery manager sign-off",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-008",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "Photo-Verified Installation Sign-Off to Final Invoice",
    "objectIds": [
      "OBJ-32",
      "OBJ-34",
      "OBJ-42"
    ],
    "roleIds": [
      "DW-07",
      "DW-16"
    ],
    "baselineHumanRelayHours": 120,
    "targetHotlHours": 0.9,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Paper acceptance slips sitting in installer vans delaying revenue recognition",
    "irreducibleHumanGate": "Conditional defect holdbacks escalate to regional delivery manager",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-009",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "Damaged Panel Express Re-Make Factory Loop",
    "objectIds": [
      "OBJ-33",
      "OBJ-25",
      "OBJ-26",
      "OBJ-36"
    ],
    "roleIds": [
      "DW-06",
      "DW-12",
      "DW-10"
    ],
    "baselineHumanRelayHours": 78,
    "targetHotlHours": 1.6,
    "greenLaneCoveragePct": 85,
    "primaryHumanBottleneckEliminated": "Manual after-sales remake forms re-typed across CRM and factory MES",
    "irreducibleHumanGate": "Bumping strategic customer slots on factory line requires plant director approval",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-010",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "Showroom Funnel Drop-Off Coaching Loop",
    "objectIds": [
      "OBJ-01",
      "OBJ-07",
      "OBJ-50",
      "OBJ-53"
    ],
    "roleIds": [
      "DW-04",
      "DW-01",
      "DW-05"
    ],
    "baselineHumanRelayHours": 144,
    "targetHotlHours": 1,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Discovering falling store quote-to-close rates weeks late in monthly decks",
    "irreducibleHumanGate": "Suspected off-system dealer side-dealing routes to regional commercial director",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-011",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "Showroom Designer Turnover Zero-Amnesia Handover",
    "objectIds": [
      "OBJ-08",
      "OBJ-10",
      "OBJ-62",
      "OBJ-71"
    ],
    "roleIds": [
      "DW-24",
      "DW-03"
    ],
    "baselineHumanRelayHours": 168,
    "targetHotlHours": 2,
    "greenLaneCoveragePct": 92,
    "primaryHumanBottleneckEliminated": "Losing homeowner design preferences when a showroom rep or designer resigns",
    "irreducibleHumanGate": "Involuntary offboarding access freeze requires HR operations director",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-012",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "New Dealer Showroom Launch Readiness Gate",
    "objectIds": [
      "OBJ-65",
      "OBJ-66",
      "OBJ-67",
      "OBJ-71"
    ],
    "roleIds": [
      "DW-21",
      "DW-22",
      "DW-23"
    ],
    "baselineHumanRelayHours": 240,
    "targetHotlHours": 6.5,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Fragmented grand-opening checklists scattered across 15 IM groups",
    "irreducibleHumanGate": "Visual identity brand deviations require chief design director sign-off",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-013",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "Hardware Finish Discontinuation BOM Auto-Swap",
    "objectIds": [
      "OBJ-11",
      "OBJ-15",
      "OBJ-26"
    ],
    "roleIds": [
      "DW-08",
      "DW-10"
    ],
    "baselineHumanRelayHours": 96,
    "targetHotlHours": 1.4,
    "greenLaneCoveragePct": 86,
    "primaryHumanBottleneckEliminated": "Showrooms quoting discontinued hinges for weeks after procurement change",
    "irreducibleHumanGate": "Customer-visible aesthetic substitution requires client consent via human rep",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-014",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "Omnichannel Social Lead Instant Showroom Booking",
    "objectIds": [
      "OBJ-03",
      "OBJ-01",
      "OBJ-08"
    ],
    "roleIds": [
      "DW-01",
      "DW-22"
    ],
    "baselineHumanRelayHours": 24,
    "targetHotlHours": 0.2,
    "greenLaneCoveragePct": 93,
    "primaryHumanBottleneckEliminated": "High-intent social leads going cold overnight waiting for call-center relay",
    "irreducibleHumanGate": "Brand complaint comments route immediately to customer service director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-015",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "Dealer Quarterly Rebate & Display Subsidy Settlement",
    "objectIds": [
      "OBJ-05",
      "OBJ-21",
      "OBJ-47",
      "OBJ-70"
    ],
    "roleIds": [
      "DW-18",
      "DW-21"
    ],
    "baselineHumanRelayHours": 180,
    "targetHotlHours": 3,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Ten-day quarterly spreadsheet reconciliation disputes between dealers and finance",
    "irreducibleHumanGate": "Retroactive tier exceptions require VP Channel Finance sign-off",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-016",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "Warranty Hardware Claim Auto-Adjudication",
    "objectIds": [
      "OBJ-34",
      "OBJ-35",
      "OBJ-36"
    ],
    "roleIds": [
      "DW-15",
      "DW-14"
    ],
    "baselineHumanRelayHours": 110,
    "targetHotlHours": 1.2,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Support agents manually verifying purchase invoices and installation dates",
    "irreducibleHumanGate": "Out-of-warranty goodwill replacements escalate to customer director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-017",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "Seasonal Board & Veneer Shortage Pre-Emptive Buffer",
    "objectIds": [
      "OBJ-26",
      "OBJ-27",
      "OBJ-28",
      "OBJ-55"
    ],
    "roleIds": [
      "DW-10",
      "DW-26"
    ],
    "baselineHumanRelayHours": 88,
    "targetHotlHours": 2.1,
    "greenLaneCoveragePct": 85,
    "primaryHumanBottleneckEliminated": "Discovering panel stockouts during peak renovation season after orders pile up",
    "irreducibleHumanGate": "Spot-market premium expedites above 15 percent require VP Supply Chain approval",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-018",
    "vertical": "custom_home_furnishings",
    "verticalLabel": "Custom Home & Furnishings",
    "name": "Multi-Region Showroom Velocity Executive Radar",
    "objectIds": [
      "OBJ-49",
      "OBJ-50",
      "OBJ-56",
      "OBJ-63"
    ],
    "roleIds": [
      "DW-04",
      "DW-26",
      "DW-25"
    ],
    "baselineHumanRelayHours": 120,
    "targetHotlHours": 0.7,
    "greenLaneCoveragePct": 93,
    "primaryHumanBottleneckEliminated": "Weekly executive deck assembly across disconnected store POS and ERP exports",
    "irreducibleHumanGate": "Regional org restructuring remains CEO and COO decision",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-019",
    "vertical": "medical_device_healthcare",
    "verticalLabel": "Medical Devices & Healthcare",
    "name": "Scoped Multi-Region Cloud DW Commercial Diagnosis",
    "objectIds": [
      "OBJ-49",
      "OBJ-52",
      "OBJ-59",
      "OBJ-61"
    ],
    "roleIds": [
      "DW-04",
      "DW-25"
    ],
    "baselineHumanRelayHours": 144,
    "targetHotlHours": 0.6,
    "greenLaneCoveragePct": 93,
    "primaryHumanBottleneckEliminated": "Regional sales directors waiting 5 to 7 days for HQ BI analysts to run warehouse SQL",
    "irreducibleHumanGate": "Cross-region visibility grants require COO policy authorization",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-020",
    "vertical": "medical_device_healthcare",
    "verticalLabel": "Medical Devices & Healthcare",
    "name": "Territory Rep Morning Hospital Action Brief",
    "objectIds": [
      "OBJ-04",
      "OBJ-49",
      "OBJ-52",
      "OBJ-53"
    ],
    "roleIds": [
      "DW-04",
      "DW-05"
    ],
    "baselineHumanRelayHours": 48,
    "targetHotlHours": 0.3,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Field reps entering hospital meetings without current consumable pull or margin mix",
    "irreducibleHumanGate": "Hospital procurement blackout restrictions escalate to VP Regulatory Compliance",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-021",
    "vertical": "medical_device_healthcare",
    "verticalLabel": "Medical Devices & Healthcare",
    "name": "Hospital Tender Qualification & Technical RFP Pack",
    "objectIds": [
      "OBJ-06",
      "OBJ-14",
      "OBJ-69"
    ],
    "roleIds": [
      "DW-05",
      "DW-20",
      "DW-23"
    ],
    "baselineHumanRelayHours": 136,
    "targetHotlHours": 3.5,
    "greenLaneCoveragePct": 83,
    "primaryHumanBottleneckEliminated": "Manual document scavenging across R&D, regulatory, and regional bid teams",
    "irreducibleHumanGate": "Liquidated-damage clauses and clinical efficacy attestations require legal & medical affairs",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-022",
    "vertical": "medical_device_healthcare",
    "verticalLabel": "Medical Devices & Healthcare",
    "name": "Clinical Evaluation Demo Fleet Scheduling Loop",
    "objectIds": [
      "OBJ-06",
      "OBJ-13",
      "OBJ-29",
      "OBJ-69"
    ],
    "roleIds": [
      "DW-20",
      "DW-13",
      "DW-23"
    ],
    "baselineHumanRelayHours": 92,
    "targetHotlHours": 1.8,
    "greenLaneCoveragePct": 84,
    "primaryHumanBottleneckEliminated": "Email ping-pong booking demo instruments across regional hospitals and logistics",
    "irreducibleHumanGate": "Non-standard clinical evaluation agreements escalate to medical affairs director",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-023",
    "vertical": "medical_device_healthcare",
    "verticalLabel": "Medical Devices & Healthcare",
    "name": "Distributor Reagent Sell-Through vs Inventory Alert",
    "objectIds": [
      "OBJ-05",
      "OBJ-51",
      "OBJ-53"
    ],
    "roleIds": [
      "DW-04",
      "DW-05",
      "DW-26"
    ],
    "baselineHumanRelayHours": 168,
    "targetHotlHours": 0.9,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Channel overstock and short-dated reagent expiries discovered only at quarter close",
    "irreducibleHumanGate": "Shelf-life write-off compensation requires regional commercial director approval",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-024",
    "vertical": "medical_device_healthcare",
    "verticalLabel": "Medical Devices & Healthcare",
    "name": "Medical Registration Certificate 180-Day Renewal Radar",
    "objectIds": [
      "OBJ-69",
      "OBJ-13",
      "OBJ-23"
    ],
    "roleIds": [
      "DW-23",
      "DW-22"
    ],
    "baselineHumanRelayHours": 210,
    "targetHotlHours": 4,
    "greenLaneCoveragePct": 92,
    "primaryHumanBottleneckEliminated": "Emergency hospital delivery holds from expired registration certificates in local drives",
    "irreducibleHumanGate": "Formal deficiency responses to health authorities remain owned by VP Regulatory Compliance",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-025",
    "vertical": "medical_device_healthcare",
    "verticalLabel": "Medical Devices & Healthcare",
    "name": "Hospital Diagnostic Equipment Remote Video Calibration",
    "objectIds": [
      "OBJ-33",
      "OBJ-37",
      "OBJ-38"
    ],
    "roleIds": [
      "DW-06",
      "DW-14"
    ],
    "baselineHumanRelayHours": 60,
    "targetHotlHours": 0.7,
    "greenLaneCoveragePct": 82,
    "primaryHumanBottleneckEliminated": "Dispatching scarce biomedical engineers for routine software calibration faults",
    "irreducibleHumanGate": "Any potential clinical adverse event escalates immediately to regulatory compliance",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-026",
    "vertical": "medical_device_healthcare",
    "verticalLabel": "Medical Devices & Healthcare",
    "name": "Preventive Biomedical Maintenance & Calibration Cycle",
    "objectIds": [
      "OBJ-38",
      "OBJ-39",
      "OBJ-36",
      "OBJ-71"
    ],
    "roleIds": [
      "DW-14",
      "DW-23"
    ],
    "baselineHumanRelayHours": 84,
    "targetHotlHours": 1.4,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Missed mandatory hospital calibration intervals tracked in brittle regional spreadsheets",
    "irreducibleHumanGate": "Hospital deferrals past clinical safety window escalate to field service leadership",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-027",
    "vertical": "medical_device_healthcare",
    "verticalLabel": "Medical Devices & Healthcare",
    "name": "Product-Mix Margin Coaching for Regional Consumables",
    "objectIds": [
      "OBJ-44",
      "OBJ-52",
      "OBJ-53"
    ],
    "roleIds": [
      "DW-04",
      "DW-17",
      "DW-05"
    ],
    "baselineHumanRelayHours": 120,
    "targetHotlHours": 0.8,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Sales teams discounting high-margin consumables while margin data sits cold in finance",
    "irreducibleHumanGate": "Enterprise catalog repricing requires CFO sign-off",
    "sourceType": "desensitized_production_topology"
  },
  {
    "id": "TPL-028",
    "vertical": "medical_device_healthcare",
    "verticalLabel": "Medical Devices & Healthcare",
    "name": "Hospital Contract Redline Playbook Triage",
    "objectIds": [
      "OBJ-19",
      "OBJ-20",
      "OBJ-64"
    ],
    "roleIds": [
      "DW-11",
      "DW-09",
      "DW-25"
    ],
    "baselineHumanRelayHours": 96,
    "targetHotlHours": 4.2,
    "greenLaneCoveragePct": 80,
    "primaryHumanBottleneckEliminated": "Legal bottlenecks reviewing boilerplate hospital procurement addenda",
    "irreducibleHumanGate": "Patient-data indemnity and novel liability clauses always route to general counsel",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-029",
    "vertical": "medical_device_healthcare",
    "verticalLabel": "Medical Devices & Healthcare",
    "name": "Regional Medical Dealer Onboarding & Compliance Gate",
    "objectIds": [
      "OBJ-05",
      "OBJ-65",
      "OBJ-69",
      "OBJ-71"
    ],
    "roleIds": [
      "DW-21",
      "DW-23"
    ],
    "baselineHumanRelayHours": 260,
    "targetHotlHours": 8,
    "greenLaneCoveragePct": 86,
    "primaryHumanBottleneckEliminated": "Month-long manual license and qualification checks across channel, finance, and QA",
    "irreducibleHumanGate": "Entity compliance red flags escalate to VP Regulatory Compliance",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-030",
    "vertical": "medical_device_healthcare",
    "verticalLabel": "Medical Devices & Healthcare",
    "name": "Cold-Chain Reagent Lane Excursion Early Response",
    "objectIds": [
      "OBJ-29",
      "OBJ-30",
      "OBJ-69"
    ],
    "roleIds": [
      "DW-13",
      "DW-23"
    ],
    "baselineHumanRelayHours": 36,
    "targetHotlHours": 0.4,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Late discovery of cold-box temperature spikes only after hospital receiving inspection",
    "irreducibleHumanGate": "Excursions beyond 15-minute validated threshold escalate to logistics quality director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-031",
    "vertical": "medical_device_healthcare",
    "verticalLabel": "Medical Devices & Healthcare",
    "name": "Hospital Territory Rep Handover Continuity Pack",
    "objectIds": [
      "OBJ-04",
      "OBJ-06",
      "OBJ-08",
      "OBJ-62"
    ],
    "roleIds": [
      "DW-24",
      "DW-05"
    ],
    "baselineHumanRelayHours": 160,
    "targetHotlHours": 1.5,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Losing hospital department stakeholder nuances when territory specialists rotate",
    "irreducibleHumanGate": "Executive hospital dean introductions remain human-led",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-032",
    "vertical": "medical_device_healthcare",
    "verticalLabel": "Medical Devices & Healthcare",
    "name": "Hospital Equipment Acceptance to Service Contract Activation",
    "objectIds": [
      "OBJ-34",
      "OBJ-22",
      "OBJ-42"
    ],
    "roleIds": [
      "DW-07",
      "DW-19",
      "DW-16"
    ],
    "baselineHumanRelayHours": 108,
    "targetHotlHours": 1.1,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Uncaptured commissioning dates causing missed post-warranty service renewals",
    "irreducibleHumanGate": "Disputed hospital clinical acceptance sign-offs route to customer director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-033",
    "vertical": "medical_device_healthcare",
    "verticalLabel": "Medical Devices & Healthcare",
    "name": "Key-Hospital Credit Exposure & AR Alignment",
    "objectIds": [
      "OBJ-04",
      "OBJ-41",
      "OBJ-43",
      "OBJ-40"
    ],
    "roleIds": [
      "DW-16",
      "DW-15"
    ],
    "baselineHumanRelayHours": 72,
    "targetHotlHours": 0.9,
    "greenLaneCoveragePct": 89,
    "primaryHumanBottleneckEliminated": "Finance placing shipment holds on hospitals during active warranty troubleshooting",
    "irreducibleHumanGate": "Hard credit blocks on Tier-1 hospital accounts require corporate credit controller",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-034",
    "vertical": "medical_device_healthcare",
    "verticalLabel": "Medical Devices & Healthcare",
    "name": "Multi-Region Field Service Spare-Part Prepositioning",
    "objectIds": [
      "OBJ-36",
      "OBJ-38",
      "OBJ-55"
    ],
    "roleIds": [
      "DW-14",
      "DW-10",
      "DW-26"
    ],
    "baselineHumanRelayHours": 96,
    "targetHotlHours": 1.6,
    "greenLaneCoveragePct": 87,
    "primaryHumanBottleneckEliminated": "Regional service depots stocking wrong boards while critical scanners sit down",
    "irreducibleHumanGate": "Emergency air-charter parts dispatch above cap escalates to field service manager",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-035",
    "vertical": "medical_device_healthcare",
    "verticalLabel": "Medical Devices & Healthcare",
    "name": "Medical Device Executive Commercial Velocity Audit",
    "objectIds": [
      "OBJ-49",
      "OBJ-56",
      "OBJ-61",
      "OBJ-63"
    ],
    "roleIds": [
      "DW-26",
      "DW-25"
    ],
    "baselineHumanRelayHours": 112,
    "targetHotlHours": 0.6,
    "greenLaneCoveragePct": 93,
    "primaryHumanBottleneckEliminated": "Manual weekly aggregation of regional tender pipelines and approval queue delays",
    "irreducibleHumanGate": "Raising autonomous deal caps requires COO and executive committee sign-off",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-036",
    "vertical": "discrete_manufacturing",
    "verticalLabel": "Discrete & Industrial Manufacturing",
    "name": "Engineering Change Notice Cross-Dept Auto-Propagation",
    "objectIds": [
      "OBJ-11",
      "OBJ-15",
      "OBJ-25",
      "OBJ-26"
    ],
    "roleIds": [
      "DW-08",
      "DW-12",
      "DW-10"
    ],
    "baselineHumanRelayHours": 168,
    "targetHotlHours": 1.8,
    "greenLaneCoveragePct": 84,
    "primaryHumanBottleneckEliminated": "Two-week email ECN loops causing factories to build obsolete BOM revisions",
    "irreducibleHumanGate": "ECNs hitting more than 10 active work orders or safety specs escalate to VP Engineering",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-037",
    "vertical": "discrete_manufacturing",
    "verticalLabel": "Discrete & Industrial Manufacturing",
    "name": "Non-Standard Industrial Configure-Price-Quote Fast Track",
    "objectIds": [
      "OBJ-11",
      "OBJ-12",
      "OBJ-17",
      "OBJ-20"
    ],
    "roleIds": [
      "DW-03",
      "DW-09",
      "DW-11"
    ],
    "baselineHumanRelayHours": 140,
    "targetHotlHours": 2.4,
    "greenLaneCoveragePct": 85,
    "primaryHumanBottleneckEliminated": "Sequential sales-to-engineering-to-finance spreadsheet quoting queues",
    "irreducibleHumanGate": "Below-floor industrial bid pricing escalates to VP Commercial",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-038",
    "vertical": "discrete_manufacturing",
    "verticalLabel": "Discrete & Industrial Manufacturing",
    "name": "Component Shortage Detection to Alternate SKU Mitigation",
    "objectIds": [
      "OBJ-26",
      "OBJ-27",
      "OBJ-28",
      "OBJ-25"
    ],
    "roleIds": [
      "DW-10",
      "DW-12"
    ],
    "baselineHumanRelayHours": 72,
    "targetHotlHours": 1.2,
    "greenLaneCoveragePct": 87,
    "primaryHumanBottleneckEliminated": "Weekly MRP war rooms discovering critical IC or actuator shortages too late",
    "irreducibleHumanGate": "Unqualified alternate supplier approvals require VP Engineering and Supply Chain",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-039",
    "vertical": "discrete_manufacturing",
    "verticalLabel": "Discrete & Industrial Manufacturing",
    "name": "First-Article Sample Validation to Mass Production Gate",
    "objectIds": [
      "OBJ-16",
      "OBJ-11",
      "OBJ-25"
    ],
    "roleIds": [
      "DW-08",
      "DW-20",
      "DW-12"
    ],
    "baselineHumanRelayHours": 96,
    "targetHotlHours": 1.5,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Missing lab inspection sheets delaying ERP production work-order release",
    "irreducibleHumanGate": "Tolerance deviation waivers require VP Engineering approval",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-040",
    "vertical": "discrete_manufacturing",
    "verticalLabel": "Discrete & Industrial Manufacturing",
    "name": "Supplier Delivery Slip Automatic MES Resequencing",
    "objectIds": [
      "OBJ-28",
      "OBJ-25",
      "OBJ-30"
    ],
    "roleIds": [
      "DW-12",
      "DW-10",
      "DW-13"
    ],
    "baselineHumanRelayHours": 48,
    "targetHotlHours": 0.9,
    "greenLaneCoveragePct": 89,
    "primaryHumanBottleneckEliminated": "Production planners manually editing shop schedules after late vendor emails",
    "irreducibleHumanGate": "Overtime weekend shift authorization requires plant operations director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-041",
    "vertical": "discrete_manufacturing",
    "verticalLabel": "Discrete & Industrial Manufacturing",
    "name": "Industrial Field Equipment Failure Graph to ECN Feedback",
    "objectIds": [
      "OBJ-37",
      "OBJ-38",
      "OBJ-15"
    ],
    "roleIds": [
      "DW-14",
      "DW-08"
    ],
    "baselineHumanRelayHours": 240,
    "targetHotlHours": 4.5,
    "greenLaneCoveragePct": 85,
    "primaryHumanBottleneckEliminated": "Field service repair trends taking quarters to reach R&D engineering teams",
    "irreducibleHumanGate": "Fleet safety recall reviews escalate to VP Engineering",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-042",
    "vertical": "discrete_manufacturing",
    "verticalLabel": "Discrete & Industrial Manufacturing",
    "name": "Three-Way PO, QC Receipt & Vendor Payment Release",
    "objectIds": [
      "OBJ-27",
      "OBJ-28",
      "OBJ-46",
      "OBJ-48"
    ],
    "roleIds": [
      "DW-17",
      "DW-10"
    ],
    "baselineHumanRelayHours": 110,
    "targetHotlHours": 0.8,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "AP clerks chasing paper receiving docks and mismatched VAT invoices",
    "irreducibleHumanGate": "Vendor bank-detail modifications or payouts above cap escalate to CFO",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-043",
    "vertical": "discrete_manufacturing",
    "verticalLabel": "Discrete & Industrial Manufacturing",
    "name": "Raw-Material Inflation Real-Time Order Margin Guard",
    "objectIds": [
      "OBJ-12",
      "OBJ-44",
      "OBJ-52"
    ],
    "roleIds": [
      "DW-17",
      "DW-09",
      "DW-04"
    ],
    "baselineHumanRelayHours": 144,
    "targetHotlHours": 0.7,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Quoting outdated steel or resin costs for weeks before finance catches margin erosion",
    "irreducibleHumanGate": "Negative-margin strategic order overrides require VP Commercial and CFO",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-044",
    "vertical": "discrete_manufacturing",
    "verticalLabel": "Discrete & Industrial Manufacturing",
    "name": "Industrial Warranty & Spare-Part RMA Fast Loop",
    "objectIds": [
      "OBJ-33",
      "OBJ-35",
      "OBJ-36",
      "OBJ-37"
    ],
    "roleIds": [
      "DW-06",
      "DW-15",
      "DW-14"
    ],
    "baselineHumanRelayHours": 132,
    "targetHotlHours": 1.6,
    "greenLaneCoveragePct": 86,
    "primaryHumanBottleneckEliminated": "Four-department RMA email threads delaying critical factory spare shipments",
    "irreducibleHumanGate": "High-value goodwill replacements above cap route to customer director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-045",
    "vertical": "discrete_manufacturing",
    "verticalLabel": "Discrete & Industrial Manufacturing",
    "name": "Emergency Expedite Procurement Cost-Center Transfer",
    "objectIds": [
      "OBJ-26",
      "OBJ-27",
      "OBJ-45"
    ],
    "roleIds": [
      "DW-10",
      "DW-17"
    ],
    "baselineHumanRelayHours": 64,
    "targetHotlHours": 1.1,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Waiting on manual FP&A budget reallocation emails during live factory shortages",
    "irreducibleHumanGate": "Cross-BU capital reallocation requires CFO approval",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-046",
    "vertical": "discrete_manufacturing",
    "verticalLabel": "Discrete & Industrial Manufacturing",
    "name": "Rolling 8-Week S&OP Capacity Bottleneck Forecast",
    "objectIds": [
      "OBJ-17",
      "OBJ-25",
      "OBJ-55",
      "OBJ-56"
    ],
    "roleIds": [
      "DW-26",
      "DW-10",
      "DW-12"
    ],
    "baselineHumanRelayHours": 150,
    "targetHotlHours": 1.4,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Monthly S&OP spreadsheet reconciliations across disconnected sales and plant files",
    "irreducibleHumanGate": "New shift tooling capex or customer rationing escalates to COO and CEO",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-047",
    "vertical": "discrete_manufacturing",
    "verticalLabel": "Discrete & Industrial Manufacturing",
    "name": "Export Machinery Compliance & Customs Packet Flow",
    "objectIds": [
      "OBJ-17",
      "OBJ-23",
      "OBJ-48",
      "OBJ-69"
    ],
    "roleIds": [
      "DW-22",
      "DW-13",
      "DW-23"
    ],
    "baselineHumanRelayHours": 80,
    "targetHotlHours": 1.5,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Manual commercial invoice and CE/UL certificate compilation per export container",
    "irreducibleHumanGate": "Dual-use export screening hits escalate to VP Regulatory Compliance",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-048",
    "vertical": "discrete_manufacturing",
    "verticalLabel": "Discrete & Industrial Manufacturing",
    "name": "OEM Technical RFP Spec & Compliance Auto-Match",
    "objectIds": [
      "OBJ-06",
      "OBJ-14",
      "OBJ-16",
      "OBJ-19"
    ],
    "roleIds": [
      "DW-20",
      "DW-05",
      "DW-11"
    ],
    "baselineHumanRelayHours": 160,
    "targetHotlHours": 3.8,
    "greenLaneCoveragePct": 82,
    "primaryHumanBottleneckEliminated": "Personal AI drafting inaccurate spec promises that clog engineering review",
    "irreducibleHumanGate": "Uncommitted roadmap promises require VP Engineering sign-off",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-049",
    "vertical": "discrete_manufacturing",
    "verticalLabel": "Discrete & Industrial Manufacturing",
    "name": "Plant Line Commissioning to Industrial AR Collection",
    "objectIds": [
      "OBJ-32",
      "OBJ-34",
      "OBJ-42",
      "OBJ-43"
    ],
    "roleIds": [
      "DW-07",
      "DW-16"
    ],
    "baselineHumanRelayHours": 144,
    "targetHotlHours": 1.3,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Milestone billing delayed weeks waiting on signed field commissioning reports",
    "irreducibleHumanGate": "Disputed milestone holdbacks route to regional delivery manager",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-050",
    "vertical": "discrete_manufacturing",
    "verticalLabel": "Discrete & Industrial Manufacturing",
    "name": "Supplier Lot Defect Claim & Alternate Sourcing Loop",
    "objectIds": [
      "OBJ-28",
      "OBJ-26",
      "OBJ-38",
      "OBJ-46"
    ],
    "roleIds": [
      "DW-10",
      "DW-14",
      "DW-17"
    ],
    "baselineHumanRelayHours": 112,
    "targetHotlHours": 2.2,
    "greenLaneCoveragePct": 84,
    "primaryHumanBottleneckEliminated": "Disjointed quality rejection notices failing to pause AP vendor payouts",
    "irreducibleHumanGate": "Formal supplier quality penalty claims require VP Supply Chain sign-off",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-051",
    "vertical": "discrete_manufacturing",
    "verticalLabel": "Discrete & Industrial Manufacturing",
    "name": "Industrial Distributor Territory Dispute Mediation",
    "objectIds": [
      "OBJ-05",
      "OBJ-21",
      "OBJ-72"
    ],
    "roleIds": [
      "DW-21",
      "DW-18"
    ],
    "baselineHumanRelayHours": 130,
    "targetHotlHours": 3.5,
    "greenLaneCoveragePct": 83,
    "primaryHumanBottleneckEliminated": "Weeks of anecdotal chat arguments over quote registration timestamps",
    "irreducibleHumanGate": "Flagship territory arbitration requires VP Channel Operations decision",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-052",
    "vertical": "discrete_manufacturing",
    "verticalLabel": "Discrete & Industrial Manufacturing",
    "name": "Pre-Write ERP Rollback & Lineage Governance Audit",
    "objectIds": [
      "OBJ-57",
      "OBJ-60",
      "OBJ-61",
      "OBJ-25"
    ],
    "roleIds": [
      "DW-25",
      "DW-12"
    ],
    "baselineHumanRelayHours": 96,
    "targetHotlHours": 0.3,
    "greenLaneCoveragePct": 94,
    "primaryHumanBottleneckEliminated": "Manual change-control review boards blocking routine ERP schedule updates",
    "irreducibleHumanGate": "Broken lineage integrity alerts escalate immediately to COO",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-053",
    "vertical": "chain_retail_franchise",
    "verticalLabel": "Chain Retail & Franchise Networks",
    "name": "POS Velocity to Automated Franchise Replenishment",
    "objectIds": [
      "OBJ-24",
      "OBJ-30",
      "OBJ-51"
    ],
    "roleIds": [
      "DW-21",
      "DW-10",
      "DW-13"
    ],
    "baselineHumanRelayHours": 60,
    "targetHotlHours": 0.6,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Store managers manually building weekly replenishment Excel sheets",
    "irreducibleHumanGate": "Overdue franchisee credit blocks escalate to corporate credit controller",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-054",
    "vertical": "chain_retail_franchise",
    "verticalLabel": "Chain Retail & Franchise Networks",
    "name": "Top-Store Execution Replication & Anomaly Coaching",
    "objectIds": [
      "OBJ-50",
      "OBJ-53",
      "OBJ-71"
    ],
    "roleIds": [
      "DW-04",
      "DW-01",
      "DW-24"
    ],
    "baselineHumanRelayHours": 120,
    "targetHotlHours": 0.9,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Rookie store teams lagging top-quartile stores for months without concrete diagnosis",
    "irreducibleHumanGate": "Persistent unit-economics store closure reviews require VP Channel Operations",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-055",
    "vertical": "chain_retail_franchise",
    "verticalLabel": "Chain Retail & Franchise Networks",
    "name": "Franchisee Onboarding KYC-to-POS Launch Pipeline",
    "objectIds": [
      "OBJ-05",
      "OBJ-41",
      "OBJ-65",
      "OBJ-66"
    ],
    "roleIds": [
      "DW-21",
      "DW-16"
    ],
    "baselineHumanRelayHours": 280,
    "targetHotlHours": 7.5,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Six-week dealer setup stalled between legal, credit, IT, and store design teams",
    "irreducibleHumanGate": "Multi-city exclusivity clauses require VP Channel Operations sign-off",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-056",
    "vertical": "chain_retail_franchise",
    "verticalLabel": "Chain Retail & Franchise Networks",
    "name": "Store Fixture & Equipment Remote Video Repair Triage",
    "objectIds": [
      "OBJ-33",
      "OBJ-36",
      "OBJ-37"
    ],
    "roleIds": [
      "DW-06",
      "DW-14"
    ],
    "baselineHumanRelayHours": 72,
    "targetHotlHours": 0.7,
    "greenLaneCoveragePct": 87,
    "primaryHumanBottleneckEliminated": "Unnecessary maintenance contractor dispatches for simple POS or lighting resets",
    "irreducibleHumanGate": "Electrical safety hazards escalate immediately to customer service director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-057",
    "vertical": "chain_retail_franchise",
    "verticalLabel": "Chain Retail & Franchise Networks",
    "name": "Regional Store Promo Asset Self-Service Approval",
    "objectIds": [
      "OBJ-07",
      "OBJ-67",
      "OBJ-66"
    ],
    "roleIds": [
      "DW-22",
      "DW-21"
    ],
    "baselineHumanRelayHours": 84,
    "targetHotlHours": 0.5,
    "greenLaneCoveragePct": 92,
    "primaryHumanBottleneckEliminated": "Local stores waiting a week for HQ marketing to approve routine price-card posters",
    "irreducibleHumanGate": "Unapproved comparative or regulatory claims escalate to compliance leadership",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-058",
    "vertical": "chain_retail_franchise",
    "verticalLabel": "Chain Retail & Franchise Networks",
    "name": "Store Manager Turnover Continuity & SOP Handover",
    "objectIds": [
      "OBJ-08",
      "OBJ-62",
      "OBJ-71"
    ],
    "roleIds": [
      "DW-24",
      "DW-23"
    ],
    "baselineHumanRelayHours": 144,
    "targetHotlHours": 1.4,
    "greenLaneCoveragePct": 92,
    "primaryHumanBottleneckEliminated": "Immediate store performance collapse whenever a veteran store manager departs",
    "irreducibleHumanGate": "Sensitive personnel offboarding access freezes stay with HR operations director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-059",
    "vertical": "chain_retail_franchise",
    "verticalLabel": "Chain Retail & Franchise Networks",
    "name": "Quarterly Franchise Scorecard & Tier Progression",
    "objectIds": [
      "OBJ-05",
      "OBJ-21",
      "OBJ-70",
      "OBJ-56"
    ],
    "roleIds": [
      "DW-21",
      "DW-26",
      "DW-18"
    ],
    "baselineHumanRelayHours": 160,
    "targetHotlHours": 1.8,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Area supervisors spending two weeks manually compiling quarterly partner decks",
    "irreducibleHumanGate": "Franchise contract non-renewal or probation escalates to VP Channel Operations",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-060",
    "vertical": "chain_retail_franchise",
    "verticalLabel": "Chain Retail & Franchise Networks",
    "name": "Store Opening Sample Kit & Dock Slot Synchronization",
    "objectIds": [
      "OBJ-30",
      "OBJ-32",
      "OBJ-66"
    ],
    "roleIds": [
      "DW-07",
      "DW-13",
      "DW-21"
    ],
    "baselineHumanRelayHours": 96,
    "targetHotlHours": 1.5,
    "greenLaneCoveragePct": 89,
    "primaryHumanBottleneckEliminated": "Opening fixtures arriving before mall access permits or installer bookings align",
    "irreducibleHumanGate": "Grand-opening delay penalty settlements require VP Channel Operations",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-061",
    "vertical": "chain_retail_franchise",
    "verticalLabel": "Chain Retail & Franchise Networks",
    "name": "Omnichannel Click-and-Collect Store Lead Routing",
    "objectIds": [
      "OBJ-01",
      "OBJ-03",
      "OBJ-30"
    ],
    "roleIds": [
      "DW-01",
      "DW-22",
      "DW-13"
    ],
    "baselineHumanRelayHours": 28,
    "targetHotlHours": 0.2,
    "greenLaneCoveragePct": 94,
    "primaryHumanBottleneckEliminated": "Manual chat relays transferring online reservation inquiries to physical stores",
    "irreducibleHumanGate": "VIP high-emotion escalation routes to showroom store manager",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-062",
    "vertical": "chain_retail_franchise",
    "verticalLabel": "Chain Retail & Franchise Networks",
    "name": "Franchise Royalty & Rebate Invoice Auto-Reconciliation",
    "objectIds": [
      "OBJ-21",
      "OBJ-42",
      "OBJ-43",
      "OBJ-47"
    ],
    "roleIds": [
      "DW-16",
      "DW-18"
    ],
    "baselineHumanRelayHours": 120,
    "targetHotlHours": 1,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Manual reconciliation of POS royalty statements against franchise bank transfers",
    "irreducibleHumanGate": "Distressed franchisee payment restructuring requires CFO approval",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-063",
    "vertical": "chain_retail_franchise",
    "verticalLabel": "Chain Retail & Franchise Networks",
    "name": "Chain-Wide Staff Product Certification Readiness Gate",
    "objectIds": [
      "OBJ-71",
      "OBJ-66",
      "OBJ-50"
    ],
    "roleIds": [
      "DW-23",
      "DW-24",
      "DW-21"
    ],
    "baselineHumanRelayHours": 96,
    "targetHotlHours": 0.8,
    "greenLaneCoveragePct": 93,
    "primaryHumanBottleneckEliminated": "Regional trainers chasing completion spreadsheets across 200+ franchise stores",
    "irreducibleHumanGate": "Repeated store readiness failures escalate to VP Channel Operations",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-064",
    "vertical": "chain_retail_franchise",
    "verticalLabel": "Chain Retail & Franchise Networks",
    "name": "Store-Level SKU Margin Mix Rebalancing Alert",
    "objectIds": [
      "OBJ-49",
      "OBJ-50",
      "OBJ-52"
    ],
    "roleIds": [
      "DW-04",
      "DW-17"
    ],
    "baselineHumanRelayHours": 108,
    "targetHotlHours": 0.7,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Late discovery of heavy promo-SKU cannibalization eroding chain gross margin",
    "irreducibleHumanGate": "Chain-wide promotional floor changes require VP Commercial approval",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-065",
    "vertical": "chain_retail_franchise",
    "verticalLabel": "Chain Retail & Franchise Networks",
    "name": "Shortage-Driven Inter-Store Stock Transfer Execution",
    "objectIds": [
      "OBJ-24",
      "OBJ-26",
      "OBJ-30"
    ],
    "roleIds": [
      "DW-10",
      "DW-13",
      "DW-21"
    ],
    "baselineHumanRelayHours": 52,
    "targetHotlHours": 0.9,
    "greenLaneCoveragePct": 89,
    "primaryHumanBottleneckEliminated": "Area managers texting store leads one by one to hunt down out-of-stock sizes",
    "irreducibleHumanGate": "Cross-franchise ownership stock transfers require regional approval",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-066",
    "vertical": "chain_retail_franchise",
    "verticalLabel": "Chain Retail & Franchise Networks",
    "name": "Store Audit Remediation & Customer Escalation Closure",
    "objectIds": [
      "OBJ-40",
      "OBJ-35",
      "OBJ-66"
    ],
    "roleIds": [
      "DW-15",
      "DW-21"
    ],
    "baselineHumanRelayHours": 88,
    "targetHotlHours": 1.6,
    "greenLaneCoveragePct": 86,
    "primaryHumanBottleneckEliminated": "Unclosed store mystery-shopper defects buried in email PDFs",
    "irreducibleHumanGate": "Brand-reputation customer escalations route to customer director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-067",
    "vertical": "chain_retail_franchise",
    "verticalLabel": "Chain Retail & Franchise Networks",
    "name": "Franchisee Channel Freight & Rebate Dispute Triage",
    "objectIds": [
      "OBJ-72",
      "OBJ-21",
      "OBJ-42"
    ],
    "roleIds": [
      "DW-21",
      "DW-18",
      "DW-16"
    ],
    "baselineHumanRelayHours": 104,
    "targetHotlHours": 2.1,
    "greenLaneCoveragePct": 85,
    "primaryHumanBottleneckEliminated": "Back-and-forth screenshots disputing damaged carton deductions",
    "irreducibleHumanGate": "Formal legal breach notices escalate to general legal counsel",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-068",
    "vertical": "chain_retail_franchise",
    "verticalLabel": "Chain Retail & Franchise Networks",
    "name": "Regional Manager Approval Span Relief Governance",
    "objectIds": [
      "OBJ-56",
      "OBJ-58",
      "OBJ-63"
    ],
    "roleIds": [
      "DW-25",
      "DW-26"
    ],
    "baselineHumanRelayHours": 96,
    "targetHotlHours": 0.5,
    "greenLaneCoveragePct": 93,
    "primaryHumanBottleneckEliminated": "Area directors drowning in 50+ routine store approvals every day",
    "irreducibleHumanGate": "Policy autonomy threshold changes require COO sign-off",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-069",
    "vertical": "cross_border_ecommerce",
    "verticalLabel": "Cross-Border E-Commerce & DTC",
    "name": "Multi-Site SKU Catalog & FX Price Corridor Sync",
    "objectIds": [
      "OBJ-68",
      "OBJ-44",
      "OBJ-52"
    ],
    "roleIds": [
      "DW-22",
      "DW-17"
    ],
    "baselineHumanRelayHours": 64,
    "targetHotlHours": 0.5,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Manual copy-pasting of SKU titles, stock, and prices across six overseas marketplaces",
    "irreducibleHumanGate": "Exchange-rate swings breaching margin floor escalate to CFO",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-070",
    "vertical": "cross_border_ecommerce",
    "verticalLabel": "Cross-Border E-Commerce & DTC",
    "name": "Multilingual Support Inquiry to Refund Adjudication",
    "objectIds": [
      "OBJ-03",
      "OBJ-35",
      "OBJ-40",
      "OBJ-42"
    ],
    "roleIds": [
      "DW-22",
      "DW-15",
      "DW-16"
    ],
    "baselineHumanRelayHours": 76,
    "targetHotlHours": 0.8,
    "greenLaneCoveragePct": 89,
    "primaryHumanBottleneckEliminated": "Screenshot relays across time zones between CS, ops, and finance for routine refunds",
    "irreducibleHumanGate": "High-emotion chargeback or social-media threats escalate to customer director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-071",
    "vertical": "cross_border_ecommerce",
    "verticalLabel": "Cross-Border E-Commerce & DTC",
    "name": "Cross-Border Customs Manifest & HS-Code Pre-Clearance",
    "objectIds": [
      "OBJ-23",
      "OBJ-48",
      "OBJ-69"
    ],
    "roleIds": [
      "DW-22",
      "DW-13",
      "DW-23"
    ],
    "baselineHumanRelayHours": 54,
    "targetHotlHours": 0.9,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Logistics clerks re-typing commercial invoices into broker portals with HS errors",
    "irreducibleHumanGate": "Tariff classification disputes escalate to VP Regulatory Compliance",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-072",
    "vertical": "cross_border_ecommerce",
    "verticalLabel": "Cross-Border E-Commerce & DTC",
    "name": "Localized Campaign Asset Brand & Claim Green-Lane",
    "objectIds": [
      "OBJ-07",
      "OBJ-67",
      "OBJ-68"
    ],
    "roleIds": [
      "DW-22",
      "DW-04"
    ],
    "baselineHumanRelayHours": 72,
    "targetHotlHours": 0.6,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Overseas site teams waiting days on HQ creative approval for routine seasonal banners",
    "irreducibleHumanGate": "Brand crisis communications escalate to director of global e-commerce",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-073",
    "vertical": "cross_border_ecommerce",
    "verticalLabel": "Cross-Border E-Commerce & DTC",
    "name": "Cross-Site Ad Attribution & Daily Budget Guardrail",
    "objectIds": [
      "OBJ-07",
      "OBJ-49",
      "OBJ-44"
    ],
    "roleIds": [
      "DW-04",
      "DW-22",
      "DW-17"
    ],
    "baselineHumanRelayHours": 96,
    "targetHotlHours": 0.7,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Performance marketers reconciling ad spend against landed net margin once a week",
    "irreducibleHumanGate": "Quarterly ad budget reallocations above 15 percent require regional commercial director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-074",
    "vertical": "cross_border_ecommerce",
    "verticalLabel": "Cross-Border E-Commerce & DTC",
    "name": "Overseas Warehouse Stockout Rebalance & Air-Sea Split",
    "objectIds": [
      "OBJ-26",
      "OBJ-27",
      "OBJ-30",
      "OBJ-55"
    ],
    "roleIds": [
      "DW-10",
      "DW-13",
      "DW-26"
    ],
    "baselineHumanRelayHours": 88,
    "targetHotlHours": 1.5,
    "greenLaneCoveragePct": 86,
    "primaryHumanBottleneckEliminated": "FBA and overseas 3PL stockouts caught after best-seller rankings drop",
    "irreducibleHumanGate": "Emergency air-freight spend above 15 percent cap escalates to VP Supply Chain",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-075",
    "vertical": "cross_border_ecommerce",
    "verticalLabel": "Cross-Border E-Commerce & DTC",
    "name": "Multi-Jurisdiction VAT & Export Rebate Voucher Match",
    "objectIds": [
      "OBJ-23",
      "OBJ-42",
      "OBJ-48"
    ],
    "roleIds": [
      "DW-17",
      "DW-22",
      "DW-16"
    ],
    "baselineHumanRelayHours": 140,
    "targetHotlHours": 1.2,
    "greenLaneCoveragePct": 92,
    "primaryHumanBottleneckEliminated": "Manual matching of marketplace settlement statements against customs VAT vouchers",
    "irreducibleHumanGate": "New country VAT nexus thresholds escalate to CFO",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-076",
    "vertical": "cross_border_ecommerce",
    "verticalLabel": "Cross-Border E-Commerce & DTC",
    "name": "Product Safety Mark & Marketplace Compliance Watch",
    "objectIds": [
      "OBJ-68",
      "OBJ-69",
      "OBJ-23"
    ],
    "roleIds": [
      "DW-23",
      "DW-22"
    ],
    "baselineHumanRelayHours": 160,
    "targetHotlHours": 1.8,
    "greenLaneCoveragePct": 92,
    "primaryHumanBottleneckEliminated": "Surprise marketplace listing takedowns due to expired CE, FCC, or UKCA tests",
    "irreducibleHumanGate": "Marketplace account suspension notices escalate to director of global e-commerce",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-077",
    "vertical": "cross_border_ecommerce",
    "verticalLabel": "Cross-Border E-Commerce & DTC",
    "name": "DTC Hardware Video Setup & Return Deflection Loop",
    "objectIds": [
      "OBJ-33",
      "OBJ-35",
      "OBJ-38"
    ],
    "roleIds": [
      "DW-06",
      "DW-15"
    ],
    "baselineHumanRelayHours": 52,
    "targetHotlHours": 0.6,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Expensive international return shipping for products with simple setup confusion",
    "irreducibleHumanGate": "Electrical or battery safety alerts escalate immediately to customer service director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-078",
    "vertical": "cross_border_ecommerce",
    "verticalLabel": "Cross-Border E-Commerce & DTC",
    "name": "Factory OEM Production Slot Sync for Viral SKU Spikes",
    "objectIds": [
      "OBJ-25",
      "OBJ-26",
      "OBJ-28",
      "OBJ-68"
    ],
    "roleIds": [
      "DW-12",
      "DW-10",
      "DW-22"
    ],
    "baselineHumanRelayHours": 78,
    "targetHotlHours": 1.4,
    "greenLaneCoveragePct": 87,
    "primaryHumanBottleneckEliminated": "Merchandising and factory planners operating on week-old demand spreadsheets",
    "irreducibleHumanGate": "Factory overtime authorization escalates to plant operations director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-079",
    "vertical": "cross_border_ecommerce",
    "verticalLabel": "Cross-Border E-Commerce & DTC",
    "name": "Cross-Border Wholesale Distributor Order Clearance",
    "objectIds": [
      "OBJ-17",
      "OBJ-23",
      "OBJ-41"
    ],
    "roleIds": [
      "DW-09",
      "DW-22",
      "DW-16"
    ],
    "baselineHumanRelayHours": 68,
    "targetHotlHours": 0.9,
    "greenLaneCoveragePct": 89,
    "primaryHumanBottleneckEliminated": "B2B overseas distributors waiting days across time zones for credit and invoice release",
    "irreducibleHumanGate": "Credit limit overrides escalate to corporate credit controller",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-080",
    "vertical": "cross_border_ecommerce",
    "verticalLabel": "Cross-Border E-Commerce & DTC",
    "name": "Overseas Influencer & Affiliate Payout Reconciliation",
    "objectIds": [
      "OBJ-07",
      "OBJ-46",
      "OBJ-47"
    ],
    "roleIds": [
      "DW-17",
      "DW-18",
      "DW-22"
    ],
    "baselineHumanRelayHours": 112,
    "targetHotlHours": 1.3,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Manual tracking of affiliate promo codes against net non-returned orders",
    "irreducibleHumanGate": "Vendor bank-account changes require CFO verification",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-081",
    "vertical": "cross_border_ecommerce",
    "verticalLabel": "Cross-Border E-Commerce & DTC",
    "name": "Batch Defect Quality Alert Across Global Storefronts",
    "objectIds": [
      "OBJ-38",
      "OBJ-15",
      "OBJ-68",
      "OBJ-40"
    ],
    "roleIds": [
      "DW-14",
      "DW-08",
      "DW-22"
    ],
    "baselineHumanRelayHours": 124,
    "targetHotlHours": 2,
    "greenLaneCoveragePct": 84,
    "primaryHumanBottleneckEliminated": "Slow feedback from overseas reviews to factory QC allowing bad lots to keep shipping",
    "irreducibleHumanGate": "Product safety recall decisions escalate to VP Engineering and executive leadership",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-082",
    "vertical": "cross_border_ecommerce",
    "verticalLabel": "Cross-Border E-Commerce & DTC",
    "name": "Cross-Region Marketplace Operator Turnover Handover",
    "objectIds": [
      "OBJ-62",
      "OBJ-68",
      "OBJ-71"
    ],
    "roleIds": [
      "DW-24",
      "DW-22"
    ],
    "baselineHumanRelayHours": 136,
    "targetHotlHours": 1.5,
    "greenLaneCoveragePct": 92,
    "primaryHumanBottleneckEliminated": "Loss of ad-campaign history and supplier nuances when site operators leave",
    "irreducibleHumanGate": "Immediate IAM credential revocation stays under HR and security governance",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-083",
    "vertical": "cross_border_ecommerce",
    "verticalLabel": "Cross-Border E-Commerce & DTC",
    "name": "Global Storefront Pre-Write Price Rollback Safeguard",
    "objectIds": [
      "OBJ-57",
      "OBJ-60",
      "OBJ-68"
    ],
    "roleIds": [
      "DW-25",
      "DW-22"
    ],
    "baselineHumanRelayHours": 48,
    "targetHotlHours": 0.2,
    "greenLaneCoveragePct": 94,
    "primaryHumanBottleneckEliminated": "Manual double-checking of bulk price updates out of fear of irreversible pricing typos",
    "irreducibleHumanGate": "Concurrent rollback conflicts escalate to COO",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-084",
    "vertical": "cross_border_ecommerce",
    "verticalLabel": "Cross-Border E-Commerce & DTC",
    "name": "Multi-Site Executive Net-Margin Velocity Dashboard",
    "objectIds": [
      "OBJ-44",
      "OBJ-52",
      "OBJ-56"
    ],
    "roleIds": [
      "DW-26",
      "DW-17",
      "DW-04"
    ],
    "baselineHumanRelayHours": 108,
    "targetHotlHours": 0.6,
    "greenLaneCoveragePct": 93,
    "primaryHumanBottleneckEliminated": "Manual weekly stitching of marketplace fees, ad spend, freight, and refund rates",
    "irreducibleHumanGate": "SKU sunset or market exit decisions stay with CEO",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-085",
    "vertical": "b2b_enterprise_saas",
    "verticalLabel": "B2B Enterprise SaaS & Revenue Ops",
    "name": "Quote-to-Cash Zero-Amnesia Deal Desk Fast Lane",
    "objectIds": [
      "OBJ-04",
      "OBJ-12",
      "OBJ-17",
      "OBJ-20"
    ],
    "roleIds": [
      "DW-05",
      "DW-09",
      "DW-11"
    ],
    "baselineHumanRelayHours": 96,
    "targetHotlHours": 1.1,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Four-stage manual handoff relay across AE, Solutions Engineer, Legal, and Finance",
    "irreducibleHumanGate": "Strategic below-floor ARR discounts escalate to VP Commercial",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-086",
    "vertical": "b2b_enterprise_saas",
    "verticalLabel": "B2B Enterprise SaaS & Revenue Ops",
    "name": "Enterprise MSA & DPA Clause Playbook Auto-Triage",
    "objectIds": [
      "OBJ-19",
      "OBJ-20",
      "OBJ-64"
    ],
    "roleIds": [
      "DW-11",
      "DW-25"
    ],
    "baselineHumanRelayHours": 112,
    "targetHotlHours": 2.6,
    "greenLaneCoveragePct": 82,
    "primaryHumanBottleneckEliminated": "Legal teams drowning in boilerplate NDA and standard DPA redline rounds",
    "irreducibleHumanGate": "Novel liability caps, IP ownership, and custom indemnities always route to legal counsel",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-087",
    "vertical": "b2b_enterprise_saas",
    "verticalLabel": "B2B Enterprise SaaS & Revenue Ops",
    "name": "Automated Flat & Contractual-Uplift SaaS Renewal",
    "objectIds": [
      "OBJ-04",
      "OBJ-22",
      "OBJ-42"
    ],
    "roleIds": [
      "DW-19",
      "DW-16"
    ],
    "baselineHumanRelayHours": 84,
    "targetHotlHours": 0.7,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "CSMs manually chasing seat counts and renewal quotes 72 hours before contract expiry",
    "irreducibleHumanGate": "Seat contractions above 15 percent escalate to VP Customer Success",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-088",
    "vertical": "b2b_enterprise_saas",
    "verticalLabel": "B2B Enterprise SaaS & Revenue Ops",
    "name": "Usage Drop & Ticket Spike Churn Early-Warning Loop",
    "objectIds": [
      "OBJ-04",
      "OBJ-40",
      "OBJ-54",
      "OBJ-53"
    ],
    "roleIds": [
      "DW-19",
      "DW-05",
      "DW-15"
    ],
    "baselineHumanRelayHours": 168,
    "targetHotlHours": 0.8,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Discovering silent enterprise churn only when cancellation notice arrives",
    "irreducibleHumanGate": "Top-decile ARR executive save plans require VP Customer Success ownership",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-089",
    "vertical": "b2b_enterprise_saas",
    "verticalLabel": "B2B Enterprise SaaS & Revenue Ops",
    "name": "Verified Security & Architecture RFP Auto-Assembly",
    "objectIds": [
      "OBJ-06",
      "OBJ-14",
      "OBJ-69"
    ],
    "roleIds": [
      "DW-20",
      "DW-05",
      "DW-23"
    ],
    "baselineHumanRelayHours": 120,
    "targetHotlHours": 2.2,
    "greenLaneCoveragePct": 85,
    "primaryHumanBottleneckEliminated": "Standalone Copilots generating hallucinated RFP claims that stall SE review",
    "irreducibleHumanGate": "Binding product roadmap commitments require VP Engineering approval",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-090",
    "vertical": "b2b_enterprise_saas",
    "verticalLabel": "B2B Enterprise SaaS & Revenue Ops",
    "name": "Closed-Won Sales-to-CS Zero-Loss Implementation Pack",
    "objectIds": [
      "OBJ-04",
      "OBJ-08",
      "OBJ-17",
      "OBJ-62"
    ],
    "roleIds": [
      "DW-24",
      "DW-09",
      "DW-05"
    ],
    "baselineHumanRelayHours": 72,
    "targetHotlHours": 0.5,
    "greenLaneCoveragePct": 93,
    "primaryHumanBottleneckEliminated": "Customers forced to repeat their entire business requirements after signing the contract",
    "irreducibleHumanGate": "Executive sponsor kickoff calls remain human-led",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-091",
    "vertical": "b2b_enterprise_saas",
    "verticalLabel": "B2B Enterprise SaaS & Revenue Ops",
    "name": "AE Commission Accrual from Verified Cash Collection",
    "objectIds": [
      "OBJ-17",
      "OBJ-42",
      "OBJ-47"
    ],
    "roleIds": [
      "DW-18",
      "DW-16"
    ],
    "baselineHumanRelayHours": 130,
    "targetHotlHours": 0.9,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "RevOps spending a week each month reconciling shadow commission Excel tabs",
    "irreducibleHumanGate": "Cross-territory split credit disputes escalate to VP Channel Finance",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-092",
    "vertical": "b2b_enterprise_saas",
    "verticalLabel": "B2B Enterprise SaaS & Revenue Ops",
    "name": "Context-Aware SaaS Billing Reconciliation & Dunning",
    "objectIds": [
      "OBJ-42",
      "OBJ-43",
      "OBJ-40",
      "OBJ-54"
    ],
    "roleIds": [
      "DW-16",
      "DW-19"
    ],
    "baselineHumanRelayHours": 64,
    "targetHotlHours": 0.6,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Automated billing threats sent to enterprise accounts during Sev-1 incidents",
    "irreducibleHumanGate": "Strategic account service suspension requires corporate credit controller",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-093",
    "vertical": "b2b_enterprise_saas",
    "verticalLabel": "B2B Enterprise SaaS & Revenue Ops",
    "name": "Non-Standard Enterprise Pricing & Multi-Year Review",
    "objectIds": [
      "OBJ-18",
      "OBJ-20",
      "OBJ-44"
    ],
    "roleIds": [
      "DW-09",
      "DW-17"
    ],
    "baselineHumanRelayHours": 92,
    "targetHotlHours": 12,
    "greenLaneCoveragePct": 76,
    "primaryHumanBottleneckEliminated": "Multi-day chat rounds gathering discount history and ARR margin math for VP review",
    "irreducibleHumanGate": "Multi-year price freezes and strategic exceptions stay with VP Commercial and CFO",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-094",
    "vertical": "b2b_enterprise_saas",
    "verticalLabel": "B2B Enterprise SaaS & Revenue Ops",
    "name": "SOC2 / ISO Certification Evidence & Renewal Tracker",
    "objectIds": [
      "OBJ-69",
      "OBJ-61",
      "OBJ-14"
    ],
    "roleIds": [
      "DW-23",
      "DW-25",
      "DW-20"
    ],
    "baselineHumanRelayHours": 150,
    "targetHotlHours": 2.4,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Scrambling for current security attestations during late-stage enterprise procurement",
    "irreducibleHumanGate": "External audit formal attestations remain with VP Regulatory Compliance",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-095",
    "vertical": "b2b_enterprise_saas",
    "verticalLabel": "B2B Enterprise SaaS & Revenue Ops",
    "name": "Inbound Product-Qualified Lead Instant AE Routing",
    "objectIds": [
      "OBJ-03",
      "OBJ-04",
      "OBJ-07",
      "OBJ-53"
    ],
    "roleIds": [
      "DW-01",
      "DW-04",
      "DW-05"
    ],
    "baselineHumanRelayHours": 32,
    "targetHotlHours": 0.2,
    "greenLaneCoveragePct": 93,
    "primaryHumanBottleneckEliminated": "High-intent trial signups waiting days in SDR queues before territory routing",
    "irreducibleHumanGate": "Duplicate strategic enterprise territory conflicts escalate to regional commercial director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-096",
    "vertical": "b2b_enterprise_saas",
    "verticalLabel": "B2B Enterprise SaaS & Revenue Ops",
    "name": "Guided Video Onboarding & Technical Triage Deflection",
    "objectIds": [
      "OBJ-33",
      "OBJ-38",
      "OBJ-40"
    ],
    "roleIds": [
      "DW-06",
      "DW-14",
      "DW-15"
    ],
    "baselineHumanRelayHours": 48,
    "targetHotlHours": 0.6,
    "greenLaneCoveragePct": 86,
    "primaryHumanBottleneckEliminated": "Tier-3 engineering interruptions caused by routine configuration tickets",
    "irreducibleHumanGate": "Executive Sev-1 escalations route immediately to customer director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-097",
    "vertical": "b2b_enterprise_saas",
    "verticalLabel": "B2B Enterprise SaaS & Revenue Ops",
    "name": "Channel Reseller Deal Registration & Rebate Settlement",
    "objectIds": [
      "OBJ-05",
      "OBJ-21",
      "OBJ-70",
      "OBJ-72"
    ],
    "roleIds": [
      "DW-21",
      "DW-18"
    ],
    "baselineHumanRelayHours": 116,
    "targetHotlHours": 1.7,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Partner deal-reg conflicts festering in sales-ops email queues",
    "irreducibleHumanGate": "Direct-vs-partner conflict arbitrations require VP Channel Operations",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-098",
    "vertical": "b2b_enterprise_saas",
    "verticalLabel": "B2B Enterprise SaaS & Revenue Ops",
    "name": "Regional ARR Pipeline & Conversion Diagnosis",
    "objectIds": [
      "OBJ-49",
      "OBJ-52",
      "OBJ-53"
    ],
    "roleIds": [
      "DW-04",
      "DW-05"
    ],
    "baselineHumanRelayHours": 104,
    "targetHotlHours": 0.6,
    "greenLaneCoveragePct": 92,
    "primaryHumanBottleneckEliminated": "Regional VPs waiting until Friday forecast calls for RevOps pipeline slices",
    "irreducibleHumanGate": "Territory quota realignments stay with regional commercial director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-099",
    "vertical": "b2b_enterprise_saas",
    "verticalLabel": "B2B Enterprise SaaS & Revenue Ops",
    "name": "Account Executive Departure Zero-Drift Pipeline Pack",
    "objectIds": [
      "OBJ-04",
      "OBJ-08",
      "OBJ-54",
      "OBJ-62"
    ],
    "roleIds": [
      "DW-24",
      "DW-19"
    ],
    "baselineHumanRelayHours": 144,
    "targetHotlHours": 1.3,
    "greenLaneCoveragePct": 92,
    "primaryHumanBottleneckEliminated": "Active mid-stage enterprise deals stalling when an AE exits mid-quarter",
    "irreducibleHumanGate": "Unassigned flagship account reassignment stays with territory sales VP",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-100",
    "vertical": "b2b_enterprise_saas",
    "verticalLabel": "B2B Enterprise SaaS & Revenue Ops",
    "name": "SaaS Revenue Engine Velocity & Deal-Desk Span Monitor",
    "objectIds": [
      "OBJ-20",
      "OBJ-56",
      "OBJ-63",
      "OBJ-64"
    ],
    "roleIds": [
      "DW-26",
      "DW-25"
    ],
    "baselineHumanRelayHours": 96,
    "targetHotlHours": 0.5,
    "greenLaneCoveragePct": 93,
    "primaryHumanBottleneckEliminated": "Quarter-end approval gridlock surfacing only in the final 48 hours of the quarter",
    "irreducibleHumanGate": "Removing protected human-judgment gates is strictly prohibited without CEO approval",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-101",
    "vertical": "coldchain_logistics",
    "verticalLabel": "Cold-Chain & Freight Logistics",
    "name": "Continuous Cold-Chain Sensor Telemetry & Green Reroute",
    "objectIds": [
      "OBJ-29",
      "OBJ-30",
      "OBJ-55"
    ],
    "roleIds": [
      "DW-13",
      "DW-26"
    ],
    "baselineHumanRelayHours": 36,
    "targetHotlHours": 0.3,
    "greenLaneCoveragePct": 89,
    "primaryHumanBottleneckEliminated": "Dispatchers manually refreshing carrier portals while temperature margins erode",
    "irreducibleHumanGate": "Excursions beyond 15-minute threshold escalate to logistics quality director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-102",
    "vertical": "coldchain_logistics",
    "verticalLabel": "Cold-Chain & Freight Logistics",
    "name": "Cross-Hub Dock Allocation & Linehaul Sync",
    "objectIds": [
      "OBJ-28",
      "OBJ-29",
      "OBJ-30"
    ],
    "roleIds": [
      "DW-13",
      "DW-10"
    ],
    "baselineHumanRelayHours": 44,
    "targetHotlHours": 0.6,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Reefer trucks idling outside congested hubs due to manual dock spreadsheets",
    "irreducibleHumanGate": "Overflow 3PL cold-storage leasing requires VP Supply Chain approval",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-103",
    "vertical": "coldchain_logistics",
    "verticalLabel": "Cold-Chain & Freight Logistics",
    "name": "Automated Cold-Chain Freight Claim & Evidence Triage",
    "objectIds": [
      "OBJ-29",
      "OBJ-35",
      "OBJ-40",
      "OBJ-42"
    ],
    "roleIds": [
      "DW-15",
      "DW-13",
      "DW-16"
    ],
    "baselineHumanRelayHours": 144,
    "targetHotlHours": 1.9,
    "greenLaneCoveragePct": 86,
    "primaryHumanBottleneckEliminated": "Weeks of email ping-pong gathering temperature logger PDFs and signed PODs",
    "irreducibleHumanGate": "High-value cargo loss claims above cap route to customer director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-104",
    "vertical": "coldchain_logistics",
    "verticalLabel": "Cold-Chain & Freight Logistics",
    "name": "Cross-Border Perishable Customs Pre-Filing Loop",
    "objectIds": [
      "OBJ-23",
      "OBJ-29",
      "OBJ-48",
      "OBJ-69"
    ],
    "roleIds": [
      "DW-13",
      "DW-22",
      "DW-23"
    ],
    "baselineHumanRelayHours": 64,
    "targetHotlHours": 1,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Perishable cargo held at port waiting on missing health certificates or invoices",
    "irreducibleHumanGate": "Customs inspection holds threatening coolant autonomy escalate to quality director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-105",
    "vertical": "coldchain_logistics",
    "verticalLabel": "Cold-Chain & Freight Logistics",
    "name": "Reefer Fleet Video Fault Triage & Preventive Service",
    "objectIds": [
      "OBJ-33",
      "OBJ-36",
      "OBJ-38",
      "OBJ-39"
    ],
    "roleIds": [
      "DW-06",
      "DW-14"
    ],
    "baselineHumanRelayHours": 72,
    "targetHotlHours": 0.9,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Mid-route refrigeration unit breakdowns caused by unscheduled compressor service",
    "irreducibleHumanGate": "Fleet-wide compressor recall decisions escalate to VP Engineering",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-106",
    "vertical": "coldchain_logistics",
    "verticalLabel": "Cold-Chain & Freight Logistics",
    "name": "Proof-of-Delivery Acceptance to Carrier Invoice Settlement",
    "objectIds": [
      "OBJ-34",
      "OBJ-42",
      "OBJ-46"
    ],
    "roleIds": [
      "DW-07",
      "DW-16",
      "DW-17"
    ],
    "baselineHumanRelayHours": 120,
    "targetHotlHours": 0.8,
    "greenLaneCoveragePct": 92,
    "primaryHumanBottleneckEliminated": "Manual matching of detention fees, fuel surcharges, and signed paper bills of lading",
    "irreducibleHumanGate": "Carrier payouts exceeding treasury cap require CFO sign-off",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-107",
    "vertical": "coldchain_logistics",
    "verticalLabel": "Cold-Chain & Freight Logistics",
    "name": "Peak-Season Cold-Storage Capacity Bottleneck Radar",
    "objectIds": [
      "OBJ-30",
      "OBJ-55",
      "OBJ-56"
    ],
    "roleIds": [
      "DW-26",
      "DW-13",
      "DW-10"
    ],
    "baselineHumanRelayHours": 108,
    "targetHotlHours": 1.1,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Discovering regional cold-hub saturation after outbound shipments back up",
    "irreducibleHumanGate": "Seasonal capacity rationing across accounts requires COO decision",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-108",
    "vertical": "coldchain_logistics",
    "verticalLabel": "Cold-Chain & Freight Logistics",
    "name": "Dry-Ice & Packaging Consumable Shortage Auto-Replenish",
    "objectIds": [
      "OBJ-26",
      "OBJ-27",
      "OBJ-28"
    ],
    "roleIds": [
      "DW-10",
      "DW-12"
    ],
    "baselineHumanRelayHours": 48,
    "targetHotlHours": 0.7,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Packing stations running short of validated thermal shippers during summer surges",
    "irreducibleHumanGate": "Urgent spot purchases above spend cap escalate to VP Supply Chain",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-109",
    "vertical": "coldchain_logistics",
    "verticalLabel": "Cold-Chain & Freight Logistics",
    "name": "Carrier GDP / Cold-Chain Certification Watchdog",
    "objectIds": [
      "OBJ-65",
      "OBJ-69",
      "OBJ-71"
    ],
    "roleIds": [
      "DW-23",
      "DW-21"
    ],
    "baselineHumanRelayHours": 180,
    "targetHotlHours": 2,
    "greenLaneCoveragePct": 93,
    "primaryHumanBottleneckEliminated": "Accidentally dispatching regulated lanes to carriers with lapsed GDP certificates",
    "irreducibleHumanGate": "Regulatory audit exceptions stay with VP Regulatory Compliance",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-110",
    "vertical": "coldchain_logistics",
    "verticalLabel": "Cold-Chain & Freight Logistics",
    "name": "Lane Fuel & Detention Margin Variance Early Alert",
    "objectIds": [
      "OBJ-44",
      "OBJ-52",
      "OBJ-45"
    ],
    "roleIds": [
      "DW-17",
      "DW-04"
    ],
    "baselineHumanRelayHours": 132,
    "targetHotlHours": 0.8,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Unbilled carrier accessorials eroding lane margin silently until quarter close",
    "irreducibleHumanGate": "Severe lane margin drops beyond 3 points escalate to CFO",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-111",
    "vertical": "coldchain_logistics",
    "verticalLabel": "Cold-Chain & Freight Logistics",
    "name": "Enterprise Logistics Contract & SLA Bid Fast Track",
    "objectIds": [
      "OBJ-06",
      "OBJ-12",
      "OBJ-14",
      "OBJ-19"
    ],
    "roleIds": [
      "DW-05",
      "DW-09",
      "DW-11",
      "DW-20"
    ],
    "baselineHumanRelayHours": 136,
    "targetHotlHours": 3,
    "greenLaneCoveragePct": 83,
    "primaryHumanBottleneckEliminated": "Slow rate-card pricing and SLA penalty review across sales, ops, and legal",
    "irreducibleHumanGate": "Non-standard cargo liability caps always route to general legal counsel",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-112",
    "vertical": "coldchain_logistics",
    "verticalLabel": "Cold-Chain & Freight Logistics",
    "name": "Regional Carrier Performance & Rebate Scorecard",
    "objectIds": [
      "OBJ-05",
      "OBJ-21",
      "OBJ-70",
      "OBJ-72"
    ],
    "roleIds": [
      "DW-21",
      "DW-18",
      "DW-26"
    ],
    "baselineHumanRelayHours": 144,
    "targetHotlHours": 1.6,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Manual quarterly compilation of on-time delivery and thermal excursion KPIs",
    "irreducibleHumanGate": "Carrier contract termination requires VP Channel Operations decision",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-113",
    "vertical": "coldchain_logistics",
    "verticalLabel": "Cold-Chain & Freight Logistics",
    "name": "Regional Hub Dispatch Shift Handover Continuity",
    "objectIds": [
      "OBJ-29",
      "OBJ-62",
      "OBJ-61"
    ],
    "roleIds": [
      "DW-24",
      "DW-13",
      "DW-25"
    ],
    "baselineHumanRelayHours": 24,
    "targetHotlHours": 0.3,
    "greenLaneCoveragePct": 94,
    "primaryHumanBottleneckEliminated": "Night-shift dispatchers missing daytime temperature warnings buried in chat scroll",
    "irreducibleHumanGate": "Unresolved critical lane alerts stay pinned to quality director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-114",
    "vertical": "coldchain_logistics",
    "verticalLabel": "Cold-Chain & Freight Logistics",
    "name": "Key-Shipper Credit Exposure & Freight Hold Coordination",
    "objectIds": [
      "OBJ-04",
      "OBJ-41",
      "OBJ-43"
    ],
    "roleIds": [
      "DW-16",
      "DW-05"
    ],
    "baselineHumanRelayHours": 60,
    "targetHotlHours": 0.7,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Credit holds stranding temperature-sensitive cargo already loaded on docks",
    "irreducibleHumanGate": "Key-account freight release overrides require corporate credit controller",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-115",
    "vertical": "coldchain_logistics",
    "verticalLabel": "Cold-Chain & Freight Logistics",
    "name": "Regional Freight Lane Conversion & Yield Diagnosis",
    "objectIds": [
      "OBJ-49",
      "OBJ-52",
      "OBJ-53"
    ],
    "roleIds": [
      "DW-04",
      "DW-05"
    ],
    "baselineHumanRelayHours": 96,
    "targetHotlHours": 0.6,
    "greenLaneCoveragePct": 92,
    "primaryHumanBottleneckEliminated": "Sales reps quoting backhaul lanes blind to current empty-mile capacity",
    "irreducibleHumanGate": "Strategic annual shipper pricing exceptions require VP Commercial",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-116",
    "vertical": "coldchain_logistics",
    "verticalLabel": "Cold-Chain & Freight Logistics",
    "name": "Autonomous Reroute Rollback & Tamper-Evident Audit",
    "objectIds": [
      "OBJ-57",
      "OBJ-60",
      "OBJ-61",
      "OBJ-29"
    ],
    "roleIds": [
      "DW-25",
      "DW-13"
    ],
    "baselineHumanRelayHours": 72,
    "targetHotlHours": 0.2,
    "greenLaneCoveragePct": 94,
    "primaryHumanBottleneckEliminated": "Manual compliance sign-offs slowing routine carrier handoff updates",
    "irreducibleHumanGate": "External GDP regulatory audit exports require VP Regulatory Compliance",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-117",
    "vertical": "biopharma_ivd_channel",
    "verticalLabel": "Biopharma & IVD Channel Collaboration",
    "name": "IVD Hospital Field Visit to Clinical Demo Pipeline",
    "objectIds": [
      "OBJ-04",
      "OBJ-06",
      "OBJ-13",
      "OBJ-53"
    ],
    "roleIds": [
      "DW-05",
      "DW-20"
    ],
    "baselineHumanRelayHours": 96,
    "targetHotlHours": 1.6,
    "greenLaneCoveragePct": 84,
    "primaryHumanBottleneckEliminated": "Field visit notes evaporating in messaging threads before clinical specialists engage",
    "irreducibleHumanGate": "Off-label scientific inquiries route strictly to medical affairs director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-118",
    "vertical": "biopharma_ivd_channel",
    "verticalLabel": "Biopharma & IVD Channel Collaboration",
    "name": "IVD Analyzer & Reagent Bundle Quote Clearance",
    "objectIds": [
      "OBJ-12",
      "OBJ-17",
      "OBJ-18",
      "OBJ-20"
    ],
    "roleIds": [
      "DW-09",
      "DW-11"
    ],
    "baselineHumanRelayHours": 112,
    "targetHotlHours": 1.8,
    "greenLaneCoveragePct": 85,
    "primaryHumanBottleneckEliminated": "Reagent-rental placement math stalled across regional sales, legal, and finance",
    "irreducibleHumanGate": "Below-floor analyzer placement concessions require VP Commercial sign-off",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-119",
    "vertical": "biopharma_ivd_channel",
    "verticalLabel": "Biopharma & IVD Channel Collaboration",
    "name": "Distributor Cold-Chain Reagent Expiry & Stock Balance",
    "objectIds": [
      "OBJ-05",
      "OBJ-29",
      "OBJ-51",
      "OBJ-24"
    ],
    "roleIds": [
      "DW-04",
      "DW-13",
      "DW-21"
    ],
    "baselineHumanRelayHours": 144,
    "targetHotlHours": 1,
    "greenLaneCoveragePct": 89,
    "primaryHumanBottleneckEliminated": "Short-dated diagnostic kits expiring in regional distributor cold rooms",
    "irreducibleHumanGate": "Expired-lot credit compensation escalates to regional commercial director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-120",
    "vertical": "biopharma_ivd_channel",
    "verticalLabel": "Biopharma & IVD Channel Collaboration",
    "name": "Biopharma Distributor GSP License & Renewal Gate",
    "objectIds": [
      "OBJ-05",
      "OBJ-65",
      "OBJ-69",
      "OBJ-71"
    ],
    "roleIds": [
      "DW-23",
      "DW-21"
    ],
    "baselineHumanRelayHours": 200,
    "targetHotlHours": 3.5,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Manual quarterly spreadsheet audits of distributor cold-chain and GSP permits",
    "irreducibleHumanGate": "Regulatory deficiency notices require VP Regulatory Compliance",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-121",
    "vertical": "biopharma_ivd_channel",
    "verticalLabel": "Biopharma & IVD Channel Collaboration",
    "name": "Medical Science & Field Territory Turnover Handover",
    "objectIds": [
      "OBJ-04",
      "OBJ-08",
      "OBJ-62",
      "OBJ-59"
    ],
    "roleIds": [
      "DW-24",
      "DW-25"
    ],
    "baselineHumanRelayHours": 180,
    "targetHotlHours": 1.8,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Loss of hospital KOL history and open compliance commitments during territory turnover",
    "irreducibleHumanGate": "KOL relationship transitions remain human-led with medical affairs oversight",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-122",
    "vertical": "biopharma_ivd_channel",
    "verticalLabel": "Biopharma & IVD Channel Collaboration",
    "name": "Lab Reagent Lot Validation & Sample Quality Trace",
    "objectIds": [
      "OBJ-16",
      "OBJ-29",
      "OBJ-38"
    ],
    "roleIds": [
      "DW-20",
      "DW-13",
      "DW-14"
    ],
    "baselineHumanRelayHours": 88,
    "targetHotlHours": 1.4,
    "greenLaneCoveragePct": 86,
    "primaryHumanBottleneckEliminated": "Disconnected lab validation reports delaying hospital reagent lot switchover",
    "irreducibleHumanGate": "Lot-level performance deviations escalate to VP Engineering and quality affairs",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-123",
    "vertical": "biopharma_ivd_channel",
    "verticalLabel": "Biopharma & IVD Channel Collaboration",
    "name": "Compliant Promotional & Academic Asset Review Gate",
    "objectIds": [
      "OBJ-67",
      "OBJ-69",
      "OBJ-07"
    ],
    "roleIds": [
      "DW-22",
      "DW-23"
    ],
    "baselineHumanRelayHours": 120,
    "targetHotlHours": 1.5,
    "greenLaneCoveragePct": 85,
    "primaryHumanBottleneckEliminated": "Re-approved brochure formatting tweaks waiting two weeks in medical-legal queues",
    "irreducibleHumanGate": "Any new clinical or therapeutic claim copy always escalates to compliance",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-124",
    "vertical": "biopharma_ivd_channel",
    "verticalLabel": "Biopharma & IVD Channel Collaboration",
    "name": "IVD Instrument Preventive Maintenance & Uptime Loop",
    "objectIds": [
      "OBJ-33",
      "OBJ-36",
      "OBJ-37",
      "OBJ-39"
    ],
    "roleIds": [
      "DW-06",
      "DW-14"
    ],
    "baselineHumanRelayHours": 76,
    "targetHotlHours": 1,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Unplanned hospital lab analyzer downtime due to manual PM tracking",
    "irreducibleHumanGate": "Mandatory adverse-event filings route immediately to VP Regulatory Compliance",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-125",
    "vertical": "biopharma_ivd_channel",
    "verticalLabel": "Biopharma & IVD Channel Collaboration",
    "name": "Scoped Multi-Region Hospital Pull-Through BI Action",
    "objectIds": [
      "OBJ-49",
      "OBJ-51",
      "OBJ-52",
      "OBJ-59"
    ],
    "roleIds": [
      "DW-04",
      "DW-25"
    ],
    "baselineHumanRelayHours": 144,
    "targetHotlHours": 0.6,
    "greenLaneCoveragePct": 93,
    "primaryHumanBottleneckEliminated": "Regional managers waiting days on HQ analysts to match distributor sell-out to hospitals",
    "irreducibleHumanGate": "Cross-region data boundary exceptions require COO authorization",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-126",
    "vertical": "biopharma_ivd_channel",
    "verticalLabel": "Biopharma & IVD Channel Collaboration",
    "name": "Biopharma Channel Rebate & Tiered Volume Settlement",
    "objectIds": [
      "OBJ-05",
      "OBJ-21",
      "OBJ-42",
      "OBJ-47"
    ],
    "roleIds": [
      "DW-18",
      "DW-16"
    ],
    "baselineHumanRelayHours": 168,
    "targetHotlHours": 2.1,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "End-of-quarter distributor rebate reconciliation wars across ERP and DMS exports",
    "irreducibleHumanGate": "Suspected channel stuffing spikes escalate to CFO",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-127",
    "vertical": "biopharma_ivd_channel",
    "verticalLabel": "Biopharma & IVD Channel Collaboration",
    "name": "Regional Tender Bid & Technical Evidence Packaging",
    "objectIds": [
      "OBJ-06",
      "OBJ-14",
      "OBJ-16",
      "OBJ-69"
    ],
    "roleIds": [
      "DW-20",
      "DW-05",
      "DW-23"
    ],
    "baselineHumanRelayHours": 140,
    "targetHotlHours": 3.2,
    "greenLaneCoveragePct": 83,
    "primaryHumanBottleneckEliminated": "Scrambling for current registration files and clinical papers 48 hours before tender lock",
    "irreducibleHumanGate": "High-value institutional bids escalate to VP Commercial",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-128",
    "vertical": "biopharma_ivd_channel",
    "verticalLabel": "Biopharma & IVD Channel Collaboration",
    "name": "Reagent Supply Bottleneck & Allocation Forecast",
    "objectIds": [
      "OBJ-26",
      "OBJ-27",
      "OBJ-55"
    ],
    "roleIds": [
      "DW-10",
      "DW-26"
    ],
    "baselineHumanRelayHours": 104,
    "targetHotlHours": 1.5,
    "greenLaneCoveragePct": 87,
    "primaryHumanBottleneckEliminated": "Regional hospital stockouts triggered by disconnected demand and batch-release calendars",
    "irreducibleHumanGate": "Cross-region reagent rationing escalates to CEO and COO",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-129",
    "vertical": "biopharma_ivd_channel",
    "verticalLabel": "Biopharma & IVD Channel Collaboration",
    "name": "Hospital Lab Reagent Service Contract Renewal Flow",
    "objectIds": [
      "OBJ-22",
      "OBJ-39",
      "OBJ-54"
    ],
    "roleIds": [
      "DW-19",
      "DW-14"
    ],
    "baselineHumanRelayHours": 96,
    "targetHotlHours": 1,
    "greenLaneCoveragePct": 89,
    "primaryHumanBottleneckEliminated": "Silent reagent volume decay unnoticed until competing vendor wins renewal",
    "irreducibleHumanGate": "Strategic hospital retention offers escalate to VP Customer Success",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-130",
    "vertical": "biopharma_ivd_channel",
    "verticalLabel": "Biopharma & IVD Channel Collaboration",
    "name": "Channel Territory Overlap & Rebate Dispute Mediation",
    "objectIds": [
      "OBJ-70",
      "OBJ-72",
      "OBJ-21"
    ],
    "roleIds": [
      "DW-21",
      "DW-18"
    ],
    "baselineHumanRelayHours": 120,
    "targetHotlHours": 2.8,
    "greenLaneCoveragePct": 84,
    "primaryHumanBottleneckEliminated": "Hospital attribution disputes stalling distributor shipments across provinces",
    "irreducibleHumanGate": "Multi-province territory arbitrations remain owned by VP Channel Operations",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-131",
    "vertical": "biopharma_ivd_channel",
    "verticalLabel": "Biopharma & IVD Channel Collaboration",
    "name": "Biopharma Governance Lineage & Audit Readiness Pack",
    "objectIds": [
      "OBJ-57",
      "OBJ-61",
      "OBJ-64",
      "OBJ-69"
    ],
    "roleIds": [
      "DW-25",
      "DW-23"
    ],
    "baselineHumanRelayHours": 160,
    "targetHotlHours": 0.6,
    "greenLaneCoveragePct": 93,
    "primaryHumanBottleneckEliminated": "Multi-week manual audit log compilation across CRM, ERP, and compliance folders",
    "irreducibleHumanGate": "Formal statutory inspection responses remain human officer responsibility",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-132",
    "vertical": "consumer_brand_distribution",
    "verticalLabel": "Consumer Brand & Multi-Tier Distribution",
    "name": "Campaign Creative to Multi-Channel Launch Alignment",
    "objectIds": [
      "OBJ-07",
      "OBJ-67",
      "OBJ-68",
      "OBJ-50"
    ],
    "roleIds": [
      "DW-22",
      "DW-04"
    ],
    "baselineHumanRelayHours": 96,
    "targetHotlHours": 1,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Personal Copilot content deluge clogging brand compliance and channel review queues",
    "irreducibleHumanGate": "Brand-sensitive crisis or flagship positioning assets route to global marketing director",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-133",
    "vertical": "consumer_brand_distribution",
    "verticalLabel": "Consumer Brand & Multi-Tier Distribution",
    "name": "Regional Distributor Sell-In vs Sell-Out Pulse Loop",
    "objectIds": [
      "OBJ-05",
      "OBJ-49",
      "OBJ-51",
      "OBJ-24"
    ],
    "roleIds": [
      "DW-04",
      "DW-21",
      "DW-26"
    ],
    "baselineHumanRelayHours": 132,
    "targetHotlHours": 0.8,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Quarter-end channel stuffing caused by lagging monthly distributor inventory files",
    "irreducibleHumanGate": "Quota resets for overstocked channels require VP Commercial sign-off",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-134",
    "vertical": "consumer_brand_distribution",
    "verticalLabel": "Consumer Brand & Multi-Tier Distribution",
    "name": "Promotional Margin Guard & Channel Price-Floor Check",
    "objectIds": [
      "OBJ-18",
      "OBJ-44",
      "OBJ-52"
    ],
    "roleIds": [
      "DW-09",
      "DW-17",
      "DW-04"
    ],
    "baselineHumanRelayHours": 84,
    "targetHotlHours": 0.9,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Regional trade promotions silently eroding net brand margin across e-commerce and offline",
    "irreducibleHumanGate": "Below-floor trade promo exceptions require VP Commercial approval",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-135",
    "vertical": "consumer_brand_distribution",
    "verticalLabel": "Consumer Brand & Multi-Tier Distribution",
    "name": "Key-Account Retail Trade Spend & Rebate Settlement",
    "objectIds": [
      "OBJ-21",
      "OBJ-42",
      "OBJ-46",
      "OBJ-47"
    ],
    "roleIds": [
      "DW-18",
      "DW-16",
      "DW-17"
    ],
    "baselineHumanRelayHours": 156,
    "targetHotlHours": 1.7,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Manual reconciliation of supermarket display fees and quarterly volume rebates",
    "irreducibleHumanGate": "Retroactive trade-spend adjustments escalate to VP Channel Finance",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-136",
    "vertical": "consumer_brand_distribution",
    "verticalLabel": "Consumer Brand & Multi-Tier Distribution",
    "name": "New Product Launch Readiness Across 500+ Retail Doors",
    "objectIds": [
      "OBJ-66",
      "OBJ-67",
      "OBJ-30",
      "OBJ-71"
    ],
    "roleIds": [
      "DW-21",
      "DW-22",
      "DW-13",
      "DW-23"
    ],
    "baselineHumanRelayHours": 180,
    "targetHotlHours": 3.4,
    "greenLaneCoveragePct": 89,
    "primaryHumanBottleneckEliminated": "Inconsistent new-SKU display setup and missed promotional dates across regions",
    "irreducibleHumanGate": "Key-retailer launch penalty negotiations escalate to VP Channel Operations",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-137",
    "vertical": "consumer_brand_distribution",
    "verticalLabel": "Consumer Brand & Multi-Tier Distribution",
    "name": "Seasonal Packaging & Co-Packer Shortage Mitigation",
    "objectIds": [
      "OBJ-25",
      "OBJ-26",
      "OBJ-27",
      "OBJ-55"
    ],
    "roleIds": [
      "DW-12",
      "DW-10",
      "DW-26"
    ],
    "baselineHumanRelayHours": 78,
    "targetHotlHours": 1.3,
    "greenLaneCoveragePct": 87,
    "primaryHumanBottleneckEliminated": "Holiday gift-box runs delayed by late discovery of carton or label shortages",
    "irreducibleHumanGate": "Urgent air-freight expedites above cap escalate to VP Supply Chain",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-138",
    "vertical": "consumer_brand_distribution",
    "verticalLabel": "Consumer Brand & Multi-Tier Distribution",
    "name": "Field Merchandiser Daily Territory Route & Action Brief",
    "objectIds": [
      "OBJ-50",
      "OBJ-51",
      "OBJ-53"
    ],
    "roleIds": [
      "DW-04",
      "DW-05"
    ],
    "baselineHumanRelayHours": 48,
    "targetHotlHours": 0.4,
    "greenLaneCoveragePct": 92,
    "primaryHumanBottleneckEliminated": "Field reps visiting healthy doors while out-of-stock flagship stores go unnoticed",
    "irreducibleHumanGate": "Key-retailer executive buyer interventions stay with territory sales VP",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-139",
    "vertical": "consumer_brand_distribution",
    "verticalLabel": "Consumer Brand & Multi-Tier Distribution",
    "name": "Omnichannel Consumer Care to Batch Quality Signal",
    "objectIds": [
      "OBJ-03",
      "OBJ-35",
      "OBJ-38",
      "OBJ-40"
    ],
    "roleIds": [
      "DW-01",
      "DW-15",
      "DW-14"
    ],
    "baselineHumanRelayHours": 88,
    "targetHotlHours": 1.1,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Early consumer packaging defects trapped in call-center logs until returns surge",
    "irreducibleHumanGate": "Consumer safety recalls escalate immediately to VP Engineering and executive team",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-140",
    "vertical": "consumer_brand_distribution",
    "verticalLabel": "Consumer Brand & Multi-Tier Distribution",
    "name": "Multi-Tier Distributor Credit & Seasonal Headroom Check",
    "objectIds": [
      "OBJ-05",
      "OBJ-17",
      "OBJ-41",
      "OBJ-43"
    ],
    "roleIds": [
      "DW-16",
      "DW-09"
    ],
    "baselineHumanRelayHours": 64,
    "targetHotlHours": 0.7,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Peak shopping-festival orders stalling in manual finance credit approval queues",
    "irreducibleHumanGate": "Overdue distressed distributor credit overrides require corporate credit controller",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-141",
    "vertical": "consumer_brand_distribution",
    "verticalLabel": "Consumer Brand & Multi-Tier Distribution",
    "name": "Regional Channel Price-Conflict Dispute Resolution",
    "objectIds": [
      "OBJ-05",
      "OBJ-70",
      "OBJ-72"
    ],
    "roleIds": [
      "DW-21",
      "DW-18"
    ],
    "baselineHumanRelayHours": 112,
    "targetHotlHours": 2.4,
    "greenLaneCoveragePct": 84,
    "primaryHumanBottleneckEliminated": "Unauthorized cross-region discounting festering in regional sales group chats",
    "irreducibleHumanGate": "Distributor penalty enforcement or termination stays with VP Channel Operations",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-142",
    "vertical": "consumer_brand_distribution",
    "verticalLabel": "Consumer Brand & Multi-Tier Distribution",
    "name": "Brand Marketing Budget Reallocation Within Guardrails",
    "objectIds": [
      "OBJ-07",
      "OBJ-45",
      "OBJ-56"
    ],
    "roleIds": [
      "DW-17",
      "DW-04",
      "DW-26"
    ],
    "baselineHumanRelayHours": 72,
    "targetHotlHours": 0.8,
    "greenLaneCoveragePct": 89,
    "primaryHumanBottleneckEliminated": "Slow FP&A sign-offs preventing shift of ad spend from low-ROI to high-ROI channels",
    "irreducibleHumanGate": "Budget ceiling expansions above quarterly forecast require CEO approval",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-143",
    "vertical": "consumer_brand_distribution",
    "verticalLabel": "Consumer Brand & Multi-Tier Distribution",
    "name": "Retail Partner Onboarding & EDI/DMS Activation Flow",
    "objectIds": [
      "OBJ-65",
      "OBJ-41",
      "OBJ-68"
    ],
    "roleIds": [
      "DW-21",
      "DW-16",
      "DW-22"
    ],
    "baselineHumanRelayHours": 210,
    "targetHotlHours": 5.5,
    "greenLaneCoveragePct": 88,
    "primaryHumanBottleneckEliminated": "Weeks of manual master-data setup across ERP, DMS, and marketplace catalogs",
    "irreducibleHumanGate": "Non-standard exclusivity contracts escalate to VP Channel Operations",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-144",
    "vertical": "consumer_brand_distribution",
    "verticalLabel": "Consumer Brand & Multi-Tier Distribution",
    "name": "Regional Brand Manager Turnover Continuity Pack",
    "objectIds": [
      "OBJ-04",
      "OBJ-08",
      "OBJ-62"
    ],
    "roleIds": [
      "DW-24",
      "DW-05"
    ],
    "baselineHumanRelayHours": 144,
    "targetHotlHours": 1.3,
    "greenLaneCoveragePct": 92,
    "primaryHumanBottleneckEliminated": "Key retail buyer preferences and promo commitments lost during manager rotations",
    "irreducibleHumanGate": "Strategic retailer executive introductions remain human-owned",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-145",
    "vertical": "consumer_brand_distribution",
    "verticalLabel": "Consumer Brand & Multi-Tier Distribution",
    "name": "Food/Cosmetic Label Compliance & Expiry Watchdog",
    "objectIds": [
      "OBJ-67",
      "OBJ-69",
      "OBJ-23"
    ],
    "roleIds": [
      "DW-23",
      "DW-22"
    ],
    "baselineHumanRelayHours": 140,
    "targetHotlHours": 1.6,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Shipment holds triggered by outdated ingredient or cosmetic registration filings",
    "irreducibleHumanGate": "Regulatory authority queries escalate to VP Regulatory Compliance",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-146",
    "vertical": "consumer_brand_distribution",
    "verticalLabel": "Consumer Brand & Multi-Tier Distribution",
    "name": "Brand Executive Velocity & Manager Approval Audit",
    "objectIds": [
      "OBJ-49",
      "OBJ-56",
      "OBJ-63",
      "OBJ-58"
    ],
    "roleIds": [
      "DW-26",
      "DW-25"
    ],
    "baselineHumanRelayHours": 108,
    "targetHotlHours": 0.5,
    "greenLaneCoveragePct": 93,
    "primaryHumanBottleneckEliminated": "Executive staff manually aggregating regional channel KPIs and OA bottlenecks",
    "irreducibleHumanGate": "Adjusting corporate autonomy caps stays under COO governance",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-147",
    "vertical": "wealth_advisory_services",
    "verticalLabel": "Wealth Advisory & Regulated Client Ops",
    "name": "Client Intake to Living Preference & Suitability Graph",
    "objectIds": [
      "OBJ-01",
      "OBJ-04",
      "OBJ-08"
    ],
    "roleIds": [
      "DW-01",
      "DW-24",
      "DW-05"
    ],
    "baselineHumanRelayHours": 48,
    "targetHotlHours": 0.5,
    "greenLaneCoveragePct": 89,
    "primaryHumanBottleneckEliminated": "Relationship managers spending evenings re-typing client discovery notes into three systems",
    "irreducibleHumanGate": "Private-client relationship trust and bespoke estate mandates remain human-led",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-148",
    "vertical": "wealth_advisory_services",
    "verticalLabel": "Wealth Advisory & Regulated Client Ops",
    "name": "Regulated Client Proposal & Fee Schedule Fast Lane",
    "objectIds": [
      "OBJ-12",
      "OBJ-18",
      "OBJ-20",
      "OBJ-64"
    ],
    "roleIds": [
      "DW-09",
      "DW-25"
    ],
    "baselineHumanRelayHours": 92,
    "targetHotlHours": 1.6,
    "greenLaneCoveragePct": 84,
    "primaryHumanBottleneckEliminated": "Routine standard-fee mandates waiting days in serial middle-office approval queues",
    "irreducibleHumanGate": "Custom fee waivers above delegated corridor escalate to VP Commercial",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-149",
    "vertical": "wealth_advisory_services",
    "verticalLabel": "Wealth Advisory & Regulated Client Ops",
    "name": "Mandate Contract Redline & Suitability Clause Triage",
    "objectIds": [
      "OBJ-19",
      "OBJ-20",
      "OBJ-61"
    ],
    "roleIds": [
      "DW-11",
      "DW-25"
    ],
    "baselineHumanRelayHours": 116,
    "targetHotlHours": 2.8,
    "greenLaneCoveragePct": 81,
    "primaryHumanBottleneckEliminated": "Compliance counsel bottlenecked reviewing standard custodial notice wording",
    "irreducibleHumanGate": "Novel fiduciary liability clauses always escalate to general legal counsel",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-150",
    "vertical": "wealth_advisory_services",
    "verticalLabel": "Wealth Advisory & Regulated Client Ops",
    "name": "Advisor Licensing & Continuing Education Compliance Gate",
    "objectIds": [
      "OBJ-69",
      "OBJ-71",
      "OBJ-59"
    ],
    "roleIds": [
      "DW-23",
      "DW-24",
      "DW-25"
    ],
    "baselineHumanRelayHours": 144,
    "targetHotlHours": 0.9,
    "greenLaneCoveragePct": 93,
    "primaryHumanBottleneckEliminated": "Manual compliance audits catching lapsed advisor certifications after client meetings",
    "irreducibleHumanGate": "Formal regulatory filings stay owned by VP Regulatory Compliance",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-151",
    "vertical": "wealth_advisory_services",
    "verticalLabel": "Wealth Advisory & Regulated Client Ops",
    "name": "Relationship Manager Departure Zero-Amnesia Client Pack",
    "objectIds": [
      "OBJ-04",
      "OBJ-08",
      "OBJ-54",
      "OBJ-62"
    ],
    "roleIds": [
      "DW-24",
      "DW-19"
    ],
    "baselineHumanRelayHours": 180,
    "targetHotlHours": 1.6,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Client outflows triggered when departing advisors take unstructured context with them",
    "irreducibleHumanGate": "Warm executive handover introductions to flagship families remain human-led",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-152",
    "vertical": "wealth_advisory_services",
    "verticalLabel": "Wealth Advisory & Regulated Client Ops",
    "name": "Advisory Fee Billing Reconciliation & Tax Voucher Flow",
    "objectIds": [
      "OBJ-42",
      "OBJ-47",
      "OBJ-48"
    ],
    "roleIds": [
      "DW-16",
      "DW-18",
      "DW-17"
    ],
    "baselineHumanRelayHours": 120,
    "targetHotlHours": 1,
    "greenLaneCoveragePct": 91,
    "primaryHumanBottleneckEliminated": "Operations teams manually reconciling quarterly AUM fee debits and advisor payouts",
    "irreducibleHumanGate": "Cross-jurisdiction tax nexus questions escalate to CFO",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-153",
    "vertical": "wealth_advisory_services",
    "verticalLabel": "Wealth Advisory & Regulated Client Ops",
    "name": "Client Outflow & Engagement Drop Early-Warning Brief",
    "objectIds": [
      "OBJ-04",
      "OBJ-53",
      "OBJ-54"
    ],
    "roleIds": [
      "DW-19",
      "DW-05"
    ],
    "baselineHumanRelayHours": 136,
    "targetHotlHours": 0.7,
    "greenLaneCoveragePct": 89,
    "primaryHumanBottleneckEliminated": "Quiet client attrition discovered only when transfer-out instructions hit custody",
    "irreducibleHumanGate": "High-net-worth retention conversations stay exclusively human-led",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-154",
    "vertical": "wealth_advisory_services",
    "verticalLabel": "Wealth Advisory & Regulated Client Ops",
    "name": "Scoped Regional Branch AUM & Conversion Diagnosis",
    "objectIds": [
      "OBJ-49",
      "OBJ-50",
      "OBJ-52",
      "OBJ-59"
    ],
    "roleIds": [
      "DW-04",
      "DW-25"
    ],
    "baselineHumanRelayHours": 128,
    "targetHotlHours": 0.6,
    "greenLaneCoveragePct": 93,
    "primaryHumanBottleneckEliminated": "Branch heads waiting weekly for HQ analytics while maintaining strict client data walls",
    "irreducibleHumanGate": "Cross-branch visibility overrides require COO approval",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-155",
    "vertical": "wealth_advisory_services",
    "verticalLabel": "Wealth Advisory & Regulated Client Ops",
    "name": "High-Priority Client Complaint & Remediation Dossier",
    "objectIds": [
      "OBJ-03",
      "OBJ-40",
      "OBJ-61",
      "OBJ-64"
    ],
    "roleIds": [
      "DW-15",
      "DW-25"
    ],
    "baselineHumanRelayHours": 84,
    "targetHotlHours": 1.4,
    "greenLaneCoveragePct": 80,
    "primaryHumanBottleneckEliminated": "Compliance officers spending days pulling fragmented emails and chat logs per inquiry",
    "irreducibleHumanGate": "All high-emotion client escalations and regulatory complaints require human directors",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-156",
    "vertical": "wealth_advisory_services",
    "verticalLabel": "Wealth Advisory & Regulated Client Ops",
    "name": "Client Marketing & Research Note Compliance Clearance",
    "objectIds": [
      "OBJ-07",
      "OBJ-67",
      "OBJ-69"
    ],
    "roleIds": [
      "DW-22",
      "DW-23"
    ],
    "baselineHumanRelayHours": 96,
    "targetHotlHours": 1.1,
    "greenLaneCoveragePct": 87,
    "primaryHumanBottleneckEliminated": "Standardized market-update templates stalled for days in compliance review",
    "irreducibleHumanGate": "Non-templated investment claim copy always routes to compliance officers",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-157",
    "vertical": "wealth_advisory_services",
    "verticalLabel": "Wealth Advisory & Regulated Client Ops",
    "name": "Annual Advisory Mandate Renewal & Periodic KYC Refresh",
    "objectIds": [
      "OBJ-22",
      "OBJ-04",
      "OBJ-69"
    ],
    "roleIds": [
      "DW-19",
      "DW-23"
    ],
    "baselineHumanRelayHours": 108,
    "targetHotlHours": 1.2,
    "greenLaneCoveragePct": 90,
    "primaryHumanBottleneckEliminated": "Advisors chasing routine annual KYC document refreshes manually via email",
    "irreducibleHumanGate": "Unresolved AML or beneficial-ownership flags escalate to VP Regulatory Compliance",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-158",
    "vertical": "wealth_advisory_services",
    "verticalLabel": "Wealth Advisory & Regulated Client Ops",
    "name": "Institutional RFPs & Due-Diligence Questionnaire Pack",
    "objectIds": [
      "OBJ-06",
      "OBJ-14",
      "OBJ-61"
    ],
    "roleIds": [
      "DW-20",
      "DW-05",
      "DW-25"
    ],
    "baselineHumanRelayHours": 144,
    "targetHotlHours": 3,
    "greenLaneCoveragePct": 84,
    "primaryHumanBottleneckEliminated": "Analysts manually pasting historical performance and governance tables into DDQs",
    "irreducibleHumanGate": "Custom fiduciary attestations require general legal counsel sign-off",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-159",
    "vertical": "wealth_advisory_services",
    "verticalLabel": "Wealth Advisory & Regulated Client Ops",
    "name": "Third-Party Product Partner Onboarding & Review",
    "objectIds": [
      "OBJ-65",
      "OBJ-70",
      "OBJ-41"
    ],
    "roleIds": [
      "DW-21",
      "DW-16",
      "DW-26"
    ],
    "baselineHumanRelayHours": 192,
    "targetHotlHours": 5,
    "greenLaneCoveragePct": 86,
    "primaryHumanBottleneckEliminated": "Due-diligence checklists scattered across risk, legal, and product committees",
    "irreducibleHumanGate": "Product committee approval of novel investment strategies stays human-owned",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-160",
    "vertical": "wealth_advisory_services",
    "verticalLabel": "Wealth Advisory & Regulated Client Ops",
    "name": "Pre-Write Ledger Rollback & Tamper-Evident Audit Trail",
    "objectIds": [
      "OBJ-57",
      "OBJ-58",
      "OBJ-60",
      "OBJ-61"
    ],
    "roleIds": [
      "DW-25"
    ],
    "baselineHumanRelayHours": 80,
    "targetHotlHours": 0.2,
    "greenLaneCoveragePct": 94,
    "primaryHumanBottleneckEliminated": "Manual four-eyes review on routine non-monetary CRM/KYC profile updates",
    "irreducibleHumanGate": "Irreversible financial disbursements always enforce dual human control",
    "sourceType": "synthetic_reference_template"
  },
  {
    "id": "TPL-161",
    "vertical": "wealth_advisory_services",
    "verticalLabel": "Wealth Advisory & Regulated Client Ops",
    "name": "Advisory Practice Executive Velocity & Span Scorecard",
    "objectIds": [
      "OBJ-44",
      "OBJ-56",
      "OBJ-63",
      "OBJ-64"
    ],
    "roleIds": [
      "DW-26",
      "DW-25",
      "DW-17"
    ],
    "baselineHumanRelayHours": 112,
    "targetHotlHours": 0.5,
    "greenLaneCoveragePct": 93,
    "primaryHumanBottleneckEliminated": "Practice leaders spending Fridays compiling branch compliance and turnaround reports",
    "irreducibleHumanGate": "Executive committee governance charter changes remain strictly human-owned",
    "sourceType": "synthetic_reference_template"
  }
];
