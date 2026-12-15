import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishScopeArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    compiledAt: {
      displayName: 'CompiledAt';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    provenancePath: {
      displayName: 'ProvenancePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationPath: {
      displayName: 'PublicationPath';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scopeName: {
      displayName: 'ScopeName';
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
    wasmPath: {
      displayName: 'WasmPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a newly compiled WASM scope artifact, validates its provenance chain, and marks it as active in the registry.
   */
  export interface Params {
    readonly compiledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly provenancePath: ActionParam.PrimitiveType<'string'>;

    readonly publicationPath?: ActionParam.PrimitiveType<'string'> | null;

    readonly scopeName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wasmPath: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a newly compiled WASM scope artifact, validates its provenance chain, and marks it as active in the registry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishScopeArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishScopeArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a newly compiled WASM scope artifact, validates its provenance chain, and marks it as active in the registry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [compiledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} provenancePath
 * @param {ActionParam.PrimitiveType<"string">} [publicationPath]
 * @param {ActionParam.PrimitiveType<"string">} scopeName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} wasmPath
 */
export interface publishScopeArtifact extends ActionDefinition<publishScopeArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishScopeArtifact';
    description: 'Registers a newly compiled WASM scope artifact, validates its provenance chain, and marks it as active in the registry.';
    displayName: 'Publish Scope Artifact';
    modifiedEntities: {
      YorishiroScopeArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: publishScopeArtifact.ParamsDefinition;
    rid: 'ri.action.publish-scope-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-scope-artifact';

    signatures: publishScopeArtifact.Signatures;
  };
  apiName: 'publishScopeArtifact';
  type: 'action';
  unsanitizedApiName: 'publish-scope-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishScopeArtifact: publishScopeArtifact = {
  apiName: 'publishScopeArtifact',
  type: 'action',
  unsanitizedApiName: 'publish-scope-artifact',
  osdkMetadata: $osdkMetadata,
};
