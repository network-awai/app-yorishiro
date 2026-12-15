import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VaultAccessRecord } from './VaultAccessRecord.js';
import type { YorishiroScopeArtifact } from './YorishiroScopeArtifact.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ProviderFlowDefinition {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'flowEntryPoint'
    | 'governanceStatus'
    | 'maxRetryCount'
    | 'providerSlug'
    | 'runnerEntryPoint'
    | 'stagingTestPath'
    | 'updatedAt'
    | 'validationDigest'
    | 'vaultEndpoint';

  export interface Links {
    readonly targetedScopeArtifacts: YorishiroScopeArtifact.ObjectSet;
    readonly vaultAccessRecords: VaultAccessRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FlowEntryPoint'
     */
    readonly flowEntryPoint: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaxRetryCount'
     */
    readonly maxRetryCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProviderSlug'
     */
    readonly providerSlug: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunnerEntryPoint'
     */
    readonly runnerEntryPoint: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StagingTestPath'
     */
    readonly stagingTestPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VaultEndpoint'
     */
    readonly vaultEndpoint: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ProviderFlowDefinition, ProviderFlowDefinition.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProviderFlowDefinition.Props = keyof ProviderFlowDefinition.Props,
  > = $Osdk.Instance<ProviderFlowDefinition, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProviderFlowDefinition.Props = keyof ProviderFlowDefinition.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProviderFlowDefinition extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProviderFlowDefinition';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProviderFlowDefinition.ObjectSet;
    props: ProviderFlowDefinition.Props;
    linksType: ProviderFlowDefinition.Links;
    strictProps: ProviderFlowDefinition.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ProviderFlowDefinition';
    description: 'A declarative flow definition within a provider package that orchestrates staging, submission, and vault operations for scope artifacts.';
    displayName: 'Provider Flow Definition';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      targetedScopeArtifacts: $ObjectMetadata.Link<YorishiroScopeArtifact, true>;
      vaultAccessRecords: $ObjectMetadata.Link<VaultAccessRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FlowEntryPoint'
       */
      flowEntryPoint: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaxRetryCount'
       */
      maxRetryCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProviderSlug'
       */
      providerSlug: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunnerEntryPoint'
       */
      runnerEntryPoint: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StagingTestPath'
       */
      stagingTestPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VaultEndpoint'
       */
      vaultEndpoint: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ProviderFlowDefinition';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProviderFlowDefinition = {
  type: 'object',
  apiName: 'ProviderFlowDefinition',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProviderFlowDefinition',
  },
} satisfies ProviderFlowDefinition & { internalDoNotUseMetadata: { rid: string } } as ProviderFlowDefinition;
