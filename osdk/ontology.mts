import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCultivationLicensePlan = defineObject({
  apiName: "CultivationLicensePlan",
  displayName: "Cultivation License Plan",
  pluralDisplayName: "Cultivation License Plans",
  description: "A member-principal-gated low-THC cultivation-revival plan filed under the 2023 reform, tracked through a state machine from draft to approved.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planState: str(),
    thcCeilingPercent: dbl(),
    cultivationAreaHectares: dbl(),
    filingDate: ts(),
    charterGatePassed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFiberProvenance = defineObject({
  apiName: "FiberProvenance",
  displayName: "Fiber Provenance Chain",
  pluralDisplayName: "Fiber Provenance Chains",
  description: "A verifiable provenance chain for industrial hemp fiber, tracking origin through processing to final artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originPrefecture: str(),
    processingStage: str(),
    chainVerified: bool(),
    verificationDigest: str(),
    lastVerifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHempCultivar = defineObject({
  apiName: "HempCultivar",
  displayName: "Hemp Cultivar",
  pluralDisplayName: "Hemp Cultivars",
  description: "A registered hemp cultivar with heritage significance, low-THC classification, and cultivation suitability metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cultivarName: str(),
    heritageSignificance: str(),
    thcCeilingPercent: dbl(),
    fiberYieldTonsPerHectare: dbl(),
    registrationDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHeritageRecord = defineObject({
  apiName: "HeritageRecord",
  displayName: "Heritage Record",
  pluralDisplayName: "Heritage Records",
  description: "An ingested record of Japan's ritual and industrial hemp heritage, bridging historical documentation with current cultivation knowledge.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceArchive: str(),
    historicalPeriod: str(),
    ingestionDate: ts(),
    ingestionStatus: str(),
    crossReferenceCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRitualArtifact = defineObject({
  apiName: "RitualArtifact",
  displayName: "Ritual Artifact",
  pluralDisplayName: "Ritual Artifacts",
  description: "A cataloged ritual artifact made from hemp fiber, such as a nusa purification wand or ceremonial rope, with provenance and heritage linkage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactType: str(),
    ritualFunction: str(),
    catalogDate: ts(),
    materialSource: str(),
    preservationStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRiteSupplyChain = defineObject({
  apiName: "RiteSupplyChain",
  displayName: "Rite Supply Chain",
  pluralDisplayName: "Rite Supply Chains",
  description: "A supply pathway for ritual hemp materials, connecting cultivar through processing to artifact production under charter-clean governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pathwayState: str(),
    supplyVolumeGrams: dbl(),
    approvalGatePassed: bool(),
    initiationDate: ts(),
    expectedFulfillmentDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCultivatesCultivar = defineLink({
  apiName: "cultivatesCultivar",
  one: {
    object: objCultivationLicensePlan,
    metadata: {
      apiName: "cultivars",
      displayName: "cultivars",
      pluralDisplayName: "cultivars",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHempCultivar,
    metadata: {
      apiName: "licensePlans",
      displayName: "licensePlans",
      pluralDisplayName: "licensePlans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTracesFiberProvenance = defineLink({
  apiName: "tracesFiberProvenance",
  one: {
    object: objRitualArtifact,
    metadata: {
      apiName: "provenanceChains",
      displayName: "provenanceChains",
      pluralDisplayName: "provenanceChains",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFiberProvenance,
    metadata: {
      apiName: "artifacts",
      displayName: "artifacts",
      pluralDisplayName: "artifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDocumentsHeritage = defineLink({
  apiName: "documentsHeritage",
  one: {
    object: objHeritageRecord,
    metadata: {
      apiName: "documentedCultivars",
      displayName: "documentedCultivars",
      pluralDisplayName: "documentedCultivars",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHempCultivar,
    metadata: {
      apiName: "heritageRecords",
      displayName: "heritageRecords",
      pluralDisplayName: "heritageRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFeedsRiteSupply = defineLink({
  apiName: "feedsRiteSupply",
  one: {
    object: objHempCultivar,
    metadata: {
      apiName: "supplyPathways",
      displayName: "supplyPathways",
      pluralDisplayName: "supplyPathways",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRiteSupplyChain,
    metadata: {
      apiName: "sourceCultivars",
      displayName: "sourceCultivars",
      pluralDisplayName: "sourceCultivars",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFulfillsRiteSupply = defineLink({
  apiName: "fulfillsRiteSupply",
  one: {
    object: objRiteSupplyChain,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRitualArtifact,
    metadata: {
      apiName: "supplyPathways",
      displayName: "supplyPathways",
      pluralDisplayName: "supplyPathways",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "nusaRitualHempHeritageToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "nusaRitualHempHeritageGovernedRecords",
      displayName: "nusaRitualHempHeritageGovernedRecords",
      pluralDisplayName: "nusaRitualHempHeritageGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultivationLicensePlan,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "nusaRitualHempHeritageToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "nusaRitualHempHeritageDomainItems",
      displayName: "nusaRitualHempHeritageDomainItems",
      pluralDisplayName: "nusaRitualHempHeritageDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultivationLicensePlan,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAdvanceLicensePlanState = defineCreateObjectAction({
  objectType: objCultivationLicensePlan,
  apiName: "advance-license-plan-state",
  displayName: "Advance License Plan State",
  description: "Transitions a cultivation license plan to the next state in its state machine, enforcing charter gate checks and member-principal authorization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planState: reqStr(),
    thcCeilingPercent: reqDbl(),
    cultivationAreaHectares: reqDbl(),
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
  description: "Approves a rite supply pathway after verifying charter-clean compliance, egress posture, and cultivation license plan alignment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pathwayState: reqStr(),
    supplyVolumeGrams: reqDbl(),
    approvalGatePassed: reqBool(),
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
  description: "Registers a new ritual artifact into the ontology with material source, heritage linkage, and preservation classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactType: reqStr(),
    ritualFunction: reqStr(),
    catalogDate: reqTs(),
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
  description: "Ingests a new heritage record from an external archive source, validating historical period classification and cross-reference integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceArchive: reqStr(),
    historicalPeriod: reqStr(),
    ingestionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterHeritageCultivar = defineCreateObjectAction({
  objectType: objHempCultivar,
  apiName: "register-heritage-cultivar",
  displayName: "Register Heritage Cultivar",
  description: "Registers a new hemp cultivar with heritage significance classification, THC ceiling, and fiber yield metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cultivarName: reqStr(),
    heritageSignificance: reqStr(),
    thcCeilingPercent: reqDbl(),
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
  description: "Executes cryptographic verification of the full fiber provenance chain, updating the verification digest and chain status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originPrefecture: reqStr(),
    processingStage: reqStr(),
    chainVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
