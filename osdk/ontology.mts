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
  description: "Common governed interface for network-awai/app-yorishiro under ADR-2608130100 and ADR-0093.",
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

export const objYorishiroScopeArtifact = defineObject({
  apiName: "YorishiroScopeArtifact",
  displayName: "Yorishiro Scope Artifact",
  pluralDisplayName: "Yorishiro Scope Artifacts",
  description: "A compiled WASM scope artifact published under the aiueos namespace, representing a deterministic scope computation unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scopeName: str(),
    wasmPath: str(),
    provenancePath: str(),
    publicationPath: str(),
    compiledAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaRegistryEntry = defineObject({
  apiName: "KotobaRegistryEntry",
  displayName: "Kotoba S-Form Registry Entry",
  pluralDisplayName: "Kotoba S-Form Registry Entrys",
  description: "A Kotoba S-form definition registered in the kotoba package, mapping domain concepts to typed schema contracts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formName: str(),
    schemaVersion: str(),
    typeScriptPath: str(),
    registryPath: str(),
    lastValidatedAt: ts(),
    isDeprecated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProviderFlowDefinition = defineObject({
  apiName: "ProviderFlowDefinition",
  displayName: "Provider Flow Definition",
  pluralDisplayName: "Provider Flow Definitions",
  description: "A declarative flow definition within a provider package that orchestrates staging, submission, and vault operations for scope artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerSlug: str(),
    flowEntryPoint: str(),
    runnerEntryPoint: str(),
    stagingTestPath: str(),
    vaultEndpoint: str(),
    maxRetryCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppviewDeployment = defineObject({
  apiName: "AppviewDeployment",
  displayName: "Appview Deployment",
  pluralDisplayName: "Appview Deployments",
  description: "A deployed SvelteKit application view that serves a specific Yorishiro scope via XRPC endpoints on Cloudflare Workers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentSlug: str(),
    scopeArtifactId: str(),
    wranglerConfigPath: str(),
    svelteRoutePath: str(),
    xrpcServerPath: str(),
    deployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaManifest = defineObject({
  apiName: "KotodamaManifest",
  displayName: "Kotodama Manifest",
  pluralDisplayName: "Kotodama Manifests",
  description: "A JSON-LD manifest file that binds Kotoba S-form definitions to a specific appview deployment, declaring the semantic contract surface.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestPath: str(),
    linkedScopeArtifactId: str(),
    linkedDeploymentId: str(),
    contractVersion: str(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVaultAccessRecord = defineObject({
  apiName: "VaultAccessRecord",
  displayName: "Vault Access Record",
  pluralDisplayName: "Vault Access Records",
  description: "An audit record of a vault access operation performed by a provider flow, tracking credential retrieval and secret materialization events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerSlug: str(),
    flowDefinitionId: str(),
    accessTimestamp: ts(),
    operationType: str(),
    isAuthorized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScopeHasAppview = defineLink({
  apiName: "scopeHasAppview",
  one: {
    object: objYorishiroScopeArtifact,
    metadata: {
      apiName: "appviewDeployments",
      displayName: "appviewDeployments",
      pluralDisplayName: "appviewDeployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewDeployment,
    metadata: {
      apiName: "servedScopeArtifact",
      displayName: "servedScopeArtifact",
      pluralDisplayName: "servedScopeArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppviewHasKotodamaManifest = defineLink({
  apiName: "appviewHasKotodamaManifest",
  one: {
    object: objAppviewDeployment,
    metadata: {
      apiName: "kotodamaManifests",
      displayName: "kotodamaManifests",
      pluralDisplayName: "kotodamaManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaManifest,
    metadata: {
      apiName: "governingDeployment",
      displayName: "governingDeployment",
      pluralDisplayName: "governingDeployment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotodamaManifestBindsSform = defineLink({
  apiName: "kotodamaManifestBindsSform",
  one: {
    object: objKotodamaManifest,
    metadata: {
      apiName: "boundSforms",
      displayName: "boundSforms",
      pluralDisplayName: "boundSforms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaRegistryEntry,
    metadata: {
      apiName: "manifestBinding",
      displayName: "manifestBinding",
      pluralDisplayName: "manifestBinding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProviderFlowExecutedBy = defineLink({
  apiName: "providerFlowExecutedBy",
  one: {
    object: objProviderFlowDefinition,
    metadata: {
      apiName: "vaultAccessRecords",
      displayName: "vaultAccessRecords",
      pluralDisplayName: "vaultAccessRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVaultAccessRecord,
    metadata: {
      apiName: "executingFlow",
      displayName: "executingFlow",
      pluralDisplayName: "executingFlow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProviderFlowTargetsScope = defineLink({
  apiName: "providerFlowTargetsScope",
  one: {
    object: objProviderFlowDefinition,
    metadata: {
      apiName: "targetedScopeArtifacts",
      displayName: "targetedScopeArtifacts",
      pluralDisplayName: "targetedScopeArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYorishiroScopeArtifact,
    metadata: {
      apiName: "targetingFlow",
      displayName: "targetingFlow",
      pluralDisplayName: "targetingFlow",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishScopeArtifact = defineCreateObjectAction({
  objectType: objYorishiroScopeArtifact,
  apiName: "publish-scope-artifact",
  displayName: "Publish Scope Artifact",
  description: "Registers a newly compiled WASM scope artifact, validates its provenance chain, and marks it as active in the registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scopeName: reqStr(),
    wasmPath: reqStr(),
    provenancePath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateKotobaSform = defineCreateObjectAction({
  objectType: objKotobaRegistryEntry,
  apiName: "validate-kotoba-sform",
  displayName: "Validate Kotoba S-Form",
  description: "Runs the vitest suite against a Kotoba S-form definition to verify type contract integrity and updates the lastValidatedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    formName: reqStr(),
    schemaVersion: reqStr(),
    typeScriptPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployAppview = defineCreateObjectAction({
  objectType: objAppviewDeployment,
  apiName: "deploy-appview",
  displayName: "Deploy Appview",
  description: "Pushes a SvelteKit application view to Cloudflare Workers via wrangler, linking it to its target scope artifact and updating deployment status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentSlug: reqStr(),
    scopeArtifactId: reqStr(),
    wranglerConfigPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncKotodamaManifest = defineCreateObjectAction({
  objectType: objKotodamaManifest,
  apiName: "sync-kotodama-manifest",
  displayName: "Sync Kotodama Manifest",
  description: "Re-synchronizes the kotodama.jsonld manifest against the current Kotoba registry and appview deployment state, updating contractVersion if drift is detected.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestPath: reqStr(),
    linkedScopeArtifactId: reqStr(),
    linkedDeploymentId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeVaultAccess = defineCreateObjectAction({
  objectType: objVaultAccessRecord,
  apiName: "authorize-vault-access",
  displayName: "Authorize Vault Access",
  description: "Evaluates vault policy for a provider flow's credential request and records the authorization decision with timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerSlug: reqStr(),
    flowDefinitionId: reqStr(),
    accessTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
