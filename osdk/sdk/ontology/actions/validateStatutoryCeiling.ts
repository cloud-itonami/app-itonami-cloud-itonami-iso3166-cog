import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateStatutoryCeiling {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ceilingExceeded: {
      displayName: 'CeilingExceeded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    estimatedValue: {
      displayName: 'EstimatedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    statutoryCeiling: {
      displayName: 'StatutoryCeiling';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    tenderReference: {
      displayName: 'TenderReference';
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
   * Runs the flagship statutory ceiling validation check against the Congolese Code des Marchés Publics thresholds.
   */
  export interface Params {
    readonly ceilingExceeded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedValue: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly statutoryCeiling: ActionParam.PrimitiveType<'double'>;

    readonly tenderReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the flagship statutory ceiling validation check against the Congolese Code des Marchés Publics thresholds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateStatutoryCeiling.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateStatutoryCeiling.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the flagship statutory ceiling validation check against the Congolese Code des Marchés Publics thresholds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [ceilingExceeded]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"double">} estimatedValue
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} statutoryCeiling
 * @param {ActionParam.PrimitiveType<"string">} tenderReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateStatutoryCeiling extends ActionDefinition<validateStatutoryCeiling.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateStatutoryCeiling';
    description: 'Runs the flagship statutory ceiling validation check against the Congolese Code des Marchés Publics thresholds.';
    displayName: 'Validate Statutory Ceiling';
    modifiedEntities: {
      ProcurementTender: {
        created: true;
        modified: false;
      };
    };
    parameters: validateStatutoryCeiling.ParamsDefinition;
    rid: 'ri.action.validate-statutory-ceiling';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-statutory-ceiling';

    signatures: validateStatutoryCeiling.Signatures;
  };
  apiName: 'validateStatutoryCeiling';
  type: 'action';
  unsanitizedApiName: 'validate-statutory-ceiling';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateStatutoryCeiling: validateStatutoryCeiling = {
  apiName: 'validateStatutoryCeiling',
  type: 'action',
  unsanitizedApiName: 'validate-statutory-ceiling',
  osdkMetadata: $osdkMetadata,
};
