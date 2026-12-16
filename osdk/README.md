<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-isbn — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-isbn-v1`
- **Display Name**: AIUEOS ISBN Judgment Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `networkAwaiAppIsbnToRepositoryAnchor` -> `gov.RepositoryAnchor`, `networkAwaiAppIsbnToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `IsbnRecord` (PK: `entityId`) — A bibliographic ISBN entry subject to checksum validation and judgment dispatch.
- `AiueosJudgment` (PK: `entityId`) — A WASM-executed judgment artifact that validates or transforms an ISBN record through the aiueos pipeline.
- `WasmArtifact` (PK: `entityId`) — A compiled WebAssembly module used for ISBN judgment execution, with provenance and publication metadata.
- `KotobaRegistry` (PK: `entityId`) — A registry of Kotoba S-form rules and concepts governing ISBN judgment logic.
- `XrpcEndpoint` (PK: `entityId`) — An XRPC endpoint definition used for AT Protocol communication with the ISBN judgment service.
- `PublicationRecord` (PK: `entityId`) — A bibliographic publication record linked to ISBN entries and judgment outcomes.
