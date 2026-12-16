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
    accessRevoked: {
      displayName: 'AccessRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    accessScope: {
      displayName: 'AccessScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    accessSubject: {
      displayName: 'AccessSubject';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    accessTimestamp: {
      displayName: 'AccessTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
  };

  /**
   * Grants or revokes vault access for a provider flow operation.
   */
  export interface Params {
    readonly accessRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly accessScope: ActionParam.PrimitiveType<'string'>;

    readonly accessSubject: ActionParam.PrimitiveType<'string'>;

    readonly accessTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Grants or revokes vault access for a provider flow operation.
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
 * Grants or revokes vault access for a provider flow operation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [accessRevoked]
 * @param {ActionParam.PrimitiveType<"string">} accessScope
 * @param {ActionParam.PrimitiveType<"string">} accessSubject
 * @param {ActionParam.PrimitiveType<"timestamp">} accessTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizeVaultAccess extends ActionDefinition<authorizeVaultAccess.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizeVaultAccess';
    description: 'Grants or revokes vault access for a provider flow operation.';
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
