import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncKotodamaManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contractVersion: {
      displayName: 'ContractVersion';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    linkedDeploymentId: {
      displayName: 'LinkedDeploymentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    linkedScopeArtifactId: {
      displayName: 'LinkedScopeArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    manifestPath: {
      displayName: 'ManifestPath';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Re-synchronizes the kotodama.jsonld manifest against the current Kotoba registry and appview deployment state, updating contractVersion if drift is detected.
   */
  export interface Params {
    readonly contractVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly linkedDeploymentId: ActionParam.PrimitiveType<'string'>;

    readonly linkedScopeArtifactId: ActionParam.PrimitiveType<'string'>;

    readonly manifestPath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-synchronizes the kotodama.jsonld manifest against the current Kotoba registry and appview deployment state, updating contractVersion if drift is detected.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncKotodamaManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncKotodamaManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-synchronizes the kotodama.jsonld manifest against the current Kotoba registry and appview deployment state, updating contractVersion if drift is detected.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [contractVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} linkedDeploymentId
 * @param {ActionParam.PrimitiveType<"string">} linkedScopeArtifactId
 * @param {ActionParam.PrimitiveType<"string">} manifestPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncKotodamaManifest extends ActionDefinition<syncKotodamaManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncKotodamaManifest';
    description: 'Re-synchronizes the kotodama.jsonld manifest against the current Kotoba registry and appview deployment state, updating contractVersion if drift is detected.';
    displayName: 'Sync Kotodama Manifest';
    modifiedEntities: {
      KotodamaManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: syncKotodamaManifest.ParamsDefinition;
    rid: 'ri.action.sync-kotodama-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-kotodama-manifest';

    signatures: syncKotodamaManifest.Signatures;
  };
  apiName: 'syncKotodamaManifest';
  type: 'action';
  unsanitizedApiName: 'sync-kotodama-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncKotodamaManifest: syncKotodamaManifest = {
  apiName: 'syncKotodamaManifest',
  type: 'action',
  unsanitizedApiName: 'sync-kotodama-manifest',
  osdkMetadata: $osdkMetadata,
};
