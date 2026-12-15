import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployAppview {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deployedAt: {
      displayName: 'DeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    deploymentSlug: {
      displayName: 'DeploymentSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scopeArtifactId: {
      displayName: 'ScopeArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    svelteRoutePath: {
      displayName: 'SvelteRoutePath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    wranglerConfigPath: {
      displayName: 'WranglerConfigPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    xrpcServerPath: {
      displayName: 'XrpcServerPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Pushes a SvelteKit application view to Cloudflare Workers via wrangler, linking it to its target scope artifact and updating deployment status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly deploymentSlug: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly scopeArtifactId: ActionParam.PrimitiveType<'string'>;

    readonly svelteRoutePath?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wranglerConfigPath: ActionParam.PrimitiveType<'string'>;

    readonly xrpcServerPath?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Pushes a SvelteKit application view to Cloudflare Workers via wrangler, linking it to its target scope artifact and updating deployment status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployAppview.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployAppview.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Pushes a SvelteKit application view to Cloudflare Workers via wrangler, linking it to its target scope artifact and updating deployment status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deployedAt]
 * @param {ActionParam.PrimitiveType<"string">} deploymentSlug
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} scopeArtifactId
 * @param {ActionParam.PrimitiveType<"string">} [svelteRoutePath]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wranglerConfigPath
 * @param {ActionParam.PrimitiveType<"string">} [xrpcServerPath]
 */
export interface deployAppview extends ActionDefinition<deployAppview.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployAppview';
    description: 'Pushes a SvelteKit application view to Cloudflare Workers via wrangler, linking it to its target scope artifact and updating deployment status.';
    displayName: 'Deploy Appview';
    modifiedEntities: {
      AppviewDeployment: {
        created: true;
        modified: false;
      };
    };
    parameters: deployAppview.ParamsDefinition;
    rid: 'ri.action.deploy-appview';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-appview';

    signatures: deployAppview.Signatures;
  };
  apiName: 'deployAppview';
  type: 'action';
  unsanitizedApiName: 'deploy-appview';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployAppview: deployAppview = {
  apiName: 'deployAppview',
  type: 'action',
  unsanitizedApiName: 'deploy-appview',
  osdkMetadata: $osdkMetadata,
};
