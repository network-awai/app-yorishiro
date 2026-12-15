import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizeVaultAccess {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accessTimestamp: {
      displayName: 'AccessTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    flowDefinitionId: {
      displayName: 'FlowDefinitionId';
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
    isAuthorized: {
      displayName: 'IsAuthorized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationType: {
      displayName: 'OperationType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    providerSlug: {
      displayName: 'ProviderSlug';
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
   * Evaluates vault policy for a provider flow's credential request and records the authorization decision with timestamp.
   */
  export interface Params {
    readonly accessTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowDefinitionId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAuthorized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationType?: ActionParam.PrimitiveType<'string'> | null;

    readonly providerSlug: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates vault policy for a provider flow's credential request and records the authorization decision with timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizeVaultAccess.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizeVaultAccess.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates vault policy for a provider flow's credential request and records the authorization decision with timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} accessTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flowDefinitionId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAuthorized]
 * @param {ActionParam.PrimitiveType<"string">} [operationType]
 * @param {ActionParam.PrimitiveType<"string">} providerSlug
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizeVaultAccess extends ActionDefinition<authorizeVaultAccess.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizeVaultAccess';
    description: "Evaluates vault policy for a provider flow's credential request and records the authorization decision with timestamp.";
    displayName: 'Authorize Vault Access';
    modifiedEntities: {
      VaultAccessRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizeVaultAccess.ParamsDefinition;
    rid: 'ri.action.authorize-vault-access';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-vault-access';

    signatures: authorizeVaultAccess.Signatures;
  };
  apiName: 'authorizeVaultAccess';
  type: 'action';
  unsanitizedApiName: 'authorize-vault-access';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizeVaultAccess: authorizeVaultAccess = {
  apiName: 'authorizeVaultAccess',
  type: 'action',
  unsanitizedApiName: 'authorize-vault-access',
  osdkMetadata: $osdkMetadata,
};
