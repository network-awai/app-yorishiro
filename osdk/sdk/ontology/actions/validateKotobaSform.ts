import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateKotobaSform {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    manifestDigest: {
      displayName: 'ManifestDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    manifestValid: {
      displayName: 'ManifestValid';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    sformVersion: {
      displayName: 'SformVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    syncTimestamp: {
      displayName: 'SyncTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Runs Kotoba S-form validation against a manifest to ensure ontology conformance.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manifestDigest: ActionParam.PrimitiveType<'string'>;

    readonly manifestValid?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sformVersion: ActionParam.PrimitiveType<'string'>;

    readonly syncTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs Kotoba S-form validation against a manifest to ensure ontology conformance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateKotobaSform.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateKotobaSform.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs Kotoba S-form validation against a manifest to ensure ontology conformance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} manifestDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [manifestValid]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sformVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} syncTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateKotobaSform extends ActionDefinition<validateKotobaSform.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateKotobaSform';
    description: 'Runs Kotoba S-form validation against a manifest to ensure ontology conformance.';
    displayName: 'Validate Kotoba S-Form';
    modifiedEntities: {
      KotodamaManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: validateKotobaSform.ParamsDefinition;
    rid: 'ri.action.validate-kotoba-sform';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-kotoba-sform';

    signatures: validateKotobaSform.Signatures;
  };
  apiName: 'validateKotobaSform';
  type: 'action';
  unsanitizedApiName: 'validate-kotoba-sform';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateKotobaSform: validateKotobaSform = {
  apiName: 'validateKotobaSform',
  type: 'action',
  unsanitizedApiName: 'validate-kotoba-sform',
  osdkMetadata: $osdkMetadata,
};
