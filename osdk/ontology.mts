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
  description: "Common governed interface for network-awai/app-isbn under ADR-2608130100 and ADR-0093.",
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

export const objIsbnRecord = defineObject({
  apiName: "IsbnRecord",
  displayName: "ISBN Record",
  pluralDisplayName: "ISBN Records",
  description: "A bibliographic identifier record containing the ISBN code and associated metadata for validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    isbnCode: str(),
    isbnVersion: int(),
    publicationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAiueosJudgment = defineObject({
  apiName: "AiueosJudgment",
  displayName: "AIUEOS Judgment",
  pluralDisplayName: "AIUEOS Judgments",
  description: "A judgment result produced by the WASM-based AIUEOS ISBN validation engine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    judgmentResult: str(),
    confidenceScore: dbl(),
    judgmentTimestamp: ts(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmArtifact = defineObject({
  apiName: "WasmArtifact",
  displayName: "WASM Artifact",
  pluralDisplayName: "WASM Artifacts",
  description: "A compiled WebAssembly module used for ISBN judgment computation with provenance tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    buildVersion: str(),
    checksum: str(),
    compiledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcEndpoint = defineObject({
  apiName: "XrpcEndpoint",
  displayName: "XRPC Endpoint",
  pluralDisplayName: "XRPC Endpoints",
  description: "An XRPC adapter endpoint configuration for publishing ISBN data to AT Protocol networks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointUrl: str(),
    namespace: str(),
    isActive: bool(),
    lastHealthCheck: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistry = defineObject({
  apiName: "KotobaRegistry",
  displayName: "Kotoba Registry",
  pluralDisplayName: "Kotoba Registrys",
  description: "A Kotoba S-form registry entry mapping ISBN validation rules to judgment logic.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    ruleVersion: str(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicationRecord = defineObject({
  apiName: "PublicationRecord",
  displayName: "Publication Record",
  pluralDisplayName: "Publication Records",
  description: "A record tracking the publication of an ISBN judgment to the XRPC network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationUri: str(),
    publishedAt: ts(),
    isVerified: bool(),
    retryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIsbnHasJudgment = defineLink({
  apiName: "isbnHasJudgment",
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

export const linkJudgmentUsesWasm = defineLink({
  apiName: "judgmentUsesWasm",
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

export const linkJudgmentPublishedVia = defineLink({
  apiName: "judgmentPublishedVia",
  one: {
    object: objAiueosJudgment,
    metadata: {
      apiName: "publications",
      displayName: "publications",
      pluralDisplayName: "publications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicationRecord,
    metadata: {
      apiName: "judgment",
      displayName: "judgment",
      pluralDisplayName: "judgment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPublicationTargetsEndpoint = defineLink({
  apiName: "publicationTargetsEndpoint",
  one: {
    object: objPublicationRecord,
    metadata: {
      apiName: "endpoints",
      displayName: "endpoints",
      pluralDisplayName: "endpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "publication",
      displayName: "publication",
      pluralDisplayName: "publication",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotobaGovernsJudgment = defineLink({
  apiName: "kotobaGovernsJudgment",
  one: {
    object: objKotobaRegistry,
    metadata: {
      apiName: "governedJudgments",
      displayName: "governedJudgments",
      pluralDisplayName: "governedJudgments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueosJudgment,
    metadata: {
      apiName: "kotobaRegistry",
      displayName: "kotobaRegistry",
      pluralDisplayName: "kotobaRegistry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionValidateIsbnCode = defineCreateObjectAction({
  objectType: objIsbnRecord,
  apiName: "validate-isbn-code",
  displayName: "Validate ISBN Code",
  description: "Trigger AIUEOS WASM validation for an ISBN record and create a linked judgment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    isbnCode: reqStr(),
    isbnVersion: reqInt(),
    publicationDate: reqTs(),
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
  description: "Mark a judgment as final and immutable, preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    judgmentResult: reqStr(),
    confidenceScore: reqDbl(),
    judgmentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishJudgment = defineCreateObjectAction({
  objectType: objPublicationRecord,
  apiName: "publish-judgment",
  displayName: "Publish Judgment",
  description: "Publish a finalized judgment to the XRPC network and create a publication record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationUri: reqStr(),
    publishedAt: reqTs(),
    isVerified: reqBool(),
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
  description: "Register a new Kotoba S-form validation rule in the registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    ruleVersion: reqStr(),
    isActive: reqBool(),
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
  description: "Mark an XRPC endpoint as inactive and halt publication routing to it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointUrl: reqStr(),
    namespace: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
