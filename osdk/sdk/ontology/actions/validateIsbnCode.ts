import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateIsbnCode {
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
    isbnCode: {
      displayName: 'IsbnCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isbnVersion: {
      displayName: 'IsbnVersion';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    publicationDate: {
      displayName: 'PublicationDate';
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
   * Trigger AIUEOS WASM validation for an ISBN record and create a linked judgment.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isbnCode: ActionParam.PrimitiveType<'string'>;

    readonly isbnVersion: ActionParam.PrimitiveType<'integer'>;

    readonly publicationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger AIUEOS WASM validation for an ISBN record and create a linked judgment.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateIsbnCode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateIsbnCode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger AIUEOS WASM validation for an ISBN record and create a linked judgment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} isbnCode
 * @param {ActionParam.PrimitiveType<"integer">} isbnVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} publicationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateIsbnCode extends ActionDefinition<validateIsbnCode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateIsbnCode';
    description: 'Trigger AIUEOS WASM validation for an ISBN record and create a linked judgment.';
    displayName: 'Validate ISBN Code';
    modifiedEntities: {
      IsbnRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: validateIsbnCode.ParamsDefinition;
    rid: 'ri.action.validate-isbn-code';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-isbn-code';

    signatures: validateIsbnCode.Signatures;
  };
  apiName: 'validateIsbnCode';
  type: 'action';
  unsanitizedApiName: 'validate-isbn-code';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateIsbnCode: validateIsbnCode = {
  apiName: 'validateIsbnCode',
  type: 'action',
  unsanitizedApiName: 'validate-isbn-code',
  osdkMetadata: $osdkMetadata,
};
