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

export const objIsbnRecord = defineObject({
  apiName: "IsbnRecord",
  displayName: "ISBN Record",
  pluralDisplayName: "ISBN Records",
  description: "A bibliographic ISBN entry subject to checksum validation and judgment dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isbnCode: str(),
    registeredAt: ts(),
    checksumValid: bool(),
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

export const objAiueosJudgment = defineObject({
  apiName: "AiueosJudgment",
  displayName: "AIUEOS Judgment",
  pluralDisplayName: "AIUEOS Judgments",
  description: "A WASM-executed judgment artifact that validates or transforms an ISBN record through the aiueos pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    judgmentDigest: str(),
    finalizedAt: ts(),
    confidenceScore: dbl(),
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

export const objWasmArtifact = defineObject({
  apiName: "WasmArtifact",
  displayName: "WASM Artifact",
  pluralDisplayName: "WASM Artifacts",
  description: "A compiled WebAssembly module used for ISBN judgment execution, with provenance and publication metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactDigest: str(),
    publicationDigest: str(),
    compiledAt: ts(),
    moduleSizeBytes: int(),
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

export const objKotobaRegistry = defineObject({
  apiName: "KotobaRegistry",
  displayName: "Kotoba Registry",
  pluralDisplayName: "Kotoba Registrys",
  description: "A registry of Kotoba S-form rules and concepts governing ISBN judgment logic.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleDigest: str(),
    registeredAt: ts(),
    ruleCount: int(),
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

export const objXrpcEndpoint = defineObject({
  apiName: "XrpcEndpoint",
  displayName: "XRPC Endpoint",
  pluralDisplayName: "XRPC Endpoints",
  description: "An XRPC endpoint definition used for AT Protocol communication with the ISBN judgment service.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointNsid: str(),
    activatedAt: ts(),
    requestCount: int(),
    latencyMs: dbl(),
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

export const objPublicationRecord = defineObject({
  apiName: "PublicationRecord",
  displayName: "Publication Record",
  pluralDisplayName: "Publication Records",
  description: "A bibliographic publication record linked to ISBN entries and judgment outcomes.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    publicationDigest: str(),
    publishedAt: ts(),
    editionCount: int(),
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

export const linkIsbnRecordHasJudgment = defineLink({
  apiName: "isbnRecordHasJudgment",
  one: {
    object: objIsbnRecord,
    metadata: {
      apiName: "judgments",
      displayName: "judgments",
      pluralDisplayName: "judgments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosJudgment,
    metadata: {
      apiName: "isbnRecord",
      displayName: "isbnRecord",
      pluralDisplayName: "isbnRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJudgmentExecutedByWasm = defineLink({
  apiName: "judgmentExecutedByWasm",
  one: {
    object: objAiueosJudgment,
    metadata: {
      apiName: "wasmArtifacts",
      displayName: "wasmArtifacts",
      pluralDisplayName: "wasmArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmArtifact,
    metadata: {
      apiName: "judgment",
      displayName: "judgment",
      pluralDisplayName: "judgment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWasmArtifactGovernedByKotoba = defineLink({
  apiName: "wasmArtifactGovernedByKotoba",
  one: {
    object: objWasmArtifact,
    metadata: {
      apiName: "kotobaRegistries",
      displayName: "kotobaRegistries",
      pluralDisplayName: "kotobaRegistries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaRegistry,
    metadata: {
      apiName: "wasmArtifact",
      displayName: "wasmArtifact",
      pluralDisplayName: "wasmArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkXrpcEndpointServesJudgment = defineLink({
  apiName: "xrpcEndpointServesJudgment",
  one: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "judgments",
      displayName: "judgments",
      pluralDisplayName: "judgments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosJudgment,
    metadata: {
      apiName: "xrpcEndpoint",
      displayName: "xrpcEndpoint",
      pluralDisplayName: "xrpcEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublicationRecordHasIsbn = defineLink({
  apiName: "publicationRecordHasIsbn",
  one: {
    object: objPublicationRecord,
    metadata: {
      apiName: "isbnRecords",
      displayName: "isbnRecords",
      pluralDisplayName: "isbnRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIsbnRecord,
    metadata: {
      apiName: "publicationRecord",
      displayName: "publicationRecord",
      pluralDisplayName: "publicationRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "networkAwaiAppIsbnToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "networkAwaiAppIsbnGovernedRecords",
      displayName: "networkAwaiAppIsbnGovernedRecords",
      pluralDisplayName: "networkAwaiAppIsbnGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIsbnRecord,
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
  apiName: "networkAwaiAppIsbnToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "networkAwaiAppIsbnDomainItems",
      displayName: "networkAwaiAppIsbnDomainItems",
      pluralDisplayName: "networkAwaiAppIsbnDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIsbnRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionValidateIsbnCode = defineCreateObjectAction({
  objectType: objIsbnRecord,
  apiName: "validate-isbn-code",
  displayName: "Validate ISBN Code",
  description: "Runs checksum validation on an ISBN record and updates the checksumValid property.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isbnCode: reqStr(),
    registeredAt: reqTs(),
    checksumValid: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeJudgment = defineCreateObjectAction({
  objectType: objAiueosJudgment,
  apiName: "finalize-judgment",
  displayName: "Finalize Judgment",
  description: "Marks a judgment artifact as finalized, locking its digest and confidence score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    judgmentDigest: reqStr(),
    finalizedAt: reqTs(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishJudgment = defineCreateObjectAction({
  objectType: objAiueosJudgment,
  apiName: "publish-judgment",
  displayName: "Publish Judgment",
  description: "Publishes a finalized judgment to the XRPC endpoint for downstream consumption.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    judgmentDigest: reqStr(),
    finalizedAt: reqTs(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKotobaRule = defineCreateObjectAction({
  objectType: objKotobaRegistry,
  apiName: "register-kotoba-rule",
  displayName: "Register Kotoba Rule",
  description: "Adds a new Kotoba S-form rule to the registry and increments the rule count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleDigest: reqStr(),
    registeredAt: reqTs(),
    ruleCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateXrpcEndpoint = defineCreateObjectAction({
  objectType: objXrpcEndpoint,
  apiName: "deactivate-xrpc-endpoint",
  displayName: "Deactivate XRPC Endpoint",
  description: "Deactivates an XRPC endpoint, blocking further requests and setting egressPermitted to false.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointNsid: reqStr(),
    activatedAt: reqTs(),
    requestCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
