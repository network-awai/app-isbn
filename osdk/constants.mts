export const REPO_FULL_NAME = "network-awai/app-isbn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-isbn-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.isbnaiueosverification" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppIsbn" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISBN AIUEOS Verification Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISBN code validation, AIUEOS judgment pipeline, and XRPC publication workflows in the network-awai product ecosystem." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isbn-aiueos-verification-osdk/1" as const;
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
  "XrpcEndpoint": "entityId",
  "KotobaRegistry": "entityId",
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
    "objectType": "PublicationRecord",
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
