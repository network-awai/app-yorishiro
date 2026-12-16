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

export const objYorishiroScopeArtifact = defineObject({
  apiName: "YorishiroScopeArtifact",
  displayName: "Yorishiro Scope Artifact",
  pluralDisplayName: "Yorishiro Scope Artifacts",
  description: "A compiled WASM scope artifact published to the aiueos registry for deterministic scope evaluation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactDigest: str(),
    scopeVersion: str(),
    publicationTimestamp: ts(),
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

export const objProviderFlowDefinition = defineObject({
  apiName: "ProviderFlowDefinition",
  displayName: "Provider Flow Definition",
  pluralDisplayName: "Provider Flow Definitions",
  description: "A declarative flow definition for a network-awai provider such as japanpost-enaiyo or nuro.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerSlug: str(),
    flowVersion: str(),
    stagingTestPassed: bool(),
    lastModifiedTimestamp: ts(),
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

export const objKotodamaManifest = defineObject({
  apiName: "KotodamaManifest",
  displayName: "Kotodama Manifest",
  pluralDisplayName: "Kotodama Manifests",
  description: "A Kotoba S-form manifest binding scope artifacts to appview deployments via kotodama.jsonld.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestDigest: str(),
    sformVersion: str(),
    syncTimestamp: ts(),
    manifestValid: bool(),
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

export const objAppviewDeployment = defineObject({
  apiName: "AppviewDeployment",
  displayName: "Appview Deployment",
  pluralDisplayName: "Appview Deployments",
  description: "A deployed Svelte/WASM appview instance serving a specific provider flow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentSlug: str(),
    wranglerAccount: str(),
    deploymentTimestamp: ts(),
    isActive: bool(),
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

export const objVaultAccessRecord = defineObject({
  apiName: "VaultAccessRecord",
  displayName: "Vault Access Record",
  pluralDisplayName: "Vault Access Records",
  description: "An audited record of vault access authorization for provider operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    accessSubject: str(),
    accessScope: str(),
    accessTimestamp: ts(),
    accessRevoked: bool(),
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

export const objKotobaRegistryEntry = defineObject({
  apiName: "KotobaRegistryEntry",
  displayName: "Kotoba Registry Entry",
  pluralDisplayName: "Kotoba Registry Entrys",
  description: "An entry in the Kotoba registry mapping S-form concepts to ontology object types.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    conceptName: str(),
    mappedObjectType: str(),
    registryVersion: str(),
    entryActive: bool(),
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

export const linkScopeArtifactBindsManifest = defineLink({
  apiName: "scopeArtifactBindsManifest",
  one: {
    object: objYorishiroScopeArtifact,
    metadata: {
      apiName: "manifests",
      displayName: "manifests",
      pluralDisplayName: "manifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaManifest,
    metadata: {
      apiName: "boundScopeArtifact",
      displayName: "boundScopeArtifact",
      pluralDisplayName: "boundScopeArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManifestDeploysAppview = defineLink({
  apiName: "manifestDeploysAppview",
  one: {
    object: objKotodamaManifest,
    metadata: {
      apiName: "deployments",
      displayName: "deployments",
      pluralDisplayName: "deployments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppviewDeployment,
    metadata: {
      apiName: "deployedManifest",
      displayName: "deployedManifest",
      pluralDisplayName: "deployedManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFlowDefinitionDrivesManifest = defineLink({
  apiName: "flowDefinitionDrivesManifest",
  one: {
    object: objProviderFlowDefinition,
    metadata: {
      apiName: "manifests",
      displayName: "manifests",
      pluralDisplayName: "manifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaManifest,
    metadata: {
      apiName: "drivingFlowDefinition",
      displayName: "drivingFlowDefinition",
      pluralDisplayName: "drivingFlowDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVaultAccessAuthorizesFlow = defineLink({
  apiName: "vaultAccessAuthorizesFlow",
  one: {
    object: objVaultAccessRecord,
    metadata: {
      apiName: "authorizedFlows",
      displayName: "authorizedFlows",
      pluralDisplayName: "authorizedFlows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProviderFlowDefinition,
    metadata: {
      apiName: "authorizingAccessRecord",
      displayName: "authorizingAccessRecord",
      pluralDisplayName: "authorizingAccessRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryEntryMapsScopeArtifact = defineLink({
  apiName: "registryEntryMapsScopeArtifact",
  one: {
    object: objKotobaRegistryEntry,
    metadata: {
      apiName: "scopeArtifacts",
      displayName: "scopeArtifacts",
      pluralDisplayName: "scopeArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYorishiroScopeArtifact,
    metadata: {
      apiName: "mappedRegistryEntry",
      displayName: "mappedRegistryEntry",
      pluralDisplayName: "mappedRegistryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "yorishiroScopeGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "yorishiroScopeGovernanceGovernedRecords",
      displayName: "yorishiroScopeGovernanceGovernedRecords",
      pluralDisplayName: "yorishiroScopeGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYorishiroScopeArtifact,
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
  apiName: "yorishiroScopeGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "yorishiroScopeGovernanceDomainItems",
      displayName: "yorishiroScopeGovernanceDomainItems",
      pluralDisplayName: "yorishiroScopeGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYorishiroScopeArtifact,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishScopeArtifact = defineCreateObjectAction({
  objectType: objYorishiroScopeArtifact,
  apiName: "publish-scope-artifact",
  displayName: "Publish Scope Artifact",
  description: "Publishes a compiled WASM scope artifact to the aiueos registry with provenance tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactDigest: reqStr(),
    scopeVersion: reqStr(),
    publicationTimestamp: reqTs(),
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
  description: "Synchronizes a kotodama.jsonld manifest with the Kotoba registry and validates S-form conformance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestDigest: reqStr(),
    sformVersion: reqStr(),
    syncTimestamp: reqTs(),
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
  description: "Deploys a Svelte/WASM appview to Cloudflare Workers via Wrangler.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deploymentSlug: reqStr(),
    wranglerAccount: reqStr(),
    deploymentTimestamp: reqTs(),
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
  description: "Grants or revokes vault access for a provider flow operation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    accessSubject: reqStr(),
    accessScope: reqStr(),
    accessTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateKotobaSform = defineCreateObjectAction({
  objectType: objKotodamaManifest,
  apiName: "validate-kotoba-sform",
  displayName: "Validate Kotoba S-Form",
  description: "Runs Kotoba S-form validation against a manifest to ensure ontology conformance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestDigest: reqStr(),
    sformVersion: reqStr(),
    syncTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
