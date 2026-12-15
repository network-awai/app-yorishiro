export const REPO_FULL_NAME = "network-awai/app-yorishiro" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-yorishiro-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.yorishironetworkawai" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppYorishiro" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yorishiro Network Artifact Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Yorishiro wave-2 network-awai product: scope artifacts, Kotoba S-form registry entries, provider flows, and appview deployments that together govern WASM-compiled scope publications a" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/yorishiro-network-awai-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "YorishiroScopeArtifact": "entityId",
  "KotobaRegistryEntry": "entityId",
  "ProviderFlowDefinition": "entityId",
  "AppviewDeployment": "entityId",
  "KotodamaManifest": "entityId",
  "VaultAccessRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-scope-artifact": {
    "objectType": "YorishiroScopeArtifact",
    "primaryKey": "entityId"
  },
  "validate-kotoba-sform": {
    "objectType": "KotobaRegistryEntry",
    "primaryKey": "entityId"
  },
  "deploy-appview": {
    "objectType": "AppviewDeployment",
    "primaryKey": "entityId"
  },
  "sync-kotodama-manifest": {
    "objectType": "KotodamaManifest",
    "primaryKey": "entityId"
  },
  "authorize-vault-access": {
    "objectType": "VaultAccessRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
