export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-cog" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.cogmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Cog" as const;
export const ONTOLOGY_DISPLAY_NAME = "Congo Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Republic of the Congo public-sector market-entry and procurement compliance, covering RCCM/NIU evidence, ARMP exclusion screening, statutory ceiling validation, and append-only a" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cog-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FilingProposal": "entityId",
  "EvidenceDocument": "entityId",
  "ProcurementTender": "entityId",
  "AuditLedgerEntry": "entityId",
  "JurisdictionAssessment": "entityId",
  "ComplianceGovernorCheck": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-filing-proposal": {
    "objectType": "FilingProposal",
    "primaryKey": "entityId"
  },
  "validate-statutory-ceiling": {
    "objectType": "ProcurementTender",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "perform-jurisdiction-assessment": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "entityId"
  },
  "confirm-evidence-on-file": {
    "objectType": "EvidenceDocument",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
