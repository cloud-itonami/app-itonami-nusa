export const REPO_FULL_NAME = "cloud-itonami/app-itonami-nusa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-nusa-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nusaritualhempheritage" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNusa" as const;
export const ONTOLOGY_DISPLAY_NAME = "Nusa Ritual Hemp Heritage Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ritual and industrial hemp heritage datafied by the nusa Tier-B actor, covering cultivar provenance, heritage records, ritual artifacts, cultivation license plans, fiber provenance, and r" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/nusa-ritual-hemp-heritage-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HempCultivar": "entityId",
  "HeritageRecord": "entityId",
  "RitualArtifact": "entityId",
  "CultivationLicensePlan": "entityId",
  "FiberProvenance": "entityId",
  "RiteSupplyChain": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-heritage-cultivar": {
    "objectType": "HempCultivar",
    "primaryKey": "entityId"
  },
  "ingest-heritage-record": {
    "objectType": "HeritageRecord",
    "primaryKey": "entityId"
  },
  "catalog-ritual-artifact": {
    "objectType": "RitualArtifact",
    "primaryKey": "entityId"
  },
  "advance-license-plan-state": {
    "objectType": "CultivationLicensePlan",
    "primaryKey": "entityId"
  },
  "verify-fiber-provenance-chain": {
    "objectType": "FiberProvenance",
    "primaryKey": "entityId"
  },
  "approve-rite-supply-pathway": {
    "objectType": "RiteSupplyChain",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
