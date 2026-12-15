export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-pol" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.polandmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Pol" as const;
export const ONTOLOGY_DISPLAY_NAME = "Poland Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Poland's public-sector market-entry compliance, statute governance, and regional-culture catalog as defined by the cloud-itonami-iso3166-pol blueprint." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/poland-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryProcedure": "entityId",
  "StatuteProvision": "entityId",
  "RegionalCultureItem": "entityId",
  "ComplianceGovernor": "entityId",
  "MarketEntryPhase": "entityId",
  "RegistryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "advance-market-entry-phase": {
    "objectType": "MarketEntryProcedure",
    "primaryKey": "entityId"
  },
  "verify-nip-tax-number": {
    "objectType": "RegistryEntry",
    "primaryKey": "entityId"
  },
  "record-audit-ledger-entry": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  },
  "register-culture-catalog-item": {
    "objectType": "RegionalCultureItem",
    "primaryKey": "entityId"
  },
  "deactivate-compliance-governor": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
