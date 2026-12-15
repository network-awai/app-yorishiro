import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { YorishiroScopeArtifact } from './YorishiroScopeArtifact.js';
import type { KotodamaManifest } from './KotodamaManifest.js';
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

export namespace AppviewDeployment {
  export type PropertyKeys =
    | 'createdAt'
    | 'deployedAt'
    | 'deploymentSlug'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'scopeArtifactId'
    | 'svelteRoutePath'
    | 'updatedAt'
    | 'validationDigest'
    | 'wranglerConfigPath'
    | 'xrpcServerPath';

  export interface Links {
    readonly kotodamaManifests: KotodamaManifest.ObjectSet;
    readonly servedScopeArtifact: $SingleLinkAccessor<YorishiroScopeArtifact>;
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
     *   display name: 'DeployedAt'
     */
    readonly deployedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeploymentSlug'
     */
    readonly deploymentSlug: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScopeArtifactId'
     */
    readonly scopeArtifactId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SvelteRoutePath'
     */
    readonly svelteRoutePath: $PropType['string'] | undefined;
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
     *   display name: 'WranglerConfigPath'
     */
    readonly wranglerConfigPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'XrpcServerPath'
     */
    readonly xrpcServerPath: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AppviewDeployment, AppviewDeployment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AppviewDeployment.Props = keyof AppviewDeployment.Props,
  > = $Osdk.Instance<AppviewDeployment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AppviewDeployment.Props = keyof AppviewDeployment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AppviewDeployment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AppviewDeployment';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AppviewDeployment.ObjectSet;
    props: AppviewDeployment.Props;
    linksType: AppviewDeployment.Links;
    strictProps: AppviewDeployment.StrictProps;
    requiredProps: 'entityId';
    apiName: 'AppviewDeployment';
    description: 'A deployed SvelteKit application view that serves a specific Yorishiro scope via XRPC endpoints on Cloudflare Workers.';
    displayName: 'Appview Deployment';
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
      kotodamaManifests: $ObjectMetadata.Link<KotodamaManifest, true>;
      servedScopeArtifact: $ObjectMetadata.Link<YorishiroScopeArtifact, false>;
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
       *   display name: 'DeployedAt'
       */
      deployedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeploymentSlug'
       */
      deploymentSlug: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScopeArtifactId'
       */
      scopeArtifactId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SvelteRoutePath'
       */
      svelteRoutePath: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'WranglerConfigPath'
       */
      wranglerConfigPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'XrpcServerPath'
       */
      xrpcServerPath: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AppviewDeployment';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const AppviewDeployment = {
  type: 'object',
  apiName: 'AppviewDeployment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AppviewDeployment',
  },
} satisfies AppviewDeployment & { internalDoNotUseMetadata: { rid: string } } as AppviewDeployment;
