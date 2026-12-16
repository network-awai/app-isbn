export const REPO_FULL_NAME = "network-awai/app-isbn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-isbn-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.networkawaiappisbn" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppIsbn" as const;
export const ONTOLOGY_DISPLAY_NAME = "AIUEOS ISBN Judgment Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISBN validation, WASM judgment execution, Kotoba rule registry, and XRPC endpoint lifecycle management within the network-awai product wave." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "networkAwaiAppIsbnToRepositoryAnchor",
    "fromObject": "IsbnRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "networkAwaiAppIsbnToCanonicalParent",
    "fromObject": "IsbnRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/network-awai-app-isbn-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IsbnRecord": "entityId",
  "AiueosJudgment": "entityId",
  "WasmArtifact": "entityId",
  "KotobaRegistry": "entityId",
  "XrpcEndpoint": "entityId",
  "PublicationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "validate-isbn-code": {
    "objectType": "IsbnRecord",
    "primaryKey": "entityId"
  },
  "finalize-judgment": {
    "objectType": "AiueosJudgment",
    "primaryKey": "entityId"
  },
  "publish-judgment": {
    "objectType": "AiueosJudgment",
    "primaryKey": "entityId"
  },
  "register-kotoba-rule": {
    "objectType": "KotobaRegistry",
    "primaryKey": "entityId"
  },
  "deactivate-xrpc-endpoint": {
    "objectType": "XrpcEndpoint",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
