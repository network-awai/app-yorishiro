<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-yorishiro — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-yorishiro-v1`
- **Display Name**: Yorishiro Scope Governance
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `yorishiroScopeGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `yorishiroScopeGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `YorishiroScopeArtifact` (PK: `entityId`) — A compiled WASM scope artifact published to the aiueos registry for deterministic scope evaluation.
- `ProviderFlowDefinition` (PK: `entityId`) — A declarative flow definition for a network-awai provider such as japanpost-enaiyo or nuro.
- `KotodamaManifest` (PK: `entityId`) — A Kotoba S-form manifest binding scope artifacts to appview deployments via kotodama.jsonld.
- `AppviewDeployment` (PK: `entityId`) — A deployed Svelte/WASM appview instance serving a specific provider flow.
- `VaultAccessRecord` (PK: `entityId`) — An audited record of vault access authorization for provider operations.
- `KotobaRegistryEntry` (PK: `entityId`) — An entry in the Kotoba registry mapping S-form concepts to ontology object types.
