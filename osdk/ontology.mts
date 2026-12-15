import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-nusa under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHempCultivar = defineObject({
  apiName: "HempCultivar",
  displayName: "Hemp Cultivar",
  pluralDisplayName: "Hemp Cultivars",
  description: "A registered hemp cultivar with low-THC classification, heritage lineage, and cultivation suitability metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cultivarName: str(),
    thcContentPercent: dbl(),
    heritageLineage: str(),
    cultivationSuitability: str(),
    registrationDate: ts(),
    isHeritageStrain: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHeritageRecord = defineObject({
  apiName: "HeritageRecord",
  displayName: "Heritage Record",
  pluralDisplayName: "Heritage Records",
  description: "A datafied record of Japan's ritual and industrial hemp heritage, including historical usage, cultural significance, and archival references.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    historicalPeriod: str(),
    culturalSignificance: str(),
    archiveReference: str(),
    ingestionTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRitualArtifact = defineObject({
  apiName: "RitualArtifact",
  displayName: "Ritual Artifact",
  pluralDisplayName: "Ritual Artifacts",
  description: "A hemp-derived ritual artifact such as the ōnusa purification wand, with provenance, ritual function, and ceremonial context metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    ritualFunction: str(),
    materialProvenance: str(),
    ceremonialContext: str(),
    creationDate: ts(),
    isCeremoniallyActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultivationLicensePlan = defineObject({
  apiName: "CultivationLicensePlan",
  displayName: "Cultivation License Plan",
  pluralDisplayName: "Cultivation License Plans",
  description: "A state-machine-gated plan for low-THC cultivation revival, tracking license tier, charter compliance, and member-principal filing status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseTier: str(),
    charterComplianceStatus: str(),
    filingStatus: str(),
    stateMachineState: str(),
    planStartDate: ts(),
    isCharterClean: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFiberProvenance = defineObject({
  apiName: "FiberProvenance",
  displayName: "Fiber Provenance",
  pluralDisplayName: "Fiber Provenances",
  description: "A provenance chain record for industrial hemp fiber, tracking cultivation source, processing steps, and supply chain integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fiberGrade: str(),
    cultivationSource: str(),
    processingSteps: str(),
    supplyChainIntegrityScore: dbl(),
    provenanceTimestamp: ts(),
    isChainVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiteSupplyChain = defineObject({
  apiName: "RiteSupplyChain",
  displayName: "Rite Supply Chain",
  pluralDisplayName: "Rite Supply Chains",
  description: "A supply chain record for ritual hemp materials, connecting heritage records, ritual artifacts, and fiber provenance through ceremonial supply pathways.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplyPathwayName: str(),
    ritualCalendarEvent: str(),
    supplyVolume: int(),
    lastSupplyDate: ts(),
    isCeremoniallyApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCultivarHeritageLink = defineLink({
  apiName: "cultivarHeritageLink",
  one: {
    object: objHempCultivar,
    metadata: {
      apiName: "heritageRecords",
      displayName: "heritageRecords",
      pluralDisplayName: "heritageRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHeritageRecord,
    metadata: {
      apiName: "cultivars",
      displayName: "cultivars",
      pluralDisplayName: "cultivars",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHeritageRitualArtifactLink = defineLink({
  apiName: "heritageRitualArtifactLink",
  one: {
    object: objHeritageRecord,
    metadata: {
      apiName: "ritualArtifacts",
      displayName: "ritualArtifacts",
      pluralDisplayName: "ritualArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRitualArtifact,
    metadata: {
      apiName: "heritageRecords",
      displayName: "heritageRecords",
      pluralDisplayName: "heritageRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCultivarLicensePlanLink = defineLink({
  apiName: "cultivarLicensePlanLink",
  one: {
    object: objHempCultivar,
    metadata: {
      apiName: "licensePlans",
      displayName: "licensePlans",
      pluralDisplayName: "licensePlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultivationLicensePlan,
    metadata: {
      apiName: "cultivars",
      displayName: "cultivars",
      pluralDisplayName: "cultivars",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFiberProvenanceRiteSupplyLink = defineLink({
  apiName: "fiberProvenanceRiteSupplyLink",
  one: {
    object: objFiberProvenance,
    metadata: {
      apiName: "riteSupplyChains",
      displayName: "riteSupplyChains",
      pluralDisplayName: "riteSupplyChains",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiteSupplyChain,
    metadata: {
      apiName: "fiberProvenances",
      displayName: "fiberProvenances",
      pluralDisplayName: "fiberProvenances",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRitualArtifactRiteSupplyLink = defineLink({
  apiName: "ritualArtifactRiteSupplyLink",
  one: {
    object: objRitualArtifact,
    metadata: {
      apiName: "riteSupplyChains",
      displayName: "riteSupplyChains",
      pluralDisplayName: "riteSupplyChains",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiteSupplyChain,
    metadata: {
      apiName: "ritualArtifacts",
      displayName: "ritualArtifacts",
      pluralDisplayName: "ritualArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterHeritageCultivar = defineCreateObjectAction({
  objectType: objHempCultivar,
  apiName: "register-heritage-cultivar",
  displayName: "Register Heritage Cultivar",
  description: "Registers a new hemp cultivar with low-THC classification and heritage lineage metadata, gated by charter compliance checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cultivarName: reqStr(),
    thcContentPercent: reqDbl(),
    heritageLineage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestHeritageRecord = defineCreateObjectAction({
  objectType: objHeritageRecord,
  apiName: "ingest-heritage-record",
  displayName: "Ingest Heritage Record",
  description: "Ingests a new heritage record from archival sources, triggering verification workflow and linking to associated cultivars.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    historicalPeriod: reqStr(),
    culturalSignificance: reqStr(),
    archiveReference: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCatalogRitualArtifact = defineCreateObjectAction({
  objectType: objRitualArtifact,
  apiName: "catalog-ritual-artifact",
  displayName: "Catalog Ritual Artifact",
  description: "Creates a new ritual artifact catalog entry with provenance, ceremonial context, and heritage record linkage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    ritualFunction: reqStr(),
    materialProvenance: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceLicensePlanState = defineCreateObjectAction({
  objectType: objCultivationLicensePlan,
  apiName: "advance-license-plan-state",
  displayName: "Advance License Plan State",
  description: "Transitions the cultivation license plan state machine to the next state, enforcing charter gates and signature requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenseTier: reqStr(),
    charterComplianceStatus: reqStr(),
    filingStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyFiberProvenanceChain = defineCreateObjectAction({
  objectType: objFiberProvenance,
  apiName: "verify-fiber-provenance-chain",
  displayName: "Verify Fiber Provenance Chain",
  description: "Initiates verification of the full fiber provenance chain, updating integrity score and chain verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fiberGrade: reqStr(),
    cultivationSource: reqStr(),
    processingSteps: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveRiteSupplyPathway = defineCreateObjectAction({
  objectType: objRiteSupplyChain,
  apiName: "approve-rite-supply-pathway",
  displayName: "Approve Rite Supply Pathway",
  description: "Approves a ceremonial supply pathway for use, validating charter compliance and linking to approved ritual artifacts and fiber provenances.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplyPathwayName: reqStr(),
    ritualCalendarEvent: reqStr(),
    supplyVolume: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
