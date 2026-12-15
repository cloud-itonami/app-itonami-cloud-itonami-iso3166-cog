import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmEvidenceOnFile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentType: {
      displayName: 'DocumentType';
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
    isOnFile: {
      displayName: 'IsOnFile';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    issuingAuthority: {
      displayName: 'IssuingAuthority';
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
   * Marks an evidence document as confirmed on file, satisfying the evidence-checklist completeness governor check.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOnFile?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly issuingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an evidence document as confirmed on file, satisfying the evidence-checklist completeness governor check.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmEvidenceOnFile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmEvidenceOnFile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an evidence document as confirmed on file, satisfying the evidence-checklist completeness governor check.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} documentType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnFile]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedAt
 * @param {ActionParam.PrimitiveType<"string">} issuingAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmEvidenceOnFile extends ActionDefinition<confirmEvidenceOnFile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmEvidenceOnFile';
    description: 'Marks an evidence document as confirmed on file, satisfying the evidence-checklist completeness governor check.';
    displayName: 'Confirm Evidence On File';
    modifiedEntities: {
      EvidenceDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmEvidenceOnFile.ParamsDefinition;
    rid: 'ri.action.confirm-evidence-on-file';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-evidence-on-file';

    signatures: confirmEvidenceOnFile.Signatures;
  };
  apiName: 'confirmEvidenceOnFile';
  type: 'action';
  unsanitizedApiName: 'confirm-evidence-on-file';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmEvidenceOnFile: confirmEvidenceOnFile = {
  apiName: 'confirmEvidenceOnFile',
  type: 'action',
  unsanitizedApiName: 'confirm-evidence-on-file',
  osdkMetadata: $osdkMetadata,
};
