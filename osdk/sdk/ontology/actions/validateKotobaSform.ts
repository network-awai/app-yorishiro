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
    formName: {
      displayName: 'FormName';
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
    isDeprecated: {
      displayName: 'IsDeprecated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastValidatedAt: {
      displayName: 'LastValidatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    registryPath: {
      displayName: 'RegistryPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    schemaVersion: {
      displayName: 'SchemaVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    typeScriptPath: {
      displayName: 'TypeScriptPath';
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
   * Runs the vitest suite against a Kotoba S-form definition to verify type contract integrity and updates the lastValidatedAt timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly formName: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeprecated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastValidatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly registryPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly schemaVersion: ActionParam.PrimitiveType<'string'>;

    readonly typeScriptPath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the vitest suite against a Kotoba S-form definition to verify type contract integrity and updates the lastValidatedAt timestamp.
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
 * Runs the vitest suite against a Kotoba S-form definition to verify type contract integrity and updates the lastValidatedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} formName
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeprecated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastValidatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [registryPath]
 * @param {ActionParam.PrimitiveType<"string">} schemaVersion
 * @param {ActionParam.PrimitiveType<"string">} typeScriptPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateKotobaSform extends ActionDefinition<validateKotobaSform.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateKotobaSform';
    description: 'Runs the vitest suite against a Kotoba S-form definition to verify type contract integrity and updates the lastValidatedAt timestamp.';
    displayName: 'Validate Kotoba S-Form';
    modifiedEntities: {
      KotobaRegistryEntry: {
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
