import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeJudgment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    judgmentResult: {
      displayName: 'JudgmentResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    judgmentTimestamp: {
      displayName: 'JudgmentTimestamp';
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
   * Mark a judgment as final and immutable, preventing further modification.
   */
  export interface Params {
    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly judgmentResult: ActionParam.PrimitiveType<'string'>;

    readonly judgmentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a judgment as final and immutable, preventing further modification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeJudgment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeJudgment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a judgment as final and immutable, preventing further modification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFinalized]
 * @param {ActionParam.PrimitiveType<"string">} judgmentResult
 * @param {ActionParam.PrimitiveType<"timestamp">} judgmentTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeJudgment extends ActionDefinition<finalizeJudgment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeJudgment';
    description: 'Mark a judgment as final and immutable, preventing further modification.';
    displayName: 'Finalize Judgment';
    modifiedEntities: {
      AiueosJudgment: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeJudgment.ParamsDefinition;
    rid: 'ri.action.finalize-judgment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-judgment';

    signatures: finalizeJudgment.Signatures;
  };
  apiName: 'finalizeJudgment';
  type: 'action';
  unsanitizedApiName: 'finalize-judgment';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeJudgment: finalizeJudgment = {
  apiName: 'finalizeJudgment',
  type: 'action',
  unsanitizedApiName: 'finalize-judgment',
  osdkMetadata: $osdkMetadata,
};
